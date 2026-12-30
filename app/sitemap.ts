import type { MetadataRoute } from "next";

import { siteConfig } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", siteConfig.url).toString(), changeFrequency: "weekly", priority: 1 },
    {
      url: new URL("/exemples", siteConfig.url).toString(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
