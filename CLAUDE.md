@AGENTS.md

# finly.ch website: rules for Claude

Next.js app (App Router, TypeScript, Tailwind CSS 4), same setup and design as finpath.ch
(repo finpath-gmbh/finpath-website). Coolify runs it from the Docker image.
The person you work with is Fynn. He is not a developer: explain changes in plain German.

## How changes go live
- Never push to `main` directly. Work on a branch and open a pull request.
- Send Fynn the preview link and wait for his approval before merging. CI must be green.

## Content
- All texts live in `src/content/` (home.ts, site.ts, legal.ts). Website texts in Du-Form,
  Swiss Standard German ("ss", never "ß").
- Never invent facts, prices, customer numbers, testimonials or certifications. Missing facts
  stay a visible `TODO`. Never write "Daten bleiben in der Schweiz" unless confirmed.
- Product pictures are HTML mockups with made-up sample data (`src/components/mockups/`).
  Do not copy texts, images or graphics from competitors' sites.

## Every page needs
- `pageMetadata(...)` with a unique title, description and canonical path, exactly one `<h1>`,
  an entry in `src/lib/routes.ts`. `npm run check` verifies this; CI runs the same checks.

## URLs
- `docs/url-contract.md` lists every URL of the old finly.ch. Each one must answer 200 or a
  redirect in `redirects.ts`.

## Never
- Never put passwords, API keys, tokens or customer data in this repo.
- Never edit `src/proxy.ts`, `Dockerfile`, `.github/`, `scripts/` or `next.config.ts` unless the CTO asks.
- Never add tracking scripts, chat widgets, cookie banners or third-party embeds without the CTO.
