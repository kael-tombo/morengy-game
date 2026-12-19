/**
 * MORAINGY typed domain models.
 *
 * Factual athlete information and fictional/balanced game data are
 * separated by design (cultural governance). Private consent, contact and
 * rights records are NEVER stored in these public types or this repository.
 */

/* ------------------------------------------------------------------ */
/* Shared content primitives                                          */
/* ------------------------------------------------------------------ */

export type LocaleCode = "en" | "fr" | "mg";

export interface LocalizedContent {
  en: string;
  fr?: string;
  mg?: string;
}

/* ------------------------------------------------------------------ */
/* Fighter domain (per master spec §13)                                */
/* ------------------------------------------------------------------ */

export type IdentityType = "REAL_PERSON" | "FICTIONAL_CHARACTER";

export type FighterCollection =
  | "TRADITIONAL"
  | "HISTORICAL"
  | "CONTEMPORARY"
  | "MODERN_COMBAT";

export type Generation =
  | "HISTORICAL"
  | "FORMER"
  | "CONTEMPORARY"
  | "EMERGING"
  | "UNKNOWN";

export type EditorialStatus =
  | "RESEARCH_CANDIDATE"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "PUBLISHED"
  | "WITHDRAWN";

export type EvidenceCategory =
  | "COMPETITION"
  | "MEDIA_APPEARANCE"
  | "PROFILE"
  | "HISTORICAL_RECORD";

/**
 * Date-based activity evidence. Never derive "contemporary" from the
 * current year — the generation field is computed from evidence dates
 * relative to the fighter's documented career, not from a hardcoded year.
 */
export interface ActivityEvidence {
  category: EvidenceCategory;
  /** Human label of the event, e.g. "ANZA Pro Night 4 — professional debut". */
  label: string;
  /** ISO date when known, otherwise null. */
  date: string | null;
  /** Register source id(s) — indexes into SOURCE_REGISTER.md and the
   *  `sourceRefs` array below. */
  sourceIds: string[];
  /** Explicit, honest framing. */
  note?: string;
}

export interface SourceReference {
  /** Stable id matching SOURCE_REGISTER.md (S01…). */
  id: string;
  title: string;
  url: string;
  publisher: string;
  publishedDate: string | null;
  /** What this source supports in this record. */
  claim: string;
  verificationStatus: "NOT_REVERIFIED" | "VERIFIED_ACTIVE" | "VERIFIED_BROKEN";
}

/** Public rights summary only — no documents, contacts or consents here. */
export interface RightsSummary {
  likeness: "UNVERIFIED" | "PENDING" | "LICENSED";
  voice: "UNVERIFIED" | "PENDING" | "LICENSED";
  commercial: "UNVERIFIED" | "PENDING" | "LICENSED";
  publication: "NONE" | "REQUESTED" | "GRANTED";
}

export interface FighterOrigin {
  regionId?: string;
  regionLabel?: string;
  district?: string;
  locality?: string;
  club?: string;
  country: "Madagascar" | "Réunion" | "Other";
}

export interface FighterRecord {
  id: string;
  slug: string;
  displayName: string;
  aliases: string[];

  identityType: IdentityType;
  generation: Generation;
  /** Primary discipline, e.g. "Moraingy (traditional)" / "MMA" / "Kickboxing". */
  disciplines: string[];
  /** Collections the record appears in (may be several). */
  collections: FighterCollection[];

  origin: FighterOrigin;

  /** Short factual summary (2–4 sentences, evidence-based only). */
  summary: LocalizedContent;

  activityEvidence: ActivityEvidence[];
  sourceReferences: SourceReference[];

  editorialStatus: EditorialStatus;
  /** Whether this record may be rendered on the public website. */
  publishable: boolean;

  rights: RightsSummary;

  /** Fictional or balanced game data — ONLY for fictional characters or
   *  licensed records. Absent for every research candidate. */
  gameCharacter?: never;

  createdAt: string;
  updatedAt: string;
}

/* ------------------------------------------------------------------ */
/* World / regions                                                     */
/* ------------------------------------------------------------------ */

