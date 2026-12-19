"use client";

import { useLocale } from "@/lib/i18n";

/** Marker colour by how real the thing is: green exists, gold in progress. */
function markerClass(status: string): string {
  switch (status) {
    case "AVAILABLE":
    case "PUBLISHED":
    case "COMPLETED":
    case "VERIFIED":
      return "bg-brand-forest";
    case "IN_DEVELOPMENT":
    case "UNDER_VALIDATION":
    case "UNDER_REVIEW":
      return "bg-brand-gold";
    case "DISPUTED":
    case "WITHDRAWN":
      return "bg-brand-red-earth";
    default:
      return "border border-brand-stone";
  }
}

/** Status shown as text with a small square marker; never colour alone. */
export function StatusPill({
  status,
  className = "",
}: {
  status: string;
  className?: string;
}) {
  const { t } = useLocale();
  const labels: Record<string, string> = { ...t.heritage.levels, ...t.status };
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm text-brand-ivory/85 ${className}`}
    >
      <span aria-hidden className={`h-2.5 w-2.5 shrink-0 ${markerClass(status)}`} />
      {labels[status] ?? status}
    </span>
  );
}
