import { describe, expect, it } from "vitest";
import { getAllTemplates } from "@/platform/templates/template-registry";
import { TEMPLATE_SLUGS } from "@/platform/templates/template-registry.types";

describe("template browsing journey links", () => {
  it("maps every canonical slug through gallery, showroom, and wizard paths", () => {
    const entries = getAllTemplates();
    expect(entries).toHaveLength(TEMPLATE_SLUGS.length);

    for (const entry of entries) {
      expect(TEMPLATE_SLUGS).toContain(entry.slug);
      expect(entry.showroomPath).toBe(`/templates/${entry.slug}`);
      expect(entry.useTemplatePath).toBe(
        `/app/sites/new?template=${entry.archetypeId}`,
      );
      expect(entry.previewAsset.runtimeReady).toBe(true);
      expect(entry.previewAsset.runtimeSrc).toBe(
        `/images/templates/${entry.slug}.jpg`,
      );
    }
  });

  it("uses distinct showroom paths for all templates", () => {
    const paths = getAllTemplates().map((entry) => entry.showroomPath);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("does not expose stale simple-offer slug in registry", () => {
    const slugs = getAllTemplates().map((entry) => entry.slug);
    expect(slugs).not.toContain("simple-offer");
    expect(slugs).toContain("single-offer");
  });
});
