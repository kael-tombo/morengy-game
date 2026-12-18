import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // Not public content
          "/community/submit-fighter",
          "/waitlist",
          "/legal",
          "/privacy",
        ],
      },
    ],
    sitemap: `${brand.siteUrl}/sitemap.xml`,
  };
}
