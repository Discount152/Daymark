import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";
import { SITE_ARCHETYPE_IDS } from "@/platform/onboarding/onboarding-types";

/** Section types the onboarding generator may emit (E0 baseline; E1+ may extend). */
export type OnboardingSectionType =
  | "hero"
  | "faq-preview"
  | "marketing-cta"
  | "testimonials-preview";

/** Logical role within a draft profile — used for copy and branch personalization hooks. */
export type DraftSectionRole = "hero" | "faq" | "cta" | "testimonials";

/**
 * Declarative section slot for an archetype homepage draft.
 * E0: all six archetypes share the same skeleton; profiles are per-archetype so E1 can diverge safely.
 */
export type DraftSectionBlueprint = {
  role: DraftSectionRole;
  id: string;
  type: OnboardingSectionType;
  variant?: "stack" | "row";
  /** Included only when wizard proof answer is `"yes"`. */
  requiresProof?: boolean;
};

export type ArchetypeDraftProfile = {
  archetypeId: SiteArchetypeId;
  /** Plain-language section list for the wizard review screen. */
  pageSummary: readonly string[];
  sections: readonly DraftSectionBlueprint[];
};

/** First section id — editor deep-link after onboarding (`?section=`). */
export const DRAFT_HERO_SECTION_ID = "hero-main";

const PROOF_OPTIONAL_SUMMARY = "Social proof (optional)";

/** Shared E0 skeleton; each archetype owns a profile instance for future section divergence. */
const E0_BASE_BLUEPRINTS: readonly DraftSectionBlueprint[] = [
  {
    role: "hero",
    id: DRAFT_HERO_SECTION_ID,
    type: "hero",
  },
  {
    role: "faq",
    id: "highlights-faq",
    type: "faq-preview",
  },
  {
    role: "cta",
    id: "cta-primary",
    type: "marketing-cta",
  },
  {
    role: "testimonials",
    id: "proof-testimonials",
    type: "testimonials-preview",
    requiresProof: true,
  },
] as const;

function e0Profile(
  archetypeId: SiteArchetypeId,
  pageSummary: readonly string[],
  ctaVariant: "stack" | "row" = "row",
): ArchetypeDraftProfile {
  const sections = E0_BASE_BLUEPRINTS.map((blueprint) =>
    blueprint.role === "cta" ? { ...blueprint, variant: ctaVariant } : blueprint,
  );
  return { archetypeId, pageSummary, sections };
}

const ARCHETYPE_DRAFT_PROFILES: Record<SiteArchetypeId, ArchetypeDraftProfile> = {
  "service-business": e0Profile("service-business", [
    "Service-focused hero",
    "Common questions",
    "Customer feedback (optional)",
    "Contact call to action",
  ]),
  "local-business": e0Profile("local-business", [
    "Location-forward hero",
    "Visit and hours questions",
    "Reviews (optional)",
    "Get directions / contact call to action",
  ]),
  "studio-portfolio": e0Profile("studio-portfolio", [
    "Work-forward hero",
    "About your work",
    "Featured praise (optional)",
    "Inquiry call to action",
  ]),
  "product-brand": e0Profile("product-brand", [
    "Product-forward hero",
    "Product questions",
    "Customer love (optional)",
    "Inquiry call to action",
  ]),
  "landing-page": e0Profile(
    "landing-page",
    [
      "One-offer hero",
      "Objection-handling questions",
      "Primary call to action",
      PROOF_OPTIONAL_SUMMARY,
    ],
    "stack",
  ),
  "personal-brand": e0Profile("personal-brand", [
    "Personal introduction hero",
    "About and offerings",
    "Recommendations (optional)",
    "Get in touch call to action",
  ]),
};

export function getArchetypeDraftProfile(
  archetypeId: SiteArchetypeId,
): ArchetypeDraftProfile {
  return ARCHETYPE_DRAFT_PROFILES[archetypeId];
}

/** All registered draft profiles — one per site archetype. */
export function listArchetypeDraftProfiles(): readonly ArchetypeDraftProfile[] {
  return SITE_ARCHETYPE_IDS.map((id) => ARCHETYPE_DRAFT_PROFILES[id]);
}

/** Section blueprints always emitted (excludes proof-gated slots). */
export function getAlwaysIncludedBlueprints(
  profile: ArchetypeDraftProfile,
): readonly DraftSectionBlueprint[] {
  return profile.sections.filter((section) => !section.requiresProof);
}

/** Section types in order for a given proof choice. */
export function resolveProfileSectionTypes(
  profile: ArchetypeDraftProfile,
  proof: "yes" | "no" | "later",
): readonly OnboardingSectionType[] {
  return profile.sections
    .filter((section) => !section.requiresProof || proof === "yes")
    .map((section) => section.type);
}
