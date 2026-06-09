import type { PageSchema } from "@/platform/schema/page-schema";

/** Deep-clones a page schema so site composition does not mutate shared page defaults. */
export function clonePageSchema(page: PageSchema): PageSchema {
  return structuredClone(page);
}
