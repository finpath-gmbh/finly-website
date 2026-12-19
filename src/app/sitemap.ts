import type { MetadataRoute } from "next";
import { publicRoutes } from "@/lib/routes";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => ({
    url: path === "/" ? `${site.url}/` : `${site.url}${path}`,
  }));
}
