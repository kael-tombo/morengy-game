import type { FeatureStatus } from "@/lib/brand";
import { FeatureStatusBadge } from "@/components/ui/StatusBadge";

interface FeatureStatusCardProps {
  title: string;
  description: string;
  status: FeatureStatus;
  statusNote?: string;
  icon?: React.ReactNode;
}

/** Game feature card with an explicit, evidence-driven status. */
export function FeatureStatusCard({
  title,
  description,
  status,
  statusNote,
  icon,
}: FeatureStatusCardProps) {
  return (
    <article className="card card-hover p-6">
      {icon && (
        <div aria-hidden className="mb-4 text-moraingy-gold">
          {icon}
        </div>
      )}
      <div className="mb-3">
        <FeatureStatusBadge status={status} />
      </div>
      <h3 className="text-lg font-semibold text-moraingy-ivory">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
        {description}
      </p>
      {statusNote && (
        <p className="mt-3 text-xs italic text-moraingy-stone">{statusNote}</p>
      )}
    </article>
  );
}
