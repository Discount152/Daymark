import { validateSiteName } from "@/platform/onboarding/create-first-site";
import {
  isSiteArchetypeId,
  type OnboardingAnswers,
  type OnboardingProofAvailability,
  type OnboardingSiteType,
  type OnboardingVisitorGoal,
} from "@/platform/onboarding/onboarding-types";
import { sanitizeOnboardingBranchFields } from "@/platform/onboarding/sanitize-onboarding-branch";

const SITE_TYPES: readonly OnboardingSiteType[] = [
  "services",
  "local-place",
  "creative-work",
  "products",
  "single-offer",
  "personal",
];

const VISITOR_GOALS: readonly OnboardingVisitorGoal[] = [
  "contact",
  "visit",
  "quote",
  "view-work",
  "browse-products",
  "learn-signup",
];

const PROOF_VALUES: readonly OnboardingProofAvailability[] = ["yes", "no", "later"];

function inSet<T extends string>(set: readonly T[], value: unknown): value is T {
  return typeof value === "string" && (set as readonly string[]).includes(value);
}

export type ValidateOnboardingAnswersResult =
  | { ok: true; answers: OnboardingAnswers }
  | { ok: false; error: string };

/** Validates an untrusted wizard payload into typed answers, or returns a message. */
export function validateOnboardingAnswers(
  raw: unknown,
): ValidateOnboardingAnswersResult {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, error: "Missing onboarding answers." };
  }

  const record = raw as Record<string, unknown>;

  const nameResult = validateSiteName(
    typeof record.businessName === "string" ? record.businessName : "",
  );
  if (!nameResult.ok) {
    return { ok: false, error: nameResult.error };
  }

  if (!inSet(SITE_TYPES, record.siteType)) {
    return { ok: false, error: "Choose what kind of site you are making." };
  }
  if (!inSet(VISITOR_GOALS, record.visitorGoal)) {
    return { ok: false, error: "Choose what visitors should do first." };
  }
  if (!isSiteArchetypeId(record.archetypeId)) {
    return { ok: false, error: "Choose a site structure." };
  }
  if (!inSet(PROOF_VALUES, record.proof)) {
    return { ok: false, error: "Tell us whether you have real testimonials." };
  }

  return {
    ok: true,
    answers: {
      businessName: nameResult.name,
      siteType: record.siteType,
      visitorGoal: record.visitorGoal,
      archetypeId: record.archetypeId,
      proof: record.proof,
      ...sanitizeOnboardingBranchFields(record, record.archetypeId),
    },
  };
}
