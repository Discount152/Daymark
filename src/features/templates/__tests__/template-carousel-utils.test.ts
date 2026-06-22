import { describe, expect, it } from "vitest";
import {
  buildHomepageTemplateCarouselItems,
  CAROUSEL_CENTER_SLOT_INDEX,
  getCarouselTranslateX,
  getCarouselWindow,
  getHorizontalSwipeDelta,
  getVisibleCarouselSlots,
  isHorizontalSwipeIntent,
  stepCarouselIndex,
  wrapCarouselIndex,
} from "../template-carousel-utils";
import { getAllTemplates } from "@/platform/templates/template-registry";

describe("template carousel utils", () => {
  const items = buildHomepageTemplateCarouselItems(getAllTemplates());

  it("builds carousel items from the registry with runtime previews", () => {
    expect(items).toHaveLength(6);
    expect(items.some((item) => item.slug === "single-offer")).toBe(true);
    expect(items.map((item) => item.slug).join(",")).not.toContain("simple-offer");

    for (const item of items) {
      expect(item.previewSrc).toMatch(/^\/images\/templates\/[\w-]+\.jpg$/);
      expect(item.previewAlt.length).toBeGreaterThan(0);
      expect(item.previewWidth).toBe(1280);
      expect(item.previewHeight).toBe(853);
    }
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

  it("exposes exactly three visible slots for circular rendering", () => {
    const first = getVisibleCarouselSlots(items, 0);
    expect(first).toHaveLength(3);
    expect(first?.[0].position).toBe("left");
    expect(first?.[1].position).toBe("center");
    expect(first?.[2].position).toBe("right");
    expect(first?.[0].item.slug).toBe("single-offer");
    expect(first?.[1].item.slug).toBe("portfolio-studio");
    expect(first?.[2].item.slug).toBe("local-service");
    expect(first?.[1].slotIndex).toBe(CAROUSEL_CENTER_SLOT_INDEX);

    const last = getVisibleCarouselSlots(items, items.length - 1);
    expect(last?.[0].item.slug).toBe("personal-brand");
    expect(last?.[1].item.slug).toBe("single-offer");
    expect(last?.[2].item.slug).toBe("portfolio-studio");
  });

  it("advances the focused window with next/previous steps", () => {
    const nextWindow = getCarouselWindow(items, stepCarouselIndex(0, 1, items.length));
    expect(nextWindow?.current.slug).toBe("local-service");
  });

  it("centers the active card within the viewport", () => {
    expect(getCarouselTranslateX(900, 400, 300)).toBe(-100);
  });

  it("detects horizontal swipe intent and direction", () => {
    expect(isHorizontalSwipeIntent(12, 2)).toBe(true);
    expect(isHorizontalSwipeIntent(2, 12)).toBe(false);
    expect(getHorizontalSwipeDelta(-80, 4)).toBe(1);
    expect(getHorizontalSwipeDelta(80, 4)).toBe(-1);
    expect(getHorizontalSwipeDelta(20, 4)).toBe(0);
  });
});
