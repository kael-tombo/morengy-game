import type { Article } from "@/types";

/** Development journal — every entry documents something in the repository. */
export const articles: Article[] = [
  {
    id: "2026-12-19-reading-the-sources",
    slug: "reading-the-sources",
    category: "FIGHTER_RESEARCH",
    publishDate: "2026-12-19",
    title: { en: "Reading our own sources", fr: "Relire nos propres sources" },
    summary: {
      en: "We opened the links behind the fighter register. Five could be read, and they corrected us.",
      fr: "Nous avons ouvert les liens du registre des combattants. Cinq étaient lisibles, et ils nous ont corrigés.",
    },
    paragraphs: [
      {
        en: "The register lists fifteen sources. Until now we had copied their claims without checking them again. Five pages could be opened and read. The other ten blocked automated access or did not answer, and stay marked as not re-verified.",
        fr: "Le registre compte quinze sources. Jusqu'ici, nous avions repris leurs affirmations sans les revérifier. Cinq pages ont pu être ouvertes et lues. Les dix autres bloquaient l'accès automatisé ou ne répondaient pas, et restent marquées comme non revérifiées.",
      },
      {
        en: "The reading changed several records. Tetateta Mada is a group from Sambava, not an event held there: its fighters Lalin and Mare Bala were selected for Morengy International, organised from Nosy Be in September 2025. Mahery is from Antananarivo and Ralava from Ambatondrazaka, and their bout has an exact date, 6 April 2025.",
        fr: "Cette lecture a modifié plusieurs fiches. Tetateta Mada est un groupe de Sambava, et non un événement qui s'y serait tenu : ses combattants Lalin et Mare Bala ont été choisis pour le Morengy International, organisé à Nosy Be en septembre 2025. Mahery vient d'Antananarivo et Ralava d'Ambatondrazaka, et leur combat a une date précise, le 6 avril 2025.",
      },
      {
        en: "It also showed that published accounts contradict each other on basic points, including whether kicks are allowed. The heritage page now presents those disagreements openly.",
        fr: "Elle a aussi montré que les récits publiés se contredisent sur des points essentiels, notamment l'usage des pieds. La page patrimoine présente désormais ces désaccords ouvertement.",
      },
    ],
    relatedSlugs: ["starting-the-site-again"],
  },
  {
    id: "2026-12-18-starting-the-site-again",
    slug: "starting-the-site-again",
    category: "DEVELOPMENT",
    publishDate: "2026-12-18",
    title: { en: "Starting the website again", fr: "Reprendre le site à zéro" },
    summary: {
      en: "The first website contained invented fighters and invented history. We removed them.",
      fr: "Le premier site contenait des combattants et une histoire inventés. Nous les avons retirés.",
    },
    paragraphs: [
      {
        en: "An audit of the first website found six fighters with no source at all, a timeline of undocumented events, photographs that were missing, and forms that pretended to send messages.",
        fr: "Un audit du premier site a révélé six combattants sans aucune source, une chronologie d'événements non documentés, des photographies absentes et des formulaires qui faisaient semblant d'envoyer des messages.",
      },
      {
        en: "For a project about memory, that is the one mistake that cannot stand. The new site shows only what has a source, says what is missing, and labels what is fictional.",
        fr: "Pour un projet consacré à la mémoire, c'est la seule erreur impossible à laisser passer. Le nouveau site ne montre que ce qui a une source, dit ce qui manque et signale ce qui est fictif.",
      },
    ],
    relatedSlugs: ["reading-the-sources", "a-national-vision"],
  },
  {
    id: "2026-12-17-a-national-vision",
    slug: "a-national-vision",
    category: "GAME_DESIGN",
    publishDate: "2026-12-17",
    title: { en: "From the north to the whole island", fr: "Du nord à l'île entière" },
    summary: {
      en: "The project now covers every region and every generation, and it stays one game.",
      fr: "Le projet couvre désormais chaque région et chaque génération, et reste un seul jeu.",
    },
    paragraphs: [
      {
        en: "MORAINGY began in 2025 as a game mainly about the fighters of northern Madagascar. On 17 December 2026 the founder widened it to the whole country, and to the Malagasy families who live outside it.",
        fr: "MORAINGY est né en 2025 comme un jeu consacré surtout aux combattants du nord de Madagascar. Le 17 décembre 2026, son fondateur l'a élargi au pays tout entier, et aux familles malgaches qui vivent ailleurs.",
      },
      {
        en: "Two decisions hold it together. The project is a game, not a platform or a federation. And basic biographies and memorials will always be free.",
        fr: "Deux décisions tiennent l'ensemble. Le projet est un jeu, pas une plateforme ni une fédération. Et les biographies essentielles et les mémoriaux resteront toujours gratuits.",
      },
    ],
    relatedSlugs: ["starting-the-site-again", "first-combat-code"],
  },
  {
    id: "2025-11-14-first-combat-code",
    slug: "first-combat-code",
    category: "TECHNICAL",
    publishDate: "2025-11-14",
    title: { en: "The first combat code", fr: "Le premier code de combat" },
    summary: {
      en: "Twenty Unity scripts covering fighting, opponents, rounds and career. Not yet a game.",
      fr: "Vingt scripts Unity pour le combat, les adversaires, les rounds et la carrière. Pas encore un jeu.",
    },
    paragraphs: [
      {
        en: "In November 2025 the repository received its first twenty C# scripts: movement, strikes, combos, grappling, computer opponents, match flow, sound and interface.",
        fr: "En novembre 2025, le dépôt a reçu ses vingt premiers scripts C# : déplacements, frappes, enchaînements, lutte, adversaires, déroulement des matchs, son et interface.",
      },
      {
        en: "They have not been tested in a built game. There are no character models, animations or arenas yet. The next technical step is to audit this code and make two fighters move in one arena.",
        fr: "Ils n'ont pas été testés dans un jeu compilé. Il n'y a encore ni modèles de personnages, ni animations, ni arènes. La prochaine étape technique est d'auditer ce code et de faire bouger deux combattants dans une arène.",
      },
    ],
    relatedSlugs: ["a-national-vision"],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
