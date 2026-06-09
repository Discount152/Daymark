import type {
  OnboardingProofAvailability,
  OnboardingSiteType,
  OnboardingVisitorGoal,
} from "@/platform/onboarding/onboarding-types";

export type WizardOption<T extends string> = {
  value: T;
  label: string;
  hint: string;
};

export const SITE_TYPE_OPTIONS: readonly WizardOption<OnboardingSiteType>[] = [
  {
    value: "services",
    label: "A service business",
    hint: "I do work for clients — trades, consulting, agencies, or professional services.",
  },
  {
    value: "local-place",
    label: "A local place customers visit",
    hint: "A shop, studio, salon, restaurant, or venue people come to in person.",
  },
  {
    value: "creative-work",
    label: "A portfolio of my work",
    hint: "Photography, design, art, or studio work that should be seen visually.",
  },
  {
    value: "products",
    label: "A product showcase",
    hint: "Show products and drive inquiries — no online checkout yet.",
  },
  {
    value: "single-offer",
    label: "A landing page for one offer",
    hint: "A campaign, waitlist, or single offer with one clear action.",
  },
  {
    value: "personal",
    label: "A personal or professional brand",
    hint: "Coach, creator, freelancer, or independent professional.",
  },
];

export const VISITOR_GOAL_OPTIONS: readonly WizardOption<OnboardingVisitorGoal>[] = [
  { value: "contact", label: "Call or message me", hint: "Get in touch directly." },
  { value: "visit", label: "Visit me in person", hint: "Find my location and hours." },
  {
    value: "quote",
    label: "Request a quote or estimate",
    hint: "Ask about pricing or a project.",
  },
  { value: "view-work", label: "View my work", hint: "Browse a portfolio or gallery." },
  {
    value: "browse-products",
    label: "Browse what I offer",
    hint: "Look through products or services.",
  },
  {
    value: "learn-signup",
    label: "Learn about me or sign up",
    hint: "Understand who I am or join an offer.",
  },
];

export const PROOF_OPTIONS: readonly WizardOption<OnboardingProofAvailability>[] = [
  {
    value: "yes",
    label: "Yes, I have real reviews or testimonials",
    hint: "We will add a testimonials section with placeholders for you to replace.",
  },
  {
    value: "later",
    label: "Not yet — I will add them later",
    hint: "We will leave the section out so your site never shows fake quotes.",
  },
  {
    value: "no",
    label: "No, leave that section out",
    hint: "We will skip testimonials entirely.",
  },
];

export function labelForOption<T extends string>(
  options: readonly WizardOption<T>[],
  value: T | null,
): string {
  if (value === null) {
    return "Not chosen";
  }
  return options.find((option) => option.value === value)?.label ?? "Not chosen";
}
