import type { Body } from "./body";

/**
 * A flat browser sketch of the combat rules. Every number in `rules` is read from the
 * Unity scripts and a test compares them. What is ours: one line instead of a full
 * circle, the ring scale, hit distances, knockback and the computer opponent.
 */
export const rules = {
  moves: {
    light: { seconds: 0.3, stamina: 5 },
    heavy: { seconds: 0.8, stamina: 15 },
    special: { seconds: 1.2, stamina: 22.5 },
  },
  /** A swing hits from 30% to 70% of its length, then the fighter recovers. */
  opens: 0.3,
  closes: 0.7,
  recovery: 0.4,
  comboWindow: 0.5,
  comboMax: 5,
  comboBonus: 0.1,
  block: 0.5,
  perfectWindow: 0.2,
  perfectBlock: 0.8,
  perfectMeter: 0.3,
  blockDrain: 2,
  regen: 2,
  restRegen: 5,
  exhausted: 10,
  dodge: { seconds: 0.4, metres: 3, stamina: 8 },
  walk: 3,
  back: 2,
  stamina: 100,
  meter: 100,
  meterOnHit: 5,
  meterOnReceive: 3,
  crit: 5,
  critDamage: 1.75,
  comebackCrit: 15,
  comebackHealth: 15,
  round: 120,
} as const;

/** One Unity metre is this many units here, so the ring fits a phone. */
const METRE = 55;
export const RING = 215;
const CLOSEST = 62;
const PUSH = { light: 12, heavy: 30, special: 40 } as const;
/** A skill the game code leaves unset counts as its default. */
const UNSET = 50;

export type Move = keyof typeof rules.moves;
export const moves = Object.keys(rules.moves) as Move[];
export type Skills = Record<"power" | "speed" | "defense" | "stamina" | "technique" | "charisma", number | null>;
export type Spec = {
  body: Body;
  cloth: string;
  stats: Skills;
  health: number;
  damage: readonly [number, number, number];
};
export type Input = { walk: -1 | 0 | 1; block: boolean; press: Move | "dodge" | null };
export const still: Input = { walk: 0, block: false, press: null };

export type Fighter = {
  spec: Spec;
  x: number;
  health: number;
  stamina: number;
  meter: number;
  combo: number;
  lastSwing: number;
  swing: { move: Move; t: number; landed: boolean } | null;
  next: Move | null;
  blockFrom: number | null;
  dodge: { t: number; way: number } | null;
  /** Seconds left of showing a hit. */
  hurt: number;
  tally: { hits: number; perfect: number; best: number };
};
export type Bout = { time: number; fighters: [Fighter, Fighter]; winner: 0 | 1 | "draw" | null };
export type Moment = { kind: "hit" | "critical" | "blocked" | "perfect"; by: 0 | 1 };

const skill = (f: Fighter, name: keyof Skills) => f.spec.stats[name] ?? UNSET;
export const maxStamina = (f: Fighter) => rules.stamina * (1 + skill(f, "stamina") / 100);
export const rangeOf = (f: Fighter) => f.spec.body.reach / 2 + 35;
export const gapOf = ({ fighters: [a, b] }: Bout) => b.x - a.x;

export function newBout(left: Spec, right: Spec): Bout {
  const fighter = (spec: Spec, x: number): Fighter => {
    const made: Fighter = {
      spec,
      x,
      health: spec.health,
      stamina: 0,
      meter: 0,
      combo: 0,
      lastSwing: -9,
      swing: null,
      next: null,
      blockFrom: null,
      dodge: null,
      hurt: 0,
      tally: { hits: 0, perfect: 0, best: 0 },
    };
    made.stamina = maxStamina(made);
    return made;
  };
  return { time: 0, fighters: [fighter(left, -110), fighter(right, 110)], winner: null };
}

