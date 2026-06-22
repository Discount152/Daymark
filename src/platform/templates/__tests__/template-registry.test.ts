import { describe, expect, it } from "vitest";
import {
  TEMPLATE_REGISTRY,
  TEMPLATE_SLUGS,
  getAllTemplates,
  getTemplateByArchetypeId,
  getTemplateBySlug,
  getTemplateShowroomPath,
  getUseTemplatePath,
  isTemplateSlug,
} from "../template-registry";

describe("template registry", () => {
  it("defines all six public templates", () => {
    expect(getAllTemplates()).toHaveLength(6);
    expect(TEMPLATE_REGISTRY).toHaveLength(6);
    expect(TEMPLATE_SLUGS).toHaveLength(6);
  });

  it("uses unique slugs and one-to-one archetype mappings", () => {
    const slugs = TEMPLATE_REGISTRY.map((entry) => entry.slug);
    const archetypeIds = TEMPLATE_REGISTRY.map((entry) => entry.archetypeId);

    expect(new Set(slugs).size).toBe(6);
    expect(new Set(archetypeIds).size).toBe(6);
  });

  it("maps public slugs to wizard archetype IDs", () => {
    expect(getTemplateBySlug("portfolio-studio")?.archetypeId).toBe(
      "studio-portfolio",
    );
    expect(getTemplateBySlug("local-service")?.archetypeId).toBe(
      "service-business",
    );
    expect(getTemplateBySlug("local-storefront")?.archetypeId).toBe(
      "local-business",
    );
    expect(getTemplateBySlug("product-showcase")?.archetypeId).toBe(
      "product-brand",
    );
    expect(getTemplateBySlug("personal-brand")?.archetypeId).toBe(
      "personal-brand",
    );
    expect(getTemplateBySlug("single-offer")?.archetypeId).toBe("landing-page");
  });

  it("builds showroom paths under /templates/[templateSlug]", () => {
    for (const entry of TEMPLATE_REGISTRY) {
      expect(entry.showroomPath).toBe(`/templates/${entry.slug}`);
      expect(getTemplateShowroomPath(entry.slug)).toBe(entry.showroomPath);
    }
  });

  it("builds use-template paths with wizard preselect query", () => {
    for (const entry of TEMPLATE_REGISTRY) {
      expect(entry.useTemplatePath).toMatch(
        /^\/app\/sites\/new\?template=[^&]+$/,
      );
      expect(entry.useTemplatePath).toContain(
        `template=${entry.archetypeId}`,
      );
      expect(getUseTemplatePath(entry)).toBe(entry.useTemplatePath);
    }
  });

  it("looks up templates by slug and archetype ID", () => {
    const entry = getTemplateBySlug("single-offer");
    expect(entry?.slug).toBe("single-offer");
    expect(getTemplateByArchetypeId("landing-page")).toEqual(entry);
  });

  it("returns undefined for unknown slugs safely", () => {
    expect(getTemplateBySlug("unknown-template")).toBeUndefined();
    expect(isTemplateSlug("unknown-template")).toBe(false);
    expect(isTemplateSlug("portfolio-studio")).toBe(true);
  });

  it("includes runtime-ready preview assets and browse metadata", () => {
    for (const entry of TEMPLATE_REGISTRY) {
      expect(entry.goals.length).toBeGreaterThan(0);
      expect(entry.styleTags.length).toBeGreaterThan(0);
      expect(entry.useCaseTags.length).toBeGreaterThan(0);
      expect(entry.sectionNeeds.length).toBeGreaterThan(0);
      expect(entry.previewAsset.runtimeReady).toBe(true);
      expect(entry.previewAsset.runtimeSrc).toBe(
        `/images/templates/${entry.slug}.jpg`,
      );
      expect(entry.previewAsset.width).toBe(1280);
      expect(entry.previewAsset.height).toBe(853);
      expect(entry.previewAsset.openDesignAssetPath).toContain(
        "template-visual-matrix-assets",
      );
      expect(entry.browseFacet).toMatch(/^(local|creative|products)$/);
      expect(entry.galleryOverlayLine.length).toBeGreaterThan(0);
    }
  });
});
