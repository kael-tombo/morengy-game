import type { RegionRecord } from "@/types";

/**
 * Nine narrative exploration groups (master prompt §14). These are
 * storytelling groupings, NOT administrative regions. Known localities
 * come only from the project's own documents and research register.
 * Every record states explicit research gaps.
 */

export const regions: RegionRecord[] = [
  {
    id: "extreme-north",
    slug: "extreme-north",
    name: { en: "Extreme North", fr: "Extrême nord" },
    narrativeGroup: { en: "Northern Legends", fr: "Légendes du nord" },
    intro: {
      en: "The far north of Madagascar — Antsiranana (Diego Suarez) and its surroundings. The region most documented in the project's early research, including the traditional Moraingy scene around Diego Suarez, Sadjoavato and the historical reference to Anaborano Ifasy as a cradle of Moraingy.",
      fr: "L'extrême nord de Madagascar — Antsiranana (Diego Suarez) et ses environs. La région la plus documentée dans les premières recherches du projet, notamment la scène traditionnelle du moraingy autour de Diego Suarez, Sadjoavato et la référence historique à Anaborano Ifasy comme berceau du moraingy.",
    },
    knownLocalities: ["Antsiranana (Diego Suarez)", "Sadjoavato", "Anaborano Ifasy"],
    proposedArenas: ["antsiranana-harbor"],
    fighterSlugs: ["armand", "omar-bongo", "serpagnol"],
    researchGaps: [
      {
        en: "Systematic documentation of current clubs and fighters beyond press reports.",
        fr: "Documentation systématique des clubs et combattants actuels au-delà des articles de presse.",
      },
      {
        en: "Historical depth: dates and careers for figures like Serpagnol and Doudou.",
        fr: "Profondeur historique : dates et parcours de figures comme Serpagnol et Doudou.",
      },
    ],
    sourceIds: ["S03", "S05", "S11"],
  },
  {
    id: "north-west",
    slug: "north-west",
    name: { en: "North-West", fr: "Nord-ouest" },
    narrativeGroup: { en: "Northern Legends", fr: "Légendes du nord" },
    intro: {
      en: "The island-dotted north-west: Nosy Be and the Sambirano region around Ambanja. Home to traditional Moraingy clubs documented in the 2025 press register (Scorpion Nosy Be, Scorpion Noir Nosy Be) and the Ambanja documentary lead for Rakopakopa.",
      fr: "Le nord-ouest insulaire : Nosy Be et la région du Sambirano autour d'Ambanja. Foyer de clubs traditionnels de moraingy documentés dans le registre de presse 2025 (Scorpion Nosy Be, Scorpion Noir Nosy Be) et de la piste documentaire d'Ambanja pour Rakopakopa.",
    },
    knownLocalities: ["Nosy Be", "Ambanja", "Sambirano"],
    proposedArenas: ["nosy-be-island", "sambirano-valley"],
    fighterSlugs: ["black-canon", "black-lido", "rakopakopa"],
    researchGaps: [
      {
        en: "Documentation of the Sambirano mainland scene beyond Nosy Be.",
        fr: "Documentation de la scène continentale du Sambirano au-delà de Nosy Be.",
      },
    ],
    sourceIds: ["S02", "S03", "S05"],
  },
  {
    id: "north-east",
    slug: "north-east",
    name: { en: "North-East", fr: "Nord-est" },
    narrativeGroup: { en: "Spirit of the East", fr: "Esprit de l'est" },
    intro: {
      en: "The vanilla coast — SAVA region towns such as Sambava and Antalaha. Sambava is home to the Tetateta Mada group, whose fighters Lalin and Mare Bala were selected for Morengy International in September 2025.",
      fr: "La côte de la vanille — les villes de la région SAVA telles que Sambava et Antalaha. Sambava est le foyer du groupe Tetateta Mada, dont les combattants Lalin et Mare Bala ont été choisis pour le Morengy International en septembre 2025.",
    },
    knownLocalities: ["Sambava", "Antalaha"],
    proposedArenas: ["sambava-coast"],
    fighterSlugs: ["lalin", "mare-bala"],
    researchGaps: [
      {
        en: "Traditions of the wider SAVA corridor beyond the 2025 press reports.",
        fr: "Traditions du reste du couloir SAVA au-delà des comptes rendus de 2025.",
      },
    ],
    sourceIds: ["S04"],
  },
  {
    id: "west",
    slug: "west",
    name: { en: "Western Madagascar", fr: "Ouest" },
    narrativeGroup: { en: "Warriors of the West", fr: "Guerriers de l'ouest" },
    intro: {
      en: "The west — Menabe and Boeny, from Mahajanga to Morondava, and the baobab landscapes of the Menabe. Named in the project's proposed chapters; documented fighter coverage is still thin.",
      fr: "L'ouest — Menabe et Boeny, de Mahajanga à Morondava, et les paysages de baobabs du Menabe. Citée dans les chapitres proposés du projet ; la couverture documentée des combattants reste mince.",
    },
    knownLocalities: ["Mahajanga", "Morondava", "Antsohihy"],
    proposedArenas: ["mahajanga-port", "menabe-baobabs", "morondava-coast"],
    fighterSlugs: [],
    researchGaps: [
      {
        en: "No fighters from the west are documented in the current register — a priority research gap.",
        fr: "Aucun combattant de l'ouest n'est documenté dans le registre actuel — une lacune de recherche prioritaire.",
      },
      {
        en: "Regional rules and traditions of western Moraingy need dedicated research.",
        fr: "Les règles et traditions régionales du moraingy de l'ouest nécessitent une recherche dédiée.",
      },
    ],
    sourceIds: ["S12"],
  },
  {
    id: "east",
    slug: "east",
    name: { en: "Eastern Madagascar", fr: "Est" },
    narrativeGroup: { en: "Spirit of the East", fr: "Esprit de l'est" },
    intro: {
      en: "The eastern coast — Toamasina down through Mananjary and Manakara. Included in the project's proposed chapters; current documentation is limited.",
      fr: "La côte est — de Toamasina jusqu'à Mananjary et Manakara. Incluse dans les chapitres proposés du projet ; la documentation actuelle est limitée.",
    },
    knownLocalities: ["Toamasina", "Mananjary", "Manakara"],
    proposedArenas: ["toamasina-east", "manakara-coast"],
    fighterSlugs: [],
    researchGaps: [
      {
        en: "No fighters from the east are documented in the current register.",
        fr: "Aucun combattant de l'est n'est documenté dans le registre actuel.",
      },
    ],
    sourceIds: ["S12"],
  },
  {
    id: "highlands",
    slug: "highlands",
    name: { en: "Central Highlands", fr: "Hautes terres centrales" },
    narrativeGroup: { en: "Heart of Madagascar", fr: "Cœur de Madagascar" },
    intro: {
      en: "The highlands — Antananarivo, Antsirabe, Fianarantsoa. Morengy Iarivo, held in Antananarivo on 6 April 2025, was reported as the capital's first Moraingy competition. The highlands are also proposed as the setting of a fictional national championship.",
      fr: "Les hautes terres — Antananarivo, Antsirabe, Fianarantsoa. Le Morengy Iarivo, tenu à Antananarivo le 6 avril 2025, a été présenté comme la première compétition de moraingy de la capitale. Les hautes terres sont aussi proposées comme cadre d'un championnat national fictif.",
    },
    knownLocalities: ["Antananarivo", "Antsirabe", "Fianarantsoa"],
    proposedArenas: ["fianarantsoa-highlands", "antananarivo-championship"],
    fighterSlugs: ["mahery"],
    researchGaps: [
      {
        en: "Relationship between highland combat traditions and coastal Moraingy is not yet documented here — do not homogenize.",
        fr: "La relation entre les traditions de combat des hautes terres et le moraingy côtier n'est pas encore documentée ici — ne pas homogénéiser.",
      },
    ],
    sourceIds: ["S03", "S05", "S13", "S15"],
  },
  {
    id: "south-west",
    slug: "south-west",
    name: { en: "South-West", fr: "Sud-ouest" },
    narrativeGroup: { en: "Warriors of the South", fr: "Guerriers du sud" },
    intro: {
      en: "The south-west — Toliara and the coast toward Anakao. Proposed arena concepts only; no fighters documented in the current register.",
      fr: "Le sud-ouest — Toliara et la côte vers Anakao. Uniquement des concepts d'arènes proposés ; aucun combattant documenté dans le registre actuel.",
    },
    knownLocalities: ["Toliara", "Anakao", "Betioky"],
    proposedArenas: ["toliara-coast"],
    fighterSlugs: [],
    researchGaps: [
      {
        en: "No south-west fighters or traditions documented yet.",
        fr: "Aucun combattant ni tradition du sud-ouest documenté pour l'instant.",
      },
    ],
    sourceIds: ["S12"],
  },
  {
    id: "extreme-south",
    slug: "extreme-south",
    name: { en: "Extreme South", fr: "Extrême sud" },
    narrativeGroup: { en: "Warriors of the South", fr: "Guerriers du sud" },
    intro: {
      en: "The deep south — Androy, Ambovombe and Cap Sainte-Marie. The spiny forest of the Androy is proposed as an arena concept. Documentation is otherwise absent from the current register.",
      fr: "Le grand sud — Androy, Ambovombe et le cap Sainte-Marie. La forêt épineuse de l'Androy est proposée comme concept d'arène. La documentation est par ailleurs absente du registre actuel.",
    },
    knownLocalities: ["Ambovombe", "Cap Sainte-Marie"],
    proposedArenas: ["androy-spiny-forest"],
    fighterSlugs: [],
    researchGaps: [
      {
        en: "Combat traditions of the Androy and Mahafaly areas need dedicated, respectful research.",
        fr: "Les traditions de combat des régions Androy et Mahafaly nécessitent une recherche dédiée et respectueuse.",
      },
    ],
    sourceIds: ["S12"],
  },
  {
    id: "south-east",
    slug: "south-east",
    name: { en: "South-East", fr: "Sud-est" },
    narrativeGroup: { en: "Warriors of the South", fr: "Guerriers du sud" },
    intro: {
      en: "The south-east — Anosy around Taolagnaro, between mountains and ocean. Proposed arena concept only; no fighters documented in the current register.",
      fr: "Le sud-est — l'Anosy autour de Taolagnaro, entre montagnes et océan. Concept d'arène proposé uniquement ; aucun combattant documenté dans le registre actuel.",
    },
    knownLocalities: ["Taolagnaro", "Anosy"],
    proposedArenas: ["taolagnaro-anosy"],
    fighterSlugs: [],
    researchGaps: [
      {
        en: "No south-east fighters or traditions documented yet.",
        fr: "Aucun combattant ni tradition du sud-est documenté pour l'instant.",
      },
    ],
    sourceIds: ["S12"],
  },
];

export function getRegion(slug: string): RegionRecord | undefined {
  return regions.find((r) => r.slug === slug);
}
