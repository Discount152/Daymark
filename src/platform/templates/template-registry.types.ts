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

/** Browse facet for gallery filtering (locked four-option model uses three facets + All). */
export type TemplateBrowseFacet = "local" | "creative" | "products";

/**
 * Preview asset reference — Open Design source path plus optional runtime public URL.
 * Runtime copies live under `/public/images/templates/` (optimized JPEG from v2 matrix PNGs).
 */
export type TemplatePreviewAsset = {
  openDesignAssetPath: string;
  alt: string;
  runtimeReady: boolean;
  runtimeSrc: `/images/templates/${string}.jpg` | null;
  width: number;
  height: number;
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
  browseFacet: TemplateBrowseFacet;
  galleryOverlayLine: string;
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

export const RUNTIME_TEMPLATE_IMAGE_BASE = "/images/templates" as const;

/** Optimized runtime JPEG dimensions (resized from 1536×1024 v2 PNG sources). */
export const RUNTIME_TEMPLATE_PREVIEW_WIDTH = 1280;
export const RUNTIME_TEMPLATE_PREVIEW_HEIGHT = 853;
