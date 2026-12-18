import type { GameArena } from "@/types";

/**
 * Arena concepts for the MORAINGY game.
 * ALL entries are CONCEPT: proposed game environments inspired by real
 * places. None is a claimed documented competition venue.
 */
export const arenas: GameArena[] = [
  {
    id: "a-antsiranana",
    slug: "antsiranana-harbor",
    name: "Antsiranana Harbor",
    locationLabel: "Antsiranana",
    regionId: "r-extreme-north",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the dramatic harbor setting of the far north — wind, water and the meeting of bay and town.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Antsiranana. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-nosy-be",
    slug: "nosy-be-island",
    name: "Nosy Be Island",
    locationLabel: "Nosy Be",
    regionId: "r-extreme-north",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the island of Nosy Be — coastal light and island atmosphere.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Nosy Be. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-ambanja",
    slug: "ambanja-riverside",
    name: "Ambanja Riverside",
    locationLabel: "Ambanja",
    regionId: "r-extreme-north",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the Sambirano valley — riverside ground among plantations.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Ambanja. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-sambava",
    slug: "sambava-coastal-ring",
    name: "Sambava Coastal Ring",
    locationLabel: "Sambava",
    regionId: "r-north-east",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the north-east coast — a ring where the vanilla coast meets the ocean.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Sambava. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-mahajanga",
    slug: "mahajanga-coastline",
    name: "Mahajanga Coastline",
    locationLabel: "Mahajanga",
    regionId: "r-north-west",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the Boeny coast around Mahajanga.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Mahajanga. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-morondava",
    slug: "morondava-baobab-arena",
    name: "Morondava Baobab Arena",
    locationLabel: "Morondava",
    regionId: "r-west",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by Menabe baobab country — open red earth under ancient trees.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Morondava. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-toliara",
    slug: "toliara-coast",
    name: "Toliara Coast",
    locationLabel: "Toliara",
    regionId: "r-south-west",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the south-west coast — dry light, sand and sea.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Toliara. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-androy",
    slug: "androy-red-earth",
    name: "Androy Red Earth",
    locationLabel: "Androy",
    regionId: "r-extreme-south",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the far south — spiny forest and red earth under hard sun.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Androy. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-taolagnaro",
    slug: "taolagnaro-cliffs",
    name: "Taolagnaro Cliffs",
    locationLabel: "Taolagnaro",
    regionId: "r-extreme-south",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by Anosy — cliffs above the south-eastern ocean.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Taolagnaro. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-toamasina",
    slug: "toamasina-port",
    name: "Toamasina Port",
    locationLabel: "Toamasina",
    regionId: "r-east",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by Madagascar's main eastern port — industrial waterfront meeting ocean.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Toamasina. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-manakara",
    slug: "manakara-beach",
    name: "Manakara Beach",
    locationLabel: "Manakara",
    regionId: "r-east",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the south-eastern coast around Manakara.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Manakara. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-fianarantsoa",
    slug: "fianarantsoa-highlands",
    name: "Fianarantsoa Highlands",
    locationLabel: "Fianarantsoa",
    regionId: "r-highlands",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena inspired by the central highlands — terraced hills and highland villages.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed game environment inspired by Fianarantsoa. Not a claimed documented competition venue.",
    status: "planned",
  },
  {
    id: "a-antananarivo",
    slug: "antananarivo-arena",
    name: "Antananarivo Arena",
    locationLabel: "Antananarivo",
    regionId: "r-highlands",
    kind: "CONCEPT",
    description: {
      en: "A proposed arena for the fictional Great National Championship, inspired by the capital.",
      reviewStatus: "reviewed",
    },
    inspirationNote:
      "Proposed fictional championship environment inspired by Antananarivo. Not a claimed documented competition venue.",
    status: "planned",
  },
];

export function getArenasByRegion(regionId: string): GameArena[] {
  return arenas.filter((a) => a.regionId === regionId);
}

export function getArenaBySlug(slug: string): GameArena | undefined {
  return arenas.find((a) => a.slug === slug);
}
