import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";

export type TemplateSlug =
  | "portfolio-studio"
  | "local-service"
  | "local-storefront"
  | "product-showcase"
  | "personal-brand"
  | "single-offer";

export type TemplateImageMode =
  | "image-led"
  | "balanced"
  | "practical"
  | "minimal";

export type TemplateRegistryStatus =
  | "planned"
  | "foundation-ready"
  | "starter-ready";

/**
 * Preview asset reference for planning/showroom — not a runtime public URL yet.
 * `openDesignAssetPath` points at committed Open Design matrix art; do not move or duplicate files.
 */
export type TemplatePreviewAsset = {
  openDesignAssetPath: string;
  alt: string;
  runtimeReady: false;
};

export type TemplateRegistryEntry = {
  slug: TemplateSlug;
  archetypeId: SiteArchetypeId;
  name: string;
  shortName: string;
  summary: string;
  bestFor: readonly string[];
  goals: readonly string[];
  styleTags: readonly string[];
  useCaseTags: readonly string[];
  sectionNeeds: readonly string[];
  imageMode: TemplateImageMode;
  previewAsset: TemplatePreviewAsset;
  showroomPath: `/templates/${TemplateSlug}`;
  useTemplatePath: string;
  status: TemplateRegistryStatus;
};

export const TEMPLATE_SLUGS: readonly TemplateSlug[] = [
  "portfolio-studio",
  "local-service",
  "local-storefront",
  "product-showcase",
  "personal-brand",
  "single-offer",
] as const;

export const OPEN_DESIGN_MATRIX_ASSET_BASE =
  "Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-visual-matrix-assets";
