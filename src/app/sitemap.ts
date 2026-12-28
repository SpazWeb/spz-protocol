import type { MetadataRoute } from "next";
import { navigation } from "@/lib/protocol";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return navigation.map(({ href }) => ({ url: new URL(href, siteUrl).href }));
}
