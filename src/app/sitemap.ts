import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: portfolioData.siteUrl, changeFrequency: "monthly", priority: 1 }];
}
