import type { MetadataRoute } from "next";
import { buildings } from "@/lib/buildings";
import { getStories } from "@/lib/content";
import { isIndexable, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Nothing to advertise while the site is blocked from search.
  if (!isIndexable) return [];

  const { data: stories } = await getStories();
  const base = SITE_URL;
  return [
    { url: `${base}/`, priority: 1, changeFrequency: "monthly" },
    { url: `${base}/visit`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/passes-and-payment`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/events`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${base}/explore`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${base}/montana-ghost-towns`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${base}/gallery`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${base}/history`, priority: 0.7, changeFrequency: "yearly" },
    { url: `${base}/preserve`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/association`, priority: 0.5, changeFrequency: "monthly" },
    { url: `${base}/license-plate`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${base}/cabin-rentals`, priority: 0.7, changeFrequency: "yearly" },
    { url: `${base}/about`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${base}/faq`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/updates`, priority: 0.8, changeFrequency: "daily" },
    ...buildings.map((building) => ({
      url: `${base}/explore/${building.slug}`,
      priority: 0.6,
      changeFrequency: "yearly" as const,
    })),
    ...stories.map((story) => ({
      url: `${base}/stories/${story.slug}`,
      priority: 0.6,
      changeFrequency: "yearly" as const,
    })),
  ];
}
