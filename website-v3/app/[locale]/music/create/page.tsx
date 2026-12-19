import Link from "next/link";
import { RhythmMaker } from "@/components/rhythm-maker";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { sketches } from "@/content/music";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { rhythmMaker } = getCopy(locale);
  return pageMeta(locale, "/music/create", rhythmMaker.title, rhythmMaker.description);
}

export default async function CreateRhythmPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { music, rhythmMaker: text, share } = getCopy(locale);
  return (
    <div className="on-gold">
      <p className="wrap crumb">
        <Link href={href(locale, "/music")}>{music.title}</Link>
      </p>
      <PageIntro title={text.headline} lead={text.lead} />
      <section className="wrap page-end">
        <h2 className="sr-only">{text.title}</h2>
        <RhythmMaker
          path={href(locale, "/music/create")}
          titles={sketches.map((sketch) => sketch.title[locale])}
          failed={music.failed}
          text={text}
          share={share}
        />
        <p className="section-foot">{text.note}</p>
      </section>
    </div>
  );
}
