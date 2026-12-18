/**
 * Public content domain model for the MORAINGY website.
 *
 * Design rules (cultural governance):
 * - Real-person records and game characters are separate types and datasets.
 * - Real-person fighter data is NOT published until identity, evidence and
 *   rights checks pass (see docs/FIGHTER_VERIFICATION.md).
 * - Every media asset carries an explicit content type label.
 * - Fictional game content must never be presented as history.
 */

import type { FeatureStatus, PhaseStatus } from "@/lib/brand";

/* ------------------------------------------------------------------ */
/* Localization                                                        */
/* ------------------------------------------------------------------ */

export type Locale = "mg" | "fr" | "en";

export interface LocalizedContent {
  en: string;
  fr?: string;
  mg?: string;
  /** Set when a translation is provisional and awaiting human review. */
  reviewStatus?: "reviewed" | "provisional";
}

/** Resolve localized content with a safe fallback chain. */
export function resolveLocalized(
  content: LocalizedContent | string | undefined,
  locale: Locale
): string {
  if (content == null) return "";
  if (typeof content === "string") return content;
  return content[locale] ?? content.en;
}

/* ------------------------------------------------------------------ */
/* Fighter domain                                                      */
/* ------------------------------------------------------------------ */

export type IdentityType = "REAL_PERSON" | "FICTIONAL_CHARACTER";

export type FighterGeneration =
  | "HISTORICAL"
  | "FORMER"
  | "CONTEMPORARY"
  | "EMERGING"
  | "UNKNOWN";

export type FighterCollection =
  | "TRADITIONAL_MORAINGY"
  | "HISTORICAL_LEGENDS"
  | "LIVING_LEGENDS"
  | "CONTEMPORARY_GENERATION"
  | "MASTERS_AND_MENTORS"
  | "WOMEN_PRACTITIONERS"
  | "DIASPORA_FIGHTERS"
  | "MODERN_COMBAT_ATHLETES"
  | "FICTIONAL_GAME_CHARACTERS";

export type EditorialStatus =
  | "RESEARCH_CANDIDATE"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "PUBLISHED"
  | "WITHDRAWN";

export type ActivityStatus =
  | "DOCUMENTED_COMPETITION"
  | "DOCUMENTED_MEDIA_APPEARANCE"
  | "LAST_DOCUMENTED_BEFORE"
  | "HISTORICAL"
  | "UNKNOWN";

export interface ActivityEvidence {
  /** Free text summary, e.g. "Reported competition in 2026". */
  summary: string;
  status: ActivityStatus;
  /** Latest year with verified evidence; null when unknown. */
  lastVerifiedYear: number | null;
  sourceReferences: SourceReference[];
}

export interface SourceReference {
  title: string;
  /** URL or archival reference. */
  reference: string;
  /** Publication or event date, when known. */
  date?: string;
  /** What the source supports. */
  supportsClaim: string;
  /** VERIFIED / UNVERIFIED / NEEDS_REVIEW */
  verificationStatus: "VERIFIED" | "UNVERIFIED" | "NEEDS_REVIEW";
  lastReviewedAt?: string;
}

export interface LicensedMedia {
  assetId: string;
  mediaType: "PHOTOGRAPH" | "VIDEO" | "AUDIO" | "ILLUSTRATION" | "GAME_RENDER";
  url: string;
  caption: string;
  attribution?: string;
  license?: string;
  usage: "PUBLIC_WEBSITE" | "GAME_INTERNAL";
}

/** Game character data — fictional or licensed; separate from factual bio. */
export interface GameCharacterPublicData {
  /** Whether this character is playable in a released build. */
  playableStatus: "NOT_IMPLEMENTED" | "IN_DEVELOPMENT" | "AVAILABLE";
  fightingStyle: string;
  /** Fictional game-balance attributes; never real athlete ratings. */
  attributes: Record<string, number> | null;
  signatureMoves?: string[];
  /** Availability note, e.g. "Not playable — concept roster". */
  availabilityNote: string;
}

/**
 * Public fighter record. Real-person records use FICTIONAL_GAME_CHARACTERS
 * only through an explicit, separately licensed `gameCharacter` link.
 */
