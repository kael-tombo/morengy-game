import Link from "next/link";
import { FighterMaker } from "@/components/fighter-maker";
import { labRing } from "@/components/fighter-sections";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { maker } = getCopy(locale);
  return pageMeta(locale, "/fighters/create", maker.title, maker.description);
}

export default async function CreatePage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { maker, lab, share, fighters } = getCopy(locale);
  const { pose, poses, height, weight, reach, stance, orthodox, southpaw, stats } = lab;
  return (
    <>
      <p className="wrap crumb">
        <Link href={href(locale, "/fighters")}>{fighters.back}</Link>
      </p>
      <PageIntro title={maker.headline} lead={maker.lead} />
      <section className="wrap page-end">
        <h2 className="sr-only">{maker.title}</h2>
        <FighterMaker
          ring={labRing}
          path={href(locale, "/fighters/create")}
          ringPath={href(locale, "/ring")}
          text={maker}
          lab={{ pose, poses, height, weight, reach, stance, orthodox, southpaw, stats }}
          share={share}
        />
        <p className="section-foot">{maker.note}</p>
      </section>
    </>
  );
}
