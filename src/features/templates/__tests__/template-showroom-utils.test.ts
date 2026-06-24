import { describe, expect, it } from "vitest";
import {
  getFeaturedSlotElementKey,
  getTemplateShowroomDemoConfig,
  TEMPLATE_SHOWROOM_DEMO_BY_SLUG,
} from "../template-showroom-demo-data";
import { formatTemplateTag } from "../template-showroom-utils";
import {
  getAllTemplates,
  getTemplateBySlug,
  getUseTemplatePath,
} from "@/platform/templates/template-registry";
import { TEMPLATE_SLUGS } from "@/platform/templates/template-registry.types";

describe("template showroom demo data", () => {
  it("defines guided demo config for all canonical slugs", () => {
    for (const slug of TEMPLATE_SLUGS) {
      const config = getTemplateShowroomDemoConfig(slug);
      expect(config.heroHeadline.length).toBeGreaterThan(0);
      expect(config.featuredSlots).toHaveLength(3);
      expect(config.rhythmSteps.length).toBeGreaterThanOrEqual(5);
      expect(getFeaturedSlotElementKey(slug, 0)).toBe(
        `${slug}-featured-slot-0`,
      );
    }
  });

  it("does not include stale simple-offer slug", () => {
    expect(TEMPLATE_SHOWROOM_DEMO_BY_SLUG).not.toHaveProperty("simple-offer");
  });
});

describe("template showroom utils", () => {
  it("formats registry tags for display", () => {
    expect(formatTemplateTag("view-work")).toBe("View work");
    expect(formatTemplateTag("single-offer")).toBe("Single offer");
  });

  it("maps all registry templates to showroom and wizard paths", () => {
    for (const entry of getAllTemplates()) {
      expect(entry.showroomPath).toBe(`/templates/${entry.slug}`);
      expect(getUseTemplatePath(entry)).toBe(
        `/app/sites/new?template=${entry.archetypeId}`,
      );
      expect(getTemplateBySlug(entry.slug)).toEqual(entry);
      expect(entry.previewAsset.runtimeSrc).toBe(
        `/images/templates/${entry.slug}.jpg`,
      );
    }
  });

  it("returns undefined for unknown showroom slugs", () => {
    expect(getTemplateBySlug("not-a-template")).toBeUndefined();
  });
});
