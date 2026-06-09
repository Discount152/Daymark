import { createSectionDefault } from "@/platform/schema/defaults/create-section-defaults";
import { getSchemaDemoRenderSite } from "@/platform/schema/defaults/get-site-schema-default";
import {
  getSiteHomePage,
  getSitePageById,
} from "@/platform/schema/defaults/site-page-collection";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

const FALLBACK_DEMO_SECTION = createSectionDefault({
  id: "unknown-fallback-demo",
  type: "future-module-not-registered",
  presentation: { spacing: "compact", tone: "default" },
  props: {},
});

export type SchemaDemoPagePreviewResolution =
  | "home"
  | "selected"
  | "invalid-fallback-home";

export type SchemaDemoPagePreviewResult = {
  page: PageSchema;
  site: SiteSchema;
  selectedPageId: string;
  requestedPageId: string | null;
  resolution: SchemaDemoPagePreviewResolution;
  /** Shown when an unknown `?page=` id was requested. */
  invalidPageMessage?: string;
  /** Unsupported section appended only on home preview (registry fallback demo). */
  includeFallbackSection: boolean;
};

function appendFallbackSection(page: PageSchema): PageSchema {
  return {
    ...page,
    sections: [...page.sections, FALLBACK_DEMO_SECTION],
  };
}

/** Resolves a page from a site seed by page id (no routing). */
export function getSitePreviewPage(
  site: SiteSchema,
  pageId: string,
): PageSchema | undefined {
  return getSitePageById(site, pageId);
}

/**
 * Resolves which page to render on `/platform/schema-demo`.
 * Optional `pageId` comes from the `?page=` query param (seed page ids only).
 */
export function resolveSchemaDemoPagePreview(
  pageId?: string | null,
): SchemaDemoPagePreviewResult {
  const { site, homePage } = getSchemaDemoRenderSite();
  const requested = pageId?.trim() || null;

  if (!requested) {
    return {
      page: appendFallbackSection(homePage),
      site,
      selectedPageId: homePage.id,
      requestedPageId: null,
      resolution: "home",
      includeFallbackSection: true,
    };
  }

  const selected = getSitePageById(site, requested);
  if (selected) {
    const isHome = selected.id === site.homePageId;
    return {
      page: isHome ? appendFallbackSection(selected) : selected,
      site,
      selectedPageId: selected.id,
      requestedPageId: requested,
      resolution: "selected",
      includeFallbackSection: isHome,
    };
  }

  return {
    page: appendFallbackSection(homePage),
    site,
    selectedPageId: homePage.id,
    requestedPageId: requested,
    resolution: "invalid-fallback-home",
    invalidPageMessage: `Unknown preview page id "${requested}". Showing the site home page (${homePage.id}).`,
    includeFallbackSection: true,
  };
}

/** @deprecated Use `resolveSchemaDemoPagePreview(pageId).page` */
export function getSchemaDemoRenderPageById(
  pageId?: string | null,
): PageSchema {
  return resolveSchemaDemoPagePreview(pageId).page;
}

/** Ensures home page exists — used by site bootstrap. */
export function getSchemaDemoHomePage(): PageSchema {
  const home = getSiteHomePage(getSchemaDemoRenderSite().site);
  if (!home) {
    throw new Error("Schema demo site missing home page");
  }
  return home;
}
