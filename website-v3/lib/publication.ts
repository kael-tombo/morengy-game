import { z } from "zod";
import type { Locale } from "./i18n";

/**
 * Deny-by-default projection from an editorial record to what a visitor may see.
 * A record reaches the page only when evidence, rights, editorial review and
 * locale review all pass on the day it is rendered. Real records must never be
 * committed to this public repository; tests use synthetic fixtures.
 */
const day = z.iso.date();

const recordSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  era: z.enum(["historical", "contemporary"]),
  region: z.string().min(1).nullable(),
  editorial: z.enum(["draft", "approved", "withdrawn"]),
  reviewedAt: day,
  contested: z.boolean(),
  biography: z.array(
    z.strictObject({ locale: z.enum(["en", "fr"]), text: z.string().min(1), approved: z.boolean() }),
  ),
  sources: z.array(
    z.strictObject({
      citation: z.string().min(1),
      url: z.url({ protocol: /^https$/ }),
      accepted: z.boolean(),
    }),
  ),
  grants: z.array(
    z.strictObject({
      purpose: z.enum(["biography", "likeness", "voice", "playable", "marketing"]),
      status: z.enum(["granted", "pending", "revoked"]),
      expiresAt: day.nullable(),
    }),
  ),
  lastDocumentedEvent: day.nullable(),
});

export type LegacyRecord = z.input<typeof recordSchema>;

export type LegacyProfile = {
  slug: string;
  name: string;
  era: "historical" | "contemporary";
  region: string | null;
  biography: string;
  sources: { citation: string; url: string }[];
  reviewedAt: string;
  activity: { state: "confirmed"; eventDate: string } | { state: "unknown" };
};

type Purpose = LegacyRecord["grants"][number]["purpose"];

function hasGrant(record: LegacyRecord, purpose: Purpose, today: string): boolean {
  const grants = record.grants.filter((grant) => grant.purpose === purpose);
  return (
    grants.length > 0 &&
    grants.every((g) => g.status === "granted" && (g.expiresAt === null || g.expiresAt >= today))
  );
}

export function projectLegacy(input: unknown, locale: Locale, today: string): LegacyProfile | null {
  const parsed = recordSchema.safeParse(input);
  if (!parsed.success) return null;
  const record = parsed.data;
  const biography = record.biography.find((entry) => entry.locale === locale && entry.approved);
  const sources = record.sources.filter((source) => source.accepted);

  if (
    record.editorial !== "approved" ||
    record.contested ||
    record.reviewedAt > today ||
    !biography ||
    sources.length === 0 ||
    !hasGrant(record, "biography", today)
  ) {
    return null;
  }

  const event = record.lastDocumentedEvent;
  const current = event !== null && event.slice(0, 4) === today.slice(0, 4) && event <= today;
  return {
    slug: record.slug,
    name: record.name,
    era: record.era,
    region: record.region,
    biography: biography.text,
    sources: sources.map(({ citation, url }) => ({ citation, url })),
    reviewedAt: record.reviewedAt,
    activity: current ? { state: "confirmed", eventDate: event } : { state: "unknown" },
  };
}

/** A biography permission never implies a game permission. */
export function mayBecomePlayable(input: unknown, today: string): boolean {
  const parsed = recordSchema.safeParse(input);
  return (
    parsed.success &&
    parsed.data.editorial === "approved" &&
    !parsed.data.contested &&
    hasGrant(parsed.data, "playable", today) &&
    hasGrant(parsed.data, "likeness", today)
  );
}
