import { arenas } from "../content/arenas";
import { devlog } from "../content/devlog";
import { characters } from "../content/fighters";
import { href, locales } from "../lib/i18n";
import { routes } from "../lib/site";

export const formsOpen = "http://localhost:3201";
export const everyPath = locales.flatMap((locale) =>
  [
    ...routes,
    ...characters.map((c) => `/fighters/${c.slug}`),
    ...arenas.map((a) => `/arenas/${a.slug}`),
    ...devlog.map((d) => `/news/${d.slug}`),
  ].map((path) => href(locale, path)),
);
/** One of each template, for the slower checks. */
export const templates = [
  ...routes,
  "/fighters/nosy-be-champion",
  "/arenas/androy",
  "/arenas/anosy",
  "/news/first-combat-code",
  "/missing-page",
];
