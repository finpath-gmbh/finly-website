#!/usr/bin/env node
// Checks every prerendered page after `npm run build`.
// Each page needs: a <title>, a meta description, a canonical link on https://finly.finpath.ch,
// exactly one <h1>, and alt text on every <img>. Error pages are skipped.
// Route templates of dynamic routes (for example "blog/[slug].html") are skipped too:
// Next.js writes them as an empty or fallback shell, never as a page a visitor gets.
// Every prerendered slug page of those routes ("blog/<slug>.html") is still checked.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = ".next/server/app";
const skip = new Set(["_not-found.html", "_global-error.html"]);
const routeTemplate = /^\[.+\]\.html$/;

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") && !skip.has(name) && !routeTemplate.test(name) ? [path] : [];
  });
}

const count = (html, re) => (html.match(re) || []).length;
const problems = [];

for (const file of htmlFiles(root)) {
  const page = "/" + relative(root, file).replace(/(index)?\.html$/, "");
  const html = readFileSync(file, "utf8");
  const issues = [];

  if (!/<title>[^<]+<\/title>/.test(html)) issues.push("missing <title>");
  if (!/<meta name="description" content="[^"]+"/.test(html)) issues.push("missing meta description");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonical) issues.push("missing canonical link");
  else if (!canonical[1].startsWith("https://finly.finpath.ch")) issues.push(`canonical points to ${canonical[1]}`);
  const h1 = count(html, /<h1[\s>]/g);
  if (h1 !== 1) issues.push(`${h1} <h1> elements (need exactly 1)`);
  const imgs = html.match(/<img\b[^>]*>/g) || [];
  const noAlt = imgs.filter((tag) => !/\balt="/.test(tag)).length;
  if (noAlt) issues.push(`${noAlt} <img> without alt`);

  if (issues.length) problems.push(`${page}: ${issues.join(", ")}`);
}

if (problems.length) {
  console.error("SEO check failed:\n" + problems.map((p) => "  " + p).join("\n"));
  process.exit(1);
}
console.log("SEO check passed.");
