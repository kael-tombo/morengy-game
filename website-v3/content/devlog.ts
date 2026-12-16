import type { Localized } from "@/lib/i18n";
import { repoUrl } from "@/lib/site";

/** Dated by the commit each entry describes. Only work that can be opened in the repository. */
export type Devlog = {
  slug: string;
  date: string;
  commit: string;
  title: Localized;
  summary: Localized;
  body: Localized[];
};

export const commitUrl = (commit: string) => `${repoUrl}/commit/${commit}`;

/** Newest first. */
export const devlog: Devlog[] = [
  {
    slug: "smaller-first-release",
    date: "2026-12-18",
    commit: "c376647",
    title: {
      en: "A smaller first release, on purpose",
      fr: "Une première version plus petite, volontairement",
    },
    summary: {
      en: "Four fighters, two arenas, offline. What the Founders Edition includes and what waits.",
      fr: "Quatre combattants, deux arènes, hors ligne. Ce que contient l’Édition Fondateurs et ce qui attendra.",
    },
    body: [
      {
        en: "We now have a written plan for a first release called the Founders Edition. It covers four original fighters, two arenas and offline play: quick fight, training and arcade.",
        fr: "Nous avons maintenant un plan écrit pour une première version, l’Édition Fondateurs. Elle prévoit quatre combattants originaux, deux arènes et du jeu hors ligne : combat rapide, entraînement et arcade.",
      },
      {
        en: "Online play, a long career and a large roster are not in that first release. Four fighters that feel good are worth more than forty that do not.",
        fr: "Le jeu en ligne, une longue carrière et un grand nombre de combattants n’en font pas partie. Quatre combattants agréables à jouer valent mieux que quarante qui ne le sont pas.",
      },
      {
        en: "We are aiming at PC, Android, iOS, PS5 and PS4. Each needs its own testing and approval, and none has been granted. Platforms may arrive at different times. There is no release date to announce.",
        fr: "Nous visons PC, Android, iOS, PS5 et PS4. Chaque plateforme exige ses tests et sa validation, et aucune n’est acquise. Elles pourront arriver à des moments différents. Nous n’avons pas de date de sortie à annoncer.",
      },
    ],
  },
  {
    slug: "the-whole-island",
    date: "2026-12-17",
    commit: "09ab326",
    title: { en: "From the north to the whole island", fr: "Du nord à l’île entière" },
    summary: {
      en: "The project began as a tribute to northern fighters. Its map is now all of Madagascar.",
      fr: "Le projet est né comme un hommage aux combattants du nord. Sa carte est désormais tout Madagascar.",
    },
    body: [
      {
        en: "MORAINGY began as a game about the fighters of northern Madagascar. The direction is now national: from the far south to the far north, across generations, and with Malagasy families living abroad in mind.",
        fr: "MORAINGY est né comme un jeu sur les combattants du nord de Madagascar. La direction est désormais nationale : de l’extrême sud à l’extrême nord, à travers les générations, en pensant aussi aux familles malgaches de l’étranger.",
      },
      {
        en: "That does not mean every region shares one tradition. Names, rules and techniques differ, and each needs its own research. Until a regional claim has been reviewed, we describe an arena as a design idea and nothing more.",
        fr: "Cela ne veut pas dire que toutes les régions partagent une seule tradition. Les noms, les règles et les techniques diffèrent, et chacun demande ses propres recherches. Tant qu’une affirmation régionale n’a pas été relue, une arène reste une idée de conception et rien de plus.",
      },
    ],
  },
  {
    slug: "first-combat-code",
    date: "2025-11-13",
    commit: "47e3642",
    title: { en: "The first combat code", fr: "Le premier code de combat" },
    summary: {
      en: "Movement, strikes, guard and stamina are written. A playable build is the next thing to prove.",
      fr: "Déplacements, frappes, garde et endurance sont écrits. Il reste à prouver une version jouable.",
    },
    body: [
      {
        en: "The first combat scripts went into the repository: movement and dodging, light, heavy and special attacks, guarding, stamina, combos and a computer opponent with several temperaments.",
        fr: "Les premiers scripts de combat sont entrés dans le dépôt : déplacements et esquives, attaques légères, lourdes et spéciales, garde, endurance, combos et un adversaire ordinateur aux tempéraments variés.",
      },
      {
        en: "Code is not yet a game. Character models, animation, sound and a verified playable build are still missing, so you will not find gameplay footage on this site until there is something real to film.",
        fr: "Du code n’est pas encore un jeu. Il manque les modèles, l’animation, le son et une version jouable vérifiée. Vous ne trouverez donc pas d’images de jeu ici tant qu’il n’y aura rien de réel à filmer.",
      },
    ],
  },
];
