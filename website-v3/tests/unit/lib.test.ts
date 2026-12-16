import { describe, expect, it } from "vitest";
import { chalkRing } from "@/lib/chalk";
import { href, splitPath } from "@/lib/i18n";
import { fold, matches, oneOf } from "@/lib/search";

describe("locale paths", () => {
  it.each([
    ["/", "en", "/"],
    ["/fighters", "en", "/fighters"],
    ["/fr", "fr", "/"],
    ["/fr/fighters/diego-warrior", "fr", "/fighters/diego-warrior"],
    ["/french", "en", "/french"],
  ] as const)("splits and rebuilds %s", (pathname, locale, path) => {
    expect(splitPath(pathname)).toEqual({ locale, path });
    expect(href(locale, path)).toBe(pathname);
  });
});

it("reads the rewritten English path like the public one", () => {
  expect(splitPath("/en")).toEqual({ locale: "en", path: "/" });
  expect(splitPath("/en/arenas")).toEqual({ locale: "en", path: "/arenas" });
});

describe("search", () => {
  it("ignores case and accents, decomposed or not", () => {
    expect(fold("Vétéran")).toBe("veteran");
    expect(matches("VETERAN nord", "Vétéran de Mahajanga", "nord-ouest")).toBe(true);
    expect(matches("ve\u0301te\u0301ran", "Vétéran")).toBe(true);
    expect(matches("sud", "Vétéran")).toBe(false);
    expect(matches("", "anything")).toBe(true);
  });
  it("drops values outside the allowlist", () => {
    expect(oneOf("speed", ["speed", "power"])).toBe("speed");
    expect(oneOf("<script>", ["speed"])).toBeUndefined();
    expect(oneOf(["speed", "power"], ["speed"])).toBeUndefined();
  });
});

describe("chalkRing", () => {
  it("is deterministic, so server and browser render the same line", () => {
    const ring = { cx: 50, cy: 50, rx: 40, seed: 3 };
    expect(chalkRing(ring)).toBe(chalkRing(ring));
    expect(chalkRing(ring)).not.toContain("NaN");
  });
});
