/** English lives at the root so every URL of the previous site keeps working. */
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export type Localized = Record<Locale, string>;

/** Malagasy is planned but has no native-speaker-reviewed copy yet, so it is listed and not routable. */
export const languages = [
  { code: "mg", label: "Malagasy", state: "awaiting-review" },
  { code: "fr", label: "Français", state: "draft" },
  { code: "en", label: "English", state: "live" },
] as const;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function href(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/**
 * Splits a pathname into its locale and its locale-free path. Prerendered pages
 * see the rewritten /en/... path while the browser sees /..., so both must agree.
 */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  if (isLocale(first)) return { locale: first, path: `/${rest.join("/")}` };
  return { locale: "en", path: pathname || "/" };
}

/** Accepts a year or a year and month, so a date is never more precise than its source. */
export function formatMonth(date: string, locale: Locale): string {
  if (date.length === 4) return date;
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB").format(value);
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
