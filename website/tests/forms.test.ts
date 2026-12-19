import { describe, expect, it } from "vitest";
import { buildHandoff, formatMessage, validateFields } from "@/domain/forms";
import { formatPartialDate, pickText } from "@/lib/localize";

describe("form validation", () => {
  const rules = { name: { required: true, max: 5 }, note: { max: 3 } };
  it("rejects blank required and overlong answers", () => {
    expect(validateFields({ name: "  ", note: "long" }, rules)).toEqual({
      name: "REQUIRED",
      note: "TOO_LONG",
    });
  });
  it("accepts valid answers", () => {
    expect(validateFields({ name: "Lalin", note: "" }, rules)).toEqual({});
  });
});

describe("hand-off", () => {
  const repository = "https://github.com/o/r";
  it("uses the public tracker when no mailbox is configured", () => {
    const h = buildHandoff("A & B", "é\nline", { email: "", repository });
    expect(h.channel).toBe("PUBLIC_ISSUE");
    const url = new URL(h.url);
    expect(url.pathname).toBe("/o/r/issues/new");
    expect(url.searchParams.get("title")).toBe("A & B");
    expect(url.searchParams.get("body")).toBe("é\nline");
  });
  it("uses email when a mailbox is configured", () => {
    const h = buildHandoff("Hi", "x", { email: "a@b.mg", repository });
    expect(h).toEqual({ channel: "EMAIL", url: "mailto:a@b.mg?subject=Hi&body=x" });
  });
  it("omits blank answers from the message", () => {
    expect(formatMessage([["Name", " Lalin "], ["Club", ""]])).toBe("Name:\nLalin");
  });
});

describe("localization", () => {
  it("falls back from Malagasy to French to English", () => {
    expect(pickText({ en: "e", fr: "f" }, "mg")).toBe("f");
    expect(pickText({ en: "e" }, "mg")).toBe("e");
    expect(pickText({ en: "e", fr: "f", mg: "m" }, "mg")).toBe("m");
  });
  it("never adds precision to a partial date", () => {
    expect(formatPartialDate("2026", "fr")).toBe("2026");
    expect(formatPartialDate("2025-09", "fr")).toBe("septembre 2025");
    expect(formatPartialDate("2025-04-06", "en")).toBe("6 April 2025");
  });
});
