export type ProjectOverride = {
  title?: string;
  /** Include this curated project even when it is absent from the public GitHub feed. */
  standalone?: boolean;
  /** What it is and the problem it solves. */
  description?: string;
  /** The most interesting engineering characteristic, stated only where the repo supports it. */
  highlight?: string;
  /** Four at most; a concise stack, not a badge wall. */
  tags?: string[];
  /** Path under /public. Without one, `flow` (if set) or a plain panel is drawn. */
  image?: string;
  /** Alt text for `image`: says what the screenshot shows. */
  imageAlt?: string;
  /** Pipeline stages drawn instead of a screenshot when the project has none. */
  flow?: { label: string; steps: string[] };
  /** Live site or download; wins over the GitHub Pages URL and the repo's homepage field. */
  liveUrl?: string;
  /** Button label for `liveUrl`. Defaults to "Live demo". */
  liveLabel?: string;
  /** Source-backed architecture or integration notes. */
  technicalUrl?: string;
};

/** Featured projects, in display order. */
export const featured = ["irontrail", "Archeo", "ActiveAero_F1", "AutoVerse", "DataDrivenSIP", "Xposter", "DiskLens", "gitflow-studio"];

/** Repos that have a write-up under /case-studies. Shown in their own section, not in the grid. */
export const caseStudyRepos = ["encrypted-opfs-webcrypto", "CSVToParquet", "f1analyst"];

/** Public repos left out of the site entirely. */
export const hidden = ["HealthVault"];

