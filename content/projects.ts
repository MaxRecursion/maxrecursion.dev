export const topics = ["Finance", "Developer tools", "Data systems", "Interactive"] as const;
export type Topic = (typeof topics)[number];

export type ProjectOverride = {
  title?: string;
  topic?: Topic;
  status?: string;
  /** Include this project even when absent from the public GitHub feed. */
  standalone?: boolean;
  description?: string;
  tags?: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  liveLabel?: string;
  technicalUrl?: string;
  /** A public branch or pull request, when the default branch has only a README. */
  sourceUrl?: string;
  sourceLabel?: string;
  /** Two implementations can share a page while keeping both source links. */
  alternative?: { repo: string; label: string };
};

export const highlights = [
  "officetax", "agentROI", "ActiveAero_F1",
  "parquet-service-net10", "Archeo", "PulseOps",
];

/** Display order for the full collection and each topic. */
export const featured = [
  ...highlights,
  "encrypted-opfs-duckdb", "DataDrivenSIP", "AutoVerse",
  "gitflow-studio", "irontrail", "DiskLens",
  "Xposter", "SirenFlasher", "maxrecursion.dev",
];

export const caseStudyRepos = ["encrypted-opfs-webcrypto", "CSVToParquet", "f1analyst"];
export const hidden = ["HealthVault"];

