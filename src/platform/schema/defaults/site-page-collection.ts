import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export function getSitePageById(
  site: SiteSchema,
  pageId: string,
): PageSchema | undefined {
  return site.pages.find((page) => page.id === pageId);
}

export function getSiteHomePage(site: SiteSchema): PageSchema | undefined {
  return getSitePageById(site, site.homePageId);
}

export function listSitePageSummaries(
  site: SiteSchema,
): readonly { id: string; title: string; slug: string }[] {
  return site.pages.map((page) => ({
    id: page.id,
    title: page.title,
    slug: page.slug,
  }));
}
