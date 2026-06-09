import type { EditorShellPagePreviewResult } from "@/platform/editor/editor-shell-page-preview";
import {
  parsePageSchemaJson,
  parseSiteSchemaJson,
} from "@/platform/editor/persisted-editor/persisted-editor-schema-guards";
import { resolveEditorSectionSelection } from "@/platform/editor/section-selection/editor-section-selection";
import { prisma } from "@/lib/prisma";
import { getSitePageById } from "@/platform/schema/defaults/site-page-collection";
import type { Site } from "@prisma/client";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type ResolvePersistedEditorPagePreviewInput = {
  siteId: string;
  siteRow: Site;
  pageId?: string | null;
  sectionId?: string | null;
};

function emptyPageFromStub(stub: PageSchema): PageSchema {
  return {
    id: stub.id,
    title: stub.title,
    slug: stub.slug,
    sections: [],
  };
}

/**
 * Resolves page preview for `/app/sites/[siteId]/editor` from persisted Site + PageDraft rows.
 */
export async function resolvePersistedEditorPagePreview(
  input: ResolvePersistedEditorPagePreviewInput,
): Promise<EditorShellPagePreviewResult | null> {
  const siteSchema = parseSiteSchemaJson(input.siteRow.siteSchema);
  if (!siteSchema) {
    return null;
  }

  const site: SiteSchema = {
    ...siteSchema,
    homePageId: input.siteRow.homePageId,
    name: input.siteRow.name,
    description: input.siteRow.description ?? siteSchema.description,
  };

  const requested = input.pageId?.trim() || null;
  const homePageId = input.siteRow.homePageId;

  let selectedPageId = homePageId;
  let requestedPageId: string | null = null;
  let resolution: EditorShellPagePreviewResult["resolution"] = "home";
  let invalidPageMessage: string | undefined;

  if (requested) {
    requestedPageId = requested;
    const selectedStub = getSitePageById(site, requested);
    if (selectedStub) {
      selectedPageId = selectedStub.id;
      resolution = "selected";
    } else {
      selectedPageId = homePageId;
      resolution = "invalid-fallback-home";
      invalidPageMessage = `Unknown page id "${requested}". Showing the site home page (${homePageId}).`;
    }
  }

  const pageDraft = await prisma.pageDraft.findUnique({
    where: {
      siteId_pageId: {
        siteId: input.siteId,
        pageId: selectedPageId,
      },
    },
  });

  if (!pageDraft) {
    const stub = getSitePageById(site, selectedPageId);
    const page = stub ? emptyPageFromStub(stub) : emptyPageFromStub({
      id: selectedPageId,
      title: selectedPageId,
      slug: selectedPageId,
      sections: [],
    });

    return {
      page,
      site,
      selectedPageId,
      requestedPageId,
      resolution,
      invalidPageMessage,
      missingDraftMessage: `No saved draft for page "${selectedPageId}" yet.`,
      sectionSelection: resolveEditorSectionSelection(page, input.sectionId),
      loadedFromDatabase: true,
    };
  }

  const page = parsePageSchemaJson(pageDraft.pageSchema);
  if (!page) {
    const stub = getSitePageById(site, selectedPageId);
    const fallbackPage = stub
      ? emptyPageFromStub(stub)
      : emptyPageFromStub({
          id: selectedPageId,
          title: selectedPageId,
          slug: selectedPageId,
          sections: [],
        });

    return {
      page: fallbackPage,
      site,
      selectedPageId,
      requestedPageId,
      resolution,
      invalidPageMessage,
      missingDraftMessage: `Saved draft for page "${selectedPageId}" has invalid schema JSON.`,
      sectionSelection: resolveEditorSectionSelection(fallbackPage, input.sectionId),
      loadedFromDatabase: true,
    };
  }

  return {
    page,
    site,
    selectedPageId,
    requestedPageId,
    resolution,
    invalidPageMessage,
    sectionSelection: resolveEditorSectionSelection(page, input.sectionId),
    loadedFromDatabase: true,
    saveTarget: {
      siteId: input.siteId,
      pageId: selectedPageId,
      lastSavedAt: pageDraft.lastSavedAt?.toISOString() ?? null,
      siteSlug: input.siteRow.slug,
    },
  };
}
