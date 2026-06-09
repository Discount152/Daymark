import { aboutContent } from "@/content/pages/about.content";
import { Container } from "@atlasfront/core/components/layout/container";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Card } from "@atlasfront/core/components/ui/card";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: aboutContent.title,
  description: aboutContent.intro,
  pathname: "/about",
});

export default function AboutPage() {
  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.title}
        description={aboutContent.intro}
      />

      <section className="space-y-6" aria-labelledby="values-heading">
        <h2
          id="values-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          {aboutContent.valuesTitle}
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {aboutContent.highlights.map((item) => (
            <li key={item}>
              <Card className="h-full">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <MarketingCtaSection
        titleId="about-cta-heading"
        title={aboutContent.cta.title}
        body={aboutContent.cta.body}
        ctaHref={aboutContent.cta.primaryHref}
        ctaLabel={aboutContent.cta.primaryLabel}
        secondaryCtaHref={aboutContent.cta.secondaryHref}
        secondaryCtaLabel={aboutContent.cta.secondaryLabel}
      />
    </Container>
  );
}
