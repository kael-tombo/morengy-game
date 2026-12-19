import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { arenas, findArena } from "@/content/arenas";
import { en } from "@/content/copy/en";
import { fr } from "@/content/copy/fr";
import { devlog } from "@/content/devlog";
import { characters } from "@/content/fighters";
import { loop, modes, platforms } from "@/content/game";
import { publishedLegacy } from "@/content/legacy";
import { activityOf, register, sources } from "@/content/register";
import { allAssets } from "@/lib/assets";
import { releaseBlockers } from "@/scripts/release-check.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const features = [...loop, ...modes];

describe("truthfulness", () => {
  it("claims no playtest or availability without a build", () => {
    for (const feature of features) {
      if (feature.status === "playtest" || feature.status === "available") {
        expect(feature.buildId).toBeTruthy();
      }
    }
  });

  it("links a store only for an available platform", () => {
    for (const platform of platforms) {
      if (platform.storeUrl) expect(platform.status).toBe("available");
    }
  });

  it("points every status, preset and bindings link at a file that exists", () => {
    const sources = [
      ...features.flatMap((feature) => ("source" in feature ? [feature.source] : [])),
      ...characters.map((character) => character.source),
    ];
    for (const source of sources) {
      const file = path.join(root, "..", decodeURIComponent(source.split("/blob/main/")[1]!));
      expect(existsSync(file), file).toBe(true);
    }
  });

  it("keeps the quoted combat numbers in step with the game code", () => {
    const code = readFileSync(path.join(root, "../Unity/Assets/Scripts/Combat/CombatSystem.cs"), "utf8");
    expect(code).toContain("perfectBlockWindow = 0.2f");
    expect(code).toContain("comboWindow = 0.5f");
    expect(code).toContain("blockDamageReduction = 0.5f");
  });

  it("publishes no full legacy story today", () => {
    expect(publishedLegacy("en")).toEqual([]);
    expect(publishedLegacy("fr")).toEqual([]);
  });

  it("keeps held-back research names and the previous site's entries out of the content", () => {
    const bible = readFileSync(path.join(root, "../Docs/Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md"), "utf8");
    const rows = bible.split("## Roster research register")[1]!.split("## Design pillars")[0]!
      .split("\n")
      .filter((line) => line.startsWith("| ") && !line.startsWith("| Name"))
      .map((line) => line.split("|")[1]!.trim());
    // Same people, spelled as in the cited article rather than the research notes.
    const renamed = ["Tsinjofiniavana Rakotomaria (Gou)", "Setratiana Bienvenu", "Eric Vazah (Roi Sauvage)"];
    const listed = new Set([...register.map((entry) => entry.name), ...renamed]);
    const held = rows.filter((name) => !listed.has(name));
    expect(rows.length).toBe(31);
    expect(held).toHaveLength(5);
    const previous = ["Randriana", "Tsimihanta", "Volamena", "Andriamasy", "Ravaka", "Rabemananjara"];
    const text = ["content", "content/copy"]
      .flatMap((dir) =>
        readdirSync(path.join(root, dir))
          .filter((file) => file.endsWith(".ts"))
          .map((file) => readFileSync(path.join(root, dir, file), "utf8")),
      )
      .join("\n");
    for (const name of [...held, ...previous]) {
      expect(text).not.toMatch(new RegExp(`(?<!\\p{L})${name.replace(/[()]/g, "\\$&")}(?!\\p{L})`, "u"));
    }
  });

  it("lists each real fighter once, dated and sourced, apart from the game roster", () => {
    expect(new Set(register.map((entry) => entry.name)).size).toBe(register.length);
    const roster = characters.flatMap((character) => Object.values(character.name));
    for (const entry of register) {
      expect(entry.date, entry.name).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/);
      expect(entry.date <= "2026-12", entry.name).toBe(true);
      expect(sources[entry.source].url).toMatch(/^https?:\/\//);
      expect(roster).not.toContain(entry.name);
    }
  });

  it("derives activity from dated bouts only", () => {
    expect(activityOf({ kind: "bout", date: "2025-12" }, "2026-12-16")).toBe("active");
    expect(activityOf({ kind: "bout", date: "2025-11" }, "2026-12-16")).toBe("unconfirmed");
    expect(activityOf({ kind: "bout", date: "2026-11" }, "2028-01-01")).toBe("unconfirmed");
    expect(activityOf({ kind: "mention", date: "2026-12" }, "2026-12-16")).toBe("unconfirmed");
    expect(activityOf({ kind: "final", date: "2023-09" }, "2026-12-16")).toBe("retired");
  });
});

describe("integrity", () => {
  it("has unique slugs", () => {
    for (const list of [characters, arenas, devlog]) {
      expect(new Set(list.map((item) => item.slug)).size).toBe(list.length);
    }
  });

  it("gives each character a real arena and fictional status", () => {
    for (const character of characters) {
      expect(findArena(character.arena)).toBeDefined();
      expect(character.kind).toBe("fictional");
    }
  });

  it("orders arenas north to south and the devlog newest first", () => {
    const latitudes = arenas.map((arena) => arena.latitude);
    expect(latitudes).toEqual(latitudes.toSorted((a, b) => a - b));
    const dates = devlog.map((entry) => entry.date);
    expect(dates).toEqual(dates.toSorted().reverse());
  });

  it("has a file for every asset and no unregistered art", () => {
    const registered = allAssets.map((asset) => `${asset.id}.webp`).sort();
    expect(readdirSync(path.join(root, "public/art")).sort()).toEqual(registered);
  });

  it("has the same number of list items in both languages", () => {
    const shape = (value: unknown): unknown =>
      typeof value === "object" && value !== null
        ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
        : typeof value;
    expect(shape(fr)).toEqual(shape(en));
  });
});

describe("releaseBlockers", () => {
  const approved = { note: "x", art: "approved" };
  it("refuses pending approvals, a missing origin and the development store", () => {
    expect(releaseBlockers({ art: "pending" }, {})).toHaveLength(2);
    expect(releaseBlockers(approved, { SITE_URL: "https://example.com", FORM_STORE: "file" })).toHaveLength(1);
  });
  it("refuses to name real people without a private way to reach us", () => {
    const named = { fighterRegister: "approved" };
    const env = { SITE_URL: "https://example.com" };
    expect(releaseBlockers(named, env)).toHaveLength(1);
    expect(releaseBlockers(named, { ...env, FORM_STORE: "webhook" })).toEqual([]);
    expect(releaseBlockers(named, { ...env, FORM_STORE: "neon" })).toEqual([]);
  });
  it("passes once everything is approved", () => {
    expect(releaseBlockers(approved, { SITE_URL: "https://example.com" })).toEqual([]);
  });
});
