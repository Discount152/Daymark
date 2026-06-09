export type StudioPortfolioFeaturedWorkItem = {
  title: string;
  description: string;
  label?: string;
  href?: string;
  image?: { src: string; alt: string };
};

export type StudioPortfolioSpecialtyItem = {
  title: string;
  description: string;
  href: string;
};

export type StudioPortfolioProcessStep = {
  title: string;
  body: string;
};

export type StudioPortfolioTestimonialPreviewItem = {
  quote: string;
  attribution: string;
};

export type StudioPortfolioHero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type StudioPortfolioFeaturedWorkSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly StudioPortfolioFeaturedWorkItem[];
};

export type StudioPortfolioSpecialtiesSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly StudioPortfolioSpecialtyItem[];
};

export type StudioPortfolioIntroSection = {
  title: string;
  body: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export type StudioPortfolioProcessSection = {
  title: string;
  description?: string;
  steps: readonly StudioPortfolioProcessStep[];
};

export type StudioPortfolioTestimonialsPreviewSection = {
  title: string;
  description?: string;
  items: readonly StudioPortfolioTestimonialPreviewItem[];
};

export type StudioPortfolioCtaSection = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

/** Hero is required; other sections are optional content-driven feature slots. */
export type StudioPortfolioHomeContent = {
  hero: StudioPortfolioHero;
  featuredWork?: StudioPortfolioFeaturedWorkSection;
  specialties?: StudioPortfolioSpecialtiesSection;
  studioIntro?: StudioPortfolioIntroSection;
  process?: StudioPortfolioProcessSection;
  testimonialsPreview?: StudioPortfolioTestimonialsPreviewSection;
  cta?: StudioPortfolioCtaSection;
};

export type StudioPortfolioHomepageProps = {
  content: StudioPortfolioHomeContent;
  className?: string;
};
