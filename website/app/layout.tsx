import type { Metadata } from "next";
import { Cinzel, Bebas_Neue, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/brand";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";

const displayFont = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const accentFont = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-accent",
  display: "swap",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} — ${brand.subtitle}`,
    template: `%s | ${brand.name}`,
  },
  description:
    "MORAINGY is a Malagasy fighting game preserving Madagascar's martial heritage — every fighter, every region, every generation. Discover the game, its fighters and its mission.",
  keywords: [
    "MORAINGY",
    "MORENGY",
    "Malagasy fighting game",
    "Madagascar martial arts",
    "Moraingy traditions",
    "Malagasy fighter heritage",
    "Madagascar video game",
    "Malagasy diaspora",
  ],
  authors: [{ name: `${brand.name} Team` }],
  creator: `${brand.name} Team`,
  applicationName: brand.name,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: brand.siteUrl,
    siteName: brand.name,
    title: `${brand.name} — ${brand.subtitle}`,
    description: `${brand.slogan} A fighting game born from Madagascar's martial heritage.`,
    images: [
      {
        url: "/media/concept/coastal-combat.webp",
        width: 1200,
        height: 630,
        alt: `${brand.name} concept art — two fictional fighters in a coastal arena`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.subtitle}`,
    description: `${brand.slogan} A fighting game born from Madagascar's martial heritage.`,
    images: ["/media/concept/coastal-combat.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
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
      className={`scroll-smooth ${displayFont.variable} ${accentFont.variable} ${bodyFont.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-moraingy-obsidian">
        <SkipLink />
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
