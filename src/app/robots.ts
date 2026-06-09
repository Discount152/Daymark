import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

/** Robots sitemap URL uses `siteConfig.url` (`NEXT_PUBLIC_SITE_URL`). Rebuild after changing production origin. */
export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
