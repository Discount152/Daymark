import {
  DRAFT_HERO_SECTION_ID,
  getArchetypeDraftProfile,
  type DraftSectionBlueprint,
} from "@/platform/onboarding/archetype-draft-profiles";
import {
  archetypeSupportsOfferings,
  type OnboardingAnswers,
  type SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";
import { personalizeFromBranchAnswers } from "@/platform/onboarding/apply-branch-personalization";
import { createSectionDefault } from "@/platform/schema/defaults/create-section-defaults";
import { createMainStackPageLayout } from "@/platform/schema/layout-helpers";
import type { PageSchema, PageSectionSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export const ONBOARDING_HOME_PAGE_ID = "page-home";
/** Section the editor opens to first after generation (deep-linked via `?section=`). */
export const ONBOARDING_FIRST_SECTION_ID = DRAFT_HERO_SECTION_ID;

type ArchetypeCopy = {
  heroEyebrow: string;
  heroTitle: (name: string) => string;
  heroDescription: string;
  faqTitle: string;
  faqItems: readonly { question: string; answer: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaLabel: string;
  testimonialsTitle: string;
};

const PLACEHOLDER_QUOTE_A =
  "Add a short, real quote from a customer or collaborator once you have permission to share it.";
const PLACEHOLDER_QUOTE_B =
  "A second quote adds variety. Remove this block until you have real feedback to show.";
const PLACEHOLDER_ATTRIBUTION = "Placeholder — replace with a real name before publishing";

const ARCHETYPE_COPY: Record<SiteArchetypeId, ArchetypeCopy> = {
  "service-business": {
    heroEyebrow: "Services",
    heroTitle: (name) => `${name} — services people can trust`,
    heroDescription:
      "Introduce the services you offer, who they are for, and the first step a customer should take. Replace this placeholder with your own words.",
    faqTitle: "Common questions",
    faqItems: [
      {
        question: "What services do you offer?",
        answer:
          "List your main services in plain language. Keep the first answer short and welcoming.",
      },
      {
        question: "How do customers get started?",
        answer:
          "Explain the first step — a call, a form, or a quote request — without promising anything you have not set up yet.",
      },
    ],
    ctaTitle: "Ready to get started?",
    ctaBody:
      "Point this button to how customers actually reach you — a phone number, email, or external form. Update the label to match.",
    ctaLabel: "Contact us",
    testimonialsTitle: "Customer feedback",
  },
  "local-business": {
    heroEyebrow: "Visit us",
    heroTitle: (name) => `${name} — find us and stop by`,
    heroDescription:
      "Tell visitors where you are, when you are open, and what to expect. Replace this placeholder with your own location and welcome.",
    faqTitle: "Before you visit",
    faqItems: [
      {
        question: "Where are you located and what are your hours?",
        answer:
          "Add your address or service area and your opening hours. Note if visits are by appointment only.",
      },
      {
        question: "What should visitors know before coming?",
        answer:
          "Mention parking, walk-ins, or anything that helps a first-time visitor feel prepared.",
      },
    ],
    ctaTitle: "Plan your visit",
    ctaBody:
      "Point this button to directions, a phone number, or how visitors reach you. Update the label to match your primary action.",
    ctaLabel: "Get directions",
    testimonialsTitle: "What locals say",
  },
  "studio-portfolio": {
    heroEyebrow: "Portfolio",
    heroTitle: (name) => `${name} — selected work`,
    heroDescription:
      "Lead with the work you want more of. Add your best pieces in the editor, then describe your focus in a sentence or two.",
    faqTitle: "About the work",
    faqItems: [
      {
        question: "What kind of work do you take on?",
        answer:
          "Describe your specialties and the projects you want more of. Avoid claims you cannot back up.",
      },
      {
        question: "How do people inquire?",
        answer:
          "Explain how to start a project — email, a form, or an external booking link you already use.",
      },
    ],
    ctaTitle: "Like what you see?",
    ctaBody:
      "Point this button to how people should inquire about your work. Update the label and link to match.",
    ctaLabel: "Start an inquiry",
    testimonialsTitle: "Client praise",
  },
  "product-brand": {
    heroEyebrow: "Products",
    heroTitle: (name) => `${name} — see what we make`,
    heroDescription:
      "Showcase your products and what makes them worth a look. This site drives inquiries — it does not include a cart or checkout.",
    faqTitle: "About our products",
    faqItems: [
      {
        question: "What do you make or sell?",
        answer:
          "Describe your product range in plain language. Group items by category if that helps visitors.",
      },
      {
        question: "How do people order or inquire?",
        answer:
          "Explain how to buy or ask — an email, a form, or an external shop link. Daymark does not process payments yet.",
      },
    ],
    ctaTitle: "Interested?",
    ctaBody:
      "Point this button to how people inquire or buy elsewhere. Update the label and link to match.",
    ctaLabel: "Make an inquiry",
    testimonialsTitle: "Customer love",
  },
  "landing-page": {
    heroEyebrow: "One offer",
    heroTitle: (name) => `${name}`,
    heroDescription:
      "State one clear offer and who it is for. A focused page works best with a single action — swap this copy when your offer changes.",
    faqTitle: "Questions about this offer",
    faqItems: [
      {
        question: "Who is this for?",
        answer:
          "Describe your ideal customer in everyday language. Avoid claims you cannot support yet.",
      },
      {
        question: "What happens after someone responds?",
        answer:
          "Set expectations for follow-up so visitors know the next step before they act.",
      },
    ],
    ctaTitle: "Take the next step",
    ctaBody:
      "Use one primary action for this page. Point the button to how people respond, and update the label to match.",
    ctaLabel: "Get started",
    testimonialsTitle: "Social proof",
  },
  "personal-brand": {
    heroEyebrow: "Hello",
    heroTitle: (name) => `${name}`,
    heroDescription:
      "Introduce who you are, what you offer, and why people should trust you. Replace this placeholder with your own short introduction.",
    faqTitle: "About me",
    faqItems: [
      {
        question: "What do you do?",
        answer:
          "Describe your work and who you help in a couple of plain sentences.",
      },
      {
        question: "How do people work with you?",
        answer:
          "Explain the first step to working together — a message, a call, or an external booking link.",
      },
    ],
    ctaTitle: "Let's connect",
    ctaBody:
      "Point this button to how people reach you. Update the label and link to match your preferred channel.",
    ctaLabel: "Get in touch",
    testimonialsTitle: "Recommendations",
  },
};

/** Human-readable list: "A", "A and B", or "A, B, and C". */
function joinOfferings(items: readonly string[]): string {
  if (items.length === 1) {
    return items[0];
  }
  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function mosaicWorkPlaceholder(
  slotLabel: string,
  prompt: string,
): Record<string, unknown> {
  return {
    titlePrompt: slotLabel,
    caption: prompt,
    noImage: {
      label: slotLabel,
      prompt,
      metadataPrompt: "Add project title and year when you upload work.",
    },
  };
}

function buildSpecialtyItems(
  answers: OnboardingAnswers,
): readonly { title: string; description: string; href: string }[] {
  if (answers.specialties.length > 0) {
    return answers.specialties.map((specialty) => ({
      title: specialty,
      description: `Describe your ${specialty.toLowerCase()} work in your own words.`,
      href: "/contact",
    }));
  }
  return [
    {
      title: "Project type one",
      description: "Add the first kind of work you want more of.",
      href: "/contact",
    },
    {
      title: "Project type two",
      description: "Add another specialty or service line.",
      href: "/contact",
    },
    {
      title: "Project type three",
      description: "Replace these placeholders with real offerings.",
      href: "/contact",
    },
  ];
}

function buildStudioIntroBody(answers: OnboardingAnswers): string {
  const parts: string[] = [];
  if (answers.workType) {
    parts.push(`We focus on ${answers.workType.toLowerCase()}.`);
  } else {
    parts.push(
      "Introduce your studio, creative process, and what makes your work distinctive.",
    );
  }

  if (answers.pricingDisplay === "starting-at" && answers.pricingStartingAt) {
    parts.push(
      `Projects typically start at ${answers.pricingStartingAt}. Update this with your real pricing structure.`,
    );
  } else if (answers.pricingDisplay === "custom-quote") {
    parts.push(
      "Projects are quoted individually based on scope. Explain your estimation process in plain language.",
    );
  } else if (answers.pricingDisplay === "none") {
    parts.push(
      "Pricing is available on inquiry. Describe how you quote projects without inventing numbers.",
    );
  } else {
    parts.push(
      "Share how you work with clients — timelines, collaboration, and what people can expect.",
    );
  }

  return parts.join(" ");
}

function buildSectionFromBlueprint(
  blueprint: DraftSectionBlueprint,
  answers: OnboardingAnswers,
  copy: ArchetypeCopy,
  faqItems: { question: string; answer: string }[],
  heroDescription: string,
  ctaLabel: string,
): PageSectionSchema {
  switch (blueprint.type) {
    case "media-hero":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        presentation: { spacing: "spacious", tone: "accent" },
        props: {
          eyebrow: copy.heroEyebrow,
          title: copy.heroTitle(answers.businessName),
          description: heroDescription,
          primaryCta: {
            label: ctaLabel,
            href: "/contact",
          },
          noImage: {
            label: "Featured work slot",
            prompt:
              "Add a hero image or featured project in the editor when you are ready.",
            caption: "This placeholder is not real work — replace before publishing.",
          },
        },
      });
    case "editorial-work":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        presentation: { spacing: "normal", tone: "default" },
        props: {
          title: "Selected work",
          description:
            "Replace these slots with real projects. Placeholders are not finished portfolio pieces.",
          dominant: mosaicWorkPlaceholder(
            "Featured project",
            "Add your strongest project image here.",
          ),
          supporting: [
            mosaicWorkPlaceholder(
              "Supporting project A",
              "Add a second project that shows range.",
            ),
            mosaicWorkPlaceholder(
              "Supporting project B",
              "Add a third project or detail shot.",
            ),
          ],
        },
      });
    case "specialties-preview":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        presentation: { spacing: "normal", tone: "muted" },
        props: {
          title: "Specialties & services",
          description:
            "List the project types you want more of. Replace starter labels with your real offerings.",
          items: buildSpecialtyItems(answers),
        },
      });
    case "studio-intro":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        presentation: { spacing: "normal", tone: "default" },
        props: {
          title: "Studio & process",
          body: buildStudioIntroBody(answers),
          ctaHref: "/contact",
          ctaLabel: "Learn how we work",
        },
      });
    case "hero":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        variant: "elevated-band",
        presentation: { spacing: "spacious", tone: "accent" },
        props: {
          eyebrow: copy.heroEyebrow,
          title: copy.heroTitle(answers.businessName),
          description: heroDescription,
        },
      });
    case "faq-preview":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        presentation: { spacing: "normal", tone: "muted" },
        props: {
          title: copy.faqTitle,
          description:
            "Replace these starter questions with the ones your visitors actually ask.",
          items: faqItems,
        },
      });
    case "marketing-cta":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        variant: blueprint.variant ?? "row",
        presentation: { spacing: "compact", tone: "muted" },
        props: {
          title: copy.ctaTitle,
          body: copy.ctaBody,
          ctaHref: "/contact",
          ctaLabel: ctaLabel,
        },
      });
    case "testimonials-preview":
      return createSectionDefault({
        id: blueprint.id,
        type: blueprint.type,
        presentation: { spacing: "normal", tone: "default" },
        props: {
          title: copy.testimonialsTitle,
          description:
            "Add your real customer quotes here. These placeholders are not real and must be replaced before publishing.",
          idPrefix: `onboarding-${answers.archetypeId}`,
          items: [
            { quote: PLACEHOLDER_QUOTE_A, attribution: PLACEHOLDER_ATTRIBUTION },
            { quote: PLACEHOLDER_QUOTE_B, attribution: PLACEHOLDER_ATTRIBUTION },
          ],
        },
      });
    default: {
      const _exhaustive: never = blueprint.type;
      throw new Error(`Unknown onboarding section type: ${String(_exhaustive)}`);
    }
  }
}

