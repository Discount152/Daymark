export type ProductBrandFeaturedProductItem = {
  title: string;
  description: string;
  label?: string;
  href?: string;
  image?: { src: string; alt: string };
};

export type ProductBrandCategoryItem = {
  title: string;
  description: string;
  href: string;
};

export type ProductBrandBenefit = {
  title: string;
  body: string;
};

export type ProductBrandProofPreviewItem = {
  quote: string;
  attribution: string;
};

export type ProductBrandHero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type ProductBrandFeaturedProductsSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly ProductBrandFeaturedProductItem[];
};

export type ProductBrandCategoriesSection = {
  title: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: readonly ProductBrandCategoryItem[];
};

export type ProductBrandStorySection = {
  title: string;
  body: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export type ProductBrandBenefitsSection = {
  title: string;
  items: readonly ProductBrandBenefit[];
};

export type ProductBrandProofPreviewSection = {
  title: string;
  description?: string;
  items: readonly ProductBrandProofPreviewItem[];
};

export type ProductBrandBuyingCtaSection = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

/** Hero is required; other sections are optional content-driven feature slots. */
export type ProductBrandHomeContent = {
  hero: ProductBrandHero;
  featuredProducts?: ProductBrandFeaturedProductsSection;
  categories?: ProductBrandCategoriesSection;
  brandStory?: ProductBrandStorySection;
  benefits?: ProductBrandBenefitsSection;
  proofPreview?: ProductBrandProofPreviewSection;
  buyingCta?: ProductBrandBuyingCtaSection;
};

export type ProductBrandHomepageProps = {
  content: ProductBrandHomeContent;
  className?: string;
};
