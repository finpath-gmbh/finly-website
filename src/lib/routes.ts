/**
 * Every public page of the site. sitemap.xml is generated from this list.
 * Add a path here whenever a page is added; remove it when a page is removed.
 */
import { features } from "@/content/features";

export const publicRoutes: string[] = [
  "/",
  "/funktionen",
  ...features.map((f) => `/funktionen/${f.slug}`),
  "/vergleich",
  "/roadmap",
  "/partner",
  "/impressum",
  "/datenschutz",
  "/agb",
];
