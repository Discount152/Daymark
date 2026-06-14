import { getRenderModule } from "@/platform/registry/render-registry";
import type { PageSchema } from "@/platform/schema/page-schema";

export type DraftValidationWarning = {
  code: string;
  message: string;
  path?: string;
};

function isEmptyString(value: unknown): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}

function warnEmptyTextField(
  warnings: DraftValidationWarning[],
  sectionId: string,
  sectionType: string,
  field: string,
  code: string,
): void {
  warnings.push({
    code,
    message: `${sectionType} section "${sectionId}" has an empty ${field}.`,
    path: `sections[${sectionId}].props.${field}`,
  });
}

/** Lightweight content warnings — do not block draft save. */
export function collectDraftSaveContentWarnings(
  pageSchema: PageSchema,
): DraftValidationWarning[] {
  const warnings: DraftValidationWarning[] = [];

  for (const section of pageSchema.sections) {
    if (!getRenderModule(section.type)) {
      warnings.push({
        code: "unknown_section_type",
        message: `Section type "${section.type}" is not in the render registry.`,
        path: `sections[${section.id}].type`,
      });
    }

    if (section.type === "hero") {
      if (isEmptyString(section.props.title)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "hero",
          "title",
          "empty_hero_title",
        );
      }
      if (isEmptyString(section.props.description)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "hero",
          "description",
          "empty_hero_description",
        );
      }
    }

    if (section.type === "page-hero") {
      if (isEmptyString(section.props.title)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "page-hero",
          "title",
          "empty_page_hero_title",
        );
      }
      if (isEmptyString(section.props.description)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "page-hero",
          "description",
          "empty_page_hero_description",
        );
      }
    }

    if (section.type === "marketing-cta") {
      if (isEmptyString(section.props.title)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "marketing-cta",
          "title",
          "empty_marketing_cta_title",
        );
      }
      if (isEmptyString(section.props.body)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "marketing-cta",
          "body",
          "empty_marketing_cta_body",
        );
      }
      if (isEmptyString(section.props.ctaLabel)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "marketing-cta",
          "ctaLabel",
          "empty_marketing_cta_label",
        );
      }
      if (isEmptyString(section.props.ctaHref)) {
        warnEmptyTextField(
          warnings,
          section.id,
          "marketing-cta",
          "ctaHref",
          "empty_marketing_cta_href",
        );
      }
    }
  }

  return warnings;
}
