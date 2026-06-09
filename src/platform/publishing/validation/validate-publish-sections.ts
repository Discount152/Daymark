import { getRenderModule } from "@/platform/registry/render-registry";
import {
  parseFaqPreviewSectionProps,
  parseHeroSectionProps,
  parseMarketingCtaSectionProps,
  parsePageHeroSectionProps,
  parseTestimonialsPreviewSectionProps,
} from "@/platform/registry/parse-section-props";
import type { PageSectionSchema } from "@/platform/schema/page-schema";

import {
  pushPublishIssue,
  type PublishValidationIssue,
} from "@/platform/publishing/validation/publish-validation-types";

const SHORT_TEXT_THRESHOLD = 3;

function isEmptyString(value: unknown): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}

function isVeryShortText(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length < SHORT_TEXT_THRESHOLD;
}

function sectionPropsParseable(section: PageSectionSchema): boolean {
  switch (section.type) {
    case "hero":
      return parseHeroSectionProps(section.props) !== null;
    case "page-hero":
      return parsePageHeroSectionProps(section.props) !== null;
    case "marketing-cta":
      return parseMarketingCtaSectionProps(section.props, section.variant) !== null;
    case "faq-preview":
      return parseFaqPreviewSectionProps(section.props) !== null;
    case "testimonials-preview":
      return parseTestimonialsPreviewSectionProps(section.props) !== null;
    default:
      return false;
  }
}

function validateHeroLikeSection(
  issues: PublishValidationIssue[],
  pageId: string,
  section: PageSectionSchema,
  sectionType: "hero" | "page-hero",
): void {
  const titleCode =
    sectionType === "hero" ? "empty_hero_title" : "empty_page_hero_title";
  const descriptionCode =
    sectionType === "hero" ? "empty_hero_description" : "empty_page_hero_description";
  const eyebrowCode =
    sectionType === "hero" ? "missing_hero_eyebrow" : "missing_page_hero_eyebrow";

  if (isEmptyString(section.props.title)) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: titleCode,
      message: `${sectionType} section "${section.id}" requires a non-empty title.`,
      pageId,
      sectionId: section.id,
      fieldPath: `sections[${section.id}].props.title`,
    });
  } else if (isVeryShortText(section.props.title)) {
    pushPublishIssue(issues, {
      severity: "warning",
      code: "short_section_title",
      message: `${sectionType} section "${section.id}" has a very short title.`,
      pageId,
      sectionId: section.id,
      fieldPath: `sections[${section.id}].props.title`,
    });
  }

  if (isEmptyString(section.props.description)) {
    pushPublishIssue(issues, {
      severity: "blocker",
      code: descriptionCode,
      message: `${sectionType} section "${section.id}" requires a non-empty description.`,
      pageId,
      sectionId: section.id,
      fieldPath: `sections[${section.id}].props.description`,
    });
  } else if (isVeryShortText(section.props.description)) {
    pushPublishIssue(issues, {
      severity: "warning",
      code: "short_section_description",
      message: `${sectionType} section "${section.id}" has a very short description.`,
      pageId,
      sectionId: section.id,
      fieldPath: `sections[${section.id}].props.description`,
    });
  }

  if (isEmptyString(section.props.eyebrow)) {
    pushPublishIssue(issues, {
      severity: "warning",
      code: eyebrowCode,
      message: `${sectionType} section "${section.id}" is missing an optional eyebrow.`,
      pageId,
      sectionId: section.id,
      fieldPath: `sections[${section.id}].props.eyebrow`,
    });
  }
}

export function validatePublishPageSections(
  pageId: string,
  sections: readonly PageSectionSchema[],
  issues: PublishValidationIssue[],
): void {
  for (const section of sections) {
    if (!getRenderModule(section.type)) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "unknown_section_type",
        message: `Section type "${section.type}" is not supported for publish.`,
        pageId,
        sectionId: section.id,
        fieldPath: `sections[${section.id}].type`,
      });
      continue;
    }

    if (section.type === "hero" || section.type === "page-hero") {
      validateHeroLikeSection(issues, pageId, section, section.type);
    }

    if (!sectionPropsParseable(section)) {
      pushPublishIssue(issues, {
        severity: "blocker",
        code: "invalid_section_props",
        message: `Section "${section.id}" (${section.type}) has invalid or incomplete props for publish.`,
        pageId,
        sectionId: section.id,
        fieldPath: `sections[${section.id}].props`,
      });
    }
  }
}
