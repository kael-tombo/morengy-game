/** Form validation and hand-off links. Nothing here sends anything itself. */

export interface FieldRule {
  required?: boolean;
  max: number;
}
export type FieldError = "REQUIRED" | "TOO_LONG";

export function validateFields<K extends string>(
  values: Record<K, string>,
  rules: Record<K, FieldRule>
): Partial<Record<K, FieldError>> {
  const errors: Partial<Record<K, FieldError>> = {};
  for (const key of Object.keys(rules) as K[]) {
    const value = values[key].trim();
    if (rules[key].required && !value) errors[key] = "REQUIRED";
    else if (value.length > rules[key].max) errors[key] = "TOO_LONG";
  }
  return errors;
}

/** Plain-text message from labelled answers; blank answers are omitted. */
export function formatMessage(rows: [label: string, value: string][]): string {
  return rows
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}:\n${value.trim()}`)
    .join("\n\n");
}

export interface Handoff {
  channel: "EMAIL" | "PUBLIC_ISSUE";
  url: string;
}

/**
 * Where a completed form goes: an email draft when a project mailbox is
 * configured, otherwise a prefilled issue on the PUBLIC tracker.
 */
export function buildHandoff(
  subject: string,
  body: string,
  { email, repository }: { email: string; repository: string }
): Handoff {
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);
  return email
    ? { channel: "EMAIL", url: `mailto:${email}?subject=${s}&body=${b}` }
    : {
        channel: "PUBLIC_ISSUE",
        url: `${repository}/issues/new?title=${s}&body=${b}`,
      };
}
