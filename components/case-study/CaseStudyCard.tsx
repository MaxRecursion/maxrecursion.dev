import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";
import { repoBase } from "@/content/case-studies";
import { ArrowUpRight, GitHubIcon } from "@/components/icons";
import { trackClick } from "@/lib/analytics";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const details = trackClick({ name: "project_click", params: { project_name: study.repo, destination: "project_details" } });
  return (
    <article data-case-study className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition hover:border-accent/60">
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">{study.kicker}</p>
      <h3 className="mt-3 text-[22px] font-medium leading-tight text-balance tracking-tight">
        <Link href={`/case-studies/${study.slug}`} className="rounded hover:underline hover:underline-offset-4" {...details}>
          {study.title}
        </Link>
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {study.finding}
      </p>
      <div className="mt-auto flex flex-wrap gap-x-3 pt-6">
        <Link
          href={`/case-studies/${study.slug}`}
          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-foreground px-3 py-2 text-[13px] font-medium text-background transition hover:opacity-85"
          {...details}
        >
          Read study
          <span className="sr-only">: {study.kicker}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <a
          href={`${repoBase}/${study.repo}`}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-11 items-center gap-1 text-[13px] hover:text-accent"
          {...trackClick({ name: "project_click", params: { project_name: study.repo, destination: "github" } })}
        >
          <GitHubIcon className="size-3.5" /> Source
          <span className="sr-only">
            : {study.kicker} on GitHub (opens in a new tab)
          </span>
        </a>
        {study.links?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-11 items-center gap-1 text-[13px] hover:text-accent"
            {...trackClick({ name: "project_click", params: { project_name: study.repo, destination: "download" } })}
          >
            {link.label === "NuGet package" ? "NuGet" : link.label}
            <ArrowUpRight className="size-3" />
            <span className="sr-only">
              : {study.kicker} (opens in a new tab)
            </span>
          </a>
        ))}
      </div>
    </article>
  );
}
