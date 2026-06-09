import type { PageSchema } from "@/platform/schema/page-schema";

/**
 * Static default page pattern for future wizard/onboarding (Sprint 115).
 * Not persisted, not a template marketplace entry.
 */
export type PageSchemaDefault = {
  id: string;
  label: string;
  description: string;
  category: string;
  page: PageSchema;
};
