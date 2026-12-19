"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { BRAND, BRAND_URLS } from "@/lib/brand";
import { LocaleReviewNotice } from "@/components/ui/SectionHeading";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const { t } = useLocale();

  const columns = [
    {
      title: t.footer.quickLinks,
      links: [
        { href: "/game", label: t.nav.game },
        { href: "/fighters", label: t.nav.fighters },
        { href: "/world", label: t.nav.world },
        { href: "/legends", label: t.nav.legends },
        { href: "/media", label: t.nav.media },
        { href: "/news", label: t.nav.news },
      ],
    },
    {
      title: t.footer.about,
      links: [
        { href: "/about", label: t.nav.about },
        { href: "/heritage", label: t.nav.heritage },
        { href: "/diaspora", label: t.nav.diaspora },
        { href: "/community", label: t.nav.community },
        { href: "/community/submit-fighter", label: t.nav.submitFighter },
        { href: "/contact", label: t.nav.contact },
      ],
    },
    {
      title: t.footer.project,
      links: [
        { href: "/roadmap", label: t.nav.roadmap },
        { href: "/waitlist", label: t.nav.waitlist },
        { href: "/faq", label: t.nav.faq },
        { href: "/credits", label: t.nav.credits },
        { href: "/legal", label: t.nav.legal },
        { href: BRAND_URLS.github, label: "GitHub" },
      ],
    },
  ];

  return (
    <footer className="border-t border-brand-ivory/15 bg-brand-deep-black">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[5fr_7fr]">
        <div>
          <Wordmark className="text-3xl" />
          <p className="mt-4 max-w-sm text-brand-stone">{t.footer.tagline}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-2 font-body text-sm font-normal tracking-normal text-brand-stone">
                {column.title}
              </h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[40px] items-center text-brand-ivory/85 hover:text-brand-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="shell border-t border-brand-ivory/10 py-6 text-sm text-brand-stone">
        <p>
          © 2025–2026 {BRAND.legalName}. {t.footer.copyright}
        </p>
        <LocaleReviewNotice />
      </div>
    </footer>
  );
}
