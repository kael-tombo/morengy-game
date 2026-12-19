"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Wordmark } from "./Wordmark";

export function Navbar() {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const primary = [
    { href: "/game", label: t.nav.game },
    { href: "/fighters", label: t.nav.fighters },
    { href: "/world", label: t.nav.world },
    { href: "/heritage", label: t.nav.heritage },
    { href: "/legends", label: t.nav.legends },
    { href: "/news", label: t.nav.news },
    { href: "/roadmap", label: t.nav.roadmap },
  ];
  const secondary = [
    { href: "/media", label: t.nav.media },
    { href: "/diaspora", label: t.nav.diaspora },
    { href: "/community", label: t.nav.community },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // Close the mobile menu on navigation.
  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-ivory/15 bg-brand-deep-black">
      <nav aria-label="Main" className="shell">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex min-h-[44px] items-center" aria-label={t.nav.home}>
            <Wordmark className="text-xl" />
          </Link>

          <ul className="hidden items-center gap-6 xl:flex">
            {primary.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className={`block border-b-2 py-5 text-[15px] transition-colors duration-150 ${
                    isCurrent(link.href)
                      ? "border-brand-gold text-brand-ivory"
                      : "border-transparent text-brand-ivory/75 hover:text-brand-ivory"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="-mr-3 p-3 text-brand-ivory hover:text-brand-gold xl:hidden"
              aria-label={isOpen ? t.nav.closeLabel : t.nav.menuLabel}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!isOpen}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-brand-ivory/15 pb-8 xl:hidden"
        >
          <ul>
            {primary.map((link) => (
              <li key={link.href} className="border-b border-brand-ivory/10">
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className={`block py-3 font-display text-2xl uppercase ${
                    isCurrent(link.href) ? "text-brand-gold" : "text-brand-ivory"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid grid-cols-2 gap-x-6">
            {secondary.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="flex min-h-[44px] items-center text-brand-ivory/80"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
