import { caseStudies } from "@/content/case-studies";
import { projectPages } from "@/content/project-pages";
import { featured, overrides } from "@/content/projects";
import { site } from "@/content/site";

// A plain-markdown summary for AI agents and LLM crawlers (https://llmstxt.org). Built from the same
// content files as the page, so it never drifts from what the site says.
export function GET() {
  const projects = featured.map((repo) => {
    const o = overrides[repo] ?? {};
    // Repository-backed apps publish detailed llms.txt files; standalone games may not.
    const ownLlms = !o.standalone && o.liveUrl?.endsWith(".maxrecursion.dev") && `[llms.txt](${o.liveUrl}/llms.txt)`;
    const page = projectPages[repo] && `[About](${site.url}/projects/${projectPages[repo].slug})`;
    const links = [
      page,
      o.liveUrl && `[${o.liveLabel ?? "Live"}](${o.liveUrl})`,
      `[${o.sourceLabel ?? "Source"}](${o.sourceUrl ?? site.links.github + "/" + repo})`,
      o.alternative && `[${o.alternative.label}](${site.links.github}/${o.alternative.repo})`,
      o.technicalUrl && `[Technical notes](${o.technicalUrl})`,
      ownLlms,
    ]
      .filter(Boolean)
      .join(" · ");
    return `- **${o.title ?? repo}**${o.status ? ` (${o.status})` : ""} — ${o.description ?? ""} ${links}`;
  });

  const body = `# ${site.name}

> ${site.longDescription}

${site.name} (also known as ${site.handle}) is a ${site.role.toLowerCase()} based in ${site.location}. ${site.summary}

${site.bio.join("\n\n")}

## Profiles

- [Website](${site.url})
- [GitHub](${site.links.github})
- [LinkedIn](${site.links.linkedin})

## Projects

${projects.join("\n")}

## Blazor

- [Blazor WebAssembly engineering](${site.url}/blazor): measured in-browser DuckDB query-engine topologies in Blazor WebAssembly, an encrypted OPFS cache with Web Crypto, and related .NET work.

## Case studies

${caseStudies
  .map((s) => {
    const links = (s.links ?? []).map((l) => ` · [${l.label}](${l.href})`).join("");
    return `- [${s.title}](${site.url}/case-studies/${s.slug}): ${s.summary}${links}`;
  })
  .join("\n")}

## Skills

${site.skills.join(", ")}
`;

  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
