/**
 * Centralized brand configuration for the MORAINGY website.
 *
 * All public-facing brand strings live here so the final spelling,
 * tagline or domain can change in one place without touching pages.
 * Repository names, package identifiers and deployment configs retain
 * the legacy MORENGY spelling until an explicit migration.
 */
export const brand = {
  /** Provisional public-facing brand spelling (national scope). */
  name: "MORAINGY",
  /** Legacy spelling retained for repository/package identifiers. */
  legacyName: "MORENGY",
  /** Brand wordmark split for two-tone rendering. */
  wordmark: { primary: "MORAI", accent: "NGY" },
  subtitle: "The Living Legends of Madagascar",
  slogan: "Every Fighter. Every Region. Every Generation.",
  secondarySlogan: "More Than a Fight. A Living Heritage.",
  positioning: "Born in Madagascar. Built for the World.",
  preservationStatement:
    "Every fighter has a name. Every name has a story. Every story deserves to be remembered.",
  /** Provisional Malagasy heritage statement — pending linguistic review. */
  heritageStatement: "Ny lovantsika, ho an'ny taranaka fara mandimby.",
  heritageStatementStatus: "provisional",
  repositoryUrl: "https://github.com/kael-tombo/morengy-game",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  defaultLocale: "en" as const,
  locales: ["mg", "fr", "en"] as const,
} as const;

export type Brand = typeof brand;

/** Feature / development status categories used across the site. */
export const FEATURE_STATUSES = {
  AVAILABLE: "available",
  IN_DEVELOPMENT: "in-development",
  PROTOTYPE: "prototype",
  PLANNED: "planned",
  LONG_TERM: "long-term",
} as const;

export type FeatureStatus = (typeof FEATURE_STATUSES)[keyof typeof FEATURE_STATUSES];

export const FEATURE_STATUS_LABELS: Record<FeatureStatus, string> = {
  available: "Available",
  "in-development": "In development",
  prototype: "Prototype",
  planned: "Planned",
  "long-term": "Long-term vision",
};

/** Game development phase statuses (evidence-driven). */
export const PHASE_STATUSES = {
  PROPOSED: "proposed",
  IN_DEVELOPMENT: "in-development",
  UNDER_VALIDATION: "under-validation",
  COMPLETED: "completed",
  DEFERRED: "deferred",
} as const;

export type PhaseStatus = (typeof PHASE_STATUSES)[keyof typeof PHASE_STATUSES];

export const PHASE_STATUS_LABELS: Record<PhaseStatus, string> = {
  proposed: "Proposed",
  "in-development": "In development",
  "under-validation": "Under validation",
  completed: "Completed",
  deferred: "Deferred",
};
