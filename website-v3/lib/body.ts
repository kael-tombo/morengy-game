/**
 * Draws a fighter from measurements. One unit is one centimetre, the ground is y = 0
 * and up is negative, so two bodies in the same drawing are always to scale.
 */
export type Body = { height: number; weight: number; reach: number; southpaw?: boolean };

export const poses = ["measure", "guard", "strike"] as const;
export type Pose = (typeof poses)[number];
/** Two more for the sparring ring. */
export type Stance = Pose | "block" | "windup";

/** Limb angles in degrees: 0 hangs down, 90 points outward, 180 points up. */
const angles: Record<Stance, number[]> = {
  // lean, lead arm (upper, fore), rear arm, lead leg (thigh, shin), rear leg
  measure: [0, 89, 91, 89, 91, 9, 5, 9, 5],
  guard: [4, 74, 221, 60, 213, 25, 4, 24, 12],
  strike: [15, 109, 106, 62, 214, 42, -6, 30, 34],
  block: [-3, 38, 203, 34, 202, 22, 6, 24, 12],
  windup: [-9, 46, 236, 74, 222, 18, 8, 32, 12],
};

/** Plain numbers, so a drawing can be moved from one fighter or pose to another. */
export const bodyState = (body: Body, pose: Stance): number[] => [
  body.height,
  body.weight,
  body.reach,
  body.southpaw ? -1 : 1,
  ...angles[pose],
];

type Point = [number, number];
type Disc = [x: number, y: number, r: number];
const n = (value: number) => value.toFixed(1);
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** The outline around two discs: a tapered limb with round ends. */
function limb([ax, ay, ar]: Disc, [bx, by, br]: Disc): string {
  const along = Math.atan2(by - ay, bx - ax);
  const distance = Math.hypot(bx - ax, by - ay);
  const tilt = Math.acos(Math.max(-1, Math.min(1, (ar - br) / Math.max(distance, 0.01))));
  const on = (x: number, y: number, r: number, angle: number) =>
    `${n(x + r * Math.cos(angle))} ${n(y + r * Math.sin(angle))}`;
  // The wider end turns through more than half a circle.
  const [first, second] = ar >= br ? [1, 0] : [0, 1];
  return (
    `M${on(ax, ay, ar, along + tilt)}A${n(ar)} ${n(ar)} 0 ${first} 1 ${on(ax, ay, ar, along - tilt)}` +
    `L${on(bx, by, br, along - tilt)}A${n(br)} ${n(br)} 0 ${second} 1 ${on(bx, by, br, along + tilt)}Z`
  );
}

/** A closed smooth line through points given for one side and mirrored to the other. */
function mirrored(points: Point[]): string {
  const all = [...points, ...points.map(([x, y]): Point => [-x, y]).reverse()];
  const at = (i: number) => all[(i + all.length) % all.length]!;
  let d = `M${n(all[0]![0])} ${n(all[0]![1])}`;
  for (let i = 0; i < all.length; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 7)} ${n(p1[1] + (p2[1] - p0[1]) / 7)} ${n(p2[0] - (p3[0] - p1[0]) / 7)} ${n(p2[1] - (p3[1] - p1[1]) / 7)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return `${d}Z`;
}

export type Part = { role: "skin" | "wrap" | "cloth" | "hair" | "detail"; d: string; transform?: string };
export type Figure = { parts: Part[]; mirror: number; height: number; reach: number };

