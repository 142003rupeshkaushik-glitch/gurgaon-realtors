export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { properties } from "@/lib/properties";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/properties", "/sell", "/privacy-policy", "/terms"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const listings = properties
    .filter((p) => !p.isSample)
    .map((p) => ({ url: `${site.url}/properties/${p.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 }));
  return [...pages, ...listings];
}
