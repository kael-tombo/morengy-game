import {
  FEATURE_STATUS_LABELS,
  PHASE_STATUS_LABELS,
  type FeatureStatus,
  type PhaseStatus,
} from "@/lib/brand";

const featureStyles: Record<FeatureStatus, string> = {
  available: "bg-moraingy-forest/15 text-moraingy-ivory border-moraingy-forest",
  "in-development": "bg-moraingy-gold/15 text-moraingy-gold border-moraingy-gold",
  prototype: "bg-moraingy-bronze/20 text-moraingy-ivory/90 border-moraingy-bronze",
  planned: "bg-moraingy-stone/15 text-moraingy-stone border-moraingy-stone",
  "long-term": "bg-moraingy-stone/10 text-moraingy-stone/80 border-moraingy-stone/50",
};

const phaseStyles: Record<PhaseStatus, string> = {
  proposed: "bg-moraingy-stone/15 text-moraingy-stone border-moraingy-stone",
  "in-development": "bg-moraingy-gold/15 text-moraingy-gold border-moraingy-gold",
  "under-validation": "bg-moraingy-bronze/20 text-moraingy-ivory/90 border-moraingy-bronze",
  completed: "bg-moraingy-forest/15 text-moraingy-ivory border-moraingy-forest",
  deferred: "bg-moraingy-stone/10 text-moraingy-stone/70 border-moraingy-stone/50",
};

const base =
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider";

export function FeatureStatusBadge({ status }: { status: FeatureStatus }) {
  return (
    <span className={`${base} ${featureStyles[status]}`}>
      {FEATURE_STATUS_LABELS[status]}
    </span>
  );
}

export function PhaseStatusBadge({ status }: { status: PhaseStatus }) {
  return (
    <span className={`${base} ${phaseStyles[status]}`}>
      {PHASE_STATUS_LABELS[status]}
    </span>
  );
}

export function ConceptLabel() {
  return (
    <span
      className={`${base} border-moraingy-gold/60 bg-moraingy-deep/80 text-moraingy-gold`}
    >
      Concept art
    </span>
  );
}
