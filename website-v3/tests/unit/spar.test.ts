import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { coverage, places } from "@/content/coverage";
import { characters, type GameCharacter } from "@/content/fighters";
import { sketches } from "@/content/music";
import { register } from "@/content/register";
import { bodyState, drawBody } from "@/lib/body";
import { BUDGET, decodeFighter, encodeFighter, limits, spent, specOf, starter, weightRange } from "@/lib/fighter-code";
import { decodeRhythm, encodeRhythm, fromSketch, toSketch } from "@/lib/rhythm-code";
import {
  gapOf, maxStamina, newBout, newMind, RING, rules, step, still, think, type Bout, type Input, type Moment,
} from "@/lib/spar";

const scripts = path.resolve(import.meta.dirname, "../../../Unity/Assets/Scripts");
const inUnity = (file: string, field: string) =>
  Number(new RegExp(`float ${field} = ([\\d.]+)f`).exec(readFileSync(path.join(scripts, file), "utf8"))?.[1]);

const dt = 1 / 120;
const never = () => 0.999;
const [diego, , veteran] = characters as [GameCharacter, GameCharacter, GameCharacter];
const act = (change: Partial<Input>): Input => ({ ...still, ...change });

function run(bout: Bout, seconds: number, input: (time: number) => readonly [Input, Input]) {
  const moments: Moment[] = [];
  for (let t = 0; t < seconds; t += dt) moments.push(...step(bout, input(t), dt, never));
  return moments;
}
const close = () => {
  const bout = newBout(diego, veteran);
  bout.fighters[0].x = -40;
  bout.fighters[1].x = 40;
  return bout;
};
const once = (press: Input["press"]) => (t: number) => [t === 0 ? act({ press }) : still, still] as const;

describe("the sparring rules", () => {
  it.each([
    ["Combat/CombatSystem.cs", {
      lightAttackDuration: rules.moves.light.seconds,
      heavyAttackDuration: rules.moves.heavy.seconds,
      attackRecoveryTime: rules.recovery,
      comboWindow: rules.comboWindow,
      comboDamageBonus: rules.comboBonus,
      blockDamageReduction: rules.block,
      perfectBlockWindow: rules.perfectWindow,
      perfectBlockBonus: rules.perfectMeter,
    }],
    ["Character/FighterStats.cs", {
      lightAttackStaminaCost: rules.moves.light.stamina,
      heavyAttackStaminaCost: rules.moves.heavy.stamina,
      dodgeStaminaCost: rules.dodge.stamina,
      blockStaminaDrain: rules.blockDrain,
      staminaRegenRate: rules.regen,
      staminaFastRegenRate: rules.restRegen,
      exhaustedThreshold: rules.exhausted,
      maxStaminaBase: rules.stamina,
      specialMeterMax: rules.meter,
      specialGainOnHit: rules.meterOnHit,
      specialGainOnReceive: rules.meterOnReceive,
      criticalHitChance: rules.crit,
      criticalHitMultiplier: rules.critDamage,
      comebackCritBonus: rules.comebackCrit,
      criticalHealthThreshold: rules.comebackHealth,
    }],
    ["Character/FighterController.cs", {
      walkSpeed: rules.walk,
      backpedalSpeed: rules.back,
      dodgeDistance: rules.dodge.metres,
      dodgeDuration: rules.dodge.seconds,
    }],
    ["Managers/GameManager.cs", { roundDuration: rules.round }],
  ])("match %s", (file, fields) => {
    for (const [field, ours] of Object.entries(fields)) expect(ours, field).toBe(inUnity(file, field));
  });

  it("land one clean light attack for the damage the game code gives", () => {
    const bout = close();
    expect(run(bout, 0.6, once("light"))).toEqual([{ kind: "hit", by: 0 }]);
    expect(veteran.health - bout.fighters[1].health).toBeCloseTo(12 * 1.3 * (1 - 1.375 * 0.3), 5);
  });

  it("halve a held guard and reward a late one", () => {
    const held = close();
    const early = run(held, 0.8, (t) => [t > 0.3 && t < 0.305 ? act({ press: "light" }) : still, act({ block: true })]);
    const late = close();
    const perfect = run(late, 0.6, (t) => [t === 0 ? act({ press: "light" }) : still, act({ block: t > 0.05 })]);
    expect(early).toEqual([{ kind: "blocked", by: 0 }]);
    expect(perfect).toEqual([{ kind: "perfect", by: 1 }]);
    expect(late.fighters[1].health).toBeGreaterThan(held.fighters[1].health);
    expect(late.fighters[1].meter).toBeCloseTo(0.3 * maxStamina(late.fighters[1]) + 3, 5);
  });

  it("miss out of reach, and refuse a special without a full meter", () => {
    expect(run(newBout(diego, veteran), 1, once("heavy"))).toEqual([]);
    expect(run(close(), 2, once("special"))).toEqual([]);
  });

  it("keep both fighters inside the ring and in order", () => {
    const bout = newBout(diego, veteran);
    for (const walk of [1, -1] as const) {
      run(bout, 3, () => [act({ walk }), act({ walk })]);
      expect(gapOf(bout)).toBeGreaterThan(60);
      expect(bout.fighters[0].x).toBeGreaterThanOrEqual(-RING);
      expect(bout.fighters[1].x).toBeLessThanOrEqual(RING);
    }
  });

  it("always give a result between two computers", () => {
    let seed = 3;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const a of characters) {
      for (const b of characters) {
        const bout = newBout(a, b);
        const minds = [newMind(), newMind()] as const;
        for (let i = 0; i < 130 * 60 && bout.winner === null; i++) {
          const inputs = [
            think(minds[0], bout, 0, 1 / 60, random, "fight"),
            think(minds[1], bout, 1, 1 / 60, random, "learn"),
          ] as const;
          step(bout, inputs, 1 / 60, random);
        }
        expect(bout.winner).not.toBeNull();
        expect(bout.fighters[0].tally.hits + bout.fighters[1].tally.hits).toBeGreaterThan(2);
      }
    }
  });
});

