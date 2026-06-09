import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type {
  LocalBusinessHomepageProps,
  LocalBusinessLocationCtaSection,
  LocalBusinessOfferingsSection,
  LocalBusinessQuickInfoSection,
  LocalBusinessReviewsPreviewSection,
  LocalBusinessTrustPointsSection,
  LocalBusinessVisitProcessSection,
} from "./local-business-homepage.types";

function hasQuickInfoSection(
  section: LocalBusinessQuickInfoSection | undefined,
): section is LocalBusinessQuickInfoSection {
  return Boolean(section && section.items.length > 0);
}

function hasOfferingsSection(
  section: LocalBusinessOfferingsSection | undefined,
): section is LocalBusinessOfferingsSection {
  return Boolean(section && section.items.length > 0);
}

function hasTrustPointsSection(
  section: LocalBusinessTrustPointsSection | undefined,
): section is LocalBusinessTrustPointsSection {
  return Boolean(section && section.items.length > 0);
}

function hasVisitProcessSection(
  section: LocalBusinessVisitProcessSection | undefined,
): section is LocalBusinessVisitProcessSection {
  return Boolean(section && section.steps.length > 0);
}

function hasReviewsPreviewSection(
  section: LocalBusinessReviewsPreviewSection | undefined,
): section is LocalBusinessReviewsPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasLocationCtaSection(
  section: LocalBusinessLocationCtaSection | undefined,
): section is LocalBusinessLocationCtaSection {
  return Boolean(
    section &&
      section.title &&
      section.body &&
      section.ctaHref &&
      section.ctaLabel,
  );
}

/** Client-facing homepage recipe for location/contact-forward local businesses — not the framework reference homepage. */
export function LocalBusinessHomepage({
  content,
  className,
}: LocalBusinessHomepageProps) {
  const {
    hero,
    quickInfo,
    offerings,
    trustPoints,
    visitProcess,
    reviewsPreview,
    locationCta,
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

      {hasQuickInfoSection(quickInfo) ? (
        <Section spacing="lg" tone="muted">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {quickInfo.title}
              </h2>
              {quickInfo.description ? (
                <p className="text-base text-muted-foreground">
                  {quickInfo.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {quickInfo.items.map((item) => (
                <li key={item.label}>
                  <Card className="h-full">
                    <p className="text-sm font-medium uppercase tracking-wide text-primary">
                      {item.label}
                    </p>
                    <p className="mt-2 text-base font-semibold text-foreground">
                      {item.value}
                    </p>
                    {item.note ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.note}
                      </p>
                    ) : null}
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {hasOfferingsSection(offerings) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {offerings.title}
              </h2>
              {offerings.description ? (
                <p className="text-base text-muted-foreground">
                  {offerings.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {offerings.items.map((item) => (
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
            {offerings.viewAllHref && offerings.viewAllLabel ? (
              <div>
                <Button href={offerings.viewAllHref} variant="secondary">
                  {offerings.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasTrustPointsSection(trustPoints) ? (
        <PrinciplesSection title={trustPoints.title} items={trustPoints.items} />
      ) : null}

      {hasVisitProcessSection(visitProcess) ? (
        <Section spacing="lg" tone="muted">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {visitProcess.title}
              </h2>
              {visitProcess.description ? (
                <p className="text-base text-muted-foreground">
                  {visitProcess.description}
                </p>
              ) : null}
            </div>
            <ol className="grid gap-6 md:grid-cols-3">
              {visitProcess.steps.map((step) => (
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

      {hasReviewsPreviewSection(reviewsPreview) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {reviewsPreview.title}
              </h2>
              {reviewsPreview.description ? (
                <p className="text-base text-muted-foreground">
                  {reviewsPreview.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 md:grid-cols-2">
              {reviewsPreview.items.map((item, index) => (
                <li key={`${item.attribution}-${index}`}>
                  <Card className="h-full">
                    <blockquote className="text-sm leading-relaxed text-muted-foreground">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <p className="mt-4 text-sm font-medium text-foreground">
                      {item.attribution}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {hasLocationCtaSection(locationCta) ? (
        <Section spacing="lg" tone="default">
          <Container>
            <MarketingCtaSection
              titleId="local-business-home-cta"
              title={locationCta.title}
              body={locationCta.body}
              ctaHref={locationCta.ctaHref}
              ctaLabel={locationCta.ctaLabel}
              secondaryCtaHref={locationCta.secondaryCtaHref}
              secondaryCtaLabel={locationCta.secondaryCtaLabel}
            />
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
