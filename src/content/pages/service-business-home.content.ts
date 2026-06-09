import type { ServiceBusinessHomeContent } from "@atlasfront/core/components/recipes/homepage/service-business-homepage.types";

/** Recipe: serviceBusiness — rhythm: services → process → trust (see recipe-variation.ts).
 *  Generic starter only — not a client site. Omit optional keys to hide sections. */
export const serviceBusinessHomeContent = {
  hero: {
    eyebrow: "Service-led homepage",
    title: "Professional service you can trust, delivered with care.",
    subtitle:
      "A clear homepage rhythm for detailers, trades, salons, consultants, studios, and other local service providers.",
    primaryCta: { label: "Request a quote", href: "/contact" },
    secondaryCta: { label: "View services", href: "/services" },
  },
  valueProps: {
    title: "Why clients choose this approach",
    items: [
      {
        title: "Clear scope upfront",
        body: "Services, process, and next steps are easy to find so visitors know what to expect before they reach out.",
      },
      {
        title: "Built for local trust",
        body: "Highlight reliability, quality, and responsiveness — the details local customers look for first.",
      },
      {
        title: "Ready to customize",
        body: "Swap copy, services, and testimonial slots in content modules without rebuilding the homepage layout.",
      },
    ],
  },
  servicesPreview: {
    title: "Services preview",
    description:
      "Replace these slots with your real service lines during fork customization.",
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    items: [
      {
        title: "Primary service",
        description:
          "Describe your main offering — the reason most customers contact you.",
        href: "/services",
      },
      {
        title: "Specialty service",
        description:
          "Highlight a secondary line of work or a high-value add-on.",
        href: "/services",
      },
      {
        title: "Consultation or assessment",
        description:
          "Offer a low-friction first step for new customers.",
        href: "/services",
      },
    ],
  },
  process: {
    title: "How it works",
    description: "A simple process section helps visitors understand what happens next.",
    steps: [
      {
        title: "1. Reach out",
        body: "Share your needs through the contact form or preferred channel.",
      },
      {
        title: "2. Get a clear plan",
        body: "Receive scope, timing, and pricing details before work begins.",
      },
      {
        title: "3. Service delivered",
        body: "Work is completed to agreed standards with follow-up as needed.",
      },
    ],
  },
  testimonialsPreview: {
    title: "What clients say",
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
          "Another testimonial slot for social proof. Use real reviews only after client approval.",
        attribution: "Client review — pending",
      },
    ],
  },
  cta: {
    title: "Ready to get started?",
    body: "Contact us to discuss your project. Contact form delivery must be configured before public launch.",
    ctaHref: "/contact",
    ctaLabel: "Contact us",
    secondaryCtaHref: "/services",
    secondaryCtaLabel: "Browse services",
  },
} satisfies ServiceBusinessHomeContent;
