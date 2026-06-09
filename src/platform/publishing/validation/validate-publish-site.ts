import { parseSiteSchemaJson } from "@/platform/editor/persisted-editor/persisted-editor-schema-guards";
import type { SiteSchema } from "@/platform/schema/site-schema";

import type { PublishValidationInput } from "@/platform/publishing/validation/publish-validation-input";
import {
  pushPublishIssue,
  type PublishValidationIssue,
} from "@/platform/publishing/validation/publish-validation-types";

export type ParsedSiteValidationContext = {
  siteSchema: SiteSchema;
  expectedPageIds: Set<string>;
};

function isEmptyString(value: unknown): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}

export function validatePublishSiteLevel(
  input: PublishValidationInput,
  issues: PublishValidationIssue[],
): ParsedSiteValidationContext | null {
  if (input.siteStatus === "ARCHIVED") {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "site_archived",
      message: "Archived sites cannot be published.",
    });
  }

  const siteSchema = parseSiteSchemaJson(input.siteSchema);
  if (!siteSchema) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "invalid_site_schema",
      message: "Site schema JSON is invalid or incomplete.",
    });
    return null;
  }

  if (siteSchema.pages.length === 0) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "site_has_no_pages",
      message: "Site must include at least one page.",
    });
  }

  const homePageId = input.homePageId?.trim() || siteSchema.homePageId;
  if (!homePageId) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "missing_home_page_id",
      message: "Site home page id is missing.",
    });
  } else {
    const homeListed = siteSchema.pages.some((page) => page.id === homePageId);
    if (!homeListed) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "home_page_not_in_pages",
        message: `Home page "${homePageId}" is not listed in site pages.`,
      });
    }
  }

  const expectedPageIds = new Set(siteSchema.pages.map((page) => page.id));
  const slugCounts = new Map<string, string>();

  for (const page of siteSchema.pages) {
    const slug = page.slug.trim();
    if (slug) {
      const prior = slugCounts.get(slug);
      if (prior && prior !== page.id) {
        pushPublishIssue(issues, {
          severity: "blocker",
          code: "duplicate_page_slug",
          message: `Duplicate page slug "${slug}" within the site.`,
          pageId: page.id,
        });
      } else {
        slugCounts.set(slug, page.id);
      }
    }
  }

  if (siteSchema.navigation) {
    for (const item of siteSchema.navigation) {
      if (!expectedPageIds.has(item.pageId)) {
        pushPublishIssue(issues, {
          severity: "blocker",
          code: "navigation_unknown_page",
          message: `Navigation item "${item.label}" references unknown page "${item.pageId}".`,
        });
      }
    }
  } else {
    pushPublishIssue(issues, {
      severity: "warning",
      code: "empty_navigation",
      message: "Site has no navigation items.",
    });
  }

  if (isEmptyString(siteSchema.description)) {
    pushPublishIssue(issues, {
      severity: "warning",
      code: "missing_site_description",
      message: "Site description is missing.",
    });
  }

  if (isEmptyString(siteSchema.metadata?.description)) {
    pushPublishIssue(issues, {
      severity: "warning",
      code: "missing_site_metadata_description",
      message: "Site metadata description is missing.",
    });
  }

  if (input.pageDrafts.length === 0 && siteSchema.pages.length > 0) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: "no_page_drafts",
      message: "No page drafts exist for this site.",
    });
  }

  const draftPageIds = new Set(input.pageDrafts.map((draft) => draft.pageId));
  for (const pageId of expectedPageIds) {
    if (!draftPageIds.has(pageId)) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "missing_page_draft",
        message: `Page draft missing for site page "${pageId}".`,
        pageId,
      });
    }
  }

  return { siteSchema, expectedPageIds };
}
