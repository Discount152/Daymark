import { Container } from "@atlasfront/core/components/layout/container";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import type { Metadata } from "next";
import { templatesPageContent } from "@/content/pages/templates.content";
import {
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
        <Container size="marketing" className="mb-8 space-y-2">
          <p className="af-marketing-kicker">Template gallery</p>
          <h2
            id="template-gallery-title"
            className="text-2xl font-semibold text-foreground sm:text-3xl"
          >
            Image-led cards, honest copy, one click to the showroom.
          </h2>
          <p className="max-w-[70ch] text-[15px] leading-relaxed text-muted-foreground">
            A calm, image-dominant gallery. Try the filters on the left — the
            grid filters live. Cards are full-image with a minimal name and one
            honest line; the whole card links to its showroom. No buttons, no
            heavy footers, no hype.
          </p>
        </Container>

        {/* Full-width band: filter pinned left, card grid fills remaining viewport width */}
        <div className="w-full ps-4 pe-4 sm:pe-6">
          <TemplateGallery items={galleryItems} />
        </div>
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
