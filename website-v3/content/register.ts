import type { Localized } from "@/lib/i18n";

/**
 * Real fighters named in published sources. One line per person: what a source
 * reports, when, and the link. No portrait, age, ranking, quote or biography, and
 * never a game character. Full stories stay behind the gate in lib/publication.ts.
 *
 * Do not add anyone who competes, or last competed, in a youth category, or whose
 * category is unclear. See docs/CONTENT-REVIEW.md.
 */
export const sources = {
  freedom: { by: "Radio Free Dom, 2026", url: "https://freedom.fr/morengy-international-a-ambanja-thanos-le-barbare-denonce-une-tricherie-de-zamany-video/" },
  gaspard: { by: "Geoffrey Gaspard, 2026", url: "https://fr.linkedin.com/posts/geoffrey-gaspard-ba9a95109_le-morengy-bient%C3%B4t-sur-les-%C3%A9crans-fran%C3%A7ais-activity-7465628012881870848-9m0g" },
  imago: { by: "iAko Randrianarivelo, IMAGO, 2025", url: "https://the-game.imago-images.com/articles/visual-stories/moraingy-malagasy-martial-art-a-photo-essay-by-iako-randrianarivelo/" },
  expressNosyBe: { by: "L’Express de Madagascar, 2025", url: "https://www.lexpress.mg/2025/09/antsiranana-le-morengy-conquiert-la.html" },
  expressDiana: { by: "L’Express de Madagascar, 2026", url: "https://www.lexpress.mg/2026/09/patrimoine-le-morengy-gagne-du-terrain.html" },
  tavela: { by: "no comment", url: "http://www.nocomment.mg/~nocommen/index.php/tavela-victoire-par-ko" },
  history: { by: "Midi Madagasikara, allAfrica, 2023", url: "https://fr.allafrica.com/stories/202309290279.html" },
  anza4: { by: "L’Express de Madagascar, 2026", url: "https://www.lexpress.mg/2026/12/mma-pro-night-tsinjo-gou-double-la-mise.html" },
  anzaDebut: { by: "Midi Madagasikara, 2026", url: "https://midi-madagasikara.mg/mma-anza-pro-night-4-gou-enchaine-feno-kely-apprend/" },
  cage: { by: "L’Express de Madagascar, allAfrica, 2026", url: "https://fr.allafrica.com/stories/202603300622.html" },
  kenpo: { by: "L’Express de Madagascar, 2025", url: "https://www.lexpress.mg/2025/07/lova-randrianasolo-je-veux-laisser-un.html" },
  africa2026: { by: "L’Express de Madagascar, 2026", url: "https://www.lexpress.mg/2026/06/kickboxing-championnat-dafrique-les.html" },
  africa2024: { by: "L’Express de Madagascar, 2024", url: "https://www.lexpress.mg/2024/12/kickboxing-championnats-dafrique.html" },
  alaVela: { by: "Midi Madagasikara, allAfrica, 2026", url: "https://fr.allafrica.com/stories/202611180485.html" },
} as const;

export const disciplines = ["moraingy", "kickboxing", "mma"] as const;
export type Discipline = (typeof disciplines)[number];

export type Entry = {
  name: string;
  nickname?: string;
  discipline: Discipline;
  /** Month of the event described, or of the report when the event is undated. */
  date: string;
  /** bout: competed then. mention: named, no dated bout. final: reported last bout. */
  kind: "bout" | "mention" | "final";
  fact: Localized;
  source: keyof typeof sources;
  /** Only a weight printed in the cited source: the upper limit of a class, or the person's own figure. */
  weight?: { kg: number; of: "class" | "body" };
};

const iarivo = (opponent: string, club?: Localized): Localized => ({
  en: `${club ? `${club.en}. ` : ""}Faced ${opponent} at Morengy Iarivo, Antananarivo.`,
  fr: `${club ? `${club.fr}. ` : ""}Combat contre ${opponent} au Morengy Iarivo, Antananarivo.`,
});
const both = (text: string): Localized => ({ en: text, fr: text });
const won = (opponent: string, club: string): Localized => ({
  en: `${club}. Beat ${opponent} at Ala Vela Légende, Antananarivo.`,
  fr: `${club}. Victoire contre ${opponent} à l’Ala Vela Légende, Antananarivo.`,
});
const met = (opponent: string, club?: string): Localized => ({
  en: `${club ? `${club}. ` : ""}Faced ${opponent} at Ala Vela Légende, Antananarivo.`,
  fr: `${club ? `${club}. ` : ""}Combat contre ${opponent} à l’Ala Vela Légende, Antananarivo.`,
});
const boiteNoire = both("Boîte Noire, Antsiranana");
const ambatondrazaka = both("Ambatondrazaka");

