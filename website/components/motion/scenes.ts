import type { Actor } from "./poses";

export interface Scene {
  a: Actor;
  b: Actor;
  impact?: number;
  speed?: number;
}

/** One scene per step of the combat loop (data/game.ts), in the same order. */
export const SCENES: Scene[] = [
  { a: { pose: "observe", x: 235, breath: 1 }, b: { pose: "observe", x: 565, breath: 1 } },
  { a: { pose: "step", x: 300, breath: 0.95 }, b: { pose: "guard", x: 535, breath: 1 } },
  { a: { pose: "punch", x: 352, breath: 0.72 }, b: { pose: "block", x: 516, breath: 0.88 }, impact: 478, speed: 200 },
  { a: { pose: "block", x: 330, breath: 0.6 }, b: { pose: "punch", x: 494, breath: 0.6 }, impact: 368, speed: 200 },
  { a: { pose: "punch", x: 378, breath: 0.42 }, b: { pose: "hit", x: 506, breath: 0.45 }, impact: 506, speed: 200 },
  { a: { pose: "breathe", x: 260, breath: 0.7 }, b: { pose: "breathe", x: 555, breath: 0.55 }, speed: 700 },
];
