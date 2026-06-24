import type {
  TemplateBrowseFacet,
  TemplateImageMode,
  TemplateRegistryEntry,
} from "@/platform/templates/template-registry.types";

export type TemplateGalleryItem = {
  slug: TemplateRegistryEntry["slug"];
  name: string;
  shortName: string;
  summary: string;
  showroomPath: TemplateRegistryEntry["showroomPath"];
  bestFor: readonly string[];
  goals: readonly string[];
  styleTags: readonly string[];
  useCaseTags: readonly string[];
  sectionNeeds: readonly string[];
  imageMode: TemplateImageMode;
  browseFacet: TemplateBrowseFacet;
  galleryOverlayLine: string;
  previewSrc: string | null;
  previewAlt: string;
  previewWidth: number;
  previewHeight: number;
};

export type TemplateBrowseFacetFilter = "all" | TemplateBrowseFacet;

export const TEMPLATE_GALLERY_BROWSE_FILTERS: readonly {
  id: TemplateBrowseFacetFilter;
  label: string;
}[] = [
  { id: "all", label: "All templates" },
  { id: "local", label: "Local business" },
  { id: "creative", label: "Creative & personal" },
  { id: "products", label: "Products & offers" },
] as const;

export function toTemplateGalleryItem(
  entry: TemplateRegistryEntry,
): TemplateGalleryItem {
  return {
    slug: entry.slug,
    name: entry.name,
    shortName: entry.shortName,
    summary: entry.summary,
    showroomPath: entry.showroomPath,
    bestFor: entry.bestFor,
    goals: entry.goals,
    styleTags: entry.styleTags,
    useCaseTags: entry.useCaseTags,
    sectionNeeds: entry.sectionNeeds,
    imageMode: entry.imageMode,
    browseFacet: entry.browseFacet,
    galleryOverlayLine: entry.galleryOverlayLine,
    previewSrc: entry.previewAsset.runtimeReady
      ? entry.previewAsset.runtimeSrc
      : null,
    previewAlt: entry.previewAsset.alt,
    previewWidth: entry.previewAsset.width,
    previewHeight: entry.previewAsset.height,
  };
}

export function getTemplateGalleryFacetChipLabel(
  item: TemplateGalleryItem,
): string {
  switch (item.slug) {
    case "portfolio-studio":
      return "Creative";
    case "personal-brand":
      return "Personal";
    case "local-service":
    case "local-storefront":
      return "Local";
    case "product-showcase":
      return "Products";
    case "single-offer":
      return "Offer";
    default:
      return item.shortName;
  }
}

export function filterTemplateGalleryItemsByBrowseFacet(
  items: readonly TemplateGalleryItem[],
  activeFilter: TemplateBrowseFacetFilter,
): TemplateGalleryItem[] {
  if (activeFilter === "all") {
    return [...items];
  }

  return items.filter((item) => item.browseFacet === activeFilter);
}

export function countTemplateGalleryItemsByBrowseFacet(
  items: readonly TemplateGalleryItem[],
  filter: TemplateBrowseFacetFilter,
): number {
  return filterTemplateGalleryItemsByBrowseFacet(items, filter).length;
}

export function buildTemplateGalleryItems(
  entries: readonly TemplateRegistryEntry[],
): TemplateGalleryItem[] {
  return entries.map(toTemplateGalleryItem);
}
