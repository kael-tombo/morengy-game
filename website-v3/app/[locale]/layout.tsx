import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { NextUp } from "@/components/next-up";
import { RhythmDock } from "@/components/rhythm-ring";
import { Footer } from "@/components/sections";
import { getCopy } from "@/content/copy";
import { isLocale, locales } from "@/lib/i18n";
import { isProduction, siteUrl } from "@/lib/site";
import "../tokens.css";
import "../base.css";
import "../site.css";
import "../motion.css";
import "../play.css";

const display = localFont({
  src: "../fonts/sofia-sans-extra-condensed-latin-800-normal.woff2",
  weight: "800",
  variable: "--font-display",
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
});
const body = localFont({
  src: [
    { path: "../fonts/alegreya-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/alegreya-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/alegreya-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-body",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "MORAINGY", template: "%s | MORAINGY" },
  robots: isProduction ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#141A17", colorScheme: "dark" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCopy(locale);
  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#content">
          {copy.nav.skip}
        </a>
        {!isProduction && (
          <aside className="preview-bar">
            {copy.preview} {copy.draftNotice}
          </aside>
        )}
        <Header locale={locale} nav={copy.nav} footer={copy.footer} />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <NextUp locale={locale} nav={copy.nav} />
        <Footer locale={locale} />
        <RhythmDock label={copy.music.dock} />
      </body>
    </html>
  );
}
