import type { PersonalBrandHomeContent } from "@atlasfront/core/components/recipes/homepage/personal-brand-homepage.types";

/** Recipe: personalBrand — rhythm: credibility → offers → story (recipe-variation.ts).
 *  Person-led — no PrinciplesSection trust grid. Not blog/booking. Generic starter. Omit keys to hide sections. */
export const personalBrandHomeContent = {
  hero: {
    eyebrow: "Personal brand homepage",
    title: "Introduce who you are and what you help people do.",
    subtitle:
      "A personality-led homepage rhythm for consultants, coaches, creators, freelancers, and independent professionals — without blog, newsletter, or booking tooling in Core.",
    primaryCta: { label: "Start a conversation", href: "/contact" },
    secondaryCta: { label: "View services", href: "/services" },
  },
  credibility: {
    title: "Credibility and trust markers",
    description:
      "Replace these generic slots with client-approved proof points. Do not invent years of experience, certifications, awards, or follower counts.",
    items: [
      {
        title: "Credibility slot",
        label: "Credibility slot",
        body: "Highlight an experience area, focus, or trusted-by placeholder — replace during customization.",
      },
      {
        title: "Featured proof point",
        label: "Credibility slot",
        body: "Optional slot for a second trust marker without fabricated metrics.",
      },
      {
        title: "Experience area",
        label: "Trusted by placeholder",
        body: "Describe a domain or audience served in client-approved copy.",
      },
    ],
  },
  offers: {
    title: "What I do",
    description:
      "Offer slots are placeholders until real services or engagements are defined in the client fork.",
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    items: [
      {
        title: "Offer slot — advisory / consulting",
        description:
          "Describe a consulting or advisory engagement in client-approved copy.",
        href: "/services",
      },
      {
        title: "Offer slot — project-based services",
        description:
          "Highlight a project or retainer shape without industry-specific claims.",
        href: "/services",
      },
      {
        title: "Offer slot — speaking / workshops",
        description:
          "Optional slot for talks, workshops, or sessions — not a course platform.",
        href: "/contact",
      },
    ],
  },
  story: {
    title: "About / story",
    body: "A homepage recipe for individuals who need to introduce who they are, what they do, and why visitors should start a conversation. Replace this copy with the real personal or founder narrative during fork customization — do not use a fake biography.",
    ctaHref: "/about",
    ctaLabel: "Learn more",
  },
  featured: {
    title: "Featured work and appearances",
    description:
      "Placeholder slots for work, resources, or appearances. Does not imply real published work exists. No blog or resource routing in Core.",
    viewAllHref: "/gallery",
    viewAllLabel: "View gallery",
    items: [
      {
        title: "Featured work slot",
        label: "Featured work slot",
        description:
          "Highlight a project, case, or portfolio piece — add image in client fork.",
      },
      {
        title: "Resource slot",
        label: "Resource slot",
        description:
          "Optional slot for a guide or resource mention — not a download engine.",
      },
      {
        title: "Appearance slot",
        label: "Appearance slot",
        description:
          "Optional slot for talks, podcasts, or events — replace with real listings when approved.",
      },
    ],
  },
  proofPreview: {
    title: "Proof and testimonials",
    description:
      "Proof slots are placeholders until real reviews are added in the client fork. Do not use fabricated testimonials or metrics.",
    items: [
      {
        quote:
          "Proof slot — replace with an approved client review during customization.",
        attribution: "Client review — pending",
      },
      {
        quote:
          "Result placeholder — use only with verified, client-approved outcomes.",
        attribution: "Result placeholder",
      },
    ],
  },
  cta: {
    title: "Start a conversation",
    body: "Use this section to guide visitors toward the next manual inquiry step. A real launch may connect this CTA to a configured form provider, booking tool, or external profile later. No newsletter, course, membership, or automation is included here.",
    ctaHref: "/contact",
    ctaLabel: "Start a conversation",
    secondaryCtaHref: "/contact",
    secondaryCtaLabel: "Request details",
  },
} satisfies PersonalBrandHomeContent;
