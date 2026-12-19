import type { Metadata } from "next";
import { ogImage, site } from "./site";

interface PageMeta {
  title: string;
  description: string;
}

/**
 * Builds a page's metadata: title, description, canonical URL and link preview (Open Graph).
 * Every page uses this, so none of them can forget the canonical URL.
 */
export function pageMetadata(meta: PageMeta, path: string, options: { absoluteTitle?: boolean } = {}): Metadata {
  const fullTitle = options.absoluteTitle ? meta.title : `${meta.title} – ${site.name}`;
  return {
    title: options.absoluteTitle ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: meta.description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      // A page's openGraph replaces the layout's, so the picture must be repeated here.
      images: [ogImage],
    },
  };
}