export interface RegionRecord {
  id: string;
  slug: string;
  name: LocalizedContent;
  /** Narrative grouping label — explicitly NOT an administrative region. */
  narrativeGroup: LocalizedContent;
  /** Short verified introduction; empty sections must be explicit gaps. */
  intro: LocalizedContent;
  /** Real places mentioned by verified sources or repository documents. */
  knownLocalities: string[];
  /** Proposed game arena concepts inspired by the region (labeled fictional). */
  proposedArenas: string[];
  /** Documented fighters from the research register. */
  fighterSlugs: string[];
  /** Explicit research gaps — never filled with invention. */
  researchGaps: LocalizedContent[];
  /** Cultural sources (register ids). */
  sourceIds: string[];
}

/* ------------------------------------------------------------------ */
/* Game content                                                        */
/* ------------------------------------------------------------------ */

export type FeatureStatus =
  | "AVAILABLE"
  | "IN_DEVELOPMENT"
  | "PROTOTYPE"
  | "PLANNED"
  | "VISION";

export interface GameFeature {
  id: string;
  name: LocalizedContent;
  description: LocalizedContent;
  status: FeatureStatus;
  /** Evidence for the status (repo file, commit or document). */
  evidence: string;
}

export interface ArenaConcept {
  id: string;
  slug: string;
  name: string;
  /** Real place that inspired the concept. */
  inspiredBy: string;
  regionId: string;
  description: LocalizedContent;
  /** All arena concepts are fictional/proposed until built. */
  fictional: true;
  status: "CONCEPT" | "BLOCKOUT" | "IN_DEVELOPMENT";
}

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */

export type RoadmapStatus =
  | "PROPOSED"
  | "IN_DEVELOPMENT"
  | "UNDER_VALIDATION"
  | "COMPLETED"
  | "DEFERRED";

export interface RoadmapPhase {
  id: string;
  phase: string;
  title: LocalizedContent;
  window: string;
  status: RoadmapStatus;
  goals: LocalizedContent[];
  /** Optional evidence for the status. */
  evidence?: LocalizedContent;
}

/* ------------------------------------------------------------------ */
/* Content: news, media, heritage                                      */
/* ------------------------------------------------------------------ */

export type ArticleCategory =
  | "DEVELOPMENT"
  | "FIGHTER_RESEARCH"
  | "CULTURAL_RESEARCH"
  | "GAME_DESIGN"
  | "TECHNICAL"
  | "COMMUNITY"
  | "ANNOUNCEMENT";

export interface Article {
  id: string;
  slug: string;
  title: LocalizedContent;
  summary: LocalizedContent;
  paragraphs: LocalizedContent[];
  category: ArticleCategory;
  publishDate: string;
  /** Only claim an author when a real person authored the text. */
  author?: string;
  relatedSlugs: string[];
}

export type MediaKind =
  | "ACTUAL_GAMEPLAY"
  | "DEVELOPMENT_BUILD"
  | "CONCEPT_ART"
  | "HISTORICAL_MEDIA"
  | "CULTURAL_DOCUMENTARY"
  | "OFFICIAL_TRAILER"
  | "ARTISTIC_RECONSTRUCTION";

export interface MediaAsset {
  id: string;
  kind: MediaKind;
  title: LocalizedContent;
  description: LocalizedContent;
  /** Relative path under /public — must exist. */
  src: string | null;
  attribution?: string;
  /** Set when the asset is a placeholder awaiting real material. */
  placeholder: boolean;
}

export type EvidenceLevel =
  | "VERIFIED"
  | "COMMUNITY_TESTIMONY"
  | "SCHOLARLY"
  | "DISPUTED"
  | "RESEARCH_LEAD"
  | "FICTIONAL_ADAPTATION";

export interface HeritageTopic {
  id: string;
  slug: string;
  title: LocalizedContent;
  summary: LocalizedContent;
  /** Per-claim evidence level; a topic can carry mixed levels. */
  evidenceLevel: EvidenceLevel;
  sourceIds: string[];
  /** True when the game adapts this topic fictionally. */
  fictionalAdaptationNote?: LocalizedContent;
}
