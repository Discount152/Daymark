export type ServiceBusinessValueProp = {
  title: string;
  body: string;
};

export type ServiceBusinessServicePreviewItem = {
  title: string;
  description: string;
  href: string;
};

export type ServiceBusinessProcessStep = {
  title: string;
  body: string;
};

export type ServiceBusinessTestimonialPreviewItem = {
  quote: string;
  attribution: string;
};

export type ServiceBusinessHero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type ServiceBusinessValuePropsSection = {
  title: string;
  items: readonly ServiceBusinessValueProp[];
};

export type ServiceBusinessServicesPreviewSection = {
  title: string;
  description?: string;
  viewAllHref: string;
  viewAllLabel: string;
  items: readonly ServiceBusinessServicePreviewItem[];
};

export type ServiceBusinessProcessSection = {
  title: string;
  description?: string;
  steps: readonly ServiceBusinessProcessStep[];
};

export type ServiceBusinessTestimonialsPreviewSection = {
  title: string;
  description?: string;
  items: readonly ServiceBusinessTestimonialPreviewItem[];
};

export type ServiceBusinessCtaSection = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

/** Hero is required; other sections are optional content-driven feature slots. */
export type ServiceBusinessHomeContent = {
  hero: ServiceBusinessHero;
  valueProps?: ServiceBusinessValuePropsSection;
  servicesPreview?: ServiceBusinessServicesPreviewSection;
  process?: ServiceBusinessProcessSection;
  testimonialsPreview?: ServiceBusinessTestimonialsPreviewSection;
  cta?: ServiceBusinessCtaSection;
};

export type ServiceBusinessHomepageProps = {
  content: ServiceBusinessHomeContent;
  className?: string;
};
