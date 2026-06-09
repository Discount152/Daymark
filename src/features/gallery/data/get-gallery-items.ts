import { galleryItems } from "@/content/gallery/gallery.content";
import type { GalleryItem } from "@atlasfront/core/features/gallery/types/gallery.types";

export function getGalleryItems(): GalleryItem[] {
  return galleryItems;
}
