import Form from "next/form";
import Link from "next/link";
import { FighterPoster } from "@/components/fighter-poster";
import { FighterRow, Lab } from "@/components/fighter-sections";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { archetypes, characters, characterStatuses } from "@/content/fighters";
import { register } from "@/content/register";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { matches, oneOf } from "@/lib/search";
import { pageMeta } from "@/lib/site";

type Props = LocaleParams & { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { fighters } = getCopy(locale);
  return pageMeta(locale, "/fighters", fighters.title, fighters.description);
}

/** Filters are a plain GET form: shareable, back-button safe and usable without JavaScript. */
export default async function FightersPage({ params, searchParams }: Props) {
  const locale = await readLocale(params);
  const copy = getCopy(locale);
  const text = copy.fighters;
  const query = await searchParams;
  const q = typeof query.q === "string" ? query.q.slice(0, 80) : "";
  const style = oneOf(query.style, archetypes);
  const status = oneOf(query.status, characterStatuses);
  const found = characters.filter(
    (c) =>
      (!style || c.archetype === style) &&
      (!status || c.status === status) &&
      matches(q, c.name[locale], c.region[locale], copy.archetype[c.archetype], c.line[locale]),
  );
  const path = href(locale, "/fighters");
  return (
    <>
      <PageIntro title={text.headline} lead={text.lead} />
      <section className="wrap page-end">
        <h2 className="sr-only">{copy.lab.title}</h2>
        <Lab locale={locale} />
        <p className="actions section-foot">
          <Link className="button" href={href(locale, "/fighters/create")}>
            {copy.maker.headline}
          </Link>
          <Link className="text-link" href={href(locale, "/ring")}>
            {copy.ring.link}
          </Link>
        </p>
      </section>
      <section className="wrap page-end">
        <h2 className="find">{text.findTitle}</h2>
        <Form key={`${q}${style}${status}`} action={path} className="filters" scroll={false}>
          <label>
            {text.search}
            <input type="search" name="q" defaultValue={q} maxLength={80} placeholder={text.searchHint} />
          </label>
          <label>
            {text.style}
            <select name="style" defaultValue={style ?? ""}>
              <option value="">{text.all}</option>
              {archetypes.map((value) => (
                <option key={value} value={value}>
                  {copy.archetype[value]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {text.status}
            <select name="status" defaultValue={status ?? ""}>
              <option value="">{text.all}</option>
              {characterStatuses.map((value) => (
                <option key={value} value={value}>
                  {copy.characterStatus[value]}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="button">
            {text.apply}
          </button>
        </Form>
        <p className="result-count" role="status">
          {found.length ? text.count(found.length, characters.length) : text.none}{" "}
          {(q || style || status) && (
            <Link className="text-link" href={path} scroll={false}>
              {text.clear}
            </Link>
          )}
        </p>
        {found.length > 0 && <FighterRow characters={found} locale={locale} />}
      </section>
      <section className="on-paper">
        <div className="wrap section">
          <div className="section-head">
            <h2>{text.realTitle}</h2>
            <p className="lead">{text.real(register.length)}</p>
          </div>
          <FighterPoster locale={locale} />
          <p className="section-foot">
            {text.realNote}{" "}
            <Link className="text-link" href={href(locale, "/legacy/register")}>
              {text.realLink}
            </Link>
          </p>
        </div>
      </section>
      <section className="wrap section split">
        <h2>{text.gapTitle}</h2>
        <p className="lead">{text.gap}</p>
      </section>
    </>
  );
}
