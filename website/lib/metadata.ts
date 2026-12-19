import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";

/** Per-page metadata with canonical URL and matching social card text. */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: BRAND.name,
      title: `${title} | ${BRAND.name}`,
      description,
      url: path,
      images: ["/opengraph-image"],
    },
  };
}
