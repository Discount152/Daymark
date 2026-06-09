/**
 * Image asset wired in `public/` and referenced from gallery content.
 * When `image` is set on a `GalleryItem`, `alt` must be non-empty (accessibility).
 */
export type GalleryImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

/**
 * Gallery record. `image` is optional until client assets exist.
 *
 * Readiness (see `gallery-readiness.ts`):
 * - **no-images** — items exist, none have `image`
 * - **partial** — some items have `image`, others do not
 * - **launch-ready** — every item has `image` with `src` + `alt`
 */
export type GalleryItem = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  featured?: boolean;
  image?: GalleryImage;
};
