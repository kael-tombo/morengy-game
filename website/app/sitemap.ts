import type { MetadataRoute } from "next";
import { BRAND_URLS } from "@/lib/brand";
import { articles } from "@/data/news";
import { regions } from "@/data/regions";

const PAGES = [
  "", "/game", "/game/arenas", "/fighters", "/world", "/heritage", "/legends",
  "/media", "/news", "/roadmap", "/about", "/diaspora", "/community",
  "/community/submit-fighter", "/faq", "/contact", "/credits", "/legal", "/waitlist",
];

/** Individual fighter pages are left out: none is approved for publication. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: BRAND_URLS.site + path })),
    ...regions.map((r) => ({ url: `${BRAND_URLS.site}/world/${r.slug}` })),
    ...articles.map((a) => ({
      url: `${BRAND_URLS.site}/news/${a.slug}`,
      lastModified: a.publishDate,
    })),
  ];
}
