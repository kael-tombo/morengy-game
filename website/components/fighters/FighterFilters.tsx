"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { FighterCollection, FighterGeneration } from "@/types";

const GENERATION_OPTIONS: Array<{ value: FighterGeneration; label: string }> = [
  { value: "HISTORICAL", label: "Historical" },
  { value: "FORMER", label: "Former" },
  { value: "CONTEMPORARY", label: "Contemporary" },
  { value: "EMERGING", label: "Emerging" },
];

const COLLECTION_OPTIONS: Array<{ value: FighterCollection; label: string }> = [
  { value: "TRADITIONAL_MORAINGY", label: "Traditional Moraingy" },
  { value: "HISTORICAL_LEGENDS", label: "Historical Legends" },
  { value: "LIVING_LEGENDS", label: "Living Legends" },
  { value: "CONTEMPORARY_GENERATION", label: "Contemporary Generation" },
  { value: "MASTERS_AND_MENTORS", label: "Masters & Mentors" },
  { value: "WOMEN_PRACTITIONERS", label: "Women Practitioners" },
  { value: "DIASPORA_FIGHTERS", label: "Diaspora Fighters" },
  { value: "MODERN_COMBAT_ATHLETES", label: "Modern Combat Athletes" },
  { value: "FICTIONAL_GAME_CHARACTERS", label: "Fictional Game Characters" },
];

interface FighterFiltersProps {
  regions: Array<{ slug: string; label: string }>;
}

/**
 * Fighter search and filters, backed by shareable URL parameters:
 * ?q= &region= &generation= &collection=
 */
export function FighterFilters({ regions }: FighterFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const region = searchParams.get("region") ?? "";
  const generation = searchParams.get("generation") ?? "";
  const collection = searchParams.get("collection") ?? "";

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }
      const query = params.toString();
      router.replace(query ? `/fighters?${query}` : "/fighters", {
        scroll: false,
      });
    },
    [router, searchParams]
  );

  const hasActiveFilters = Boolean(q || region || generation || collection);

  const clearAll = () => router.replace("/fighters", { scroll: false });

  return (
    <div className="card p-5 md:p-6" aria-label="Fighter filters">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-semibold text-moraingy-ivory">
          <SlidersHorizontal size={18} aria-hidden className="text-moraingy-gold" />
          Find Fighters
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 text-sm text-moraingy-ivory/70 transition-colors hover:text-moraingy-gold"
          >
            <X size={14} aria-hidden />
            Clear filters
          </button>
        )}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Search */}
        <div className="relative">
          <label htmlFor="fighter-search" className="sr-only">
            Search fighters by name, nickname or locality
          </label>
          <Search
            size={16}
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-moraingy-stone"
          />
          <input
            id="fighter-search"
            type="search"
            placeholder="Name, nickname, village…"
            defaultValue={q}
            key={q}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                updateParams({ q: e.currentTarget.value });
              }
            }}
            onBlur={(e) => updateParams({ q: e.target.value })}
            className="w-full rounded-sm border border-moraingy-gold/25 bg-moraingy-deep py-2.5 pl-9 pr-3 text-sm text-moraingy-ivory placeholder-moraingy-stone focus:border-moraingy-gold"
          />
        </div>

        {/* Region */}
        <div>
          <label htmlFor="fighter-region" className="sr-only">
            Filter by region
          </label>
          <select
            id="fighter-region"
            value={region}
            onChange={(e) => updateParams({ region: e.target.value })}
            className="w-full rounded-sm border border-moraingy-gold/25 bg-moraingy-deep px-3 py-2.5 text-sm text-moraingy-ivory focus:border-moraingy-gold"
          >
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        {/* Generation */}
        <div>
          <label htmlFor="fighter-generation" className="sr-only">
            Filter by generation
          </label>
          <select
            id="fighter-generation"
            value={generation}
            onChange={(e) => updateParams({ generation: e.target.value })}
            className="w-full rounded-sm border border-moraingy-gold/25 bg-moraingy-deep px-3 py-2.5 text-sm text-moraingy-ivory focus:border-moraingy-gold"
          >
            <option value="">All generations</option>
            {GENERATION_OPTIONS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        {/* Collection */}
        <div>
          <label htmlFor="fighter-collection" className="sr-only">
            Filter by collection
          </label>
          <select
            id="fighter-collection"
            value={collection}
            onChange={(e) => updateParams({ collection: e.target.value })}
            className="w-full rounded-sm border border-moraingy-gold/25 bg-moraingy-deep px-3 py-2.5 text-sm text-moraingy-ivory focus:border-moraingy-gold"
          >
            <option value="">All collections</option>
            {COLLECTION_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-3 text-xs text-moraingy-stone">
        Search is accent-insensitive and matches names, nicknames, regions and
        localities. Filters are reflected in the page URL so results can be
        shared.
      </p>
    </div>
  );
}