/** Moves the bout forward in place. Small steps only: call it many times a second. */
export function step(bout: Bout, inputs: readonly [Input, Input], dt: number, random: () => number): Moment[] {
  if (bout.winner !== null) return [];
  bout.time += dt;
  const moments: Moment[] = [];
  for (const side of [0, 1] as const) {
    const f = bout.fighters[side];
    const input = inputs[side];
    const ahead = side === 0 ? 1 : -1;
    f.hurt = Math.max(0, f.hurt - dt);
    if (f.combo && !f.swing && bout.time - f.lastSwing > rules.comboWindow) f.combo = 0;

    if (input.press === "dodge") {
      if (!f.swing && !f.dodge && f.stamina >= rules.dodge.stamina) {
        f.stamina -= rules.dodge.stamina;
        f.blockFrom = null;
        // Away from the other fighter unless you steer.
        f.dodge = { t: 0, way: input.walk || -ahead };
      }
    } else if (input.press) f.next = input.press;

    if (f.next && !f.swing && !f.dodge) {
      const move = f.next;
      f.next = null;
      const { stamina } = rules.moves[move];
      if (f.stamina >= stamina && (move !== "special" || f.meter >= rules.meter)) {
        f.stamina -= stamina;
        if (move === "special") f.meter = 0;
        f.blockFrom = null;
        f.swing = { move, t: 0, landed: false };
      }
    }

    const tired = f.stamina <= rules.exhausted;
    if (input.block && !f.swing && !f.dodge && !tired) f.blockFrom ??= bout.time;
    else f.blockFrom = null;

    const quick = METRE * (1 + skill(f, "speed") / 200);
    let resting = false;
    if (f.dodge) {
      f.x += (f.dodge.way * rules.dodge.metres * METRE * dt) / rules.dodge.seconds;
      f.dodge.t += dt;
      if (f.dodge.t >= rules.dodge.seconds) f.dodge = null;
    } else if (f.blockFrom !== null) {
      f.stamina -= rules.blockDrain * dt;
    } else if (!f.swing) {
      f.x += input.walk * (input.walk === ahead ? rules.walk : rules.back) * quick * dt;
      resting = input.walk === 0;
    }
    f.stamina = Math.min(maxStamina(f), f.stamina + (resting ? rules.restRegen : rules.regen) * dt);
  }
  settle(bout);

  for (const side of [0, 1] as const) {
    const f = bout.fighters[side];
    if (!f.swing) continue;
    const { seconds } = rules.moves[f.swing.move];
    f.swing.t += dt;
    const { t, landed } = f.swing;
    if (!landed && t >= seconds * rules.opens && t <= seconds * rules.closes && gapOf(bout) <= rangeOf(f)) {
      f.swing.landed = true;
      moments.push(land(bout, side, random));
    }
    if (t >= seconds + rules.recovery) {
      f.swing = null;
      f.lastSwing = bout.time;
    }
  }
  settle(bout);

  const [a, b] = bout.fighters;
  const share = (f: Fighter) => f.health / f.spec.health;
  if (a.health <= 0 || b.health <= 0 || bout.time >= rules.round) {
    bout.winner = share(a) === share(b) ? "draw" : share(a) > share(b) ? 0 : 1;
  }
  return moments;
}

function land(bout: Bout, side: 0 | 1, random: () => number): Moment {
  const other = side === 0 ? 1 : 0;
  const f = bout.fighters[side];
  const foe = bout.fighters[other];
  const { move } = f.swing!;
  const breath = f.stamina / maxStamina(f);
  const comeback = f.health <= rules.comebackHealth ? rules.comebackCrit : 0;
  const critical = random() * 100 < rules.crit + skill(f, "technique") * 0.1 + comeback;
  let damage = f.spec.damage[moves.indexOf(move)]! * (1 + skill(f, "power") / 200);
  damage *= (breath > 0.5 ? 1 : breath > 0.2 ? 0.8 : 0.6) * (1 + f.combo * rules.comboBonus);

  const blocked = foe.blockFrom !== null;
  const perfect = blocked && bout.time - foe.blockFrom! < rules.perfectWindow;
  if (blocked) damage *= 1 - (perfect ? rules.perfectBlock : rules.block);
  if (perfect) {
    foe.meter = Math.min(rules.meter, foe.meter + rules.perfectMeter * maxStamina(foe));
    foe.tally.perfect++;
  }
  if (blocked && critical) foe.stamina = Math.max(0, foe.stamina - rules.moves.heavy.stamina);
  damage *= (1 - (1 + skill(foe, "defense") / 200) * 0.3) * (critical ? rules.critDamage : 1);
  foe.health = Math.max(0, foe.health - damage);
  foe.meter = Math.min(rules.meter, foe.meter + rules.meterOnReceive);
  foe.hurt = blocked ? 0.12 : 0.28;
  foe.x += (side === 0 ? 1 : -1) * PUSH[move] * (perfect ? 0.3 : 1);

  f.combo = Math.min(rules.comboMax, f.combo + 1);
  f.lastSwing = bout.time;
  f.meter = Math.min(rules.meter, f.meter + rules.meterOnHit);
  f.tally.hits++;
  f.tally.best = Math.max(f.tally.best, f.combo);
  if (perfect) return { kind: "perfect", by: other };
  return { kind: blocked ? "blocked" : critical ? "critical" : "hit", by: side };
}

