import type { Testimonial } from "@/features/testimonials/types/testimonial.types";

/** Minimal quote + attribution shape used by homepage recipe previews. */
export type TestimonialPreviewItem = {
  quote: string;
  attribution: string;
};

/**
 * Maps recipe preview items to `Testimonial` records for shared cards.
 * Preview copy stays unverified (demo badge). Use `footerMode="attribution"` on cards.
 */
export function mapTestimonialPreviewItems(
  items: readonly TestimonialPreviewItem[],
  idPrefix: string,
): Testimonial[] {
  return items.map((item, index) => ({
    id: `${idPrefix}-${index}`,
    quote: item.quote,
    name: item.attribution,
    role: "",
    company: "",
  }));
}
