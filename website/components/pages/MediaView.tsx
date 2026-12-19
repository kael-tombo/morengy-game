"use client";

import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import { media } from "@/data/media";

export function MediaView() {
  const { t, tx } = useLocale();
  const published = media.filter((m) => m.src && !m.placeholder);
  return (
    <>
      <PageHeader title={t.media.title} subtitle={t.media.sub} />
      <div className="shell section">
        {published.length === 0 ? (
          <div>
            <h2 className="text-3xl uppercase">{t.media.emptyTitle}</h2>
            <p className="mt-4 max-w-content text-lg text-brand-ivory/85">{t.media.emptyBody}</p>
            <p className="mt-4 max-w-content text-lg text-brand-ivory/85">
              {tx({
                en: "Photographers and families: we will only publish an image with your permission and your name beside it.",
                fr: "Photographes et familles : nous ne publierons une image qu'avec votre autorisation et votre nom à côté.",
              })}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8">
              <TextLink href="/contact">{t.nav.contact}</TextLink>
              <TextLink href="/news">{t.news.title}</TextLink>
            </div>
          </div>
        ) : (
          <ul className="grid gap-10 md:grid-cols-2">
            {published.map((item) => (
              <li key={item.id}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element -- dimensions vary per asset */}
                  <img src={item.src!} alt={tx(item.description)} className="w-full" />
                  <figcaption className="mt-3">
                    <span className="block text-xl">{tx(item.title)}</span>
                    <span className="text-brand-stone">
                      {t.media.kinds[item.kind]}
                      {item.attribution && `, ${item.attribution}`}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
