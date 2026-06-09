import type { PageSchema } from "@/platform/schema/page-schema";

/** Public visitor URL for a snapshot page under `/sites/[siteSlug]`. */
export function buildPublicSitePagePath(
  siteSlug: string,
  page: PageSchema,
  homePageId: string,
): string {
  const encodedSite = encodeURIComponent(siteSlug);
  if (page.id === homePageId) {
    return `/sites/${encodedSite}`;
  }
  return `/sites/${encodedSite}/${encodeURIComponent(page.slug.trim())}`;
}
