import type { Skills, Spec } from "./spar";

/**
 * A visitor's own fighter as a short code in a link. Numbers only: the site never shows
 * text someone else typed, so a shared link cannot put words in our mouth.
 */
export const cloths = ["gold", "forest", "earth", "sea"] as const;
export const skillNames = ["power", "speed", "defense", "stamina", "technique", "charisma"] as const;
export const limits = { height: [150, 200], reach: [148, 212], skill: [20, 95] } as const;
/** About what the four designed fighters add up to. */
export const BUDGET = 400;

export type Own = {
  height: number;
  weight: number;
  reach: number;
  southpaw: boolean;
  cloth: (typeof cloths)[number];
  skills: Record<keyof Skills, number>;
};

export const starter: Own = {
  height: 172,
  weight: 68,
  reach: 176,
  southpaw: false,
  cloth: "sea",
  skills: { power: 65, speed: 65, defense: 65, stamina: 65, technique: 65, charisma: 65 },
};

/** Weights that belong to an adult of this height, so the drawing stays a person. */
export const weightRange = (height: number) =>
  [18, 34].map((index) => Math.round(index * (height / 100) ** 2)) as [number, number];
export const clamp = (value: number, [low, high]: readonly [number, number]) => Math.min(high, Math.max(low, value));
export const spent = (skills: Own["skills"]) => skillNames.reduce((sum, name) => sum + skills[name], 0);

export const encodeFighter = (own: Own) =>
  [
    1,
    own.height,
    own.weight,
    own.reach,
    own.southpaw ? 1 : 0,
    cloths.indexOf(own.cloth),
    ...skillNames.map((name) => own.skills[name]),
  ].join(".");

/** Null for anything that this site could not have made. */
export function decodeFighter(code: string): Own | null {
  if (!/^1(\.\d{1,3}){11}$/.test(code)) return null;
  const numbers = code.split(".").map(Number);
  const [height, weight, reach, stance, colour] = numbers.slice(1, 6) as [number, number, number, number, number];
  const skills = numbers.slice(6);
  const cloth = cloths[colour];
  const within = (value: number, [low, high]: readonly [number, number]) => value >= low && value <= high;
  if (
    !cloth ||
    stance > 1 ||
    !within(height, limits.height) ||
    !within(weight, weightRange(height)) ||
    !within(reach, limits.reach) ||
    !skills.every((value) => within(value, limits.skill))
  ) {
    return null;
  }
  const own: Own = {
    height,
    weight,
    reach,
    southpaw: stance === 1,
    cloth,
    skills: Object.fromEntries(skillNames.map((name, i) => [name, skills[i]])) as Own["skills"],
  };
  return spent(own.skills) <= BUDGET ? own : null;
}

/** Health and damage are the defaults in the game code. */
export const specOf = ({ height, weight, reach, southpaw, cloth, skills }: Own): Spec => ({
  body: { height, weight, reach, southpaw },
  cloth,
  stats: skills,
  health: 100,
  damage: [10, 25, 40],
});
