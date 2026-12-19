export type Verdict = "countered" | "early" | "late";

/** Time between the fist drawing back and the strike landing. */
export const WINDUP_MS = 620;

/**
 * Judge a counter by how long after the wind-up it came. Nobody reacts in
 * under a tenth of a second, so anything faster was a guess.
 */
export function judgeCounter(elapsed: number, windup = WINDUP_MS): Verdict {
  if (elapsed < 100) return "early";
  return elapsed <= windup ? "countered" : "late";
}
