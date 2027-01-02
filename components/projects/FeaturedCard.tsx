import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitHubIcon } from "@/components/icons";
import { site } from "@/content/site";
import { trackClick } from "@/lib/analytics";
import type { Project } from "@/lib/github";
import styles from "./Projects.module.css";

function Source({ repo, url, label }: { repo: string; url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      {...trackClick({ name: "project_click", params: { project_name: repo, destination: "github" } })}
    >
      <GitHubIcon className="size-3.5" /> {label}
      <span className="sr-only"> for {repo} on GitHub (opens in a new tab)</span>
    </a>
  );
}

export function FeaturedCard({ project: p, archive }: { project: Project; archive: boolean }) {
  const Heading = archive ? "h2" : "h3";
  const details = trackClick({ name: "project_click", params: { project_name: p.name, destination: "project_details" } });
  const live = trackClick({
    name: "project_click",
    params: { project_name: p.name, destination: p.liveLabel === "Download" ? "download" : "live_demo" },
  });
  const image = p.image && (
    <Image
      src={p.image}
      alt={p.imageAlt ?? ""}
      fill
      sizes="(min-width: 1280px) 384px, (min-width: 1024px) 31vw, (min-width: 700px) 46vw, 95vw"
      className="object-cover object-top"
    />
  );

  return (
    <article data-featured-project={p.name} className={styles.card}>
      <div className={styles.preview}>
        {p.page ? (
          <Link href={p.page} aria-label={`About ${p.title}`} {...details}>{image}</Link>
        ) : (
          <a href={p.liveUrl ?? p.url} target="_blank" rel="noreferrer noopener"
            aria-label={`${p.title} ${p.liveUrl ? p.liveLabel : "source"} (opens in a new tab)`}
            {...(p.liveUrl ? live : trackClick({ name: "project_click", params: { project_name: p.name, destination: "github" } }))}
          >{image}</a>
        )}
        {p.name === "irontrail" && (
          <a href="/projects/irontrail-phone.png" target="_blank" rel="noreferrer noopener"
            className={styles.phone} aria-label="View phone gameplay screenshot (opens in a new tab)">
            <Image src="/projects/irontrail-phone.png" alt="Ojas’s Monster Rally on a phone" fill sizes="90px" />
          </a>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{p.topic}</span>
          {p.status && <span className={styles.status}>{p.status}</span>}
        </div>
        <Heading className={styles.title}>
          {p.page ? <Link href={p.page} {...details}>{p.title}</Link> : p.title}
        </Heading>
        <p className={styles.description}>{p.description}</p>
        <p className={styles.stack}>{p.tags.slice(0, 3).join(" · ")}</p>
        <div className={styles.actions}>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noreferrer noopener" {...live}>
              {p.liveLabel} <ArrowUpRight className="size-4" />
              <span className="sr-only"> for {p.title} (opens in a new tab)</span>
            </a>
          )}
          {p.page && (
            <Link href={p.page} {...details}>
              Details<span className="sr-only"> for {p.title}</span> <span aria-hidden="true">→</span>
            </Link>
          )}
          <Source repo={p.name} url={p.url} label={p.sourceLabel ?? "Source"} />
          {p.alternative && (
            <Source repo={p.alternative.repo} url={`${site.links.github}/${p.alternative.repo}`} label={p.alternative.label} />
          )}
        </div>
      </div>
    </article>
  );
}
