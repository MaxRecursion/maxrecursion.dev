// A detail page per featured project at /projects/<slug>. Each one targets the words people search for
// (the product name and the problem it solves) and links to the live app and the source.
// Every claim here restates the project's entry in projects.ts or its repository; nothing is added
// that the repository does not back.
import { featured, overrides } from "./projects";

export type ProjectPage = {
  /** URL segment under /projects. Carries the search phrase where the name alone is ambiguous. */
  slug: string;
  /** <title> before the site suffix; 60 characters or fewer with the suffix where possible. */
  title: string;
  /** Compact name for links to the detail page. */
  shortTitle?: string;
  /** Meta description, 155 characters or fewer so Google shows it whole. */
  description: string;
  /** Lead paragraph under the H1. */
  lead: string;
  /** Longer explanation: what it is, who it is for, how it works. */
  about: string[];
  /** Short, factual feature list. */
  features: string[];
  /** schema.org applicationCategory. */
  category: string;
  operatingSystem: string;
  free?: boolean;
};

export const projectPages: Record<string, ProjectPage> = {
  officetax: {
    slug: "officetax",
    title: "OfficeTax — Is the raise worth the commute?",
    shortTitle: "OfficeTax",
    description:
      "Compare remote, hybrid and office job offers. OfficeTax shows how much of a raise survives the commute and what salary would let you break even.",
    lead: "A job offer pays more, but now you’ll spend three days a week in the office. How much of that raise will you keep, and how many hours will you spend getting there?",
    about: [
      "Enter take-home pay, bonuses and a weekly schedule for each job. OfficeTax subtracts travel, parking, meals and other office costs from yearly income. It also converts time on the road into working days.",
      "Set a value for an hour of your time to see a second break-even salary alongside the cash calculation. Change the number of office days to see how much a more flexible schedule would be worth.",
    ],
    features: [
      "Effective hourly pay including travel time",
      "Minimum raise and monthly pay needed to break even",
      "Fuel, cab fare and public transit costs",
      "Saved scenarios and shareable comparisons",
    ],
    category: "FinanceApplication",
    operatingSystem: "Web browser",
    free: true,
  },
  agentROI: {
    slug: "agent-roi",
    title: "Agent ROI — AI coding costs on Mac",
    shortTitle: "Agent ROI",
    description:
      "Agent ROI is a Mac app in development that compares AI coding subscriptions against your usage, plan limits and monthly budget.",
    lead: "Could one subscription cover the coding work you split across several AI tools? Agent ROI is a native Mac app in development that compares your usage with each plan’s limits.",
    about: [
      "Start with sample data or choose which usage sources to connect. For Claude Code, the app reads token counts, model names, timestamps and session IDs. It skips prompts, replies and code.",
      "Agent ROI replays the workload against candidate plans and estimates spending in rupees. If part of the workload is unknown, it leaves the question of coverage open.",
    ],
    features: [
      "Monthly costs and projected annual savings",
      "Usage history and a menu bar summary",
      "Weekly price checks and alerts for plan changes",
      "Local storage with SwiftData",
    ],
    category: "DeveloperApplication",
    operatingSystem: "macOS",
  },
  PulseOps: {
    slug: "pulseops",
    title: "PulseOps — Blazor app monitoring",
    shortTitle: "PulseOps",
    description:
      "Trace slow starts, failed requests and incidents in Blazor WebAssembly apps with PulseOps, a self-hosted monitoring dashboard built on .NET and SQLite.",
    lead: "When a report fails in a Blazor WebAssembly app, PulseOps lets you open the browser session, follow the request to the failing service and see when it recovered.",
    about: [
      "The browser SDK records startup milestones, navigation, network requests and operations you choose to track. A local demo lets you run a report twice, once successfully and once with an HTTP 503, then inspect both traces.",
      "One ASP.NET Core process can serve the dashboard, collect events and run background checks. SQLite keeps the data on the host.",
    ],
    features: [
      "Browser startup timings and Web Vitals",
      "Session history, request traces and exceptions",
      "Incident detection, acknowledgement and recovery",
      "Email and webhook notifications",
    ],
    category: "DeveloperApplication",
    operatingSystem: "Web browser",
  },
  "encrypted-opfs-duckdb": {
    slug: "encrypted-parquet",
    title: "Encrypted Parquet in the browser",
    shortTitle: "Encrypted Parquet",
    description:
      "A Blazor experiment measures how much time DuckDB-Wasm spends decrypting Parquet pages during a query and when loading the data into memory pays off.",
    lead: "How much does it cost to query an encrypted file in the browser? This Blazor experiment measures the trade-off between decrypting pages on demand and loading a table into memory once.",
    about: [
      "The server encrypts the Parquet file before download. The browser saves it unchanged in the Origin Private File System (OPFS). DuckDB-Wasm decrypts the pages each query reads, leaving the file on disk encrypted.",
      "In Chromium on an Apple M4, a query that grouped totals by currency and ranked the top ten accounts took 186 ms on a million synthetic rows. Loading the table into memory took 282 ms up front and brought the same query down to 32 ms.",
    ],
    features: [
      "Server-side Parquet modular encryption",
      "Benchmarks for single-column and full-table scans",
      "Comparison with a browser cache encrypted using Web Crypto",
      "Step-by-step Blazor integration guide",
    ],
    category: "DeveloperApplication",
    operatingSystem: "Web browser",
  },
  "parquet-service-net10": {
    slug: "parquet-service",
    title: "Parquet Service in .NET 10 and FastAPI",
    shortTitle: "Parquet Service",
    description:
      "Compare two implementations of a file conversion API. Both queue uploads with RabbitMQ, track jobs in PostgreSQL and return one Parquet file per job.",
    lead: "Upload a spreadsheet, check the job status and download a Parquet file. Two prototypes implement the same workflow, one in C# with ASP.NET Core and one in Python with FastAPI.",
    about: [
      "What happens if the queue goes offline during an upload? Both APIs store the file in S3 and commit the job and its outgoing message together in PostgreSQL. The client can check the job before RabbitMQ comes back online.",
      "A background process sends pending messages to the queue and recovers stalled jobs. Each worker claims a job before it starts, so a duplicate message can’t overwrite a completed conversion.",
    ],
    features: [
      "CSV, XLSX and JSON-wrapped CSV inputs",
      "Separate processes for uploads and conversion",
      "Retries for temporary failures and expired worker leases",
      "Local demos with Docker Compose or Kubernetes",
    ],
    category: "DeveloperApplication",
    operatingSystem: "Linux",
  },
  AutoVerse: {
    slug: "autoverse",
    title: "AutoVerse: 3D engine sound lab and car lessons",
    description:
      "Explore AutoVerse's 19 production-engine presets, inline-three to V10, with synthesized sound, moving 3D cutaways and free lessons on how cars work.",
    lead: "AutoVerse is a free, browser-based guide to how cars work. Learn through lessons and quizzes, then explore its signature Engine Sound Lab: 19 production-engine presets from inline-three to V10, with synthesized sound and moving 3D cutaways.",
    about: [
      "Compare engine firing rhythms, adjust RPM and throttle, and inspect pistons, connecting rods, crankshafts, cams and valves. Continuous exhaust-gas animation follows the exhaust plumbing, while bank-angle and crankpin experiments reveal how geometry changes the firing rhythm. Audio is synthesized rather than recorded; the cutaways and gas effects are illustrative teaching models.",
      "A course sidebar shows your position and next lesson. Each screen leads with one main action, and a lesson's 3D scene stays in view beside its explanation. Light and dark themes switch instantly. Lessons cover engines, gearboxes, brakes, suspension and other car systems; progress stays in your browser.",
      "React Three Fiber provides the 3D scenes, and an AudioWorklet synthesizes the engine sound. The Vite app prerenders its routes to static HTML and is checked with content validation, Vitest and Playwright.",
    ],
    features: [
      "19 production-engine presets, from inline-three to V10",
      "Synthesized firing rhythms with RPM and throttle controls",
      "Moving 3D cutaways and continuous exhaust-gas animation",
      "Experimental bank-angle and crankpin controls for V engines",
      "Course navigation, quizzes and browser-local progress",
      "3D scenes that stay in view beside a lesson's explanation",
      "Light and dark themes, on desktop and phone",
      "Free, in the browser, with no sign-up",
    ],
    category: "EducationalApplication",
    operatingSystem: "Web browser",
    free: true,
  },
  DataDrivenSIP: {
    slug: "tithi-sip-planner",
    title: "Tithi SIP planner: does your SIP date matter?",
    description:
      "Tithi is a SIP planner for Indian mutual funds: it compares every SIP start date from the 1st to the 28th over a fund's full NAV history.",
    lead: "Tithi is a SIP planner that answers one question with data: does the day of the month you start a SIP change your returns? Pick an Indian mutual fund and it compares every start date from the 1st to the 28th over the fund's full NAV history.",
    about: [
      "A SIP (systematic investment plan) invests a fixed amount in a mutual fund on the same date every month. Advice about the best SIP date is common; evidence is not. Tithi runs the same monthly SIP on each of the 28 possible dates, computes the XIRR for each, and shows which date did best and by how much.",
      "Each fund page opens with one answer: the best date, how much weight it deserves, and the gap between the best and worst dates. A month calendar beside it shows every date's XIRR, and picking the date you already use compares it with the best one. When the gap looks like chance, the page says 'Date barely matters'.",
      "A nightly GitHub Actions pipeline refreshes each fund’s NAV history and calculates returns. It also ranks dates over rolling three-year periods to show how consistently a date performed.",
    ],
    features: [
      "Historical SIP date comparisons for Indian mutual funds",
      "XIRR for every date from the 1st to the 28th, on a month calendar",
      "Compares the date you already use with the best one",
      "Uses each fund's full NAV history, refreshed nightly",
      "Says 'Date barely matters' when the difference looks like chance",
    ],
    category: "FinanceApplication",
    operatingSystem: "Web browser",
  },
  ActiveAero_F1: {
    slug: "unseen-f1-aerodynamics",
    title: "UNSEEN: interactive 3D F1 aerodynamics explainer",
    description:
      "UNSEEN is an interactive 3D explainer of a 2026 Formula 1 car: change speed, wing mode or ride height and watch downforce, drag and energy respond.",
    lead: "UNSEEN is an interactive 3D explainer of a 2026 Formula 1 car. Change the speed, the active-aero wing mode or the ride height, and watch downforce, drag, power and energy respond live.",
    about: [
      "It is organised as six stations, each driven by a documented physics model that is kept separate from the Three.js scene, so the numbers can be checked without the graphics.",
      "Quantities that teams do not publish are labelled as estimates, and if the detailed car model fails to load, a procedural car is drawn instead so the explainer still works.",
    ],
    features: [
      "Six interactive stations on 2026 F1 aerodynamics and energy",
      "Live downforce, drag and power readouts",
      "Physics models documented and separate from rendering",
      "Built with Three.js and WebGL 2, tested with Vitest",
    ],
    category: "EducationalApplication",
    operatingSystem: "Web browser",
  },
  Archeo: {
    slug: "archeo",
    title: "Archeo: interactive architecture maps of GitHub repos",
    description:
      "Archeo turns public GitHub repos into interactive architecture maps: trace JavaScript and TypeScript imports and inspect source at the analysed commit.",
    lead: "Archeo, the codebase archaeologist, maps any public JavaScript or TypeScript codebase on GitHub. See which folders, files and packages import each other, then open the source at the exact line, pinned to the commit analysed.",
    about: [
      "Connections come from deterministic source parsing, so every one is tied to a file and a line. Select anything on the map to list what it imports and what imports it. The link keeps the repository, branch, view and selection, so a refresh or a shared link returns to the same place, and maps can be exported as SVG.",
      "Change impact compares branches or commits using an explicitly simulated demo, with optional self-hosted Laya decisions once an operator has set it up.",
    ],
    features: [
      "Import maps of any public JavaScript or TypeScript repository on GitHub",
      "Folder and file views, with packages shown on request",
      "Source opened at the importing line, pinned to the analysed commit",
      "Links that restore the same map, view and selection",
      "SVG export",
      "Light and dark modes",
    ],
    category: "DeveloperApplication",
    operatingSystem: "Web browser",
  },
  irontrail: {
    slug: "irontrail",
    title: "IRONTRAIL: Ojas's Monster Rally browser game",
    description:
      "IRONTRAIL is a monster-truck browser game: ten tracks, nitro jumps, a cannon and a boss, with touch, keyboard and gamepad controls in one offline file.",
    lead: "IRONTRAIL, Ojas's Monster Rally, is a red-and-black monster-truck adventure. Race ten tracks, charge nitro through jumps and roadside smashes, stop a giant with one cannon shot, and challenge Iron Maw.",
    about: [
      "The game runs physical suspension and vehicle collisions at a fixed 120 Hz with interpolated Canvas rendering, plus slow-motion cannon shots, synthesized music, ghost replays and upgrades, all in one offline HTML file.",
      "Picture controls and live star goals make it playable for young children, and it supports touch, keyboard and gamepad.",
    ],
    features: [
      "Ten tracks and a boss race",
      "Touch, keyboard and gamepad controls",
      "Ghost replays and upgrades",
      "Runs offline from a single HTML file",
    ],
    category: "GameApplication",
    operatingSystem: "Web browser",
  },
  DiskLens: {
    slug: "disklens",
    title: "DiskLens: macOS disk space analyzer for developers",
    description:
      "DiskLens is a native macOS disk space analyzer for developer machines, with an interactive treemap and cleanup suggestions that never act without approval.",
    lead: "DiskLens is a native macOS disk-space analyzer built for developer machines. It shows where the space went in an interactive treemap and recommends cleanups, none of which run without a preview and your explicit approval.",
    about: [
      "Scans are read-only and attribute every byte to exactly one category, so totals add up. Reclaimable-space estimates account for APFS clones and hard links, which naive tools double count.",
    ],
    features: [
      "Interactive treemap of disk usage",
      "Developer-aware categories and cleanup suggestions",
      "Read-only scans; nothing is deleted without approval",
      "APFS clone and hard-link aware estimates",
    ],
    category: "UtilitiesApplication",
    operatingSystem: "macOS",
  },
  "gitflow-studio": {
    slug: "gitflow-studio",
    title: "GitFlow Studio: native macOS Git client with 3-way merge",
    description:
      "GitFlow Studio is a native macOS Git client with an editable three-way merge workspace, line staging, branches, worktrees and visual conflict resolution.",
    lead: "GitFlow Studio is a native macOS Git client with an editable three-way merge workspace. Stage individual lines, manage branches and worktrees, and resolve merge, rebase, cherry-pick and revert conflicts visually.",
    about: [
      "It is written in SwiftUI and TextKit 2 on top of the installed Git, with 79 core tests, native UI regression coverage on Apple Silicon and Intel, and real Instruments captures.",
      "It is an engineering preview: Developer ID signing and notarization are still pending.",
    ],
    features: [
      "Editable three-way merge workspace",
      "Line-level staging",
      "Branch and worktree management",
      "Visual merge, rebase, cherry-pick and revert conflicts",
    ],
    category: "DeveloperApplication",
    operatingSystem: "macOS",
  },
  Xposter: {
    slug: "xposter",
    title: "Xposter: local LLM automation for X",
    description:
      "Xposter is a local automation system for X: scheduled timeline scraping, scoring, LLM-drafted replies and posts, and a dashboard with phone notifications.",
    lead: "Xposter is a local automation system for X: scheduled timeline scraping, scoring and filtering, LLM-drafted replies and posts, and a dashboard with phone notifications.",
    about: [
      "Playwright ingests the timeline and feeds a scoring pipeline, with optional retrieval-augmented context from Voyage embeddings. Everything sits in a single SQLite database behind a local dashboard, covered by a Vitest suite.",
    ],
    features: [
      "Scheduled timeline ingest with Playwright",
      "Scoring and filtering pipeline",
      "LLM-drafted replies with optional RAG context",
      "Local dashboard and phone notifications",
    ],
    category: "DeveloperApplication",
    operatingSystem: "macOS, Linux",
  },
};

export type ProjectPageEntry = ProjectPage & { repo: string };

/** Detail pages in the homepage's display order. */
export const projectPageList: ProjectPageEntry[] = featured.flatMap((repo) =>
  projectPages[repo] ? [{ ...projectPages[repo], repo }] : [],
);

export const projectPageBySlug = (slug: string) => projectPageList.find((p) => p.slug === slug);

/** Older entries use the part of the title before the colon as the link text. */
export const projectLinkText = (p: ProjectPage) => p.shortTitle ?? p.title.split(":")[0];

/** Display name, live URL and the rest of the curated card data for a detail page. */
export const projectCard = (repo: string) => overrides[repo] ?? {};
