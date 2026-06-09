import {
  resolveEditorSectionSelection,
  type EditorSectionSelectionResult,
} from "@/platform/editor/section-selection/editor-section-selection";
import { getSchemaDemoRenderSite } from "@/platform/schema/defaults/get-site-schema-default";
import { getSitePageById } from "@/platform/schema/defaults/site-page-collection";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type EditorShellPagePreviewResolution =
  | "home"
  | "selected"
  | "invalid-fallback-home";

export type EditorSaveTarget = {
  siteId: string;
  pageId: string;
  lastSavedAt: string | null;
  /** URL slug for in-Daymark site preview at `/sites/[siteSlug]`. */
  siteSlug: string;
};

export type EditorShellPagePreviewResult = {
  page: PageSchema;
  site: SiteSchema;
  selectedPageId: string;
  requestedPageId: string | null;
  resolution: EditorShellPagePreviewResolution;
  invalidPageMessage?: string;
  /** Persisted route only — no PageDraft row or invalid draft JSON. */
  missingDraftMessage?: string;
  /** Persisted route loaded Site + PageDraft from database. */
  loadedFromDatabase?: boolean;
  /** Persisted editor only — enables save UI when PageDraft exists. */
  saveTarget?: EditorSaveTarget;
  sectionSelection: EditorSectionSelectionResult;
};

/**
 * Resolves page preview for `/platform/editor` — static seed only, no fallback demo section.
 */
export function resolveEditorShellPagePreview(
  pageId?: string | null,
  sectionId?: string | null,
): EditorShellPagePreviewResult {
  const { site, homePage } = getSchemaDemoRenderSite();
  const requested = pageId?.trim() || null;

  if (!requested) {
    const page = homePage;
    return {
      page,
      site,
      selectedPageId: homePage.id,
      requestedPageId: null,
      resolution: "home",
      sectionSelection: resolveEditorSectionSelection(page, sectionId),
    };
  }

  const selected = getSitePageById(site, requested);
  if (selected) {
    return {
      page: selected,
      site,
      selectedPageId: selected.id,
      requestedPageId: requested,
      resolution: "selected",
      sectionSelection: resolveEditorSectionSelection(selected, sectionId),
    };
  }

  const page = homePage;
  return {
    page,
    site,
    selectedPageId: homePage.id,
    requestedPageId: requested,
    resolution: "invalid-fallback-home",
    invalidPageMessage: `Unknown page id "${requested}". Showing the site home page (${homePage.id}).`,
    sectionSelection: resolveEditorSectionSelection(page, sectionId),
  };
}
