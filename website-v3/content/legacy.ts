import type { Locale } from "@/lib/i18n";
import { projectLegacy, type LegacyProfile, type LegacyRecord } from "@/lib/publication";

/**
 * Full stories, cleared records only. Empty because no record has passed review.
 * Names reported by the press are in register.ts. The six entries of the previous
 * website are unverified and must not be copied to either file.
 */
const cleared: LegacyRecord[] = [];

export function publishedLegacy(
  locale: Locale,
  today = new Date().toISOString().slice(0, 10),
): LegacyProfile[] {
  return cleared
    .map((record) => projectLegacy(record, locale, today))
    .filter((profile) => profile !== null);
}

/** Background reading on the practice itself. Both pages were read on 16 December 2026. */
export const reading = [
  {
    title: "Moring, the artistic combat dance of Reunion and its Afro-Malagasy origins",
    by: "Sudel Fuma, Portail Esclavage Réunion",
    url: "https://www.portail-esclavage-reunion.fr/en/documentaires/memory-of-slavery/artistic-works/moring-the-artistic-combat-dance-of-reunion-and-its-afro-malagasy-origins/",
  },
  {
    title: "Moraingy : l’art martial traditionnel malgache",
    by: "Studio Sifaka, 2023",
    url: "https://www.studiosifaka.org/magazines/culture/item/7925-moraingy-l-art-martial-traditionnel-malgache.html",
  },
];