export interface FighterRecord {
  id: string;
  slug: string;
  displayName: string;
  aliases: string[];
  identityType: IdentityType;
  generation: FighterGeneration;
  disciplines: string[];
  collections: FighterCollection[];
  origin: {
    regionId?: string;
    regionLabel?: string;
    locality?: string;
    country: string;
  };
  biography: LocalizedContent;
  activityEvidence: ActivityEvidence[];
  sourceReferences: SourceReference[];
  editorialStatus: EditorialStatus;
  publicMedia: LicensedMedia[];
  gameCharacter?: GameCharacterPublicData;
  createdAt: string;
  updatedAt: string;
  lastReviewedAt?: string;
}

/* ------------------------------------------------------------------ */
/* World content                                                       */
/* ------------------------------------------------------------------ */

/** Narrative exploration groups — NOT official administrative regions. */
export interface WorldRegion {
  id: string;
  slug: string;
  name: string;
  nameLocal?: string;
  /** Narrative description of the exploration group. */
  introduction: LocalizedContent;
  /** Representative localities mentioned in approved docs. */
  localities: string[];
  /** Documented fighters linked to this region (slugs), when published. */
  fighterSlugs: string[];
  /** Proposed game arenas inspired by locations in this group. */
  arenaSlugs: string[];
  /** Honest note on current research coverage. */
  researchStatus: string;
  /** Related game chapter (proposed). */
  chapter?: {
    title: LocalizedContent;
    description: LocalizedContent;
  };
  sourceReferences: SourceReference[];
}

export interface GameArena {
  id: string;
  slug: string;
  name: string;
  locationLabel: string;
  regionId?: string;
  /** CONCEPT — proposed game environment inspired by a real place. */
  kind: "CONCEPT" | "DOCUMENTED_VENUE";
  description: LocalizedContent;
  inspirationNote: string;
  status: FeatureStatus;
  mediaAssetId?: string;
}

/* ------------------------------------------------------------------ */
/* Game content                                                        */
/* ------------------------------------------------------------------ */

export interface GameMode {
  id: string;
  slug: string;
  name: string;
  description: LocalizedContent;
  status: FeatureStatus;
  statusNote?: string;
}

export interface RoadmapPhase {
  id: string;
  order: number;
  title: string;
  period: string;
  summary: LocalizedContent;
  objectives: string[];
  status: PhaseStatus;
}

/* ------------------------------------------------------------------ */
/* Editorial content                                                   */
/* ------------------------------------------------------------------ */

export type ArticleCategory =
  | "DEVELOPMENT_UPDATE"
  | "FIGHTER_RESEARCH"
  | "CULTURAL_RESEARCH"
  | "GAME_DESIGN"
  | "CHARACTER_DEVELOPMENT"
  | "ARENA_DEVELOPMENT"
  | "TECHNICAL_MILESTONE"
  | "COMMUNITY_UPDATE"
  | "OFFICIAL_ANNOUNCEMENT";

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string[];
  category: ArticleCategory;
  publishDate: string;
  updatedAt?: string;
  author: string;
  mediaAssetIds?: string[];
  sourceReferences?: SourceReference[];
  relatedArticleSlugs?: string[];
}

export type MediaAssetKind =
  | "ACTUAL_GAMEPLAY"
  | "DEVELOPMENT_BUILD"
  | "CONCEPT_ART"
  | "HISTORICAL_MEDIA"
  | "CULTURAL_DOCUMENTARY"
  | "OFFICIAL_TRAILER"
  | "ARTISTIC_RECONSTRUCTION";

export interface MediaAsset {
  id: string;
  kind: MediaAssetKind;
  type: "image" | "video";
  url: string;
  title: string;
  description: string;
  attribution?: string;
  license?: string;
  /** Alt text describing the image. */
  alt: string;
  /** Related content links. */
  relatedSlugs?: string[];
}

/* ------------------------------------------------------------------ */
/* Heritage content                                                    */
/* ------------------------------------------------------------------ */

export interface TraditionNote {
  id: string;
  name: string;
  /** How the term is used; not asserted as established fact. */
  description: LocalizedContent;
  /** Research state, e.g. "Research lead — not yet verified". */
  researchStatus: string;
  sourceReferences: SourceReference[];
}
