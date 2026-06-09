import type { LocalBusinessHomeContent } from "@atlasfront/core/components/recipes/homepage/local-business-homepage.types";

/** Recipe: localBusiness — rhythm: visit info → offerings → location CTA (recipe-variation.ts).
 *  Generic starter only — fill quickInfo with real address/hours. Omit optional keys to hide sections. */
export const localBusinessHomeContent = {
  hero: {
    eyebrow: "Local business homepage",
    title: "Your neighborhood business, easy to find and easy to reach.",
    subtitle:
      "A location-forward homepage rhythm for walk-in shops, appointment-based services, trades, and other businesses where address, hours, and contact details matter first.",
    primaryCta: { label: "Contact us", href: "/contact" },
    secondaryCta: { label: "View services", href: "/services" },
  },
  quickInfo: {
    title: "Visit & contact",
    description:
      "Replace placeholders with real address, hours, and contact details during fork customization.",
    items: [
      {
        label: "Location",
        value: "Service area placeholder",
        note: "Add street address or service area in the client fork.",
      },
      {
        label: "Hours",
        value: "Hours placeholder",
        note: "Replace with real opening hours — not implied as final.",
      },
      {
        label: "Contact",
        value: "Phone or email placeholder",
        note: "Wire to site config or contact page in the client fork.",
      },
      {
        label: "Appointments",
        value: "Walk-ins & appointments",
        note: "Does not imply online booking software exists.",
      },
    ],
  },
  offerings: {
    title: "Core offerings",
    description:
      "Replace these generic slots with the business's real service lines.",
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    items: [
      {
        title: "Main service",
        description:
          "Describe the primary reason customers visit or call.",
        href: "/services",
      },
      {
        title: "Specialized service",
        description:
          "Highlight a secondary offering or specialty line.",
        href: "/services",
      },
      {
        title: "Walk-in or appointment option",
        description:
          "Explain how customers can get started — without implying booking software.",
        href: "/services",
      },
      {
        title: "Ongoing support",
        description:
          "Optional slot for maintenance, follow-up, or repeat visits.",
        href: "/services",
      },
    ],
  },
  trustPoints: {
    title: "Why customers choose local businesses like this",
    items: [
      {
        title: "Local and accessible",
        body: "Make location, service area, and visit options easy to understand at a glance.",
      },
      {
        title: "Clear communication",
        body: "Hours, contact paths, and next steps should be obvious before someone reaches out.",
      },
      {
        title: "Reliable service",
        body: "Use trust points to reinforce consistency, responsiveness, and professionalism.",
      },
    ],
  },
  visitProcess: {
    title: "How to visit or get started",
    description:
      "A simple process section — does not imply online booking or scheduling software exists.",
    steps: [
      {
        title: "1. Check availability",
        body: "Review hours, service area, and walk-in or appointment guidance on this page.",
      },
      {
        title: "2. Get in touch",
        body: "Use the contact form or preferred channel to ask questions or request service.",
      },
      {
        title: "3. Visit or schedule",
        body: "Confirm timing and next steps directly — no online booking implied.",
      },
    ],
  },
  reviewsPreview: {
    title: "Customer feedback",
    description:
      "Review slots are placeholders until real testimonials are added in the client fork.",
    items: [
      {
        quote:
          "Review slot — replace with an approved client quote during customization.",
        attribution: "Client review — pending",
      },
      {
        quote:
          "Another review slot for local social proof. Use real reviews only after client approval.",
        attribution: "Client review — pending",
      },
    ],
  },
  locationCta: {
    title: "Questions about location, hours, or services?",
    body: "Reach out through the contact page. Contact form delivery must be configured before public launch.",
    ctaHref: "/contact",
    ctaLabel: "Contact us",
    secondaryCtaHref: "/services",
    secondaryCtaLabel: "Browse services",
  },
} satisfies LocalBusinessHomeContent;
