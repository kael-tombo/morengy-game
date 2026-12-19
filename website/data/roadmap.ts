import type { RoadmapPhase } from "@/types";

/** Roadmap phases — Master Blueprint v2.0 §9. Proposed and gated. */
export const roadmap: RoadmapPhase[] = [
  {
    id: "phase-0",
    phase: "0",
    title: { en: "Foundation", fr: "Fondations" },
    window: "2026-12 / 2027-01",
    status: "IN_DEVELOPMENT",
    goals: [
      { en: "National vision and game design written down", fr: "Vision nationale et conception du jeu mises par écrit" },
      { en: "Audit of the existing Unity code", fr: "Audit du code Unity existant" },
      { en: "Research plan, consent process and first fighter records", fr: "Plan de recherche, processus de consentement et premières fiches" },
      { en: "This website and its nomination path", fr: "Ce site et son parcours de proposition" },
    ],
    evidence: {
      en: "The vision documents and the first research records are published. The Unity audit and the consent process are not finished.",
      fr: "Les documents de vision et les premières fiches de recherche sont publiés. L'audit Unity et le processus de consentement ne sont pas terminés.",
    },
  },
  {
    id: "phase-1",
    phase: "1",
    title: { en: "Combat prototype", fr: "Prototype de combat" },
    window: "2027-02 / 2027-03",
    status: "PROPOSED",
    goals: [
      { en: "Two fighters, one arena, against the computer", fr: "Deux combattants, une arène, contre l'ordinateur" },
      { en: "A first Android build on real devices", fr: "Une première version Android sur de vrais appareils" },
    ],
  },
  {
    id: "phase-2",
    phase: "2",
    title: { en: "Vertical slice", fr: "Tranche verticale" },
    window: "2027-04 / 2027-06",
    status: "PROPOSED",
    goals: [
      { en: "Four fighters and two finished arenas", fr: "Quatre combattants et deux arènes abouties" },
      { en: "More than 20 legacy entries and licensed music", fr: "Plus de 20 fiches patrimoniales et de la musique sous licence" },
      { en: "Feedback from outside players", fr: "Retours de joueurs extérieurs" },
    ],
  },
  {
    id: "phase-3",
    phase: "3",
    title: { en: "Mobile release", fr: "Sortie mobile" },
    window: "2027-07 / 2027-12",
    status: "PROPOSED",
    goals: [
      { en: "8 to 12 fighters, 4 to 6 arenas, 50 documented entries", fr: "8 à 12 combattants, 4 à 6 arènes, 50 fiches documentées" },
      { en: "Malagasy, French and English", fr: "Malgache, français et anglais" },
      { en: "100 to 500 testers", fr: "100 à 500 testeurs" },
    ],
  },
  {
    id: "phase-4",
    phase: "4",
    title: { en: "The whole island", fr: "L'île entière" },
    window: "2028 / 2029",
    status: "PROPOSED",
    goals: [
      { en: "Regional chapters covering the country", fr: "Des chapitres régionaux couvrant le pays" },
      { en: "Hall of Legends and National Championship", fr: "Hall des Légendes et Championnat national" },
    ],
  },
  {
    id: "phase-5",
    phase: "5",
    title: { en: "Across the oceans", fr: "Au-delà des océans" },
    window: "2030 / 2031",
    status: "PROPOSED",
    goals: [
      { en: "PC edition and advanced online play", fr: "Édition PC et jeu en ligne avancé" },
      { en: "Diaspora tournaments", fr: "Tournois de la diaspora" },
    ],
  },
  {
    id: "phase-6",
    phase: "6",
    title: { en: "Definitive edition", fr: "Édition définitive" },
    window: "2032 / 2035",
    status: "PROPOSED",
    goals: [
      { en: "Historical eras and a deep archive", fr: "Époques historiques et archive approfondie" },
      { en: "Connected regions, if funding and players allow", fr: "Des régions reliées, si le financement et les joueurs le permettent" },
    ],
  },
];
