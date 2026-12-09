export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site, isPreview } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: [isPreview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" }], sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
