import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TemplateShowroomGuidedDemo } from "../template-showroom-preview-stage";
import {
  getFeaturedSlotElementKey,
  getTemplateShowroomDemoConfig,
} from "../template-showroom-demo-data";
import { getTemplateBySlug } from "@/platform/templates/template-registry";

describe("TemplateShowroomGuidedDemo", () => {
  it("assigns unique keys when featured slot labels repeat", () => {
    const slug = "portfolio-studio";
    const config = getTemplateShowroomDemoConfig(slug);
    const keys = config.featuredSlots.map((_, index) =>
      getFeaturedSlotElementKey(slug, index),
    );

    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toEqual([
      "portfolio-studio-featured-slot-0",
      "portfolio-studio-featured-slot-1",
      "portfolio-studio-featured-slot-2",
    ]);
  });

  it("renders duplicate placeholder labels without key collisions", () => {
    const entry = getTemplateBySlug("portfolio-studio");
    expect(entry).toBeDefined();
    if (!entry) {
      return;
    }

    const html = renderToStaticMarkup(
      createElement(TemplateShowroomGuidedDemo, { entry }),
    );

    expect(html).toContain("Project image + short caption");
    expect((html.match(/Project image \+ short caption/g) ?? []).length).toBe(3);
    expect(html).toContain(entry.previewAsset.runtimeSrc ?? "");
    expect(html).toContain('tabindex="0"');
    expect(html).toContain("Guided demo scroll area for");
  });

  it("uses registry runtimeSrc for the hero preview image", () => {
    const entry = getTemplateBySlug("single-offer");
    expect(entry?.previewAsset.runtimeSrc).toBeTruthy();
    if (!entry?.previewAsset.runtimeSrc) {
      return;
    }

    const html = renderToStaticMarkup(
      createElement(TemplateShowroomGuidedDemo, { entry }),
    );

    expect(html).toContain(`src="${entry.previewAsset.runtimeSrc}"`);
  });
});
