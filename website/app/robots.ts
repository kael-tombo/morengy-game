import type { MetadataRoute } from "next";
import { BRAND_URLS } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BRAND_URLS.site}/sitemap.xml`,
  };
}
