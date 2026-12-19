import type { LocaleCode, LocalizedContent } from "@/types";

/** Resolve localized content. Malagasy falls back to French, then English. */
export function pickText(content: LocalizedContent, locale: LocaleCode): string {
  if (locale === "mg") return content.mg ?? content.fr ?? content.en;
  if (locale === "fr") return content.fr ?? content.en;
  return content.en;
}

/** Intl has patchy Malagasy data across browsers; French is the fallback. */
const INTL_LOCALE: Record<LocaleCode, string[]> = {
  en: ["en-GB"],
  fr: ["fr-FR"],
  mg: ["mg-MG", "fr-FR"],
};

/**
 * Format a date that may be only partly known ("2026", "2026-06",
 * "2026-06-29") without inventing the missing precision.
 */
export function formatPartialDate(date: string, locale: LocaleCode): string {
  const match = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(date);
  if (!match) return date;
  const [, year, month, day] = match;
  if (!month) return year;
  const value = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day ?? 1)));
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    year: "numeric",
    month: "long",
    ...(day ? { day: "numeric" } : {}),
    timeZone: "UTC",
  }).format(value);
}
