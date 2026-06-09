import type { GalleryItem } from "@/features/gallery/types/gallery.types";

/** Honest gallery asset state for UI notes — not a runtime validation framework. */
export type GalleryReadinessState =
  | "empty"
  | "no-images"
  | "partial"
  | "launch-ready";

export function itemHasGalleryImage(item: GalleryItem): boolean {
  const image = item.image;
  return Boolean(image?.src.trim() && image.alt.trim());
}

export function summarizeGalleryReadiness(
  items: readonly GalleryItem[],
): GalleryReadinessState {
  if (items.length === 0) {
    return "empty";
  }

  const withImage = items.filter(itemHasGalleryImage).length;
  if (withImage === 0) {
    return "no-images";
  }
  if (withImage < items.length) {
    return "partial";
  }
  return "launch-ready";
}

const READINESS_NOTES: Record<
  Exclude<GalleryReadinessState, "launch-ready">,
  string
> = {
  empty: "Gallery items will appear here once content is added.",
  "no-images":
    "Items are listed, but no images are wired yet. Add images in gallery content when assets are ready—this is not launch-ready portfolio proof.",
  partial:
    "Some items include images; others still need assets and alt text before the gallery is launch-ready.",
};

export function getGalleryReadinessNote(
  state: GalleryReadinessState,
): string | null {
  if (state === "launch-ready") {
    return null;
  }
  return READINESS_NOTES[state];
}
