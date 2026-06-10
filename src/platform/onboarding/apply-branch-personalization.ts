import type {
  ContactMethod,
  InquiryMethod,
  LocalVisitorAction,
  OnboardingAnswers,
  TrustSignalId,
  VisitMode,
} from "@/platform/onboarding/onboarding-types";

const TRUST_PHRASES: Record<TrustSignalId, string> = {
  licensed: "licensed",
  insured: "insured",
  "years-open": "established with years of experience",
  "fast-response": "known for fast response",
  "family-owned": "family-owned",
};

const CONTACT_CTA: Record<ContactMethod, string> = {
  call: "Call us",
  form: "Contact us",
  quote: "Request a quote",
  "external-booking": "Book online",
};

const LOCAL_ACTION_CTA: Record<LocalVisitorAction, string> = {
  directions: "Get directions",
  call: "Call us",
  contact: "Contact us",
  menu: "View offerings",
};

const INQUIRY_CTA: Record<InquiryMethod, string> = {
  email: "Send an email",
  form: "Get in touch",
  "external-booking": "Book a session",
  social: "Message us",
};

const VISIT_MODE_PREFIX: Record<VisitMode, string> = {
  "in-person": "Walk-ins welcome.",
  "appointment-only": "Visits are by appointment.",
  remote: "Mobile and remote service available.",
};

function joinPhrases(items: readonly string[]): string {
  if (items.length === 0) {
    return "";
  }
  if (items.length === 1) {
    return items[0];
  }
  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function joinOfferings(items: readonly string[]): string {
  if (items.length === 1) {
    return items[0];
  }
  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export type BranchPersonalization = {
  heroPrefix: string | null;
  faqOverrides: readonly { index: number; question: string; answer: string }[];
  ctaLabel: string;
};

export function personalizeFromBranchAnswers(
  answers: OnboardingAnswers,
  defaultCtaLabel: string,
): BranchPersonalization {
  const heroParts: string[] = [];
  const faqOverrides: { index: number; question: string; answer: string }[] = [];
  let ctaLabel: string | null = null;

  switch (answers.archetypeId) {
    case "service-business": {
      if (answers.serviceArea) {
        heroParts.push(`Serving ${answers.serviceArea}.`);
        if (answers.offerings.length === 0) {
          faqOverrides.push({
            index: 0,
            question: "Where do you serve customers?",
            answer: `We serve ${answers.serviceArea}. Add more detail about your service area in your own words.`,
          });
        }
      }
      if (answers.trustSignals.length > 0) {
        const phrases = answers.trustSignals.map((id) => TRUST_PHRASES[id]);
        heroParts.push(`We're ${joinPhrases(phrases)}.`);
        faqOverrides.push({
          index: 1,
          question: "Why should customers trust you?",
          answer: `We're ${joinPhrases(phrases)}. Replace this with your own credentials and proof points.`,
        });
      }
      if (answers.contactMethod) {
        ctaLabel = CONTACT_CTA[answers.contactMethod];
      }
      break;
    }
    case "local-business": {
      if (answers.visitMode) {
        heroParts.push(VISIT_MODE_PREFIX[answers.visitMode]);
      }
      if (answers.location) {
        heroParts.push(`Find us at ${answers.location}.`);
      }
      if (answers.hours) {
        faqOverrides.push({
          index: 0,
          question: "Where are you located and what are your hours?",
          answer: [
            answers.location ? `We're at ${answers.location}.` : null,
            `Hours: ${answers.hours}.`,
            "Update this with your full address and any holiday hours.",
          ]
            .filter(Boolean)
            .join(" "),
        });
      } else if (answers.location) {
        faqOverrides.push({
          index: 0,
          question: "Where are you located?",
          answer: `We're at ${answers.location}. Add your hours and any visit details in the editor.`,
        });
      }
      if (answers.visitNotes) {
        faqOverrides.push({
          index: 1,
          question: "What should visitors know before coming?",
          answer: `${answers.visitNotes} Add parking, walk-in, or appointment details as needed.`,
        });
      }
      if (answers.localVisitorAction) {
        ctaLabel = LOCAL_ACTION_CTA[answers.localVisitorAction];
      }
      break;
    }
    case "studio-portfolio": {
      if (answers.workType) {
        heroParts.push(`Specializing in ${answers.workType.toLowerCase()}.`);
      }
      if (answers.specialties.length > 0) {
        faqOverrides.push({
          index: 0,
          question: "What project types do you want more of?",
          answer: `We're looking for more work in ${joinOfferings(answers.specialties)}. Add detail about each type in the editor.`,
        });
      } else if (answers.workType) {
        faqOverrides.push({
          index: 0,
          question: "What kind of work do you take on?",
          answer: `We focus on ${answers.workType.toLowerCase()}. Describe your specialties and the projects you want more of.`,
        });
      }
      if (answers.inquiryMethod) {
        ctaLabel = INQUIRY_CTA[answers.inquiryMethod];
      }
      if (answers.pricingDisplay === "starting-at" && answers.pricingStartingAt) {
        faqOverrides.push({
          index: 1,
          question: "What does pricing look like?",
          answer: `Projects start at ${answers.pricingStartingAt}. Update this with your real pricing and what is included.`,
        });
      } else if (answers.pricingDisplay === "custom-quote") {
        faqOverrides.push({
          index: 1,
          question: "What does pricing look like?",
          answer:
            "Pricing is quoted per project based on scope. Explain your process for estimates in your own words.",
        });
      } else if (answers.pricingDisplay === "none") {
        faqOverrides.push({
          index: 1,
          question: "What does pricing look like?",
          answer:
            "Pricing is available on inquiry. Describe how you quote projects without inventing numbers.",
        });
      }
      break;
    }
    case "personal-brand": {
      if (answers.contactMethod) {
        ctaLabel = CONTACT_CTA[answers.contactMethod];
      }
      break;
    }
    default:
      break;
  }

  if (answers.imagePlan === "later") {
    faqOverrides.push({
      index: 2,
      question: "Where do I add photos?",
      answer:
        "Add your logo, product shots, and marketing images in the editor when you're ready. We don't insert placeholder images in your draft.",
    });
  }

  return {
    heroPrefix: heroParts.length > 0 ? heroParts.join(" ") : null,
    faqOverrides,
    ctaLabel: ctaLabel ?? defaultCtaLabel,
  };
}
