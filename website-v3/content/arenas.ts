import type { AssetId } from "@/lib/assets";
import type { Localized } from "@/lib/i18n";

/**
 * Arena concepts, north to south. Latitudes are those of the reference place and
 * only position the list; they do not mark a fighting venue.
 */
export type Arena = {
  slug: string;
  name: Localized;
  side: Localized;
  place: string;
  latitude: number;
  mood: Localized;
  design: Localized;
  sound: Localized;
  art?: AssetId;
};

export const arenas: Arena[] = [
  {
    slug: "diana",
    name: { en: "Diana", fr: "Diana" },
    side: { en: "far north", fr: "extrême nord" },
    place: "Antsiranana",
    latitude: 12.3,
    mood: {
      en: "A harbour ring at dusk, with the bay behind the crowd.",
      fr: "Un cercle près du port au crépuscule, la baie derrière la foule.",
    },
    design: {
      en: "An open ring with a close crowd. The plan is a fast, loud arena.",
      fr: "Un cercle ouvert, une foule proche. L’idée : une arène rapide et bruyante.",
    },
    sound: {
      en: "Harbour wind, drums, a crowd that answers each exchange.",
      fr: "Le vent du port, les percussions, une foule qui répond à chaque échange.",
    },
  },
  {
    slug: "sava",
    name: { en: "Sava", fr: "Sava" },
    side: { en: "northeast", fr: "nord-est" },
    place: "Sambava",
    latitude: 14.3,
    mood: {
      en: "Wet green hills and a clearing after rain.",
      fr: "Des collines vertes et humides, une clairière après la pluie.",
    },
    design: {
      en: "Soft ground could slow sprints. This needs a prototype before it is promised.",
      fr: "Un sol mou pourrait ralentir les sprints. À prototyper avant de le promettre.",
    },
    sound: {
      en: "Dripping leaves, distant surf, hand percussion.",
      fr: "Des feuilles qui gouttent, un ressac lointain, des percussions à main.",
    },
  },
  {
    slug: "boeny-sofia",
    name: { en: "Boeny and Sofia", fr: "Boeny et Sofia" },
    side: { en: "northwest", fr: "nord-ouest" },
    place: "Mahajanga",
    latitude: 15.7,
    mood: {
      en: "A warm seafront evening, sand underfoot.",
      fr: "Une soirée chaude en bord de mer, du sable sous les pieds.",
    },
    design: {
      en: "A wide ring that rewards patient footwork.",
      fr: "Un cercle large qui récompense un jeu de jambes patient.",
    },
    sound: {
      en: "Evening promenade, waves, a slow drum that speeds up.",
      fr: "La promenade du soir, les vagues, un tambour lent qui accélère.",
    },
  },
  {
    slug: "atsinanana",
    name: { en: "Atsinanana", fr: "Atsinanana" },
    side: { en: "east coast", fr: "côte est" },
    place: "Toamasina",
    latitude: 18.15,
    mood: {
      en: "Heavy sky, port cranes far away, palms bending.",
      fr: "Un ciel lourd, des grues au loin, des palmiers qui plient.",
    },
    design: {
      en: "Weather that changes between rounds, if phones can handle it.",
      fr: "Une météo qui change entre les rounds, si les téléphones le permettent.",
    },
    sound: {
      en: "Rain on canvas, ship horns, voices.",
      fr: "La pluie sur la toile, les sirènes des navires, des voix.",
    },
  },
  {
    slug: "highlands",
    name: { en: "Central highlands", fr: "Hautes terres" },
    side: { en: "centre", fr: "centre" },
    place: "Antananarivo",
    latitude: 18.9,
    mood: {
      en: "Stone steps and terraced fields in late gold light.",
      fr: "Des gradins de pierre et des rizières en terrasses dans une lumière dorée.",
    },
    design: {
      en: "Raised seating on one side gives the ring a clear front and back.",
      fr: "Des gradins d’un seul côté donnent au cercle un avant et un arrière.",
    },
    sound: {
      en: "Cool wind, a large crowd, strings before the bout.",
      fr: "Un vent frais, une grande foule, des cordes avant le combat.",
    },
    art: "highlands-arena",
  },
  {
    slug: "menabe",
    name: { en: "Menabe", fr: "Menabe" },
    side: { en: "west", fr: "ouest" },
    place: "Morondava",
    latitude: 20.3,
    mood: {
      en: "Long shadows of baobabs across dry ground.",
      fr: "Les longues ombres des baobabs sur un sol sec.",
    },
    design: {
      en: "Low sun as visual pressure: where you stand matters because of the glare.",
      fr: "Un soleil bas comme pression visuelle : l’éblouissement donne du poids au placement.",
    },
    sound: {
      en: "Dry grass, crickets, a single drum.",
      fr: "L’herbe sèche, les grillons, un seul tambour.",
    },
  },
  {
    slug: "manakara",
    name: { en: "Manakara", fr: "Manakara" },
    side: { en: "southeast coast", fr: "côte sud-est" },
    place: "Manakara",
    latitude: 22.15,
    mood: {
      en: "A strip of land between canal and ocean.",
      fr: "Une bande de terre entre canal et océan.",
    },
    design: {
      en: "A narrow ring where giving ground is costly.",
      fr: "Un cercle étroit où céder du terrain coûte cher.",
    },
    sound: {
      en: "Surf on one side, still water on the other.",
      fr: "Le ressac d’un côté, l’eau calme de l’autre.",
    },
  },
  {
    slug: "anakao",
    name: { en: "Anakao", fr: "Anakao" },
    side: { en: "southwest", fr: "sud-ouest" },
    place: "Anakao",
    latitude: 23.65,
    mood: {
      en: "White sand, boats pulled ashore, hard noon light.",
      fr: "Du sable blanc, des pirogues tirées à terre, une lumière de midi.",
    },
    design: {
      en: "Bright and exposed, the opposite of the dusk arenas.",
      fr: "Lumineuse et exposée, à l’opposé des arènes du soir.",
    },
    sound: {
      en: "Sails, gulls, people calling from the boats.",
      fr: "Les voiles, les mouettes, les appels depuis les pirogues.",
    },
  },
  {
    slug: "anosy",
    name: { en: "Anosy", fr: "Anosy" },
    side: { en: "deep southeast", fr: "grand sud-est" },
    place: "Taolagnaro",
    latitude: 25.0,
    mood: {
      en: "Mountains falling straight into the sea.",
      fr: "Des montagnes qui tombent droit dans la mer.",
    },
    design: {
      en: "Strong wind you can see in the banners before you feel it in the fight.",
      fr: "Un vent fort, visible dans les bannières avant de peser sur le combat.",
    },
    sound: { en: "Wind above everything.", fr: "Le vent, par-dessus tout." },
  },
  {
    slug: "androy",
    name: { en: "Androy", fr: "Androy" },
    side: { en: "far south", fr: "extrême sud" },
    place: "Cap Sainte-Marie",
    latitude: 25.6,
    mood: {
      en: "Red earth, spiny forest, a chalk ring in the dust.",
      fr: "Terre rouge, forêt épineuse, un cercle de craie dans la poussière.",
    },
    design: {
      en: "Dust rises with each step and shows where the fight has been.",
      fr: "La poussière se lève à chaque pas et garde la trace du combat.",
    },
    sound: {
      en: "Open space, few voices, footsteps you can hear.",
      fr: "Un grand espace, peu de voix, des pas que l’on entend.",
    },
    art: "southern-arena",
  },
];

export const findArena = (slug: string) => arenas.find((arena) => arena.slug === slug);
