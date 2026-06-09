import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type {
  PersonalBrandCredibilitySection,
  PersonalBrandCtaSection,
  PersonalBrandFeaturedSection,
  PersonalBrandHomepageProps,
  PersonalBrandOffersSection,
  PersonalBrandProofPreviewSection,
  PersonalBrandStorySection,
} from "./personal-brand-homepage.types";

function hasCredibilitySection(
  section: PersonalBrandCredibilitySection | undefined,
): section is PersonalBrandCredibilitySection {
  return Boolean(section && section.items.length > 0);
}

function hasOffersSection(
  section: PersonalBrandOffersSection | undefined,
): section is PersonalBrandOffersSection {
  return Boolean(section && section.items.length > 0);
}

function hasStorySection(
  section: PersonalBrandStorySection | undefined,
): section is PersonalBrandStorySection {
  return Boolean(section && section.title && section.body);
}

function hasFeaturedSection(
  section: PersonalBrandFeaturedSection | undefined,
): section is PersonalBrandFeaturedSection {
  return Boolean(section && section.items.length > 0);
}

function hasProofPreviewSection(
  section: PersonalBrandProofPreviewSection | undefined,
): section is PersonalBrandProofPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasCtaSection(
  section: PersonalBrandCtaSection | undefined,
): section is PersonalBrandCtaSection {
  return Boolean(
    section &&
      section.title &&
      section.body &&
      section.ctaHref &&
      section.ctaLabel,
  );
}

/** Client-facing homepage recipe for individual/personality-led professionals — not blog/newsletter/booking; not the framework reference homepage. */
export function PersonalBrandHomepage({
  content,
  className,
}: PersonalBrandHomepageProps) {
  const { hero, credibility, offers, story, featured, proofPreview, cta } =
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

      {hasCredibilitySection(credibility) ? (
        <Section spacing="lg" tone="muted">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {credibility.title}
              </h2>
              {credibility.description ? (
                <p className="text-base text-muted-foreground">
                  {credibility.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {credibility.items.map((item) => (
                <li key={item.title}>
                  <Card className="flex h-full flex-col gap-3">
                    {item.label ? <Badge>{item.label}</Badge> : null}
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {hasOffersSection(offers) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {offers.title}
              </h2>
              {offers.description ? (
                <p className="text-base text-muted-foreground">
                  {offers.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {offers.items.map((item) => (
                <li key={item.title}>
                  <Card className="flex h-full flex-col justify-between gap-4">
                    <div className="space-y-2">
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
                    {item.href ? (
                      <Button href={item.href} variant="outline">
                        Request details
                      </Button>
                    ) : null}
                  </Card>
                </li>
              ))}
            </ul>
            {offers.viewAllHref && offers.viewAllLabel ? (
              <div>
                <Button href={offers.viewAllHref} variant="secondary">
                  {offers.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasStorySection(story) ? (
        <Section spacing="lg" tone="muted">
          <Container size="narrow" className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {story.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {story.body}
            </p>
            {story.ctaHref && story.ctaLabel ? (
              <Button href={story.ctaHref} variant="outline">
                {story.ctaLabel}
              </Button>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasFeaturedSection(featured) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {featured.title}
              </h2>
              {featured.description ? (
                <p className="text-base text-muted-foreground">
                  {featured.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.items.map((item) => (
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
                          {item.label ??
                            "Featured work slot — add image in client fork"}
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
            {featured.viewAllHref && featured.viewAllLabel ? (
              <div>
                <Button href={featured.viewAllHref} variant="secondary">
                  {featured.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasProofPreviewSection(proofPreview) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {proofPreview.title}
              </h2>
              {proofPreview.description ? (
                <p className="text-base text-muted-foreground">
                  {proofPreview.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 md:grid-cols-2">
              {proofPreview.items.map((item, index) => (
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

      {hasCtaSection(cta) ? (
        <Section spacing="lg" tone="default">
          <Container>
            <MarketingCtaSection
              titleId="personal-brand-home-cta"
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
