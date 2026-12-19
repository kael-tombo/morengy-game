import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { characters, statNames } from "@/content/fighters";
import { layers, musicians, sketches, STEPS, TURNS } from "@/content/music";
import { register } from "@/content/register";
import { bodyState, drawBody, poses } from "@/lib/body";
import { beatsOf, readTune, thirdBelow } from "@/lib/rhythm";

const root = path.resolve(import.meta.dirname, "../../..");

describe("fighter numbers", () => {
  it.each(characters.map((character) => [character.slug, character] as const))(
    "%s matches its Unity preset",
    (_, character) => {
      const preset = readFileSync(path.join(root, decodeURIComponent(character.source.split("/blob/main/")[1]!)), "utf8");
      const number = (label: string) => {
        const found = new RegExp(`^${label}: (\\d+)`, "m").exec(preset);
        return found ? Number(found[1]) : null;
      };
      for (const stat of statNames) {
        expect(character.stats[stat], stat).toBe(number(stat[0]!.toUpperCase() + stat.slice(1)));
      }
      expect(character.health).toBe(number("Max Health"));
      expect(character.damage).toEqual(["Light", "Heavy", "Special"].map((name) => number(`${name} Attack Damage`)));
    },
  );

  it("keeps real people free of game numbers and invented measurements", () => {
    for (const entry of register) {
      expect(Object.keys(entry)).not.toEqual(expect.arrayContaining(["stats"]));
      expect(Object.keys(entry)).not.toEqual(expect.arrayContaining(["body"]));
    }
    expect(register.filter((entry) => entry.weight)).toHaveLength(6);
  });
});

describe("drawBody", () => {
  const numbers = (d: string) => [...d.matchAll(/-?\d+\.\d/g)].map(Number);
  it.each(characters.flatMap((c) => poses.map((pose) => [c.slug, pose, c.body] as const)))(
    "draws %s in the %s pose with finite numbers",
    (_, pose, body) => {
      for (const part of drawBody(bodyState(body, pose)).parts) {
        expect(part.d).not.toMatch(/NaN|Infinity/);
        expect(numbers(part.d).length).toBeGreaterThan(0);
      }
    },
  );

  it("draws the true height and reach in the measuring pose", () => {
    for (const { body } of characters) {
      const skin = drawBody(bodyState(body, "measure")).parts.filter((part) => part.role !== "detail");
      const points = skin.flatMap((part) => [...part.d.matchAll(/(-?\d+\.\d) (-?\d+\.\d)(?=[A-Z]|$)/g)].map((m) => [Number(m[1]), Number(m[2])] as const));
      const xs = points.map(([x]) => x);
      const ys = points.map(([, y]) => y);
      // Path points stop where the round fingertips begin.
      const tips = 2 * 0.0125 * body.height * Math.sqrt(body.weight / (body.height / 100) ** 2 / 22);
      expect(Math.abs(Math.max(...xs) - Math.min(...xs) + tips - body.reach)).toBeLessThan(1);
      expect(Math.abs(Math.max(...ys) - Math.min(...ys) - body.height)).toBeLessThan(4);
    }
  });
});

describe("rhythms", () => {
  it("fill the ring exactly", () => {
    for (const sketch of sketches) {
      for (const pattern of [...Object.values(sketch.patterns), sketch.strings]) expect(pattern).toHaveLength(STEPS);
      expect(sketch.reed.split(" ")).toHaveLength(STEPS * TURNS);
      expect(sketch.reed).toMatch(/^[\d .-]+$/);
      for (let turn = 0; turn < TURNS; turn++) {
        for (const layer of layers) expect(beatsOf(sketch, turn)[layer]).toHaveLength(STEPS);
      }
    }
  });

  it("stay in the major scale and harmonise a third below", () => {
    expect([0, 4, 7, 12, 14].map(thirdBelow)).toEqual([-3, 0, 4, 9, 11]);
    for (const sketch of sketches) {
      for (const note of readTune(sketch.reed)) expect([0, 2, 4, 5, 7, 9, 11]).toContain(note.pitch % 12);
    }
  });

  it("cite a source for every note about real music", () => {
    for (const item of [...sketches, ...musicians]) expect(item.source.url).toMatch(/^https?:\/\//);
  });
});