function buildHomeSections(answers: OnboardingAnswers): PageSectionSchema[] {
  const profile = getArchetypeDraftProfile(answers.archetypeId);
  const copy = ARCHETYPE_COPY[answers.archetypeId];

  const useOfferings =
    archetypeSupportsOfferings(answers.archetypeId) &&
    answers.offerings.length > 0;

  const HERO_OFFERINGS_LIMIT = 4;
  const heroSentence = useOfferings
    ? answers.offerings.length > HERO_OFFERINGS_LIMIT
      ? `We offer ${answers.offerings.slice(0, HERO_OFFERINGS_LIMIT).join(", ")}, and more.`
      : `We offer ${joinOfferings(answers.offerings)}.`
    : null;
  const faqSentence = useOfferings
    ? `We offer ${joinOfferings(answers.offerings)}.`
    : null;

  const heroDescription = heroSentence
    ? `${heroSentence} ${copy.heroDescription}`
    : copy.heroDescription;

  const faqItems = copy.faqItems.map((item) => ({ ...item }));
  if (faqSentence && faqItems.length > 0) {
    faqItems[0] = {
      question: "What do you offer?",
      answer: `${faqSentence} Add more detail about each one in your own words.`,
    };
  }

  const branch = personalizeFromBranchAnswers(answers, copy.ctaLabel);
  const heroDescriptionWithBranch = branch.heroPrefix
    ? `${branch.heroPrefix} ${heroDescription}`
    : heroDescription;

  for (const override of branch.faqOverrides) {
    if (override.index < faqItems.length) {
      faqItems[override.index] = {
        question: override.question,
        answer: override.answer,
      };
    }
  }

  const ctaLabel = branch.ctaLabel;

  return profile.sections
    .filter(
      (blueprint) =>
        !blueprint.requiresProof || answers.proof === "yes",
    )
    .map((blueprint) =>
      buildSectionFromBlueprint(
        blueprint,
        answers,
        copy,
        faqItems,
        heroDescriptionWithBranch,
        ctaLabel,
      ),
    );
}

