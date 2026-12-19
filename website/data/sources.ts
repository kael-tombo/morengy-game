import type { SourceReference } from "@/types";

/**
 * Source register — mirrors website/docs/SOURCE_REGISTER.md (S01–S15).
 * All entries originate from the project's own research register
 * (Docs/Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md). VERIFIED_ACTIVE means
 * the page was opened and read on 2026-12-19 and supports the claims made
 * here. NOT_REVERIFIED means it could not be read (blocked or timed out).
 */
export const sources: Record<string, Omit<SourceReference, "id" | "claim">> = {
  S01: {
    title: "Linfo.re — Steven Morby battu par Zamany dans un affrontement de morengy",
    url: "https://www.linfo.re/la-reunion/societe/steven-morby-battu-par-zamany-dans-un-affrontement-de-morengy-ca-a-ete-une-tres-belle-experience",
    publisher: "Linfo.re",
    publishedDate: "2026-04-20",
    verificationStatus: "NOT_REVERIFIED",
  },
  S02: {
    title: "Geoffrey Gaspard — Le morengy bientôt sur les écrans français",
    url: "https://fr.linkedin.com/posts/geoffrey-gaspard-ba9a95109_le-morengy-bient%C3%B4t-sur-les-%C3%A9crans-fran%C3%A7ais-activity-7465628012881870848-9m0g",
    publisher: "LinkedIn",
    publishedDate: "2026-06-05",
    verificationStatus: "VERIFIED_ACTIVE",
  },
  S03: {
    title: "Newsmada — Morengy Iarivo : les 14 fanorolahy prêts à en découdre",
    url: "https://newsmada.com/2025/04/02/morengy-iarivo-les-14-fanorolahy-prets-a-en-decoudre/",
    publisher: "Newsmada",
    publishedDate: "2025-04-02",
    verificationStatus: "NOT_REVERIFIED",
  },
  S04: {
    title: "L'Express de Madagascar — Antsiranana : le morengy conquiert la…",
    url: "https://www.lexpress.mg/2025/09/antsiranana-le-morengy-conquiert-la.html",
    publisher: "L'Express de Madagascar",
    publishedDate: "2025-09",
    verificationStatus: "VERIFIED_ACTIVE",
  },
  S05: {
    title: "Iako Randrianarivelo — Moraingy, Malagasy martial art (photo essay)",
    url: "https://the-game.imago-images.com/articles/visual-stories/moraingy-malagasy-martial-art-a-photo-essay-by-iako-randrianarivelo/",
    publisher: "Imago / The Game",
    publishedDate: "2025-04",
    verificationStatus: "VERIFIED_ACTIVE",
  },
  S06: {
    title: "Midi Madagasikara — MMA ANZA Pro Night 4 : Gou enchaîne, Feno Kely apprend",
    url: "https://midi-madagasikara.mg/mma-anza-pro-night-4-gou-enchaine-feno-kely-apprend/",
    publisher: "Midi Madagasikara",
    publishedDate: "2026-12",
    verificationStatus: "NOT_REVERIFIED",
  },
  S07: {
    title: "Midi Madagasikara — MMA ANZA Pro Nights 3 : victoire par soumission de Gou face à Mukiibi",
    url: "https://midi-madagasikara.mg/mma-anza-pro-nights-3-victoire-par-soumission-de-gou-face-a-mukiibi/",
    publisher: "Midi Madagasikara",
    publishedDate: "2026-09",
    verificationStatus: "NOT_REVERIFIED",
  },
  S08: {
    title: "Moov.mg — Du kickboxing au MMA, Tolotra Randrianarijaona…",
    url: "https://new.moov.mg/actualite/sport/114016-sport-combat-du-kickboxing-au-mma-tolotra-randrianarijaona-un-passionne-de-combats-et-de-depassement",
    publisher: "Moov.mg",
    publishedDate: "2026",
    verificationStatus: "NOT_REVERIFIED",
  },
  S09: {
    title: "Newsmada — Championnats d'Afrique de kick-boxing : douze médailles d'or…",
    url: "https://newsmada.com/2026/06/29/championnats-dafrique-de-kick-boxing-douze-medailles-dor-et-une-deuxieme-place-historique-pour-madagascar/",
    publisher: "Newsmada",
    publishedDate: "2026-06-29",
    verificationStatus: "NOT_REVERIFIED",
  },
  S10: {
    title: "Midi Madagasikara — Kick-boxing Ala Vela Légende : les cadors étaient au rendez-vous",
    url: "https://midi-madagasikara.mg/kick-boxing-ala-vela-legende-les-cadors-etaient-au-rendez-vous/",
    publisher: "Midi Madagasikara",
    publishedDate: "2026-11",
    verificationStatus: "NOT_REVERIFIED",
  },
  S11: {
    title: "Midi Madagasikara — Histoire : Anaborano Ifasy, berceau du moraingy",
    url: "https://midi-madagasikara.mg/histoire-anaborano-ifasy-berceau-du-moraingy/",
    publisher: "Midi Madagasikara",
    publishedDate: "2025",
    verificationStatus: "NOT_REVERIFIED",
  },
  S12: {
    title: "Taylor & Francis — academic article on moraingy history",
    url: "https://www.tandfonline.com/doi/full/10.1080/09523367.2011.592749",
    publisher: "Taylor & Francis",
    publishedDate: "2011",
    verificationStatus: "NOT_REVERIFIED",
  },
  S13: {
    title: "Université d'Antananarivo — thèse 4009",
    url: "https://biblio.univ-antananarivo.mg/theses/these/4009/",
    publisher: "Université d'Antananarivo",
    publishedDate: null,
    verificationStatus: "NOT_REVERIFIED",
  },
  S14: {
    title: "Studio Sifaka — Moraingy, l'art martial traditionnel malgache",
    url: "https://www.studiosifaka.org/magazines/culture/item/7925-moraingy-l-art-martial-traditionnel-malgache.html",
    publisher: "Studio Sifaka",
    publishedDate: null,
    verificationStatus: "VERIFIED_ACTIVE",
  },
  S15: {
    title: "Portail esclavage Réunion — Moring : combat-dance of Reunion and its Afro-Malagasy origins",
    url: "https://www.portail-esclavage-reunion.fr/en/documentaires/memory-of-slavery/artistic-works/moring-the-artistic-combat-dance-of-reunion-and-its-afro-malagasy-origins/",
    publisher: "Portail esclavage Réunion",
    publishedDate: null,
    verificationStatus: "VERIFIED_ACTIVE",
  },
};

export function sourceRef(
  id: string,
  claim: string
): SourceReference {
  const base = sources[id];
  if (!base) {
    throw new Error(`Unknown source id: ${id}`);
  }
  return { id, claim, ...base };
}
