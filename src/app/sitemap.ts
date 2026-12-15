import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { CASE_PATH, SITE_URL, TEAM_PATH } from "@/lib/seo";

// Canonical URLs only: /relay (lowercase) 308s to /Relay in src/proxy.ts,
// so the alias never appears here.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: SITE_URL + CASE_PATH,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: SITE_URL + TEAM_PATH,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...products.map((product) => ({
      url: `${SITE_URL}/${product.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
