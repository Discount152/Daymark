import { describe, expect, it } from "vitest";
import {
  getShowroomPreviewLayout,
  getShowroomPreviewPanels,
  formatTemplateTag,
} from "../template-showroom-utils";
import {
  getAllTemplates,
  getTemplateBySlug,
  getUseTemplatePath,
} from "@/platform/templates/template-registry";

describe("template showroom utils", () => {
  it("formats registry tags for display", () => {
    expect(formatTemplateTag("view-work")).toBe("View work");
    expect(formatTemplateTag("single-offer")).toBe("Single offer");
  });

  it("derives preview panels from registry section needs", () => {
    const entry = getTemplateBySlug("single-offer");
    expect(entry).toBeDefined();
    if (!entry) {
      return;
    }

    expect(getShowroomPreviewLayout(entry)).toBe("minimal");
    expect(getShowroomPreviewPanels(entry).length).toBeGreaterThan(0);
    expect(getShowroomPreviewPanels(entry).length).toBeLessThanOrEqual(3);
  });

  it("maps all registry templates to showroom and wizard paths", () => {
    for (const entry of getAllTemplates()) {
      expect(entry.showroomPath).toBe(`/templates/${entry.slug}`);
      expect(getUseTemplatePath(entry)).toBe(
        `/app/sites/new?template=${entry.archetypeId}`,
      );
      expect(getTemplateBySlug(entry.slug)).toEqual(entry);
    }
  });

  it("returns undefined for unknown showroom slugs", () => {
    expect(getTemplateBySlug("not-a-template")).toBeUndefined();
  });
});
