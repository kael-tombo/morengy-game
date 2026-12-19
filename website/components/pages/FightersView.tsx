"use client";

import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "@/lib/i18n";
import { FighterLedger } from "@/components/fighters/FighterLedger";
import { RegisterMap } from "@/components/fighters/RegisterMap";
import { Button } from "@/components/ui/Button";
import { fighters } from "@/data/fighters";
import { regions } from "@/data/regions";
import { publicFighters } from "@/domain/validation";
import {
  filterFighters,
  parseFighterQuery,
  serializeFighterQuery,
  type FighterQuery,
} from "@/domain/fighters";
import type { FighterCollection, Generation, LocalizedContent } from "@/types";

const register = publicFighters(fighters);
const disciplines = [...new Set(register.flatMap((f) => f.disciplines))];
const presentGenerations = [...new Set(register.map((f) => f.generation))];
const presentRegions = new Set(register.map((f) => f.origin.regionId));

export const GENERATION_LABELS: Record<Generation, LocalizedContent> = {
  HISTORICAL: { en: "Historical", fr: "Historique" },
  FORMER: { en: "Former", fr: "Retraité" },
  CONTEMPORARY: { en: "Contemporary", fr: "Contemporaine" },
  EMERGING: { en: "Emerging", fr: "Émergente" },
  UNKNOWN: { en: "Unknown", fr: "Inconnue" },
};

/** Search, filters and results. The URL is the only state, so links share. */
export function FighterExplorer() {
  const { t, tx } = useLocale();
  const pathname = usePathname();
  const params = useSearchParams();
  const query = useMemo(() => parseFighterQuery(new URLSearchParams(params)), [params]);
  const results = useMemo(() => filterFighters(register, query), [query]);

  const [active, setActive] = useState<string | null>(null);

  // replaceState keeps Next's search params in sync without a navigation.
  const apply = (next: FighterQuery) => {
    const qs = serializeFighterQuery(next);
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };
  const update = (patch: Partial<FighterQuery>) => apply({ ...query, ...patch });
  const filtered = serializeFighterQuery(query) !== "";

  const collections: { value: FighterCollection | undefined; label: string }[] = [
    { value: undefined, label: t.common.all },
    { value: "TRADITIONAL", label: t.fighters.collections.traditional },
    { value: "HISTORICAL", label: t.fighters.collections.historical },
    {
      value: "MODERN_COMBAT",
      label: tx({ en: "Modern combat", fr: "Combat moderne", mg: "Ady maoderina" }),
    },
  ];

  return (
    <>
      <div role="group" aria-label={t.fighters.allCollections} className="flex flex-wrap gap-x-6 gap-y-1">
        {collections.map(({ value, label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={query.collection === value}
            onClick={() => update({ collection: value })}
            className={`min-h-[44px] border-b-2 font-display text-xl uppercase transition-colors duration-150 ${
              query.collection === value
                ? "border-brand-gold text-brand-ivory"
                : "border-transparent text-brand-stone hover:text-brand-ivory"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="block">
          <span className="text-sm text-brand-stone">{t.common.search}</span>
          <input
            type="search"
            className="field"
            value={query.search ?? ""}
            maxLength={100}
            placeholder={tx({ en: "Name, club or place", fr: "Nom, club ou lieu", mg: "Anarana, klioba na toerana" })}
            onChange={(e) => update({ search: e.target.value || undefined })}
          />
        </label>
        <Select
          label={t.fighters.filters.discipline}
          all={t.common.all}
          value={query.discipline}
          options={disciplines.map((d) => [d, d])}
          onChange={(discipline) => update({ discipline })}
        />
        <Select
          label={t.fighters.filters.generation}
          all={t.common.all}
          value={query.generation}
          options={presentGenerations.map((g) => [g, tx(GENERATION_LABELS[g])])}
          onChange={(g) => update({ generation: g as Generation | undefined })}
        />
        <Select
          label={t.fighters.filters.region}
          all={t.common.all}
          value={query.region}
          options={regions.filter((r) => presentRegions.has(r.id)).map((r) => [r.id, tx(r.name)])}
          onChange={(region) => update({ region })}
        />
      </div>

      <div className="mb-4 mt-8 flex min-h-[44px] items-center gap-6">
        <p role="status" className="text-brand-stone">
          {results.length} / {register.length} {t.common.results}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={() => apply({})}
            className="min-h-[44px] text-brand-gold underline underline-offset-4"
          >
            {t.common.clear}
          </button>
        )}
      </div>

      <div className="grid gap-10 xl:grid-cols-[1fr_17rem] xl:gap-14">
      <div className="xl:sticky xl:top-24 xl:order-last xl:self-start">
        <RegisterMap register={register} shown={results} active={active} onActive={setActive} />
      </div>
      {results.length > 0 ? (
        <FighterLedger fighters={results} active={active} onActive={setActive} />
      ) : (
        <div className="border-y border-brand-ivory/20 py-12">
          <p className="text-xl">{t.common.noResults}</p>
          <p className="mt-2 max-w-content text-brand-stone">
            {tx({
              en: "The fighter you are looking for may simply not be recorded yet. You can nominate them.",
              fr: "Le combattant que vous cherchez n'est peut-être pas encore enregistré. Vous pouvez le proposer.",
            })}
          </p>
          <Button type="button" variant="secondary" className="mt-6" onClick={() => apply({})}>
            {t.common.clear}
          </Button>
        </div>
      )}
      </div>
    </>
  );
}

function Select({
  label,
  all,
  value,
  options,
  onChange,
}: {
  label: string;
  all: string;
  value: string | undefined;
  options: [value: string, label: string][];
  onChange: (value: string | undefined) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm text-brand-stone">{label}</span>
      <select
        className="field"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || undefined)}
      >
        <option value="">{all}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
