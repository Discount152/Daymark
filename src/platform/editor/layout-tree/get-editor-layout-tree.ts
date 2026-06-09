import { getBuilderMetadataForSectionType } from "@/platform/builder/builder-metadata-registry";
import type {
  EditorLayoutTreeAuditSummary,
  EditorLayoutTreeModel,
  EditorLayoutTreePageLink,
  EditorLayoutTreeSectionNode,
  EditorLayoutTreeZoneNode,
} from "@/platform/editor/layout-tree/editor-layout-tree-model";
import {
  buildEditorPageHref,
  buildEditorSectionHref,
} from "@/platform/editor/section-selection/editor-section-selection";
import { listSitePageSummaries } from "@/platform/schema/defaults/site-page-collection";
import {
  getPageLayoutZones,
  getSectionsForContainer,
} from "@/platform/schema/layout-helpers";
import type { PageLayoutIntegrityIssue } from "@/platform/schema/layout-integrity";
import { getPageLayoutFullAudit } from "@/platform/schema/layout-placement-audit";
import type { PageLayoutPlacementIssue } from "@/platform/schema/layout-placement-audit";
import type { PageLayoutResponsiveIssue } from "@/platform/schema/layout-responsive-audit";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

function buildPageLinks(
  site: SiteSchema,
  selectedPageId: string,
  basePath: string,
): readonly EditorLayoutTreePageLink[] {
  return listSitePageSummaries(site).map((page) => ({
    id: page.id,
    title: page.title,
    slug: page.slug,
    isSelected: page.id === selectedPageId,
    href: buildEditorPageHref(basePath, site, page.id),
  }));
}

function toAuditSummary(
  structureIssues: number,
  placementIssues: number,
  responsiveIssues: number,
  isHealthy: boolean,
): EditorLayoutTreeAuditSummary {
  return {
    structureIssueCount: structureIssues,
    placementIssueCount: placementIssues,
    responsiveIssueCount: responsiveIssues,
    isHealthy,
  };
}

function structureIssueTouchesSection(
  issue: PageLayoutIntegrityIssue,
  sectionId: string,
): boolean {
  switch (issue.kind) {
    case "missing-section":
    case "duplicate-section":
      return issue.sectionId === sectionId;
    case "unreferenced-section":
      return issue.sectionId === sectionId;
  }
}

function structureIssueTouchesContainer(
  issue: PageLayoutIntegrityIssue,
  zoneId: string,
  containerId: string,
): boolean {
  switch (issue.kind) {
    case "missing-section":
    case "duplicate-section":
      return issue.zoneId === zoneId && issue.containerId === containerId;
    case "unreferenced-section":
      return false;
  }
}

function structureIssueTouchesZone(
  issue: PageLayoutIntegrityIssue,
  zoneId: string,
): boolean {
  switch (issue.kind) {
    case "missing-section":
    case "duplicate-section":
      return issue.zoneId === zoneId;
    case "unreferenced-section":
      return false;
  }
}

function placementIssueTouchesSection(
  issue: PageLayoutPlacementIssue,
  sectionId: string,
): boolean {
  return (
    issue.kind === "placement-invalid-section" &&
    issue.sectionId === sectionId
  );
}

function placementIssueTouchesContainer(
  issue: PageLayoutPlacementIssue,
  zoneId: string,
  containerId: string,
): boolean {
  return issue.zoneId === zoneId && issue.containerId === containerId;
}

function placementIssueTouchesZone(
  issue: PageLayoutPlacementIssue,
  zoneId: string,
): boolean {
  return issue.zoneId === zoneId;
}

function responsiveIssueTouchesContainer(
  issue: PageLayoutResponsiveIssue,
  zoneId: string,
  containerId: string,
): boolean {
  return issue.zoneId === zoneId && issue.containerId === containerId;
}

function responsiveIssueTouchesZone(
  issue: PageLayoutResponsiveIssue,
  zoneId: string,
): boolean {
  return issue.zoneId === zoneId;
}

function countSectionWarnings(
  sectionId: string,
  structureIssues: readonly PageLayoutIntegrityIssue[],
  placementIssues: readonly PageLayoutPlacementIssue[],
): number {
  let count = 0;
  for (const issue of structureIssues) {
    if (structureIssueTouchesSection(issue, sectionId)) {
      count += 1;
    }
  }
  for (const issue of placementIssues) {
    if (placementIssueTouchesSection(issue, sectionId)) {
      count += 1;
    }
  }
  return count;
}

