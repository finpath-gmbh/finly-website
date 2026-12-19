import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

/**
 * Old finly.ch URLs that have no page of their own any more.
 * Every path in docs/url-contract.md must either exist as a page or appear here.
 * Each old URL points to the closest section of the new site.
 */
export const redirects: Redirect[] = [
  { source: "/privacy-policy", destination: "/datenschutz", permanent: true },
  { source: "/terms-and-conditions", destination: "/agb", permanent: true },
  // Use cases are covered by the feature pages, comparisons by /vergleich.
  { source: "/use-cases", destination: "/funktionen", permanent: true },
  { source: "/use-cases/:slug", destination: "/funktionen", permanent: true },
  { source: "/alternatives", destination: "/vergleich", permanent: true },
  { source: "/comparison", destination: "/vergleich", permanent: true },
  { source: "/comparison/:slug", destination: "/vergleich", permanent: true },
  // The changelog became the roadmap. Blogs were removed. TODO(Fynn): bring the blog back if it brings visitors.
  { source: "/changelog", destination: "/roadmap", permanent: true },
  { source: "/blog", destination: "/", permanent: true },
  { source: "/blog/:slug", destination: "/", permanent: true },
  { source: "/engineering-blog", destination: "/", permanent: true },
  { source: "/engineering-blog/:slug", destination: "/", permanent: true },
];
