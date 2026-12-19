import type { Localized } from "@/lib/i18n";

/**
 * Three short rhythms composed for this site and played by the browser. They are not
 * recordings and not traditional songs, and what sets them apart is our own choice,
 * not a regional style. The notes about real music carry their own sources.
 */
export const layers = ["drum", "hands", "shaker", "strings", "reed"] as const;
export type Layer = (typeof layers)[number];

/** Twelve quick beats make one turn of the ring: two bars of 6/8. Four turns make the tune. */
export const STEPS = 12;
export const TURNS = 4;

export type Sketch = {
  id: string;
  region: string;
  title: Localized;
  /** Main beats a minute. Each holds three quick beats. */
  tempo: number;
  /** MIDI note of the home key. */
  root: number;
  /** Semitones above the root, one chord for each turn. */
  chords: [number, number, number, number];
  /** x full, o light, . silent */
  patterns: Record<"drum" | "slap" | "hands" | "shaker", string>;
  /** Chord tones 0 to 3, one for each quick beat. */
  strings: string;
  /** Semitones above the root; - holds the note. Forty-eight quick beats. */
  reed: string;
  note: Localized;
  source: { by: string; url: string };
};

const jaojoby = { by: "Wikipedia, Eusèbe Jaojoby", url: "https://en.wikipedia.org/wiki/Eus%C3%A8be_Jaojoby" };

export const sketches: Sketch[] = [
  {
    id: "diana",
    region: "Diana",
    title: { en: "Emerald Sea", fr: "Mer d’Émeraude" },
    tempo: 138,
    root: 67,
    chords: [0, 5, 7, 5],
    patterns: { drum: "x..x..x..x.o", slap: "..x..o..x..o", hands: "...x.....x..", shaker: "xooxooxooxoo" },
    strings: "021320132021",
    reed:
      "7 - 4 7 - 9 7 - 4 2 - 0 " +
      "9 - 5 9 - 12 9 - 5 4 - 5 " +
      "11 - 7 11 - 14 12 - 11 9 - 7 " +
      "9 - 7 5 - 4 2 - 4 0 - -",
    note: {
      en: "Jaojoby, a leading voice of salegy, began singing in Antsiranana in 1970 and joined the house band Los Matadores there two years later.",
      fr: "Jaojoby, grande voix du salegy, a commencé à chanter à Antsiranana en 1970 et y a rejoint l’orchestre Los Matadores deux ans plus tard.",
    },
    source: jaojoby,
  },
  {
    id: "sava",
    region: "SAVA",
    title: { en: "Vanilla Road", fr: "Route de la vanille" },
    tempo: 112,
    root: 62,
    chords: [0, 5, 7, 5],
    patterns: { drum: "x.....x..x..", slap: "...o.....o.x", hands: "..x..x..x..x", shaker: "x.ox.ox.ox.o" },
    strings: "0.12.31.23.1",
    reed:
      "4 - - 7 - - 9 - 7 4 - - " +
      "5 - - 9 - - 12 - 9 5 - - " +
      "7 - - 11 - - 9 - 7 2 - - " +
      "5 - 4 2 - 4 0 - - . . .",
    note: {
      en: "The same Jaojoby was born in the village of Anboahangibe, near Sambava. The antsa style salegy grew from is sung by a group over syncopated hand-clapping.",
      fr: "Ce même Jaojoby est né au village d’Anboahangibe, près de Sambava. L’antsa, dont le salegy est issu, se chante en groupe sur des battements de mains syncopés.",
    },
    source: jaojoby,
  },
  {
    id: "sofia",
    region: "Sofia",
    title: { en: "Sofia River", fr: "Fleuve Sofia" },
    tempo: 150,
    root: 64,
    chords: [0, 7, 5, 0],
    patterns: { drum: "x..x.xx..x..", slap: "..x..x..x..x", hands: "x..x..x..x..", shaker: "x.xx.xx.xx.x" },
    strings: "0213021302.3",
    reed:
      "12 . 12 11 . 9 7 - - - . . " +
      ". . . . . . . . . 4 5 7 " +
      "9 . 9 7 . 5 4 - - - . . " +
      ". . . . . . 4 2 4 0 - -",
    note: {
      en: "A blog on Malagasy music describes the antsa of Tsimihety women here: improvised words over soft, steady clapping. It also names local styles such as bahoejy and antosy.",
      fr: "Un blog sur la musique malgache décrit ici l’antsa des femmes tsimihety : des paroles improvisées sur des battements de mains doux et réguliers. Il cite aussi des styles locaux comme le bahoejy et l’antosy.",
    },
    source: {
      by: "La musique de Madagascar, 2014",
      url: "https://lamusiquemalgache.blogspot.com/2014/07/musique-tsimihety-traditionnelle.html",
    },
  },
];

export const salegySource = { by: "Wikipedia, Salegy", url: "https://en.wikipedia.org/wiki/Salegy" };

/** The sourced meeting point of the music and the bouts. */
export const ringsideSource = {
  by: "Nosy Komba, 2022",
  url: "https://www.nosykomba.com/cultures-traditions/morengy-bal-poussiere/",
};

/**
 * People to listen to instead of our sketches. Links lead to listings, never to copied audio.
 * Nobody is called a fighter here, or added to the register, without a published source.
 */
export const musicians = [
  {
    name: "Fandrama",
    text: {
      en: "Led by Beriziky Bemamy, whom L’Express de Madagascar calls the famous prince of salegy goma. The group was billed to close the Donia festival in Nosy Be in 2017.",
      fr: "Groupe mené par Beriziky Bemamy, que L’Express de Madagascar appelle le célèbre prince du salegy goma. Il était annoncé en clôture du festival Donia, à Nosy Be, en 2017.",
    },
    source: {
      by: "L’Express de Madagascar, 2017",
      url: "https://lexpress.mg/20/03/2017/nosy-be-le-festival-donia-maintenu-aux-dates-prevues",
    },
  },
  {
    name: "Wawa",
    text: {
      en: "Salegy singer from Nosy Be, once a drummer, solo since the end of 2003.",
      fr: "Voix du salegy de Nosy Be, passée par la batterie, en solo depuis fin 2003.",
    },
    source: { by: "Alefamusic", url: "http://alefamusic.net/artistes/wawa-7" },
  },
  {
    name: "Jaojoby",
    text: {
      en: "Singer and composer from near Sambava, often counted among the originators of modern salegy.",
      fr: "Chanteur et compositeur né près de Sambava, souvent cité parmi les fondateurs du salegy moderne.",
    },
    source: jaojoby,
  },
] satisfies { name: string; text: Localized; source: { by: string; url: string } }[];
