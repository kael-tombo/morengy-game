import Link from "next/link";
import { getCopy } from "@/content/copy";
import { activities, activityOf, disciplines, register } from "@/content/register";
import { formatNumber, href, type Locale } from "@/lib/i18n";

/** Every real fighter on one bill. The only body figure shown is a weight printed in a cited source. */
export function FighterPoster({ locale }: { locale: Locale }) {
  const { register: text, fighters } = getCopy(locale);
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="poster">
      <ul className="poster-key">
        {activities.map((activity) => (
          <li key={activity} data-activity={activity}>
            {text.groups[activity][0]}
          </li>
        ))}
      </ul>
      {disciplines.map((discipline) => {
        const entries = register.filter((entry) => entry.discipline === discipline);
        return (
          <section key={discipline}>
            <h3>
              {text.discipline[discipline]} <span>{entries.length}</span>
            </h3>
            <ul>
              {entries.map((entry) => {
                const activity = activityOf(entry, today);
                return (
                  <li key={entry.name} data-activity={activity}>
                    <Link href={`${href(locale, "/legacy/register")}?q=${encodeURIComponent(entry.name)}`}>
                      {entry.name}
                    </Link>
                    <span className="sr-only">, {text.groups[activity][0]}</span>
                    {entry.weight && (
                      <small>
                        {entry.weight.of === "class" && `${fighters.under} `}
                        {formatNumber(entry.weight.kg, locale)} kg
                      </small>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
