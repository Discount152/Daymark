import { describe, expect, it } from "vitest";
import {
  buildHomepageTemplateCarouselItems,
  getCarouselWindow,
  stepCarouselIndex,
  wrapCarouselIndex,
} from "../template-carousel-utils";
import { getAllTemplates } from "@/platform/templates/template-registry";

describe("template carousel utils", () => {
  const items = buildHomepageTemplateCarouselItems(getAllTemplates());

  it("builds carousel items from the registry", () => {
    expect(items).toHaveLength(6);
    expect(items.some((item) => item.slug === "single-offer")).toBe(true);
    expect(items.map((item) => item.slug).join(",")).not.toContain("simple-offer");
  });

  it("uses registry showroom and use-template paths", () => {
    for (const item of items) {
      expect(item.showroomPath).toBe(`/templates/${item.slug}`);
      expect(item.useTemplatePath).toMatch(
        /^\/app\/sites\/new\?template=[^&]+$/,
      );
    }
  });

  it("wraps carousel indexes circularly", () => {
    expect(wrapCarouselIndex(-1, 6)).toBe(5);
    expect(wrapCarouselIndex(6, 6)).toBe(0);
    expect(stepCarouselIndex(0, 1, 6)).toBe(1);
    expect(stepCarouselIndex(0, -1, 6)).toBe(5);
  });

  it("returns a three-card window around the focused template", () => {
    const window = getCarouselWindow(items, 0);

    expect(window).not.toBeNull();
    expect(window?.current.slug).toBe("portfolio-studio");
    expect(window?.previous.slug).toBe("single-offer");
    expect(window?.next.slug).toBe("local-service");
  });

  it("advances the focused window with next/previous steps", () => {
    const nextWindow = getCarouselWindow(items, stepCarouselIndex(0, 1, items.length));
    expect(nextWindow?.current.slug).toBe("local-service");
  });
});
