/**
 * Text utilities: accent-insensitive normalization and slug helpers.
 * Used by fighter search, filtering and route generation.
 * Unit-tested in tests/lib/utils.test.ts.
 */

/** Lowercase and strip diacritics so Malagasy/French accents match plain input. */
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/** Case/accent-insensitive substring match for search fields. */
export function matchesSearch(query: string, ...fields: Array<string | undefined | null>): boolean {
  const normalized = normalizeText(query);
  if (!normalized) return true;
  return fields.some((field) => field != null && normalizeText(field).includes(normalized));
}

/** Stable slug for content records. */
export function slugify(value: string): string {
  return normalizeText(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Assert a string is a non-empty slug (for route validation). */
export function isValidSlug(value: string | undefined): value is string {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

/** Locale-aware date for public content. */
export function formatDate(
  iso: string,
  locale: string = "en",
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }
): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, options).format(date);
}
