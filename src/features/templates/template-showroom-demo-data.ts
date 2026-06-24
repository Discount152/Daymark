import type { TemplateSlug } from "@/platform/templates/template-registry.types";

export type TemplateShowroomDemoConfig = {
  heroPill: string;
  heroHeadline: string;
  featuredLabel: string;
  featuredSlots: readonly [string, string, string];
  aboutLabel: string;
  aboutPrompt: string;
  inquiryLabel: string;
  inquirySendLabel: string;
  rhythmSteps: readonly string[];
};

export const TEMPLATE_SHOWROOM_DEMO_BY_SLUG: Record<
  TemplateSlug,
  TemplateShowroomDemoConfig
> = {
  "portfolio-studio": {
    heroPill: "Your studio name",
    heroHeadline: "Work that speaks before the bio does.",
    featuredLabel: "Featured work",
    featuredSlots: [
      "Project image + short caption",
      "Project image + short caption",
      "Project image + short caption",
    ],
    aboutLabel: "About the studio",
    aboutPrompt: "A few honest lines about your practice.",
    inquiryLabel: "Start an inquiry",
    inquirySendLabel: "Inquire about a project",
    rhythmSteps: [
      "Visual work hero",
      "Featured work",
      "Specialties",
      "Studio context",
      "Inquire about a project",
    ],
  },
  "local-service": {
    heroPill: "Your service name",
    heroHeadline: "Clear service promise, straightforward next step.",
    featuredLabel: "Services",
    featuredSlots: [
      "Service area + scope",
      "What to expect",
      "How to get started",
    ],
    aboutLabel: "How we work",
    aboutPrompt: "A simple process from first contact to finished work.",
    inquiryLabel: "Get in touch",
    inquirySendLabel: "Request an estimate",
    rhythmSteps: [
      "Service promise",
      "Trust & contact band",
      "Services",
      "How we work",
      "Request an estimate",
    ],
  },
  "local-storefront": {
    heroPill: "Your place name",
    heroHeadline: "Find us, visit us, know what to expect.",
    featuredLabel: "Visit information",
    featuredSlots: [
      "Hours + location prompt",
      "What to expect inside",
      "Seasonal highlights",
    ],
    aboutLabel: "About the place",
    aboutPrompt: "A welcoming summary of the storefront experience.",
    inquiryLabel: "Plan your visit",
    inquirySendLabel: "Contact us",
    rhythmSteps: [
      "Location hero",
      "Visit info",
      "What we offer",
      "Plan your visit",
      "Plan a visit / contact",
    ],
  },
  "product-showcase": {
    heroPill: "Your product line",
    heroHeadline: "A lookbook, not a checkout.",
    featuredLabel: "The collection",
    featuredSlots: [
      "Product image + caption",
      "Product image + caption",
      "Product image + caption",
    ],
    aboutLabel: "Materials & detail",
    aboutPrompt: "Honest notes about what the line includes.",
    inquiryLabel: "Ask about products",
    inquirySendLabel: "Ask about the collection",
    rhythmSteps: [
      "Product hero",
      "The collection",
      "Materials & detail",
      "Use cases",
      "Ask about the collection",
    ],
  },
  "personal-brand": {
    heroPill: "Your name",
    heroHeadline: "Who I am, who I help, what I offer.",
    featuredLabel: "Offers & resources",
    featuredSlots: [
      "Offer or service prompt",
      "Resource or link prompt",
      "Contact path",
    ],
    aboutLabel: "My story",
    aboutPrompt: "A few honest lines about your background.",
    inquiryLabel: "Get in touch",
    inquirySendLabel: "Start a conversation",
    rhythmSteps: [
      "Intro hero",
      "Who I help",
      "Offers & resources",
      "My story",
      "Start a conversation",
    ],
  },
  "single-offer": {
    heroPill: "Your offer name",
    heroHeadline: "One offer. One clear next step.",
    featuredLabel: "What you get",
    featuredSlots: [
      "Benefit prompt",
      "Benefit prompt",
      "Benefit prompt",
    ],
    aboutLabel: "Benefits & FAQ",
    aboutPrompt: "Short answers that reduce hesitation—no fake urgency.",
    inquiryLabel: "Take the next step",
    inquirySendLabel: "Register interest",
    rhythmSteps: [
      "Offer hero",
      "The problem",
      "What you get",
      "Benefits & FAQ",
      "Register interest",
    ],
  },
};

export function getTemplateShowroomDemoConfig(
  slug: TemplateSlug,
): TemplateShowroomDemoConfig {
  return TEMPLATE_SHOWROOM_DEMO_BY_SLUG[slug];
}

export function getFeaturedSlotElementKey(
  slug: TemplateSlug,
  index: number,
): string {
  return `${slug}-featured-slot-${index}`;
}
