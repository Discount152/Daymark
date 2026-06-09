import { createPublishedSnapshotPayload } from "@/platform/publishing/published-snapshot-payload";
import type { PublishValidationInput } from "@/platform/publishing/validation/publish-validation-input";
import {
  hasPublishBlockers,
  type PublishValidationIssue,
  type PublishValidationResult,
} from "@/platform/publishing/validation/publish-validation-types";
import { validatePublishPageDrafts } from "@/platform/publishing/validation/validate-publish-pages";
import { validatePublishSnapshotReadiness } from "@/platform/publishing/validation/validate-publish-snapshot-readiness";
import { validatePublishSiteLevel } from "@/platform/publishing/validation/validate-publish-site";
import type { PageSchema } from "@/platform/schema/page-schema";

/** Pure publish-readiness validation over caller-supplied saved Site + PageDraft state. */
export function validatePublishReadiness(
  input: PublishValidationInput,
): PublishValidationResult {
  const issues: PublishValidationIssue[] = [];

  const siteContext = validatePublishSiteLevel(input, issues);
  if (!siteContext) {
    return { canPublish: false, issues };
  }

  const homePageId =
    input.homePageId?.trim() || siteContext.siteSchema.homePageId;

  const validatedPages = validatePublishPageDrafts(
    input.pageDrafts,
    homePageId,
    issues,
  );

  validatePublishSnapshotReadiness(
    siteContext.siteSchema,
    validatedPages,
    issues,
  );

  if (hasPublishBlockers(issues)) {
    return { canPublish: false, issues };
  }

  // Build the snapshot payload from site-referenced pages only (no orphans).
  const validatedById = new Map(
    validatedPages.map((entry) => [entry.pageId, entry.pageSchema]),
  );
  const orderedPages: PageSchema[] = [];
  for (const stub of siteContext.siteSchema.pages) {
    const pageSchema = validatedById.get(stub.id);
    if (pageSchema) {
      orderedPages.push(pageSchema);
    }
  }

  const payload = createPublishedSnapshotPayload(
    siteContext.siteSchema,
    orderedPages,
  );

  return { canPublish: true, issues, payload };
}
