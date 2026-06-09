export type PersonalBrandHero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type PersonalBrandCredibilityItem = {
  title: string;
  body: string;
  label?: string;
};

export type PersonalBrandCredibilitySection = {
  title: string;
  description?: string;
  items: readonly PersonalBrandCredibilityItem[];
};

export type PersonalBrandOfferItem = {
  title: string;
  description: string;
  href?: string;
};

export type PersonalBrandOffersSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly PersonalBrandOfferItem[];
};

export type PersonalBrandStorySection = {
  title: string;
  body: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export type PersonalBrandFeaturedItem = {
  title: string;
  description: string;
  label?: string;
  href?: string;
  image?: { src: string; alt: string };
};

export type PersonalBrandFeaturedSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly PersonalBrandFeaturedItem[];
};

export type PersonalBrandProofPreviewItem = {
  quote: string;
  attribution: string;
};

export type PersonalBrandProofPreviewSection = {
  title: string;
  description?: string;
  items: readonly PersonalBrandProofPreviewItem[];
};

export type PersonalBrandCtaSection = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

/** Hero is required; other sections are optional content-driven feature slots. */
export type PersonalBrandHomeContent = {
  hero: PersonalBrandHero;
  credibility?: PersonalBrandCredibilitySection;
  offers?: PersonalBrandOffersSection;
  story?: PersonalBrandStorySection;
  featured?: PersonalBrandFeaturedSection;
  proofPreview?: PersonalBrandProofPreviewSection;
  cta?: PersonalBrandCtaSection;
};

export type PersonalBrandHomepageProps = {
  content: PersonalBrandHomeContent;
  className?: string;
};
