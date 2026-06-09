import type { SiteSchema } from "@/platform/schema/site-schema";

/**
 * Static default site pattern for future wizard/onboarding (Sprint 116).
 * Not persisted, not route generation, not tenant hosting.
 */
export type SiteSchemaDefault = {
  id: string;
  label: string;
  description: string;
  category: string;
  site: SiteSchema;
};
