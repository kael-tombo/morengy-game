import { describe, it, expect } from "vitest";
import { getPublishedFighters } from "@/data/fighters";
import { regions } from "@/data/regions";
import { arenas } from "@/data/arenas";
import { articles } from "@/data/news";
import { mediaAssets } from "@/data/media";
import { roadmapPhases } from "@/data/roadmap";
import { gameModes, traditionNotes } from "@/data/heritage";

describe("fighter publication rules", () => {
  const published = getPublishedFighters();

  it("publishes only approved records", () => {
    expect(published.length).toBeGreaterThan(0);
    for (const fighter of published) {
      expect(fighter.editorialStatus).toBe("PUBLISHED");
    }
  });

  it("publishes only fictional characters right now (no unverified real people)", () => {
    for (const fighter of published) {
      expect(fighter.identityType).toBe("FICTIONAL_CHARACTER");
    }
  });

  it("never marks a concept character as playable in a released build", () => {
    for (const fighter of published) {
      expect(fighter.gameCharacter?.playableStatus).not.toBe("AVAILABLE");
    }
  });

  it("has unique slugs", () => {
    const slugs = published.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("fictional biographies disclose their fictional nature", () => {
    for (const fighter of published) {
      expect(fighter.biography.en.toLowerCase()).toContain("fictional");
    }
  });

  it("no research-register names appear in public data", () => {
    const forbidden = [
      "Zamany",
      "Rakopakopa",
      "Black Canon",
      "Black Lido",
      "Mare Bala",
      "Omar Bongo",
      "Mahery",
      "Ralava",
      "Serpagnol",
      "Doudou",
      "Tsinjofiniavana",
      "Feno Kely",
      "Tolotra",
      "Audrey",
      "Machibou",
      "Setratiana",
      "Rosalde",
      "Raterarison",
      "Eric Vazah",
      "Lavakely",
    ];
    const allText = JSON.stringify(published).toLowerCase();
    for (const name of forbidden) {
      expect(allText).not.toContain(name.toLowerCase());
    }
  });
});

describe("region content integrity", () => {
  it("covers all nine narrative groups with unique slugs", () => {
    expect(regions).toHaveLength(9);
    const slugs = regions.map((r) => r.slug);
    expect(new Set(slugs).size).toBe(9);
  });

  it("region fighter links resolve to published fighters", () => {
    const publishedSlugs = new Set(getPublishedFighters().map((f) => f.slug));
    for (const region of regions) {
      for (const slug of region.fighterSlugs) {
        expect(publishedSlugs.has(slug)).toBe(true);
      }
    }
  });

  it("region arena links resolve to arena records", () => {
    const arenaSlugs = new Set(arenas.map((a) => a.slug));
    for (const region of regions) {
      for (const slug of region.arenaSlugs) {
        expect(arenaSlugs.has(slug)).toBe(true);
      }
    }
  });
});

describe("arena rules", () => {
  it("all arenas are labeled as concepts (no claimed venues)", () => {
    expect(arenas.length).toBeGreaterThan(0);
    for (const arena of arenas) {
      expect(arena.kind).toBe("CONCEPT");
      expect(arena.status).not.toBe("available");
    }
  });
});

describe("media rules", () => {
  it("every asset has a kind label and alt text", () => {
    for (const asset of mediaAssets) {
      expect(asset.kind).toBeTruthy();
      expect(asset.alt.length).toBeGreaterThan(10);
    }
  });

  it("no media asset claims to be gameplay yet", () => {
    for (const asset of mediaAssets) {
      expect(asset.kind).not.toBe("ACTUAL_GAMEPLAY");
    }
  });
});

describe("news rules", () => {
  it("articles have unique slugs and valid dates", () => {
    const slugs = articles.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const article of articles) {
      expect(Number.isNaN(new Date(article.publishDate).getTime())).toBe(false);
      expect(article.content.length).toBeGreaterThan(0);
    }
  });
});

describe("roadmap rules", () => {
  it("no phase claims completion without evidence", () => {
    for (const phase of roadmapPhases) {
      expect(phase.status).not.toBe("completed");
    }
  });

  it("exactly one phase is in development (foundations)", () => {
    const active = roadmapPhases.filter((p) => p.status === "in-development");
    expect(active.map((p) => p.id)).toEqual(["ph-0"]);
  });
});

describe("game modes rules", () => {
  it("no mode is classified as available (no released build)", () => {
    for (const mode of gameModes) {
      expect(mode.status).not.toBe("available");
    }
  });
});

describe("tradition notes rules", () => {
  it("marks every tradition as a research lead with honest status", () => {
    for (const note of traditionNotes) {
      expect(note.researchStatus.toLowerCase()).toContain("research");
    }
  });
});
