import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

/**
 * Old finly.ch URLs that have no page of their own any more.
 * Every path in docs/url-contract.md must either exist as a page or appear here.
 * Each old URL points to the closest section of the new site.
 */
export const redirects: Redirect[] = [
  // The privacy policy is Finpath's (rule Fynn 19.12.2026).
  { source: "/datenschutz", destination: "https://www.finpath.ch/datenschutz", permanent: true },
  { source: "/privacy-policy", destination: "https://www.finpath.ch/datenschutz", permanent: true },
  { source: "/terms-and-conditions", destination: "/agb", permanent: true },
  // Use cases are covered by the feature pages, no comparison page (rule Fynn 19.12.2026).
  { source: "/use-cases", destination: "/funktionen", permanent: true },
  { source: "/use-cases/:slug", destination: "/funktionen", permanent: true },
  { source: "/alternatives", destination: "/funktionen", permanent: true },
  { source: "/comparison", destination: "/funktionen", permanent: true },
  { source: "/comparison/:slug", destination: "/funktionen", permanent: true },
  // The changelog became the roadmap. Blogs were removed. TODO(Fynn): bring the blog back if it brings visitors.
  { source: "/changelog", destination: "/roadmap", permanent: true },
  { source: "/blog", destination: "/", permanent: true },
  { source: "/blog/:slug", destination: "/", permanent: true },
  { source: "/engineering-blog", destination: "/", permanent: true },
  { source: "/engineering-blog/:slug", destination: "/", permanent: true },
];
