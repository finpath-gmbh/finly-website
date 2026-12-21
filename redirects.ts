import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

/**
 * Redirects of finly.finpath.ch. The site is new on this domain, so there are no old URLs to keep.
 * The old finly.ch is a different domain and is not redirected here.
 */
export const redirects: Redirect[] = [
  // The privacy policy is Finpath's (rule Fynn 19.12.2026).
  // Feature page removed (Fynn 21.12.2026).
  { source: "/funktionen/beratungen", destination: "/funktionen", permanent: true },
  { source: "/datenschutz", destination: "https://finpath.ch/datenschutz", permanent: true },
];
