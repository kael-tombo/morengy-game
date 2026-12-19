import { readFileSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { insert, values } from "@/lib/forms/neon";
import { configuredStore, waitlistStore, type Submission } from "@/lib/forms/store";

/** A real PostgreSQL in memory, so the schema, the statement and the permissions are all exercised. */
const db = new PGlite();
const message = (letter: string, data: Submission["data"]): Submission => ({
  id: letter.repeat(32),
  kind: "contribution",
  receivedAt: "2026-12-19T10:00:00.000Z",
  data,
});
const lead = { link: "", description: "Synthetic lead'; drop table submissions;--", region: "diana", subject: "O'Test", email: "" };

beforeAll(async () => {
  await db.exec(readFileSync(path.resolve(import.meta.dirname, "../../db/schema.sql"), "utf8"));
}, 60_000);
afterAll(() => db.close());

describe("the Neon schema", () => {
  it("accepts a message once, as the website's own role", async () => {
    await db.exec("set role site_forms");
    await db.query(insert, values(message("a", lead)));
    await db.query(insert, values(message("a", lead)));
    await db.exec("reset role");
    const { rows } = await db.query("select reference, message, fighter_or_event, status from inbox");
    expect(rows).toEqual([
      { reference: "aaaaaaaa", message: lead.description, fighter_or_event: "O'Test", status: "new" },
    ]);
  });

  it("never lets the website read, change or delete messages", async () => {
    await db.exec("set role site_forms");
    for (const statement of [
      "select * from submissions",
      "select * from inbox",
      "update submissions set status = 'done'",
      "delete from submissions",
      "drop table submissions",
      "create table extra (id int)",
    ]) {
      await expect(db.query(statement), statement).rejects.toThrow(/permission denied|must be owner/);
    }
    await db.exec("reset role");
  });

  it("refuses a waitlist address", async () => {
    await expect(db.query(insert, values({ ...message("b", {}), kind: "waitlist" }))).rejects.toThrow(/check constraint/);
  });
});

describe("choosing Neon", () => {
  const url = "postgresql://site_forms:synthetic@ep-test.eu-central-1.aws.neon.tech/neondb";
  it("needs a connection string and keeps the waitlist closed", () => {
    expect(configuredStore({ FORM_STORE: "neon" })).toBeNull();
    expect(configuredStore({ FORM_STORE: "neon", FORM_DATABASE_URL: "https://neon.tech" })).toBeNull();
    expect(configuredStore({ FORM_STORE: "neon", FORM_DATABASE_URL: url })).not.toBeNull();
    expect(waitlistStore({ FORM_STORE: "neon", FORM_DATABASE_URL: url })).toBeNull();
    expect(waitlistStore({ FORM_STORE: "file" })).not.toBeNull();
  });
});
