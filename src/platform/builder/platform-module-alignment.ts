import { listBuilderModules } from "@/platform/builder/builder-metadata-registry";
import { listPageSchemaDefaults } from "@/platform/schema/defaults/get-page-schema-default";
import { listSiteSchemaDefaults } from "@/platform/schema/defaults/get-site-schema-default";
import { listRenderModules } from "@/platform/registry/render-registry";

export type PlatformModuleAlignmentIssue = {
  code: "render-without-builder" | "builder-without-render";
  type: string;
};

export type DefaultSectionAlignmentIssue = {
  defaultId: string;
  pageId: string;
  sectionId: string;
  sectionType: string;
};

export type PlatformModuleAlignmentReport = {
  pairedTypes: readonly string[];
  registryIssues: readonly PlatformModuleAlignmentIssue[];
  defaultSectionIssues: readonly DefaultSectionAlignmentIssue[];
  isAligned: boolean;
};

/** Compares render registry and builder metadata registry keys (Sprint 119). */
export function auditPlatformModuleAlignment(): PlatformModuleAlignmentReport {
  const renderTypes = listRenderModules().map((m) => m.type);
  const builderTypes = listBuilderModules().map((m) => m.type);
  const renderSet = new Set(renderTypes);
  const builderSet = new Set(builderTypes);

  const registryIssues: PlatformModuleAlignmentIssue[] = [];

  for (const type of renderTypes) {
    if (!builderSet.has(type)) {
      registryIssues.push({ code: "render-without-builder", type });
    }
  }
  for (const type of builderTypes) {
    if (!renderSet.has(type)) {
      registryIssues.push({ code: "builder-without-render", type });
    }
  }

  const pairedTypes = builderTypes.filter((type) => renderSet.has(type));
  const defaultSectionIssues = auditDefaultSectionTypes(renderSet);

  return {
    pairedTypes,
    registryIssues,
    defaultSectionIssues,
    isAligned:
      registryIssues.length === 0 && defaultSectionIssues.length === 0,
  };
}

function auditDefaultSectionTypes(
  registeredTypes: Set<string>,
): DefaultSectionAlignmentIssue[] {
  const issues: DefaultSectionAlignmentIssue[] = [];

  for (const pageDefault of listPageSchemaDefaults()) {
    for (const section of pageDefault.page.sections) {
      if (!registeredTypes.has(section.type)) {
        issues.push({
          defaultId: pageDefault.id,
          pageId: pageDefault.page.id,
          sectionId: section.id,
          sectionType: section.type,
        });
      }
    }
  }

  for (const siteDefault of listSiteSchemaDefaults()) {
    for (const page of siteDefault.site.pages) {
      for (const section of page.sections) {
        if (!registeredTypes.has(section.type)) {
          issues.push({
            defaultId: siteDefault.id,
            pageId: page.id,
            sectionId: section.id,
            sectionType: section.type,
          });
        }
      }
    }
  }

  return issues;
}
