import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { about } = getCopy(locale);
  return pageMeta(locale, "/about", about.title, about.description);
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { about } = getCopy(locale);
  return (
    <>
      <PageIntro title={about.headline} lead={about.lead} />
      <div className="wrap statements">
        {about.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
      <section className="on-earth">
        <div className="wrap section split">
          <h2>{about.notTitle}</h2>
          <div>
            <p className="lead">{about.not}</p>
            <p>
              <Link className="text-link" href={href(locale, "/contact")}>
                {about.contact}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
