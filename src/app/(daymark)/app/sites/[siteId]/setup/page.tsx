import { auth } from "@/auth";
import { Container } from "@atlasfront/core/components/layout/container";
import { buildPageMetadata } from "@/lib/metadata";
import { requireSiteOwner } from "@/platform/editor/persisted-editor/require-site-owner";
import { ONBOARDING_FIRST_SECTION_ID } from "@/platform/onboarding/build-onboarding-draft";
import { reapplyOnboardingToSite } from "@/platform/onboarding/reapply-onboarding-to-site";
import { validateOnboardingAnswers } from "@/platform/onboarding/validate-onboarding-answers";
import type { OnboardingAnswers } from "@/platform/onboarding/onboarding-types";
import { OnboardingWizard } from "@/platform/onboarding/wizard/onboarding-wizard";
import { redirect } from "next/navigation";

type SiteSetupPageProps = {
  params: Promise<{ siteId: string }>;
};

export async function generateMetadata({ params }: SiteSetupPageProps) {
  const { siteId } = await params;
  return {
    ...buildPageMetadata({
      title: "Redo setup",
      description:
        "Re-run the get-started wizard and replace your homepage draft with a new structure.",
      pathname: `/app/sites/${siteId}/setup`,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function SiteSetupPage({ params }: SiteSetupPageProps) {
  const { siteId } = await params;
  const callbackUrl = `/app/sites/${siteId}/setup`;

  const { site } = await requireSiteOwner(siteId, callbackUrl);
  const editorPath = `/app/sites/${siteId}/editor`;

  async function reapplySetupAction(payload: OnboardingAnswers) {
    "use server";

    const actionSession = await auth();
    if (!actionSession?.user?.id) {
      return { error: "Your session expired. Please sign in again." };
    }

    const validation = validateOnboardingAnswers(payload);
    if (!validation.ok) {
      return { error: validation.error };
    }

    let result;
    try {
      result = await reapplyOnboardingToSite({
        siteId,
        ownerUserId: actionSession.user.id,
        answers: validation.answers,
      });
    } catch {
      return { error: "Could not apply setup changes. Try again." };
    }

    if (!result.ok) {
      if (result.code === "no_home_draft") {
        return { error: "This site has no homepage draft to update." };
      }
      return { error: "Site not found or could not be updated." };
    }

    redirect(
      `/app/sites/${siteId}/editor?section=${result.firstSectionId ?? ONBOARDING_FIRST_SECTION_ID}&onboarded=1`,
    );
  }

  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <p className="mb-6 text-center text-xs text-muted-foreground">
        Redo setup for{" "}
        <span className="font-medium text-foreground">{site.name}</span>. This
        replaces your homepage draft only — not your published snapshot.
      </p>
      <OnboardingWizard
        mode="reapply"
        initialBusinessName={site.name}
        exitHref={editorPath}
        onSubmit={reapplySetupAction}
      />
    </Container>
  );
}
