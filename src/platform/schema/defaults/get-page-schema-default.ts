import type { PageSchemaDefault } from "@/platform/schema/defaults/page-schema-default";
import { PAGE_SCHEMA_DEFAULTS } from "@/platform/schema/defaults/page-schema-defaults";
import { getSchemaDemoRenderPage as getDemoRenderPageFromSite } from "@/platform/schema/defaults/get-site-schema-default";
import type { PageSchema } from "@/platform/schema/page-schema";

const defaultsById = new Map(
  PAGE_SCHEMA_DEFAULTS.map((entry) => [entry.id, entry]),
);

export function listPageSchemaDefaults(): readonly PageSchemaDefault[] {
  return PAGE_SCHEMA_DEFAULTS;
}

export function getPageSchemaDefault(id: string): PageSchemaDefault | undefined {
  return defaultsById.get(id);
}

/** Page template id for the demo site home (composed from site default). */
export const SCHEMA_DEMO_DEFAULT_ID = "basic-business-home";

/**
 * Demo render page: site home page plus unsupported section for fallback UI.
 * @see getSchemaDemoRenderSite for the full site collection.
 */
export function getSchemaDemoRenderPage(): PageSchema {
  return getDemoRenderPageFromSite();
}
