import type { Localized } from "@/lib/i18n";
import { repoUrl } from "@/lib/site";
import type { Body } from "@/lib/body";
import type { Status } from "./game";

export const archetypes = ["balanced", "technical", "power", "speed", "endurance"] as const;
export type Archetype = (typeof archetypes)[number];
export const characterStatuses = ["concept", "playable"] as const;

/** Read from the Unity presets and checked against them by a test. */
export const statNames = ["power", "speed", "defense", "stamina", "technique", "charisma"] as const;
export type StatName = (typeof statNames)[number];

/** One footprint in the ring: x, y in a 200-unit square, then heading in degrees. */
export type Step = [x: number, y: number, heading: number];

/**
 * Original fictional characters. None is based on a real person, and no field
 * here may link to one: see projectLegacy and mayBecomePlayable in lib/publication.ts.
 */
export type GameCharacter = {
  slug: string;
  kind: "fictional";
  status: (typeof characterStatuses)[number];
  build: Status;
  source: string;
  archetype: Archetype;
  /** Centimetres and kilograms. A design proposal: the game code has no body sizes. */
  body: Body;
  cloth: "gold" | "forest" | "earth" | "sea";
  /** null where the preset leaves the value out. */
  stats: Record<StatName, number | null>;
  health: number;
  /** Light, heavy and special attack. */
  damage: [number, number, number];
  arena: string;
  region: Localized;
  name: Localized;
  line: Localized;
  story: Localized;
  plan: Localized;
  weakness: Localized;
  steps: Step[];
};

const preset = (file: string) =>
  `${repoUrl}/blob/main/Unity/Assets/Resources/Fighters/${file}.asset.txt`;

