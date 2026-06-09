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
  /**
   * Branch answer: the things the business offers (services/products/menu).
   * Only collected and used for offering-led archetypes; empty otherwise.
   */
  offerings: readonly string[];
};

/** Max offerings captured by the branch question (homepage stays readable; add more detail in the editor). */
export const MAX_OFFERINGS = 12;
/** Max characters per offering entry. */
export const MAX_OFFERING_LENGTH = 60;

/** Archetypes whose generated draft is improved by an offerings list. */
const OFFERINGS_ARCHETYPES: ReadonlySet<SiteArchetypeId> = new Set([
  "service-business",
  "local-business",
  "product-brand",
]);

export function archetypeSupportsOfferings(id: SiteArchetypeId): boolean {
  return OFFERINGS_ARCHETYPES.has(id);
}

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
