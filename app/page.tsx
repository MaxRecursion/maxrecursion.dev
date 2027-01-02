import Link from "next/link";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { Hero } from "@/components/hero/Hero";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { Reveal } from "@/components/Reveal";
import { TaglineReveal } from "@/components/TaglineReveal";
import { Footer, Header, Section } from "@/components/sections";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";
import { trackClick } from "@/lib/analytics";
import { getProjectFeed } from "@/lib/github";
import { homeJsonLd, toJsonLd } from "@/lib/structured-data";
import styles from "./home.module.css";

export default async function Home() {
  const { featured } = await getProjectFeed();

  return (
    <div className={styles.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homeJsonLd()) }}
      />
      <Header />
      <main id="main">
        <Hero />
        <TaglineReveal eyebrow={site.tagline} text={site.hero.statement} />

        <Section
          id="projects"
          eyebrow="Selected work"
          title="Projects"
          action={
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 text-sm text-accent hover:text-foreground">
              All {featured.length} projects <span aria-hidden="true" className="text-lg">→</span>
            </Link>
          }
        >
          <ProjectExplorer projects={featured} />
          <div id="repositories" className="mt-6 flex flex-wrap items-center gap-x-8 text-sm text-accent">
            <Link href="/projects" className="py-3 hover:underline">Search all projects →</Link>
            <a href={site.links.github} target="_blank" rel="noreferrer noopener" className="py-3 hover:underline"
              {...trackClick({ name: "social_click", params: { platform: "github" } })}>
              {site.handle} on GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Section>

        <Section id="case-studies" eyebrow="Engineering notes" title="Case studies">
          <div className="grid gap-5 lg:grid-cols-3">
            {caseStudies.map((study, i) => (
              <Reveal key={study.slug} delay={i * 0.06}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-1 text-sm text-accent">
            <Link href="/case-studies" className="py-3 hover:underline">All case studies →</Link>
            <Link href="/blazor" className="py-3 hover:underline">Blazor WebAssembly work →</Link>
          </div>
        </Section>

        <Section id="about" eyebrow="About" title={`Hi, I'm ${site.name}.`}>
          <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {site.bio.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <div className="space-y-10">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  As a <span className="normal-case tracking-normal">CorpoRat-developer</span>
                </h3>
                <ol className="mt-4 space-y-3">
                  {site.experience.map((job) => (
                    <li key={job.period} className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                      <p className="font-medium">{job.role}</p>
                      <span className="shrink-0 font-mono text-xs text-muted">{job.period}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Toolbox</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {site.skills.map((skill) => (
                    <li key={skill} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
