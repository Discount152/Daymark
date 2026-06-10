import { prisma } from "@/lib/prisma";
import {
  buildOnboardingHomePage,
  ONBOARDING_FIRST_SECTION_ID,
} from "@/platform/onboarding/build-onboarding-draft";
import type { OnboardingAnswers } from "@/platform/onboarding/onboarding-types";
import { patchSiteSchemaAfterReapply } from "@/platform/onboarding/patch-site-schema-after-reapply";
import {
  parsePageSchemaJson,
  parseSiteSchemaJson,
} from "@/platform/editor/persisted-editor/persisted-editor-schema-guards";
import type { Prisma } from "@prisma/client";

export type ReapplyOnboardingToSiteResult =
  | { ok: true; firstSectionId: string }
  | { ok: false; code: "not_found" | "invalid_schema" | "no_home_draft" };

/**
 * Re-applies wizard answers to an existing site's homepage draft.
 * Preserves page id/slug/title, site slug, status, and published snapshots.
 * Does not publish — owner must publish again to update preview.
 */
export async function reapplyOnboardingToSite(input: {
  siteId: string;
  ownerUserId: string;
  answers: OnboardingAnswers;
}): Promise<ReapplyOnboardingToSiteResult> {
  const site = await prisma.site.findFirst({
    where: {
      id: input.siteId,
      ownerUserId: input.ownerUserId,
    },
    include: {
      pageDrafts: true,
    },
  });

  if (!site) {
    return { ok: false, code: "not_found" };
  }

  const siteSchema = parseSiteSchemaJson(site.siteSchema);
  if (!siteSchema) {
    return { ok: false, code: "invalid_schema" };
  }

  const homeDraft = site.pageDrafts.find(
    (draft) => draft.pageId === site.homePageId,
  );
  if (!homeDraft) {
    return { ok: false, code: "no_home_draft" };
  }

  const existingPage = parsePageSchemaJson(homeDraft.pageSchema);
  if (!existingPage) {
    return { ok: false, code: "invalid_schema" };
  }

  const newHomePage = buildOnboardingHomePage(input.answers, {
    pageId: existingPage.id,
    slug: existingPage.slug,
    title: existingPage.title,
  });

  const patchedSiteSchema = patchSiteSchemaAfterReapply(
    siteSchema,
    input.answers.businessName,
  );

  const now = new Date();

  await prisma.$transaction([
    prisma.pageDraft.update({
      where: {
        siteId_pageId: {
          siteId: site.id,
          pageId: site.homePageId,
        },
      },
      data: {
        pageSchema: newHomePage as unknown as Prisma.InputJsonValue,
        updatedByUserId: input.ownerUserId,
        lastSavedAt: now,
      },
    }),
    prisma.site.update({
      where: { id: site.id },
      data: {
        name: input.answers.businessName,
        siteSchema: patchedSiteSchema as unknown as Prisma.InputJsonValue,
        updatedAt: now,
      },
    }),
  ]);

  return { ok: true, firstSectionId: ONBOARDING_FIRST_SECTION_ID };
}