export const overrides: Record<string, ProjectOverride> = {
  irontrail: {
    title: "IRONTRAIL — Ojas’s Monster Rally",
    standalone: true,
    description:
      "A red-and-black monster-truck adventure made for Ojas. Race ten tracks, charge nitro through jumps and roadside smashes, stop a giant with one cannon shot, and challenge Iron Maw.",
    highlight:
      "Physical suspension and vehicle collisions at a fixed 120 Hz, interpolated Canvas rendering, slow-motion cannon shots, synthesized music, ghost replays and upgrades — in one offline HTML file. Picture controls and live star goals support touch, keyboard and gamepad.",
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
    description:
      "A native macOS Git client with an editable three-way merge workspace. Stage individual lines, manage branches and worktrees, and resolve merge, rebase, cherry-pick and revert conflicts visually.",
    highlight:
      "SwiftUI and TextKit 2 over installed Git, with 79 core tests, native UI regression coverage on Apple Silicon and Intel, and real Instruments captures. Engineering preview; Developer ID signing and notarization are pending.",
    tags: ["Swift 6", "SwiftUI", "AppKit", "Git CLI"],
    image: "/projects/gitflow-studio.jpg",
    imageAlt:
      "GitFlow Studio's merge workspace: the current and incoming versions of a conflicted Swift file side by side, with the merged result below and buttons to use current, use incoming or keep both.",
    liveUrl: "https://github.com/MaxRecursion/gitflow-studio/blob/main/Documentation/RELEASE_STATUS.md",
    liveLabel: "Preview status",
    technicalUrl: "https://github.com/MaxRecursion/gitflow-studio/blob/main/ARCHITECTURE.md",
  },
  Archeo: {
    title: "Archeo — Codebase Archaeologist",
    description:
      "Map any public JavaScript or TypeScript codebase on GitHub. See which folders, files and packages import each other, then open the source at the exact line.",
    highlight:
      "Deterministic source parsing ties every connection to a file and line at one pinned commit, and a shared link restores the same map and selection. Change impact compares branches or commits using an explicitly simulated demo, with optional self-hosted Laya decisions after operator setup.",
    tags: ["React + Vite", "TypeScript", "React Flow", "Laya"],
    image: "/projects/archeo-import-map.jpg",
    imageAlt:
      "Archeo's home page: the headline 'Map any JavaScript or TypeScript codebase', a form for a GitHub repository and branch, and an example map of the imports between folders in Archeo's own source.",
    liveUrl: "https://archeo.maxrecursion.dev",
    technicalUrl: "https://github.com/MaxRecursion/Archeo/blob/main/docs/ARCHITECTURE.md",
  },
  ActiveAero_F1: {
    title: "UNSEEN",
    description:
      "An interactive 3D explainer of a 2026 Formula 1 car. Change speed, wing mode or ride height and watch downforce, drag, power and energy respond live.",
    highlight:
      "Six stations driven by documented physics models kept separate from the Three.js scene. Unpublished quantities are labelled as estimates, and a procedural car loads if the model fails.",
    tags: ["Three.js", "TypeScript", "WebGL 2", "Vitest"],
    image: "/projects/unseen.jpg",
    imageAlt:
      "UNSEEN's downforce station: a 3D Formula 1 car on a rolling road with force readouts, a speed slider and a force-versus-speed chart.",
    liveUrl: "https://unseen.maxrecursion.dev",
  },
  AutoVerse: {
    description:
      "Learn how cars work through interactive lessons, quizzes and a sound lab spanning 19 production-engine presets, from inline-three to V10. Inspect moving 3D cutaways and compare firing rhythms.",
    highlight:
      "AudioWorklet synthesis follows engine firing timing and bank exhaust routing, alongside moving pistons, valves and continuous exhaust-gas animation. Each screen leads with one main action, and a lesson's 3D scene stays in view beside its explanation.",
    tags: ["React Three Fiber", "TypeScript", "Web Audio", "Playwright"],
    image: "/projects/autoverse-engine-lab.jpg",
    imageAlt:
      "AutoVerse's Engine Sound Lab running a Dodge Viper V10: a list of engines, speed and throttle controls, a moving 3D cylinder cutaway, engine data and exhaust-pressure traces, with the course outline at the side.",
    liveUrl: "https://autoverse.maxrecursion.dev",
    technicalUrl: "https://github.com/MaxRecursion/AutoVerse/blob/main/docs/ARCHITECTURE.md",
  },
  DataDrivenSIP: {
    title: "Tithi",
    description:
      "What is the best day of the month for your SIP, and does it matter? For any of 1,000+ Indian mutual funds, Tithi names the date with the highest return over the fund's full NAV history and shows all 28 on a calendar.",
    highlight:
      "A nightly GitHub Actions pipeline refreshes the NAV data and solves each XIRR by bisection. The site is fully static with a prerendered page per fund, and says 'Date barely matters' when the gap looks like chance.",
    tags: ["React", "TypeScript", "Data pipeline", "Playwright"],
    image: "/projects/tithi-best-date.jpg",
    imageAlt:
      "Tithi's page for one mutual fund: 'The 26th' as the best SIP date, marked 'Thin edge', with three supporting figures beside a month calendar that shades each date by its return.",
    liveUrl: "https://tithi.maxrecursion.dev",
  },
  Xposter: {
    description:
      "A local automation system for X: scheduled timeline scraping, scoring and filtering, LLM-drafted replies and posts, and a dashboard with phone notifications.",
    highlight:
      "Playwright ingest feeding a scoring pipeline, optional RAG context from Voyage embeddings, and a single SQLite database behind a local dashboard, covered by a Vitest suite.",
    tags: ["TypeScript", "Playwright", "SQLite", "RAG"],
    flow: {
      label: "Reply pipeline, 5× a day",
      steps: ["Scrape timeline", "Filter and score", "Draft with an LLM", "Notify or post"],
    },
  },
  DiskLens: {
    description:
      "A native macOS disk-space analyzer for developer machines: an interactive treemap and cleanup recommendations that nothing acts on without a preview and an explicit approval.",
    highlight:
      "Scans are read-only and attribute every byte to exactly one category, with reclaimable-space estimates that account for APFS clones and hard links.",
    tags: ["Swift", "SwiftUI", "APFS", "CLI"],
    image: "/projects/disklens.jpg",
    imageAlt:
      "DiskLens's explorer: an interactive treemap of disk usage with an inspector showing the selected folder's size and category.",
    liveUrl: "https://github.com/MaxRecursion/DiskLens/releases/latest",
    liveLabel: "Download",
  },
};
