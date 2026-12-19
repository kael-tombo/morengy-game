"use client";

import type { CSSProperties } from "react";
import { useLocale } from "@/lib/i18n";
import { recordParts, type RecordPart } from "@/domain/fighters";
import { sources } from "@/data/sources";
import type { FighterRecord, LocalizedContent } from "@/types";

const LABELS: Record<RecordPart, LocalizedContent> = {
  name: { en: "A reported name", fr: "Un nom rapporté" },
  place: { en: "A place", fr: "Un lieu" },
  club: { en: "A club or group", fr: "Un club ou un groupe" },
  date: { en: "A dated event", fr: "Un événement daté" },
  source: { en: "A source we have read", fr: "Une source que nous avons lue" },
  permission: { en: "The fighter's permission", fr: "L'accord du combattant ou de la combattante" },
};

/** The circle closes as a record fills. Empty parts are our own gaps. */
export function RecordRing({ fighter }: { fighter: FighterRecord }) {
  const { tx } = useLocale();
  const parts = recordParts(fighter, (id) => sources[id]?.verificationStatus === "VERIFIED_ACTIVE");
  const known = parts.filter((p) => p.known).length;
  const share = 1 / parts.length;
  const missing = tx({ en: "missing", fr: "manquant" });

  return (
    <section>
      <h2 className="text-2xl uppercase md:text-3xl">
        {tx({ en: "What we know so far", fr: "Ce que nous savons" })}
      </h2>
      <div data-reveal className="mt-6 grid items-center gap-8 sm:grid-cols-[12rem_1fr] sm:gap-12">
        <svg viewBox="0 0 200 200" aria-hidden className="h-auto w-44 sm:w-full">
          <g transform="rotate(-90 100 100)" fill="none" strokeWidth={14}>
            {parts.map(({ part, known: has }, i) => {
              const arc = {
                cx: 100,
                cy: 100,
                r: 84,
                pathLength: 1,
                transform: `rotate(${i * share * 360} 100 100)`,
              };
              return (
                <g key={part}>
                  <circle {...arc} stroke="#2B342E" strokeDasharray={`${share - 0.025} 1`} />
                  {has && (
                    <circle
                      {...arc}
                      className="ring-part stroke-brand-gold"
                      style={{ "--i": i, "--share": share - 0.025 } as CSSProperties}
                    />
                  )}
                </g>
              );
            })}
          </g>
          <text x={100} y={116} textAnchor="middle" className="fill-brand-ivory font-display text-[46px]">
            {known}/{parts.length}
          </text>
        </svg>
        <div>
          <ul className="grid gap-x-6 gap-y-2 text-lg md:grid-cols-2">
            {parts.map(({ part, known: has }) => (
              <li key={part} className={`flex items-baseline gap-3 ${has ? "" : "text-brand-stone"}`}>
                <span
                  aria-hidden
                  className={`h-2.5 w-2.5 shrink-0 ${has ? "bg-brand-gold" : "border border-brand-stone"}`}
                />
                <span>
                  {tx(LABELS[part])}
                  {!has && <span className="sr-only"> ({missing})</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-content text-brand-stone">
            {tx({
              en: "An empty part is a gap in our work. It says nothing about the fighter.",
              fr: "Une partie vide est une lacune de notre travail. Elle ne dit rien de la personne.",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
