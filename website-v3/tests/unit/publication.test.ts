import { describe, expect, it } from "vitest";
import { mayBecomePlayable, projectLegacy, type LegacyRecord } from "@/lib/publication";

const today = "2026-12-18";

/** Entirely synthetic. Not a real person. */
const complete: LegacyRecord = {
  slug: "synthetic-person",
  name: "Synthetic Person",
  era: "contemporary",
  region: "Test region",
  editorial: "approved",
  reviewedAt: "2026-12-01",
  contested: false,
  biography: [{ locale: "en", text: "Synthetic biography.", approved: true }],
  sources: [{ citation: "Synthetic source", url: "https://example.com/source", accepted: true }],
  grants: [{ purpose: "biography", status: "granted", expiresAt: null }],
  lastDocumentedEvent: "2026-06-01",
};
const grant = (over: Partial<LegacyRecord["grants"][number]>) => ({
  ...complete,
  grants: [{ ...complete.grants[0]!, ...over }],
});

describe("projectLegacy", () => {
  it("publishes a record that passes every check", () => {
    expect(projectLegacy(complete, "en", today)).toMatchObject({
      slug: "synthetic-person",
      activity: { state: "confirmed", eventDate: "2026-06-01" },
    });
  });

  it.each<[string, unknown]>([
    ["a draft", { ...complete, editorial: "draft" }],
    ["a withdrawn record", { ...complete, editorial: "withdrawn" }],
    ["a contested record", { ...complete, contested: true }],
    ["a review dated in the future", { ...complete, reviewedAt: "2027-01-01" }],
    ["no accepted source", { ...complete, sources: [{ ...complete.sources[0]!, accepted: false }] }],
    ["no sources", { ...complete, sources: [] }],
    ["an unapproved biography", { ...complete, biography: [{ ...complete.biography[0]!, approved: false }] }],
    ["no permission", { ...complete, grants: [] }],
    ["a pending permission", grant({ status: "pending" })],
    ["a revoked permission", grant({ status: "revoked" })],
    ["an expired permission", grant({ expiresAt: "2026-12-17" })],
    ["a permission for another purpose", grant({ purpose: "marketing" })],
    ["an unknown field", { ...complete, privateNote: "must never pass" }],
    ["a malformed record", { name: "Synthetic Person" }],
    ["nothing", null],
  ])("refuses %s", (_, record) => {
    expect(projectLegacy(record, "en", today)).toBeNull();
  });

  it("refuses when one of two permissions for the same purpose is revoked", () => {
    const record = {
      ...complete,
      grants: [complete.grants[0]!, { ...complete.grants[0]!, status: "revoked" }],
    };
    expect(projectLegacy(record, "en", today)).toBeNull();
  });

  it("does not fall back to another language", () => {
    expect(projectLegacy(complete, "fr", today)).toBeNull();
  });

  it.each([null, "2025-11-01", "2026-12-31"])("reports unknown activity for event %s", (event) => {
    const profile = projectLegacy({ ...complete, lastDocumentedEvent: event }, "en", today);
    expect(profile?.activity).toEqual({ state: "unknown" });
  });

  it("exposes no permission or editorial detail", () => {
    const text = JSON.stringify(projectLegacy(complete, "en", today));
    expect(text).not.toMatch(/grant|editorial|contested|accepted/);
  });
});

describe("mayBecomePlayable", () => {
  it("does not follow from a biography permission", () => {
    expect(mayBecomePlayable(complete, today)).toBe(false);
  });
  it("needs both the playable and the likeness permission", () => {
    const playable = { purpose: "playable", status: "granted", expiresAt: null } as const;
    const likeness = { ...playable, purpose: "likeness" } as const;
    expect(mayBecomePlayable({ ...complete, grants: [playable] }, today)).toBe(false);
    expect(mayBecomePlayable({ ...complete, grants: [playable, likeness] }, today)).toBe(true);
  });
});
