import type { Testimonial } from "@/features/testimonials/types/testimonial.types";

/** Honest testimonial proof state — not a runtime validation framework. */
export type TestimonialReadinessState =
  | "empty"
  | "demo"
  | "partial"
  | "launch-ready";

export function testimonialIsVerified(testimonial: Testimonial): boolean {
  return testimonial.verified === true;
}

export function summarizeTestimonialReadiness(
  items: readonly Testimonial[],
): TestimonialReadinessState {
  if (items.length === 0) {
    return "empty";
  }

  const verifiedCount = items.filter(testimonialIsVerified).length;
  if (verifiedCount === 0) {
    return "demo";
  }
  if (verifiedCount < items.length) {
    return "partial";
  }
  return "launch-ready";
}

const READINESS_NOTES: Record<
  Exclude<TestimonialReadinessState, "launch-ready">,
  string
> = {
  empty: "Testimonials will appear here once content is added.",
  demo: "Quotes are present but not marked verified—treat starter copy as demo fiction until you have permission to publish real client stories.",
  partial:
    "Some quotes are marked verified; others still need client approval before this page is launch-ready social proof.",
};

export function getTestimonialReadinessNote(
  state: TestimonialReadinessState,
): string | null {
  if (state === "launch-ready") {
    return null;
  }
  return READINESS_NOTES[state];
}
