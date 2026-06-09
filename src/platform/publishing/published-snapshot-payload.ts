import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

/** v1 published page collection — keyed by `PageSchema.id` for O(1) lookup. */
export type PublishedPageSchemaMap = Record<string, PageSchema>;

/** Typed JSON bundle stored on `PublishedSnapshot` rows at publish time. */
export type PublishedSnapshotPayload = {
  siteSchema: SiteSchema;
  pageSchemas: PublishedPageSchemaMap;
};

/** Build a stable page map from saved draft pages for future snapshot writes. */
export function createPublishedPageSchemaMap(
  pages: readonly PageSchema[],
): PublishedPageSchemaMap {
  return Object.fromEntries(pages.map((page) => [page.id, page]));
}

/** Assemble the site-level snapshot payload from site shell + page drafts. */
export function createPublishedSnapshotPayload(
  siteSchema: SiteSchema,
  pages: readonly PageSchema[],
): PublishedSnapshotPayload {
  return {
    siteSchema,
    pageSchemas: createPublishedPageSchemaMap(pages),
  };
}

export function getPublishedPageById(
  pageSchemas: PublishedPageSchemaMap,
  pageId: string,
): PageSchema | null {
  return pageSchemas[pageId] ?? null;
}

export function getPublishedHomePage(
  payload: PublishedSnapshotPayload,
): PageSchema | null {
  return getPublishedPageById(payload.pageSchemas, payload.siteSchema.homePageId);
}

/** Resolve a published page by public `PageSchema.slug` (trimmed, case-sensitive). */
export function getPublishedPageBySlug(
  payload: PublishedSnapshotPayload,
  pageSlug: string,
): PageSchema | null {
  const normalized = pageSlug.trim();
  if (!normalized) {
    return null;
  }

  for (const page of Object.values(payload.pageSchemas)) {
    if (page.slug.trim() === normalized) {
      return page;
    }
  }

  return null;
}

/** Ordered navigation pages that exist in the published snapshot (skips missing ids). */
export function getPublishedNavigationPages(
  payload: PublishedSnapshotPayload,
): PageSchema[] {
  const navigation = payload.siteSchema.navigation;
  if (!navigation || navigation.length === 0) {
    return [];
  }

  const pages: PageSchema[] = [];
  for (const item of navigation) {
    const page = getPublishedPageById(payload.pageSchemas, item.pageId);
    if (page) {
      pages.push(page);
    }
  }
  return pages;
}
