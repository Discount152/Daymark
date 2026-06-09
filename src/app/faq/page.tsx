import { faqPageContent } from "@/content/faqs/faqs.content";
import { Container } from "@atlasfront/core/components/layout/container";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { FaqList } from "@atlasfront/core/features/faq/components/faq-list";
import { getFaqs } from "@/features/faq/data/get-faqs";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: faqPageContent.title,
  description: faqPageContent.intro,
  pathname: "/faq",
});

export default function FaqPage() {
  const items = getFaqs();

  return (
    <Container size="narrow" className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={faqPageContent.eyebrow}
        title={faqPageContent.title}
        description={faqPageContent.intro}
      />

      <p className="text-sm text-muted-foreground">
        {faqPageContent.readinessIntro}
      </p>

      <section aria-labelledby="faq-list-heading">
        <h2 id="faq-list-heading" className="sr-only">
          Frequently asked questions
        </h2>
        <FaqList faqs={items} />
      </section>

      <MarketingCtaSection
        layout="stack"
        titleId="faq-cta-heading"
        title={faqPageContent.ctaTitle}
        body={faqPageContent.ctaBody}
        ctaHref="/contact"
        ctaLabel="Contact"
      />
    </Container>
  );
}
