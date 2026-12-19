import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { arenas } from "@/data/arenas";
import { fighters } from "@/data/fighters";
import { features } from "@/data/game";
import { heritage } from "@/data/heritage";
import { regionMarkers } from "@/data/island";
import { media } from "@/data/media";
import { articles } from "@/data/news";
import { regions } from "@/data/regions";
import { sources } from "@/data/sources";
import { publicFighters, validateFighterRecord, validateRegionRecord } from "@/domain/validation";
import type { FighterRecord } from "@/types";

const unique = (values: string[]) => new Set(values).size === values.length;

describe("fighter register", () => {
  it("contains only valid, uniquely identified records", () => {
    expect(fighters.flatMap((f) => validateFighterRecord(f).errors)).toEqual([]);
    expect(unique(fighters.map((f) => f.slug))).toBe(true);
    expect(unique(fighters.map((f) => f.id))).toBe(true);
  });
  it("cites a source for every piece of evidence", () => {
    for (const f of fighters) {
      const cited = f.sourceReferences.map((s) => s.id);
      for (const e of f.activityEvidence) {
        expect(e.sourceIds.length, f.slug).toBeGreaterThan(0);
        for (const id of e.sourceIds) expect(cited, `${f.slug} ${id}`).toContain(id);
      }
    }
  });
  it("claims no rights or approval for anyone", () => {
    for (const f of fighters) {
      expect(f.editorialStatus).toBe("RESEARCH_CANDIDATE");
      expect(f.rights).toEqual({
        likeness: "UNVERIFIED",
        voice: "UNVERIFIED",
        commercial: "UNVERIFIED",
        publication: "NONE",
      });
    }
  });
  it("hides unsourced, unpublishable and withdrawn records", () => {
    const base = fighters[0];
    const bad: FighterRecord[] = [
      { ...base, sourceReferences: [] },
      { ...base, publishable: false },
      { ...base, editorialStatus: "WITHDRAWN" },
    ];
    expect(publicFighters(bad)).toEqual([]);
  });
});

describe("regions, arenas and map", () => {
  it("states research gaps for every region", () => {
    expect(regions.flatMap((r) => validateRegionRecord(r).errors)).toEqual([]);
  });
  it("links regions and fighters consistently in both directions", () => {
    for (const r of regions) {
      const fromFighters = fighters.filter((f) => f.origin.regionId === r.id).map((f) => f.slug);
      expect([...r.fighterSlugs].sort(), r.slug).toEqual(fromFighters.sort());
    }
  });
  it("links regions and arenas consistently in both directions", () => {
    for (const r of regions) {
      const fromArenas = arenas.filter((a) => a.regionId === r.id).map((a) => a.slug);
      expect([...r.proposedArenas].sort(), r.slug).toEqual(fromArenas.sort());
    }
  });
  it("places every region on the map once", () => {
    expect(regionMarkers.map((m) => m.slug).sort()).toEqual(regions.map((r) => r.slug).sort());
  });
});

describe("other content", () => {
  it("only cites registered sources", () => {
    const ids = [...regions, ...heritage].flatMap((x) => x.sourceIds);
    for (const id of ids) expect(sources, id).toHaveProperty(id);
  });
  it("claims nothing is available to play", () => {
    expect(features.some((f) => f.status === "AVAILABLE")).toBe(false);
  });
  it("links articles to articles that exist", () => {
    const slugs = articles.map((a) => a.slug);
    for (const a of articles) for (const s of a.relatedSlugs) expect(slugs).toContain(s);
  });
  it("only publishes media files that exist", () => {
    for (const m of media) if (m.src) expect(existsSync(`public${m.src}`), m.id).toBe(true);
  });
  it("offers French wherever there is English", () => {
    const missing: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (!value || typeof value !== "object") return;
      const v = value as Record<string, unknown>;
      if (typeof v.en === "string" && !v.fr) missing.push(path);
      for (const [k, child] of Object.entries(v)) walk(child, `${path}.${k}`);
    };
    walk({ arenas, articles, features, fighters, heritage, regions }, "content");
    expect(missing).toEqual([]);
  });
});
