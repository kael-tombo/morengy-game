import { sketches, STEPS, type Sketch } from "@/content/music";

export const hands = ["drum", "slap", "hands", "shaker"] as const;
export type Hand = (typeof hands)[number];
export const tempos = [90, 170] as const;
/** silent, light, full */
const marks = [".", "o", "x"];

export type OwnRhythm = { base: number; tempo: number; patterns: Record<Hand, number[]> };

const perHand = <T,>(make: (hand: Hand, index: number) => T) =>
  Object.fromEntries(hands.map((hand, i) => [hand, make(hand, i)])) as Record<Hand, T>;

export const fromSketch = (base: number): OwnRhythm => {
  const { tempo, patterns } = sketches[base]!;
  return { base, tempo, patterns: perHand((hand) => Array.from(patterns[hand], (mark) => marks.indexOf(mark))) };
};

export const encodeRhythm = ({ base, tempo, patterns }: OwnRhythm) =>
  `1.${base}.${tempo}.${hands.map((hand) => patterns[hand].join("")).join("")}`;

/** Null for anything that this site could not have made. */
export function decodeRhythm(code: string): OwnRhythm | null {
  const found = /^1\.(\d)\.(\d{2,3})\.([012]{48})$/.exec(code);
  if (!found) return null;
  const [base, tempo] = [Number(found[1]), Number(found[2])];
  if (!sketches[base] || tempo < tempos[0] || tempo > tempos[1]) return null;
  const beats = Array.from(found[3]!, Number);
  return { base, tempo, patterns: perHand((_, i) => beats.slice(i * STEPS, (i + 1) * STEPS)) };
}

/** The visitor's percussion under the strings and the tune of one of our sketches. */
export const toSketch = ({ base, tempo, patterns }: OwnRhythm): Sketch => ({
  ...sketches[base]!,
  id: "own",
  tempo,
  patterns: perHand((hand) => patterns[hand].map((beat) => marks[beat]).join("")),
});
