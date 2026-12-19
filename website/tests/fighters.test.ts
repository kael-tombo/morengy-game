import { describe, expect, it } from "vitest";
import { fighters } from "@/data/fighters";
import {
  filterFighters,
  latestActivity,
  matchesSearch,
  parseFighterQuery,
  serializeFighterQuery,
} from "@/domain/fighters";

const bySlug = (slug: string) => fighters.find((f) => f.slug === slug)!;

describe("search", () => {
  it("ignores accents and case", () => {
    expect(matchesSearch(bySlug("armand"), "BOITE noire")).toBe(true);
    expect(matchesSearch(bySlug("jean-joel-raterarison"), "joel")).toBe(true);
  });
  it("finds people by alias", () => {
    expect(matchesSearch(bySlug("gou"), "gou")).toBe(true);
  });
  it("requires every word to match", () => {
    expect(matchesSearch(bySlug("lalin"), "lalin sambava")).toBe(true);
    expect(matchesSearch(bySlug("lalin"), "lalin toliara")).toBe(false);
  });
  it("treats a blank query as no filter", () => {
    expect(filterFighters(fighters, { search: "   " })).toHaveLength(fighters.length);
  });
});

describe("filters", () => {
  it("combines conditions", () => {
    const result = filterFighters(fighters, { collection: "TRADITIONAL", region: "north-east" });
    expect(result.map((f) => f.slug).sort()).toEqual(["lalin", "mare-bala"]);
  });
  it("never files modern combat athletes under traditional Moraingy", () => {
    for (const f of filterFighters(fighters, { collection: "MODERN_COMBAT" })) {
      expect(f.collections).not.toContain("TRADITIONAL");
      expect(f.disciplines).not.toContain("Moraingy");
    }
  });
});

describe("shareable URLs", () => {
  it("round-trips a full query", () => {
    const query = {
      search: "boîte noire",
      collection: "TRADITIONAL",
      discipline: "Moraingy",
      generation: "CONTEMPORARY",
      region: "extreme-north",
    } as const;
    expect(parseFighterQuery(new URLSearchParams(serializeFighterQuery(query)))).toEqual(query);
  });
  it("drops unknown enum values", () => {
    expect(parseFighterQuery(new URLSearchParams("collection=FAKE&generation=x"))).toEqual({});
  });
});

describe("latest activity", () => {
  it("prefers the most precise recent evidence", () => {
    expect(latestActivity(bySlug("armand"))).toEqual({ kind: "COMPETITION", date: "2025-04-06" });
  });
  it("does not present a media appearance as competition", () => {
    expect(latestActivity(bySlug("rakopakopa")).kind).toBe("MEDIA");
  });
  it("leaves undated records unknown", () => {
    expect(latestActivity(bySlug("serpagnol"))).toEqual({ kind: "UNKNOWN", date: null });
  });
});
