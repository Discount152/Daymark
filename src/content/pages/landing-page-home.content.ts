import type { LandingPageHomeContent } from "@atlasfront/core/components/recipes/homepage/landing-page-homepage.types";

/** Recipe: landingPage — rhythm: problem → offer → proof → single CTA (recipe-variation.ts).
 *  One-offer conversion only — not funnel tooling. Generic starter. Omit optional keys to hide sections. */
export const landingPageHomeContent = {
  hero: {
    eyebrow: "Landing page homepage",
    title: "One clear offer. One primary next step.",
    subtitle:
      "A focused conversion rhythm for single-offer pages, campaigns, launches, and lead-generation — without funnel tooling in Core.",
    primaryCta: { label: "Start the inquiry", href: "/contact" },
    secondaryCta: { label: "Request details", href: "/contact" },
  },
  problem: {
    title: "The problem or need",
    body: "Visitors arrive with a specific question, hesitation, or gap. Use this section to describe the need in plain language — without exaggerated claims or guaranteed outcomes. Replace with client-approved copy during fork customization.",
  },
  solution: {
    title: "The offer",
    body: "A focused page structure for one clear offer, service, launch, or campaign. This is generic starter copy — not a real client offer. Replace with the actual value proposition when the fork goes live.",
    ctaHref: "/contact",
    ctaLabel: "Request details",
  },
  benefits: {
    title: "What this page structure supports",
    items: [
      {
        title: "Clear next step",
        body: "One primary action keeps the page focused on a single conversion goal.",
      },
      {
        title: "Focused message",
        body: "Problem, offer, proof, and FAQ slots support a linear decision path.",
      },
      {
        title: "Reduced decision friction",
        body: "Optional sections can be omitted so only relevant blocks appear.",
      },
      {
        title: "Easy inquiry path",
        body: "CTAs route to /contact — form delivery must be configured before public launch.",
      },
    ],
  },
  proofPreview: {
    title: "Proof and trust",
    description:
      "Proof slots are placeholders until real reviews or results are added in the client fork. Do not use fabricated testimonials.",
    items: [
      {
        quote:
          "Proof slot — replace with an approved client review or case note during customization.",
        attribution: "Client review — pending",
      },
      {
        quote:
          "Result placeholder — use only with verified, client-approved outcomes.",
        attribution: "Result placeholder",
      },
    ],
  },
  faqPreview: {
    title: "Common questions",
    description:
      "FAQ placeholders help frame objections. Replace with real answers before launch.",
    viewAllHref: "/faq",
    viewAllLabel: "View full FAQ",
    items: [
      {
        question: "Who is this for?",
        answer:
          "Offer placeholder — describe the intended audience in client-approved copy. This starter does not target a specific industry.",
      },
      {
        question: "What happens after I submit?",
        answer:
          "CTA destination pending — explain the manual follow-up step. Contact form delivery is not configured in this reference preview.",
      },
      {
        question: "Is this final copy?",
        answer:
          "No. All sections use generic starter content meant to be replaced in a client fork.",
      },
      {
        question: "Can this connect to a provider later?",
        answer:
          "Yes. A real launch may connect the CTA to a configured form provider, booking tool, or shop route — that wiring is outside this recipe.",
      },
    ],
  },
  cta: {
    title: "Ready for the next step?",
    body: "Use this section to guide visitors toward the next manual inquiry step. A real launch may connect this CTA to a configured form provider, booking tool, or shop route later. No analytics, automation, or provider delivery is included here.",
    ctaHref: "/contact",
    ctaLabel: "Start the inquiry",
  },
} satisfies LandingPageHomeContent;