function countContainerWarnings(
  zoneId: string,
  containerId: string,
  structureIssues: readonly PageLayoutIntegrityIssue[],
  placementIssues: readonly PageLayoutPlacementIssue[],
  responsiveIssues: readonly PageLayoutResponsiveIssue[],
): number {
  let count = 0;
  for (const issue of structureIssues) {
    if (structureIssueTouchesContainer(issue, zoneId, containerId)) {
      count += 1;
    }
  }
  for (const issue of placementIssues) {
    if (placementIssueTouchesContainer(issue, zoneId, containerId)) {
      count += 1;
    }
  }
  for (const issue of responsiveIssues) {
    if (responsiveIssueTouchesContainer(issue, zoneId, containerId)) {
      count += 1;
    }
  }
  return count;
}

function countZoneWarnings(
  zoneId: string,
  structureIssues: readonly PageLayoutIntegrityIssue[],
  placementIssues: readonly PageLayoutPlacementIssue[],
  responsiveIssues: readonly PageLayoutResponsiveIssue[],
): number {
  let count = 0;
  for (const issue of structureIssues) {
    if (structureIssueTouchesZone(issue, zoneId)) {
      count += 1;
    }
  }
  for (const issue of placementIssues) {
    if (placementIssueTouchesZone(issue, zoneId)) {
      count += 1;
    }
  }
  for (const issue of responsiveIssues) {
    if (responsiveIssueTouchesZone(issue, zoneId)) {
      count += 1;
    }
  }
  return count;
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

function buildZones(
  page: PageSchema,
  site: SiteSchema,
  selectedPageId: string,
  selectedSectionId: string | null,
  basePath: string,
): readonly EditorLayoutTreeZoneNode[] {
  const audit = getPageLayoutFullAudit(page);
  const structureIssues = audit.structure.issues;
  const placementIssues = audit.placement.issues;
  const responsiveIssues = audit.responsive.issues;

  return getPageLayoutZones(page).map((zone) => ({
    id: zone.id,
    type: zone.type,
    label: zone.label ?? null,
    warningCount: countZoneWarnings(
      zone.id,
      structureIssues,
      placementIssues,
      responsiveIssues,
    ),
    containers: zone.containers.map((container) => ({
      id: container.id,
      type: container.type,
      label: container.label ?? null,
      warningCount: countContainerWarnings(
        zone.id,
        container.id,
        structureIssues,
        placementIssues,
        responsiveIssues,
      ),
      sections: getSectionsForContainer(page, container).map(
        (section): EditorLayoutTreeSectionNode => {
          const { label, metadataStatus } = resolveSectionLabel(section.type);
          return {
            id: section.id,
            type: section.type,
            label,
            metadataStatus,
            warningCount: countSectionWarnings(
              section.id,
              structureIssues,
              placementIssues,
            ),
            href: buildEditorSectionHref(
              basePath,
              site,
              selectedPageId,
              section.id,
            ),
            isSelected: selectedSectionId === section.id,
          };
        },
      ),
    })),
  }));
}

/**
 * Builds a read-only site/page/layout tree for the editor shell.
 * Static seed only — no selection state, mutation, or persistence.
 */
export function getEditorLayoutTree(
  site: SiteSchema,
  page: PageSchema,
  selectedPageId: string,
  editorBasePath: string,
  selectedSectionId?: string | null,
): EditorLayoutTreeModel {
  const audit = getPageLayoutFullAudit(page);
  const sectionId =
    selectedSectionId && selectedSectionId.length > 0
      ? selectedSectionId
      : null;

  return {
    siteId: site.id,
    siteName: site.name,
    pages: buildPageLinks(site, selectedPageId, editorBasePath),
    selectedPageId,
    selectedPageTitle: page.title,
    pageAudit: toAuditSummary(
      audit.structure.issues.length,
      audit.placement.issues.length,
      audit.responsive.issues.length,
      audit.isHealthy,
    ),
    zones: buildZones(page, site, selectedPageId, sectionId, editorBasePath),
  };
}
