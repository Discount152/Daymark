import {
  createPublishedSnapshotPayload,
  getPublishedHomePage,
  getPublishedPageById,
} from "@/platform/publishing/published-snapshot-payload";
import type { SiteSchema } from "@/platform/schema/site-schema";

import type { ValidatedPageDraft } from "@/platform/publishing/validation/validate-publish-pages";
import {
  pushPublishIssue,
  type PublishValidationIssue,
} from "@/platform/publishing/validation/publish-validation-types";

export function validatePublishSnapshotReadiness(
  siteSchema: SiteSchema,
  validatedPages: readonly ValidatedPageDraft[],
  issues: PublishValidationIssue[],
): void {
  const pageIds = new Set<string>();
  for (const entry of validatedPages) {
    if (pageIds.has(entry.pageId)) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "duplicate_page_id",
        message: `Duplicate validated page id "${entry.pageId}".`,
        pageId: entry.pageId,
      });
    }
    pageIds.add(entry.pageId);
  }

  // Drafts not referenced by the site are excluded from the snapshot — warn so
  // the owner knows stale drafts will not be published.
  const sitePageIds = new Set(siteSchema.pages.map((page) => page.id));
  for (const entry of validatedPages) {
    if (!sitePageIds.has(entry.pageId)) {
      pushPublishIssue(issues, {
        severity: "warning",
        code: "orphan_page_draft",
        message: `Page draft "${entry.pageId}" is not referenced by the site and will be excluded from the published snapshot.`,
        pageId: entry.pageId,
      });
    }
  }

  for (const pageStub of siteSchema.pages) {
    if (!validatedPages.some((entry) => entry.pageId === pageStub.id)) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "snapshot_page_missing",
        message: `Validated page schema missing for site page "${pageStub.id}".`,
        pageId: pageStub.id,
      });
    }
  }

  const payload = createPublishedSnapshotPayload(
    siteSchema,
    validatedPages.map((entry) => entry.pageSchema),
  );

  const homePage = getPublishedHomePage(payload);
  if (!homePage) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "snapshot_home_page_missing",
      message: `Published snapshot cannot resolve home page "${siteSchema.homePageId}".`,
      pageId: siteSchema.homePageId,
    });
  }

  if (siteSchema.navigation) {
    for (const item of siteSchema.navigation) {
      const page = getPublishedPageById(payload.pageSchemas, item.pageId);
      if (!page) {
        pushPublishIssue(issues, {
          severity: "blocker",
          code: "snapshot_navigation_page_missing",
          message: `Published snapshot cannot resolve navigation page "${item.pageId}".`,
          pageId: item.pageId,
        });
      }
    }
  }

  for (const [pageId, pageSchema] of Object.entries(payload.pageSchemas)) {
    if (pageSchema.id !== pageId) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "snapshot_page_key_mismatch",
        message: `Page map key "${pageId}" does not match page schema id "${pageSchema.id}".`,
        pageId,
      });
    }
  }
}
