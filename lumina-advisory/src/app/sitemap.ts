import type { MetadataRoute } from "next";
import { CODE_ARTICLES } from "@/lib/data";

// Required for `output: "export"` static builds
export const dynamic = "force-static";

/**
 * Static sitemap for search engines.
 * Regenerated on every build. Submit the deployed URL
 * (https://luminalegacy.co.za/sitemap.xml) in Google Search Console.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://luminalegacy.co.za";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/about/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/insights/`, changeFrequency: "weekly", priority: 0.8 },
    ...CODE_ARTICLES.map((article) => ({
      url: `${base}/insights/${article.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${base}/contact/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/privacy/`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
