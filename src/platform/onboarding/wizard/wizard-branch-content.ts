import type {
  ContactMethod,
  InquiryMethod,
  LocalVisitorAction,
  OnboardingImagePlan,
  PricingDisplay,
  SiteArchetypeId,
  TrustSignalId,
  VisitMode,
} from "@/platform/onboarding/onboarding-types";
import type { WizardOption } from "@/platform/onboarding/wizard/wizard-content";

export const TRUST_SIGNAL_OPTIONS: readonly WizardOption<TrustSignalId>[] = [
  { value: "licensed", label: "Licensed", hint: "Professional license or certification." },
  { value: "insured", label: "Insured", hint: "Carry appropriate insurance coverage." },
  { value: "years-open", label: "Years in business", hint: "Established track record." },
  { value: "fast-response", label: "Fast response", hint: "Quick replies and scheduling." },
  { value: "family-owned", label: "Family-owned", hint: "Local, owner-operated business." },
];

export const CONTACT_METHOD_OPTIONS: readonly WizardOption<ContactMethod>[] = [
  { value: "call", label: "Phone call", hint: "Visitors should call you." },
  { value: "form", label: "Contact form", hint: "Point to your contact page or form." },
  { value: "quote", label: "Quote request", hint: "Ask for project details before pricing." },
  {
    value: "external-booking",
    label: "External booking link",
    hint: "Use a scheduler you already have elsewhere.",
  },
];

export const VISIT_MODE_OPTIONS: readonly WizardOption<VisitMode>[] = [
  { value: "in-person", label: "Yes — walk-ins welcome", hint: "Customers visit your location." },
  {
    value: "appointment-only",
    label: "By appointment only",
    hint: "Visits need to be scheduled first.",
  },
  {
    value: "remote",
    label: "No — remote or mobile service",
    hint: "You go to customers or serve remotely.",
  },
];

export const LOCAL_ACTION_OPTIONS: readonly WizardOption<LocalVisitorAction>[] = [
  { value: "directions", label: "Get directions", hint: "Help visitors find you." },
  { value: "call", label: "Call", hint: "Phone is the first step." },
  { value: "contact", label: "Contact us", hint: "Form or message is the first step." },
  { value: "menu", label: "View menu or offerings", hint: "Show what you sell first." },
];

export const WORK_TYPE_OPTIONS: readonly WizardOption<string>[] = [
  { value: "Photography", label: "Photography", hint: "Portraits, events, commercial." },
  { value: "Design", label: "Design", hint: "Graphic, web, or brand design." },
  { value: "Salon & beauty", label: "Salon & beauty", hint: "Hair, nails, or styling." },
  { value: "Art & illustration", label: "Art & illustration", hint: "Fine art or illustration." },
  { value: "Interiors", label: "Interiors", hint: "Interior design or staging." },
  { value: "Other", label: "Other", hint: "Describe your own focus on the next screens." },
];

export const INQUIRY_METHOD_OPTIONS: readonly WizardOption<InquiryMethod>[] = [
  { value: "email", label: "Email", hint: "Visitors email you directly." },
  { value: "form", label: "Contact form", hint: "Use your Daymark contact page." },
  {
    value: "external-booking",
    label: "External booking link",
    hint: "Calendly or similar — link in the editor.",
  },
  { value: "social", label: "Social message", hint: "Instagram, DM, or profile link." },
];

export const PRICING_DISPLAY_OPTIONS: readonly WizardOption<PricingDisplay>[] = [
  { value: "none", label: "Do not show pricing", hint: "Quote on inquiry only." },
  { value: "starting-at", label: "Starting at…", hint: "Show a starting price you enter." },
  { value: "custom-quote", label: "Custom quote only", hint: "Say pricing varies by project." },
  { value: "later", label: "Add pricing later", hint: "Skip for now in the draft." },
];

export const IMAGE_PLAN_OPTIONS: readonly WizardOption<OnboardingImagePlan>[] = [
  {
    value: "later",
    label: "Add images later",
    hint: "Skip for now — add logos, product shots, and lifestyle photos in the editor.",
  },
  {
    value: "urls",
    label: "I have image links",
    hint: "Paste URLs you already host elsewhere. File upload is not available yet.",
  },
  {
    value: "skip",
    label: "No images for now",
    hint: "Your draft will not include photos until you add them.",
  },
];

export function imageUrlFieldCopy(archetypeId: SiteArchetypeId | null): {
  logoLabel: string;
  logoPlaceholder: string;
  chipsLabel: string;
  chipsPlaceholder: string;
  chipsAriaLabel: string;
} {
  if (archetypeId === "studio-portfolio") {
    return {
      logoLabel: "Logo or headshot URL (optional)",
      logoPlaceholder: "https://example.com/logo.png",
      chipsLabel: "Work sample URLs",
      chipsPlaceholder: "https://example.com/project.jpg",
      chipsAriaLabel: "Add a work sample URL",
    };
  }
  if (archetypeId === "product-brand") {
    return {
      logoLabel: "Logo or brand mark URL (optional)",
      logoPlaceholder: "https://example.com/logo.png",
      chipsLabel: "Product or lifestyle image URLs",
      chipsPlaceholder: "https://example.com/product.jpg",
      chipsAriaLabel: "Add a product or lifestyle image URL",
    };
  }
  return {
    logoLabel: "Logo or brand mark URL (optional)",
    logoPlaceholder: "https://example.com/logo.png",
    chipsLabel: "Marketing or lifestyle image URLs",
    chipsPlaceholder: "https://example.com/hero.jpg",
    chipsAriaLabel: "Add a marketing or lifestyle image URL",
  };
}

export function labelForTrustSignals(ids: readonly TrustSignalId[]): string {
  if (ids.length === 0) {
    return "None selected";
  }
  return ids
    .map((id) => TRUST_SIGNAL_OPTIONS.find((o) => o.value === id)?.label ?? id)
    .join(", ");
}

export function labelForEnumOption<T extends string>(
  options: readonly WizardOption<T>[],
  value: T | null,
): string {
  if (value === null) {
    return "Not chosen";
  }
  return options.find((o) => o.value === value)?.label ?? "Not chosen";
}
