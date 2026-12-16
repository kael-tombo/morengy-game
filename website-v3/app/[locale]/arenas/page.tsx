import { ArenaSpine } from "@/components/sections";
import { ConceptImage, PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { arenas } = getCopy(locale);
  return pageMeta(locale, "/arenas", arenas.title, arenas.description);
}

export default async function ArenasPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { arenas } = getCopy(locale);
  return (
    <>
      <PageIntro title={arenas.headline} lead={arenas.lead} />
      <section className="wrap island island-page">
        <h2 className="sr-only">{arenas.title}</h2>
        <ArenaSpine locale={locale} />
        <div className="island-art">
          <ConceptImage id="highlands-arena" locale={locale} sizes="(min-width: 60rem) 50vw, 100vw" priority />
          <ConceptImage id="southern-arena" locale={locale} sizes="(min-width: 60rem) 50vw, 100vw" />
        </div>
        <p className="quiet island-note">{arenas.note}</p>
      </section>
    </>
  );
}
