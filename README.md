# maxrecursion.dev

Personal site of Akshay Kulkarni (MaxRecursion). Next.js 16 (App Router, Cache Components), Tailwind v4, deployed on Vercel.

## Develop

```bash
pnpm install
pnpm dev
```

## Where things live

| What | File |
| --- | --- |
| Name, headline, summary, bio, links, experience, skills | `content/site.ts` |
| Homepage highlights, display order, topics, hidden repos, copy and links | `content/projects.ts` |
| Case studies (one file each, plus shared types) | `content/case-studies/` and `app/case-studies/<slug>/` |
| Project filters, search and cards | `components/projects/` |
| Screenshots and diagrams | `public/projects/` |
| GitHub fetch and its failure handling | `lib/github.ts` |
| Desert hero, animated sun, spice, sandworms and homepage art direction | `components/hero/`, `lib/solar-cycle.ts`, `lib/dune-geometry.ts`, `lib/sandworms.ts` and `app/home.module.css` |

The homepage starts with six highlights. Selecting a topic shows every curated project in that topic. The full collection at `/projects` also supports search by project name, repository or technology. New public repositories appear in “More on GitHub” on the next hourly refresh.

To curate a repo, add its name to `featured` and an entry to `overrides` with a topic, description, tags and preview. Add it to `highlights` for homepage placement. Use `alternative` for a second implementation, `sourceUrl` for code on a development branch, and `standalone` for projects published independently of the feed. An entry in `content/project-pages.ts` adds a detail page and sitemap entry. Live links use the override, then GitHub Pages, then a non-GitHub homepage.

If GitHub is unreachable, the curated projects still render from local content. The feed retries in five minutes. Set `GITHUB_TOKEN` for higher rate limits.

The OfficeTax and portfolio images show their public sites. The Agent ROI overview uses the fictional sample account from the macOS build of [PR #1](https://github.com/MaxRecursion/agentROI/pull/1) at `2c1f819`. The [Encrypted Parquet screenshot](https://github.com/MaxRecursion/encrypted-opfs-duckdb/blob/main/docs/screenshots/01-query-modes.png) comes from the public demo. The SVG previews illustrate the projects without depicting a user interface.

**Adding a case study:** add `content/case-studies/<slug>.ts` (see `types.ts` for the shape), register it in `content/case-studies/index.ts`, add the repo name to `caseStudyRepos` in `content/projects.ts`, and copy one of the two small `app/case-studies/<slug>/` folders (`page.tsx` and `opengraph-image.tsx`). Every figure in a case study should be traceable to the repository, and the page should say whether it was measured by the repo's author or for the write-up.

## Deploy

1. Push this folder to a GitHub repo (for example `MaxRecursion/maxrecursion.dev`).
2. In Vercel, **Add New → Project** and import the repo. The framework is detected automatically.
3. Optional: add the environment variable `GITHUB_TOKEN`, a fine-grained token with read-only access to public repositories. It raises the GitHub API rate limit for builds.
4. **Settings → Domains**: add `maxrecursion.dev`, and add `www.maxrecursion.dev` with a redirect to the apex.
5. At your domain registrar, create the DNS records Vercel shows (an `A` record for the apex and a `CNAME` for `www`), or switch the nameservers to Vercel.
6. `.dev` domains only work over HTTPS (HSTS preload). Vercel issues the certificate automatically once DNS resolves.

Then turn on **Analytics** and **Speed Insights** in the Vercel project; the components are already in `app/layout.tsx`. Google Analytics 4 click events are off until `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set; see [ANALYTICS_SETUP.md](ANALYTICS_SETUP.md).

## Design

The homepage uses an original, AI-generated desert landscape with restrained Dune-inspired colors. The cloud wisps are separated from the sky and drift continuously over a softened copy of it, passing in front of the sun. Fine spice grains ride the dune contours traced from the artwork (`lib/dune-geometry.ts`), skimming the sand and skipping off the crests; hovering over the dunes adds a local gust that springs back into the wind. The grain layer is a 2D canvas capped at 30 frames per second, with 3,300 grains of 1–2 pixels on desktop and 1,440 on phones moving at 14–38 CSS pixels per second. Dark mode is night: the grains are pale purple-blue and add their light together, so the dense streams along the ridges glow, each grain shimmering a little.

Three sandworms swim through the crests on the right: two small ones on the far dunes and Shai-Hulud, twice their size, on the ridge in front. Their choreography (`lib/sandworms.ts`) is a pure function of the page clock: ringed bodies slide through humps fixed to the ground, sand sprays where they break the surface, and once a pass each worm slowly rears up with its toothed maw open. A mask keeps them clear of the text at every width, and phones skip them. In the empty margin left of the content on screens 1400px and wider, a "wormsign" seismograph traces their tremors; planting a thumper there drops one onto the ridge, where it strikes in time with the trace (with a synthesized thump through Web Audio) until Shai-Hulud rears up beside it and swallows it.

All motion pauses offscreen and in hidden tabs. With reduced motion, the clouds and spice stay still, the worms hold a single pose and the thumper is hidden. Touch scrolling and links remain unobstructed.

A separate sun follows the existing Pune/IST clock: low and warm around dawn and dusk, higher and brighter at midday, and dimmed at night. Light mode shows the sun; dark mode smoothly eclipses it. The disc stays opaque at every hour, dimming rather than fading, and it rises and sets behind the far mountains: a sky mask traced from the artwork (`scripts/derive-desert-skyline.mjs`) is placed exactly like the artwork, so the sun never slides over the dunes. This is a decorative daily rhythm with a 06:00–18:00 daylight arc, rather than an astronomical sunrise calculation. The clock refreshes every minute and on returning to the tab, with CSS interpolating its position. Reduced-motion preferences disable the gliding and theme transitions.

Geist and Geist Mono, all portfolio content, and project destinations are preserved. Homepage styling is scoped in `app/home.module.css`; case-study pages retain their existing layout. Artwork provenance is in `docs/desert-artwork.md`. Run the clock, dune, spice, sandworm and seismograph checks with `node --experimental-strip-types --test lib/*.test.ts`.

Reference direction: [Evan Reiser](https://www.evanreiser.com). Reference review and motion scoping followed the [Reanimate skill](https://github.com/NiazMorshed2007/reanimate/blob/main/skills/reanimate/SKILL.md).
