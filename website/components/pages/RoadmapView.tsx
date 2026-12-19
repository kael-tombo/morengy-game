"use client";

import { useLocale } from "@/lib/i18n";
import { formatPartialDate } from "@/lib/localize";
import { PageHeader } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { roadmap } from "@/data/roadmap";

export function RoadmapView() {
  const { t, tx, locale } = useLocale();
  return (
    <>
      <PageHeader title={t.roadmap.title} subtitle={t.roadmap.sub} />
      <ol className="shell py-8 md:py-12">
        {roadmap.map((phase) => (
          <li
            key={phase.id}
            className="grid gap-6 border-b border-brand-ivory/20 py-10 last:border-b-0 md:grid-cols-[4fr_8fr]"
          >
            <div>
              <p className="text-brand-stone">
                {phase.window
                  .split(" / ")
                  .map((d) => formatPartialDate(d, locale))
                  .join(" – ")}
              </p>
              <h2 className="mt-1 text-3xl uppercase">{tx(phase.title)}</h2>
              <StatusPill status={phase.status} className="mt-3" />
            </div>
            <div className="max-w-content">
              <ul className="space-y-2 text-lg">
                {phase.goals.map((goal) => (
                  <li key={goal.en}>{tx(goal)}</li>
                ))}
              </ul>
              {phase.evidence && (
                <p className="mt-5 border-l-2 border-brand-gold pl-4 text-brand-ivory/85">
                  {tx(phase.evidence)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
