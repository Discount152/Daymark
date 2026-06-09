import { createSectionDefault } from "@/platform/schema/defaults/create-section-defaults";
import type { PageSchemaDefault } from "@/platform/schema/defaults/page-schema-default";
import { createMainStackPageLayout } from "@/platform/schema/layout-helpers";

const basicBusinessHomeSections = [
  createSectionDefault({
    id: "hero-main",
    type: "hero",
    variant: "elevated-band",
    presentation: { spacing: "spacious", tone: "accent" },
    props: {
      eyebrow: "Your business",
      title: "Build a clear homepage for your business",
      description:
        "Use this starter layout to introduce what you do, answer common questions, and guide visitors to take the next step.",
    },
  }),
  createSectionDefault({
    id: "faq-preview-main",
    type: "faq-preview",
    presentation: { spacing: "normal", tone: "muted" },
    props: {
      title: "Common questions",
      description:
        "Add your most common customer questions here. Replace this placeholder copy with your own answers.",
      items: [
        {
          question: "What do you offer?",
          answer:
            "Describe your main service or product in plain language. Keep the first answer short and welcoming.",
        },
        {
          question: "How do customers get started?",
          answer:
            "Explain the first step — booking, contact form, visit, or purchase — without promising features you have not set up yet.",
        },
      ],
      viewAllHref: "/faq",
      viewAllLabel: "View all questions",
    },
  }),
  createSectionDefault({
    id: "testimonials-preview-main",
    type: "testimonials-preview",
    presentation: { spacing: "normal", tone: "default" },
    props: {
      title: "Customer feedback",
      description:
        "Replace these demo quotes with real customer feedback when you are ready to publish.",
      idPrefix: "basic-business-home",
      items: [
        {
          quote:
            "Add a short quote from a customer or collaborator once you have permission to share it.",
          attribution: "Placeholder quote — replace before launch",
        },
        {
          quote:
            "A second quote helps visitors see variety. Remove this block if you do not have testimonials yet.",
          attribution: "Placeholder quote — replace before launch",
        },
      ],
    },
  }),
  createSectionDefault({
    id: "cta-contact-main",
    type: "marketing-cta",
    variant: "row",
    presentation: { spacing: "compact", tone: "muted" },
    props: {
      title: "Ready to get in touch?",
      body: "Point visitors to your contact page or primary action. Update the button labels and links to match your site.",
      ctaHref: "/contact",
      ctaLabel: "Contact us",
      secondaryCtaHref: "/services",
      secondaryCtaLabel: "View services",
    },
  }),
] as const;

const basicBusinessHome: PageSchemaDefault = {
  id: "basic-business-home",
  label: "Basic business home",
  description:
    "Starter homepage with hero, FAQ preview, testimonials placeholder, and a contact-style CTA band.",
  category: "Homepage",
  page: {
    id: "page-basic-business-home",
    title: "Home",
    slug: "home",
    sections: [...basicBusinessHomeSections],
    layout: createMainStackPageLayout(basicBusinessHomeSections),
  },
};

const leadGenerationHome: PageSchemaDefault = {
  id: "lead-generation-home",
  label: "Lead generation home",
  description:
    "Conversion-focused layout with page intro, FAQ preview, and stacked CTA band.",
  category: "Homepage",
  page: {
    id: "page-lead-generation-home",
    title: "Landing",
    slug: "landing",
    sections: [
      createSectionDefault({
        id: "page-hero-main",
        type: "page-hero",
        presentation: { spacing: "normal", tone: "default" },
        props: {
          eyebrow: "Offer",
          title: "Present one clear offer on your homepage",
          description:
            "Use a focused intro for campaigns, waitlists, or a single service. Swap this copy when your offer changes.",
        },
      }),
      createSectionDefault({
        id: "faq-preview-offer",
        type: "faq-preview",
        presentation: { spacing: "normal", tone: "muted" },
        props: {
          title: "Questions about this offer",
          description:
            "Address objections early. Add questions your visitors ask before they sign up or contact you.",
          items: [
            {
              question: "Who is this for?",
              answer:
                "Describe your ideal customer in everyday language. Avoid claims you cannot support on your site yet.",
            },
            {
              question: "What happens after someone responds?",
              answer:
                "Set expectations for follow-up — email, call, or form response — so visitors know the next step.",
            },
          ],
        },
      }),
      createSectionDefault({
        id: "cta-offer-main",
        type: "marketing-cta",
        variant: "stack",
        presentation: { spacing: "spacious", tone: "accent" },
        props: {
          title: "Take the next step",
          body: "Use a single primary action for this page. Add a secondary link only if it helps visitors decide.",
          ctaHref: "/contact",
          ctaLabel: "Get started",
        },
      }),
      createSectionDefault({
        id: "testimonials-preview-offer",
        type: "testimonials-preview",
        presentation: { spacing: "compact", tone: "default" },
        props: {
          title: "Social proof (optional)",
          description:
            "Add real quotes when available. This block is optional for launch.",
          idPrefix: "lead-generation-home",
          items: [
            {
              quote:
                "Replace this demo line with a real testimonial when you have one.",
              attribution: "Placeholder — add real feedback later",
            },
          ],
        },
      }),
    ],
  },
};

export const PAGE_SCHEMA_DEFAULTS: readonly PageSchemaDefault[] = [
  basicBusinessHome,
  leadGenerationHome,
];
