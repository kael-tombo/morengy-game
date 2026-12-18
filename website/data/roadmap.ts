import type { RoadmapPhase } from "@/types";

/**
 * Development roadmap (2027–2035 indicative planning horizon).
 * Phases and periods come from the approved vision documents.
 * These are planning targets, not guaranteed delivery dates.
 * Status reflects evidence: only Phase 0 is currently active.
 */
export const roadmapPhases: RoadmapPhase[] = [
  {
    id: "ph-0",
    order: 0,
    title: "Phase 0 — Foundations",
    period: "Dec 2026 – Jan 2027",
    summary: {
      en: "Cultural research, brand, architecture, consent framework and audit of the existing implementation.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "National research plan and source register",
      "Fighter verification and consent workflow",
      "Brand and art direction",
      "Audit of the existing Unity implementation and website",
    ],
    status: "in-development",
  },
  {
    id: "ph-1",
    order: 1,
    title: "Phase 1 — First Playable Combat",
    period: "Feb – Mar 2027 (proposed)",
    summary: {
      en: "A validated technical prototype: two fighters, one arena, core combat and a CPU opponent, validated on Android.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "Two-fighter, one-arena offline combat",
      "Movement, camera, input, attack and defense",
      "Health, stamina and victory conditions",
      "CPU opponent with basic personality",
      "Android build validation",
    ],
    status: "proposed",
  },
  {
    id: "ph-2",
    order: 2,
    title: "Phase 2 — Cultural Vertical Slice",
    period: "Apr – Jun 2027 (proposed)",
    summary: {
      en: "A polished vertical slice with initial fighters, environments, sound and verified biographies.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "Four fighters, two arenas",
      "20+ verified legacy entries",
      "Licensed music and tutorial",
      "External feedback loop",
    ],
    status: "proposed",
  },
  {
    id: "ph-3",
    order: 3,
    title: "Phase 3 — First Mobile Edition",
    period: "Jul – Dec 2027 (proposed)",
    summary: {
      en: "Offline mobile edition with gameplay, training, tournaments and early regional content.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "8–12 fighters, 4–6 arenas",
      "50+ documented legacy entries",
      "Quick Fight, Training, offline tournaments",
      "Three languages, 100–500 testers",
    ],
    status: "proposed",
  },
  {
    id: "ph-4",
    order: 4,
    title: "Phase 4 — Regional Expansion",
    period: "2028 – 2029 (proposed)",
    summary: {
      en: "Nationwide coverage: more fighters, environments, regional traditions and progression.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "Regional chapters across the island",
      "Hall of Legends expansion",
      "Broader fighter and arena coverage",
    ],
    status: "proposed",
  },
  {
    id: "ph-5",
    order: 5,
    title: "Phase 5 — National Championship",
    period: "2030 – 2031 (proposed)",
    summary: {
      en: "Broader nationwide representation, campaign content and an expanded Hall of Legends.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "National championship campaign",
      "Expanded legacy archive",
      "Mature story content",
    ],
    status: "proposed",
  },
  {
    id: "ph-6",
    order: 6,
    title: "Phase 6 — International Edition",
    period: "2032 – 2033 (proposed, subject to resources)",
    summary: {
      en: "PC edition, multiplayer and diaspora competition, subject to resources and validation.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "PC release",
      "Online multiplayer",
      "Diaspora tournaments",
    ],
    status: "proposed",
  },
  {
    id: "ph-7",
    order: 7,
    title: "Phase 7 — Definitive Experience",
    period: "2034 – 2035+ (vision)",
    summary: {
      en: "Historical eras, extensive fighter records and increasingly explorable regions.",
      reviewStatus: "reviewed",
    },
    objectives: [
      "Historical era content",
      "Extensive fighter archive",
      "Semi-open world exploration (subject to funding)",
    ],
    status: "proposed",
  },
];
