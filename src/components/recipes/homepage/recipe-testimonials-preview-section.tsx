import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { TestimonialsGrid } from "@/features/testimonials/components/testimonials-grid";
import {
  mapTestimonialPreviewItems,
  type TestimonialPreviewItem,
} from "@/features/testimonials/lib/map-testimonial-preview-items";

export type RecipeTestimonialsPreviewSectionProps = {
  title: string;
  description?: string;
  items: readonly TestimonialPreviewItem[];
  /** Stable prefix for preview testimonial ids (e.g. recipe slug). */
  idPrefix: string;
  sectionId?: string;
};

export function RecipeTestimonialsPreviewSection({
  title,
  description,
  items,
  idPrefix,
  sectionId = "recipe-testimonials-preview",
}: RecipeTestimonialsPreviewSectionProps) {
  const testimonials = mapTestimonialPreviewItems(items, idPrefix);

  return (
    <Section spacing="lg" tone="default" id={sectionId}>
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          {description ? (
            <p className="text-base text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <TestimonialsGrid
          testimonials={testimonials}
          cardFooterMode="attribution"
        />
      </Container>
    </Section>
  );
}
