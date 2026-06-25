import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";
import { SITE_ARCHETYPE_IDS } from "@/platform/onboarding/onboarding-types";

/** Section types the onboarding generator may emit (E0 baseline; E1+/E2 extend). */
export type OnboardingSectionType =
  | "hero"
  | "media-hero"
  | "editorial-work"
  | "specialties-preview"
  | "studio-intro"
  | "action-info-band"
  | "services-preview"
  | "process-preview"
  | "offerings-preview"
  | "visit-guidance"
  | "faq-preview"
  | "marketing-cta"
  | "testimonials-preview";

/** Logical role within a draft profile — used for copy and branch personalization hooks. */
export type DraftSectionRole =
  | "hero"
  | "featured-work"
  | "specialties"
  | "studio-intro"
  | "action-info"
  | "services"
  | "process"
  | "offerings"
  | "visit-guidance"
  | "faq"
  | "cta"
  | "testimonials";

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

type E0DraftSectionRole = "hero" | "faq" | "cta" | "testimonials";

/** Shared E0 skeleton roles and ids; summary labels and CTA variant are per archetype. */
const E0_BASE_ROLES: readonly E0DraftSectionRole[] = [
  "hero",
  "faq",
  "cta",
  "testimonials",
] as const;

const E0_TYPE_BY_ROLE: Record<E0DraftSectionRole, OnboardingSectionType> = {
  hero: "hero",
  faq: "faq-preview",
  cta: "marketing-cta",
  testimonials: "testimonials-preview",
};

const E0_ID_BY_ROLE: Record<E0DraftSectionRole, string> = {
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

function studioPortfolioProfile(): ArchetypeDraftProfile {
  return {
    archetypeId: "studio-portfolio",
    sections: [
      {
        role: "hero",
        id: DRAFT_HERO_SECTION_ID,
        type: "media-hero",
        summaryLabel: "Media/work-first hero",
      },
      {
        role: "featured-work",
        id: "featured-work",
        type: "editorial-work",
        summaryLabel: "Featured work mosaic",
      },
      {
        role: "specialties",
        id: "studio-specialties",
        type: "specialties-preview",
        summaryLabel: "Specialties & creative services",
      },
      {
        role: "studio-intro",
        id: "studio-intro",
        type: "studio-intro",
        summaryLabel: "Studio context & working style",
      },
      {
        role: "cta",
        id: "cta-primary",
        type: "marketing-cta",
        summaryLabel: "Inquiry call to action",
        variant: "row",
      },
      {
        role: "testimonials",
        id: "proof-testimonials",
        type: "testimonials-preview",
        summaryLabel: "Client praise (optional)",
        requiresProof: true,
      },
    ],
  };
}

/** E2: local-service starter — trust/action band, services, process; distinct from E0 and storefront. */
function serviceBusinessProfile(): ArchetypeDraftProfile {
  return {
    archetypeId: "service-business",
    sections: [
      {
        role: "hero",
        id: DRAFT_HERO_SECTION_ID,
        type: "hero",
        summaryLabel: "Service-focused hero",
      },
      {
        role: "action-info",
        id: "service-trust-band",
        type: "action-info-band",
        summaryLabel: "Trust & service promise",
      },
      {
        role: "services",
        id: "services-overview",
        type: "services-preview",
        summaryLabel: "Services overview",
      },
      {
        role: "process",
        id: "service-process",
        type: "process-preview",
        summaryLabel: "How it works",
      },
      {
        role: "cta",
        id: "cta-primary",
        type: "marketing-cta",
        summaryLabel: "Contact call to action",
        variant: "row",
      },
      {
        role: "testimonials",
        id: "proof-testimonials",
        type: "testimonials-preview",
        summaryLabel: "Customer feedback (optional)",
        requiresProof: true,
      },
    ],
  };
}

/** E2: local-storefront starter — place-led, visit info, offerings, visit guidance; distinct from local-service. */
function localBusinessProfile(): ArchetypeDraftProfile {
  return {
    archetypeId: "local-business",
    sections: [
      {
        role: "hero",
        id: DRAFT_HERO_SECTION_ID,
        type: "hero",
        summaryLabel: "Place-led hero",
      },
      {
        role: "action-info",
        id: "visit-info-band",
        type: "action-info-band",
        summaryLabel: "Visit info & directions",
      },
      {
        role: "offerings",
        id: "storefront-offerings",
        type: "offerings-preview",
        summaryLabel: "What we offer",
      },
      {
        role: "visit-guidance",
        id: "visit-guidance",
        type: "visit-guidance",
        summaryLabel: "Plan your visit",
      },
      {
        role: "cta",
        id: "cta-primary",
        type: "marketing-cta",
        summaryLabel: "Get directions / contact",
        variant: "row",
      },
      {
        role: "testimonials",
        id: "proof-testimonials",
        type: "testimonials-preview",
        summaryLabel: "Reviews (optional)",
        requiresProof: true,
      },
    ],
  };
}

const ARCHETYPE_DRAFT_PROFILES: Record<SiteArchetypeId, ArchetypeDraftProfile> = {
  "service-business": serviceBusinessProfile(),
  "local-business": localBusinessProfile(),
  "studio-portfolio": studioPortfolioProfile(),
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

/** Archetypes with a differentiated (non-E0) draft profile: E1 portfolio, E2 local service/storefront. */
const DIFFERENTIATED_ARCHETYPE_IDS: ReadonlySet<SiteArchetypeId> = new Set([
  "studio-portfolio",
  "service-business",
  "local-business",
]);

/** Archetypes still on the shared E0 hero → faq → cta → proof skeleton. */
export const E0_SKELETON_ARCHETYPE_IDS = SITE_ARCHETYPE_IDS.filter(
  (id) => !DIFFERENTIATED_ARCHETYPE_IDS.has(id),
);

export function isE0SkeletonArchetype(id: SiteArchetypeId): boolean {
  return !DIFFERENTIATED_ARCHETYPE_IDS.has(id);
}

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
