import Link from "next/link";
import { Github } from "lucide-react";
import { brand } from "@/lib/brand";

const exploreLinks = [
  { href: "/game", label: "The Game" },
  { href: "/fighters", label: "Fighters" },
  { href: "/world", label: "Explore Madagascar" },
  { href: "/legends", label: "Hall of Legends" },
  { href: "/media", label: "Media" },
  { href: "/roadmap", label: "Roadmap" },
];

const projectLinks = [
  { href: "/about", label: "About MORAINGY" },
  { href: "/heritage", label: "Cultural Heritage" },
  { href: "/news", label: "Development Journal" },
  { href: "/community", label: "Community" },
  { href: "/diaspora", label: "Diaspora" },
  { href: "/waitlist", label: "Join the Waitlist" },
];

const supportLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/credits", label: "Credits" },
  { href: "/legal", label: "Legal Notice" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-moraingy-gold/15 bg-moraingy-deep">
      <div className="container-page py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="wordmark text-2xl">
              <span className="text-moraingy-gold">{brand.wordmark.primary}</span>
              <span className="text-moraingy-ivory">{brand.wordmark.accent}</span>
            </p>
            <p className="mt-1 font-display text-xs uppercase tracking-[0.18em] text-moraingy-stone">
              {brand.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-moraingy-ivory/70">
              {brand.slogan} A fighting game born from Madagascar&apos;s martial
              heritage.
            </p>
            <p className="mt-4 text-sm italic text-moraingy-gold/80">
              &ldquo;{brand.heritageStatement}&rdquo;
            </p>
            <p className="mt-1 text-xs text-moraingy-stone">
              Provisional Malagasy statement — pending linguistic review.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-moraingy-gold">
              Explore
            </h2>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-moraingy-ivory/70 transition-colors hover:text-moraingy-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Project */}
          <nav aria-label="Project">
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-moraingy-gold">
              Project
            </h2>
            <ul className="space-y-2.5">
              {projectLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-moraingy-ivory/70 transition-colors hover:text-moraingy-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-moraingy-gold">
              Support
            </h2>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-moraingy-ivory/70 transition-colors hover:text-moraingy-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <a
                href={brand.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-moraingy-ivory/70 transition-colors hover:text-moraingy-gold"
              >
                <Github size={16} aria-hidden />
                Source on GitHub
              </a>
            </div>
          </nav>
        </div>

        {/* Preservation statement */}
        <div className="mt-12 border-t border-moraingy-gold/10 pt-8 text-center">
          <p className="mx-auto max-w-2xl font-display text-sm italic text-moraingy-ivory/70">
            {brand.preservationStatement}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-moraingy-gold/10 pt-6 text-xs text-moraingy-stone sm:flex-row">
          <p>
            &copy; {currentYear} {brand.name}. All rights reserved.
          </p>
          <p>
            Game in development. This site contains concept art and proposed
            content — not final gameplay.
          </p>
        </div>
      </div>
    </footer>
  );
}
