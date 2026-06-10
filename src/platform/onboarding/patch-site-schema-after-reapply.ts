import type { SiteSchema } from "@/platform/schema/site-schema";

/** Updates display name fields on a persisted site shell after setup re-apply. */
export function patchSiteSchemaAfterReapply(
  siteSchema: SiteSchema,
  newName: string,
): SiteSchema {
  const cloned = structuredClone(siteSchema);
  cloned.name = newName;
  if (cloned.metadata) {
    cloned.metadata = { ...cloned.metadata, title: newName };
  } else {
    cloned.metadata = { title: newName };
  }
  return cloned;
}
