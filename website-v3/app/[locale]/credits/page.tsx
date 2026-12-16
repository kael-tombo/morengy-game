import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { credits } = getCopy(locale);
  return pageMeta(locale, "/credits", credits.title, credits.description);
}

export default async function CreditsPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { credits } = getCopy(locale);
  const sections = [
    [credits.art, credits.artText],
    [credits.fonts, credits.fontsText],
    [credits.marks, credits.marksText],
    [credits.software, credits.softwareText],
  ] as const;
  return (
    <>
      <PageIntro title={credits.headline} lead={credits.names} />
      <div className="wrap statements">
        {sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
