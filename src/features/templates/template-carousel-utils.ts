import type { TemplateRegistryEntry } from "@/platform/templates/template-registry.types";
import {
  type TemplateGalleryItem,
  toTemplateGalleryItem,
} from "./template-gallery-utils";

export type HomepageTemplateCarouselItem = TemplateGalleryItem & {
  useTemplatePath: string;
  previewSrc: string;
  previewAlt: string;
  previewWidth: number;
  previewHeight: number;
};

export const CAROUSEL_SWIPE_THRESHOLD_PX = 50;
export const CAROUSEL_SWIPE_AXIS_LOCK_PX = 6;
export const CAROUSEL_MOBILE_CARD_GAP_PX = 16;
export const CAROUSEL_DESKTOP_BREAKPOINT_PX = 768;

export function clampCarouselIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }

  return Math.max(0, Math.min(total - 1, index));
}

export function stepCarouselIndex(
  currentIndex: number,
  delta: -1 | 1,
  total: number,
): number {
  return clampCarouselIndex(currentIndex + delta, total);
}

/** Focused card and immediate neighbors may receive keyboard focus. */
export function isCarouselCardTabReachable(
  cardIndex: number,
  focusIndex: number,
): boolean {
  return Math.abs(cardIndex - focusIndex) <= 1;
}

export function getCarouselTranslateX(
  viewportWidth: number,
  cardOffsetLeft: number,
  cardWidth: number,
): number {
  return viewportWidth / 2 - (cardOffsetLeft + cardWidth / 2);
}

export function getMobileCarouselTranslateX(
  focusIndex: number,
  cardWidth: number,
  gap = CAROUSEL_MOBILE_CARD_GAP_PX,
): number {
  if (focusIndex <= 0) {
    return 0;
  }

  return -focusIndex * (cardWidth + gap);
}

export function getHorizontalSwipeDelta(
  deltaX: number,
  deltaY: number,
  threshold = CAROUSEL_SWIPE_THRESHOLD_PX,
): -1 | 0 | 1 {
  if (Math.abs(deltaX) <= threshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
    return 0;
  }

  return deltaX < 0 ? 1 : -1;
}

export function isHorizontalSwipeIntent(
  deltaX: number,
  deltaY: number,
  axisLock = CAROUSEL_SWIPE_AXIS_LOCK_PX,
): boolean {
  return Math.abs(deltaX) > axisLock && Math.abs(deltaX) > Math.abs(deltaY);
}

/** Completed swipe gestures must suppress the trailing click on card links. */
export function shouldSuppressClickAfterSwipe(didSwipe: boolean): boolean {
  return didSwipe;
}

export function resolveCarouselSwipeGesture(
  deltaX: number,
  deltaY: number,
  didSwipe: boolean,
): { swipeDelta: -1 | 0 | 1; suppressNextClick: boolean } {
  return {
    swipeDelta: didSwipe ? getHorizontalSwipeDelta(deltaX, deltaY) : 0,
    suppressNextClick: shouldSuppressClickAfterSwipe(didSwipe),
  };
}

export function buildHomepageTemplateCarouselItems(
  entries: readonly TemplateRegistryEntry[],
): HomepageTemplateCarouselItem[] {
  return entries.map((entry) => {
    const previewSrc = entry.previewAsset.runtimeSrc;
    if (!entry.previewAsset.runtimeReady || !previewSrc) {
      throw new Error(`Template ${entry.slug} is missing a runtime preview asset.`);
    }

    return {
      ...toTemplateGalleryItem(entry),
      useTemplatePath: entry.useTemplatePath,
      previewSrc,
      previewAlt: entry.previewAsset.alt,
      previewWidth: entry.previewAsset.width,
      previewHeight: entry.previewAsset.height,
    };
  });
}
