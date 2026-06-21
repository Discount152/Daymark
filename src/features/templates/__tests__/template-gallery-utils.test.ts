import { describe, expect, it } from "vitest";
import {
  buildTemplateFilterGroups,
  buildTemplateGalleryItems,
  filterTemplateGalleryItems,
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

  it("builds filter groups with registry metadata", () => {
    const groups = buildTemplateFilterGroups(items);

    expect(groups.map((group) => group.id)).toEqual([
      "use-case",
      "goal",
      "style",
      "site-structure",
      "image-needs",
    ]);

    for (const group of groups) {
      expect(group.options.length).toBeGreaterThan(0);
    }
  });

  it("filters templates by one active group at a time", () => {
    const filtered = filterTemplateGalleryItems(items, {
      "use-case": "portfolio",
      goal: null,
      style: null,
      "site-structure": null,
      "image-needs": null,
    });

    expect(filtered).toHaveLength(1);
    expect(filtered[0]?.slug).toBe("portfolio-studio");
  });

  it("maps registry entries to gallery items", () => {
    const entry = getAllTemplates()[0];
    expect(toTemplateGalleryItem(entry)).toMatchObject({
      slug: entry.slug,
      name: entry.name,
      showroomPath: entry.showroomPath,
    });
  });
});
