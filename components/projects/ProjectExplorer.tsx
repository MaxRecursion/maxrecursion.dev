"use client";

import { useState } from "react";
import { highlights, topics, type Topic } from "@/content/projects";
import type { Project } from "@/lib/github";
import { FeaturedCard } from "./FeaturedCard";
import styles from "./Projects.module.css";

function matches(project: Project, query: string) {
  const terms = [project.name, project.title, project.description, project.topic, project.language,
    project.alternative?.repo, ...project.tags].join(" ").toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every((word) => terms.includes(word));
}

export function ProjectExplorer({ projects, archive = false }: { projects: Project[]; archive?: boolean }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [query, setQuery] = useState("");
  const picks = projects.filter((p) => highlights.includes(p.name));
  const base = archive || !picks.length ? projects : picks;
  const filtered = topic ? projects.filter((p) => p.topic === topic) : base;
  const visible = query ? filtered.filter((p) => matches(p, query)) : filtered;
  const options = [
    { value: null, label: archive || !picks.length ? "All" : "Highlights", count: base.length },
    ...topics.map((value) => ({ value, label: value, count: projects.filter((p) => p.topic === value).length })),
  ];
  return (
    <>
      <div className={styles.tools}>
        <div role="group" aria-label="Filter projects by topic" className={styles.filters}>
          {options.filter((option) => option.count).map(({ value, label, count }) => (
            <button key={label} type="button" aria-pressed={topic === value} onClick={() => setTopic(value)}>
              {label} <span>{count}</span>
            </button>
          ))}
        </div>
        {archive && (
          <label className={styles.search}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="10" cy="10" r="6.5" /><path d="m15 15 6 6" />
            </svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a project or technology" aria-label="Search projects and technologies" />
          </label>
        )}
      </div>
      <p role="status" className="sr-only">{topic ?? options[0].label}, {visible.length} projects</p>
      <div className={styles.grid}>
        {visible.map((p) => <FeaturedCard key={p.name} project={p} archive={archive} />)}
      </div>
      {!visible.length && (
        <div className={styles.empty}>
          <p>No projects match these filters.</p>
          <button type="button" onClick={() => { setQuery(""); setTopic(null); }}>Clear filters</button>
        </div>
      )}
    </>
  );
}
