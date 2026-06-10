import { Container } from "@atlasfront/core/components/layout/container";
import { Section } from "@atlasfront/core/components/layout/section";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PrinciplesSection } from "@atlasfront/core/components/sections/principles-section";
import { Button } from "@atlasfront/core/components/ui/button";
import { Card } from "@atlasfront/core/components/ui/card";
import type { Metadata } from "next";
import { productHomeContent } from "@/content/pages/product-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Daymark — Build and publish your website",
  description:
    "Sign in, walk through the get-started wizard, edit your site, save drafts, publish a snapshot, and preview it inside Daymark. Honest self-service website building.",
  pathname: "/",
});

export default function ProductHomePage() {
  const { hero, value, howItWorks, capabilities, publishNote, templatesTeaser, publicRoutesNote, finalCta } =
    productHomeContent;

  return (
    <div className="flex flex-col">
      <Section spacing="lg" tone="elevated">
        <Container size="narrow" className="space-y-8 text-center sm:text-left">
          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-wide text-primary">
              {hero.eyebrow}
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {hero.title}
            </h1>
            <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
              {hero.description}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
            <Button href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Container>
      </Section>

      <PrinciplesSection title={value.title} items={value.items} />

      <Section
        id="how-it-works"
        spacing="lg"
        tone="muted"
        aria-labelledby="how-it-works-title"
      >
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2
              id="how-it-works-title"
              className="text-3xl font-semibold tracking-tight text-foreground"
            >
              {howItWorks.title}
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              {howItWorks.description}
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorks.steps.map((step, index) => (
              <li key={step.title}>
                <Card className="h-full">
                  <p className="text-xs font-medium uppercase tracking-wide text-primary">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section spacing="lg" tone="default" aria-labelledby="capabilities-title">
        <Container className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2
              id="capabilities-title"
              className="text-3xl font-semibold tracking-tight text-foreground"
            >
              {capabilities.title}
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              {capabilities.description}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {capabilities.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground"
              >
                <span aria-hidden className="text-primary">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="md" tone="muted" aria-labelledby="publish-note-title">
        <Container size="narrow">
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2
              id="publish-note-title"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              {publishNote.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              {publishNote.body}
            </p>
          </div>
        </Container>
      </Section>

      <Section spacing="lg" tone="default" aria-labelledby="templates-title">
        <Container className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2
              id="templates-title"
              className="text-3xl font-semibold tracking-tight text-foreground"
            >
              {templatesTeaser.title}
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              {templatesTeaser.description}
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {templatesTeaser.cards.map((card) => (
              <li key={card.title}>
                <Card className="h-full opacity-90">
                  <h3 className="text-lg font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {card.status}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="md" tone="default" aria-labelledby="public-routes-title">
        <Container size="narrow">
          <p
            id="public-routes-title"
            className="text-center text-sm leading-relaxed text-muted-foreground sm:text-left"
          >
            <span className="font-medium text-foreground">
              {publicRoutesNote.title}.{" "}
            </span>
            {publicRoutesNote.body}
          </p>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container>
          <MarketingCtaSection
            title={finalCta.title}
            body={finalCta.body}
            ctaHref={finalCta.primaryCta.href}
            ctaLabel={finalCta.primaryCta.label}
            secondaryCtaHref={finalCta.secondaryCta.href}
            secondaryCtaLabel={finalCta.secondaryCta.label}
            titleId="product-home-final-cta"
          />
        </Container>
      </Section>
    </div>
  );
}
