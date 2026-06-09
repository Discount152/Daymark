import { testimonials } from "@/content/testimonials/testimonials.content";
import type { Testimonial } from "@/features/testimonials/types/testimonial.types";

export function getTestimonials(): Testimonial[] {
  return testimonials;
}
