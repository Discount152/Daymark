import type { PageSchema } from "@/platform/schema/page-schema";
import { getSchemaDemoRenderPage } from "@/platform/schema/defaults/get-page-schema-default";

/**
 * @deprecated Prefer `getSchemaDemoRenderPage()` or `getPageSchemaDefault()`.
 * Kept for imports that expect a PageSchema export.
 */
export const schemaDemoPage: PageSchema = getSchemaDemoRenderPage();
