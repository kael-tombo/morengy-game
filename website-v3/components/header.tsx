"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Copy } from "@/content/copy";
import { href, languages, splitPath, type Locale } from "@/lib/i18n";
import { Logo } from "./logo";

type Props = { locale: Locale; nav: Copy["nav"]; footer: Copy["footer"] };

const primary = ["game", "fighters", "arenas", "music", "legacy"] as const;

function Languages({ locale, nav }: Pick<Props, "locale" | "nav">) {
  const { path } = splitPath(usePathname());
  return (
    <ul className="languages" aria-label={nav.language}>
      {languages.map((language) => (
        <li key={language.code}>
          {language.code === "mg" ? (
            <span className="language-off">
              MG<span className="sr-only">, {language.label}, {nav.awaitingReview}</span>
            </span>
          ) : (
            <Link
              href={href(language.code, path)}
              hrefLang={language.code}
              lang={language.code}
              aria-current={language.code === locale ? "true" : undefined}
            >
              {language.code.toUpperCase()}
              <span className="sr-only">, {language.label}</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Header({ locale, nav, footer }: Props) {
  const menu = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const { path } = splitPath(pathname);
  const links = [
    ...primary.map((key) => ({ path: `/${key}`, label: nav[key] })),
    { path: "/news", label: nav.devlog },
  ];
  const more = [
    { path: "/waitlist", label: nav.waitlist },
    { path: "/roadmap", label: footer.roadmap },
    { path: "/gallery", label: footer.gallery },
    { path: "/about", label: footer.about },
    { path: "/contact", label: footer.contact },
  ];
  const item = (link: { path: string; label: string }) => (
    <li key={link.path}>
      <Link
        href={href(locale, link.path)}
        aria-current={path === link.path ? "page" : path.startsWith(`${link.path}/`) ? "true" : undefined}
        onClick={() => menu.current?.close()}
      >
        {link.label}
      </Link>
    </li>
  );

  // The menu only exists on small screens; close it if the window grows past that.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 60rem)");
    const close = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap">
      <Link href={href(locale, "/")} className="brand" aria-label={nav.home}>
        <Logo />
      </Link>
      <nav className="site-nav" aria-label={nav.label}>
        <ul>{links.map(item)}</ul>
        <Languages locale={locale} nav={nav} />
        <Link className="nav-cta" href={href(locale, "/waitlist")}>
          {nav.waitlist}
        </Link>
      </nav>
      <button
        type="button"
        className="menu-button"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        {nav.menu}
      </button>
      <dialog ref={menu} className="menu" aria-label={nav.menu}>
        <div className="menu-top">
          <Logo />
          <button type="button" className="menu-button" onClick={() => menu.current?.close()}>
            {nav.close}
          </button>
        </div>
        <nav aria-label={nav.label}>
          <ul className="menu-main">{links.map(item)}</ul>
          <ul className="menu-more">{more.map(item)}</ul>
          <Languages locale={locale} nav={nav} />
        </nav>
      </dialog>
      </div>
    </header>
  );
}
