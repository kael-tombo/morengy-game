import type { Metadata } from "next";
import { Oswald, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/layout/SkipLink";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { LanguageProvider } from "@/lib/i18n";
import { BRAND, BRAND_URLS } from "@/lib/brand";

const displayFont = Oswald({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

const serifFont = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
});

const siteUrl = BRAND_URLS.site;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  keywords: [
    "MORAINGY game",
    "MORENGY game",
    "Malagasy fighting game",
    "Madagascar martial arts",
    "Moraingy traditions",
    "Malagasy fighter heritage",
    "Madagascar video game",
    "Malagasy diaspora",
  ],
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.description,
    url: siteUrl,
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${serifFont.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <LanguageProvider>
          <SkipLink />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
            {children}
          </main>
          <Footer />
          <MotionRoot />
        </LanguageProvider>
      </body>
    </html>
  );
}
