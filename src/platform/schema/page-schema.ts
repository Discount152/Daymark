/**
 * Minimal page schema for platform rendering (Sprint 112+ scaffold).
 * Optional `layout` zones (Sprint 122); flat `sections[]` remains the compatibility source of truth.
 */

import type { PageLayoutSchema } from "@/platform/schema/layout-schema";
import type { SectionPresentation } from "@/platform/schema/section-presentation";

export type PageSectionSchema = {
  id: string;
  /** Registry key — e.g. `hero`, `page-hero`, `marketing-cta`. */
  type: string;
  /** Module-specific modifier — e.g. `stack` on `marketing-cta`. */
  variant?: string;
  /** Optional wrapper spacing/tone around rendered output. */
  presentation?: SectionPresentation;
  props: Record<string, unknown>;
};

export type PageSchema = {
  id: string;
  title: string;
  slug: string;
  /** Flat section list — always present; used by registry render and builder panel model. */
  sections: readonly PageSectionSchema[];
  /** Optional zone/container placement; when absent, helpers assume one implicit main zone. */
  layout?: PageLayoutSchema;
};

export type { PageLayoutSchema, LayoutZoneSchema, LayoutContainerSchema } from "@/platform/schema/layout-schema";

/** @see {@link SiteSchema} in `site-schema.ts` for multi-page site collections. */
export type { SiteSchema, SiteMetadata, SiteNavigationItem } from "@/platform/schema/site-schema";
