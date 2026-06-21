import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { getServices } from "@/features/services/data/get-services";
import { getAllTemplates } from "@/platform/templates/template-registry";

const STATIC_PATHS = [
  "/",
  "/about",
  "/services",
  "/gallery",
  "/faq",
  "/contact",
  "/testimonials",
  "/team",
  "/privacy",
  "/terms",
  "/templates",
] as const;

/** Sitemap URLs use `siteConfig.url` (`NEXT_PUBLIC_SITE_URL`). Rebuild after changing production origin. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${base}${path}`,
    lastModified,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getServices().map(
    (service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified,
    }),
  );

  const templateShowroomEntries: MetadataRoute.Sitemap = getAllTemplates().map(
    (entry) => ({
      url: `${base}${entry.showroomPath}`,
      lastModified,
    }),
  );

  return [...staticEntries, ...serviceEntries, ...templateShowroomEntries];
}