const moraingy = (
  name: string, date: string, kind: Entry["kind"], source: Entry["source"], fact: Localized, nickname?: string,
): Entry => ({ name, nickname, discipline: "moraingy", date, kind, source, fact });
const legende = (name: string, fact: Localized, nickname?: string): Entry => ({
  name, nickname, discipline: "kickboxing", date: "2026-11", kind: "bout", source: "alaVela", fact,
});

export const register: Entry[] = [
  moraingy("Zamany", "2026-04", "bout", "freedom", {
    en: "Faced Steven Morby of Réunion in Ambanja. The result was disputed.",
    fr: "Combat contre le Réunionnais Steven Morby à Ambanja. Le résultat a été contesté.",
  }),
  moraingy("Kakabe Boucher", "2026-09", "bout", "expressDiana", {
    en: "Faced Zandry Bogossi in Antsiranana.", fr: "Combat contre Zandry Bogossi à Antsiranana.",
  }),
  moraingy("Zandry Bogossi", "2026-09", "bout", "expressDiana", {
    en: "Faced Kakabe Boucher in Antsiranana.", fr: "Combat contre Kakabe Boucher à Antsiranana.",
  }),
  moraingy("Rakopakopa", "2026-06", "mention", "gaspard", {
    en: "Filmed in a bout in Ambanja for a French television documentary.",
    fr: "Combat filmé à Ambanja pour un documentaire de la télévision française.",
  }),
  moraingy("Lalin", "2025-09", "bout", "expressNosyBe", {
    en: "Tetateta Mada, Sambava. Faced Le Bombardier of Mayotte at Morengy International, Nosy Be.",
    fr: "Tetateta Mada, Sambava. Combat contre le Mahorais Le Bombardier au Morengy International, Nosy Be.",
  }),
  moraingy("Mare Bala", "2025-09", "bout", "expressNosyBe", {
    en: "Tetateta Mada, Sambava. Faced Bazouka of Mayotte at Morengy International, Nosy Be.",
    fr: "Tetateta Mada, Sambava. Combat contre le Mahorais Bazouka au Morengy International, Nosy Be.",
  }),
  moraingy("Armand", "2025-04", "bout", "imago", {
    en: "Boîte Noire, Antsiranana. Beat Black Canon at Morengy Iarivo, Antananarivo.",
    fr: "Boîte Noire, Antsiranana. Victoire contre Black Canon au Morengy Iarivo, Antananarivo.",
  }, "L’Éléphant"),
  moraingy("Black Canon", "2025-04", "bout", "imago", iarivo("Armand", both("Scorpion, Nosy Be"))),
  moraingy("Omar Bongo", "2025-04", "bout", "imago", iarivo("Black Lido", boiteNoire)),
  moraingy("Black Lido", "2025-04", "bout", "imago", iarivo("Omar Bongo", both("Scorpion Noir, Nosy Be"))),
  moraingy("Mahery", "2025-04", "bout", "imago", {
    en: "Beat Ralava at Morengy Iarivo, Antananarivo.",
    fr: "Victoire contre Ralava au Morengy Iarivo, Antananarivo.",
  }),
  moraingy("Ralava", "2025-04", "bout", "imago", iarivo("Mahery", ambatondrazaka)),
  moraingy("Dera", "2025-04", "bout", "imago", iarivo("Fredo B", boiteNoire)),
  moraingy("Fredo B", "2025-04", "bout", "imago", iarivo("Dera", ambatondrazaka)),
  moraingy("Black Vy", "2025-04", "bout", "imago", {
    en: "Fought at Morengy Iarivo, Antananarivo.", fr: "Combat au Morengy Iarivo, Antananarivo.",
  }),
  moraingy("Gilo", "2018", "mention", "tavela", {
    en: "Followed in the documentary Tavela, filmed in Antsiranana.",
    fr: "Suivi dans le documentaire Tavela, tourné à Antsiranana.",
  }),
  moraingy("Serpagnol", "2023-09", "final", "history", {
    en: "From Sadjoavato, south of Antsiranana. Last bout reported in Nosy Be, against Doudou.",
    fr: "De Sadjoavato, au sud d’Antsiranana. Dernier combat annoncé à Nosy Be, contre Doudou.",
  }),
  moraingy("Doudou", "2023-09", "bout", "history", {
    en: "Faced Serpagnol in Nosy Be.", fr: "Combat contre Serpagnol à Nosy Be.",
  }),

  {
    name: "Rosalde Razafinomenjanahary", weight: { kg: 54, of: "class" }, discipline: "kickboxing", date: "2026-06", kind: "bout", source: "africa2026",
    fact: {
      en: "African championships, Yaoundé. Gold in senior K1, under 54 kg.",
      fr: "Championnats d’Afrique, Yaoundé. Or en K1 seniors, moins de 54 kg.",
    },
  },
  {
    name: "Jean Joël Raterarison", weight: { kg: 54, of: "class" }, discipline: "kickboxing", date: "2026-06", kind: "bout", source: "africa2026",
    fact: {
      en: "African championships, Yaoundé. Finalist in senior K1, under 54 kg.",
      fr: "Championnats d’Afrique, Yaoundé. Finaliste en K1 seniors, moins de 54 kg.",
    },
  },
  {
    name: "Bienvenu Setratiana", discipline: "kickboxing", date: "2026-06", kind: "bout", source: "africa2026",
    fact: {
      en: "African championships, Yaoundé. Gold in senior kick light.",
      fr: "Championnats d’Afrique, Yaoundé. Or en kick light seniors.",
    },
  },
  legende("Eric Vazah", won("Francice", "Roi Sauvage")),
  legende("Francice", met("Eric Vazah", "Super A")),
  legende("Boyka", won("Tyson", "COSFA")),
  legende("Tyson", met("Boyka", "KFAM")),
  legende("Hery", { en: "Scorpion. Fought at Ala Vela Légende, Antananarivo.", fr: "Scorpion. Combat à l’Ala Vela Légende, Antananarivo." }),
  legende("Joel", won("Ifaliana", "CISC")),
  legende("Ifaliana", met("Joel", "Sagesse")),
  legende("Faray", won("Zo Sitraka", "Scorpion")),
  legende("Zo Sitraka", met("Faray")),
  {
    name: "Birinod Lahamahavonjy", weight: { kg: 67, of: "class" }, discipline: "kickboxing", date: "2024-12", kind: "bout", source: "africa2024",
    fact: {
      en: "African championships, Johannesburg. Gold in senior low kick, under 67 kg.",
      fr: "Championnats d’Afrique, Johannesburg. Or en low kick seniors, moins de 67 kg.",
    },
  },
  {
    name: "Julio Flavio Ramilison", weight: { kg: 51, of: "class" }, discipline: "kickboxing", date: "2024-12", kind: "bout", source: "africa2024",
    fact: {
      en: "African championships, Johannesburg. Gold in senior full contact.",
      fr: "Championnats d’Afrique, Johannesburg. Or en full contact seniors.",
    },
  },

  {
    name: "Tsinjo Nomenjanahary Rakotomaria", weight: { kg: 70.3, of: "class" }, nickname: "Gou", discipline: "mma", date: "2026-12", kind: "bout", source: "anza4",
    fact: {
      en: "Beat Nekla Angtenda by submission at ANZA Pro Night 4, Nairobi.",
      fr: "Victoire par soumission contre Nekla Angtenda à l’ANZA Pro Night 4, Nairobi.",
    },
  },
  {
    name: "Feno Kely", discipline: "mma", date: "2026-12", kind: "bout", source: "anzaDebut",
    fact: { en: "Professional debut at ANZA Pro Night 4, Nairobi.", fr: "Débuts professionnels à l’ANZA Pro Night 4, Nairobi." },
  },
  {
    name: "Lovaniaina", discipline: "mma", date: "2026-03", kind: "bout", source: "cage",
    fact: {
      en: "Tsunami. Beat Anthonio Ratsimbazafy for the belt in Mahamasina, Antananarivo.",
      fr: "Tsunami. Victoire contre Anthonio Ratsimbazafy pour la ceinture à Mahamasina, Antananarivo.",
    },
  },
  {
    name: "Anthonio Ratsimbazafy", discipline: "mma", date: "2026-03", kind: "bout", source: "cage",
    fact: {
      en: "Falcon. Faced Lovaniaina for the belt in Mahamasina, Antananarivo.",
      fr: "Falcon. Combat contre Lovaniaina pour la ceinture à Mahamasina, Antananarivo.",
    },
  },
  {
    name: "Lova Randrianasolo", weight: { kg: 76, of: "body" }, discipline: "mma", date: "2025-07", kind: "mention", source: "kenpo",
    fact: {
      en: "Kenpo submission world champion in 2022. Led an MMA and jiu-jitsu course in Madagascar.",
      fr: "Titre mondial de kenpo soumission en 2022. Stage de MMA et de jiu-jitsu donné à Madagascar.",
    },
  },
];

export const activities = ["active", "unconfirmed", "retired"] as const;
export type Activity = (typeof activities)[number];

/** Active means a documented bout in the last twelve months. Silence never means retired. */
export function activityOf(entry: Pick<Entry, "kind" | "date">, today: string): Activity {
  if (entry.kind === "final") return "retired";
  const months = (date: string) => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7) || 1);
  return entry.kind === "bout" && months(today) - months(entry.date) <= 12 ? "active" : "unconfirmed";
}
