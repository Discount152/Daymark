import type { BuilderModuleMetadata } from "@/platform/builder/builder-metadata";
import { presentationSectionFields } from "@/platform/builder/presentation-builder-fields";

const heroMetadata: BuilderModuleMetadata = {
  type: "hero",
  label: "Hero",
  description:
    "Large homepage-style headline band. Uses Core HeroSection — no buttons in this module yet.",
  category: "Sections",
  propFields: [
    {
      path: "props.eyebrow",
      label: "Eyebrow",
      type: "text",
      helpText: "Short label above the headline (optional).",
    },
    {
      path: "props.title",
      label: "Headline",
      type: "text",
      required: true,
      helpText: "Main hero title.",
    },
    {
      path: "props.description",
      label: "Description",
      type: "textarea",
      required: true,
      helpText: "Supporting text below the headline.",
    },
  ],
  sectionFields: [
    ...presentationSectionFields,
    {
      path: "variant",
      label: "Variant (stored only)",
      type: "select",
      options: [{ label: "Elevated band", value: "elevated-band" }],
      helpText:
        "Recorded on the section for future use. Core HeroSection tone is fixed today — variant does not change rendering yet.",
    },
  ],
};

const pageHeroMetadata: BuilderModuleMetadata = {
  type: "page-hero",
  label: "Page intro",
  description: "Inner-page header with optional eyebrow badge.",
  category: "Sections",
  propFields: [
    {
      path: "props.eyebrow",
      label: "Eyebrow",
      type: "text",
      helpText: "Optional badge text above the title.",
    },
    {
      path: "props.title",
      label: "Page title",
      type: "text",
      required: true,
    },
    {
      path: "props.description",
      label: "Introduction",
      type: "textarea",
      required: true,
    },
  ],
  sectionFields: presentationSectionFields,
};

const marketingCtaMetadata: BuilderModuleMetadata = {
  type: "marketing-cta",
  label: "Call to action",
  description: "Prominent CTA band with primary and optional secondary links.",
  category: "Sections",
  propFields: [
    {
      path: "props.title",
      label: "Heading",
      type: "text",
      required: true,
    },
    {
      path: "props.body",
      label: "Body text",
      type: "textarea",
      required: true,
      helpText: "Supporting copy beside or above the buttons.",
    },
    {
      path: "props.ctaLabel",
      label: "Primary button label",
      type: "text",
      required: true,
    },
    {
      path: "props.ctaHref",
      label: "Primary button link",
      type: "url",
      required: true,
    },
    {
      path: "props.secondaryCtaLabel",
      label: "Secondary button label",
      type: "text",
      helpText: "Optional. Requires a secondary link when set.",
    },
    {
      path: "props.secondaryCtaHref",
      label: "Secondary button link",
      type: "url",
      helpText:
        "Optional. When set, provide a secondary label too — parser drops the button if label is missing.",
    },
  ],
  sectionFields: [
    ...presentationSectionFields,
    {
      path: "variant",
      label: "Button layout",
      type: "select",
      options: [
        { label: "Side by side", value: "row" },
        { label: "Stacked", value: "stack" },
      ],
      helpText:
        "Applied at render time (row vs stack). Prefer this over props.layout when both are set.",
    },
    {
      path: "props.layout",
      label: "Layout (props)",
      type: "select",
      options: [
        { label: "Side by side", value: "row" },
        { label: "Stacked", value: "stack" },
      ],
      helpText:
        "Optional props-level layout; variant on the section takes precedence when both are set.",
    },
  ],
};

const faqPreviewMetadata: BuilderModuleMetadata = {
  type: "faq-preview",
  label: "FAQ preview",
  description: "Accordion FAQ list with optional link to the full FAQ page.",
  category: "Features",
  propFields: [
    {
      path: "props.title",
      label: "Section heading",
      type: "text",
      required: true,
    },
    {
      path: "props.description",
      label: "Section introduction",
      type: "textarea",
      helpText: "Optional intro above the questions.",
    },
    {
      path: "props.items",
      label: "Questions",
      type: "repeatable",
      required: true,
      helpText: "At least one question and answer pair.",
      fields: [
        {
          path: "question",
          label: "Question",
          type: "text",
          required: true,
        },
        {
          path: "answer",
          label: "Answer",
          type: "textarea",
          required: true,
        },
      ],
    },
    {
      path: "props.viewAllLabel",
      label: "View all link label",
      type: "text",
      helpText: "Optional. Pair with a view-all URL.",
    },
    {
      path: "props.viewAllHref",
      label: "View all link URL",
      type: "url",
      helpText: "Optional. Pair with a view-all label.",
    },
  ],
  sectionFields: presentationSectionFields,
};

const testimonialsPreviewMetadata: BuilderModuleMetadata = {
  type: "testimonials-preview",
  label: "Testimonials preview",
  description:
    "Quote cards for homepage-style previews. Uses quote + attribution only (no role/company in preview shape).",
  category: "Features",
  propFields: [
    {
      path: "props.title",
      label: "Section heading",
      type: "text",
      required: true,
    },
    {
      path: "props.description",
      label: "Section introduction",
      type: "textarea",
      helpText: "Optional intro above the quotes.",
    },
    {
      path: "props.idPrefix",
      label: "Quote ID prefix",
      type: "text",
      required: true,
      helpText:
        "Stable prefix for generated testimonial ids (e.g. page slug). Required by the renderer.",
    },
    {
      path: "props.items",
      label: "Quotes",
      type: "repeatable",
      required: true,
      fields: [
        {
          path: "quote",
          label: "Quote",
          type: "textarea",
          required: true,
        },
        {
          path: "attribution",
          label: "Attribution",
          type: "text",
          required: true,
          helpText: "Name or source line shown on the card.",
        },
      ],
    },
  ],
  sectionFields: presentationSectionFields,
};

const BUILDER_MODULES: readonly BuilderModuleMetadata[] = [
  heroMetadata,
  pageHeroMetadata,
  marketingCtaMetadata,
  faqPreviewMetadata,
  testimonialsPreviewMetadata,
];

const builderByType = new Map(
  BUILDER_MODULES.map((metadata) => [metadata.type, metadata]),
);

export function getBuilderMetadataForSectionType(
  type: string,
): BuilderModuleMetadata | undefined {
  return builderByType.get(type);
}

export function listBuilderModules(): readonly BuilderModuleMetadata[] {
  return BUILDER_MODULES;
}
