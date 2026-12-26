import type { MetadataRoute } from "next";
import { projects, SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}` }))];
}
