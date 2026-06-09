import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RecipeTestimonialsPreviewSection } from "@/components/recipes/homepage/recipe-testimonials-preview-section";
import { cn } from "@/lib/cn";
import type {
  StudioPortfolioCtaSection,
  StudioPortfolioFeaturedWorkSection,
  StudioPortfolioHomepageProps,
  StudioPortfolioIntroSection,
  StudioPortfolioProcessSection,
  StudioPortfolioSpecialtiesSection,
  StudioPortfolioTestimonialsPreviewSection,
} from "./studio-portfolio-homepage.types";

function hasFeaturedWorkSection(
  section: StudioPortfolioFeaturedWorkSection | undefined,
): section is StudioPortfolioFeaturedWorkSection {
  return Boolean(section && section.items.length > 0);
}

function hasSpecialtiesSection(
  section: StudioPortfolioSpecialtiesSection | undefined,
): section is StudioPortfolioSpecialtiesSection {
  return Boolean(section && section.items.length > 0);
}

function hasStudioIntroSection(
  section: StudioPortfolioIntroSection | undefined,
): section is StudioPortfolioIntroSection {
  return Boolean(section && section.title && section.body);
}

function hasProcessSection(
  section: StudioPortfolioProcessSection | undefined,
): section is StudioPortfolioProcessSection {
  return Boolean(section && section.steps.length > 0);
}

function hasTestimonialsPreviewSection(
  section: StudioPortfolioTestimonialsPreviewSection | undefined,
): section is StudioPortfolioTestimonialsPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasCtaSection(
  section: StudioPortfolioCtaSection | undefined,
): section is StudioPortfolioCtaSection {
  return Boolean(
    section &&
      section.title &&
      section.body &&
      section.ctaHref &&
      section.ctaLabel,
  );
}

/** Client-facing homepage recipe for visual/portfolio-led studios — not the framework reference homepage. */
export function StudioPortfolioHomepage({
  content,
  className,
}: StudioPortfolioHomepageProps) {
  const {
    hero,
    featuredWork,
    specialties,
    studioIntro,
    process,
    testimonialsPreview,
    cta,
  } = content;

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

      {hasFeaturedWorkSection(featuredWork) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {featuredWork.title}
              </h2>
              {featuredWork.description ? (
                <p className="text-base text-muted-foreground">
                  {featuredWork.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredWork.items.map((item) => (
                <li key={item.title}>
                  <Card className="flex h-full flex-col overflow-hidden p-0">
                    <div className="relative aspect-[4/3] bg-surface-muted">
                      {item.image ? (
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <p className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
                          {item.label ?? "Portfolio slot — add image in client fork"}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      {item.label ? <Badge>{item.label}</Badge> : null}
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="text-foreground underline-offset-4 hover:underline"
                          >
                            {item.title}
                          </Link>
                        ) : (
                          item.title
                        )}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
            {featuredWork.viewAllHref && featuredWork.viewAllLabel ? (
              <div>
                <Button href={featuredWork.viewAllHref} variant="secondary">
                  {featuredWork.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasSpecialtiesSection(specialties) ? (
        <Section spacing="lg" tone="muted">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {specialties.title}
              </h2>
              {specialties.description ? (
                <p className="text-base text-muted-foreground">
                  {specialties.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {specialties.items.map((item) => (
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
            {specialties.viewAllHref && specialties.viewAllLabel ? (
              <div>
                <Button href={specialties.viewAllHref} variant="secondary">
                  {specialties.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasStudioIntroSection(studioIntro) ? (
        <Section spacing="lg" tone="default">
          <Container size="narrow" className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {studioIntro.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {studioIntro.body}
            </p>
            {studioIntro.ctaHref && studioIntro.ctaLabel ? (
              <Button href={studioIntro.ctaHref} variant="outline">
                {studioIntro.ctaLabel}
              </Button>
            ) : null}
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
          idPrefix="studio-portfolio-preview"
          sectionId="studio-portfolio-testimonials-preview"
        />
      ) : null}

      {hasCtaSection(cta) ? (
        <Section spacing="lg" tone="default">
          <Container>
            <MarketingCtaSection
              titleId="studio-portfolio-home-cta"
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
