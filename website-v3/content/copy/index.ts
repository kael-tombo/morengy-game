import type { Locale } from "@/lib/i18n";
import { en, type Copy } from "./en";
import { fr } from "./fr";

const copy: Record<Locale, Copy> = { en, fr };

export const getCopy = (locale: Locale): Copy => copy[locale];
export type { Copy };
