/**
 * MORAINGY — centralized brand configuration.
 *
 * Single source of truth for the public-facing brand. The final spelling
 * (MORENGY vs MORAINGY) is a pending founder decision (see FOUNDER_DECISIONS.md
 * D-07). Repository identifiers, package names and routes remain unchanged.
 * Change BRAND.name here to rebrand the entire website.
 */
export const BRAND = {
  /** Provisional public-facing brand spelling. */
  name: "MORAINGY",
  /** Legacy repository spelling — kept for package/repo references. */
  legacyName: "MORENGY",
  tagline: "The Living Legends of Madagascar",
  slogan: "Every Fighter. Every Region. Every Generation.",
  sloganAlt: "More Than a Fight. A Living Heritage.",
  positioning: "Born in Madagascar. Built for the World.",
  preservation:
    "Every fighter has a name. Every name has a story. Every story deserves to be remembered.",
  heritageStatementMalagasy:
    "Ny lovantsika, ho an'ny taranaka fara mandimby.",
  heritageStatementReview: "UNREVIEWED",
  /** Short development status shown site-wide. Keep honest. */
  developmentStatus: "In development: combat code written, no playable build yet",
  legalName: "MORAINGY Project",
  description:
    "A fighting game born from Madagascar's martial heritage. Experience its traditions, meet its fighters and preserve the stories of generations through an unforgettable journey across the island.",
} as const;

export const BRAND_URLS = {
  /** Canonical site URL — read from env, never claim an unowned domain. */
  site: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Verified project links only. */
  github: "https://github.com/kael-tombo/morengy-game",
  /** Founder LinkedIn (from repository README). */
  founderLinkedIn: "https://linkedin.com/in/armandjudicael",
} as const;

/**
 * Public contact mailbox. Empty until the founder provides one: forms then
 * hand off to the public GitHub issue tracker instead of inventing an address.
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

/** Palette — mirrors tailwind.config.ts tokens (single value per token). */
export const PALETTE = {
  obsidian: "#141A17",
  deepBlack: "#090D0B",
  heritageGold: "#C09B55",
  antiqueBronze: "#80663D",
  redEarth: "#A74632",
  forestGreen: "#2F674D",
  ivory: "#E9DFCA",
  stone: "#9B9A90",
  white: "#FFFFFF",
} as const;
