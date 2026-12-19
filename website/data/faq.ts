import type { LocalizedContent } from "@/types";

export const faq: { id: string; q: LocalizedContent; a: LocalizedContent }[] = [
  {
    id: "play",
    q: { en: "Can I play it now?", fr: "Peut-on y jouer maintenant ?" },
    a: {
      en: "No. The combat code is written but there is no playable build, demo or download. If you see one offered elsewhere, it does not come from us.",
      fr: "Non. Le code de combat est écrit, mais il n'existe ni version jouable, ni démo, ni téléchargement. Si vous en voyez ailleurs, ils ne viennent pas de nous.",
    },
  },
  {
    id: "platform",
    q: { en: "Which devices will it run on?", fr: "Sur quels appareils ?" },
    a: {
      en: "Android first, playable offline and without an account. PC and other platforms are planned for much later.",
      fr: "Android d'abord, jouable hors ligne et sans compte. Le PC et les autres plateformes sont prévus bien plus tard.",
    },
  },
  {
    id: "date",
    q: { en: "When will it be released?", fr: "Quand sortira-t-il ?" },
    a: {
      en: "There is no release date. The roadmap aims for a mobile version in the second half of 2027, and that target can move.",
      fr: "Il n'y a pas de date de sortie. La feuille de route vise une version mobile au second semestre 2027, et cet objectif peut bouger.",
    },
  },
  {
    id: "real",
    q: { en: "Will the real fighters on this site be playable?", fr: "Les vrais combattants du site seront-ils jouables ?" },
    a: {
      en: "None has been announced. A real person becomes a character only with verified identity and written permission for their likeness. Being listed here is not an endorsement by them or by us.",
      fr: "Aucun n'a été annoncé. Une personne réelle ne devient un personnage qu'avec une identité vérifiée et une autorisation écrite pour son image. Figurer ici ne vaut approbation ni de sa part, ni de la nôtre.",
    },
  },
  {
    id: "remove",
    q: { en: "I am listed here and want something changed.", fr: "Je figure ici et je souhaite une modification." },
    a: {
      en: "Tell us through the contact page. You, or your family, can ask for a correction or for the record to be removed.",
      fr: "Dites-le-nous via la page contact. Vous ou votre famille pouvez demander une correction ou le retrait de la fiche.",
    },
  },
  {
    id: "free",
    q: { en: "Will the history cost money?", fr: "L'histoire sera-t-elle payante ?" },
    a: {
      en: "No. Basic biographies and memorials will be free, and never locked behind winning fights. There will be no pay-to-win and no gambling mechanics.",
      fr: "Non. Les biographies essentielles et les mémoriaux seront gratuits et jamais verrouillés derrière des victoires. Il n'y aura ni avantage payant, ni mécanique de jeu d'argent.",
    },
  },
  {
    id: "name",
    q: { en: "Moraingy or Morengy?", fr: "Moraingy ou morengy ?" },
    a: {
      en: "Both spellings are in use. We use MORAINGY in public for now; the project's files still say MORENGY, and the final choice is open.",
      fr: "Les deux orthographes existent. Nous utilisons MORAINGY publiquement pour l'instant ; les fichiers du projet disent encore MORENGY et le choix final reste ouvert.",
    },
  },
  {
    id: "mma",
    q: { en: "Why are MMA and kickboxing athletes in the register?", fr: "Pourquoi des athlètes de MMA et de kickboxing dans le registre ?" },
    a: {
      en: "They are part of Malagasy fighting today. They are kept in their own division, with their own rules, and are never presented as Moraingy practitioners.",
      fr: "Ils font partie du combat malgache d'aujourd'hui. Ils ont leur propre division et leurs propres règles, et ne sont jamais présentés comme pratiquants de moraingy.",
    },
  },
];
