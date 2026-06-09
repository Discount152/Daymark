import { buildOnboardingDraft } from "@/platform/onboarding/build-onboarding-draft";
import { persistGeneratedSite } from "@/platform/onboarding/create-first-site";
import type { OnboardingAnswers } from "@/platform/onboarding/onboarding-types";
import type { Site } from "@prisma/client";

export type CreateSiteFromOnboardingInput = {
  ownerUserId: string;
  answers: OnboardingAnswers;
};

/**
 * Generates a personalized draft from wizard answers and persists it as an owned site.
 * Atomic; status stays DRAFT (no publish, no hosting) — preview/export model applies.
 */
export async function createSiteFromOnboarding(
  input: CreateSiteFromOnboardingInput,
): Promise<Site> {
  const { site, pages } = buildOnboardingDraft(input.answers);

  return persistGeneratedSite({
    ownerUserId: input.ownerUserId,
    siteName: input.answers.businessName,
    templateSite: site,
    pages,
  });
}
