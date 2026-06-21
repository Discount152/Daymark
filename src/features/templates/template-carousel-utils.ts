import type { TemplateRegistryEntry } from "@/platform/templates/template-registry.types";
import {
  type TemplateGalleryItem,
  toTemplateGalleryItem,
} from "./template-gallery-utils";

export type HomepageTemplateCarouselItem = TemplateGalleryItem & {
  useTemplatePath: string;
};

export type CarouselWindow<T> = {
  previous: T;
  current: T;
  next: T;
  previousIndex: number;
  currentIndex: number;
  nextIndex: number;
};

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

export function buildHomepageTemplateCarouselItems(
  entries: readonly TemplateRegistryEntry[],
): HomepageTemplateCarouselItem[] {
  return entries.map((entry) => ({
    ...toTemplateGalleryItem(entry),
    useTemplatePath: entry.useTemplatePath,
  }));
}
