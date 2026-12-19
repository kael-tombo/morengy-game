import { createHash, randomBytes } from "node:crypto";
import type { z } from "zod";
import { submissionId, type Kind, type Store } from "./store";

const MAX_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/** Per-process limiter. Keys are salted hashes, kept in memory for ten minutes. */
export function createLimiter(now: () => number = Date.now) {
  const salt = randomBytes(16);
  const hits = new Map<string, number[]>();
  return (address: string): boolean => {
    const cutoff = now() - WINDOW_MS;
    for (const [key, times] of hits) if (times.at(-1)! <= cutoff) hits.delete(key);
    const key = createHash("sha256").update(salt).update(address).digest("hex");
    const recent = (hits.get(key) ?? []).filter((time) => time > cutoff);
    if (recent.length >= MAX_PER_WINDOW) return false;
    hits.set(key, [...recent, now()]);
    return true;
  };
}

async function readLimited(request: Request): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || !URL.canParse(origin)) return false;
  return new URL(origin).host === host;
}

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

/** The fields that make two submissions the same one. */
const identity: Record<Kind, string[]> = {
  waitlist: ["email"],
  contact: ["email", "topic", "message"],
  contribution: ["link", "description", "region", "subject", "when", "email"],
};

type Options = {
  kind: Kind;
  schema: z.ZodType<{ website: string } & Record<string, unknown>>;
  store: Store | null;
  allow: (address: string) => boolean;
};

/** Accepts a form only when it has been durably stored. Never logs its content. */
export async function handleForm(request: Request, { kind, schema, store, allow }: Options) {
  if (!store) return reply(503, { error: "unavailable" });
  if (!sameOrigin(request)) return reply(403, { error: "forbidden" });
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, { error: "invalid" });
  }
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(address)) return reply(429, { error: "busy" });

  const body = await readLimited(request);
  if (body === null) return reply(413, { error: "invalid" });
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return reply(400, { error: "invalid" });
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((issue) => String(issue.path[0] ?? "")))];
    return reply(400, { error: "invalid", fields: fields.filter(Boolean) });
  }

  const { website, ...data } = parsed.data;
  const id = submissionId(kind, ...identity[kind].map((field) => String(data[field])));
  if (website) return reply(202, { accepted: true });

  try {
    await store.save({ id, kind, receivedAt: new Date().toISOString(), data });
  } catch {
    console.error(`form ${kind}: store rejected the submission`);
    return reply(503, { error: "unavailable" });
  }
  // The waitlist answer is identical for new and known addresses.
  return reply(202, kind === "waitlist" ? { accepted: true } : { accepted: true, reference: id.slice(0, 8) });
}
