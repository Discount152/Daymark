import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RecipeFaqPreviewSection } from "@/components/recipes/homepage/recipe-faq-preview-section";
import { cn } from "@/lib/cn";
import type {
  LandingPageBenefitsSection,
  LandingPageCtaSection,
  LandingPageFaqPreviewSection,
  LandingPageHomepageProps,
  LandingPageProblemSection,
  LandingPageProofPreviewSection,
  LandingPageSolutionSection,
} from "./landing-page-homepage.types";

function hasProblemSection(
  section: LandingPageProblemSection | undefined,
): section is LandingPageProblemSection {
  return Boolean(section && section.title && section.body);
}

function hasSolutionSection(
  section: LandingPageSolutionSection | undefined,
): section is LandingPageSolutionSection {
  return Boolean(section && section.title && section.body);
}

function hasBenefitsSection(
  section: LandingPageBenefitsSection | undefined,
): section is LandingPageBenefitsSection {
  return Boolean(section && section.items.length > 0);
}

function hasProofPreviewSection(
  section: LandingPageProofPreviewSection | undefined,
): section is LandingPageProofPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasFaqPreviewSection(
  section: LandingPageFaqPreviewSection | undefined,
): section is LandingPageFaqPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasCtaSection(
  section: LandingPageCtaSection | undefined,
): section is LandingPageCtaSection {
  return Boolean(
    section &&
      section.title &&
      section.body &&
      section.ctaHref &&
      section.ctaLabel,
  );
}

/** Client-facing homepage recipe for single-offer conversion pages — not marketing automation; not the framework reference homepage. */
export function LandingPageHomepage({
  content,
  className,
}: LandingPageHomepageProps) {
  const { hero, problem, solution, benefits, proofPreview, faqPreview, cta } =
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

      {hasProblemSection(problem) ? (
        <Section spacing="lg" tone="muted">
          <Container size="narrow" className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {problem.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {problem.body}
            </p>
          </Container>
        </Section>
      ) : null}

      {hasSolutionSection(solution) ? (
        <Section spacing="lg" tone="default">
          <Container size="narrow" className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {solution.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {solution.body}
            </p>
            {solution.ctaHref && solution.ctaLabel ? (
              <Button href={solution.ctaHref} variant="outline">
                {solution.ctaLabel}
              </Button>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasBenefitsSection(benefits) ? (
        <PrinciplesSection title={benefits.title} items={benefits.items} />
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

      {hasFaqPreviewSection(faqPreview) ? (
        <RecipeFaqPreviewSection
          title={faqPreview.title}
          description={faqPreview.description}
          items={faqPreview.items}
          viewAllHref={faqPreview.viewAllHref}
          viewAllLabel={faqPreview.viewAllLabel}
          sectionId="landing-page-faq-preview"
        />
      ) : null}

      {hasCtaSection(cta) ? (
        <Section spacing="lg" tone="default">
          <Container>
            <MarketingCtaSection
              titleId="landing-page-home-cta"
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
