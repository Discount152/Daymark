import { Container } from "@atlasfront/core/components/layout/container";
import { Section } from "@atlasfront/core/components/layout/section";
import { BuilderHeroShowcaseSection } from "@atlasfront/core/components/sections/product-marketing/builder-hero-showcase-section";
import { GuidedCreationFlowSection } from "@atlasfront/core/components/sections/product-marketing/guided-creation-flow-section";
import { HostingHandoffSection } from "@atlasfront/core/components/sections/product-marketing/hosting-handoff-section";
import { TemplateShowcaseSection } from "@atlasfront/core/components/sections/product-marketing/template-showcase-section";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import type { Metadata } from "next";
import { productHomeContent } from "@/content/pages/product-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Daymark — Build your website. Keep the code.",
  description:
    "Create a polished site with guided setup, preview it inside Daymark, and prepare an export-ready handoff for the host you choose. Honest self-service website building.",
  pathname: "/",
});

export default function ProductHomePage() {
  const {
    hero,
    templates,
    guidedFlow,
    hostingHandoff,
    previewNote,
    finalCta,
  } = productHomeContent;

  return (
    <div className="flex flex-col">
      <BuilderHeroShowcaseSection
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        proofPills={[...hero.proofPills]}
      />

      <TemplateShowcaseSection
        id="template-showcase"
        kicker={templates.kicker}
        title={templates.title}
        description={templates.description}
        templates={[...templates.items]}
      />

      <GuidedCreationFlowSection
        id="guided-creation-flow"
        kicker={guidedFlow.kicker}
        title={guidedFlow.title}
        description={guidedFlow.description}
        steps={[...guidedFlow.steps]}
      />

      <HostingHandoffSection
        id="hosting-handoff"
        kicker={hostingHandoff.kicker}
        title={hostingHandoff.title}
        description={hostingHandoff.description}
        packageFiles={[...hostingHandoff.packageFiles]}
      />

      <Section spacing="md" tone="muted" aria-labelledby="preview-note-title">
        <Container size="narrow">
          <p
            id="preview-note-title"
            className="text-center text-sm leading-relaxed text-muted-foreground sm:text-left"
          >
            <span className="font-medium text-foreground">
              {previewNote.title}.{" "}
            </span>
            {previewNote.body}
          </p>
        </Container>
      </Section>

      <Section spacing="lg" tone="default">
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
