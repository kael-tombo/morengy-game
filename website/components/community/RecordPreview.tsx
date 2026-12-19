"use client";

import { useLocale } from "@/lib/i18n";
import { Ring } from "@/components/ui/Ring";

/** The nomination as it takes shape. It repeats the form, for the eye only. */
export function RecordPreview({ values }: { values: Record<string, string> }) {
  const { tx } = useLocale();
  const has = (name: string) => Boolean(values[name]?.trim());
  const place = [values.locality, values.region].map((v) => v?.trim()).filter(Boolean).join(", ");
  const parts: [string, boolean][] = [
    [tx({ en: "A name", fr: "Un nom" }), has("name")],
    [tx({ en: "A place", fr: "Un lieu" }), Boolean(place)],
    [tx({ en: "A discipline", fr: "Une discipline" }), has("discipline")],
    [tx({ en: "A generation", fr: "Une génération" }), has("generation")],
    [tx({ en: "A source", fr: "Une source" }), has("sources")],
    [tx({ en: "A memory", fr: "Un souvenir" }), has("memory")],
  ];
  return (
    <div aria-hidden className="sticky top-24 border-t-2 border-brand-gold bg-brand-obsidian p-8">
      <p className="text-brand-stone">{tx({ en: "A record begins", fr: "Une fiche commence" })}</p>
      <p
        className={`mt-2 min-h-[2.4em] break-words font-display text-4xl uppercase transition-colors duration-300 ${
          has("name") ? "text-brand-ivory" : "text-brand-ivory/30"
        }`}
      >
        {values.name?.trim() || tx({ en: "Their name", fr: "Son nom" })}
      </p>
      <p className="mt-1 min-h-[1.5em] break-words text-brand-ivory/85">{place}</p>
      <div className="mt-6 grid grid-cols-[9rem_1fr] items-center gap-8">
        <Ring parts={parts.map(([, known]) => known)} className="w-full" />
        <ul className="space-y-1.5">
          {parts.map(([label, known]) => (
            <li
              key={label}
              className={`flex items-center gap-3 transition-colors duration-300 ${known ? "text-brand-ivory" : "text-brand-stone"}`}
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 border transition-colors duration-300 ${
                  known ? "border-brand-gold bg-brand-gold" : "border-brand-stone"
                }`}
              />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-sm text-brand-stone">
        {tx({
          en: "Only the name is needed. Nothing is sent while you type.",
          fr: "Seul le nom est nécessaire. Rien n'est envoyé pendant la saisie.",
        })}
      </p>
    </div>
  );
}
