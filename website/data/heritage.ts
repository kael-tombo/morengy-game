import type { GameMode, TraditionNote } from "@/types";

/**
 * Game modes with evidence-driven statuses.
 * Nothing here is classified "available" — no public build exists yet.
 */
export const gameModes: GameMode[] = [
  {
    id: "m-quick-fight",
    slug: "quick-fight",
    name: "Quick Fight",
    description: {
      en: "Jump straight into a single match against the CPU — the foundation of the first playable prototype.",
      reviewStatus: "reviewed",
    },
    status: "planned",
    statusNote: "Target of Phase 1 (first playable combat).",
  },
  {
    id: "m-training",
    slug: "training-grounds",
    name: "Training Grounds",
    description: {
      en: "Learn movement, timing and the rhythm of each fighting style at your own pace.",
      reviewStatus: "reviewed",
    },
    status: "planned",
    statusNote: "Target of Phase 3 (first mobile edition).",
  },
  {
    id: "m-journey",
    slug: "journey-across-madagascar",
    name: "Journey Across Madagascar",
    description: {
      en: "A proposed progression experience: travel the island, region by region, meeting fighters and traditions along the way.",
      reviewStatus: "reviewed",
    },
    status: "long-term",
    statusNote: "Design concept from the Game Design Bible v3.0.",
  },
  {
    id: "m-career",
    slug: "become-a-legend",
    name: "Career Mode — Become a Legend",
    description: {
      en: "A proposed career for a fictional custom fighter: from village newcomer to national contender, with mentors, rivalries and legacy.",
      reviewStatus: "reviewed",
    },
    status: "long-term",
    statusNote: "Design concept; the career protagonist is fictional.",
  },
  {
    id: "m-championship",
    slug: "national-championship",
    name: "National Championship",
    description: {
      en: "A proposed tournament mode celebrating the game's national scope.",
      reviewStatus: "reviewed",
    },
    status: "long-term",
    statusNote: "Design concept; fictional tournament, not a claim about real competitions.",
  },
  {
    id: "m-legends",
    slug: "hall-of-legends",
    name: "Hall of Legends",
    description: {
      en: "The in-game cultural archive: verified biographies, memorials and heritage galleries. Basic biographies will always be free.",
      reviewStatus: "reviewed",
    },
    status: "planned",
    statusNote: "Free biographies and memorials are a product constraint, never paywalled.",
  },
  {
    id: "m-online",
    slug: "online-arena",
    name: "Online Arena",
    description: {
      en: "A future online mode: casual and ranked matches, diaspora tournaments. Subject to resources.",
      reviewStatus: "reviewed",
    },
    status: "long-term",
    statusNote: "Phase 6 vision, subject to resources and validation.",
  },
];

/** Cultural tradition research notes. Honest statuses, no equivalence claims. */
export const traditionNotes: TraditionNote[] = [
  {
    id: "t-moraingy",
    name: "Moraingy / Morengy",
    description: {
      en: "A traditional Malagasy combat practice — the foundation of the project. The game's authentic and arcade modes are proposed adaptations; the website and game do not claim to replicate any real rule set without verification.",
      reviewStatus: "reviewed",
    },
    researchStatus:
      "Active research focus. Regional variations, rules and terminology are research leads pending verification.",
    sourceReferences: [
      {
        title: "Moraingy, the traditional martial art of Madagascar (Studio Sifaka)",
        reference: "https://www.studiosifaka.org/magazines/culture/item/7925-moraingy-l-art-martial-traditionnel-malgache.html",
        supportsClaim: "General cultural context for Moraingy as a research lead.",
        verificationStatus: "UNVERIFIED",
      },
    ],
  },
  {
    id: "t-doranga",
    name: "Doranga",
    description: {
      en: "A combat tradition referenced in the project's research leads. Its relationship to Moraingy has not been established by this project.",
      reviewStatus: "reviewed",
    },
    researchStatus: "Research lead. No verification performed yet.",
    sourceReferences: [],
  },
  {
    id: "t-ringa",
    name: "Ringa",
    description: {
      en: "A combat tradition referenced in the project's research leads. Its relationship to Moraingy has not been established by this project.",
      reviewStatus: "reviewed",
    },
    researchStatus: "Research lead. No verification performed yet.",
    sourceReferences: [],
  },
  {
    id: "t-diamanga",
    name: "Diamanga",
    description: {
      en: "A combat tradition referenced in the project's research leads. Its relationship to Moraingy has not been established by this project.",
      reviewStatus: "reviewed",
    },
    researchStatus: "Research lead. No verification performed yet.",
    sourceReferences: [],
  },
  {
    id: "t-ambia",
    name: "Ambia",
    description: {
      en: "A combat tradition referenced in the project's research leads. Its relationship to Moraingy has not been established by this project.",
      reviewStatus: "reviewed",
    },
    researchStatus: "Research lead. No verification performed yet.",
    sourceReferences: [],
  },
];

/** Public research register summary — counts only, no unverified names published. */
export const researchRegisterSummary = {
  status: "research",
  lastUpdated: "2026-12-17",
  totalCandidates: 31,
  publishedOnSite: 0,
  note: "The Game Design Bible v3.0 research register contains 31 named research candidates (traditional Moraingy, kickboxing, MMA and historical leads). None are published on this website: every candidate requires identity verification, sourced biography and family/rights clearance first. Names are withheld from public pages.",
} as const;
