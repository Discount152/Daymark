import { resolveSchemaDemoPagePreview } from "@/platform/schema/defaults/schema-demo-page-preview";
import { getSiteHomePage } from "@/platform/schema/defaults/site-page-collection";
import type { SiteSchemaDefault } from "@/platform/schema/defaults/site-schema-default";
import { SITE_SCHEMA_DEFAULTS } from "@/platform/schema/defaults/site-schema-defaults";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

const siteDefaultsById = new Map(
  SITE_SCHEMA_DEFAULTS.map((entry) => [entry.id, entry]),
);

export function listSiteSchemaDefaults(): readonly SiteSchemaDefault[] {
  return SITE_SCHEMA_DEFAULTS;
}

export function getSiteSchemaDefault(
  id: string,
): SiteSchemaDefault | undefined {
  return siteDefaultsById.get(id);
}

/** Default site used on `/platform/schema-demo` (Sprint 116). */
export const SCHEMA_DEMO_SITE_DEFAULT_ID = "basic-business-site";

export type SchemaDemoRenderSite = {
  siteDefault: SiteSchemaDefault;
  site: SiteSchema;
  homePage: PageSchema;
};

/** Site seed + resolved home page for the demo route. */
export function getSchemaDemoRenderSite(): SchemaDemoRenderSite {
  const siteDefault = getSiteSchemaDefault(SCHEMA_DEMO_SITE_DEFAULT_ID);
  if (!siteDefault) {
    throw new Error(`Missing site schema default: ${SCHEMA_DEMO_SITE_DEFAULT_ID}`);
  }
  const homePage = getSiteHomePage(siteDefault.site);
  if (!homePage) {
    throw new Error(
      `Site default ${SCHEMA_DEMO_SITE_DEFAULT_ID} missing home page: ${siteDefault.site.homePageId}`,
    );
  }
  return {
    siteDefault,
    site: siteDefault.site,
    homePage,
  };
}

/**
 * Demo render page: site home page plus unsupported section for fallback UI.
 * Not wizard selection — static dev scaffold only.
 */
export function getSchemaDemoRenderPage(): PageSchema {
  return resolveSchemaDemoPagePreview().page;
}
