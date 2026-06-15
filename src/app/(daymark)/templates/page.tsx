import { Container } from "@atlasfront/core/components/layout/container";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { TemplateGallerySection } from "@atlasfront/core/components/sections/product-marketing/template-gallery-section";
import type { Metadata } from "next";
import { templatesPageContent } from "@/content/pages/templates.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Templates — Choose a starting point",
  description:
    "Browse refined Daymark starting points for portfolios, local businesses, personal brands, and single-offer pages. Pick a direction, then customize after setup.",
  pathname: "/templates",
});

export default function TemplatesPage() {
  const { intro, gallery, nextSteps } = templatesPageContent;

  return (
    <div className="flex flex-col">
      <section
        className="af-marketing-section-tight border-b border-border bg-background"
        aria-labelledby="templates-intro-title"
      >
        <Container size="marketing" className="space-y-4">
          <p className="af-marketing-kicker">{intro.kicker}</p>
          <h1
            id="templates-intro-title"
            className="af-marketing-display-flow max-w-[14ch] text-balance font-semibold text-foreground"
          >
            {intro.title}
          </h1>
          <p className="af-marketing-section-copy max-w-3xl text-muted-foreground">
            {intro.description}
          </p>
        </Container>
      </section>

      <TemplateGallerySection
        id="template-gallery"
        kicker={gallery.kicker}
        title={gallery.title}
        description={gallery.description}
        items={[...gallery.items]}
      />

      <MarketingCtaSection
        variant="product-marketing"
        kicker={nextSteps.kicker}
        title={nextSteps.title}
        body={nextSteps.body}
        ctaHref={nextSteps.primaryCta.href}
        ctaLabel={nextSteps.primaryCta.label}
        primaryCta={nextSteps.primaryCta}
        secondaryCta={nextSteps.secondaryCta}
        titleId="templates-next-steps"
      />
    </div>
  );
}
