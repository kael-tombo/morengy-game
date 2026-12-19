"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { en } from "@/locales/en";
import { fr } from "@/locales/fr";
import { mg } from "@/locales/mg";
import { pickText } from "@/lib/localize";
import type { LocaleCode, LocalizedContent } from "@/types";

/** Type shape of a dictionary — derived from the English source of truth.
 *  Missing keys in fr/mg become compile-time errors. */
export type Dictionary = typeof en;

const DICTIONARIES: Record<LocaleCode, Dictionary> = { en, fr, mg };

export const LOCALE_LABELS: Record<LocaleCode, string> = {
  en: "English",
  fr: "Français",
  mg: "Malagasy",
};

export const LOCALE_REVIEW: Record<LocaleCode, "REVIEWED" | "UNREVIEWED"> = {
  en: "REVIEWED",
  fr: "REVIEWED",
  mg: "UNREVIEWED",
};

const STORAGE_KEY = "moraingy-locale";

interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  /** Interface dictionary. */
  t: Dictionary;
  /** Resolve a content string, falling back mg → fr → en. */
  tx: (content: LocalizedContent) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): LocaleCode | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr" || stored === "mg") return stored;
  } catch {
    /* storage unavailable */
  }
  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The server always renders English. The stored choice is applied after
  // hydration so that server and client markup match.
  const [locale, setLocaleState] = useState<LocaleCode>("en");

  useEffect(() => {
    const stored = readStoredLocale();
    if (stored) setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — in-memory only */
    }
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
      tx: (content) => pickText(content, locale),
    }),
    [locale, setLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within <LanguageProvider>");
  }
  return ctx;
}
