import { getSiteArchetype } from "@/platform/onboarding/site-archetypes";
import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";
import { buildNewSiteSetupPath } from "@/platform/onboarding/new-site-setup-path";
import type { TemplateStartingPointItem } from "@atlasfront/core/components/sections/product-marketing/product-marketing.types";

const REASSURANCE =
  "You can change sections, wording, and direction after setup.";

/** Public marketing labels — may differ from wizard registry names. */
const PUBLIC_TEMPLATE_COPY: Record<
  SiteArchetypeId,
  { title: string; description: string }
> = {  "studio-portfolio": {
    title: "Portfolio / studio",
    description:
      "Show work, packages, and a clear path to inquire—without locking the layout.",
  },
  "service-business": {
    title: "Local service site",
    description:
      "Lead with trust, explain what you do, and make contact feel straightforward.",
  },
  "local-business": {
    title: "Local storefront",
    description:
      "Help visitors find hours, location, and how to visit or reach you in person.",
  },
  "product-brand": {
    title: "Product / simple offer",
    description:
      "Show what you sell or offer, answer common questions, and drive inquiry.",
  },
  "personal-brand": {
    title: "Personal brand",
    description:
      "Introduce who you are, what you offer, and why people should trust you.",
  },
  "landing-page": {
    title: "Single-offer landing page",
    description:
      "Focus one page on one action—a launch, waitlist, signup, or campaign.",
  },
};

export function getPublicTemplateTitle(archetypeId: SiteArchetypeId): string {
  return PUBLIC_TEMPLATE_COPY[archetypeId].title;
}

const TEMPLATE_ORDER: readonly SiteArchetypeId[] = [
  "studio-portfolio",
  "service-business",
  "local-business",
  "product-brand",
  "personal-brand",
  "landing-page",
];

function buildTemplateStartingPoint(
  archetypeId: SiteArchetypeId,
): TemplateStartingPointItem {
  const archetype = getSiteArchetype(archetypeId);
  const publicCopy = PUBLIC_TEMPLATE_COPY[archetypeId];

  return {
    id: archetypeId,
    title: publicCopy.title,
    description: publicCopy.description,
    bestFor: archetype.bestFor,
    startsWith: archetype.pageSummary,
    reassurance: REASSURANCE,
    primaryCta: {
      label: "Use this template",
      href: buildNewSiteSetupPath(archetypeId),
      icon: "arrow-right",
    },
  };
}

export const templatesPageContent = {
  intro: {
    kicker: "Starting points",
    title: "Choose a starting point, then shape it your way.",
    description:
      "Each option below is a refined first draft—not a finished site or a box you are stuck in. Pick the closest fit, walk through setup, and customize sections afterward.",
  },
  gallery: {
    kicker: "Refined directions",
    title: "Pick the closest fit.",
    description:
      "Six high-quality shapes mapped to the get-started wizard. You can still change copy, sections, and structure after setup.",
    items: TEMPLATE_ORDER.map(buildTemplateStartingPoint),
  },
  nextSteps: {
    kicker: "What happens next",
    title: "Setup still guides the details.",
    body:
      "Use this template chooser to pick a direction, then sign in and answer a few setup questions. Daymark generates an editable draft you can preview inside the product—no final hosting on Daymark, and export package generation is not live yet.",
    primaryCta: {
      label: "Start setup",
      href: buildNewSiteSetupPath(),
      icon: "arrow-right" as const,
    },
    secondaryCta: {
      label: "Back to homepage",
      href: "/",
      icon: "menu-lines" as const,
    },
  },
} as const;
