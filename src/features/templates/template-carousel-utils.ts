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
/** Matches Open Design demo default (`START = 2`). */
export const CAROUSEL_DEFAULT_FOCUS_SLUG = "local-storefront";

/**
 * Premium belt/card motion — synchronized focus + track transitions (680ms).
 */
export const CAROUSEL_BELT_MOTION_DURATION_MS = 680;
export const CAROUSEL_MOBILE_BELT_MOTION_DURATION_MS = 620;
export const CAROUSEL_CARD_SCALE_MOTION_DURATION_MS = 680;
export const CAROUSEL_CARD_EMPHASIS_MOTION_DURATION_MS = 420;
export const CAROUSEL_CUE_MOTION_DURATION_MS = 280;
/** Belt + card scale — calm glide. */
export const CAROUSEL_MOTION_EASE_CSS = "cubic-bezier(0.22,1,0.36,1)";
/** Opacity/filter/shadow/cue — front-loaded so focus reads early in the slide. */
export const CAROUSEL_EMPHASIS_MOTION_EASE_CSS = "cubic-bezier(0.35,0.95,0.45,1)";

/** Tailwind-safe motion classes (full literals for JIT scanning). */
export const CAROUSEL_DESKTOP_BELT_MOTION_CLASS =
  "transition-[transform,opacity] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]";
export const CAROUSEL_MOBILE_BELT_MOTION_CLASS =
  "transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)]";
export const CAROUSEL_CARD_MOTION_CLASS =
  "transition-[transform,opacity,filter,box-shadow] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]";
export const CAROUSEL_CARD_SCALE_MOTION_CLASS =
  "transition-transform duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
export const CAROUSEL_CARD_EMPHASIS_MOTION_CLASS =
  "transition-[opacity,filter,box-shadow] duration-[420ms] ease-[cubic-bezier(0.35,0.95,0.45,1)] motion-reduce:transition-none";
export const CAROUSEL_CUE_MOTION_CLASS =
  "transition-[opacity,transform,background] duration-[280ms] ease-[cubic-bezier(0.35,0.95,0.45,1)] motion-reduce:transition-none";

export const CAROUSEL_DESKTOP_FOCUSED_SCALE = 1.2;
export const CAROUSEL_DESKTOP_SIDE_SCALE = 0.8;
/** Desktop card layout — fixed height (original 320×4/5 max); width widens for full-bleed belt. */
export const CAROUSEL_DESKTOP_CARD_GAP_PX = 30;
export const CAROUSEL_DESKTOP_VISIBLE_CARD_COUNT = 3;
export const CAROUSEL_DESKTOP_CARD_HEIGHT_PX = 400;
export const CAROUSEL_DESKTOP_CARD_MIN_WIDTH_PX = 232;
export const CAROUSEL_DESKTOP_CARD_RADIUS_PX = 22;

/** Three layout slots across the belt viewport; width only (height stays fixed). */
export function getDesktopCarouselCardWidth(viewportWidth: number): number {
  if (viewportWidth <= 0) {
    return CAROUSEL_DESKTOP_CARD_MIN_WIDTH_PX;
  }

  const gapTotal =
    CAROUSEL_DESKTOP_CARD_GAP_PX * (CAROUSEL_DESKTOP_VISIBLE_CARD_COUNT - 1);

  return Math.max(
    CAROUSEL_DESKTOP_CARD_MIN_WIDTH_PX,
    Math.floor((viewportWidth - gapTotal) / CAROUSEL_DESKTOP_VISIBLE_CARD_COUNT),
  );
}

export function getDesktopCarouselCardOffsetLeft(
  cardIndex: number,
  cardWidth: number,
  gap = CAROUSEL_DESKTOP_CARD_GAP_PX,
): number {
  return cardIndex * (cardWidth + gap);
}

/** Keep 22px visible corners after transform scale on the visual layer. */
export function getDesktopCarouselVisualBorderRadius(scale: number): number {
  return CAROUSEL_DESKTOP_CARD_RADIUS_PX / scale;
}

