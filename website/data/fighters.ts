import type { FighterRecord } from "@/types";

/**
 * PUBLIC FIGHTER DATASET — IMPORTANT PUBLICATION RULES
 *
 * This file currently contains ONLY fictional game characters, clearly
 * labeled as such. No real fighter from the research register is published
 * here. Real-person records require identity verification, sourced
 * biography and family/rights clearance before publication — see
 * docs/FIGHTER_VERIFICATION.md. The previous unverified legacy records were
 * withdrawn; they remain recoverable from Git history only.
 *
 * Names below are invented and must not be confused with real people.
 */
export const fighters: FighterRecord[] = [
  {
    id: "fc-001",
    slug: "rivo-the-north-wind",
    displayName: "Rivo",
    aliases: ["The North Wind"],
    identityType: "FICTIONAL_CHARACTER",
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy (fictional adaptation)"],
    collections: ["FICTIONAL_GAME_CHARACTERS"],
    origin: {
      regionId: "extreme-north",
      regionLabel: "Extreme North",
      locality: "Fictional coastal town",
      country: "Madagascar",
    },
    biography: {
      en: "Rivo is a fictional game character created for MORAINGY's concept roster. Raised on the fictional northern coast, he fights with wind-like footwork and reads opponents like an incoming storm. His story, style and statistics are original game fiction and are not based on any real person.",
      reviewStatus: "reviewed",
    },
    activityEvidence: [],
    sourceReferences: [],
    editorialStatus: "PUBLISHED",
    publicMedia: [],
    gameCharacter: {
      playableStatus: "NOT_IMPLEMENTED",
      fightingStyle: "Wind-footed counter fighter (fiction)",
      attributes: { power: 68, speed: 88, defense: 72, technique: 84 },
      availabilityNote:
        "Concept roster only. Not playable in any build. Fictional balance attributes, not real athlete ratings.",
    },
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
  {
    id: "fc-002",
    slug: "vato-the-highland-boulder",
    displayName: "Vato",
    aliases: ["The Highland Boulder"],
    identityType: "FICTIONAL_CHARACTER",
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy (fictional adaptation)"],
    collections: ["FICTIONAL_GAME_CHARACTERS"],
    origin: {
      regionId: "central-highlands",
      regionLabel: "Central Highlands",
      locality: "Fictional highland village",
      country: "Madagascar",
    },
    biography: {
      en: "Vato is a fictional game character created for MORAINGY's concept roster. A stonemason from a fictional highland village, he embodies endurance: patient, rooted and devastating when his opponent tires. His story, style and statistics are original game fiction and are not based on any real person.",
      reviewStatus: "reviewed",
    },
    activityEvidence: [],
    sourceReferences: [],
    editorialStatus: "PUBLISHED",
    publicMedia: [],
    gameCharacter: {
      playableStatus: "NOT_IMPLEMENTED",
      fightingStyle: "Rooted endurance fighter (fiction)",
      attributes: { power: 86, speed: 58, defense: 90, technique: 74 },
      availabilityNote:
        "Concept roster only. Not playable in any build. Fictional balance attributes, not real athlete ratings.",
    },
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
  {
    id: "fc-003",
    slug: "alina-daughter-of-the-ocean-road",
    displayName: "Alina",
    aliases: ["Daughter of the Ocean Road"],
    identityType: "FICTIONAL_CHARACTER",
    generation: "EMERGING",
    disciplines: ["Moraingy (fictional adaptation)"],
    collections: ["FICTIONAL_GAME_CHARACTERS", "WOMEN_PRACTITIONERS"],
    origin: {
      regionId: "eastern-madagascar",
      regionLabel: "Eastern Madagascar",
      locality: "Fictional eastern port town",
      country: "Madagascar",
    },
    biography: {
      en: "Alina is a fictional game character created for MORAINGY's concept roster. Born in a fictional eastern port, she learned timing from the rhythm of harbor drums and turned it into a fast, fluid style. Her story, style and statistics are original game fiction and are not based on any real person.",
      reviewStatus: "reviewed",
    },
    activityEvidence: [],
    sourceReferences: [],
    editorialStatus: "PUBLISHED",
    publicMedia: [],
    gameCharacter: {
      playableStatus: "NOT_IMPLEMENTED",
      fightingStyle: "Rhythm-timed speed fighter (fiction)",
      attributes: { power: 62, speed: 92, defense: 68, technique: 86 },
      availabilityNote:
        "Concept roster only. Not playable in any build. Fictional balance attributes, not real athlete ratings.",
    },
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
  {
    id: "fc-004",
    slug: "safidy-the-red-earth-stand",
    displayName: "Safidy",
    aliases: ["The Red Earth Stand"],
    identityType: "FICTIONAL_CHARACTER",
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy (fictional adaptation)"],
    collections: ["FICTIONAL_GAME_CHARACTERS"],
    origin: {
      regionId: "extreme-south",
      regionLabel: "Extreme South",
      locality: "Fictional southern village",
      country: "Madagascar",
    },
    biography: {
      en: "Safidy is a fictional game character created for MORAINGY's concept roster. From the fictional red-earth south, he fights with technical precision and a stance that refuses to be moved — a quiet tribute to resilience, not a portrayal of any real fighter. His story, style and statistics are original game fiction.",
      reviewStatus: "reviewed",
    },
    activityEvidence: [],
    sourceReferences: [],
    editorialStatus: "PUBLISHED",
    publicMedia: [],
    gameCharacter: {
      playableStatus: "NOT_IMPLEMENTED",
      fightingStyle: "Technical stance fighter (fiction)",
      attributes: { power: 74, speed: 70, defense: 86, technique: 90 },
      availabilityNote:
        "Concept roster only. Not playable in any build. Fictional balance attributes, not real athlete ratings.",
    },
    createdAt: "2026-12-18",
    updatedAt: "2026-12-18",
  },
];

/** Filters applied to public datasets: only published records may render. */
export function getPublishedFighters(): FighterRecord[] {
  return fighters.filter((f) => f.editorialStatus === "PUBLISHED");
}
