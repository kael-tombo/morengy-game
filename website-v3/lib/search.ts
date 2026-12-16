/** Case- and accent-insensitive form used only for matching, never for display. */
export function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function matches(query: string, ...fields: string[]): boolean {
  const haystack = fold(fields.join(" "));
  return fold(query).split(/\s+/).every((word) => haystack.includes(word));
}

/** Reads one query parameter and drops anything outside the allowlist. */
export function oneOf<T extends string>(
  value: string | string[] | undefined,
  allowed: readonly T[],
): T | undefined {
  return allowed.find((option) => option === value);
}
