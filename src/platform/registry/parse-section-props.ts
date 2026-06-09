import type { HeroSectionProps } from "@atlasfront/core/components/sections/hero-section";
import type { MarketingCtaSectionProps } from "@atlasfront/core/components/sections/marketing-cta-section";
import type { PageHeroSectionProps } from "@atlasfront/core/components/sections/page-hero-section";
import type { RecipeFaqPreviewSectionProps } from "@atlasfront/core/components/recipes/homepage/recipe-faq-preview-section";
import type { RecipeTestimonialsPreviewSectionProps } from "@atlasfront/core/components/recipes/homepage/recipe-testimonials-preview-section";
import type { Faq } from "@atlasfront/core/features/faq/types/faq.types";
import type { TestimonialPreviewItem } from "@atlasfront/core/features/testimonials/lib/map-testimonial-preview-items";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function parseRecordArray(value: unknown): Record<string, unknown>[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null;
  }
  for (const entry of value) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
      return null;
    }
  }
  return value as Record<string, unknown>[];
}

export function parseHeroSectionProps(
  props: Record<string, unknown>,
): HeroSectionProps | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.description)) {
    return null;
  }
  return {
    eyebrow: optionalString(props.eyebrow),
    title: props.title.trim(),
    description: props.description.trim(),
    className: optionalString(props.className),
  };
}

export function parsePageHeroSectionProps(
  props: Record<string, unknown>,
): PageHeroSectionProps | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.description)) {
    return null;
  }
  return {
    eyebrow: optionalString(props.eyebrow),
    title: props.title.trim(),
    description: props.description.trim(),
  };
}

export function parseMarketingCtaSectionProps(
  props: Record<string, unknown>,
  variant?: string,
): MarketingCtaSectionProps | null {
  if (
    !isNonEmptyString(props.title) ||
    !isNonEmptyString(props.body) ||
    !isNonEmptyString(props.ctaHref) ||
    !isNonEmptyString(props.ctaLabel)
  ) {
    return null;
  }

  const layoutFromProps = props.layout;
  let layout: MarketingCtaSectionProps["layout"] = "row";
  if (variant === "stack" || layoutFromProps === "stack") {
    layout = "stack";
  } else if (variant === "row" || layoutFromProps === "row") {
    layout = "row";
  }

  const secondaryHref = optionalString(props.secondaryCtaHref);
  const secondaryLabel = optionalString(props.secondaryCtaLabel);

  return {
    title: props.title.trim(),
    body: props.body.trim(),
    ctaHref: props.ctaHref.trim(),
    ctaLabel: props.ctaLabel.trim(),
    secondaryCtaHref: secondaryHref,
    secondaryCtaLabel:
      secondaryHref && secondaryLabel ? secondaryLabel : undefined,
    layout,
    titleId: optionalString(props.titleId),
    className: optionalString(props.className),
  };
}

export function parseFaqPreviewSectionProps(
  props: Record<string, unknown>,
): Omit<RecipeFaqPreviewSectionProps, "sectionId"> | null {
  if (!isNonEmptyString(props.title)) {
    return null;
  }

  const rawItems = parseRecordArray(props.items);
  if (!rawItems) {
    return null;
  }

  const items: Faq[] = [];
  for (const entry of rawItems) {
    if (
      !isNonEmptyString(entry.question) ||
      !isNonEmptyString(entry.answer)
    ) {
      return null;
    }
    items.push({
      question: entry.question.trim(),
      answer: entry.answer.trim(),
    });
  }

  return {
    title: props.title.trim(),
    description: optionalString(props.description),
    items,
    viewAllHref: optionalString(props.viewAllHref),
    viewAllLabel: optionalString(props.viewAllLabel),
  };
}

export function parseTestimonialsPreviewSectionProps(
  props: Record<string, unknown>,
): Omit<RecipeTestimonialsPreviewSectionProps, "sectionId"> | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.idPrefix)) {
    return null;
  }

  const rawItems = parseRecordArray(props.items);
  if (!rawItems) {
    return null;
  }

  const items: TestimonialPreviewItem[] = [];
  for (const entry of rawItems) {
    if (
      !isNonEmptyString(entry.quote) ||
      !isNonEmptyString(entry.attribution)
    ) {
      return null;
    }
    items.push({
      quote: entry.quote.trim(),
      attribution: entry.attribution.trim(),
    });
  }

  return {
    title: props.title.trim(),
    description: optionalString(props.description),
    items,
    idPrefix: props.idPrefix.trim(),
  };
}
