"use client";

import type { ReactNode } from "react";
import { LOCALE_REVIEW, useLocale } from "@/lib/i18n";

export function SectionHeading({
  title,
  subtitle,
  className = "",
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`mb-10 max-w-3xl md:mb-14 ${className}`}>
      <h2 className="text-3xl uppercase text-brand-ivory md:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 max-w-content text-lg leading-relaxed text-brand-stone">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Page opening: typography only, no stand-in imagery. */
export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-brand-ivory/15">
      <div className="shell pb-12 pt-16 md:pb-16 md:pt-24">
        <h1 className="display-title rise max-w-5xl text-brand-ivory">{title}</h1>
        {subtitle && (
          <p className="mt-6 max-w-content text-lg leading-relaxed text-brand-ivory/80 md:text-xl">
            {subtitle}
          </p>
        )}
        {children}
        <ContentLanguageNotice />
      </div>
    </div>
  );
}

/** Shown site-wide when the active translation has not been reviewed. */
export function LocaleReviewNotice() {
  const { locale, t } = useLocale();
  if (LOCALE_REVIEW[locale] !== "UNREVIEWED") return null;
  return <p className="mt-2 max-w-2xl">{t.meta.unreviewedNotice}</p>;
}

/** Malagasy pages still contain passages shown in French. */
function ContentLanguageNotice() {
  const { locale, t } = useLocale();
  if (locale !== "mg") return null;
  return <p className="mt-6 max-w-content text-sm text-brand-stone">{t.meta.contentNotice}</p>;
}
