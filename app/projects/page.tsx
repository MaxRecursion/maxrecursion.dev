import type { Metadata } from "next";
import Link from "next/link";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Footer, Header } from "@/components/sections";
import { site } from "@/content/site";
import { trackClick } from "@/lib/analytics";
import { getProjectFeed } from "@/lib/github";
import { pageMetadata } from "@/lib/seo";
import { collectionJsonLd, toJsonLd } from "@/lib/structured-data";
import styles from "../home.module.css";

const title = "Projects by Akshay Kulkarni (MaxRecursion)";
const description =
  "Explore OfficeTax, Agent ROI, Parquet Service and more. Browse finance apps, developer tools, data systems and interactive projects by Akshay Kulkarni.";

export const metadata: Metadata = pageMetadata({
  path: "/projects", title, description, image: "/opengraph-image", imageAlt: "Akshay Kulkarni, Senior Software Engineer",
});

export default async function ProjectsPage() {
  const { featured, others } = await getProjectFeed();
  const items = featured.map((p) => ({ name: p.title, path: p.page ?? p.url }));
  return (
    <div className={styles.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(collectionJsonLd({ path: "/projects", name: "Projects", description, items })) }}
      />
      <Header />
      <main id="main" className={styles.archive}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{site.name} / {site.handle}</p>
        <h1>All projects</h1>
        <ProjectExplorer projects={featured} archive />
        <section id="repositories" aria-labelledby="more-projects" className="mt-16 scroll-mt-24">
          <h2 id="more-projects" className="mb-6 text-2xl font-medium tracking-tight">More on GitHub</h2>
          {others.length > 0 && <ProjectGrid projects={others} />}
          <div className="flex flex-wrap gap-x-8 gap-y-1 border-t border-border pt-4 text-sm text-accent">
            <a href={site.links.github} target="_blank" rel="noreferrer noopener"
              className="py-3 hover:underline" {...trackClick({ name: "social_click", params: { platform: "github" } })}>
              {site.handle} on GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/case-studies" className="py-3 hover:underline">Engineering case studies →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
