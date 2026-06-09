import {
  getPageLayoutZones,
  pageUsesExplicitLayout,
} from "@/platform/schema/layout-helpers";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PageLayoutIntegrityIssue =
  | {
      kind: "missing-section";
      sectionId: string;
      zoneId: string;
      containerId: string;
    }
  | { kind: "unreferenced-section"; sectionId: string }
  | {
      kind: "duplicate-section";
      sectionId: string;
      zoneId: string;
      containerId: string;
    };

export type PageLayoutIntegrityReport = {
  usesExplicitLayout: boolean;
  zoneCount: number;
  containerCount: number;
  issues: readonly PageLayoutIntegrityIssue[];
  warnings: readonly string[];
  /** True when there are no missing, unreferenced, or duplicate section references. */
  isHealthy: boolean;
};

function issueToWarning(issue: PageLayoutIntegrityIssue): string {
  switch (issue.kind) {
    case "missing-section":
      return `Section id "${issue.sectionId}" referenced in container "${issue.containerId}" (zone "${issue.zoneId}") but not found in page.sections.`;
    case "unreferenced-section":
      return `Section id "${issue.sectionId}" exists in page.sections but is not referenced by any layout container.`;
    case "duplicate-section":
      return `Section id "${issue.sectionId}" is referenced more than once (container "${issue.containerId}", zone "${issue.zoneId}").`;
  }
}

/**
 * Lightweight layout integrity check for dev/demo — does not block rendering.
 * Future editor may use similar rules for constrained drop targets.
 */
export function auditPageLayoutStructure(
  page: PageSchema,
): PageLayoutIntegrityReport {
  const usesExplicitLayout = pageUsesExplicitLayout(page);
  const zones = getPageLayoutZones(page);
  const sectionIds = new Set(page.sections.map((section) => section.id));
  const referenced = new Set<string>();
  const seenInLayout = new Map<string, { zoneId: string; containerId: string }>();
  const issues: PageLayoutIntegrityIssue[] = [];

  let containerCount = 0;

  for (const zone of zones) {
    for (const container of zone.containers) {
      containerCount += 1;
      for (const sectionId of container.sectionIds) {
        if (!sectionIds.has(sectionId)) {
          issues.push({
            kind: "missing-section",
            sectionId,
            zoneId: zone.id,
            containerId: container.id,
          });
        } else {
          const prior = seenInLayout.get(sectionId);
          if (prior) {
            issues.push({
              kind: "duplicate-section",
              sectionId,
              zoneId: zone.id,
              containerId: container.id,
            });
          } else {
            seenInLayout.set(sectionId, {
              zoneId: zone.id,
              containerId: container.id,
            });
          }
          referenced.add(sectionId);
        }
      }
    }
  }

  for (const section of page.sections) {
    if (!referenced.has(section.id)) {
      issues.push({
        kind: "unreferenced-section",
        sectionId: section.id,
      });
    }
  }

  const warnings = issues.map(issueToWarning);

  return {
    usesExplicitLayout,
    zoneCount: zones.length,
    containerCount,
    issues,
    warnings,
    isHealthy: issues.length === 0,
  };
}

/** Structural layout summary only — see {@link getPageLayoutFullAudit} for placement rules. */
export function getPageLayoutSummary(
  page: PageSchema,
): PageLayoutIntegrityReport {
  return auditPageLayoutStructure(page);
}
