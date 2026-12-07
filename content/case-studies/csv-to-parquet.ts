import type { CaseStudy } from "./types";

export const csvToParquet: CaseStudy = {
  slug: "csv-to-parquet",
  repo: "CSVToParquet",
  title: "Streaming CSV and JSON to Parquet for Blazor analytics",
  seoTitle: "CSV and JSON to Parquet with Rust, .NET and DuckDB-WASM",
  seoDescription:
    "Stream CSV, Base64 CSV and JSON to ZSTD Parquet with .NET, Rust and C. See measured upload conversion and Blazor dashboard performance.",
  kicker: "CSV to Parquet",
  summary:
    "An ASP.NET Core service converts CSV, Base64 CSV and JSON to ZSTD Parquet with Rust and C. A Blazor benchmark compares DuckDB-WASM, typed JSON and server-side aggregation on the same financial records.",
  finding:
    "At 40,000 rows and 20 Mbit/s, Parquet cut warm dashboard latency by 48%, while a first visit took 30% longer as DuckDB downloaded and initialized.",
  published: "2026-10-26",
  updated: "2026-12-07",
  stack: [".NET 10", "Rust", "DuckDB-WASM", "C11", "Apache Arrow", "Parquet", "Blazor WebAssembly", "NuGet"],
  facts: [
    { label: "Representative workload", value: "40,000 synthetic financial records · 7.98 MB decoded JSON" },
    { label: "Dashboard data transfer", value: "1.13 MB ZSTD Parquet · 2.41 MB Brotli JSON" },
    { label: "Deployment", value: "ASP.NET Core on IIS or Kestrel · CsvToParquet package on NuGet" },
  ],
  links: [{ label: "NuGet package", href: "https://www.nuget.org/packages/CsvToParquet" }],
  sections: [
    {
      id: "problem",
      heading: "Two workloads, two benchmarks",
      blocks: [
        {
          type: "p",
          text: "The upload API converts files supplied by a client. The dashboard benchmark starts from structured records on the server and tests how quickly a browser can fetch, query and render them. These paths have different bottlenecks, so their timings are reported separately.",
        },
      ],
    },
    {
      id: "architecture",
      heading: "Convert uploads as they arrive",
      blocks: [
        {
          type: "flow",
          label: "Native upload to a DuckDB-readable Parquet file",
          nodes: [
            { title: "CSV, Base64 CSV, or JSON", note: "Raw CSV, a multipart .csv file, a JSON array, or NDJSON", edge: "HTTP upload" },
            { title: "ASP.NET Core", note: "Admission, streaming decompression and Base64 decoding", edge: "Growing disk spool" },
            { title: "Rust or C writer", note: "Shared worker pools parse and encode column chunks", edge: "ZSTD Parquet" },
            { title: "Client", note: "Download the file or query a retained result over HTTP ranges" },
          ],
        },
        {
          type: "table",
          head: ["POST endpoint", "Body"],
          rows: [
            ["/api/convert/base64-csv-to-zstd-parquet", "Base64 text of a UTF-8 CSV file"],
            ["/api/convert/json-to-zstd-parquet", "Raw UTF-8 JSON array or NDJSON"],
            ["/api/convert/csv-to-zstd-parquet", "Raw UTF-8 CSV or one .csv file in a multipart upload"],
          ],
        },
        {
          type: "p",
          text: "Rust uses Apache Arrow and Parquet. The C engine writes Parquet directly and offers matching routes under /api/convert/c/. Both overlap upload with inference and can encode row groups during upload when a schema is declared or remembered. The original DuckDB CSV and JSON endpoints still use one COPY on a shared instance.",
        },
        {
          type: "p",
          text: "The ASP.NET Core app bundles both native libraries for Windows x64 and ARM64, Linux x64 and ARM64, and macOS ARM64. Building and publishing the API from those binaries requires the .NET SDK. The optional benchmark dashboard uses a Node build step to bundle DuckDB-WASM and its Parquet extension locally.",
        },
      ],
    },
    {
      id: "nuget",
      heading: "Use the converters in any .NET app",
      blocks: [
        {
          type: "p",
          text: "Both native engines are also published on NuGet as CsvToParquet, at nuget.org/packages/CsvToParquet, for .NET 8 and later. The package carries the native libraries for Windows x64 and ARM64, Linux x64 and ARM64 (glibc 2.28 or later) and macOS ARM64 (12 or later), so an app needs no Rust or C toolchain. Install it with dotnet add package CsvToParquet.",
        },
        {
          type: "list",
          items: [
            "CsvToParquetConverter.ConvertCsv and ConvertJson convert a file to a Parquet file, memory-mapping the input.",
            "ConvertCsvAsync and ConvertJsonAsync convert from stream to stream while the input arrives, and write the output asynchronously.",
            "ParquetConversionOptions choose the C or Rust engine, the ZSTD level, the CSV delimiter and an optional exact schema.",
          ],
        },
        {
          type: "note",
          text: "Each release is packed and smoke-tested on all five platforms in CI. The package is installed into a fresh app on .NET 8 and .NET 10. It is then published from GitHub Actions with nuget.org Trusted Publishing, so no long-lived API key is stored.",
        },
      ],
    },
    {
      id: "decisions",
      heading: "Preserving financial data",
      blocks: [
        {
          type: "p",
          text: "The native converters infer from the entire file or accept column names and types through X-Parquet-Schema. Exact decimal columns retain their precision and scale. Account IDs with leading zeros can remain text. The readers distinguish SQL NULL from quoted empty text and normalize offset timestamps to their UTC instant. The dashboard uses synthetic records. Production record access belongs on the server before any dataset is distributed.",
        },
        {
          type: "note",
          text: "The follow-up fidelity work checks compressed upload completion, declared schema handling on the original CSV route, NULL versus empty text in the DuckDB comparisons, floating-point precision and mixed JSON token types. Verification opens each response in DuckDB, checks the ordered column names and types, then compares rows in both directions with EXCEPT ALL so duplicates count.",
        },
      ],
    },
    {
      id: "upload-benchmarks",
      heading: "Upload conversion performance",
      blocks: [
        {
          type: "table",
          caption: "Fidelity revision, 40,000 records, Apple M4 loopback HTTP. 24 warm requests per case, with declared schemas and ZSTD level 3. Times cover upload through download.",
          head: ["Input", "Rust P50 / P95", "C P50 / P95", "DuckDB P50 / P95"],
          rows: [
            ["Raw JSON", "13.1 / 14.5 ms", "10.9 / 29.2 ms", "106.7 / 123.7 ms"],
            ["Raw CSV", "7.1 / 14.3 ms", "6.7 / 14.1 ms", "29.3 / 34.3 ms"],
            ["Base64 CSV", "8.3 / 14.6 ms", "7.8 / 22.7 ms", "30.6 / 36.0 ms"],
          ],
        },
        {
          type: "p",
          text: "C had the lowest median on all three 40,000-row uploads. Rust had lower P95 on JSON and Base64 CSV. PyArrow opened every engine and format combination at 10,000, 40,000 and 100,000 rows and compared the values and types to the synthetic source before timing.",
        },
        {
          type: "table",
          caption: "Previously reported streaming results on a 4-core Linux container, loopback, best reported runs at ZSTD level 3.",
          head: ["Input", "Rust", "C", "Legacy DuckDB CSV"],
          rows: [
            ["100 MB CSV", "0.33 s", "0.36 s", "1.53 s"],
            ["500 MB CSV", "1.40 s", "1.58 s", "6.66 s"],
            ["210 MB JSON array", "0.56 s", "0.43 s", "—"],
            ["210 MB JSON array, remembered schema", "0.54 s", "0.36 s", "—"],
          ],
        },
        {
          type: "p",
          text: "Rust led the larger raw CSV runs in the Linux experiment. C led the large JSON and NDJSON runs. The repository also documents the earlier macOS crossover with a previous Rust writer and a different workload.",
        },
      ],
    },
    {
      id: "dashboard",
      heading: "Blazor dashboard performance",
      blocks: [
        {
          type: "p",
          text: "The dashboard applies the same filters, grouping, sorting and pagination to each engine. Typed JSON materializes C# records and queries with LINQ. DuckDB-WASM queries Parquet in a worker and returns just aggregates and the visible rows. The server reference sends a small JSON snapshot. The dashboard exposes cold and warm repetitions and exports real samples.",
        },
        {
          type: "table",
          caption: "Published Release build, 40,000 records, three Chromium runs per engine and mode. Median times.",
          head: ["Condition", "Brotli JSON + LINQ", "ZSTD Parquet + DuckDB", "Server aggregation"],
          rows: [
            ["Loopback, warm first dashboard", "2,575.5 ms", "100.0 ms", "43.4 ms"],
            ["Loopback, cold navigation to interactive", "2,865.6 ms", "787.5 ms", "303.5 ms"],
            ["20 Mbit/s, warm first dashboard", "1,132.0 ms", "587.9 ms", "101.1 ms"],
            ["20 Mbit/s, cold navigation to interactive", "3,950.1 ms", "5,149.0 ms", "1,542.7 ms"],
            ["20 Mbit/s, rendered warm filter", "49.7 ms", "49.7 ms", "99.1 ms"],
          ],
        },
        {
          type: "p",
          text: "The Parquet response used 53% fewer bytes than Brotli JSON. A cold browser also downloaded 5.89 MB of DuckDB assets, and at 5 Mbit/s the cold median rose from 8.76 s to 17.18 s. At 40,000 rows the local Europe filter query dropped from 25.54 to 10.83 ms on loopback. The rendered filter still took about 50 ms for either engine.",
        },
        {
          type: "p",
          text: "The .NET managed heap estimate fell from 32.90 MB to 5.28 MB, while DuckDB used 34.93 MB of WASM linear memory capacity. The browser probes did not establish total browser memory savings. Warm loopback gains appeared at 10,000 rows, the smallest tested size. Apache Arrow IPC and the cold crossover on throttled networks remain unmeasured.",
        },
        {
          type: "note",
          text: "Server aggregation had the quickest first render in these runs. Parquet earned its extra startup cost when the browser was warm and users could reuse the downloaded data for local analysis. Generating Parquet from structured records also saved 11 ms at the server median versus serializing and reading JSON first.",
        },
      ],
    },
    {
      id: "results",
      heading: "Original DuckDB baseline",
      blocks: [
        {
          type: "p",
          text: "Reported in the repository's README, comparing the parallel-request design against the previous behaviour (a fresh DuckDB instance per request, COPY on a thread-pool thread, two conversions at once):",
        },
        {
          type: "table",
          caption:
            "Measured by the repository's author on a 4-core, 16 GB Linux container with a 50 MB CSV. Not re-run for this write-up.",
          head: ["", "Before", "After"],
          rows: [
            ["First conversion after startup", "618 ms", "530 ms"],
            ["One conversion, server idle", "441 ms", "372 ms"],
            ["8 conversions in parallel, default settings", "2,676 ms", "2,409 ms"],
            ["GET /openapi/v1.json during 8 conversions", "940 ms", "43 ms"],
            ["50-row conversion during 8 conversions", "487 ms", "42 ms"],
          ],
        },
        {
          type: "p",
          text: "The last two rows are the point: converting no longer holds thread-pool threads, so the rest of the service stays responsive while the CPU is busy. Raw throughput of eight simultaneous conversions on four cores is unchanged (2,511 ms against 2,589 ms, within run-to-run noise) because at that point the CPU is the limit. The plan also records interrupt latency over a 100 MB CSV at default settings: 57 ms typical and 617 ms worst.",
        },
        {
          type: "p",
          text: "The original DuckDB endpoint was also measured for this write-up with a 3.2 GB input.",
        },
        {
          type: "table",
          caption: "One 3.21 GB CSV (47 million rows) converted to a 604 MB Parquet file, a fresh server per run.",
          head: ["Setting", "Runs", "Wall time", "Peak server memory"],
          rows: [
            ["Defaults (DuckDB's own memory limit)", "4", "20.0 to 24.2 s", "1.8 to 2.8 GB"],
            ["DuckDbMemoryLimit = 1GB", "3", "19.6 to 23.5 s", "0.77 to 0.88 GB"],
          ],
        },
        {
          type: "p",
          text: "By default DuckDB may use about 80% of RAM, so the 1.8 to 2.8 GB peak is not a bound. With an explicit 1 GB limit the process stayed under 0.9 GB for the same input at similar speed and the same output size, so the configured limit, not the file size, sets the ceiling. The idle service sits at about 127 MB, and the work folder was empty after a clean shutdown. The CSV compressed 5.3 times, which depends on the data and should not be generalised.",
        },
        {
          type: "note",
          text: "Method: a seeded synthetic CSV (7 columns: integer id, account string, date, decimal amount, currency, status and a three-word note) uploaded with curl -T over loopback to the Release build on an Apple M4 (10 cores, 16 GB, macOS 27.0.1, .NET SDK 10.0.302). Wall time is curl's total, covering upload to disk, conversion and download. Memory is the process's resident set sampled every 100 ms, so very short peaks could be missed. This is a single machine and a handful of runs: indicative, not a controlled benchmark. The generator script is not part of the repository.",
        },
      ],
    },
  ],
  evidence: [
    { label: "Current routes, native architecture and streaming measurements", path: "README.md" },
    { label: "Financial dashboard methodology and results", path: "PERFORMANCE_REPORT.md" },
    { label: "Earlier Rust conversion comparison and raw samples", path: "benchmarks/rust-comparison/README.md" },
    { label: "Raw browser and server results", path: "benchmarks/results" },
    { label: "Bundled native libraries and deployment", path: "native/README.md" },
    { label: "NuGet package API and platforms", path: "src/CsvToParquet/README.md" },
    { label: "Package smoke test, run on every platform in CI", path: "tests/PackageSmoke" },
    { label: "Release workflow with Trusted Publishing", path: ".github/workflows/release.yml" },
    { label: "Test suite", path: "tests/CsvToParquet.Api.Tests" },
  ],
};
