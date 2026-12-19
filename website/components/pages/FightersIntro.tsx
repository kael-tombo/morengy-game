"use client";

import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";

export function FightersIntro() {
  const { t, tx } = useLocale();
  return (
    <PageHeader title={t.fighters.title} subtitle={t.fighters.sub}>
      <p className="mt-6 max-w-content border-l-2 border-brand-gold pl-4 text-brand-stone">
        {t.fighters.noPlayable}{" "}
        {tx({
          en: "These are research records from public reports. The people named have not endorsed the project.",
          fr: "Ce sont des fiches de recherche tirées de publications. Les personnes citées n'ont pas approuvé le projet.",
        })}
      </p>
      <div className="mt-4">
        <TextLink href="/community/submit-fighter">{t.home.ctaNominate}</TextLink>
      </div>
    </PageHeader>
  );
}
