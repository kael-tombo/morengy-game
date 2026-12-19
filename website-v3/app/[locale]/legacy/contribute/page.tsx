import Link from "next/link";
import { ContributeForm } from "@/components/contribute-form";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { configuredStore } from "@/lib/forms/store";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

// Decided per request: the form is shown only while a store is really configured.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { contribute } = getCopy(locale);
  return pageMeta(locale, "/legacy/contribute", contribute.title, contribute.description);
}

export default async function ContributePage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { contribute: text, forms, legacy } = getCopy(locale);
  const open = configuredStore() !== null;
  return (
    <>
      <p className="wrap crumb">
        <Link href={href(locale, "/legacy")}>{legacy.back}</Link>
      </p>
      <PageIntro title={text.headline} lead={text.lead} />
      <section className="wrap contribute">
        {open ? (
          <ContributeForm locale={locale} copy={forms} text={text} />
        ) : (
          <div className="closed">
            <h2>{text.closedTitle}</h2>
            <p>{text.closed}</p>
            <Link className="button" href={href(locale, "/legacy/register")}>
              {text.closedLink}
            </Link>
          </div>
        )}
        <div className="contribute-advice">
          <h2>{text.helpsTitle}</h2>
          <ul>{text.helps.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2>{text.avoidTitle}</h2>
          <ul>{text.avoid.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="on-paper">
        <div className="wrap section">
          <h2>{text.nextTitle}</h2>
          <ol className="checks">
            {text.next.map(([name, detail]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          {/* The contact form opens and closes with this one. */}
          {open && <p>{text.after}</p>}
        </div>
      </section>
    </>
  );
}
