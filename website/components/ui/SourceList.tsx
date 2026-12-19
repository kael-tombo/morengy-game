"use client";

import { useLocale } from "@/lib/i18n";
import { sources } from "@/data/sources";

/** Cited sources with an honest note on whether we could re-read them. */
export function SourceList({ items }: { items: { id: string; claim?: string }[] }) {
  const { t, tx } = useLocale();
  if (items.length === 0) {
    return <p className="mt-4 text-brand-stone">{t.common.noSources}</p>;
  }
  return (
    <ul className="mt-5 space-y-5">
      {items.map(({ id, claim }) => {
        const source = sources[id];
        return (
          <li key={id}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words underline decoration-brand-gold/50 underline-offset-4 hover:text-brand-gold"
            >
              {source.title}
            </a>
            {claim && (
              <p lang="en" className="mt-1 text-brand-ivory/80">
                {claim}
              </p>
            )}
            <p className="mt-1 text-sm text-brand-stone">
              {id}.{" "}
              {source.verificationStatus === "VERIFIED_ACTIVE"
                ? tx({
                    en: "Read and checked on 19 December 2026.",
                    fr: "Lu et vérifié le 19 décembre 2026.",
                  })
                : tx({
                    en: "Listed in our register, not re-verified yet.",
                    fr: "Inscrit dans notre registre, pas encore revérifié.",
                  })}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
