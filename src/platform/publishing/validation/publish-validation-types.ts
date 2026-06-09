import type { PublishedSnapshotPayload } from "@/platform/publishing/published-snapshot-payload";

export type PublishValidationSeverity = "blocker" | "warning";

export type PublishValidationIssue = {
  severity: PublishValidationSeverity;
  code: string;
  message: string;
  pageId?: string;
  sectionId?: string;
  fieldPath?: string;
};

export type PublishValidationResult = {
  canPublish: boolean;
  issues: PublishValidationIssue[];
  /**
   * Snapshot-ready payload, present only when `canPublish` is true. Built from
   * `siteSchema.pages` (orphan drafts excluded) so callers avoid re-parsing.
   */
  payload?: PublishedSnapshotPayload;
};

export function hasPublishBlockers(issues: readonly PublishValidationIssue[]): boolean {
  return issues.some((issue) => issue.severity === "blocker");
}

export function pushPublishIssue(
  issues: PublishValidationIssue[],
  issue: PublishValidationIssue,
): void {
  issues.push(issue);
}
