export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { asset } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gurgaon Realtors",
    short_name: "Gurgaon Realtors",
    description: "Real estate agency in Gurugram — buy, sell, rent and lease property.",
    start_url: asset("/"),
    display: "standalone",
    background_color: "#EFE8DD",
    theme_color: "#303841",
    icons: [
      { src: asset("/brand/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: asset("/brand/favicon.png"), sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
