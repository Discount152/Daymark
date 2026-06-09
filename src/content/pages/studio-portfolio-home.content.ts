import type { StudioPortfolioHomeContent } from "@atlasfront/core/components/recipes/homepage/studio-portfolio-homepage.types";

/** Recipe: studioPortfolio — rhythm: featured work → specialties → studio story (recipe-variation.ts).
 *  Generic starter only — wire /gallery for real proof. Omit optional keys to hide sections. */
export const studioPortfolioHomeContent = {
  hero: {
    eyebrow: "Visual studio homepage",
    title: "Lead with your work, process, and studio identity.",
    subtitle:
      "A portfolio-first homepage rhythm for artists, salons, photographers, design studios, and other visual service businesses.",
    primaryCta: { label: "Start an inquiry", href: "/contact" },
    secondaryCta: { label: "View gallery", href: "/gallery" },
  },
  featuredWork: {
    title: "Featured work",
    description:
      "Portfolio slots are placeholders until real project images are added in the client fork.",
    viewAllHref: "/gallery",
    viewAllLabel: "View full gallery",
    items: [
      {
        title: "Featured project",
        label: "Portfolio slot",
        description:
          "Highlight a signature piece of work — replace with a real project during customization.",
      },
      {
        title: "Signature style",
        label: "Featured work placeholder",
        description:
          "Showcase the visual direction or specialty that defines the studio.",
      },
      {
        title: "Detail-focused work",
        label: "Portfolio slot",
        description:
          "Use a close-up or process shot to communicate craft and quality.",
      },
    ],
  },
  specialties: {
    title: "Specialties",
    description:
      "Replace these generic slots with the studio's real service lines.",
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    items: [
      {
        title: "Custom creative work",
        description:
          "Describe bespoke projects, commissions, or signature offerings.",
        href: "/services",
      },
      {
        title: "Consultations",
        description:
          "Offer a low-friction first conversation before booking or starting work.",
        href: "/services",
      },
      {
        title: "Portfolio-driven services",
        description:
          "Explain how clients experience the studio from inquiry through delivery.",
        href: "/services",
      },
    ],
  },
  studioIntro: {
    title: "Studio intro",
    body: "A studio-led homepage recipe for visual service businesses that need to lead with work, process, and personality. Replace this copy with the real studio story, team context, or artist background during fork customization.",
    ctaHref: "/team",
    ctaLabel: "Meet the team",
  },
  process: {
    title: "How inquiries work",
    description:
      "A simple process section — does not imply booking software or online scheduling exists.",
    steps: [
      {
        title: "1. Share the idea",
        body: "Describe the project, style direction, or service need through the contact form.",
      },
      {
        title: "2. Review the fit",
        body: "Confirm scope, timing, and expectations before work begins.",
      },
      {
        title: "3. Plan the session",
        body: "Agree on next steps — session, consultation, or project kickoff as appropriate.",
      },
    ],
  },
  testimonialsPreview: {
    title: "Client feedback",
    description:
      "Testimonial slots are placeholders until real reviews are added in the client fork.",
    items: [
      {
        quote:
          "Client-ready testimonial slot — replace with an approved client quote during customization.",
        attribution: "Client review — pending",
      },
      {
        quote:
          "Another social proof slot. Use real reviews only after client approval.",
        attribution: "Client review — pending",
      },
    ],
  },
  cta: {
    title: "Ready to start a conversation?",
    body: "Reach out through the contact page. Contact form delivery must be configured before public launch.",
    ctaHref: "/contact",
    ctaLabel: "Contact the studio",
    secondaryCtaHref: "/gallery",
    secondaryCtaLabel: "Browse gallery",
  },
} satisfies StudioPortfolioHomeContent;
