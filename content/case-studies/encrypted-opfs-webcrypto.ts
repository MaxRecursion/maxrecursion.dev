import type { CaseStudy } from "./types";

// Every figure below was measured for this write-up in github.com/MaxRecursion/encrypted-opfs-webcrypto
// (docs/results.md, 2026-12-08) on one Mac mini with an Apple M4, macOS 27.2.1 and Chromium 159.0.8154.6.
// All data is synthetic.
export const encryptedOpfs: CaseStudy = {
  slug: "encrypted-opfs-webcrypto",
  repo: "encrypted-opfs-webcrypto",
  kicker: "Encrypted OPFS cache",
  title: "Encrypting a Parquet cache in the browser's file system",
  seoTitle: "Encrypted OPFS cache in Blazor WebAssembly with Web Crypto",
  seoDescription:
    "Encrypt a Parquet cache in OPFS with Web Crypto AES-GCM in Blazor WebAssembly: per-user HKDF keys, the HTTP cache leak and measured overhead.",
  summary:
    "An enterprise Blazor WebAssembly analytics app caches a Parquet extract in OPFS, where it sits in the browser profile as a readable file. Encrypting it with AES-256-GCM through Web Crypto, under a per-user key held only in memory, added about 0.04 to 0.05 s per 100 MB and left no plaintext anywhere in the profile.",
  finding:
    "On an Apple M4 in Chromium 159, encryption added 0.04 to 0.05 s per 100 MB over plain OPFS. The bigger leak was the HTTP cache, which kept a readable copy of the Parquet response until the endpoint sent no-store.",
  published: "2026-12-08",
  stack: ["Blazor WebAssembly", ".NET 10", "Web Crypto", "AES-GCM", "OPFS", "DuckDB-WASM", "Parquet", "Playwright"],
  numbered: true,
  facts: [
    { label: "Encryption overhead, 100 MB", value: "+48 ms write · +41 ms read over plain OPFS, median of 3" },
    { label: "Cache hit, 1,000,000 rows", value: "33.5 ms to read, decrypt and open 17.8 MB of Parquet" },
    { label: "Plaintext left on disk", value: "None in 234 profile files · without no-store, a full copy in the HTTP cache" },
  ],
  sections: [
    {
      id: "problem",
      heading: "A plaintext Parquet file in the browser profile",
      blocks: [
        {
          type: "p",
          text: "An enterprise Blazor WebAssembly analytics app downloads a Parquet extract and queries it in the browser with DuckDB-WASM. Caching the file in the Origin Private File System (OPFS) lets the next session skip the download. OPFS is private to the site, but not to the disk: its files are ordinary files inside the browser profile.",
        },
        {
          type: "p",
          text: "A backup, a copied or synced profile, another program running as the user or a disk image can all read that file as it is. The demo page shows the difference on a synthetic 1,000,000-row ledger, with the same download written both ways.",
        },
        {
          type: "table",
          caption: "The demo page's \"What's on disk\" check, Chromium 159. The plaintext file is a control, deleted right after the check.",
          head: ["", "Plaintext OPFS file", "Encrypted OPFS file"],
          rows: [
            ["Size", "18,685,389 bytes", "18,685,421 bytes (+32)"],
            ["First four bytes", "PAR1", "OPE1"],
            ["Readable account ids", "230, e.g. ACC-02000", "None"],
            ["Readable column names", "posting_date, cost_center", "None"],
          ],
        },
      ],
    },
    {
      id: "threat-model",
      heading: "Threat model",
      blocks: [
        {
          type: "p",
          text: "The goal is narrow: protect the cached data at rest in the browser profile. It is not a defence against someone who can use the running app.",
        },
        {
          type: "table",
          caption: "What the encryption protects",
          head: ["Someone who", "Gets"],
          rows: [
            ["Copies the OPFS folder or the whole profile", "Ciphertext"],
            ["Reads the profile with another program while the app is closed", "Ciphertext"],
            ["Opens a copied file on another machine or as another user", "A cache miss: no key"],
            ["Edits, truncates, swaps or renames a cached file", "A cache miss: the file is deleted and downloaded again"],
            ["Signs in as another user on the same profile", "A cache miss: a different key"],
          ],
        },
        {
          type: "list",
          items: [
            "It doesn't stop DevTools inside the running app: whoever can open them can watch the key response or call the decryption code. Edge administrators can block DevTools for just the app's URL with the DeveloperToolsAvailabilityBlocklist policy, or everywhere with DeveloperToolsAvailability = 2.",
            "It doesn't stop screenshots, copying or exports by anyone who can see the data. That is a data-loss-prevention question, not an encryption one.",
            "It doesn't stop code running in the page or the browser while the app is open: an XSS bug, a malicious extension or malware reading memory.",
            "Whoever holds the server's master secret can derive every user's key, so it belongs in a secrets store and the key endpoint stays out of request logging.",
          ],
        },
        {
          type: "note",
          text: "This adds to full-disk encryption rather than replacing it. Full-disk encryption protects a powered-off device and the swap file; this keeps the cache unreadable to other readers of the profile while the device is unlocked.",
        },
      ],
    },
    {
      id: "design",
      heading: "Design: a per-user key that never touches disk",
      blocks: [
        {
          type: "flow",
          label: "Loading the Parquet file through the encrypted cache",
          nodes: [
            { title: "Sign-in", note: "The app's identity provider; a demo-only cookie in the repository", edge: "GET /api/cache-key" },
            { title: "ASP.NET Core", note: "HKDF-SHA256 of one master secret and the user id, sent with no-store", edge: "Non-extractable CryptoKey" },
            { title: "opfsCrypto.js", note: "Reads and decrypts the OPFS file in memory; on a miss, downloads, encrypts and writes it", edge: "registerFileBuffer" },
            { title: "DuckDB-WASM", note: "In-memory database, so the plaintext never goes back to disk" },
          ],
        },
        {
          type: "table",
          caption: "The pieces, from CacheKeyEndpoints.cs, OpfsCryptoService.cs and opfsCrypto.js",
          head: ["Piece", "How", "Why"],
          rows: [
            ["Per-user key", "HKDF-SHA256 of one master secret, with info opfs-parquet-cache|v{Version}|{userId}", "Nothing is stored per user, and bumping Version rotates every key"],
            ["Key delivery", "GET /api/cache-key after sign-in, with Cache-Control: no-store", "The key must not land in the HTTP cache next to the file"],
            ["Non-extractable CryptoKey", "crypto.subtle.importKey with extractable set to false; the raw bytes are wiped", "The key lives only in page memory, never in OPFS, IndexedDB or localStorage"],
            ["OPE1 file format", "\"OPE1\" (4 bytes), a random 12-byte IV, the ciphertext and a 16-byte GCM tag", "The file is 32 bytes bigger, with no Parquet magic and no readable text"],
            ["File name as authenticated data", "The OPFS file name is AES-GCM's additional authenticated data", "A copied or renamed file fails to decrypt"],
            ["Failure is a miss", "A wrong key, a flipped bit, a truncated file or old plaintext: delete it and download again", "There is no error path for the user"],
          ],
        },
        {
          type: "p",
          text: "The three code files went into the demo unchanged apart from their namespaces. The ASP.NET Core server hosts the Blazor client, generates a synthetic ledger with Parquet.Net at startup and offers two fake users, alice and bob, marked demo only in the code and the UI. DuckDB-WASM 1.33.1 (DuckDB 1.5.4) is bundled with esbuild and served by the app, with no CDN.",
        },
      ],
    },
    {
      id: "leaks",
      heading: "The two leaks that weren't in OPFS",
      blocks: [
        {
          type: "p",
          text: "Encrypting OPFS only helps if the data doesn't reach the disk another way. The tests close the browser, then search every file in its profile for account ids and the Parquet column names, each time next to a control that proves the search would find a leak.",
        },
        {
          type: "table",
          caption: "Chromium 159 with a persistent profile on disk. disk.spec.ts in the repository.",
          head: ["Profile", "Files", "Plaintext found"],
          rows: [
            ["Load, query and reload through the demo page", "234", "None"],
            ["Parquet response with Cache-Control: no-store", "201", "None"],
            ["The same response with no Cache-Control header", "202", "A full copy in Default/Cache/Cache_Data"],
            ["Control: the Parquet file written to OPFS unencrypted", "213", "Default/File System"],
          ],
        },
        {
          type: "p",
          text: "Without no-store, Chromium wrote the whole response into its HTTP cache, right next to the encrypted OPFS file. The fix is one call on the endpoint, .WithNoStore(), and the key endpoint sends the same header. The test keeps both the clean case and the leaking control.",
        },
        {
          type: "p",
          text: "The second is DuckDB's external file cache, which keeps its own copy of file data it has read. In earlier testing, registering a refreshed file under a name DuckDB had already read made queries fail with \"TProtocolException: Invalid data\", so the app runs SET GLOBAL enable_external_file_cache = false right after connecting.",
        },
        {
          type: "note",
          text: "In this repository's runs with DuckDB 1.5.4, the same refresh (1,000,000 rows, then 900,000 rewritten rows under the same name, on two connections) returned the new data with the cache on and off, so the failure did not reproduce. The line stays as a guard: the cache only duplicates buffers already in memory, and a test checks that it is off.",
        },
      ],
    },
    {
      id: "results",
      heading: "Results",
      blocks: [
        {
          type: "table",
          caption: "Mac mini, Apple M4 (10 cores), 16 GB, macOS 27.2.1, Chromium 159.0.8154.6 headless. 100 MB of incompressible data, median of 3 runs.",
          head: ["100 MB", "Plain OPFS", "Encrypted", "Added", "AES-GCM alone"],
          rows: [
            ["Write", "75 ms", "123 ms", "+48 ms", "34 ms"],
            ["Read", "22 ms", "63 ms", "+41 ms", "47 ms"],
          ],
        },
        {
          type: "table",
          caption: "Same machine, median of 3. The decrypted bytes matched the source on every run.",
          head: ["Round trip", "Save: encrypt and write", "Load: read and decrypt"],
          rows: [
            ["100 MB", "123 ms", "63 ms"],
            ["300 MB", "376 ms", "169 ms"],
          ],
        },
        {
          type: "table",
          caption: "The demo page on a published Release build over localhost. A miss includes the download.",
          head: ["Demo page, 1,000,000 rows (17.8 MB of Parquet)", "Time"],
          rows: [
            ["First load, cache miss", "845 ms"],
            ["After a reload, cache hit", "33.5 ms"],
            ["Sample query: totals by currency and the top 10 accounts", "121 ms"],
            ["After one flipped bit, cache miss", "831 ms"],
            ["Another user on the same profile, cache miss", "831 ms"],
          ],
        },
        {
          type: "p",
          text: "The added time is about the cost of AES-GCM itself, which ran at 2.1 to 2.9 GB/s here. Writes vary more from run to run than reads because the OS decides when to flush, so every run is listed in docs/results.md. Expect more on machines with slower AES hardware or fewer, shared cores.",
        },
        {
          type: "list",
          items: [
            "A 1,000,000-row Parquet file stored, decrypted and queried through the glue matched the server's totals and its SHA-256.",
            "A wrong key, a flipped bit, a renamed copy, an old plaintext file and a truncated file each gave a cache miss and were deleted.",
            "A browser restarted on the same profile hit the cache after signing in again, and a same-session refresh showed the new data on two connections.",
            "The server's key matched an independent HKDF-SHA256 implementation that was itself checked against the RFC 5869 test vectors.",
          ],
        },
        {
          type: "note",
          text: "17 server tests (xUnit and WebApplicationFactory) and 12 browser tests (Playwright) passed. CI runs both on every push, in Microsoft Edge when the runner has it. The published timings come from one machine only.",
        },
      ],
    },
    {
      id: "limits",
      heading: "Limits and trade-offs",
      blocks: [
        {
          type: "list",
          items: [
            "The file is encrypted and decrypted in one piece, which keeps the code short but holds the whole file, encrypted and decrypted, in memory while it decrypts. It was tested to 300 MB; much larger files would need chunked encryption.",
            "There is no offline start: the key comes from the server once per session.",
            "One key covers all of a user's cached files, so rotation is all or nothing: bump Version and every cache misses once.",
            "The master secret is a single point of trust on the server.",
            "The numbers come from one Mac in headless Chromium. Edge on Windows, where the DevTools policy applies, was not measured.",
            "The demo sign-in is fake. A real app needs only a stable user id from its identity provider.",
          ],
        },
      ],
    },
  ],
  evidence: [
    { label: "Design, threat model and how to run it", path: "README.md" },
    { label: "Measured results with machine, OS, browser and versions", path: "docs/results.md" },
    { label: "Integration guide for an existing app", path: "docs/INTEGRATION.md" },
    { label: "Encryption at rest in OPFS", path: "src/Client/wwwroot/js/opfsCrypto.js" },
    { label: "Server tests", path: "tests/Server.Tests" },
    { label: "Browser tests", path: "tests/browser" },
    { label: "Profile disk scans, including the HTTP cache control", path: "tests/browser/disk.spec.ts" },
    { label: "CI workflow", path: ".github/workflows/ci.yml" },
  ],
};
