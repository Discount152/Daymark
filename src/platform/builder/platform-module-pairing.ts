import {
  getBuilderMetadataForSectionType,
  listBuilderModules,
} from "@/platform/builder/builder-metadata-registry";
import type { BuilderModuleMetadata } from "@/platform/builder/builder-metadata";
import {
  getRenderModule,
  listRenderModules,
  type RenderModuleDefinition,
} from "@/platform/registry/render-registry";

export type PlatformModuleDescriptor = {
  type: string;
  render: RenderModuleDefinition;
  builder: BuilderModuleMetadata;
};

/** Returns render + builder metadata for a shared section type. */
export function getPlatformModuleDescriptor(
  type: string,
): PlatformModuleDescriptor | undefined {
  const render = getRenderModule(type);
  const builder = getBuilderMetadataForSectionType(type);
  if (!render || !builder) {
    return undefined;
  }
  return { type, render, builder };
}

/** Types registered in both render and builder registries. */
export function listPairedPlatformModuleTypes(): readonly string[] {
  const renderTypes = new Set(listRenderModules().map((m) => m.type));
  return listBuilderModules()
    .map((m) => m.type)
    .filter((type) => renderTypes.has(type));
}