/** Align unscaled label/cue with the scaled visual layer (origin-center). */
export function getDesktopCarouselTextInsets(
  cardWidth: number,
  cardHeight: number,
  scale: number,
): { left: number; right: number; bottom: number } {
  if (scale >= 1) {
    return { left: 0, right: 0, bottom: 0 };
  }

  const insetX = Math.round((cardWidth * (1 - scale)) / 2);
  const insetBottom = Math.round((cardHeight * (1 - scale)) / 2);

  return {
    left: insetX,
    right: insetX,
    bottom: insetBottom,
  };
}
export const CAROUSEL_DESKTOP_SIDE_OPACITY = 0.46;
export const CAROUSEL_DESKTOP_SIDE_SATURATE = 0.82;
export const CAROUSEL_DESKTOP_FOCUSED_SHADOW =
  "0 40px 110px rgba(20, 60, 48, 0.22), 0 12px 32px rgba(28, 42, 61, 0.14)";
export const CAROUSEL_DESKTOP_SIDE_SHADOW =
  "0 4px 6px -1px rgba(28, 42, 61, 0.1), 0 2px 4px -2px rgba(28, 42, 61, 0.1)";
export const CAROUSEL_DESKTOP_FOCUSED_FILTER =
  "saturate(1) drop-shadow(0 28px 56px rgba(20, 60, 48, 0.22))";
export const CAROUSEL_DESKTOP_SIDE_FILTER =
  "saturate(0.82) drop-shadow(0 4px 10px rgba(28, 42, 61, 0.12))";

export function getDefaultCarouselFocusIndex(
  items: readonly { slug: string }[],
): number {
  const index = items.findIndex((item) => item.slug === CAROUSEL_DEFAULT_FOCUS_SLUG);
  return index >= 0 ? index : 0;
}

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

/**
 * Apply belt translateX directly on the track element — matches Open Design
 * `center()` so transform updates synchronously before paint (no React state lag).
 */
export function applyCarouselTrackTranslate(
  track: HTMLElement,
  translateX: number,
  animate: boolean,
): void {
  if (animate === false) {
    const previousTransition = track.style.transition;
    track.style.transition = "none";
    track.style.transform = `translateX(${translateX}px)`;
    void track.offsetWidth;
    track.style.transition = previousTransition;
    return;
  }

  track.style.transform = `translateX(${translateX}px)`;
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

/**
 * Suppress trailing clicks only after a completed horizontal swipe that met
 * the movement threshold — not after small jitter or normal card clicks.
 */
export function shouldSuppressClickAfterSwipe(
  didSwipe: boolean,
  deltaX: number,
  deltaY: number,
  threshold = CAROUSEL_SWIPE_THRESHOLD_PX,
): boolean {
  return (
    didSwipe &&
    Math.abs(deltaX) > threshold &&
    Math.abs(deltaX) > Math.abs(deltaY)
  );
}

export function resolveCarouselSwipeGesture(
  deltaX: number,
  deltaY: number,
  didSwipe: boolean,
): { swipeDelta: -1 | 0 | 1; suppressNextClick: boolean } {
  const swipeDelta = didSwipe ? getHorizontalSwipeDelta(deltaX, deltaY) : 0;

  return {
    swipeDelta,
    suppressNextClick: shouldSuppressClickAfterSwipe(didSwipe, deltaX, deltaY),
  };
}

/** Mouse clicks on card links are navigation/recenter — not belt drag starts. */
export function isCarouselCardLinkTarget(target: EventTarget | null): boolean {
  if (!target || typeof target !== "object" || !("closest" in target)) {
    return false;
  }

  const element = target as Element;
  return typeof element.closest === "function" && Boolean(element.closest("a[href]"));
}

export function shouldStartCarouselPointerDrag(
  event: Pick<PointerEvent, "pointerType" | "button" | "target">,
): boolean {
  if (event.pointerType === "mouse" && event.button !== 0) {
    return false;
  }

  if (event.pointerType === "mouse" && isCarouselCardLinkTarget(event.target)) {
    return false;
  }

  return true;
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
