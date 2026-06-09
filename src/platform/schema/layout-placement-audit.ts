import { getPageLayoutZones } from "@/platform/schema/layout-helpers";
import {
  auditPageLayoutStructure,
  type PageLayoutIntegrityReport,
} from "@/platform/schema/layout-integrity";
import {
  canPlaceSectionInContainer,
  getAllowedSectionTypesForContainer,
  getPrimaryPlacementRuleForContainer,
} from "@/platform/schema/layout-placement-rules";
import {
  auditPageLayoutResponsive,
  type PageLayoutResponsiveReport,
} from "@/platform/schema/layout-responsive-audit";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PageLayoutPlacementIssue =
  | {
      kind: "no-placement-rule";
      zoneId: string;
      containerId: string;
      containerType: string;
      zoneType: string;
    }
  | {
      kind: "placement-invalid-section";
      sectionId: string;
      sectionType: string;
      zoneId: string;
      containerId: string;
      reason: string;
    }
  | {
      kind: "max-sections-exceeded";
      zoneId: string;
      containerId: string;
      count: number;
      maxSections: number;
    }
  | {
      kind: "freeform-placeholder-active";
      zoneId: string;
      containerId: string;
      sectionCount: number;
    };

export type PageLayoutPlacementReport = {
  issues: readonly PageLayoutPlacementIssue[];
  warnings: readonly string[];
  isPlacementValid: boolean;
};

export type PageLayoutFullAuditReport = {
  structure: PageLayoutIntegrityReport;
  placement: PageLayoutPlacementReport;
  responsive: PageLayoutResponsiveReport;
  warnings: readonly string[];
  isHealthy: boolean;
};

function placementIssueToWarning(issue: PageLayoutPlacementIssue): string {
  switch (issue.kind) {
    case "no-placement-rule":
      return `Container "${issue.containerId}" (${issue.containerType} in zone "${issue.zoneId}") has no matching placement rule.`;
    case "placement-invalid-section":
      return `Section "${issue.sectionId}" (${issue.sectionType}) in container "${issue.containerId}": ${issue.reason}`;
    case "max-sections-exceeded":
      return `Container "${issue.containerId}" has ${issue.count} sections (max ${issue.maxSections} for placement rule).`;
    case "freeform-placeholder-active":
      return `Container "${issue.containerId}" uses reserved freeform-placeholder with ${issue.sectionCount} section(s) — not active freeform canvas.`;
  }
}

/**
 * Read-only placement constraint audit — non-blocking; future DnD should obey these rules.
 */
export function auditPageLayoutPlacement(
  page: PageSchema,
): PageLayoutPlacementReport {
  const zones = getPageLayoutZones(page);
  const sectionById = new Map(
    page.sections.map((section) => [section.id, section]),
  );
  const issues: PageLayoutPlacementIssue[] = [];

  for (const zone of zones) {
    for (const container of zone.containers) {
      const rule = getPrimaryPlacementRuleForContainer(zone, container);
      if (!rule) {
        issues.push({
          kind: "no-placement-rule",
          zoneId: zone.id,
          containerId: container.id,
          containerType: container.type,
          zoneType: zone.type,
        });
      }

      const resolvedSections = container.sectionIds
        .map((id) => sectionById.get(id))
        .filter((section) => section !== undefined);

      if (container.type === "freeform-placeholder" && resolvedSections.length > 0) {
        issues.push({
          kind: "freeform-placeholder-active",
          zoneId: zone.id,
          containerId: container.id,
          sectionCount: resolvedSections.length,
        });
      }

      if (rule?.maxSections !== undefined && resolvedSections.length > rule.maxSections) {
        issues.push({
          kind: "max-sections-exceeded",
          zoneId: zone.id,
          containerId: container.id,
          count: resolvedSections.length,
          maxSections: rule.maxSections,
        });
      }

      for (const section of resolvedSections) {
        const check = canPlaceSectionInContainer(zone, container, section.type);
        if (!check.allowed) {
          issues.push({
            kind: "placement-invalid-section",
            sectionId: section.id,
            sectionType: section.type,
            zoneId: zone.id,
            containerId: container.id,
            reason: check.reason ?? "Placement not allowed.",
          });
        }
      }
    }
  }

  const warnings = issues.map(placementIssueToWarning);

  return {
    issues,
    warnings,
    isPlacementValid: issues.length === 0,
  };
}

/** Structure + placement + responsive audits for dev/demo summaries. */
export function getPageLayoutFullAudit(
  page: PageSchema,
): PageLayoutFullAuditReport {
  const structure = auditPageLayoutStructure(page);
  const placement = auditPageLayoutPlacement(page);
  const responsive = auditPageLayoutResponsive(page);
  const warnings = [
    ...structure.warnings,
    ...placement.warnings,
    ...responsive.warnings,
  ];

  return {
    structure,
    placement,
    responsive,
    warnings,
    isHealthy:
      structure.isHealthy &&
      placement.isPlacementValid &&
      responsive.isResponsiveValid,
  };
}

export { auditPageLayoutResponsive };

export { getAllowedSectionTypesForContainer, getPrimaryPlacementRuleForContainer };
