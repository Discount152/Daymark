import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RecipeTestimonialsPreviewSection } from "@/components/recipes/homepage/recipe-testimonials-preview-section";
import { cn } from "@/lib/cn";
import type {
  ServiceBusinessCtaSection,
  ServiceBusinessHomepageProps,
  ServiceBusinessProcessSection,
  ServiceBusinessServicesPreviewSection,
  ServiceBusinessTestimonialsPreviewSection,
  ServiceBusinessValuePropsSection,
} from "./service-business-homepage.types";

function hasValuePropsSection(
  section: ServiceBusinessValuePropsSection | undefined,
): section is ServiceBusinessValuePropsSection {
  return Boolean(section && section.items.length > 0);
}

function hasServicesPreviewSection(
  section: ServiceBusinessServicesPreviewSection | undefined,
): section is ServiceBusinessServicesPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasProcessSection(
  section: ServiceBusinessProcessSection | undefined,
): section is ServiceBusinessProcessSection {
  return Boolean(section && section.steps.length > 0);
}

function hasTestimonialsPreviewSection(
  section: ServiceBusinessTestimonialsPreviewSection | undefined,
): section is ServiceBusinessTestimonialsPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasCtaSection(
  section: ServiceBusinessCtaSection | undefined,
): section is ServiceBusinessCtaSection {
  return Boolean(
    section &&
      section.title &&
      section.body &&
      section.ctaHref &&
      section.ctaLabel,
  );
}

/** Client-facing homepage recipe for local/service businesses — not the framework reference homepage. */
export function ServiceBusinessHomepage({
  content,
  className,
}: ServiceBusinessHomepageProps) {
  const { hero, valueProps, servicesPreview, process, testimonialsPreview, cta } =
    content;

  return (
    <div className={cn("flex flex-col", className)}>
      <HeroSection
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.subtitle}
      />

      {hero.primaryCta || hero.secondaryCta ? (
        <Section spacing="md" tone="elevated" className="border-b pt-0">
          <Container
            size="narrow"
            className="flex flex-wrap justify-center gap-3 sm:justify-start"
          >
            {hero.primaryCta ? (
              <Button href={hero.primaryCta.href} variant="primary">
                {hero.primaryCta.label}
              </Button>
            ) : null}
            {hero.secondaryCta ? (
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasValuePropsSection(valueProps) ? (
        <PrinciplesSection title={valueProps.title} items={valueProps.items} />
      ) : null}

      {hasServicesPreviewSection(servicesPreview) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {servicesPreview.title}
              </h2>
              {servicesPreview.description ? (
                <p className="text-base text-muted-foreground">
                  {servicesPreview.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicesPreview.items.map((item) => (
                <li key={item.title}>
                  <Card className="flex h-full flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        <Link
                          href={item.href}
                          className="text-foreground underline-offset-4 hover:underline"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <Button href={item.href} variant="outline">
                      Learn more
                    </Button>
                  </Card>
                </li>
              ))}
            </ul>
            <div>
              <Button href={servicesPreview.viewAllHref} variant="secondary">
                {servicesPreview.viewAllLabel}
              </Button>
            </div>
          </Container>
        </Section>
      ) : null}

      {hasProcessSection(process) ? (
        <Section spacing="lg" tone="muted">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {process.title}
              </h2>
              {process.description ? (
                <p className="text-base text-muted-foreground">
                  {process.description}
                </p>
              ) : null}
            </div>
            <ol className="grid gap-6 md:grid-cols-3">
              {process.steps.map((step) => (
                <li key={step.title}>
                  <Card className="h-full">
                    <h3 className="text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </Card>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      ) : null}

      {hasTestimonialsPreviewSection(testimonialsPreview) ? (
        <RecipeTestimonialsPreviewSection
          title={testimonialsPreview.title}
          description={testimonialsPreview.description}
          items={testimonialsPreview.items}
          idPrefix="service-business-preview"
          sectionId="service-business-testimonials-preview"
        />
      ) : null}

      {hasCtaSection(cta) ? (
        <Section spacing="lg" tone="default">
          <Container>
            <MarketingCtaSection
              titleId="service-business-home-cta"
              title={cta.title}
              body={cta.body}
              ctaHref={cta.ctaHref}
              ctaLabel={cta.ctaLabel}
              secondaryCtaHref={cta.secondaryCtaHref}
              secondaryCtaLabel={cta.secondaryCtaLabel}
            />
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
