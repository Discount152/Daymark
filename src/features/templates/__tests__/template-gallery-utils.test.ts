import { describe, expect, it } from "vitest";
import {
  TEMPLATE_GALLERY_BROWSE_FILTERS,
  buildTemplateGalleryItems,
  countTemplateGalleryItemsByBrowseFacet,
  filterTemplateGalleryItemsByBrowseFacet,
  getTemplateGalleryFacetChipLabel,
  toTemplateGalleryItem,
} from "../template-gallery-utils";
import { getAllTemplates, getTemplateShowroomPath } from "@/platform/templates/template-registry";

describe("template gallery utils", () => {
  const items = buildTemplateGalleryItems(getAllTemplates());

  it("surfaces all registry templates in gallery data", () => {
    expect(items).toHaveLength(6);
    expect(items.map((item) => item.slug)).toEqual([
      "portfolio-studio",
      "local-service",
      "local-storefront",
      "product-showcase",
      "personal-brand",
      "single-offer",
    ]);
  });

  it("uses registry showroom paths for card hrefs", () => {
    for (const item of items) {
      expect(item.showroomPath).toBe(getTemplateShowroomPath(item.slug));
      expect(item.showroomPath).toBe(`/templates/${item.slug}`);
    }
  });

  it("uses single-offer slug instead of legacy simple-offer", () => {
    const slugs = items.map((item) => item.slug);
    expect(slugs).toContain("single-offer");
    expect(slugs.join(",")).not.toContain("simple-offer");
  });

  it("maps preview assets and overlay copy from the registry", () => {
    for (const item of items) {
      expect(item.previewSrc).toBe(`/images/templates/${item.slug}.jpg`);
      expect(item.previewAlt.length).toBeGreaterThan(0);
      expect(item.galleryOverlayLine.length).toBeGreaterThan(0);
      expect(item.browseFacet).toMatch(/^(local|creative|products)$/);
    }
  });

  it("exposes locked browse facet filters", () => {
    expect(TEMPLATE_GALLERY_BROWSE_FILTERS.map((filter) => filter.id)).toEqual([
      "all",
      "local",
      "creative",
      "products",
    ]);
  });

  it("filters templates by browse facet", () => {
    const localItems = filterTemplateGalleryItemsByBrowseFacet(items, "local");
    expect(localItems.map((item) => item.slug)).toEqual([
      "local-service",
      "local-storefront",
    ]);
    expect(countTemplateGalleryItemsByBrowseFacet(items, "creative")).toBe(2);
    expect(countTemplateGalleryItemsByBrowseFacet(items, "products")).toBe(2);
    expect(filterTemplateGalleryItemsByBrowseFacet(items, "all")).toHaveLength(6);
  });

  it("maps facet chip labels for gallery overlays", () => {
    expect(getTemplateGalleryFacetChipLabel(items[0]!)).toBe("Creative");
    expect(getTemplateGalleryFacetChipLabel(items[4]!)).toBe("Personal");
    expect(getTemplateGalleryFacetChipLabel(items[5]!)).toBe("Offer");
  });

  it("maps registry entries to gallery items", () => {
    const entry = getAllTemplates()[0];
    expect(toTemplateGalleryItem(entry)).toMatchObject({
      slug: entry.slug,
      name: entry.name,
      showroomPath: entry.showroomPath,
      galleryOverlayLine: entry.galleryOverlayLine,
    });
  });
});
