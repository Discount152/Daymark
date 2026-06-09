import { getPageLayoutFullAudit } from "@/platform/schema/layout-placement-audit";
import { pageUsesExplicitLayout } from "@/platform/schema/layout-helpers";
import type { PageSchema } from "@/platform/schema/page-schema";

import {
  pushPublishIssue,
  type PublishValidationIssue,
} from "@/platform/publishing/validation/publish-validation-types";

export function validatePublishPageLayout(
  pageId: string,
  pageSchema: PageSchema,
  issues: PublishValidationIssue[],
): void {
  if (!pageUsesExplicitLayout(pageSchema)) {
    return;
  }

  const audit = getPageLayoutFullAudit(pageSchema);

  for (const issue of audit.structure.issues) {
    if (issue.kind === "missing-section") {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "layout_missing_section",
        message: `Layout references missing section "${issue.sectionId}" in container "${issue.containerId}".`,
        pageId,
        sectionId: issue.sectionId,
      });
    } else if (issue.kind === "duplicate-section") {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "layout_duplicate_section",
        message: `Layout references section "${issue.sectionId}" more than once.`,
        pageId,
        sectionId: issue.sectionId,
      });
    } else if (issue.kind === "unreferenced-section") {
      pushPublishIssue(issues, {
        severity: "warning",
        code: "layout_unreferenced_section",
        message: `Section "${issue.sectionId}" is not referenced by the page layout.`,
        pageId,
        sectionId: issue.sectionId,
      });
    }
  }

  for (let i = 0; i < audit.placement.issues.length; i += 1) {
    const issue = audit.placement.issues[i];
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "layout_placement_invalid",
      message: audit.placement.warnings[i] ?? `Layout placement issue on page "${pageId}".`,
      pageId,
      sectionId: "sectionId" in issue ? issue.sectionId : undefined,
    });
  }

  for (const warning of audit.responsive.warnings) {
    pushPublishIssue(issues, {
      severity: "warning",
      code: "layout_responsive_warning",
      message: warning,
      pageId,
    });
  }
}
