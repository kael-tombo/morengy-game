"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { formatPartialDate } from "@/lib/localize";
import { useNameMorph } from "@/components/motion/useNameMorph";
import { useSlidingRows } from "@/components/motion/useSlidingRows";
import { latestActivity } from "@/domain/fighters";
import type { FighterRecord, LocalizedContent } from "@/types";

const KIND: Record<ReturnType<typeof latestActivity>["kind"], LocalizedContent> = {
  COMPETITION: { en: "Last documented bout", fr: "Dernier combat documenté" },
  MEDIA: { en: "Last media appearance", fr: "Dernière apparition média" },
  OTHER: { en: "Last documented mention", fr: "Dernière mention documentée" },
  UNKNOWN: { en: "Dates unknown", fr: "Dates inconnues" },
};

export function useActivityText() {
  const { locale, tx } = useLocale();
  return (fighter: FighterRecord) => {
    const { kind, date } = latestActivity(fighter);
    return { label: tx(KIND[kind]), date: date && formatPartialDate(date, locale) };
  };
}

/** Fighters as a fight-card style ledger: the names carry the page. */
export function FighterLedger({
  fighters,
  active,
  onActive,
}: {
  fighters: FighterRecord[];
  /** Slug pointed at, shared with the map beside the register. */
  active?: string | null;
  onActive?: (slug: string | null) => void;
}) {
  const activityText = useActivityText();
  const morph = useNameMorph();
  const list = useRef<HTMLUListElement>(null);
  useSlidingRows(list, fighters.map((f) => f.slug).join());
  return (
    <ul ref={list} className="relative border-t border-brand-ivory/20">
      {fighters.map((fighter, i) => {
        const activity = activityText(fighter);
        const { club, regionLabel } = fighter.origin;
        // Club names often already contain the town ("Scorpion Nosy Be").
        const place = [club, club?.includes(regionLabel ?? "") ? null : regionLabel]
          .filter(Boolean)
          .join(", ");
        return (
          <li
            key={fighter.id}
            data-row={fighter.slug}
            className={`border-b border-brand-ivory/20 ${onActive ? "row-enter" : ""}`}
            style={{ "--i": Math.min(i, 12) } as CSSProperties}
          >
            <Link
              href={`/fighters/${fighter.slug}`}
              onClick={(e) => morph(e, fighter.slug)}
              onMouseEnter={() => onActive?.(fighter.slug)}
              onMouseLeave={() => onActive?.(null)}
              onFocus={() => onActive?.(fighter.slug)}
              onBlur={() => onActive?.(null)}
              className="row-rule group grid gap-x-6 gap-y-1 py-5 md:grid-cols-12 md:items-baseline"
            >
              <span
                className={`font-display text-2xl uppercase leading-tight group-hover:text-brand-gold md:col-span-5 md:text-3xl ${
                  active === fighter.slug ? "text-brand-gold" : "text-brand-ivory"
                }`}
              >
                <span data-travels className="inline-block">
                  {fighter.displayName}
                </span>
                {fighter.aliases.length > 0 && (
                  <span className="ml-3 font-serif text-lg normal-case italic text-brand-stone">
                    {fighter.aliases.join(", ")}
                  </span>
                )}
              </span>
              <span className="text-brand-ivory/85 md:col-span-2">
                {fighter.disciplines.join(", ")}
              </span>
              <span className={`text-brand-ivory/85 md:col-span-2 ${place ? "" : "hidden md:block"}`}>
                {place}
              </span>
              <span className="text-brand-stone md:col-span-3 md:text-right">
                {activity.label}
                {activity.date && (
                  <>
                    {" "}
                    <span className="whitespace-nowrap text-brand-ivory/85">{activity.date}</span>
                  </>
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
