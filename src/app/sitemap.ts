import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// This is a one-page site today, so there's just one URL. If you ever add
// a blog or separate pages, add an entry per URL here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
