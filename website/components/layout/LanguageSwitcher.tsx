"use client";

import { LOCALE_LABELS, useLocale } from "@/lib/i18n";
import type { LocaleCode } from "@/types";

const LOCALES: LocaleCode[] = ["mg", "fr", "en"];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div role="group" aria-label={t.meta.languageLabel} className="flex">
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          aria-label={LOCALE_LABELS[code]}
          onClick={() => setLocale(code)}
          className={`min-h-[44px] min-w-[40px] text-sm uppercase transition-colors duration-150 ${
            code === locale
              ? "font-semibold text-brand-gold underline underline-offset-4"
              : "text-brand-ivory/70 hover:text-brand-ivory"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
