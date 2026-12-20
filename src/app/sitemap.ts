import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { sitemapEntries } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries.map(({ path, ...entry }) => ({ url: `${site.url}${path}`, ...entry }));
}
