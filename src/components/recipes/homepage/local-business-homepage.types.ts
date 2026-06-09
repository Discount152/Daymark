export type LocalBusinessQuickInfoItem = {
  label: string;
  value: string;
  note?: string;
};

export type LocalBusinessOfferingItem = {
  title: string;
  description: string;
  href: string;
};

export type LocalBusinessTrustPoint = {
  title: string;
  body: string;
};

export type LocalBusinessVisitProcessStep = {
  title: string;
  body: string;
};

export type LocalBusinessReviewPreviewItem = {
  quote: string;
  attribution: string;
};

export type LocalBusinessHero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type LocalBusinessQuickInfoSection = {
  title: string;
  description?: string;
  items: readonly LocalBusinessQuickInfoItem[];
};

export type LocalBusinessOfferingsSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly LocalBusinessOfferingItem[];
};

export type LocalBusinessTrustPointsSection = {
  title: string;
  items: readonly LocalBusinessTrustPoint[];
};

export type LocalBusinessVisitProcessSection = {
  title: string;
  description?: string;
  steps: readonly LocalBusinessVisitProcessStep[];
};

export type LocalBusinessReviewsPreviewSection = {
  title: string;
  description?: string;
  items: readonly LocalBusinessReviewPreviewItem[];
};

export type LocalBusinessLocationCtaSection = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

/** Hero is required; other sections are optional content-driven feature slots. */
export type LocalBusinessHomeContent = {
  hero: LocalBusinessHero;
  quickInfo?: LocalBusinessQuickInfoSection;
  offerings?: LocalBusinessOfferingsSection;
  trustPoints?: LocalBusinessTrustPointsSection;
  visitProcess?: LocalBusinessVisitProcessSection;
  reviewsPreview?: LocalBusinessReviewsPreviewSection;
  locationCta?: LocalBusinessLocationCtaSection;
};

export type LocalBusinessHomepageProps = {
  content: LocalBusinessHomeContent;
  className?: string;
};
