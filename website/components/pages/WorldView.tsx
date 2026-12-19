"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/SectionHeading";
import { IslandMap } from "@/components/world/IslandMap";
import { regions } from "@/data/regions";

export function WorldView() {
  const { t, tx } = useLocale();
  const [active, setActive] = useState<string | null>(null);
  return (
    <>
      <PageHeader
        title={t.world.title}
        subtitle={tx({
          en: "Nine areas, from Cap Sainte-Marie to Antsiranana. They are chapters for a game, not administrative regions.",
          fr: "Neuf zones, du cap Sainte-Marie à Antsiranana. Ce sont les chapitres d'un jeu, pas des régions administratives.",
        })}
      />
      <div className="shell section grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <IslandMap className="mx-auto w-full max-w-[23rem]" active={active} onActive={setActive} />
        </div>
        <div>
          <h2 className="sr-only">{t.world.accessibleTitle}</h2>
          <ul className="border-t border-brand-ivory/20">
            {regions.map((region) => (
              <li key={region.id} className="border-b border-brand-ivory/20">
                <Link href={`/world/${region.slug}`} className="row-rule group block py-6"
                  onMouseEnter={() => setActive(region.slug)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(region.slug)}
                  onBlur={() => setActive(null)}
                >
                  <h3
                    className={`text-3xl uppercase transition-colors duration-150 ${
                      active === region.slug ? "text-brand-gold" : ""
                    }`}
                  >
                    {tx(region.name)}
                  </h3>
                  <p className="mt-1 text-brand-ivory/85">{region.knownLocalities.join(", ")}</p>
                  <p className="mt-1 text-sm text-brand-stone">
                    {region.fighterSlugs.length > 0
                      ? tx({
                          en: `Fighters in the register: ${region.fighterSlugs.length}`,
                          fr: `Combattants dans le registre : ${region.fighterSlugs.length}`,
                        })
                      : tx({
                          en: "No fighter documented yet",
                          fr: "Aucun combattant documenté pour l'instant",
                        })}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 text-2xl uppercase">{t.world.gapsTitle}</h2>
          <p className="mt-3 max-w-content text-brand-ivory/85">{t.world.gapsBody}</p>
        </div>
      </div>
    </>
  );
}
