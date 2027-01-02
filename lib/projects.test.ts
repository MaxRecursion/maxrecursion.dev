import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

const { featured, highlights, topics, overrides, hidden, caseStudyRepos }: typeof import("../content/projects") =
  await import(new URL("../content/projects.ts", import.meta.url).href);

test("each curated project belongs to one topic and has a usable preview", () => {
  for (const name of featured) {
    const project = overrides[name];
    assert.ok(project.topic && topics.includes(project.topic), name);
    assert.ok(project.description && project.imageAlt, name);
    assert.ok(project.image && existsSync(new URL(`../public${project.image}`, import.meta.url)), name);
    for (const url of [project.liveUrl, project.sourceUrl, project.technicalUrl]) {
      if (url) assert.equal(new URL(url).protocol, "https:", name);
    }
  }
});

test("highlights are in the collection, and each source is listed only once", () => {
  assert.ok(highlights.every((name) => featured.includes(name)));
  assert.equal(new Set(highlights).size, highlights.length);
  const repos = [...featured, ...caseStudyRepos];
  for (const name of featured) {
    const alternative = overrides[name].alternative;
    if (alternative) repos.push(alternative.repo);
  }
  assert.equal(new Set(repos).size, repos.length);
  assert.ok(repos.every((name) => !hidden.includes(name)));
});
