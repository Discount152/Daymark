import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";
import { buildNewSiteSetupPath } from "@/platform/onboarding/new-site-setup-path";

/** Public marketing labels — may differ from wizard registry names. */
const PUBLIC_TEMPLATE_COPY: Record<
  SiteArchetypeId,
  { title: string; description: string }
> = {
  "studio-portfolio": {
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

export const templatesPageContent = {
  intro: {
    kicker: "Starter templates",
    title: "Browse starter templates, then preview each direction.",
    description:
      "Each card is a starting point—not a finished site or a hosted website. Click a template to open its showroom, then start setup when you are ready to customize and generate your export.",
  },
  nextSteps: {
    kicker: "What happens next",
    title: "Setup still guides the details.",
    body:
      "Preview a template in its showroom, then sign in and answer a few setup questions. Daymark generates an editable draft you can customize—no final hosting on Daymark, and export package generation is not live yet.",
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
