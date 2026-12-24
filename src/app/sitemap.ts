export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { nav, utilityNav } from "@/content/site";

// Until the official domain is confirmed, sitemap entries use a
// relative-safe placeholder base that Vercel deploys can override.
const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://xrpman.example";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav, ...utilityNav].map((item) => ({
    url: `${BASE}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "weekly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
