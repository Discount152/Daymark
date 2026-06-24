import type { HeroSectionProps } from "@atlasfront/core/components/sections/hero-section";
import type { MarketingCtaSectionProps } from "@atlasfront/core/components/sections/marketing-cta-section";
import type { MediaHeroSectionProps } from "@atlasfront/core/components/sections/media-hero-section.types";
import type { EditorialMediaMosaicProps } from "@atlasfront/core/components/sections/editorial-media-mosaic.types";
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

export type SpecialtiesPreviewItem = {
  title: string;
  description: string;
  href: string;
};

export type SpecialtiesPreviewSectionProps = {
  title: string;
  description?: string;
  items: readonly SpecialtiesPreviewItem[];
};

export type StudioIntroSectionProps = {
  title: string;
  body: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function parseMediaHeroSectionProps(
  props: Record<string, unknown>,
): MediaHeroSectionProps | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.description)) {
    return null;
  }

  const noImageRaw = props.noImage;
  if (
    typeof noImageRaw !== "object" ||
    noImageRaw === null ||
    Array.isArray(noImageRaw)
  ) {
    return null;
  }
  const noImageRecord = noImageRaw as Record<string, unknown>;
  if (!isNonEmptyString(noImageRecord.label)) {
    return null;
  }

  const imageRaw = props.image;
  let image: MediaHeroSectionProps["image"];
  if (imageRaw !== undefined) {
    if (
      typeof imageRaw !== "object" ||
      imageRaw === null ||
      Array.isArray(imageRaw)
    ) {
      return null;
    }
    const imageRecord = imageRaw as Record<string, unknown>;
    if (
      !isNonEmptyString(imageRecord.src) ||
      !isNonEmptyString(imageRecord.alt)
    ) {
      return null;
    }
    image = {
      src: imageRecord.src.trim(),
      alt: imageRecord.alt.trim(),
    };
  }

  function parseCta(key: string): MediaHeroSectionProps["primaryCta"] {
    const raw = props[key];
    if (raw === undefined) {
      return undefined;
    }
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      return undefined;
    }
    const record = raw as Record<string, unknown>;
    if (!isNonEmptyString(record.label) || !isNonEmptyString(record.href)) {
      return undefined;
    }
    return { label: record.label.trim(), href: record.href.trim() };
  }

  return {
    eyebrow: optionalString(props.eyebrow),
    title: props.title.trim(),
    description: props.description.trim(),
    primaryCta: parseCta("primaryCta"),
    secondaryCta: parseCta("secondaryCta"),
    image,
    noImage: {
      label: noImageRecord.label.trim(),
      prompt: optionalString(noImageRecord.prompt),
      caption: optionalString(noImageRecord.caption),
    },
    className: optionalString(props.className),
  };
}

function parseMosaicWorkItem(
  value: unknown,
): EditorialMediaMosaicProps["dominant"] | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  const record = value as Record<string, unknown>;
  const noImageRaw = record.noImage;
  if (
    typeof noImageRaw !== "object" ||
    noImageRaw === null ||
    Array.isArray(noImageRaw)
  ) {
    return null;
  }
  const noImageRecord = noImageRaw as Record<string, unknown>;
  if (!isNonEmptyString(noImageRecord.label)) {
    return null;
  }

  const imageRaw = record.image;
  let image: EditorialMediaMosaicProps["dominant"]["image"];
  if (imageRaw !== undefined) {
    if (
      typeof imageRaw !== "object" ||
      imageRaw === null ||
      Array.isArray(imageRaw)
    ) {
      return null;
    }
    const imageRecord = imageRaw as Record<string, unknown>;
    if (
      !isNonEmptyString(imageRecord.src) ||
      !isNonEmptyString(imageRecord.alt)
    ) {
      return null;
    }
    image = {
      src: imageRecord.src.trim(),
      alt: imageRecord.alt.trim(),
    };
  }

  return {
    titlePrompt: optionalString(record.titlePrompt),
    caption: optionalString(record.caption),
    metadata: optionalString(record.metadata),
    href: optionalString(record.href),
    image,
    noImage: {
      label: noImageRecord.label.trim(),
      prompt: optionalString(noImageRecord.prompt),
      metadataPrompt: optionalString(noImageRecord.metadataPrompt),
    },
  };
}

export function parseEditorialWorkSectionProps(
  props: Record<string, unknown>,
): Omit<EditorialMediaMosaicProps, "className"> | null {
  const dominant = parseMosaicWorkItem(props.dominant);
  if (!dominant) {
    return null;
  }

  const supportingRaw = props.supporting;
  if (!Array.isArray(supportingRaw)) {
    return null;
  }

  const supporting: EditorialMediaMosaicProps["dominant"][] = [];
  for (const entry of supportingRaw) {
    const item = parseMosaicWorkItem(entry);
    if (!item) {
      return null;
    }
    supporting.push(item);
  }

  return {
    title: optionalString(props.title),
    description: optionalString(props.description),
    dominant,
    supporting,
  };
}

export function parseSpecialtiesPreviewSectionProps(
  props: Record<string, unknown>,
): SpecialtiesPreviewSectionProps | null {
  if (!isNonEmptyString(props.title)) {
    return null;
  }

  const rawItems = parseRecordArray(props.items);
  if (!rawItems) {
    return null;
  }

  const items: SpecialtiesPreviewItem[] = [];
  for (const entry of rawItems) {
    if (
      !isNonEmptyString(entry.title) ||
      !isNonEmptyString(entry.description) ||
      !isNonEmptyString(entry.href)
    ) {
      return null;
    }
    items.push({
      title: entry.title.trim(),
      description: entry.description.trim(),
      href: entry.href.trim(),
    });
  }

  return {
    title: props.title.trim(),
    description: optionalString(props.description),
    items,
  };
}

export function parseStudioIntroSectionProps(
  props: Record<string, unknown>,
): StudioIntroSectionProps | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.body)) {
    return null;
  }

  const ctaHref = optionalString(props.ctaHref);
  const ctaLabel = optionalString(props.ctaLabel);

  return {
    title: props.title.trim(),
    body: props.body.trim(),
    ctaHref,
    ctaLabel:
      ctaHref && ctaLabel ? ctaLabel : undefined,
  };
}
