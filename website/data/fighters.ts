import type { FighterRecord } from "@/types";
import { sourceRef } from "@/data/sources";

/**
 * Fighter research register — derived from
 * Docs/Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md (as of 2026-12-17).
 *
 * EVERY record here is a RESEARCH CANDIDATE:
 * - identity, likeness, voice and commercial rights are UNVERIFIED;
 * - no one is announced as a playable game character;
 * - no invented statistics, biographies or achievements;
 * - each source carries its own verification status; most links have not
 *   been re-verified yet (see website/docs/SOURCE_REGISTER.md).
 *
 * The register is date-based: activity categories are computed from
 * evidence dates, never from a hardcoded "current year".
 */

const CREATED = "2026-12-18";
const UPDATED = "2026-12-19";

const base = {
  identityType: "REAL_PERSON" as const,
  editorialStatus: "RESEARCH_CANDIDATE" as const,
  publishable: true,
  rights: {
    likeness: "UNVERIFIED" as const,
    voice: "UNVERIFIED" as const,
    commercial: "UNVERIFIED" as const,
    publication: "NONE" as const,
  },
  createdAt: CREATED,
  updatedAt: UPDATED,
};

export const fighters: FighterRecord[] = [
  /* ---------------- Traditional Moraingy ---------------- */
  {
    ...base,
    id: "MG-MOR-000001",
    slug: "zamany",
    displayName: "Zamany",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Traditional Moraingy fighter. Reported winner of a Moraingy bout against Steven Morby on 19 April 2026. Identity, origin and licensing status unverified — research candidate only.",
      fr: "Combattant traditionnel de moraingy. Victoire rapportée lors d'un affrontement de moraingy contre Steven Morby le 19 avril 2026. Identité, origine et droits non vérifiés — simple candidat à la recherche.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Reported win against Steven Morby in a Moraingy bout",
        date: "2026-04-19",
        sourceIds: ["S01"],
        note: "Report published 2026-04-20. Bout location reported as Réunion.",
      },
    ],
    sourceReferences: [
      sourceRef("S01", "Zamany beat Steven Morby in a Moraingy bout (2026-04-19)"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000002",
    slug: "rakopakopa",
    displayName: "Rakopakopa",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: { country: "Madagascar", regionId: "north-west", regionLabel: "Ambanja" },
    summary: {
      en: "Traditional Moraingy fighter associated with Ambanja. Announced in June 2026 as the opponent of French adventurer Loury Lag in the documentary Baroudeurs, filmed in Ambanja. This is media evidence only — it does not establish current competition activity.",
      fr: "Combattant traditionnel de moraingy associé à Ambanja. Annoncé en juin 2026 comme adversaire de l'aventurier français Loury Lag dans le documentaire Baroudeurs, tourné à Ambanja. Il s'agit d'une preuve médiatique uniquement — elle n'établit pas une activité de compétition actuelle.",
    },
    activityEvidence: [
      {
        category: "MEDIA_APPEARANCE",
        label: "Documentary appearance announced",
        date: "2026-06-05",
        sourceIds: ["S02"],
        note: "Not proof of ongoing competition.",
      },
    ],
    sourceReferences: [
      sourceRef("S02", "Rakopakopa: documentary appearance announced (2026-06-05)"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000003",
    slug: "black-canon",
    displayName: "Black Canon",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "north-west",
      regionLabel: "Nosy Be",
      club: "Scorpion Nosy Be",
    },
    summary: {
      en: "Traditional Moraingy fighter, reported with the Scorpion club of Nosy Be. Identified as a 2025 candidate in press reporting. No 2026 activity documented in the register.",
      fr: "Combattant traditionnel de moraingy, signalé avec le club Scorpion de Nosy Be. Identifié comme candidat 2025 dans la presse. Aucune activité 2026 documentée dans le registre.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy Iarivo: bout against Armand",
        date: "2025-04-06",
        sourceIds: ["S05"],
      },
      {
        category: "COMPETITION",
        label: "Named as a 2025 Morengy Iarivo candidate (Scorpion Nosy Be)",
        date: "2025",
        sourceIds: ["S03"],
      },
    ],
    sourceReferences: [
      sourceRef("S05", "Photographed facing Armand at Morengy Iarivo, 6 April 2025 (Scorpion, Nosy Be)"),
      sourceRef("S03", "Black Canon listed with Scorpion Nosy Be (2025)"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000004",
    slug: "armand",
    displayName: "Armand",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "extreme-north",
      regionLabel: "Antsiranana",
      club: "Boîte Noire Diego",
    },
    summary: {
      en: "Traditional Moraingy fighter, reported with the Boîte Noire club of Antsiranana (Diego Suarez). Identified as a 2025 candidate. First names are very common — identity confirmation is required before any further claims.",
      fr: "Combattant traditionnel de moraingy, signalé avec le club Boîte Noire d'Antsiranana (Diego Suarez). Identifié comme candidat 2025. Le prénom étant très courant, une confirmation d'identité est indispensable avant toute autre affirmation.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy Iarivo: bout against Black Canon",
        date: "2025-04-06",
        sourceIds: ["S05"],
      },
      {
        category: "COMPETITION",
        label: "Named as a 2025 Morengy Iarivo candidate (Boîte Noire Diego)",
        date: "2025",
        sourceIds: ["S03"],
      },
    ],
    sourceReferences: [
      sourceRef("S05", "Photographed facing Black Canon at Morengy Iarivo, 6 April 2025 (Boîte Noire)"),
      sourceRef("S03", "Armand listed with Boîte Noire Diego (2025)"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000005",
    slug: "lalin",
    displayName: "Lalin",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "north-east",
      regionLabel: "Sambava",
      locality: "Sambava",
      club: "Tetateta Mada",
    },
    summary: {
      en: "Traditional Moraingy fighter with the Tetateta Mada group of Sambava. Reported winner over the Mahoran fighter Le Bombardier at the fifth Morengy International, organised from Nosy Be in September 2025.",
      fr: "Combattant traditionnel de moraingy du groupe Tetateta Mada de Sambava. Victoire rapportée face au Mahorais Le Bombardier lors du cinquième Morengy International, organisé à Nosy Be en septembre 2025.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy International, 5th edition: reported win against Le Bombardier",
        date: "2025-09",
        sourceIds: ["S04"],
        note: "Three rounds of thirty seconds, Ambodivoanio stadium.",
      },
    ],
    sourceReferences: [
      sourceRef("S04", "Lalin (Tetateta Mada, Sambava) beat Le Bombardier at Morengy International"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000006",
    slug: "mare-bala",
    displayName: "Mare Bala",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "north-east",
      regionLabel: "Sambava",
      locality: "Sambava",
      club: "Tetateta Mada",
    },
    summary: {
      en: "Traditional Moraingy fighter with the Tetateta Mada group of Sambava. Selected to face the Mahoran fighter Bazouka at the fifth Morengy International, organised from Nosy Be in September 2025. The source does not state the result.",
      fr: "Combattant traditionnel de moraingy du groupe Tetateta Mada de Sambava. Choisi pour affronter le Mahorais Bazouka lors du cinquième Morengy International, organisé à Nosy Be en septembre 2025. La source ne précise pas le résultat.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy International, 5th edition: bout against Bazouka",
        date: "2025-09",
        sourceIds: ["S04"],
        note: "Result not stated in the source.",
      },
    ],
    sourceReferences: [
      sourceRef("S04", "Mare Bala (Tetateta Mada, Sambava) faced Bazouka at Morengy International"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000007",
    slug: "omar-bongo",
    displayName: "Omar Bongo",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "extreme-north",
      regionLabel: "Antsiranana",
      club: "Boîte Noire Diego",
    },
    summary: {
      en: "Traditional Moraingy fighter, photographed with the Boîte Noire club of Antsiranana facing Black Lido at Morengy Iarivo on 6 April 2025. The source does not state the result.",
      fr: "Combattant traditionnel de moraingy, photographié avec le club Boîte Noire d'Antsiranana face à Black Lido au Morengy Iarivo, le 6 avril 2025. La source ne précise pas le résultat.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy Iarivo: bout against Black Lido",
        date: "2025-04-06",
        sourceIds: ["S05"],
      },
    ],
    sourceReferences: [
      sourceRef("S05", "Omar Bongo (Boîte Noire) faced Black Lido at Morengy Iarivo, 6 April 2025"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000008",
    slug: "black-lido",
    displayName: "Black Lido",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "north-west",
      regionLabel: "Nosy Be",
      club: "Scorpion Noir Nosy Be",
    },
    summary: {
      en: "Traditional Moraingy fighter, photographed with the Scorpion Noir club of Nosy Be facing Omar Bongo at Morengy Iarivo on 6 April 2025. The source does not state the result.",
      fr: "Combattant traditionnel de moraingy, photographié avec le club Scorpion Noir de Nosy Be face à Omar Bongo au Morengy Iarivo, le 6 avril 2025. La source ne précise pas le résultat.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy Iarivo: bout against Omar Bongo",
        date: "2025-04-06",
        sourceIds: ["S05"],
      },
    ],
    sourceReferences: [
      sourceRef("S05", "Black Lido (Scorpion Noir) faced Omar Bongo at Morengy Iarivo, 6 April 2025"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000009",
    slug: "mahery",
    displayName: "Mahery",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionId: "highlands",
      regionLabel: "Antananarivo",
      locality: "Antananarivo",
      club: "Boîte Noire",
    },
    summary: {
      en: "Traditional Moraingy fighter from Antananarivo. Reported winner over Ralava at Morengy Iarivo on 6 April 2025. Photo captions also mention the Boîte Noire club. The name is very common, so identity confirmation is required.",
      fr: "Combattant traditionnel de moraingy d'Antananarivo. Victoire rapportée face à Ralava au Morengy Iarivo, le 6 avril 2025. Les légendes photo mentionnent aussi le club Boîte Noire. Le nom étant très courant, une confirmation d'identité est indispensable.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy Iarivo: reported win against Ralava",
        date: "2025-04-06",
        sourceIds: ["S05"],
      },
    ],
    sourceReferences: [
      sourceRef("S05", "Mahery (Antananarivo) beat Ralava at Morengy Iarivo, 6 April 2025"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000010",
    slug: "ralava",
    displayName: "Ralava",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "CONTEMPORARY"],
    origin: {
      country: "Madagascar",
      regionLabel: "Ambatondrazaka",
      locality: "Ambatondrazaka",
    },
    summary: {
      en: "Traditional Moraingy fighter from Ambatondrazaka. Faced Mahery at Morengy Iarivo in Antananarivo on 6 April 2025; the source reports a loss.",
      fr: "Combattant traditionnel de moraingy d'Ambatondrazaka. A affronté Mahery au Morengy Iarivo, à Antananarivo, le 6 avril 2025 ; la source rapporte une défaite.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Morengy Iarivo: bout against Mahery",
        date: "2025-04-06",
        sourceIds: ["S05"],
      },
    ],
    sourceReferences: [
      sourceRef("S05", "Ralava (Ambatondrazaka) faced Mahery at Morengy Iarivo, 6 April 2025"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000011",
    slug: "serpagnol",
    displayName: "Serpagnol",
    aliases: [],
    generation: "HISTORICAL",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "HISTORICAL"],
    origin: {
      country: "Madagascar",
      regionId: "extreme-north",
      regionLabel: "Sadjoavato",
      locality: "Sadjoavato",
    },
    summary: {
      en: "Historical Moraingy fighter from Sadjoavato, cited in a press article on the history of Moraingy around Anaborano Ifasy. Dates and career details are not documented in the register.",
      fr: "Combattant historique de moraingy de Sadjoavato, cité dans un article de presse sur l'histoire du moraingy autour d'Anaborano Ifasy. Les dates et le parcours ne sont pas documentés dans le registre.",
    },
    activityEvidence: [
      {
        category: "HISTORICAL_RECORD",
        label: "Historical mention (Sadjoavato)",
        date: null,
        sourceIds: ["S11"],
        note: "Historical research lead — no dates documented.",
      },
    ],
    sourceReferences: [
      sourceRef("S11", "Serpagnol cited as a historical Moraingy figure from Sadjoavato"),
    ],
  },
  {
    ...base,
    id: "MG-MOR-000012",
    slug: "doudou",
    displayName: "Doudou",
    aliases: [],
    generation: "HISTORICAL",
    disciplines: ["Moraingy"],
    collections: ["TRADITIONAL", "HISTORICAL"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Historical Moraingy fighter cited as a historical opponent in the same press article on the history of Moraingy. No dates or origin documented in the register.",
      fr: "Combattant historique de moraingy cité comme adversaire historique dans le même article de presse sur l'histoire du moraingy. Aucune date ni origine documentée dans le registre.",
    },
    activityEvidence: [
      {
        category: "HISTORICAL_RECORD",
        label: "Historical mention (opponent of Serpagnol)",
        date: null,
        sourceIds: ["S11"],
        note: "Historical research lead — no dates documented.",
      },
    ],
    sourceReferences: [
      sourceRef("S11", "Doudou cited as a historical opponent"),
    ],
  },

  /* ---------------- Modern combat (MMA / BJJ) ---------------- */
  {
    ...base,
    id: "MG-MOD-000001",
    slug: "gou",
    displayName: "Tsinjofiniavana Rakotomaria",
    aliases: ["Gou"],
    generation: "CONTEMPORARY",
    disciplines: ["MMA", "BJJ"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "MMA competitor known as \"Gou\". Documented at ANZA Pro Night 3 (submission win against Mukiibi, September 2026) and ANZA Pro Night 4 (December 2026). Modern combat is a separate division from traditional Moraingy.",
      fr: "Compétiteur de MMA connu sous le nom de « Gou ». Documenté à l'ANZA Pro Night 3 (victoire par soumission contre Mukiibi, septembre 2026) et à l'ANZA Pro Night 4 (décembre 2026). Le combat moderne est une division distincte du moraingy traditionnel.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "ANZA Pro Night 3 — submission win against Mukiibi",
        date: "2026-09",
        sourceIds: ["S07"],
      },
      {
        category: "COMPETITION",
        label: "ANZA Pro Night 4",
        date: "2026-12",
        sourceIds: ["S06"],
      },
    ],
    sourceReferences: [
      sourceRef("S07", "Gou won by submission against Mukiibi (ANZA Pro Night 3)"),
      sourceRef("S06", "Gou competed at ANZA Pro Night 4 (December 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-MOD-000002",
    slug: "feno-kely",
    displayName: "Feno Kely",
    aliases: [],
    generation: "EMERGING",
    disciplines: ["MMA"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "MMA competitor whose professional debut is reported at ANZA Pro Night 4, December 2026. Emerging fighter — modern combat division.",
      fr: "Compétiteur de MMA dont les débuts professionnels sont rapportés à l'ANZA Pro Night 4, décembre 2026. Combattant émergent — division combat moderne.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Professional debut — ANZA Pro Night 4",
        date: "2026-12",
        sourceIds: ["S06"],
      },
    ],
    sourceReferences: [
      sourceRef("S06", "Feno Kely: professional debut at ANZA Pro Night 4"),
    ],
  },
  {
    ...base,
    id: "MG-MOD-000003",
    slug: "tolotra-randrianarijaona",
    displayName: "Tolotra Randrianarijaona",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["MMA", "Kickboxing", "Pankration"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Combat athlete profiled in 2026 across MMA, kickboxing and pankration. Latest competition activity is not confirmed by the register.",
      fr: "Athlète de combat présenté en 2026 en MMA, kickboxing et pancrace. La dernière activité de compétition n'est pas confirmée par le registre.",
    },
    activityEvidence: [
      {
        category: "PROFILE",
        label: "2026 profile — latest competition unconfirmed",
        date: "2026",
        sourceIds: ["S08"],
        note: "Profile evidence only; does not establish current competitive activity.",
      },
    ],
    sourceReferences: [
      sourceRef("S08", "2026 profile of Tolotra Randrianarijaona (competition unconfirmed)"),
    ],
  },

  /* ---------------- Kickboxing ---------------- */
  {
    ...base,
    id: "MG-KB-000001",
    slug: "audrey-ny-oliva-razafindramanitra",
    displayName: "Audrey Ny Oliva Razafindramanitra",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete reported with three African titles at the June 2026 WAKO African championships.",
      fr: "Athlète de kickboxing créditée de trois titres africains lors des championnats d'Afrique WAKO de juin 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "WAKO African championships — three African titles",
        date: "2026-06",
        sourceIds: ["S09"],
      },
    ],
    sourceReferences: [
      sourceRef("S09", "Three African titles at the June 2026 WAKO championships"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000002",
    slug: "machibou-issa-rina",
    displayName: "Machibou Issa Rina",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete reported with an African gold medal at the June 2026 WAKO championships.",
      fr: "Athlète de kickboxing crédité d'une médaille d'or africaine aux championnats WAKO de juin 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "WAKO African championships — gold medal",
        date: "2026-06",
        sourceIds: ["S09"],
      },
    ],
    sourceReferences: [
      sourceRef("S09", "African gold at the June 2026 WAKO championships"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000003",
    slug: "setratiana-bienvenu",
    displayName: "Setratiana Bienvenu",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete reported with an African championship victory at the June 2026 WAKO championships.",
      fr: "Athlète de kickboxing crédité d'une victoire en championnat d'Afrique aux championnats WAKO de juin 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "WAKO African championships — victory",
        date: "2026-06",
        sourceIds: ["S09"],
      },
    ],
    sourceReferences: [
      sourceRef("S09", "African championship victory at the June 2026 WAKO championships"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000004",
    slug: "rosalde-razafinomenjanahary",
    displayName: "Rosalde Razafinomenjanahary",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete reported with an African gold medal at the June 2026 WAKO championships.",
      fr: "Athlète de kickboxing crédité d'une médaille d'or africaine aux championnats WAKO de juin 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "WAKO African championships — gold medal",
        date: "2026-06",
        sourceIds: ["S09"],
      },
    ],
    sourceReferences: [
      sourceRef("S09", "African gold at the June 2026 WAKO championships"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000005",
    slug: "jean-joel-raterarison",
    displayName: "Jean Joël Raterarison",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete reported as an African finalist at the June 2026 WAKO championships.",
      fr: "Athlète de kickboxing crédité d'une finale africaine aux championnats WAKO de juin 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "WAKO African championships — finalist",
        date: "2026-06",
        sourceIds: ["S09"],
      },
    ],
    sourceReferences: [
      sourceRef("S09", "African finalist at the June 2026 WAKO championships"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000006",
    slug: "justin-zafy-mariano",
    displayName: "Justin Zafy Mariano",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete reported in African competition at the June 2026 WAKO championships.",
      fr: "Athlète de kickboxing signalé en compétition africaine aux championnats WAKO de juin 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "WAKO African championships — competitor",
        date: "2026-06",
        sourceIds: ["S09"],
      },
    ],
    sourceReferences: [
      sourceRef("S09", "African competition at the June 2026 WAKO championships"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000007",
    slug: "eric-vazah",
    displayName: "Eric Vazah",
    aliases: ["Roi Sauvage"],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete known as \"Roi Sauvage\", documented at the Ala Vela Légende event, November 2026.",
      fr: "Athlète de kickboxing connu sous le nom de « Roi Sauvage », documenté lors de l'événement Ala Vela Légende, novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Eric Vazah documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000008",
    slug: "francice",
    displayName: "Francice",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (Super A), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (Super A), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (Super A)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Francice documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000009",
    slug: "boyka",
    displayName: "Boyka",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (COSFA), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (COSFA), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (COSFA)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Boyka documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000010",
    slug: "tyson",
    displayName: "Tyson",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (KFAM), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (KFAM), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (KFAM)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Tyson documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000011",
    slug: "lavakely",
    displayName: "Lavakely",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (COSFA), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (COSFA), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (COSFA)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Lavakely documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000012",
    slug: "hery",
    displayName: "Hery",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (Scorpion), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (Scorpion), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (Scorpion)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Hery documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000013",
    slug: "joel",
    displayName: "Joel",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (CISC), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (CISC), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (CISC)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Joel documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000014",
    slug: "ifaliana",
    displayName: "Ifaliana",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (Sagesse), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (Sagesse), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (Sagesse)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Ifaliana documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000015",
    slug: "faray",
    displayName: "Faray",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event (Scorpion), November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende (Scorpion), novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event (Scorpion)",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Faray documented at Ala Vela Légende (November 2026)"),
    ],
  },
  {
    ...base,
    id: "MG-KB-000016",
    slug: "zo-sitraka",
    displayName: "Zo Sitraka",
    aliases: [],
    generation: "CONTEMPORARY",
    disciplines: ["Kickboxing"],
    collections: ["MODERN_COMBAT", "CONTEMPORARY"],
    origin: { country: "Madagascar" },
    summary: {
      en: "Kickboxing athlete documented at the Ala Vela Légende event, November 2026.",
      fr: "Athlète de kickboxing documenté lors de l'événement Ala Vela Légende, novembre 2026.",
    },
    activityEvidence: [
      {
        category: "COMPETITION",
        label: "Ala Vela Légende event",
        date: "2026-11",
        sourceIds: ["S10"],
      },
    ],
    sourceReferences: [
      sourceRef("S10", "Zo Sitraka documented at Ala Vela Légende (November 2026)"),
    ],
  },
];
