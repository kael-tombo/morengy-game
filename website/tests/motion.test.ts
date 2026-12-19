import { describe, expect, it } from "vitest";
import { judgeCounter, WINDUP_MS } from "@/domain/counter";
import { drawFrame, mix, toFrame } from "@/components/motion/poses";
import { Landscape } from "@/components/world/Landscape";
import { arenas } from "@/data/arenas";
import { archetypes, attributes, road } from "@/data/game";

describe("counter timing", () => {
  it("separates guesses, counters and late presses", () => {
    expect(judgeCounter(40)).toBe("early");
    expect(judgeCounter(300)).toBe("countered");
    expect(judgeCounter(WINDUP_MS + 1)).toBe("late");
    expect(judgeCounter(WINDUP_MS + 1, WINDUP_MS * 2)).toBe("countered");
  });
});

describe("figures", () => {
  it("draws every pose without broken numbers", () => {
    const poses = ["observe", "guard", "step", "windup", "punch", "block", "hit", "breathe", "stand", "carry", "reach"] as const;
    for (const pose of poses) {
      const frame = toFrame({ pose, x: 100, breath: 1 });
      expect(frame).toHaveLength(23);
      expect(JSON.stringify(drawFrame(frame))).not.toMatch(/NaN|undefined/);
    }
  });

  it("moves from one pose to the next", () => {
    expect(mix([0, 10], [10, 20], 0.5)).toEqual([5, 15]);
  });
});

describe("fictional styles and story", () => {
  it("gives every style a value for every attribute", () => {
    for (const style of archetypes) {
      expect(style.values).toHaveLength(attributes.length);
      for (const v of style.values) expect(v).toBeGreaterThan(0), expect(v).toBeLessThanOrEqual(100);
    }
  });

  it("is written in English and French", () => {
    for (const item of [...road.flatMap((c) => [c.name, c.text]), ...archetypes.flatMap((a) => [a.name, a.text])]) {
      expect(item.en && item.fr).toBeTruthy();
    }
  });
});

describe("landscapes", () => {
  it("has a drawing for every proposed arena", () => {
    for (const { slug } of arenas) {
      expect(Landscape({ slug, light: "dusk" }), slug).not.toBeNull();
    }
  });
});
