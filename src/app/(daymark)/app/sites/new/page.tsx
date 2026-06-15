import { auth } from "@/auth";
import { Container } from "@atlasfront/core/components/layout/container";
import { buildPageMetadata } from "@/lib/metadata";
import { createSiteFromOnboarding } from "@/platform/onboarding/create-site-from-onboarding";
import { ONBOARDING_FIRST_SECTION_ID } from "@/platform/onboarding/build-onboarding-draft";
import { buildNewSiteSetupPath } from "@/platform/onboarding/new-site-setup-path";
import { parseTemplateSearchParam } from "@/platform/onboarding/parse-template-search-param";
import { validateOnboardingAnswers } from "@/platform/onboarding/validate-onboarding-answers";
import type { OnboardingAnswers } from "@/platform/onboarding/onboarding-types";
import { OnboardingWizard } from "@/platform/onboarding/wizard/onboarding-wizard";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Create site",
  description:
    "Answer a few questions and Daymark builds a starter site you can edit and preview.",
  pathname: "/app/sites/new",
});

type NewSitePageProps = {
  searchParams: Promise<{ template?: string | string[] }>;
};

export default async function NewSitePage({ searchParams }: NewSitePageProps) {
  const query = await searchParams;
  const initialArchetypeId = parseTemplateSearchParam(query.template);
  const setupPath = buildNewSiteSetupPath(initialArchetypeId ?? undefined);
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/sign-in?callbackUrl=${encodeURIComponent(setupPath)}`);
  }

  async function createSiteAction(payload: OnboardingAnswers) {
    "use server";

    const actionSession = await auth();
    if (!actionSession?.user?.id) {
      return { error: "Your session expired. Please sign in again." };
    }

    const validation = validateOnboardingAnswers(payload);
    if (!validation.ok) {
      return { error: validation.error };
    }

    let site;
    try {
      site = await createSiteFromOnboarding({
        ownerUserId: actionSession.user.id,
        answers: validation.answers,
      });
    } catch {
      return { error: "Could not create the site. Try again." };
    }

    redirect(
      `/app/sites/${site.id}/editor?section=${ONBOARDING_FIRST_SECTION_ID}&onboarded=1`,
    );
  }

  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <OnboardingWizard
        initialArchetypeId={initialArchetypeId}
        onSubmit={createSiteAction}
      />
    </Container>
  );
}
