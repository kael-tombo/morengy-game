import type { FighterRecord, RegionRecord } from "@/types";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Publication rules (CONTENT_ARCHITECTURE.md):
 * - A public fighter record must be publishable and carry at least one
 *   source reference (cultural governance: no invented records).
 * - Research candidates must not carry game character data.
 * - Real persons must never carry balanced gameplay attributes.
 */
export function validateFighterRecord(f: FighterRecord): ValidationResult {
  const errors: string[] = [];

  if (!f.slug || !/^[a-z0-9-]+$/.test(f.slug)) {
    errors.push(`${f.id}: invalid slug`);
  }
  if (!f.displayName.trim()) errors.push(`${f.id}: missing display name`);
  if (!f.summary.en.trim()) errors.push(`${f.id}: missing English summary`);
  if (f.sourceReferences.length === 0) {
    errors.push(`${f.id}: no source references`);
  }
  if (f.publishable && f.editorialStatus === "WITHDRAWN") {
    errors.push(`${f.id}: withdrawn record marked publishable`);
  }
  if (f.gameCharacter) {
    errors.push(`${f.id}: game character data on a non-licensed record`);
  }
  return { valid: errors.length === 0, errors };
}

export function validateRegionRecord(r: RegionRecord): ValidationResult {
  const errors: string[] = [];
  if (!r.slug || !/^[a-z0-9-]+$/.test(r.slug)) {
    errors.push(`${r.id}: invalid slug`);
  }
  if (!r.intro.en.trim()) errors.push(`${r.id}: missing English intro`);
  if (r.researchGaps.length === 0) {
    errors.push(`${r.id}: research gaps must be stated explicitly`);
  }
  return { valid: errors.length === 0, errors };
}

/** Validation gate used by pages: render only valid, publishable records. */
export function publicFighters(records: FighterRecord[]): FighterRecord[] {
  return records.filter((f) => f.publishable && validateFighterRecord(f).valid);
}
