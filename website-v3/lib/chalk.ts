/** Small seeded generator so server and client render the same uneven chalk line. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

type Ring = {
  cx: number;
  cy: number;
  rx: number;
  ry?: number;
  /** Degrees, clockwise from 3 o'clock. */
  from?: number;
  to?: number;
  wobble?: number;
  seed?: number;
};

/** A hand-drawn elliptical arc, as if a ring had been marked in dust. */
export function chalkRing({ cx, cy, rx, ry = rx, from = 0, to = 360, wobble = 1.5, seed = 7 }: Ring) {
  const next = random(seed);
  const steps = Math.max(12, Math.round(Math.abs(to - from) / 10));
  // A slow lean plus two smaller waves: an arm moving, not a saw.
  const waves = [0.7, 2, 3].map((turns, i) => ({ turns, size: wobble / (i + 1), phase: next() * 2 * Math.PI }));
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const angle = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    const drift = waves.reduce((sum, wave) => sum + wave.size * Math.sin(wave.turns * angle + wave.phase), 0);
    return [cx + (rx + drift) * Math.cos(angle), cy + (ry + drift) * Math.sin(angle)] as const;
  });
  const at = (i: number) => points[Math.min(Math.max(i, 0), points.length - 1)]!;
  const n = (value: number) => value.toFixed(1);
  let d = `M${n(at(0)[0])} ${n(at(0)[1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}
