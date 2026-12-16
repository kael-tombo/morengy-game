import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createLimiter, handleForm } from "@/lib/forms/handler";
import { contactSchema, waitlistSchema } from "@/lib/forms/schema";
import { configuredStore, type Store, type Submission } from "@/lib/forms/store";
import { PRIVACY_VERSION } from "@/lib/forms/constants";

const join = { email: "Tester@Example.com ", locale: "en", privacyVersion: PRIVACY_VERSION, consent: true };
const letter = {
  email: "tester@example.com",
  locale: "fr",
  privacyVersion: PRIVACY_VERSION,
  name: "Testeur Été",
  topic: "correction",
  message: "Synthetic message for tests.",
};

function memory() {
  const saved: Submission[] = [];
  const store: Store = { save: async (submission) => void saved.push(submission) };
  return { saved, store };
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("https://site.test/api/form", {
    method: "POST",
    headers: { origin: "https://site.test", host: "site.test", "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const yes = () => true;
const waitlist = (request: Request, store: Store | null, allow = yes) =>
  handleForm(request, { kind: "waitlist", schema: waitlistSchema, store, allow });
const contact = (request: Request, store: Store | null) =>
  handleForm(request, { kind: "contact", schema: contactSchema, store, allow: yes });

afterEach(() => vi.restoreAllMocks());

describe("handleForm", () => {
  it("stores a valid waitlist request before accepting it", async () => {
    const { saved, store } = memory();
    const response = await waitlist(post(join), store);
    expect(response.status).toBe(202);
    expect(saved[0]?.data).toEqual({
      email: "tester@example.com",
      locale: "en",
      privacyVersion: PRIVACY_VERSION,
      consent: true,
    });
  });

  it("answers identically for a repeated address, with the same id", async () => {
    const { saved, store } = memory();
    const first = await (await waitlist(post(join), store)).text();
    const second = await (await waitlist(post({ ...join, email: "tester@example.com" }), store)).text();
    expect(second).toBe(first);
    expect(saved[1]?.id).toBe(saved[0]?.id);
  });

  it("gives a contact message a reference and never a marketing consent", async () => {
    const { saved, store } = memory();
    const body = await (await contact(post(letter), store)).json();
    expect(body.reference).toBe(saved[0]?.id.slice(0, 8));
    expect(saved[0]?.data).not.toHaveProperty("consent");
  });

  it("returns 503 without a store", async () => {
    expect((await waitlist(post(join), null)).status).toBe(503);
  });

  it("returns 503 when the store fails and logs no personal data", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const broken: Store = { save: () => Promise.reject(new Error("tester@example.com")) };
    expect((await waitlist(post(join), broken)).status).toBe(503);
    expect(JSON.stringify(log.mock.calls)).not.toContain("tester");
  });

  it.each<[number, unknown, Record<string, string>]>([
    [400, { ...join, consent: false }, {}],
    [400, { ...join, consent: undefined }, {}],
    [400, { ...join, email: "nope" }, {}],
    [400, { ...join, locale: "xx" }, {}],
    [400, { ...join, extra: 1 }, {}],
    [400, "{not json", {}],
    [403, join, { origin: "https://evil.test" }],
    [403, join, { origin: "null" }],
    [413, { ...join, email: "a".repeat(17 * 1024) }, {}],
    [415, join, { "content-type": "text/plain" }],
  ])("returns %i for a bad request", async (status, body, headers) => {
    const { saved, store } = memory();
    expect((await waitlist(post(body, headers), store)).status).toBe(status);
    expect(saved).toEqual([]);
  });

  it("names the invalid contact fields", async () => {
    const { store } = memory();
    const body = await (await contact(post({ ...letter, name: " ", message: "short" }), store)).json();
    expect(body.fields.sort()).toEqual(["message", "name"]);
  });

  it("discards a filled honeypot without storing it", async () => {
    const { saved, store } = memory();
    expect((await waitlist(post({ ...join, website: "spam" }), store)).status).toBe(202);
    expect(saved).toEqual([]);
  });

  it("limits repeated attempts and recovers after the window", async () => {
    let now = 0;
    const allow = createLimiter(() => now);
    expect(Array.from({ length: 6 }, () => allow("a"))).toEqual([true, true, true, true, true, false]);
    expect(allow("b")).toBe(true);
    now = 10 * 60 * 1000 + 1;
    expect(allow("a")).toBe(true);
    const { store } = memory();
    expect((await waitlist(post(join), store, () => false)).status).toBe(429);
  });
});

describe("configuredStore", () => {
  it("is off by default, when incomplete, and for local files in production", () => {
    expect(configuredStore({})).toBeNull();
    expect(configuredStore({ FORM_STORE: "webhook", FORM_WEBHOOK_URL: "https://x.test" })).toBeNull();
    expect(
      configuredStore({ FORM_STORE: "webhook", FORM_WEBHOOK_URL: "http://x.test", FORM_WEBHOOK_SECRET: "s" }),
    ).toBeNull();
    expect(configuredStore({ FORM_STORE: "file", SITE_STAGE: "production" })).toBeNull();
  });

  it("writes each submission once to the development file", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "moraingy-"));
    const store = configuredStore({ FORM_STORE: "file", FORM_FILE_DIR: dir })!;
    const item: Submission = { id: "abc", kind: "contact", receivedAt: "now", data: {} };
    await store.save(item);
    await store.save(item);
    const lines = (await readFile(path.join(dir, "contact.jsonl"), "utf8")).trim().split("\n");
    expect(lines).toHaveLength(1);
    await rm(dir, { recursive: true });
  });

  it("sends to the provider and rejects on anything but success", async () => {
    const fetcher = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response(null, { status: 200 }));
    const store = configuredStore({
      FORM_STORE: "webhook",
      FORM_WEBHOOK_URL: "https://x.test/in",
      FORM_WEBHOOK_SECRET: "s",
    })!;
    const item: Submission = { id: "abc", kind: "waitlist", receivedAt: "now", data: {} };
    await store.save(item);
    expect(new Headers(fetcher.mock.calls[0]![1]!.headers).get("idempotency-key")).toBe("abc");
    fetcher.mockResolvedValueOnce(new Response(null, { status: 500 }));
    await expect(store.save(item)).rejects.toThrow();
    fetcher.mockRejectedValueOnce(new Error("network"));
    await expect(store.save(item)).rejects.toThrow();
  });
});
