"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n";
import { arenas } from "@/data/arenas";
import type { LocalizedContent } from "@/types";
import { Landscape, type Light } from "./Landscape";

const STOPS: { slug: string; light: Light; name: LocalizedContent }[] = [
  { slug: "antsiranana-harbor", light: "dawn", name: { en: "Harbour", fr: "Le port" } },
  { slug: "menabe-baobabs", light: "dusk", name: { en: "Baobabs", fr: "Les baobabs" } },
  { slug: "androy-spiny-forest", light: "midday", name: { en: "Spiny forest", fr: "La forêt épineuse" } },
  { slug: "taolagnaro-anosy", light: "dawn", name: { en: "Mountains", fr: "Les montagnes" } },
  { slug: "fianarantsoa-highlands", light: "midday", name: { en: "Highlands", fr: "Les hautes terres" } },
  { slug: "antananarivo-championship", light: "night", name: { en: "The final", fr: "La finale" } },
];

/** Travel between proposed arenas: the light turns and the land rises. */
export function Journey() {
  const { tx } = useLocale();
  const [stop, setStop] = useState(1);
  const [moved, setMoved] = useState(false);
  const { slug, light } = STOPS[stop];
  const arena = arenas.find((a) => a.slug === slug);
  return (
    <div>
      <div data-reveal className="overflow-hidden">
        <Landscape slug={slug} light={light} enter={moved} />
      </div>
      <div
        role="group"
        aria-label={tx({ en: "Choose a ground", fr: "Choisir un terrain" })}
        className="mt-5 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {STOPS.map(({ name, slug: id }, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={i === stop}
            onClick={() => {
              setMoved(true);
              setStop(i);
            }}
            className={`min-h-[48px] border-t py-3 text-left font-display text-xl uppercase transition-colors duration-150 ${
              i === stop
                ? "border-brand-gold text-brand-gold"
                : "border-brand-ivory/25 text-brand-ivory hover:text-brand-gold"
            }`}
          >
            {tx(name)}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-lg text-brand-ivory/85">
        {tx({ en: "Inspired by", fr: "Inspiré par" })} {arena?.inspiredBy}
      </p>
    </div>
  );
}
