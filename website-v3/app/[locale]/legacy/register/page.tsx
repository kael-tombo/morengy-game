import Form from "next/form";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { activities, activityOf, disciplines, register, sources } from "@/content/register";
import { configuredStore } from "@/lib/forms/store";
import { formatMonth, href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { matches, oneOf } from "@/lib/search";
import { pageMeta } from "@/lib/site";

type Props = LocaleParams & { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { register: text } = getCopy(locale);
  return pageMeta(locale, "/legacy/register", text.title, text.description);
}

/** Same plain GET filters as the fictional roster, so a filtered list can be shared. */
export default async function RegisterPage({ params, searchParams }: Props) {
  const locale = await readLocale(params);
  const copy = getCopy(locale);
  const text = copy.register;
  const query = await searchParams;
  const q = typeof query.q === "string" ? query.q.slice(0, 80) : "";
  const sport = oneOf(query.sport, disciplines);
  const activity = oneOf(query.activity, activities);
  const today = new Date().toISOString().slice(0, 10);
  const found = register
    .filter(
      (entry) =>
        (!sport || entry.discipline === sport) &&
        (!activity || activityOf(entry, today) === activity) &&
        matches(q, entry.name, entry.nickname ?? "", text.discipline[entry.discipline], entry.fact[locale]),
    )
    .sort(
      (a, b) =>
        disciplines.indexOf(a.discipline) - disciplines.indexOf(b.discipline) ||
        b.date.localeCompare(a.date) ||
        a.name.localeCompare(b.name),
    );
  const path = href(locale, "/legacy/register");
  const choices = [
    { name: "sport", label: text.sport, value: sport, options: disciplines.map((d) => [d, text.discipline[d]] as const) },
    { name: "activity", label: text.activity, value: activity, options: activities.map((a) => [a, text.groups[a][0]] as const) },
  ];

  return (
    <div className="on-paper">
      <PageIntro title={text.headline} lead={text.lead}>
        <p>
          <Link className="text-link" href={href(locale, "/legacy")}>
            {copy.legacy.back}
          </Link>
        </p>
      </PageIntro>
      <section className="wrap">
        <Form key={`${q}${sport}${activity}`} action={path} className="filters" scroll={false}>
          <label>
            {copy.fighters.search}
            <input type="search" name="q" defaultValue={q} maxLength={80} placeholder={text.searchHint} />
          </label>
          {choices.map((choice) => (
            <label key={choice.name}>
              {choice.label}
              <select name={choice.name} defaultValue={choice.value ?? ""}>
                <option value="">{copy.fighters.all}</option>
                {choice.options.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button type="submit" className="button">
            {copy.fighters.apply}
          </button>
        </Form>
        <p className="result-count" role="status">
          {found.length ? copy.fighters.count(found.length, register.length) : copy.fighters.none}{" "}
          {(q || sport || activity) && (
            <Link className="text-link" href={path} scroll={false}>
              {copy.fighters.clear}
            </Link>
          )}
        </p>
        {activities.map((group) => {
          const entries = found.filter((entry) => activityOf(entry, today) === group);
          if (entries.length === 0) return null;
          return (
            <div key={group} className="register-group">
              <div>
                <h2>
                  {text.groups[group][0]} <span>{entries.length}</span>
                </h2>
                <p className="quiet">{text.groups[group][1]}</p>
              </div>
              <ul className="plain">
                {entries.map((entry) => (
                  <li key={entry.name}>
                    <div>
                      <h3>
                        {entry.name}
                        {entry.nickname && <span>, “{entry.nickname}”</span>}
                      </h3>
                      <p className="quiet">
                        {text.discipline[entry.discipline]}, {formatMonth(entry.date, locale)}
                      </p>
                    </div>
                    <p>
                      {entry.fact[locale]}{" "}
                      <a href={sources[entry.source].url}>{sources[entry.source].by}</a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      <section className="wrap section split">
        <h2>{text.noteTitle}</h2>
        <div>
          <p className="lead">{text.note}</p>
          {configuredStore() ? (
            <p>
              <Link className="text-link" href={href(locale, "/contact")}>
                {text.correct}
              </Link>
            </p>
          ) : (
            <p>{text.correctClosed}</p>
          )}
        </div>
      </section>
    </div>
  );
}
