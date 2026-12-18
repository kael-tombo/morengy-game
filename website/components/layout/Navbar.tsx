"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brand } from "@/lib/brand";

const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/game", label: "The Game" },
  { href: "/fighters", label: "Fighters" },
  { href: "/world", label: "Explore Madagascar" },
  { href: "/legends", label: "Hall of Legends" },
  { href: "/media", label: "Media" },
  { href: "/news", label: "News" },
  { href: "/roadmap", label: "Roadmap" },
];

const secondaryNav = [
  { href: "/about", label: "About MORAINGY" },
  { href: "/heritage", label: "Cultural Heritage" },
  { href: "/diaspora", label: "Diaspora" },
  { href: "/community", label: "Community" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/credits", label: "Credits" },
  { href: "/legal", label: "Legal & Privacy" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-moraingy-gold/15 bg-moraingy-deep/90 backdrop-blur-md">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          {/* Wordmark */}
          <Link
            href="/"
            className="group flex items-baseline gap-1"
            aria-label={`${brand.name} — home`}
          >
            <span className="wordmark text-2xl text-moraingy-gold md:text-3xl">
              {brand.wordmark.primary}
            </span>
            <span className="wordmark text-2xl text-moraingy-ivory md:text-3xl">
              {brand.wordmark.accent}
            </span>
            <span className="ml-3 hidden border-l border-moraingy-gold/30 pl-3 font-display text-[10px] uppercase tracking-[0.18em] text-moraingy-stone lg:block">
              {brand.subtitle}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            {primaryNav.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm font-semibold tracking-wide transition-colors duration-200 ${
                    active
                      ? "text-moraingy-gold"
                      : "text-moraingy-ivory/80 hover:text-moraingy-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 xl:flex">
            <Link
              href="/waitlist"
              className="rounded-sm border border-moraingy-gold px-4 py-2 text-sm font-semibold text-moraingy-gold transition-colors duration-200 hover:bg-moraingy-gold hover:text-moraingy-deep"
            >
              Join the Waitlist
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="rounded-sm p-2 text-moraingy-ivory transition-colors hover:text-moraingy-gold xl:hidden"
          >
            {isOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-moraingy-gold/15 bg-moraingy-deep xl:hidden"
          >
            <nav
              aria-label="Mobile"
              className="container-page max-h-[70vh] overflow-y-auto py-4"
            >
              <ul className="space-y-1">
                {primaryNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-sm px-3 py-2.5 text-base font-semibold text-moraingy-ivory transition-colors hover:bg-moraingy-gold/10 hover:text-moraingy-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="my-3 h-px bg-moraingy-gold/15" />
              <ul className="space-y-1">
                {secondaryNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-sm px-3 py-2 text-sm text-moraingy-ivory/70 transition-colors hover:bg-moraingy-gold/10 hover:text-moraingy-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 px-3 pb-2">
                <Link
                  href="/waitlist"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-sm border border-moraingy-gold px-4 py-3 text-center font-semibold text-moraingy-gold transition-colors hover:bg-moraingy-gold hover:text-moraingy-deep"
                >
                  Join the Waitlist
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
