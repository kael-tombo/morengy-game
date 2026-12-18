import type { MediaAsset } from "@/types";

/**
 * Media center.
 * Currently contains ONLY the original concept artwork produced for the
 * transformation plan. All items are labeled CONCEPT ART. No gameplay
 * footage, historical photographs or real-fighter imagery is published —
 * those require verification and rights clearance first.
 */
export const mediaAssets: MediaAsset[] = [
  {
    id: "m-coastal-combat",
    kind: "CONCEPT_ART",
    type: "image",
    url: "/media/concept/coastal-combat.webp",
    title: "Coastal Combat",
    description:
      "Original concept artwork: two fictional adult fighters facing each other at sunset in a coastal arena. Fictional characters — not based on real people.",
    alt: "Concept art of two fictional fighters facing each other at sunset in a coastal arena",
    attribution: "Original generated concept art for MORAINGY planning",
  },
  {
    id: "m-concept-board",
    kind: "CONCEPT_ART",
    type: "image",
    url: "/media/concept/concept-board.webp",
    title: "Concept Board",
    description:
      "Original mood board of four fictional concept scenes: coastal fighters, southern terrain, a highland arena and a heritage exhibition.",
    alt: "Mood board with four fictional concept scenes: coastal fighters, southern terrain, highland arena and heritage exhibition",
    attribution: "Original generated concept art for MORAINGY planning",
  },
  {
    id: "m-southern-arena",
    kind: "CONCEPT_ART",
    type: "image",
    url: "/media/concept/southern-arena.webp",
    title: "Southern Arena",
    description:
      "Original concept artwork: a fictional red-earth outdoor arena surrounded by vegetation, inspired by the south of Madagascar.",
    alt: "Concept art of a fictional red earth outdoor arena surrounded by vegetation",
    attribution: "Original generated concept art for MORAINGY planning",
  },
  {
    id: "m-highlands-arena",
    kind: "CONCEPT_ART",
    type: "image",
    url: "/media/concept/highlands-arena.webp",
    title: "Highlands Arena",
    description:
      "Original concept artwork: a fictional outdoor arena amid terraced hills and a village, inspired by the central highlands.",
    alt: "Concept art of a fictional outdoor arena amid terraced hills and a highland village",
    attribution: "Original generated concept art for MORAINGY planning",
  },
  {
    id: "m-hall-of-legends",
    kind: "CONCEPT_ART",
    type: "image",
    url: "/media/concept/hall-of-legends.webp",
    title: "Hall of Legends",
    description:
      "Original concept artwork: a quiet fictional heritage exhibition with non-identifying silhouettes — the direction for the in-game Hall of Legends.",
    alt: "Concept art of a quiet heritage exhibition hall with non-identifying silhouettes",
    attribution: "Original generated concept art for MORAINGY planning",
  },
];

export const MEDIA_KIND_LABELS: Record<MediaAsset["kind"], string> = {
  ACTUAL_GAMEPLAY: "Actual gameplay",
  DEVELOPMENT_BUILD: "Development build",
  CONCEPT_ART: "Concept art",
  HISTORICAL_MEDIA: "Historical media",
  CULTURAL_DOCUMENTARY: "Cultural documentary",
  OFFICIAL_TRAILER: "Official trailer",
  ARTISTIC_RECONSTRUCTION: "Artistic reconstruction",
};
