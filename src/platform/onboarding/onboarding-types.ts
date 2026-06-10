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

/** Service-business branch: how visitors should start. */
export type ContactMethod = "call" | "form" | "quote" | "external-booking";

/** Local-business branch: in-person visit model. */
export type VisitMode = "in-person" | "appointment-only" | "remote";

/** Local-business branch: primary visitor action on the homepage. */
export type LocalVisitorAction = "directions" | "call" | "contact" | "menu";

/** Portfolio branch: how inquiries should happen. */
export type InquiryMethod = "email" | "form" | "external-booking" | "social";

/** Portfolio branch: whether and how pricing appears in the draft. */
export type PricingDisplay = "none" | "starting-at" | "custom-quote" | "later";

/** Branch images step: upload is not available in Phase 1 — URLs or defer. */
export type OnboardingImagePlan = "later" | "urls" | "skip";

/** Service-business branch: trust checklist items. */
export type TrustSignalId =
  | "licensed"
  | "insured"
  | "years-open"
  | "fast-response"
  | "family-owned";

/** Complete, validated wizard result handed to the draft generator. */
export type OnboardingAnswers = {
  businessName: string;
  siteType: OnboardingSiteType;
  visitorGoal: OnboardingVisitorGoal;
  archetypeId: SiteArchetypeId;
  proof: OnboardingProofAvailability;
  /** Branch: services, products, or menu categories (offering-led archetypes). */
  offerings: readonly string[];
  /** Branch: city, region, or service area (service-business). */
  serviceArea: string | null;
  /** Branch: trust checklist (service-business). */
  trustSignals: readonly TrustSignalId[];
  /** Branch: how customers start (service-business, personal-brand). */
  contactMethod: ContactMethod | null;
  /** Branch: in-person visit model (local-business). */
  visitMode: VisitMode | null;
  /** Branch: address or service area (local-business). */
  location: string | null;
  /** Branch: opening hours as free text (local-business). */
  hours: string | null;
  /** Branch: parking, walk-ins, appointments (local-business). */
  visitNotes: string | null;
  /** Branch: primary local visitor action (local-business). */
  localVisitorAction: LocalVisitorAction | null;
  /** Branch: kind of work shown (studio-portfolio). */
  workType: string | null;
  /** Branch: project types wanted (studio-portfolio). */
  specialties: readonly string[];
  /** Branch: how people inquire (studio-portfolio). */
  inquiryMethod: InquiryMethod | null;
  /** Branch: pricing visibility (studio-portfolio). */
  pricingDisplay: PricingDisplay | null;
  /** Branch: starting price when pricingDisplay is starting-at. */
  pricingStartingAt: string | null;
  /** Branch: logo or work-sample plan (service-business, studio-portfolio). */
  imagePlan: OnboardingImagePlan | null;
  /** Branch: optional logo URL when imagePlan is urls. */
  logoImageUrl: string | null;
  /** Branch: optional marketing, lifestyle, or work-sample URLs when imagePlan is urls. */
  workSampleUrls: readonly string[];
};

/** Max offerings captured by the branch question (homepage stays readable; add more detail in the editor). */
export const MAX_OFFERINGS = 12;
/** Max characters per offering entry. */
export const MAX_OFFERING_LENGTH = 60;
export const MAX_SPECIALTIES = 12;
export const MAX_SPECIALTY_LENGTH = 60;
export const MAX_SERVICE_AREA_LENGTH = 120;
export const MAX_LOCATION_LENGTH = 200;
export const MAX_HOURS_LENGTH = 120;
export const MAX_VISIT_NOTES_LENGTH = 200;
export const MAX_WORK_TYPE_LENGTH = 60;
export const MAX_PRICING_STARTING_AT_LENGTH = 40;
export const MAX_IMAGE_URL_LENGTH = 500;
export const MAX_WORK_SAMPLE_URLS = 8;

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
