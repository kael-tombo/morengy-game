import type { Localized } from "@/lib/i18n";

/**
 * The founder's long view, from Docs/Vision/2026-12-17-MASTER-BLUEPRINT-v2.0.md. The
 * numbers are its stretch targets: ambitions, not forecasts, and shown without years.
 */
export const horizons: { name: Localized; text: Localized; fighters: number; arenas: number; stories: number }[] = [
  {
    name: { en: "The first ring", fr: "Le premier cercle" },
    text: { en: "A polished mobile game, offline, in three languages.", fr: "Un jeu mobile soigné, hors ligne, en trois langues." },
    fighters: 10, arenas: 5, stories: 50,
  },
  {
    name: { en: "Regional chapters", fr: "Les chapitres régionaux" },
    text: { en: "Each region enters with its own fighters, music and reviewed rules.", fr: "Chaque région arrive avec ses combattants, sa musique et des règles relues sur place." },
    fighters: 25, arenas: 12, stories: 200,
  },
  {
    name: { en: "The whole island", fr: "L’île entière" },
    text: { en: "A national championship and an open Hall of Legends.", fr: "Un championnat national et une Galerie des légendes ouverte à tous." },
    fighters: 50, arenas: 20, stories: 500,
  },
  {
    name: { en: "Across the oceans", fr: "Par-delà les océans" },
    text: { en: "Online play and tournaments that bring the diaspora into the ring.", fr: "Le jeu en ligne et des tournois qui font entrer la diaspora dans le cercle." },
    fighters: 80, arenas: 35, stories: 1500,
  },
  {
    name: { en: "A living memory", fr: "Une mémoire vivante" },
    text: { en: "Historical eras, and an archive the next generation keeps adding to.", fr: "Des époques historiques, et une archive que la génération suivante continue d’enrichir." },
    fighters: 150, arenas: 60, stories: 5000,
  },
];

/** The planned story, The Road of Legends. Design groupings, not administrative or historical ones. */
export const chapters: { name: Localized; places: string }[] = [
  { name: { en: "Northern Legends", fr: "Légendes du nord" }, places: "Antsiranana, Ambilobe, Ambanja, Nosy Be" },
  { name: { en: "Spirit of the East", fr: "L’esprit de l’est" }, places: "Sambava, Antalaha, Toamasina, Mananjary, Manakara" },
  { name: { en: "Warriors of the West", fr: "Guerriers de l’ouest" }, places: "Antsohihy, Mahajanga, Morondava" },
  { name: { en: "Heart of Madagascar", fr: "Le cœur de Madagascar" }, places: "Antananarivo, Antsirabe, Fianarantsoa" },
  { name: { en: "Warriors of the South", fr: "Guerriers du sud" }, places: "Toliara, Betioky, Ambovombe, Taolagnaro" },
  { name: { en: "The Great Championship", fr: "Le grand championnat" }, places: "" },
];
