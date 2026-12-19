import type { Metadata } from "next";
import { href, type Locale } from "./i18n";

export const siteUrl = process.env.SITE_URL || "http://localhost:3000";
export const isProduction = process.env.SITE_STAGE === "production";
export const repoUrl = "https://github.com/kael-tombo/morengy-game";
export const issuesUrl = `${repoUrl}/issues/new`;

export const routes = [
  "/",
  "/game",
  "/ring",
  "/fighters",
  "/fighters/create",
  "/arenas",
  "/music",
  "/music/create",
  "/legacy",
  "/legacy/register",
  "/legacy/contribute",
  "/roadmap",
  "/news",
  "/gallery",
  "/about",
  "/waitlist",
  "/contact",
  "/privacy",
  "/credits",
] as const;

export function pageMeta(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = href(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: href("en", path), fr: href("fr", path), "x-default": href("en", path) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "MORAINGY",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MORAINGY. Concept art — not gameplay." }],
    },
    twitter: { card: "summary_large_image" },
  };
}
