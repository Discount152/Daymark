import { describe, expect, it } from "vitest";
import {
  applyCarouselTrackTranslate,
  buildHomepageTemplateCarouselItems,
  CAROUSEL_DEFAULT_FOCUS_SLUG,
  clampCarouselIndex,
  getCarouselTranslateX,
  getDefaultCarouselFocusIndex,
  getDesktopCarouselCardWidth,
  getDesktopCarouselVisualBorderRadius,
  getDesktopCarouselTextInsets,
  getHorizontalSwipeDelta,
  getMobileCarouselTranslateX,
  isCarouselCardTabReachable,
  isHorizontalSwipeIntent,
  resolveCarouselSwipeGesture,
  isCarouselCardLinkTarget,
  shouldStartCarouselPointerDrag,
  shouldSuppressClickAfterSwipe,
  stepCarouselIndex,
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

  it("defaults focus to the Open Design starting template", () => {
    expect(getDefaultCarouselFocusIndex(items)).toBe(2);
    expect(items[getDefaultCarouselFocusIndex(items)]?.slug).toBe(
      CAROUSEL_DEFAULT_FOCUS_SLUG,
    );
  });

  it("clamps carousel indexes at the ends instead of wrapping", () => {
    expect(clampCarouselIndex(-1, 6)).toBe(0);
    expect(clampCarouselIndex(6, 6)).toBe(5);
    expect(stepCarouselIndex(0, -1, 6)).toBe(0);
    expect(stepCarouselIndex(5, 1, 6)).toBe(5);
    expect(stepCarouselIndex(2, 1, 6)).toBe(3);
  });

  it("marks only the focused card and immediate neighbors as tab reachable", () => {
    expect(isCarouselCardTabReachable(1, 2)).toBe(true);
    expect(isCarouselCardTabReachable(3, 2)).toBe(true);
    expect(isCarouselCardTabReachable(2, 2)).toBe(true);
    expect(isCarouselCardTabReachable(0, 2)).toBe(false);
    expect(isCarouselCardTabReachable(5, 2)).toBe(false);
  });

  it("keeps desktop card width at registry minimum below three-slot threshold", () => {
    expect(getDesktopCarouselCardWidth(500)).toBe(232);
  });

  it("sizes desktop cards to three layout slots in the belt viewport", () => {
    expect(getDesktopCarouselCardWidth(960)).toBe(300);
    expect(getDesktopCarouselCardWidth(1200)).toBe(380);
    expect(getDesktopCarouselCardWidth(100)).toBe(232);
  });

  it("compensates visual border radius so scaled cards keep 22px corners", () => {
    expect(getDesktopCarouselVisualBorderRadius(1.2)).toBeCloseTo(18.333, 2);
    expect(getDesktopCarouselVisualBorderRadius(0.8)).toBeCloseTo(27.5, 2);
    expect(getDesktopCarouselVisualBorderRadius(1.2) * 1.2).toBeCloseTo(22, 5);
    expect(getDesktopCarouselVisualBorderRadius(0.8) * 0.8).toBeCloseTo(22, 5);
  });

  it("insets side-card labels to match scaled visual bounds", () => {
    expect(
      getDesktopCarouselTextInsets(300, 400, 0.8),
    ).toEqual({ left: 30, right: 30, bottom: 40 });
    expect(getDesktopCarouselTextInsets(300, 400, 1.2)).toEqual({
      left: 0,
      right: 0,
      bottom: 0,
    });
  });

  it("centers the active desktop card within the viewport", () => {
    expect(getCarouselTranslateX(900, 400, 300)).toBe(-100);
  });

  it("applies belt translate directly on the track element", () => {
    const track = {
      style: {
        transition: "transform 680ms ease",
        transform: "",
      },
      offsetWidth: 1,
    } as unknown as HTMLElement;

    applyCarouselTrackTranslate(track, -120, false);
    expect(track.style.transform).toBe("translateX(-120px)");

    applyCarouselTrackTranslate(track, 40, true);
    expect(track.style.transform).toBe("translateX(40px)");
  });

  it("positions the mobile track by card width and gap", () => {
    expect(getMobileCarouselTranslateX(0, 320)).toEqual(0);
    expect(getMobileCarouselTranslateX(1, 320)).toBe(-336);
    expect(getMobileCarouselTranslateX(2, 390)).toBe(-812);
  });

  it("detects horizontal swipe intent and direction", () => {
    expect(isHorizontalSwipeIntent(12, 2)).toBe(true);
    expect(isHorizontalSwipeIntent(2, 12)).toBe(false);
    expect(getHorizontalSwipeDelta(-80, 4)).toBe(1);
    expect(getHorizontalSwipeDelta(80, 4)).toBe(-1);
    expect(getHorizontalSwipeDelta(20, 4)).toBe(0);
  });

  it("suppresses trailing clicks only after threshold-meeting swipes", () => {
    expect(shouldSuppressClickAfterSwipe(true, -80, 4)).toBe(true);
    expect(shouldSuppressClickAfterSwipe(true, -12, 4)).toBe(false);
    expect(shouldSuppressClickAfterSwipe(false, 0, 0)).toBe(false);

    expect(
      resolveCarouselSwipeGesture(-80, 4, true).suppressNextClick,
    ).toBe(true);
    expect(resolveCarouselSwipeGesture(-80, 4, true).swipeDelta).toBe(1);
    expect(
      resolveCarouselSwipeGesture(-12, 4, true).suppressNextClick,
    ).toBe(false);
    expect(resolveCarouselSwipeGesture(-12, 4, true).swipeDelta).toBe(0);
    expect(
      resolveCarouselSwipeGesture(0, 0, false).suppressNextClick,
    ).toBe(false);
  });

  it("skips mouse pointer drag when the target is a card link", () => {
    const linkTarget = {
      closest: (selector: string) => (selector === "a[href]" ? linkTarget : null),
    } as unknown as Element;

    expect(isCarouselCardLinkTarget(linkTarget)).toBe(true);
    expect(
      shouldStartCarouselPointerDrag({
        pointerType: "mouse",
        button: 0,
        target: linkTarget,
      }),
    ).toBe(false);

    expect(
      shouldStartCarouselPointerDrag({
        pointerType: "touch",
        button: 0,
        target: linkTarget,
      }),
    ).toBe(true);
  });
});
