/**
 * Poses for the two drawn figures. Generic boxing shapes made for the
 * interface: they do not document Moraingy technique.
 *
 * Coordinates face right, with the feet on y = 0. Order: head, neck, hip,
 * front elbow/hand, back elbow/hand, front knee/foot, back knee/foot.
 */
const POSES = {
  observe: [8, -224, 3, -192, -4, -112, 30, -152, 52, -172, 4, -146, 30, -162, 24, -60, 30, 0, -24, -60, -38, 0],
  guard: [10, -220, 4, -188, -4, -110, 34, -158, 56, -192, 8, -148, 34, -184, 28, -60, 36, 0, -30, -58, -46, 0],
  step: [26, -206, 17, -175, 0, -101, 48, -145, 72, -178, 20, -136, 46, -170, 46, -56, 60, 0, -28, -52, -62, 0],
  windup: [-2, -210, -8, -179, -12, -104, -58, -186, -78, -226, 24, -150, 46, -178, 24, -58, 38, 0, -38, -54, -62, 0],
  punch: [36, -206, 25, -177, 4, -105, 72, -182, 124, -188, 10, -142, 32, -176, 50, -56, 64, 0, -34, -56, -74, 0],
  block: [-6, -206, -4, -178, -8, -104, 32, -160, 36, -212, 22, -150, 24, -204, 24, -56, 36, 0, -36, -54, -56, 0],
  hit: [-40, -208, -24, -183, -2, -109, 18, -150, 38, -138, -34, -146, -20, -124, 20, -58, 32, 0, -28, -60, -60, 0],
  breathe: [52, -178, 30, -158, -14, -100, 58, -112, 32, -66, 36, -108, -12, -66, 28, -56, 34, 0, -26, -54, -44, 0],
  stand: [8, -224, 3, -192, -4, -112, 24, -150, 22, -112, -10, -148, -8, -110, 16, -60, 18, 0, -14, -60, -20, 0],
  carry: [8, -224, 3, -192, -4, -112, 36, -196, 58, -232, -12, -148, -10, -110, 22, -60, 30, 0, -20, -60, -32, 0],
  reach: [-4, -222, -2, -190, -4, -112, -30, -176, -58, -206, 18, -148, 24, -112, 16, -60, 20, 0, -20, -60, -28, 0],
} satisfies Record<string, number[]>;

export type PoseName = keyof typeof POSES;

export interface Actor {
  pose: PoseName;
  x: number;
  /** 0 to 1 */
  breath: number;
}

/** Every animated number for one figure: position, then joints. */
export const toFrame = ({ pose, x }: Actor): number[] => [x, ...POSES[pose]];

export const mix = (from: number[], to: number[], t: number) =>
  from.map((value, i) => value + (to[i] - value) * t);

export const PARTS = ["armBack", "legBack", "legFront", "torso", "shorts", "armEdge", "armFront"] as const;

/** SVG geometry for one frame. `sway` is a small idle breath, in units. */
export function drawFrame(frame: number[], sway = 0) {
  const at = (joint: number, lift = 0) =>
    `${frame[1 + joint * 2].toFixed(1)} ${(frame[2 + joint * 2] + lift).toFixed(1)}`;
  const [, hx, hy, , , px, py] = frame;
  const thigh = (knee: number) =>
    `${(px + (frame[1 + knee * 2] - px) * 0.72).toFixed(1)} ${(py + (frame[2 + knee * 2] - py) * 0.72).toFixed(1)}`;
  const armFront = `M${at(1, sway)}L${at(3, sway)}L${at(4, sway)}`;
  return {
    armBack: `M${at(1, sway)}L${at(5, sway)}L${at(6, sway)}`,
    legBack: `M${at(2)}L${at(9)}L${at(10)}`,
    legFront: `M${at(2)}L${at(7)}L${at(8)}`,
    torso: `M${at(1, sway + 6)}L${at(2)}`,
    shorts: `M${thigh(7)}L${at(2, -4)}L${thigh(9)}`,
    /** Wider dark copy, so the arm stays readable against the body. */
    armEdge: armFront,
    armFront,
    head: { cx: hx.toFixed(1), cy: (hy + sway).toFixed(1) },
  };
}
