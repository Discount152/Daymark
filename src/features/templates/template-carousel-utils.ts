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

export type CarouselWindow<T> = {
  previous: T;
  current: T;
  next: T;
  previousIndex: number;
  currentIndex: number;
  nextIndex: number;
};

export type CarouselVisibleSlot<T> = {
  item: T;
  position: "left" | "center" | "right";
  itemIndex: number;
  slotIndex: 0 | 1 | 2;
};

export const CAROUSEL_SWIPE_THRESHOLD_PX = 50;
export const CAROUSEL_SWIPE_AXIS_LOCK_PX = 6;
/** Center slot index in the three-card visible window. */
export const CAROUSEL_CENTER_SLOT_INDEX = 1;

export function wrapCarouselIndex(index: number, total: number): number {
  if (total === 0) {
    return 0;
  }

  return ((index % total) + total) % total;
}

export function stepCarouselIndex(
  currentIndex: number,
  delta: -1 | 1,
  total: number,
): number {
  return wrapCarouselIndex(currentIndex + delta, total);
}

export function getCarouselWindow<T>(
  items: readonly T[],
  currentIndex: number,
): CarouselWindow<T> | null {
  if (items.length === 0) {
    return null;
  }

  const total = items.length;
  const current = wrapCarouselIndex(currentIndex, total);

  return {
    previous: items[wrapCarouselIndex(current - 1, total)] as T,
    current: items[current] as T,
    next: items[wrapCarouselIndex(current + 1, total)] as T,
    previousIndex: wrapCarouselIndex(current - 1, total),
    currentIndex: current,
    nextIndex: wrapCarouselIndex(current + 1, total),
  };
}

/** Three visible slots (previous, focused, next) for circular carousel rendering. */
export function getVisibleCarouselSlots<T>(
  items: readonly T[],
  currentIndex: number,
): CarouselVisibleSlot<T>[] | null {
  const window = getCarouselWindow(items, currentIndex);
  if (!window) {
    return null;
  }

  return [
    {
      item: window.previous,
      position: "left",
      itemIndex: window.previousIndex,
      slotIndex: 0,
    },
    {
      item: window.current,
      position: "center",
      itemIndex: window.currentIndex,
      slotIndex: 1,
    },
    {
      item: window.next,
      position: "right",
      itemIndex: window.nextIndex,
      slotIndex: 2,
    },
  ];
}

export function getCarouselTranslateX(
  viewportWidth: number,
  cardOffsetLeft: number,
  cardWidth: number,
): number {
  return viewportWidth / 2 - (cardOffsetLeft + cardWidth / 2);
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
