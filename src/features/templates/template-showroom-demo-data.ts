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
    heroHeadline: "A short headline about the work you make.",
    featuredLabel: "Featured work",
    featuredSlots: [
      "Project image + short caption",
      "Project image + short caption",
      "Project image + short caption",
    ],
    aboutLabel: "About the studio",
    aboutPrompt: "A few honest lines about your practice.",
    inquiryLabel: "Start an inquiry",
    inquirySendLabel: "Send inquiry",
    rhythmSteps: [
      "work hero",
      "featured work",
      "specialties",
      "studio context",
      "inquiry",
    ],
  },
  "local-service": {
    heroPill: "Your service name",
    heroHeadline: "A clear promise about the service you provide.",
    featuredLabel: "Services",
    featuredSlots: [
      "Service area + scope",
      "What to expect",
      "How to get started",
    ],
    aboutLabel: "How it works",
    aboutPrompt: "A simple process from first contact to finished work.",
    inquiryLabel: "Get in touch",
    inquirySendLabel: "Send message",
    rhythmSteps: [
      "service promise",
      "trust / action",
      "services",
      "process",
      "contact",
    ],
  },
  "local-storefront": {
    heroPill: "Your place name",
    heroHeadline: "Help visitors understand what you offer in person.",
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
      "location hero",
      "visit info",
      "offerings",
      "visit guidance",
      "visit CTA",
    ],
  },
  "product-showcase": {
    heroPill: "Your product line",
    heroHeadline: "Present a product direction without implying checkout.",
    featuredLabel: "Collection",
    featuredSlots: [
      "Product image + caption",
      "Product image + caption",
      "Product image + caption",
    ],
    aboutLabel: "Materials & use",
    aboutPrompt: "Honest notes about what the line includes.",
    inquiryLabel: "Ask about products",
    inquirySendLabel: "Send inquiry",
    rhythmSteps: [
      "product hero",
      "collection",
      "materials",
      "use cases",
      "inquiry",
    ],
  },
  "personal-brand": {
    heroPill: "Your name",
    heroHeadline: "Introduce yourself and what you help people with.",
    featuredLabel: "What you offer",
    featuredSlots: [
      "Offer or service prompt",
      "Resource or link prompt",
      "Contact path",
    ],
    aboutLabel: "Your story",
    aboutPrompt: "A few honest lines about your background.",
    inquiryLabel: "Get in touch",
    inquirySendLabel: "Send message",
    rhythmSteps: ["intro hero", "who they help", "offers", "story", "contact"],
  },
  "single-offer": {
    heroPill: "Your offer name",
    heroHeadline: "One clear promise for a single campaign or launch.",
    featuredLabel: "What you get",
    featuredSlots: [
      "Benefit prompt",
      "Benefit prompt",
      "Benefit prompt",
    ],
    aboutLabel: "Common questions",
    aboutPrompt: "Short answers that reduce hesitation—no fake urgency.",
    inquiryLabel: "Take the next step",
    inquirySendLabel: "Get started",
    rhythmSteps: [
      "offer hero",
      "problem",
      "what you get",
      "benefits",
      "one CTA",
    ],
  },
};

export function getTemplateShowroomDemoConfig(
  slug: TemplateSlug,
): TemplateShowroomDemoConfig {
  return TEMPLATE_SHOWROOM_DEMO_BY_SLUG[slug];
}

export function getShowroomPreviewImageSrc(slug: TemplateSlug): string {
  return `/images/templates/${slug}.jpg`;
}
