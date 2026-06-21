import { Container } from "@atlasfront/core/components/layout/container";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import type { Metadata } from "next";
import { templatesPageContent } from "@/content/pages/templates.content";
import {
  buildTemplateFilterGroups,
  buildTemplateGalleryItems,
} from "@/features/templates/template-gallery-utils";
import { TemplateGallery } from "@/features/templates/template-gallery";
import { buildPageMetadata } from "@/lib/metadata";
import { getAllTemplates } from "@/platform/templates/template-registry";

export const metadata: Metadata = buildPageMetadata({
  title: "Templates — Browse starter templates",
  description:
    "Browse Daymark starter templates for portfolios, local businesses, personal brands, and single-offer pages. Preview each direction, then customize and generate your export when ready.",
  pathname: "/templates",
});

export default function TemplatesPage() {
  const { intro, nextSteps } = templatesPageContent;
  const galleryItems = buildTemplateGalleryItems(getAllTemplates());
  const filterGroups = buildTemplateFilterGroups(galleryItems);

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
            className="af-marketing-display-flow max-w-[16ch] text-balance font-semibold text-foreground"
          >
            {intro.title}
          </h1>
          <p className="af-marketing-section-copy max-w-3xl text-muted-foreground">
            {intro.description}
          </p>
        </Container>
      </section>

      <section
        className="py-12 sm:py-16"
        aria-labelledby="template-gallery-title"
      >
        <Container size="marketing" className="space-y-8">
          <div className="space-y-2">
            <p className="af-marketing-kicker">Template gallery</p>
            <h2
              id="template-gallery-title"
              className="text-2xl font-semibold text-foreground sm:text-3xl"
            >
              Preview a direction, then start from the showroom.
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Cards link to template showrooms—no card buttons, no checkout, no
              booking, and no claim that Daymark hosts your final website.
            </p>
          </div>

          <TemplateGallery items={galleryItems} filterGroups={filterGroups} />
        </Container>
      </section>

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
