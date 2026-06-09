import { parsePageSchemaJson } from "@/platform/editor/persisted-editor/persisted-editor-schema-guards";
import type { PageSchema } from "@/platform/schema/page-schema";

import type { PublishValidationPageDraftInput } from "@/platform/publishing/validation/publish-validation-input";
import { validatePublishPageLayout } from "@/platform/publishing/validation/validate-publish-layout";
import { validatePublishPageSections } from "@/platform/publishing/validation/validate-publish-sections";
import {
  pushPublishIssue,
  type PublishValidationIssue,
} from "@/platform/publishing/validation/publish-validation-types";

const SHORT_TITLE_THRESHOLD = 3;

export type ValidatedPageDraft = {
  pageId: string;
  pageSchema: PageSchema;
};

export function validatePublishPageDrafts(
  pageDrafts: readonly PublishValidationPageDraftInput[],
  homePageId: string | undefined,
  issues: PublishValidationIssue[],
): ValidatedPageDraft[] {
  const validated: ValidatedPageDraft[] = [];
  const titleCounts = new Map<string, string[]>();

  for (const draft of pageDrafts) {
    const pageSchema = parsePageSchemaJson(draft.pageSchema);
    if (!pageSchema) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "invalid_page_schema",
        message: `Page draft "${draft.pageId}" has invalid page schema JSON.`,
        pageId: draft.pageId,
      });
      continue;
    }

    if (pageSchema.id !== draft.pageId) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "page_schema_id_mismatch",
        message: `Page draft "${draft.pageId}" schema id "${pageSchema.id}" does not match.`,
        pageId: draft.pageId,
      });
      continue;
    }

    if (pageSchema.sections.length === 0) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "page_has_no_sections",
        message: `Page "${draft.pageId}" has no sections.`,
        pageId: draft.pageId,
      });
    }

    const trimmedTitle = pageSchema.title.trim();
    if (trimmedTitle.length > 0) {
      const ids = titleCounts.get(trimmedTitle) ?? [];
      ids.push(draft.pageId);
      titleCounts.set(trimmedTitle, ids);
    }

    if (trimmedTitle.length > 0 && trimmedTitle.length < SHORT_TITLE_THRESHOLD) {
      pushPublishIssue(issues, {
        severity: "warning",
        code: "short_page_title",
        message: `Page "${draft.pageId}" has a very short title.`,
        pageId: draft.pageId,
      });
    }

    validatePublishPageSections(draft.pageId, pageSchema.sections, issues);
    validatePublishPageLayout(draft.pageId, pageSchema, issues);

    validated.push({ pageId: draft.pageId, pageSchema });
  }

  if (homePageId && !validated.some((entry) => entry.pageId === homePageId)) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "home_page_draft_missing",
      message: `Home page draft "${homePageId}" is missing or invalid.`,
      pageId: homePageId,
    });
  }

  for (const [title, pageIds] of titleCounts) {
    if (pageIds.length > 1) {
      for (const pageId of pageIds) {
        pushPublishIssue(issues, {
          severity: "warning",
          code: "duplicate_page_title",
          message: `Page title "${title}" is shared by multiple pages.`,
          pageId,
        });
      }
    }
  }

  return validated;
}
