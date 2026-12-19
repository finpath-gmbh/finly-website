import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Allows everything on purpose. Previews are kept out of search engines by the
 * X-Robots-Tag header in src/proxy.ts. A Disallow here would stop crawlers from
 * seeing that header.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