export function drawBody(state: number[]): Figure {
  const [height, weight, reach, mirror, lean, leadUpper, leadFore, rearUpper, rearFore, leadThigh, leadShin, rearThigh, rearShin] =
    state as [number, number, number, number, number, number, number, number, number, number, number, number, number];
  const h = height;
  // 1 for a lean frame; widths follow the square root of mass for a given height.
  const build = Math.sqrt(weight / (h / 100) ** 2 / 22);
  const w = (share: number) => share * h * build;
  const shoulder = w(0.108);
  const hip = w(0.05);
  const arm = reach / 2 - shoulder;
  const [upper, fore, hand] = [arm * 0.41, arm * 0.35, arm * 0.14];
  const [thigh, shin] = [h * 0.242, h * 0.235];

  const leg = (side: 1 | -1, a: number, b: number) => {
    const knee: Point = [side * (hip + thigh * Math.sin(rad(a))), thigh * Math.cos(rad(a))];
    const ankle: Point = [knee[0] + side * shin * Math.sin(rad(b)), knee[1] + shin * Math.cos(rad(b))];
    return { side, knee, ankle };
  };
  const legs = [leg(-1, rearThigh, rearShin), leg(1, leadThigh, leadShin)];
  // Stand the lower foot on the ground.
  const hipY = -Math.max(...legs.map((l) => l.ankle[1])) - h * 0.04;
  const parts: Part[] = [];

  for (const { side, knee, ankle } of legs) {
    const top: Disc = [side * hip, hipY, w(0.05)];
    const k: Disc = [knee[0], hipY + knee[1], w(0.029)];
    const a: Disc = [ankle[0], hipY + ankle[1], w(0.0165)];
    const calf: Disc = [k[0] + (a[0] - k[0]) * 0.3 + side * w(0.004), k[1] + (a[1] - k[1]) * 0.3, w(0.0315)];
    const toe: Disc = [a[0] + side * h * 0.05, a[1] + h * 0.026, w(0.0125)];
    parts.push({
      role: "skin",
      d: limb([a[0], a[1] + h * 0.012, w(0.019)], toe) + limb(calf, a) + limb(k, calf) + limb(top, k),
    });
  }

  // Everything above the hips leans together.
  const spine = `rotate(${n(lean)} 0 ${n(hipY)})`;
  const up = (share: number) => hipY - h * share;
  const push = (role: Part["role"], d: string) => parts.push({ role, d, transform: spine });
  push("skin", limb([0, up(0.385), w(0.0315)], [0, up(0.31), w(0.038)]));
  push(
    "skin",
    mirrored([
      [w(0.03), up(0.352)],
      [w(0.075), up(0.328)],
      [w(0.118), up(0.302)],
      [w(0.112), up(0.245)],
      [w(0.094), up(0.175)],
      [w(0.077), up(0.095)],
      [w(0.079), up(0.03)],
      [w(0.085), up(-0.02)],
      [w(0.04), up(-0.05)],
    ]),
  );
  const line = (points: [number, number][]) =>
    points.map(([x, y], i) => `${i ? "L" : "M"}${n(w(x))} ${n(up(y))}`).join("");
  const curve = (s: 1 | -1) =>
    `M${n(s * w(0.006))} ${n(up(0.222))}Q${n(s * w(0.06))} ${n(up(0.195))} ${n(s * w(0.088))} ${n(up(0.258))}` +
    `M${n(s * w(0.008))} ${n(up(0.338))}L${n(s * w(0.07))} ${n(up(0.322))}` +
    `M${n(s * w(0.048))} ${n(up(0.16))}Q${n(s * w(0.042))} ${n(up(0.1))} ${n(s * w(0.05))} ${n(up(0.05))}`;
  push(
    "detail",
    `${curve(1)}${curve(-1)}${line([[0, 0.32], [0, 0.05]])}${line([[-0.028, 0.165], [0.028, 0.165]])}${line([[-0.028, 0.115], [0.028, 0.115]])}`,
  );

  // Shorts: one shape, so the outline has no seams.
  const hem = 0.5;
  const shorts = legs.map(({ side, knee }) =>
    limb([side * hip, hipY, w(0.056)], [side * hip + (knee[0] - side * hip) * hem, hipY + knee[1] * hem, w(0.052)]),
  );
  parts.push({
    role: "cloth",
    d: shorts.join("") + mirrored([
      [w(0.04), up(0.048)],
      [w(0.084), up(0.046)],
      [w(0.094), up(0)],
      [w(0.1), up(-0.045)],
      [w(0.03), up(-0.085)],
    ]),
  });

  push(
    "skin",
    // Skull and jaw.
    mirrored([
      [h * 0.012, up(0.494)],
      [h * 0.036, up(0.478)],
      [h * 0.0435, up(0.44)],
      [h * 0.038, up(0.402)],
      [h * 0.016, up(0.372)],
    ]),
  );
  // Close-cropped hair.
  push(
    "hair",
    `M${n(-h * 0.044)} ${n(up(0.436))}C${n(-h * 0.052)} ${n(up(0.515))} ${n(h * 0.052)} ${n(up(0.515))} ${n(h * 0.044)} ${n(up(0.436))}` +
      `C${n(h * 0.036)} ${n(up(0.468))} ${n(-h * 0.036)} ${n(up(0.468))} ${n(-h * 0.044)} ${n(up(0.436))}Z`,
  );

  const reachOut = (side: 1 | -1, a: number, b: number) => {
    const s: Point = [side * shoulder, up(0.3)];
    const step = ([x, y]: Point, length: number, angle: number): Point => [
      x + side * length * Math.sin(rad(angle)),
      y + length * Math.cos(rad(angle)),
    ];
    const elbow = step(s, upper, a);
    const wrist = step(elbow, fore, b);
    const fist = step(wrist, hand * 0.55, b);
    const tip = step(wrist, hand * 1.71 - w(0.0125), b);
    const biceps = step(s, upper * 0.5, a);
    const belly = step(elbow, fore * 0.28, b);
    const cuff = step(elbow, fore * 0.62, b);
    // Straight arms show an open hand; bent arms close it.
    const open = Math.max(0, 1 - Math.abs(a - b) / 8) * (lean < 1 ? 1 : 0);
    push(
      "skin",
      limb([...s, w(0.041)], [...biceps, w(0.0335)]) +
        limb([...biceps, w(0.0335)], [...elbow, w(0.0235)]) +
        limb([...elbow, w(0.0235)], [...belly, w(0.0275)]) +
        limb([...belly, w(0.0275)], [...wrist, w(0.0175)]) +
        (open > 0.5 ? limb([...fist, w(0.0195)], [...tip, w(0.0125)]) : ""),
    );
    push("wrap", limb([...cuff, w(0.0235)], [...wrist, w(0.02)]) + limb([...wrist, w(0.02)], [...fist, open > 0.5 ? w(0.021) : w(0.033)]));
  };
  reachOut(-1, rearUpper, rearFore);
  reachOut(1, leadUpper, leadFore);

  return { parts, mirror: mirror!, height: h, reach };
}
