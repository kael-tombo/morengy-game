import type { WorldRegion } from "@/types";

/**
 * Narrative exploration groups for the Explore Madagascar experience.
 * These are design groupings for the game's world, NOT official
 * administrative regions. Coverage notes are honest; gaps are displayed.
 */
export const regions: WorldRegion[] = [
  {
    id: "r-extreme-north",
    slug: "extreme-north",
    name: "Extreme North",
    nameLocal: "Farany Avaratra",
    introduction: {
      en: "The far north of Madagascar — the DIANA area and its islands. A region where coastal towns, harbors and island communities meet, and one of the areas where Moraingy traditions are most documented today.",
      reviewStatus: "reviewed",
    },
    localities: ["Antsiranana", "Nosy Be", "Ambanja", "Ambilobe"],
    fighterSlugs: ["rivo-the-north-wind"],
    arenaSlugs: ["antsiranana-harbor", "nosy-be-island", "ambanja-riverside"],
    researchStatus:
      "Initial research planned. Regional traditions and documented fighters are not yet verified for publication.",
    chapter: {
      title: { en: "Northern Legends" },
      description: {
        en: "Proposed game chapter exploring documented northern fighters and traditions. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-north-east",
    slug: "north-east",
    name: "North-East",
    nameLocal: "Avaratra Atsinanana",
    introduction: {
      en: "The SAVA coast — vanilla country stretching from Sambava to Antalaha. A documented cultural region with deep community traditions.",
      reviewStatus: "reviewed",
    },
    localities: ["Sambava", "Antalaha"],
    fighterSlugs: [],
    arenaSlugs: ["sambava-coastal-ring"],
    researchStatus:
      "Research leads exist from 2025 reporting; none are yet verified or cleared for publication.",
    chapter: {
      title: { en: "Spirit of the East" },
      description: {
        en: "Proposed game chapter for eastern communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-north-west",
    slug: "north-west",
    name: "North-West",
    nameLocal: "Avaratra Andrefana",
    introduction: {
      en: "The Boeny and Sofia areas — coastal and river landscapes around Mahajanga and Antsohihy.",
      reviewStatus: "reviewed",
    },
    localities: ["Mahajanga", "Antsohihy"],
    fighterSlugs: [],
    arenaSlugs: ["mahajanga-coastline"],
    researchStatus: "Initial research planned. No published content yet.",
    chapter: {
      title: { en: "Warriors of the West" },
      description: {
        en: "Proposed game chapter for western communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-west",
    slug: "western-madagascar",
    name: "Western Madagascar",
    nameLocal: "Andrefana",
    introduction: {
      en: "The Menabe coast — baobab country around Morondava, with strong community and festival traditions.",
      reviewStatus: "reviewed",
    },
    localities: ["Morondava"],
    fighterSlugs: [],
    arenaSlugs: ["morondava-baobab-arena"],
    researchStatus: "Initial research planned. No published content yet.",
    chapter: {
      title: { en: "Warriors of the West" },
      description: {
        en: "Proposed game chapter for western communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-east",
    slug: "eastern-madagascar",
    name: "Eastern Madagascar",
    nameLocal: "Atsinanana",
    introduction: {
      en: "The eastern coast — from the port of Toamasina to the beaches of Manakara, a long coastline of towns, rivers and traditions.",
      reviewStatus: "reviewed",
    },
    localities: ["Toamasina", "Manakara"],
    fighterSlugs: ["alina-daughter-of-the-ocean-road"],
    arenaSlugs: ["toamasina-port", "manakara-beach"],
    researchStatus: "Initial research planned. No verified fighter records published yet.",
    chapter: {
      title: { en: "Spirit of the East" },
      description: {
        en: "Proposed game chapter for eastern communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-highlands",
    slug: "central-highlands",
    name: "Central Highlands",
    nameLocal: "Havoana Afovoany",
    introduction: {
      en: "The high plateau — Antananarivo, Fianarantsoa and the terraced hills between. The demographic and cultural heart of the island.",
      reviewStatus: "reviewed",
    },
    localities: ["Antananarivo", "Fianarantsoa"],
    fighterSlugs: ["vato-the-highland-boulder"],
    arenaSlugs: ["fianarantsoa-highlands"],
    researchStatus: "Initial research planned. No verified fighter records published yet.",
    chapter: {
      title: { en: "Heart of Madagascar" },
      description: {
        en: "Proposed game chapter for highland communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-south-west",
    slug: "south-west",
    name: "South-West",
    nameLocal: "Atsimo Andrefana",
    introduction: {
      en: "The Toliara coast — where the highlands meet the Mozambique Channel, with distinct southern traditions.",
      reviewStatus: "reviewed",
    },
    localities: ["Toliara", "Anakao"],
    fighterSlugs: [],
    arenaSlugs: ["toliara-coast"],
    researchStatus: "Initial research planned. No verified fighter records published yet.",
    chapter: {
      title: { en: "Warriors of the South" },
      description: {
        en: "Proposed game chapter for southern communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-extreme-south",
    slug: "extreme-south",
    name: "Extreme South",
    nameLocal: "Farany Atsimo",
    introduction: {
      en: "Androy and Anosy — the spiny forests and red earth of the far south, communities shaped by one of the island's most demanding landscapes.",
      reviewStatus: "reviewed",
    },
    localities: ["Androy", "Taolagnaro", "Ambovombe"],
    fighterSlugs: ["safidy-the-red-earth-stand"],
    arenaSlugs: ["androy-red-earth"],
    researchStatus: "Initial research planned. No verified fighter records published yet.",
    chapter: {
      title: { en: "Warriors of the South" },
      description: {
        en: "Proposed game chapter for southern communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
  {
    id: "r-south-east",
    slug: "south-east",
    name: "South-East",
    nameLocal: "Atsimo Atsinanana",
    introduction: {
      en: "The south-eastern coast — from Manakara toward Taolagnaro, between rainforest, ocean and highlands.",
      reviewStatus: "reviewed",
    },
    localities: ["Manakara", "Taolagnaro"],
    fighterSlugs: [],
    arenaSlugs: [],
    researchStatus: "Research gap: no content prepared for this group yet.",
    chapter: {
      title: { en: "Spirit of the East" },
      description: {
        en: "Proposed game chapter for eastern communities. Content pending verification and rights review.",
      },
    },
    sourceReferences: [],
  },
];

export function getRegionBySlug(slug: string): WorldRegion | undefined {
  return regions.find((r) => r.slug === slug);
}
