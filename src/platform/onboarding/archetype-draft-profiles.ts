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
  /** Registered section type emitted by the generator — single source of truth with the draft. */
  type: OnboardingSectionType;
  /** Plain-language label for the wizard review screen; derived in blueprint order. */
  summaryLabel: string;
  variant?: "stack" | "row";
  /** Included only when wizard proof answer is `"yes"`. */
  requiresProof?: boolean;
};

export type ArchetypeDraftProfile = {
  archetypeId: SiteArchetypeId;
  sections: readonly DraftSectionBlueprint[];
};

/** First section id — editor deep-link after onboarding (`?section=`). */
export const DRAFT_HERO_SECTION_ID = "hero-main";

/** Ordered summary labels matching blueprint order: hero → faq → cta → proof (optional). */
type E0SummaryLabels = readonly [string, string, string, string];

/** Shared E0 skeleton roles and ids; summary labels and CTA variant are per archetype. */
const E0_BASE_ROLES: readonly DraftSectionRole[] = [
  "hero",
  "faq",
  "cta",
  "testimonials",
] as const;

const E0_TYPE_BY_ROLE: Record<DraftSectionRole, OnboardingSectionType> = {
  hero: "hero",
  faq: "faq-preview",
  cta: "marketing-cta",
  testimonials: "testimonials-preview",
};

const E0_ID_BY_ROLE: Record<DraftSectionRole, string> = {
  hero: DRAFT_HERO_SECTION_ID,
  faq: "highlights-faq",
  cta: "cta-primary",
  testimonials: "proof-testimonials",
};

function buildE0Sections(
  summaryLabels: E0SummaryLabels,
  ctaVariant: "stack" | "row" = "row",
): readonly DraftSectionBlueprint[] {
  return E0_BASE_ROLES.map((role, index) => {
    const blueprint: DraftSectionBlueprint = {
      role,
      id: E0_ID_BY_ROLE[role],
      type: E0_TYPE_BY_ROLE[role],
      summaryLabel: summaryLabels[index]!,
      ...(role === "cta" ? { variant: ctaVariant } : {}),
      ...(role === "testimonials" ? { requiresProof: true } : {}),
    };
    return blueprint;
  });
}

function e0Profile(
  archetypeId: SiteArchetypeId,
  summaryLabels: E0SummaryLabels,
  ctaVariant: "stack" | "row" = "row",
): ArchetypeDraftProfile {
  return {
    archetypeId,
    sections: buildE0Sections(summaryLabels, ctaVariant),
  };
}

const ARCHETYPE_DRAFT_PROFILES: Record<SiteArchetypeId, ArchetypeDraftProfile> = {
  "service-business": e0Profile("service-business", [
    "Service-focused hero",
    "Common questions",
    "Contact call to action",
    "Customer feedback (optional)",
  ]),
  "local-business": e0Profile("local-business", [
    "Location-forward hero",
    "Visit and hours questions",
    "Get directions / contact call to action",
    "Reviews (optional)",
  ]),
  "studio-portfolio": e0Profile("studio-portfolio", [
    "Work-forward hero",
    "About your work",
    "Inquiry call to action",
    "Featured praise (optional)",
  ]),
  "product-brand": e0Profile("product-brand", [
    "Product-forward hero",
    "Product questions",
    "Inquiry call to action",
    "Customer love (optional)",
  ]),
  "landing-page": e0Profile(
    "landing-page",
    [
      "One-offer hero",
      "Objection-handling questions",
      "Primary call to action",
      "Social proof (optional)",
    ],
    "stack",
  ),
  "personal-brand": e0Profile("personal-brand", [
    "Personal introduction hero",
    "About and offerings",
    "Get in touch call to action",
    "Recommendations (optional)",
  ]),
};

export function getArchetypeDraftProfile(
  archetypeId: SiteArchetypeId,
): ArchetypeDraftProfile {
  return ARCHETYPE_DRAFT_PROFILES[archetypeId];
}

/** Wizard review screen — labels in blueprint order (includes proof optional slot). */
export function getArchetypePageSummary(
  archetypeId: SiteArchetypeId,
): readonly string[] {
  return getArchetypeDraftProfile(archetypeId).sections.map(
    (section) => section.summaryLabel,
  );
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

/** Summary labels for sections included in a generated draft (same order as types). */
export function resolveProfileSummaryLabelsForDraft(
  profile: ArchetypeDraftProfile,
  proof: "yes" | "no" | "later",
): readonly string[] {
  return profile.sections
    .filter((section) => !section.requiresProof || proof === "yes")
    .map((section) => section.summaryLabel);
}
