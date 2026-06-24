import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";
import { getArchetypeDraftProfile } from "@/platform/onboarding/archetype-draft-profiles";

/**
 * Plain-language presentation for each generated draft structure.
 * Labels never expose internal recipe names (user-stories.md, Story 2 UX notes).
 */
export type SiteArchetype = {
  id: SiteArchetypeId;
  /** Customer-facing name. */
  label: string;
  /** One-line summary of what this structure is for. */
  tagline: string;
  /** Who it fits best — shown on the recommendation screen. */
  bestFor: string;
  /** Ordered homepage sections, in plain language, for the review screen. */
  pageSummary: readonly string[];
};

const SITE_ARCHETYPE_META: Record<
  SiteArchetypeId,
  Omit<SiteArchetype, "pageSummary">
> = {
  "service-business": {
    id: "service-business",
    label: "Service business site",
    tagline: "Explain what you do, build trust, and make it easy to get in touch.",
    bestFor:
      "Service providers, trades, agencies, and consultants who win work through inquiries.",
  },
  "local-business": {
    id: "local-business",
    label: "Local business site",
    tagline: "Help visitors find your hours, location, and how to visit or contact you.",
    bestFor: "Shops, studios, restaurants, and places customers visit in person.",
  },
  "studio-portfolio": {
    id: "studio-portfolio",
    label: "Portfolio site",
    tagline: "Put your work first and make it easy for people to inquire.",
    bestFor:
      "Photographers, designers, salons, artists, and studios led by visual work.",
  },
  "product-brand": {
    id: "product-brand",
    label: "Product showcase site",
    tagline: "Show your products and drive inquiries — no checkout required.",
    bestFor: "Makers and brands showcasing products without online checkout yet.",
  },
  "landing-page": {
    id: "landing-page",
    label: "Single-offer landing page",
    tagline: "Focus every visitor on one clear action.",
    bestFor:
      "Campaigns, waitlists, and single-offer pages that need one strong call to action.",
  },
  "personal-brand": {
    id: "personal-brand",
    label: "Personal brand site",
    tagline: "Introduce who you are, what you offer, and why people should trust you.",
    bestFor: "Coaches, creators, freelancers, and independent professionals.",
  },
};

function buildSiteArchetype(id: SiteArchetypeId): SiteArchetype {
  return {
    ...SITE_ARCHETYPE_META[id],
    pageSummary: getArchetypeDraftProfile(id).pageSummary,
  };
}

export const SITE_ARCHETYPES: Record<SiteArchetypeId, SiteArchetype> = {
  "service-business": buildSiteArchetype("service-business"),
  "local-business": buildSiteArchetype("local-business"),
  "studio-portfolio": buildSiteArchetype("studio-portfolio"),
  "product-brand": buildSiteArchetype("product-brand"),
  "landing-page": buildSiteArchetype("landing-page"),
  "personal-brand": buildSiteArchetype("personal-brand"),
};

export const SITE_ARCHETYPE_LIST: readonly SiteArchetype[] = Object.values(
  SITE_ARCHETYPES,
);

export function getSiteArchetype(id: SiteArchetypeId): SiteArchetype {
  return SITE_ARCHETYPES[id];
}
