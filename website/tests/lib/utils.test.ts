import { describe, it, expect } from "vitest";
import {
  normalizeText,
  matchesSearch,
  slugify,
  isValidSlug,
  formatDate,
} from "@/lib/utils";

describe("normalizeText", () => {
  it("lowercases input", () => {
    expect(normalizeText("MORAINGY")).toBe("moraingy");
  });

  it("strips diacritics (accent-insensitive matching)", () => {
    expect(normalizeText("Tsinjofiniavana")).toBe("tsinjofiniavana");
    expect(normalizeText("RAKOPAKOPA")).toBe("rakopakopa");
    expect(normalizeText("Antsirañana")).toBe("antsiranana");
  });

  it("trims whitespace", () => {
    expect(normalizeText("  Morengy  ")).toBe("morengy");
  });
});

describe("matchesSearch", () => {
  it("matches empty query against anything", () => {
    expect(matchesSearch("", "anything")).toBe(true);
  });

  it("matches accented names with unaccented query", () => {
    expect(matchesSearch("gou", "Tsinjofiniavana Rakotomaria")).toBe(false);
    expect(matchesSearch("rakotomaria", "Tsinjofiniavana Rakotomaria")).toBe(true);
    expect(matchesSearch("TSINJO", "Tsinjofiniavana Rakotomaria")).toBe(true);
  });

  it("matches across multiple fields", () => {
    expect(
      matchesSearch(
        "antsiranana",
        "Rivo",
        "The North Wind",
        "Extreme North",
        "Fictional coastal town"
      )
    ).toBe(false);
    expect(
      matchesSearch("north wind", "Rivo", "The North Wind", "Extreme North")
    ).toBe(true);
  });
});

describe("slugify / isValidSlug", () => {
  it("produces stable slugs", () => {
    expect(slugify("Rivo, the North Wind!")).toBe("rivo-the-north-wind");
    expect(slugify("  Moraingy  ")).toBe("moraingy");
  });

  it("validates slugs used in routes", () => {
    expect(isValidSlug("rivo-the-north-wind")).toBe(true);
    expect(isValidSlug("Not A Slug")).toBe(false);
    expect(isValidSlug(undefined)).toBe(false);
    expect(isValidSlug("../../etc")).toBe(false);
  });
});

describe("formatDate", () => {
  it("formats ISO dates", () => {
    expect(formatDate("2026-12-18")).toBe("December 18, 2026");
  });

  it("returns the raw value for invalid dates instead of throwing", () => {
    expect(formatDate("not-a-date")).toBe("not-a-date");
  });
});
