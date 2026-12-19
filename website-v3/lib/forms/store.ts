import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { neonStore } from "./neon";

export type Kind = "waitlist" | "contact" | "contribution";
export type Submission = { id: string; kind: Kind; receivedAt: string; data: Record<string, unknown> };

/** Resolves only once the submission is durably accepted; rejects otherwise. */
export type Store = { save(submission: Submission): Promise<void> };

export class StoreUnavailable extends Error {}

function fileStore(directory: string): Store {
  return {
    async save(submission) {
      await mkdir(directory, { recursive: true });
      const file = path.join(directory, `${submission.kind}.jsonl`);
      const existing = await readFile(file, "utf8").catch(() => "");
      if (existing.includes(`"id":"${submission.id}"`)) return;
      await appendFile(file, `${JSON.stringify(submission)}\n`, "utf8");
    },
  };
}

function webhookStore(url: string, secret: string): Store {
  return {
    async save(submission) {
      const response = await fetch(url, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(8000),
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${secret}`,
          "idempotency-key": submission.id,
        },
        body: JSON.stringify(submission),
      }).catch(() => null);
      if (!response?.ok) throw new StoreUnavailable();
    },
  };
}

/** Returns null when nothing is configured. Callers must then refuse the form. */
export function configuredStore(env: Record<string, string | undefined> = process.env): Store | null {
  if (env.FORM_STORE === "file" && env.SITE_STAGE !== "production") {
    return fileStore(env.FORM_FILE_DIR || ".data");
  }
  if (
    env.FORM_STORE === "webhook" &&
    env.FORM_WEBHOOK_URL?.startsWith("https://") &&
    env.FORM_WEBHOOK_SECRET
  ) {
    return webhookStore(env.FORM_WEBHOOK_URL, env.FORM_WEBHOOK_SECRET);
  }
  if (env.FORM_STORE === "neon" && /^postgres(ql)?:\/\/\S+$/.test(env.FORM_DATABASE_URL ?? "")) {
    return neonStore(env.FORM_DATABASE_URL!);
  }
  return null;
}

/** The waitlist also needs confirmation and unsubscribe emails, which a database cannot send. */
export const waitlistStore = (env: Record<string, string | undefined> = process.env): Store | null =>
  env.FORM_STORE === "neon" ? null : configuredStore(env);

/** Same person, same form, same message: same id. That makes retries harmless. */
export function submissionId(kind: Kind, ...parts: string[]): string {
  return createHash("sha256").update([kind, ...parts].join("\u0000")).digest("hex").slice(0, 32);
}
