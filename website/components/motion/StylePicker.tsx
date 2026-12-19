"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n";
import { archetypes, attributes } from "@/data/game";

/** Compare the five fictional starting styles, one at a time. */
export function StylePicker() {
  const { tx } = useLocale();
  const [selected, setSelected] = useState(0);
  const style = archetypes[selected];
  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <fieldset>
        <legend className="sr-only">{tx({ en: "Fighting style", fr: "Style de combat" })}</legend>
        {archetypes.map((archetype, i) => (
          <label
            key={archetype.id}
            className="block cursor-pointer border-t border-brand-ivory/20 py-3 last:border-b has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-gold"
          >
            <input
              type="radio"
              name="style"
              checked={i === selected}
              onChange={() => setSelected(i)}
              className="sr-only"
            />
            <span
              className={`font-display text-2xl uppercase transition-colors duration-150 md:text-3xl ${
                i === selected ? "text-brand-gold" : "text-brand-ivory/70 hover:text-brand-ivory"
              }`}
            >
              {tx(archetype.name)}
            </span>
          </label>
        ))}
      </fieldset>
      <div>
        <p className="min-h-[3.5rem] max-w-content text-lg text-brand-ivory/85">{tx(style.text)}</p>
        <dl className="mt-6 space-y-3">
          {attributes.map((attribute, i) => (
            <div key={attribute.en} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-4">
              <dt className="text-brand-ivory/85">{tx(attribute)}</dt>
              <dd className="contents">
                <span aria-hidden className="block h-3 overflow-hidden bg-brand-ivory/10">
                  <span
                    className="block h-full origin-left bg-brand-gold transition-transform duration-500 ease-emphasized"
                    style={{ transform: `scaleX(${style.values[i] / 100})` }}
                  />
                </span>
                <span className="text-right tabular-nums">{style.values[i]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
