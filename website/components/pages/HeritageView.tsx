"use client";

import { useLocale } from "@/lib/i18n";
import { Fragment } from "react";
import { Drum } from "@/components/motion/Drum";
import { PageHeader } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { SourceList } from "@/components/ui/SourceList";
import { TextLink } from "@/components/ui/Button";
import { heritage } from "@/data/heritage";

export function HeritageView() {
  const { t, tx } = useLocale();
  return (
    <>
      <PageHeader
        title={t.heritage.title}
        subtitle={tx({
          en: "What published sources say about Moraingy and its relatives, including where they contradict each other.",
          fr: "Ce que disent les sources publiées sur le moraingy et les pratiques voisines, y compris là où elles se contredisent.",
        })}
      />
      <div className="shell py-8 md:py-12">
        {heritage.map((topic) => (
          <Fragment key={topic.id}>
          <section
            id={topic.slug}
            className="grid scroll-mt-20 gap-8 border-b border-brand-ivory/20 py-12 last:border-b-0 lg:grid-cols-[5fr_7fr] lg:gap-16"
          >
            <div>
              <h2 className="text-3xl uppercase md:text-4xl">{tx(topic.title)}</h2>
              <StatusPill status={topic.evidenceLevel} className="mt-4" />
            </div>
            <div className="max-w-content">
              <p className="prose-heritage">{tx(topic.summary)}</p>
              {topic.fictionalAdaptationNote && (
                <p className="mt-5 border-l-2 border-brand-gold pl-4 text-brand-ivory/85">
                  <span className="text-brand-gold">
                    {tx({ en: "In the game:", fr: "Dans le jeu :" })}
                  </span>{" "}
                  {tx(topic.fictionalAdaptationNote)}
                </p>
              )}
              {topic.sourceIds.length > 0 && (
              <details className="mt-5">
                <summary className="min-h-[44px] cursor-pointer py-2 text-brand-gold">
                  {t.common.sourcesLabel} ({topic.sourceIds.length})
                </summary>
                <SourceList items={topic.sourceIds.map((id) => ({ id }))} />
              </details>
              )}
            </div>
          </section>
          {topic.id === "drum" && (
            <div className="border-b border-brand-ivory/20 py-12">
              <Drum />
            </div>
          )}
          </Fragment>
        ))}
        <div className="pb-8">
          <TextLink href="/contact">
            {tx({
              en: "Correct us, or share a source",
              fr: "Corrigez-nous ou partagez une source",
            })}
          </TextLink>
        </div>
      </div>
    </>
  );
}
