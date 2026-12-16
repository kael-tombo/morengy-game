import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { PRIVACY_VERSION } from "@/lib/forms/constants";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { privacy } = getCopy(locale);
  return pageMeta(locale, "/privacy", privacy.title, privacy.description);
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { privacy } = getCopy(locale);
  return (
    <>
      <PageIntro title={privacy.headline} lead={privacy.lead} />
      <div className="wrap statements">
        {privacy.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p className="quiet">
          {privacy.version}: {PRIVACY_VERSION}
        </p>
      </div>
    </>
  );
}
