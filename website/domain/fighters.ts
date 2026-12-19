import type { FighterCollection, FighterRecord, Generation } from "@/types";

/**
 * Accent-insensitive, case-insensitive text normalization.
 * Handles Malagasy/French diacritics (à â é è ê î ô ò û ñ ç).
 */
export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export interface FighterQuery {
  search?: string;
  collection?: FighterCollection;
  discipline?: string;
  generation?: Generation;
  region?: string;
}

/** Combine every searchable field of a fighter into one normalized string. */
function searchableText(fighter: FighterRecord): string {
  const { regionLabel, district, locality, club, country } = fighter.origin;
  return normalizeText(
    [
      fighter.displayName,
      ...fighter.aliases,
      ...fighter.disciplines,
      regionLabel,
      district,
      locality,
      club,
      country,
    ]
      .filter(Boolean)
      .join(" ")
  );
}

export function matchesSearch(fighter: FighterRecord, rawQuery: string): boolean {
  const query = normalizeText(rawQuery);
  if (!query) return true;
  const haystack = searchableText(fighter);
  // Multi-word queries: every token must match somewhere.
  return query.split(/\s+/).every((token) => haystack.includes(token));
}

export function filterFighters(
  fighters: FighterRecord[],
  { search, collection, discipline, generation, region }: FighterQuery
): FighterRecord[] {
  return fighters.filter(
    (f) =>
      (!search || matchesSearch(f, search)) &&
      (!collection || f.collections.includes(collection)) &&
      (!discipline || f.disciplines.includes(discipline)) &&
      (!generation || f.generation === generation) &&
      (!region || f.origin.regionId === region)
  );
}

/* ---- Shareable URL parameters ---- */

const COLLECTIONS: FighterCollection[] = [
  "TRADITIONAL",
  "HISTORICAL",
  "CONTEMPORARY",
  "MODERN_COMBAT",
];
const GENERATIONS: Generation[] = [
  "HISTORICAL",
  "FORMER",
  "CONTEMPORARY",
  "EMERGING",
  "UNKNOWN",
];

/** Read a query from URL parameters, ignoring unknown values. */
export function parseFighterQuery(params: URLSearchParams): FighterQuery {
  const query: FighterQuery = {};
  const search = params.get("q")?.slice(0, 100);
  if (search) query.search = search;
  const collection = COLLECTIONS.find((c) => c === params.get("collection"));
  if (collection) query.collection = collection;
  const generation = GENERATIONS.find((g) => g === params.get("generation"));
  if (generation) query.generation = generation;
  const discipline = params.get("discipline");
  if (discipline) query.discipline = discipline;
  const region = params.get("region");
  if (region) query.region = region;
  return query;
}

export function serializeFighterQuery(query: FighterQuery): string {
  const params = new URLSearchParams();
  if (query.search) params.set("q", query.search);
  if (query.collection) params.set("collection", query.collection);
  if (query.discipline) params.set("discipline", query.discipline);
  if (query.generation) params.set("generation", query.generation);
  if (query.region) params.set("region", query.region);
  return params.toString();
}

/* ---- Activity ---- */

export type ActivityKind = "COMPETITION" | "MEDIA" | "OTHER" | "UNKNOWN";

export interface LatestActivity {
  kind: ActivityKind;
  /** Partial ISO date (year, year-month or full date), or null. */
  date: string | null;
}

/**
 * Latest documented activity. Derived only from evidence dates, never from
 * the current year, and never presented as proof of ongoing activity.
 */
export function latestActivity(fighter: FighterRecord): LatestActivity {
  const dated = fighter.activityEvidence
    .filter((e): e is typeof e & { date: string } => Boolean(e.date))
    .sort((a, b) => a.date.localeCompare(b.date));
  const date = dated.at(-1)?.date;
  if (!date) return { kind: "UNKNOWN", date: null };
  const categories = dated.filter((e) => e.date === date).map((e) => e.category);
  const kind = categories.includes("COMPETITION")
    ? "COMPETITION"
    : categories.includes("MEDIA_APPEARANCE")
      ? "MEDIA"
      : "OTHER";
  return { kind, date };
}

/* ---- How much of a record is documented ---- */

export type RecordPart = "name" | "place" | "club" | "date" | "source" | "permission";

/** Measures our research, never the fighter. */
export function recordParts(
  fighter: FighterRecord,
  hasBeenRead: (sourceId: string) => boolean
): { part: RecordPart; known: boolean }[] {
  const { regionId, regionLabel, club } = fighter.origin;
  return [
    { part: "name", known: Boolean(fighter.displayName) },
    { part: "place", known: Boolean(regionId || regionLabel) },
    { part: "club", known: Boolean(club) },
    { part: "date", known: fighter.activityEvidence.some((e) => e.date) },
    { part: "source", known: fighter.sourceReferences.some((s) => hasBeenRead(s.id)) },
    { part: "permission", known: fighter.rights.publication === "GRANTED" },
  ];
}

/** The record after this one, going back to the start at the end. */
export function nextFighter(fighters: FighterRecord[], slug: string): FighterRecord {
  return fighters[(fighters.findIndex((f) => f.slug === slug) + 1) % fighters.length];
}
