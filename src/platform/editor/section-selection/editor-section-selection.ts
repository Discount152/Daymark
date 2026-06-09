import { getBuilderMetadataForSectionType } from "@/platform/builder/builder-metadata-registry";
import { getPageLayoutZones, getPageSectionsById } from "@/platform/schema/layout-helpers";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type EditorSectionSelectionResult =
  | { status: "none" }
  | {
      status: "selected";
      sectionId: string;
      sectionType: string;
      label: string;
      metadataStatus: "ok" | "missing-metadata";
      zoneId: string | null;
      containerId: string | null;
    }
  | {
      status: "invalid";
      requestedSectionId: string;
      message: string;
    };

/** Read-only `?page=` link — clears section selection on page change. */
export function buildEditorPageHref(
  basePath: string,
  site: SiteSchema,
  pageId: string,
): string {
  if (pageId === site.homePageId) {
    return basePath;
  }
  return `${basePath}?page=${encodeURIComponent(pageId)}`;
}

/** Read-only `?section=` link for the current page. */
export function buildEditorSectionHref(
  basePath: string,
  site: SiteSchema,
  pageId: string,
  sectionId: string,
): string {
  const params = new URLSearchParams();
  if (pageId !== site.homePageId) {
    params.set("page", pageId);
  }
  params.set("section", sectionId);
  return `${basePath}?${params.toString()}`;
}

function findSectionPlacement(
  page: PageSchema,
  sectionId: string,
): { zoneId: string; containerId: string } | null {
  for (const zone of getPageLayoutZones(page)) {
    for (const container of zone.containers) {
      if (container.sectionIds.includes(sectionId)) {
        return { zoneId: zone.id, containerId: container.id };
      }
    }
  }
  return null;
}

function resolveSectionLabel(sectionType: string): {
  label: string;
  metadataStatus: "ok" | "missing-metadata";
} {
  const metadata = getBuilderMetadataForSectionType(sectionType);
  if (!metadata) {
    return { label: sectionType, metadataStatus: "missing-metadata" };
  }
  return { label: metadata.label, metadataStatus: "ok" };
}

/**
 * Resolves read-only section selection for `/platform/editor` from `?section=`.
 * No client state, mutation, or persistence.
 */
export function resolveEditorSectionSelection(
  page: PageSchema,
  requestedSectionId?: string | null,
): EditorSectionSelectionResult {
  const requested = requestedSectionId?.trim() || null;
  if (!requested) {
    return { status: "none" };
  }

  const byId = getPageSectionsById(page);
  const section = byId.get(requested);
  if (!section) {
    return {
      status: "invalid",
      requestedSectionId: requested,
      message: `Unknown section id "${requested}" on this page. No section selected.`,
    };
  }

  const { label, metadataStatus } = resolveSectionLabel(section.type);
  const placement = findSectionPlacement(page, section.id);

  return {
    status: "selected",
    sectionId: section.id,
    sectionType: section.type,
    label,
    metadataStatus,
    zoneId: placement?.zoneId ?? null,
    containerId: placement?.containerId ?? null,
  };
}