export const characters: GameCharacter[] = [
  {
    slug: "diego-warrior",
    kind: "fictional",
    status: "concept",
    build: "prototyping",
    source: preset("DiegoWarrior"),
    archetype: "balanced",
    body: { height: 174, weight: 69, reach: 178 },
    cloth: "gold",
    stats: { power: 60, speed: 75, defense: 55, stamina: 70, technique: 65, charisma: 80 },
    health: 100,
    damage: [12, 28, 45],
    arena: "diana",
    region: { en: "Antsiranana, far north", fr: "Antsiranana, extrême nord" },
    name: { en: "Diego Warrior", fr: "Guerrier de Diego" },
    line: {
      en: "Quick jabs and constant pressure. The easiest fighter to start with.",
      fr: "Des directs rapides et une pression constante. Le plus simple pour débuter.",
    },
    story: {
      en: "Grew up beside the harbour of Antsiranana and learned to fight the way the tide moves: forward, back, forward again. Wants to meet every style on the island in one ring.",
      fr: "A grandi près du port d’Antsiranana et se bat comme la marée : avancer, reculer, avancer encore. Son rêve est de rencontrer tous les styles de l’île dans un même cercle.",
    },
    plan: {
      en: "Stay close, keep light attacks coming and earn the special early.",
      fr: "Rester proche, multiplier les attaques légères et gagner vite l’attaque spéciale.",
    },
    weakness: {
      en: "Good at everything, best at nothing. Specialists win the long exchanges.",
      fr: "Bon partout, meilleur nulle part. Les spécialistes gagnent les longs échanges.",
    },
    steps: [
      [100, 156, 0],
      [80, 132, -10],
      [116, 112, 12],
      [86, 90, -8],
      [114, 68, 10],
      [92, 44, 0],
    ],
  },
  {
    slug: "antananarivo-technician",
    kind: "fictional",
    status: "concept",
    build: "prototyping",
    source: preset("AntananarivoTechnician"),
    archetype: "technical",
    body: { height: 170, weight: 66, reach: 172, southpaw: true },
    cloth: "forest",
    stats: { power: 55, speed: 70, defense: 60, stamina: 60, technique: 95, charisma: 60 },
    health: 100,
    damage: [11, 24, 42],
    arena: "highlands",
    region: { en: "Antananarivo, central highlands", fr: "Antananarivo, hautes terres centrales" },
    name: { en: "Antananarivo Technician", fr: "Technicien d’Antananarivo" },
    line: {
      en: "Studies you for a round, then takes the next two.",
      fr: "Vous étudie pendant un round, puis gagne les deux suivants.",
    },
    story: {
      en: "Trained in the capital with a traditional teacher in the morning and in a modern gym at night. Convinced that a tradition stays alive when someone keeps learning it.",
      fr: "S’est formé dans la capitale, avec un maître traditionnel le matin et dans une salle moderne le soir. Sa conviction : une tradition vit tant que quelqu’un continue de l’apprendre.",
    },
    plan: {
      en: "Wait for the mistake, block late and answer with a full combination.",
      fr: "Attendre l’erreur, parer au dernier moment et répondre par un enchaînement complet.",
    },
    weakness: {
      en: "Single hits are light. Without timing there is no damage.",
      fr: "Chaque coup isolé est léger. Sans timing, pas de dégâts.",
    },
    steps: [
      [56, 142, 45],
      [100, 104, 45],
      [144, 142, -45],
      [144, 64, 0],
      [80, 82, -45],
      [56, 64, 0],
    ],
  },
  {
    slug: "mahajanga-veteran",
    kind: "fictional",
    status: "concept",
    build: "prototyping",
    source: preset("MahajangaVeteran"),
    archetype: "power",
    body: { height: 183, weight: 94, reach: 186 },
    cloth: "earth",
    stats: { power: 95, speed: 40, defense: 75, stamina: 85, technique: null, charisma: 55 },
    health: 120,
    damage: [15, 35, 60],
    arena: "boeny-sofia",
    region: { en: "Mahajanga, northwest", fr: "Mahajanga, nord-ouest" },
    name: { en: "Mahajanga Veteran", fr: "Vétéran de Mahajanga" },
    line: {
      en: "Slow to arrive. Nobody asks for a second hit.",
      fr: "Lent à arriver. Personne ne réclame un deuxième coup.",
    },
    story: {
      en: "Decades in the ring and nothing left to prove. Fights now so that younger fighters learn respect first and power second.",
      fr: "Des décennies dans le cercle et plus rien à prouver. Combat désormais pour que les plus jeunes apprennent le respect avant la force.",
    },
    plan: {
      en: "Hold the centre, absorb the light attacks and land one heavy strike.",
      fr: "Tenir le centre, encaisser les attaques légères et placer une seule frappe lourde.",
    },
    weakness: {
      en: "The slowest fighter in the group. Distance is a real opponent.",
      fr: "Le plus lent du groupe. La distance est un véritable adversaire.",
    },
    steps: [
      [82, 144, -4],
      [118, 106, 4],
      [90, 64, 0],
    ],
  },
  {
    slug: "nosy-be-champion",
    kind: "fictional",
    status: "concept",
    build: "prototyping",
    source: preset("NosyBeChampion"),
    archetype: "speed",
    body: { height: 168, weight: 59, reach: 175 },
    cloth: "sea",
    stats: { power: 50, speed: 90, defense: 45, stamina: 65, technique: 75, charisma: 70 },
    health: 95,
    damage: [10, 22, 40],
    arena: "diana",
    region: { en: "Nosy Be, northwest coast", fr: "Nosy Be, côte nord-ouest" },
    name: { en: "Nosy Be Champion", fr: "Champion de Nosy Be" },
    line: {
      en: "Already gone by the time you swing.",
      fr: "Déjà ailleurs quand votre coup part.",
    },
    story: {
      en: "Balances on fishing boats by day and around the ring by evening. Every purse goes home to the family business.",
      fr: "En équilibre sur les bateaux de pêche le jour, autour du cercle le soir. Chaque prime revient à l’entreprise familiale.",
    },
    plan: {
      en: "Circle, sting, leave. Make the opponent spend stamina on empty air.",
      fr: "Tourner, piquer, repartir. Faire dépenser à l’autre son endurance dans le vide.",
    },
    weakness: {
      en: "Low power and a fragile guard. One heavy hit changes the round.",
      fr: "Peu de puissance et une garde fragile. Une frappe lourde change le round.",
    },
    steps: [
      [104, 158, -80],
      [68, 146, -50],
      [46, 116, -15],
      [48, 80, 20],
      [74, 52, 55],
      [108, 44, 90],
      [140, 60, 130],
      [156, 92, 170],
      [146, 126, 215],
      [112, 108, 290],
    ],
  },
];

export const findCharacter = (slug: string) => characters.find((c) => c.slug === slug);
