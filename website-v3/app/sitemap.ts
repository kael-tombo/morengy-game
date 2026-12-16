import type { MetadataRoute } from "next";
import { arenas } from "@/content/arenas";
import { devlog } from "@/content/devlog";
import { characters } from "@/content/fighters";
import { publishedLegacy } from "@/content/legacy";
import { href, locales } from "@/lib/i18n";
import { routes, siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const shared = [
    ...routes,
    ...characters.map((c) => `/fighters/${c.slug}`),
    ...arenas.map((a) => `/arenas/${a.slug}`),
    ...devlog.map((d) => `/news/${d.slug}`),
  ];
  return locales.flatMap((locale) =>
    [...shared, ...publishedLegacy(locale).map((p) => `/legacy/${p.slug}`)].map((path) => ({
      url: siteUrl + href(locale, path),
    })),
  );
}
