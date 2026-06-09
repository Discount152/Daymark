export type LandingPageHero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type LandingPageProblemSection = {
  title: string;
  body: string;
};

export type LandingPageSolutionSection = {
  title: string;
  body: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export type LandingPageBenefit = {
  title: string;
  body: string;
};

export type LandingPageBenefitsSection = {
  title: string;
  items: readonly LandingPageBenefit[];
};

export type LandingPageProofPreviewItem = {
  quote: string;
  attribution: string;
};

export type LandingPageProofPreviewSection = {
  title: string;
  description?: string;
  items: readonly LandingPageProofPreviewItem[];
};

export type LandingPageFaqItem = {
  question: string;
  answer: string;
};

export type LandingPageFaqPreviewSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly LandingPageFaqItem[];
};

export type LandingPageCtaSection = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

/** Hero is required; other sections are optional content-driven feature slots. */
export type LandingPageHomeContent = {
  hero: LandingPageHero;
  problem?: LandingPageProblemSection;
  solution?: LandingPageSolutionSection;
  benefits?: LandingPageBenefitsSection;
  proofPreview?: LandingPageProofPreviewSection;
  faqPreview?: LandingPageFaqPreviewSection;
  cta?: LandingPageCtaSection;
};

export type LandingPageHomepageProps = {
  content: LandingPageHomeContent;
  className?: string;
};