export const overrides: Record<string, ProjectOverride> = {
  officetax: {
    title: "OfficeTax",
    topic: "Finance",
    description: "How much of a raise survives the commute? Compare two jobs in cash, travel time and hours worked.",
    tags: ["React", "TypeScript", "Vite"],
    image: "/projects/officetax.jpg",
    imageAlt: "OfficeTax compares two job offers and shows how travel costs and time change the value of a raise.",
    liveUrl: "https://officetax.vercel.app",
    liveLabel: "Compare offers",
  },
  agentROI: {
    title: "Agent ROI",
    topic: "Developer tools",
    status: "In development",
    description: "Replay your AI coding workload on a Mac to see whether one subscription could cover it within budget.",
    tags: ["Swift", "SwiftUI", "SwiftData", "macOS"],
    image: "/projects/agent-roi.png",
    imageAlt: "Agent ROI uses fictional sample data to compare four subscriptions with one plan and show estimated savings.",
    sourceUrl: "https://github.com/MaxRecursion/agentROI/pull/1",
    sourceLabel: "View PR",
  },
  "parquet-service-net10": {
    title: "Parquet Service",
    topic: "Data systems",
    description: "Compare C# and Python services that queue spreadsheet and CSV uploads and convert each file to Parquet.",
    tags: [".NET 10", "FastAPI", "RabbitMQ", "PostgreSQL"],
    image: "/projects/parquet-service.svg",
    imageAlt: "File uploads pass through a queue to a worker that writes a Parquet file.",
    sourceLabel: ".NET",
    alternative: { repo: "parquet-service", label: "FastAPI" },
    technicalUrl: "https://github.com/MaxRecursion/parquet-service-net10/blob/main/docs/architecture.md",
  },
  "encrypted-opfs-duckdb": {
    title: "Encrypted Parquet",
    topic: "Data systems",
    description: "Measure what it costs to decrypt Parquet a page at a time as DuckDB queries a million rows in the browser.",
    tags: ["Blazor", "DuckDB-Wasm", "OPFS", "Parquet"],
    image: "/projects/encrypted-parquet.png",
    imageAlt: "The Blazor benchmark compares ways to run queries on a local Parquet file.",
    technicalUrl: "https://github.com/MaxRecursion/encrypted-opfs-duckdb/blob/main/docs/results.md",
  },
  PulseOps: {
    topic: "Data systems",
    description: "Trace a slow Blazor startup or a failed request from the browser session to the service that handled it.",
    tags: [".NET 10", "Blazor", "SQLite"],
    image: "/projects/pulseops.svg",
    imageAlt: "A pulse and timing traces illustrate how PulseOps tracks a request.",
    technicalUrl: "https://github.com/MaxRecursion/PulseOps/blob/main/docs/Telemetry.md",
  },
  SirenFlasher: {
    topic: "Interactive",
    description: "A mobile experiment that pairs a looping ambulance siren with a red and white flashing display.",
    tags: ["React Native", "Expo", "JavaScript"],
    image: "/projects/siren-flasher.svg",
    imageAlt: "A red beacon surrounded by sound waves.",
    liveUrl: "https://maxrecursion.github.io/SirenFlasher/",
    liveLabel: "App info",
    sourceUrl: "https://github.com/MaxRecursion/SirenFlasher/tree/master",
  },
  "maxrecursion.dev": {
    topic: "Interactive",
    description: "This site’s desert follows the clock in Pune. Wind scatters sand and a seismograph picks up movement under the dunes.",
    tags: ["Next.js", "TypeScript", "Canvas 2D"],
    image: "/projects/portfolio.jpg",
    imageAlt: "The MaxRecursion homepage at dusk with an eclipse over the dunes.",
  },
  irontrail: {
    title: "IRONTRAIL",
    standalone: true,
    topic: "Interactive",
    description: "Race ten tracks in Ojas’s Monster Rally. Charge nitro on jumps and take on Iron Maw, all in one offline file.",
    tags: ["JavaScript", "Canvas 2D", "Planck.js", "Web Audio"],
    image: "/projects/irontrail-redline.jpg",
    imageAlt:
      "Latest Ojas Monster Rally gameplay: red spider-emblem truck, picture HUD, live star goals, fuel, nitro and single-charge cannon controls.",
    liveUrl: "https://irontrail.maxrecursion.dev",
    liveLabel: "Play game",
    technicalUrl: "https://github.com/MaxRecursion/irontrail/blob/main/HANDOFF.md",
  },
  "gitflow-studio": {
    title: "GitFlow Studio",
    status: "Preview",
    topic: "Developer tools",
    description: "Resolve Git conflicts in a three-way editor on macOS. Compare both changes as you edit the merged file.",
    tags: ["Swift 6", "SwiftUI", "AppKit", "Git CLI"],
    image: "/projects/gitflow-studio.jpg",
    imageAlt:
      "GitFlow Studio's merge workspace: the current and incoming versions of a conflicted Swift file side by side, with the merged result below and buttons to use current, use incoming or keep both.",
    liveUrl: "https://github.com/MaxRecursion/gitflow-studio/blob/main/Documentation/RELEASE_STATUS.md",
    liveLabel: "Preview status",
    technicalUrl: "https://github.com/MaxRecursion/gitflow-studio/blob/main/ARCHITECTURE.md",
  },
  Archeo: {
    topic: "Developer tools",
    description: "Map imports in a public JavaScript or TypeScript repo. Follow any connection to the exact line of code.",
    tags: ["React + Vite", "TypeScript", "React Flow", "Laya"],
    image: "/projects/archeo-import-map.jpg",
    imageAlt:
      "Archeo's home page: the headline 'Map any JavaScript or TypeScript codebase', a form for a GitHub repository and branch, and an example map of the imports between folders in Archeo's own source.",
    liveUrl: "https://archeo.maxrecursion.dev",
    liveLabel: "Map a repo",
    technicalUrl: "https://github.com/MaxRecursion/Archeo/blob/main/docs/ARCHITECTURE.md",
  },
  ActiveAero_F1: {
    title: "UNSEEN",
    topic: "Interactive",
    description: "Change the wing mode, speed and ride height of a 3D Formula 1 car and watch drag and downforce change.",
    tags: ["Three.js", "TypeScript", "WebGL 2", "Vitest"],
    image: "/projects/unseen.jpg",
    imageAlt:
      "UNSEEN's downforce station: a 3D Formula 1 car on a rolling road with force readouts, a speed slider and a force-versus-speed chart.",
    liveUrl: "https://unseen.maxrecursion.dev",
    liveLabel: "Explore the car",
  },
  AutoVerse: {
    topic: "Interactive",
    description: "Look inside a running engine. Compare the sound and movement of 19 engines, from an inline-three to a V10.",
    tags: ["React Three Fiber", "TypeScript", "Web Audio", "Playwright"],
    image: "/projects/autoverse-engine-lab.jpg",
    imageAlt:
      "AutoVerse's Engine Sound Lab running a Dodge Viper V10: a list of engines, speed and throttle controls, a moving 3D cylinder cutaway, engine data and exhaust-pressure traces, with the course outline at the side.",
    liveUrl: "https://autoverse.maxrecursion.dev",
    liveLabel: "Try the lab",
    technicalUrl: "https://github.com/MaxRecursion/AutoVerse/blob/main/docs/ARCHITECTURE.md",
  },
  DataDrivenSIP: {
    title: "Tithi",
    topic: "Finance",
    description: "Does your SIP date matter? Compare the historical returns for 28 monthly investment dates in an Indian mutual fund.",
    tags: ["React", "TypeScript", "Data pipeline", "Playwright"],
    image: "/projects/tithi-best-date.jpg",
    imageAlt:
      "Tithi's page for one mutual fund: 'The 26th' as the best SIP date, marked 'Thin edge', with three supporting figures beside a month calendar that shades each date by its return.",
    liveUrl: "https://tithi.maxrecursion.dev",
    liveLabel: "Compare dates",
  },
  Xposter: {
    topic: "Developer tools",
    description: "A local dashboard that ranks posts from an X timeline, drafts replies with an LLM and sends phone alerts.",
    tags: ["TypeScript", "Playwright", "SQLite", "RAG"],
    image: "/projects/xposter.svg",
    imageAlt: "Timeline posts are filtered and ranked to produce a draft reply.",
  },
  DiskLens: {
    topic: "Developer tools",
    description: "Find what’s using space on your Mac. Inspect a treemap, preview a cleanup and approve each change.",
    tags: ["Swift", "SwiftUI", "APFS", "CLI"],
    image: "/projects/disklens.jpg",
    imageAlt:
      "DiskLens's explorer: an interactive treemap of disk usage with an inspector showing the selected folder's size and category.",
    liveUrl: "https://github.com/MaxRecursion/DiskLens/releases/latest",
    liveLabel: "Download",
  },
};
