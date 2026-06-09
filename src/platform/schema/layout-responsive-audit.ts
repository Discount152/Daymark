import { getPageLayoutZones } from "@/platform/schema/layout-helpers";
import {
  getMobileResponsiveDefault,
  getResponsiveRuleForContainer,
  type LayoutBreakpoint,
} from "@/platform/schema/layout-responsive-rules";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PageLayoutResponsiveIssue =
  | {
      kind: "no-responsive-rule";
      zoneId: string;
      containerId: string;
      containerType: string;
    }
  | {
      kind: "missing-mobile-fallback";
      zoneId: string;
      containerId: string;
      containerType: string;
    }
  | {
      kind: "grid-split-no-mobile-stack";
      zoneId: string;
      containerId: string;
      containerType: string;
    }
  | {
      kind: "settings-mobile-stack-mismatch";
      zoneId: string;
      containerId: string;
      message: string;
    }
  | {
      kind: "freeform-responsive-claims";
      zoneId: string;
      containerId: string;
      message: string;
    };

export type PageLayoutResponsiveReport = {
  issues: readonly PageLayoutResponsiveIssue[];
  warnings: readonly string[];
  isResponsiveValid: boolean;
};

function responsiveIssueToWarning(issue: PageLayoutResponsiveIssue): string {
  switch (issue.kind) {
    case "no-responsive-rule":
      return `Container "${issue.containerId}" (${issue.containerType}) has no default responsive rule.`;
    case "missing-mobile-fallback":
      return `Container "${issue.containerId}" (${issue.containerType}) responsive rule lacks mobile breakpoint defaults.`;
    case "grid-split-no-mobile-stack":
      return `Container "${issue.containerId}" (${issue.containerType}) should stack or single-column on mobile per default responsive rules.`;
    case "settings-mobile-stack-mismatch":
      return `Container "${issue.containerId}": ${issue.message}`;
    case "freeform-responsive-claims":
      return `Container "${issue.containerId}" (freeform-placeholder): ${issue.message}`;
  }
}

/**
 * Read-only responsive constraint audit — non-blocking; complements placement rules.
 */
export function auditPageLayoutResponsive(
  page: PageSchema,
): PageLayoutResponsiveReport {
  const zones = getPageLayoutZones(page);
  const issues: PageLayoutResponsiveIssue[] = [];

  for (const zone of zones) {
    for (const container of zone.containers) {
      const rule = getResponsiveRuleForContainer(container);
      if (!rule) {
        issues.push({
          kind: "no-responsive-rule",
          zoneId: zone.id,
          containerId: container.id,
          containerType: container.type,
        });
        continue;
      }

      const mobile = getMobileResponsiveDefault(container);
      if (!mobile) {
        issues.push({
          kind: "missing-mobile-fallback",
          zoneId: zone.id,
          containerId: container.id,
          containerType: container.type,
        });
      } else if (
        (container.type === "grid" || container.type === "split") &&
        mobile.stack !== true &&
        (mobile.columns ?? 1) > 1
      ) {
        issues.push({
          kind: "grid-split-no-mobile-stack",
          zoneId: zone.id,
          containerId: container.id,
          containerType: container.type,
        });
      }

      if (
        container.type === "grid" ||
        container.type === "split"
      ) {
        const settingsStackOnMobile = container.settings?.stackOnMobile ?? true;
        const ruleMobileStack = mobile?.stack ?? true;
        if (!settingsStackOnMobile && ruleMobileStack) {
          issues.push({
            kind: "settings-mobile-stack-mismatch",
            zoneId: zone.id,
            containerId: container.id,
            message:
              "container.settings.stackOnMobile is false but default responsive rule expects mobile stack — align before editor phase.",
          });
        }
      }

      if (container.type === "freeform-placeholder") {
        const cols = container.settings?.columns;
        if (cols !== undefined && cols > 1) {
          issues.push({
            kind: "freeform-responsive-claims",
            zoneId: zone.id,
            containerId: container.id,
            message:
              `settings.columns=${cols} implies active layout — freeform-placeholder is reserved only.`,
          });
        }
      }
    }
  }

  const warnings = issues.map(responsiveIssueToWarning);

  return {
    issues,
    warnings,
    isResponsiveValid: issues.length === 0,
  };
}

export const LAYOUT_BREAKPOINTS: readonly LayoutBreakpoint[] = [
  "desktop",
  "tablet",
  "mobile",
];
