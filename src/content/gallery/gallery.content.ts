import type { GalleryItem } from "@atlasfront/core/features/gallery/types/gallery.types";

export const galleryPageContent = {
  eyebrow: "Visuals",
  title: "Gallery",
  intro:
    "Framework starter gallery: text-only items until real photography is added in a client fork. No upload pipeline, CMS, or lightbox in Core.",
  readinessIntro:
    "This reference site has no gallery images wired yet—that is expected. A launch-ready gallery needs real client assets and alt text on every item.",
  ctaPrimary: {
    label: "Discuss a shoot",
    href: "/contact",
  },
  ctaSecondary: {
    label: "View services",
    href: "/services",
  },
} as const;

/**
 * Starter gallery items intentionally omit `image`.
 *
 * Readiness states (see `src/features/gallery/lib/gallery-readiness.ts`):
 * - **no-images** — current starter (honest placeholders in UI)
 * - **partial** — some items with `image`, others without
 * - **launch-ready** — every item has `image` with non-empty `src` and `alt`
 *
 * Client forks: add files under `public/images/gallery/` and wire `image` per item.
 * Do not use fake client portfolio photos in AtlasFront main.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "studio-session-01",
    title: "Studio consultation",
    description:
      "Example slot for process or workshop imagery—replace with real assets in a client fork.",
    category: "Process",
  },
  {
    id: "craft-detail-02",
    title: "Craft detail",
    description:
      "Example slot for materials or finish photography—add `image` when assets exist.",
    category: "Detail",
  },
  {
    id: "spaces-03",
    title: "Spaces and environment",
    description:
      "Example slot for space or context shots—omit `image` until launch assets are ready.",
    category: "Spaces",
  },
];
