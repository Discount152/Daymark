import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Container } from "@atlasfront/core/components/layout/container";
import { Badge } from "@atlasfront/core/components/ui/badge";
import { testimonialsPageContent } from "@/content/pages/testimonials.content";
import { getTestimonials } from "@/features/testimonials/data/get-testimonials";
import { TestimonialsGrid } from "@atlasfront/core/features/testimonials/components/testimonials-grid";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: testimonialsPageContent.title,
  description: testimonialsPageContent.description,
  pathname: "/testimonials",
});

export default function TestimonialsPage() {
  const items = getTestimonials();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={testimonialsPageContent.eyebrow}
        title={testimonialsPageContent.title}
        description={testimonialsPageContent.intro}
      />

      <p className="max-w-2xl text-sm text-muted-foreground">
        {testimonialsPageContent.readinessIntro}
      </p>

      <section aria-labelledby="testimonials-grid-heading">
        <h2 id="testimonials-grid-heading" className="sr-only">
          Testimonials
        </h2>
        <TestimonialsGrid testimonials={items} showReadinessNote />
      </section>

      <MarketingCtaSection
        titleId="testimonials-page-cta"
        title={testimonialsPageContent.ctaTitle}
        body={testimonialsPageContent.ctaBody}
        ctaHref={testimonialsPageContent.ctaHref}
        ctaLabel={testimonialsPageContent.ctaLabel}
      />

      <p className="text-xs text-muted-foreground">
        {testimonialsPageContent.disclaimerBadge ? (
          <Badge variant="dashed" className="mr-2 align-middle">
            {testimonialsPageContent.disclaimerBadge}
          </Badge>
        ) : null}
        {testimonialsPageContent.disclaimerText}
      </p>
    </Container>
  );
}
