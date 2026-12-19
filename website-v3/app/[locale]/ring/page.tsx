import Link from "next/link";
import { SparRing } from "@/components/spar-ring";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { characters } from "@/content/fighters";
import { chalkRing } from "@/lib/chalk";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta, repoUrl } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { ring } = getCopy(locale);
  return pageMeta(locale, "/ring", ring.title, ring.description);
}

const edge = chalkRing({ cx: 0, cy: 0, rx: 285, ry: 24, from: -80, to: 274, wobble: 3, seed: 53 });

export default async function RingPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { ring: text } = getCopy(locale);
  return (
    <>
      <PageIntro title={text.headline} lead={text.lead} />
      <section className="wrap page-end">
        <h2 className="sr-only">{text.title}</h2>
        <p className="spar-label">{text.label}</p>
        <SparRing
          text={text}
          ring={edge}
          fighters={characters.map(({ slug, name, body, cloth, stats, health, damage }) => ({
            slug,
            name: name[locale],
            spec: { body, cloth, stats, health, damage },
          }))}
        />
      </section>
      <section className="on-earth">
        <div className="wrap section">
          <h2>{text.howTitle}</h2>
          <ol className="checks">
            {text.how.map(([name, detail]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap section split">
        <h2>{text.honestTitle}</h2>
        <div>
          <p className="lead">{text.honest}</p>
          <p>
            <a href={`${repoUrl}/blob/main/Unity/Assets/Scripts/Combat/CombatSystem.cs`}>{getCopy(locale).readCode}</a>
          </p>
          <p>
            <Link className="button" href={href(locale, "/fighters/create")}>
              {text.make}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