describe("a visitor's fighter", () => {
  it("survives the trip through a link", () => {
    expect(spent(starter.skills)).toBeLessThanOrEqual(BUDGET);
    expect(decodeFighter(encodeFighter(starter))).toEqual(starter);
  });
  it.each([
    "",
    "hello",
    "1.172.68.176.0.3.65.65.65.65.65",
    "2.172.68.176.0.3.65.65.65.65.65.65",
    "1.172.68.176.0.9.65.65.65.65.65.65",
    "1.172.68.176.2.3.65.65.65.65.65.65",
    "1.172.20.176.0.3.65.65.65.65.65.65",
    "1.300.68.176.0.3.65.65.65.65.65.65",
    "1.172.68.176.0.3.95.95.95.95.95.95",
    "1.172.68.176.0.3.65.65.65.65.65.<b>",
  ])("refuses %s", (code) => expect(decodeFighter(code)).toBeNull());

  it("can be drawn at every extreme", () => {
    for (const height of limits.height) {
      for (const weight of weightRange(height)) {
        for (const reach of limits.reach) {
          const { body } = specOf({ ...starter, height, weight, reach });
          for (const pose of ["guard", "strike", "block", "windup"] as const) {
            for (const part of drawBody(bodyState(body, pose)).parts) expect(part.d).not.toMatch(/NaN|Infinity/);
          }
        }
      }
    }
  });
});

describe("a visitor's rhythm", () => {
  it("starts as the original and survives the trip through a link", () => {
    sketches.forEach((sketch, i) => {
      const own = fromSketch(i);
      expect(decodeRhythm(encodeRhythm(own))).toEqual(own);
      expect(toSketch(own).patterns).toEqual(sketch.patterns);
    });
  });
  it.each([
    "", "1.0.138.", `1.9.138.${"0".repeat(48)}`, `1.0.999.${"0".repeat(48)}`, `1.0.138.${"3".repeat(48)}`,
  ])("refuses %s", (code) => expect(decodeRhythm(code)).toBeNull());
});

describe("regional coverage", () => {
  it("knows a place for every register entry set in Madagascar", () => {
    const abroad = ["Yaoundé", "Johannesburg", "Nairobi"];
    for (const { name, fact } of register) {
      if (abroad.some((city) => fact.en.includes(city)) || name === "Lova Randrianasolo") continue;
      expect(Object.keys(places).some((place) => fact.en.includes(place)), name).toBe(true);
    }
  });
  it("counts what the register says and shows the gaps", () => {
    const count = Object.fromEntries(coverage.map((row) => [row.region, row.count]));
    expect(count).toMatchObject({ sava: 2, alaotra: 2, menabe: 0, south: 0 });
    expect(coverage).toHaveLength(12);
  });
});
