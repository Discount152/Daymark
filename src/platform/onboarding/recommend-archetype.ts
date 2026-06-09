import type {
  OnboardingSiteType,
  OnboardingVisitorGoal,
  SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";

export type ArchetypeRecommendation = {
  recommendedId: SiteArchetypeId;
  /** Two contextually-related fallbacks the user can switch to without penalty. */
  alternativeIds: readonly SiteArchetypeId[];
  /** Plain-language explanation of why this structure was recommended. */
  reason: string;
};

const SITE_TYPE_TO_ARCHETYPE: Record<OnboardingSiteType, SiteArchetypeId> = {
  services: "service-business",
  "local-place": "local-business",
  "creative-work": "studio-portfolio",
  products: "product-brand",
  "single-offer": "landing-page",
  personal: "personal-brand",
};

/**
 * Strong visitor-goal signals override the site-type default.
 * Example: "visit me in person" implies a local business even if the user picked "services".
 */
const GOAL_OVERRIDE: Partial<Record<OnboardingVisitorGoal, SiteArchetypeId>> = {
  visit: "local-business",
  "view-work": "studio-portfolio",
  "browse-products": "product-brand",
};

/** Relatedness graph for picking sensible alternatives when the recommendation is shown. */
const RELATED: Record<SiteArchetypeId, readonly SiteArchetypeId[]> = {
  "service-business": ["local-business", "personal-brand"],
  "local-business": ["service-business", "product-brand"],
  "studio-portfolio": ["personal-brand", "service-business"],
  "product-brand": ["local-business", "landing-page"],
  "landing-page": ["service-business", "product-brand"],
  "personal-brand": ["service-business", "studio-portfolio"],
};

function reasonFor(
  recommendedId: SiteArchetypeId,
  overridden: boolean,
): string {
  if (overridden) {
    switch (recommendedId) {
      case "local-business":
        return "Because visitors need to find and reach you in person, a location-forward layout fits best.";
      case "studio-portfolio":
        return "Because the main goal is to show your work, a portfolio-forward layout fits best.";
      case "product-brand":
        return "Because visitors are here to browse what you offer, a product-forward layout fits best.";
      default:
        break;
    }
  }
  switch (recommendedId) {
    case "service-business":
      return "A service-led layout helps visitors understand what you offer and how to contact you.";
    case "local-business":
      return "A location-forward layout helps visitors find your hours, location, and how to visit.";
    case "studio-portfolio":
      return "A portfolio-forward layout puts your work first and guides visitors to inquire.";
    case "product-brand":
      return "A product showcase layout highlights what you offer and drives inquiries.";
    case "landing-page":
      return "A single-offer layout focuses every visitor on one clear action.";
    case "personal-brand":
      return "A personal-brand layout introduces who you are and why people should trust you.";
  }
}

/**
 * Pure recommendation: combine the "what are you making?" and "visitor goal" answers
 * into one recommended structure plus two alternatives. No I/O, fully unit-tested.
 */
export function recommendArchetype(
  siteType: OnboardingSiteType,
  visitorGoal: OnboardingVisitorGoal,
): ArchetypeRecommendation {
  const base = SITE_TYPE_TO_ARCHETYPE[siteType];
  const override = GOAL_OVERRIDE[visitorGoal];
  const overridden = override !== undefined && override !== base;
  const recommendedId = overridden ? override : base;

  const alternatives = RELATED[recommendedId].filter(
    (id) => id !== recommendedId,
  );

  return {
    recommendedId,
    alternativeIds: alternatives.slice(0, 2),
    reason: reasonFor(recommendedId, overridden),
  };
}
