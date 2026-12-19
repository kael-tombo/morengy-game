import { describe, expect, it } from "vitest";
import { judgeCounter, WINDUP_MS } from "@/domain/counter";
import { drawFrame, mix, toFrame } from "@/components/motion/poses";
import { Landscape } from "@/components/world/Landscape";
import { placeFighters } from "@/components/fighters/RegisterMap";
import { fighters } from "@/data/fighters";
import { nextFighter, recordParts } from "@/domain/fighters";
import { hasArt } from "@/components/news/ArticleArt";
import { articles } from "@/data/news";
import { monthsBetween } from "@/domain/journal";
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

describe("fighter pages", () => {
  it("gives every fighter a dot of their own", () => {
    const dots = placeFighters(fighters);
    for (const [i, a] of dots.entries()) {
      for (const b of dots.slice(i + 1)) {
        expect(Math.hypot(a.x - b.x, a.y - b.y), a.fighter.slug + " / " + b.fighter.slug).toBeGreaterThan(30);
      }
    }
  });

  it("never shows permission that was not granted", () => {
    for (const fighter of fighters) {
      const permission = recordParts(fighter, () => true).find((p) => p.part === "permission");
      expect(permission?.known).toBe(fighter.rights.publication === "GRANTED");
    }
  });

  it("links every record to the next and back to the first", () => {
    expect(nextFighter(fighters, fighters[0].slug)).toBe(fighters[1]);
    expect(nextFighter(fighters, fighters[fighters.length - 1].slug)).toBe(fighters[0]);
  });
});

describe("journal", () => {
  it("counts whole months in either direction", () => {
    expect(monthsBetween("2025-11-14", "2026-12-17")).toBe(13);
    expect(monthsBetween("2026-12-17", "2025-11-14")).toBe(13);
    expect(monthsBetween("2026-12-17", "2026-12-18")).toBe(0);
    expect(monthsBetween("2026-01-31", "2026-02-28")).toBe(0);
  });

  it("is newest first and has a drawing for every entry", () => {
    const dates = articles.map((a) => a.publishDate);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const { slug } of articles) expect(hasArt(slug), slug).toBe(true);
  });
});
