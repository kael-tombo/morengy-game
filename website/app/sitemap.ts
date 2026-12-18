import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { getPublishedFighters } from "@/data/fighters";
import { regions } from "@/data/regions";
import { articles } from "@/data/news";

/**
 * Sitemap. Only indexable public content is listed.
 * Nomination, waitlist and privacy/legal pages are excluded (noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.siteUrl;
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/game",
    "/fighters",
    "/world",
    "/legends",
    "/heritage",
    "/media",
    "/news",
    "/roadmap",
    "/about",
    "/diaspora",
    "/community",
    "/faq",
    "/contact",
    "/credits",
  ];

  const fighterEntries = getPublishedFighters().map((f) => ({
    url: `${base}/fighters/${f.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const regionEntries = regions.map((r) => ({
    url: `${base}/world/${r.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const articleEntries = articles.map((a) => ({
    url: `${base}/news/${a.slug}`,
    lastModified: new Date(a.updatedAt ?? a.publishDate),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified,
      changeFrequency:
        route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.8,
    })),
    ...fighterEntries,
    ...regionEntries,
    ...articleEntries,
  ];
}
