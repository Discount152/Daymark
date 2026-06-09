import type { BuilderFieldDefinition } from "@/platform/builder/builder-metadata";
import type { BuilderModuleMetadata } from "@/platform/builder/builder-metadata";
import { getBuilderMetadataForSectionType } from "@/platform/builder/builder-metadata-registry";
import type {
  BuilderPanelField,
  BuilderPanelGroup,
  BuilderPanelModel,
  BuilderPanelModelResolved,
} from "@/platform/builder/panel/builder-panel-model";
import { getOrderedPageSections } from "@/platform/schema/layout-helpers";
import type { PageSectionSchema } from "@/platform/schema/page-schema";
import type { PageSchema } from "@/platform/schema/page-schema";

export type BuilderPanelModelsSectionOrder = "flat" | "layout";

function mapFieldDefinition(
  definition: BuilderFieldDefinition,
): BuilderPanelField {
  return {
    path: definition.path,
    label: definition.label,
    controlType: definition.type,
    required: definition.required,
    helpText: definition.helpText,
    options: definition.options,
    fields: definition.fields?.map(mapFieldDefinition),
  };
}

/** Converts builder metadata into a read-only panel model. */
export function createBuilderPanelModel(
  metadata: BuilderModuleMetadata,
): BuilderPanelModel {
  const groups: BuilderPanelGroup[] = [
    {
      id: "props",
      label: "Content fields",
      fields: metadata.propFields.map(mapFieldDefinition),
    },
  ];

  if (metadata.sectionFields && metadata.sectionFields.length > 0) {
    groups.push({
      id: "section",
      label: "Section controls",
      fields: metadata.sectionFields.map(mapFieldDefinition),
    });
  }

  return {
    sectionType: metadata.type,
    moduleLabel: metadata.label,
    moduleDescription: metadata.description,
    category: metadata.category,
    groups,
  };
}

export function getBuilderPanelModelForSectionType(
  sectionType: string,
): BuilderPanelModel | undefined {
  const metadata = getBuilderMetadataForSectionType(sectionType);
  if (!metadata) {
    return undefined;
  }
  return createBuilderPanelModel(metadata);
}

export function resolveBuilderPanelModelForSection(
  section: PageSectionSchema,
): BuilderPanelModelResolved {
  const metadata = getBuilderMetadataForSectionType(section.type);
  if (!metadata) {
    return {
      status: "missing-metadata",
      sectionId: section.id,
      sectionType: section.type,
      message: `No builder metadata for section type "${section.type}". Future editor cannot describe controls for this block yet.`,
    };
  }
  return {
    status: "ok",
    sectionId: section.id,
    model: createBuilderPanelModel(metadata),
  };
}

export type GetBuilderPanelModelsForPageOptions = {
  /** Flat `page.sections[]` (default) or layout zone traversal order. */
  sectionOrder?: BuilderPanelModelsSectionOrder;
};

/** Panel models for every section on a schema-rendered page (read-only). */
export function getBuilderPanelModelsForPage(
  page: PageSchema,
  options?: GetBuilderPanelModelsForPageOptions,
): readonly BuilderPanelModelResolved[] {
  const sections =
    options?.sectionOrder === "layout"
      ? getOrderedPageSections(page)
      : page.sections;
  return sections.map(resolveBuilderPanelModelForSection);
}
