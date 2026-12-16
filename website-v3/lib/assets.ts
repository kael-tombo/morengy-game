import type { Localized } from "./i18n";

export const assetKinds = ["concept", "screenshot", "video"] as const;
export type AssetKind = (typeof assetKinds)[number];

type Entry = {
  kind: AssetKind;
  width: number;
  height: number;
  /** "preview" assets may appear on the non-indexed candidate only. */
  publication: "preview" | "approved";
  title: Localized;
  alt: Localized;
};

/**
 * Every image the site can show. A production build is refused until
 * conceptArtRights is approved in content/approvals.json.
 */
const registry = {
  "coastal-combat": {
    kind: "concept",
    width: 826,
    height: 460,
    publication: "preview",
    title: { en: "Two fighters, coastal ring", fr: "Deux combattants, cercle côtier" },
    alt: {
      en: "Two fictional fighters, a man and a woman, face each other across a sandy ring at sunset beside the sea.",
      fr: "Deux combattants fictifs, un homme et une femme, se font face dans un cercle de sable au coucher du soleil, au bord de la mer.",
    },
  },
  "southern-arena": {
    kind: "concept",
    width: 826,
    height: 460,
    publication: "preview",
    title: { en: "Southern arena", fr: "Arène du sud" },
    alt: {
      en: "An empty ring marked in white on red earth, surrounded by baobabs and tall spiny plants.",
      fr: "Un cercle vide tracé en blanc sur la terre rouge, entouré de baobabs et de hautes plantes épineuses.",
    },
  },
  "highlands-arena": {
    kind: "concept",
    width: 826,
    height: 461,
    publication: "preview",
    title: { en: "Highlands arena", fr: "Arène des hautes terres" },
    alt: {
      en: "A ring below stone steps full of spectators, with brick houses and terraced hills behind.",
      fr: "Un cercle au pied de gradins de pierre remplis de spectateurs, avec des maisons de brique et des collines en terrasses.",
    },
  },
  "hall-of-legends": {
    kind: "concept",
    width: 826,
    height: 461,
    publication: "preview",
    title: { en: "Hall of Legends", fr: "Galerie des légendes" },
    alt: {
      en: "A dark gallery with woven objects in glass cases and abstract silhouettes of fighters on the walls.",
      fr: "Une galerie sombre avec des objets tressés sous vitrine et des silhouettes abstraites de combattants aux murs.",
    },
  },
} satisfies Record<string, Entry>;

export type AssetId = keyof typeof registry;
export type Asset = Entry & { id: AssetId; src: string };

export function getAsset(id: AssetId): Asset {
  return { ...registry[id], id, src: `/art/${id}.webp` };
}

export const allAssets = (Object.keys(registry) as AssetId[]).map(getAsset);
