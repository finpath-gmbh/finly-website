import { features } from "@/content/features";
import { pricingMeta, roadmapMeta } from "@/content/pages";
import { company } from "@/content/site";
import { site } from "@/lib/site";

/**
 * /llms.txt: a short overview of the site for AI assistants (https://llmstxt.org).
 * Built from the content files at build time, so it never lags behind the pages.
 * Google ignores this file; some other assistants may read it.
 */
export function GET() {
  const link = (title: string, path: string, text: string) => `- [${title}](${site.url}${path}): ${text}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Finly ist eine Lösung der ${company.legalName}, ${company.street}, ${company.city}. Kontakt: ${company.email}, ${company.phone}.`,
    "",
    "## Funktionen",
    "",
    ...features.map((f) => link(f.title, `/funktionen/${f.slug}`, f.short)),
    "",
    "## Lizenzen und Ausblick",
    "",
    link("Preise", "/preise", pricingMeta.description),
    link("Roadmap", "/roadmap", roadmapMeta.description),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
