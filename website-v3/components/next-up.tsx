"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Copy } from "@/content/copy";
import { href, splitPath, type Locale } from "@/lib/i18n";

const tour = ["game", "fighters", "arenas", "music", "legacy", "news"] as const;

/** Main pages lead to the next one, so nobody reaches the bottom with nowhere to go. */
export function NextUp({ locale, nav }: { locale: Locale; nav: Copy["nav"] }) {
  const { path } = splitPath(usePathname());
  const next = tour[tour.findIndex((step) => path === `/${step}`) + 1];
  if (!next || !tour.some((step) => path === `/${step}`)) return null;
  return (
    <nav className="next-up" aria-label={nav.next}>
      <Link className="wrap" href={href(locale, `/${next}`)}>
        <span>{nav.next}</span>
        <strong>{next === "news" ? nav.devlog : nav[next]}</strong>
        <svg viewBox="0 0 64 40" aria-hidden="true">
          <path d="M2 20H58M41 4L59 20L41 36" />
        </svg>
      </Link>
    </nav>
  );
}
