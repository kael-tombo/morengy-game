/** Whole months between two ISO dates, whichever comes first. */
export function monthsBetween(a: string, b: string): number {
  const [from, to] = [a, b].sort();
  const [y1, m1, d1] = from.split("-").map(Number);
  const [y2, m2, d2] = to.split("-").map(Number);
  return (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
}
