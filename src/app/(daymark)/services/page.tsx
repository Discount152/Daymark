import { servicesPageContent } from "@/content/pages/services.content";
import { Container } from "@atlasfront/core/components/layout/container";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { ServicesList } from "@atlasfront/core/features/services/components/services-list";
import { getServices } from "@/features/services/data/get-services";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: servicesPageContent.title,
  description: servicesPageContent.intro,
  pathname: "/services",
});

export default function ServicesPage() {
  const services = getServices();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={servicesPageContent.eyebrow}
        title={servicesPageContent.title}
        description={servicesPageContent.intro}
      />

      <p className="max-w-2xl text-sm text-muted-foreground">
        {servicesPageContent.listIntro}
      </p>

      <section aria-labelledby="services-list-heading">
        <h2 id="services-list-heading" className="sr-only">
          Service offerings
        </h2>
        <ServicesList
          services={services}
          detailLabel={servicesPageContent.listDetailLabel}
        />
      </section>

      <MarketingCtaSection
        titleId="services-cta-heading"
        title={servicesPageContent.ctaTitle}
        body={servicesPageContent.ctaBody}
        ctaHref="/contact"
        ctaLabel="Contact"
      />
    </Container>
  );
}
