"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Copy } from "@/content/copy";
import { href, splitPath, type Locale } from "@/lib/i18n";
import { Emblem } from "./logo";

/** not-found.tsx receives no params, so the locale comes from the address. */
export function NotFoundMessage({ copy }: { copy: Record<Locale, Copy["notFound"]> }) {
  const { locale } = splitPath(usePathname());
  const text = copy[locale];
  return (
    <div className="wrap message">
      <div>
      <h1>{text.title}</h1>
      <p className="lead">{text.text}</p>
      <Link className="button" href={href(locale, "/")}>
        {text.link}
      </Link>
      </div>
      <Emblem out />
    </div>
  );
}