export type ExistingHomePageIdentity = {
  pageId: string;
  slug: string;
  title: string;
};

/**
 * Builds the onboarding homepage schema. When re-applying to an existing site,
 * preserves the persisted page id, slug, and title so routes and nav stay stable.
 */
export function buildOnboardingHomePage(
  answers: OnboardingAnswers,
  existing?: ExistingHomePageIdentity,
): PageSchema {
  const sections = buildHomeSections(answers);
  return {
    id: existing?.pageId ?? ONBOARDING_HOME_PAGE_ID,
    title: existing?.title ?? "Home",
    slug: existing?.slug ?? "home",
    sections,
    layout: createMainStackPageLayout(sections),
  };
}

export type OnboardingDraft = {
  site: SiteSchema;
  pages: readonly PageSchema[];
};

/**
 * Builds a personalized, honest single-page draft from wizard answers.
 * Section composition comes from {@link getArchetypeDraftProfile}; copy remains archetype-specific.
 */
export function buildOnboardingDraft(answers: OnboardingAnswers): OnboardingDraft {
  const homePage = buildOnboardingHomePage(answers);

  const site: SiteSchema = {
    id: "site-onboarding",
    name: answers.businessName,
    description: undefined,
    homePageId: homePage.id,
    pages: [homePage],
    navigation: [
      {
        id: "nav-home",
        label: "Home",
        pageId: homePage.id,
        href: "#page-home",
      },
    ],
    metadata: {
      title: answers.businessName,
    },
  };

  return { site, pages: [homePage] };
}
