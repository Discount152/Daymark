import type { PageSectionSchema } from "@/platform/schema/page-schema";
import type { SectionPresentation } from "@/platform/schema/section-presentation";

export type SectionDefaultInput = {
  id: string;
  type: string;
  variant?: string;
  presentation?: SectionPresentation;
  props: Record<string, unknown>;
};

/** Builds a PageSectionSchema with stable id and registered type. */
export function createSectionDefault(
  input: SectionDefaultInput,
): PageSectionSchema {
  return {
    id: input.id,
    type: input.type,
    variant: input.variant,
    presentation: input.presentation,
    props: input.props,
  };
}