/** Nobody leaves the ring and nobody walks through the other. */
function settle({ fighters: [a, b] }: Bout) {
  const within = (x: number) => Math.max(-RING, Math.min(RING, x));
  a.x = within(a.x);
  b.x = within(b.x);
  const overlap = CLOSEST - (b.x - a.x);
  if (overlap > 0) {
    a.x = Math.max(-RING, Math.min(RING - CLOSEST, a.x - overlap / 2));
    b.x = a.x + CLOSEST;
  }
}

/** How long the computer shows what is coming, how often it sees your swing, how eager it is. */
export const levels = {
  learn: { tell: 0.55, guard: 0.25, attack: 0.4 },
  fight: { tell: 0.36, guard: 0.5, attack: 0.6 },
} as const;
export type Level = keyof typeof levels;
export type Mind = {
  wait: number;
  plan: "near" | "attack" | "back" | "guard" | "rest";
  tell: { move: Move; left: number } | null;
  seen: Fighter["swing"];
  guardIn: number;
  guardFor: number;
};
export const newMind = (): Mind => ({ wait: 0.8, plan: "near", tell: null, seen: null, guardIn: Infinity, guardFor: 0 });

/** Decides every half second or so and reacts 0.2 to 0.8 seconds late, like the game's opponent. */
export function think(mind: Mind, bout: Bout, side: 0 | 1, dt: number, random: () => number, level: Level): Input {
  const me = bout.fighters[side];
  const foe = bout.fighters[side === 0 ? 1 : 0];
  const { tell, guard, attack } = levels[level];
  const near = gapOf(bout) <= rangeOf(me) - 6;

  if (foe.swing && foe.swing !== mind.seen) {
    mind.seen = foe.swing;
    if (random() < guard) mind.guardIn = 0.2 + random() * 0.6;
  }
  mind.guardIn -= dt;
  if (mind.guardIn <= 0) {
    mind.guardIn = Infinity;
    mind.guardFor = 0.4;
  }
  if (mind.tell) {
    mind.tell.left -= dt;
    if (mind.tell.left > 0) return still;
    const { move } = mind.tell;
    mind.tell = null;
    return { ...still, press: move };
  }
  if (me.swing) return still;
  if (mind.guardFor > 0) {
    mind.guardFor -= dt;
    return { ...still, block: true };
  }

  mind.wait -= dt;
  if (mind.wait <= 0) {
    mind.wait = 0.3 + random() * 0.5;
    const roll = random();
    if (me.stamina < maxStamina(me) * 0.2) mind.plan = near ? "back" : "rest";
    else if (!near) mind.plan = roll < 0.85 ? "near" : "rest";
    else if (roll < attack) mind.plan = "attack";
    else mind.plan = roll < attack + 0.2 ? "guard" : roll < attack + 0.32 ? "back" : "rest";
  }
  if (mind.plan === "attack" && near) {
    const heavy = skill(me, "power") > skill(me, "speed") ? 0.45 : 0.25;
    const move = me.meter >= rules.meter ? "special" : random() < heavy ? "heavy" : "light";
    // A fighter in the middle of a combination hides the next strike better.
    mind.tell = { move, left: me.combo ? tell * 0.5 : tell };
    mind.wait = 0;
    return still;
  }
  if (mind.plan === "near" && !near) return { ...still, walk: side === 0 ? 1 : -1 };
  if (mind.plan === "back") return { ...still, walk: side === 0 ? -1 : 1 };
  return { ...still, block: mind.plan === "guard" };
}
