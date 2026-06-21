import { AudienceExamplesSection } from "@atlasfront/core/components/sections/product-marketing/audience-examples-section";
import { BuilderHeroShowcaseSection } from "@atlasfront/core/components/sections/product-marketing/builder-hero-showcase-section";
import { GuidedCreationFlowSection } from "@atlasfront/core/components/sections/product-marketing/guided-creation-flow-section";
import { HostingHandoffSection } from "@atlasfront/core/components/sections/product-marketing/hosting-handoff-section";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { Container } from "@atlasfront/core/components/layout/container";
import type { Metadata } from "next";
import { productHomeContent } from "@/content/pages/product-home.content";
import { HomepageTemplateCarousel } from "@/features/templates/homepage-template-carousel";
import { buildHomepageTemplateCarouselItems } from "@/features/templates/template-carousel-utils";
import { buildPageMetadata } from "@/lib/metadata";
import { getAllTemplates } from "@/platform/templates/template-registry";

export const metadata: Metadata = buildPageMetadata({
  title: "Daymark — Build the website you can take with you.",
  description:
    "Daymark guides beginners from a starting point to preview-ready pages, then prepares the final website files for hosting wherever they choose.",
  pathname: "/",
});

export default function ProductHomePage() {
  const {
    hero,
    templates,
    guidedFlow,
    hostingHandoff,
    audienceExamples,
    previewNote,
    finalCta,
  } = productHomeContent;

  const carouselItems = buildHomepageTemplateCarouselItems(getAllTemplates());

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

      <HomepageTemplateCarousel
        id="template-showcase"
        kicker={templates.kicker}
        title={templates.title}
        description={templates.description}
        items={carouselItems}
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
        titleLines={hostingHandoff.titleLines}
        description={hostingHandoff.description}
        packageFiles={[...hostingHandoff.packageFiles]}
      />

      <AudienceExamplesSection
        kicker={audienceExamples.kicker}
        title={audienceExamples.title}
        description={audienceExamples.description}
        items={[...audienceExamples.items]}
      />

      <aside
        id="preview-note"
        className="af-marketing-preview-note"
        aria-labelledby="preview-note-title"
      >
        <Container size="marketing" className="af-marketing-container-centered">
          <p id="preview-note-title">
            <strong>{previewNote.title}:</strong> {previewNote.body}{" "}
            <code>{previewNote.slugPath}</code> {previewNote.bodyAfterSlug}
          </p>
        </Container>
      </aside>

      <MarketingCtaSection
        variant="product-marketing"
        title={finalCta.title}
        body={finalCta.body}
        ctaHref={finalCta.primaryCta.href}
        ctaLabel={finalCta.primaryCta.label}
        secondaryCtaHref={finalCta.secondaryCta.href}
        secondaryCtaLabel={finalCta.secondaryCta.label}
        primaryCta={finalCta.primaryCta}
        secondaryCta={finalCta.secondaryCta}
        titleId="product-home-final-cta"
      />
    </div>
  );
}
