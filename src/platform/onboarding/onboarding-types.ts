/**
 * Get-started wizard answer model (Phase 1 self-service ingestion).
 * Captures only the information that changes the generated draft — see `docs/solutions/onboarding-wizard.md`.
 */

/** Plain-language "what are you making?" choice (wizard step 2). */
export type OnboardingSiteType =
  | "services"
  | "local-place"
  | "creative-work"
  | "products"
  | "single-offer"
  | "personal";

/** Primary visitor action (wizard step 3) — refines the recommendation. */
export type OnboardingVisitorGoal =
  | "contact"
  | "visit"
  | "quote"
  | "view-work"
  | "browse-products"
  | "learn-signup";

/** Generated draft structure. Maps to a homepage shape, not a hosted website. */
export type SiteArchetypeId =
  | "service-business"
  | "local-business"
  | "studio-portfolio"
  | "product-brand"
  | "landing-page"
  | "personal-brand";

/** Whether real proof exists — controls honest inclusion of a testimonials section. */
export type OnboardingProofAvailability = "yes" | "no" | "later";

/** Complete, validated wizard result handed to the draft generator. */
export type OnboardingAnswers = {
  businessName: string;
  siteType: OnboardingSiteType;
  visitorGoal: OnboardingVisitorGoal;
  archetypeId: SiteArchetypeId;
  proof: OnboardingProofAvailability;
};

export const SITE_ARCHETYPE_IDS: readonly SiteArchetypeId[] = [
  "service-business",
  "local-business",
  "studio-portfolio",
  "product-brand",
  "landing-page",
  "personal-brand",
];

export function isSiteArchetypeId(value: unknown): value is SiteArchetypeId {
  return (
    typeof value === "string" &&
    (SITE_ARCHETYPE_IDS as readonly string[]).includes(value)
  );
}
