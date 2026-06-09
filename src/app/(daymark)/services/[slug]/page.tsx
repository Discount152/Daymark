import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@atlasfront/core/components/ui/button";
import { Card } from "@atlasfront/core/components/ui/card";
import { Container } from "@atlasfront/core/components/layout/container";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { servicesPageContent } from "@/content/pages/services.content";
import { defaultSeoConfig } from "@/config/seo.config";
import { getServiceBySlug } from "@/features/services/data/get-service-by-slug";
import { getServices } from "@/features/services/data/get-services";
import { buildPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service",
      description: defaultSeoConfig.defaultDescription,
      pathname: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.title,
    description: service.description,
    pathname: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <Container size="narrow" className="space-y-10 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/services" className="hover:text-foreground">
              Services
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{service.title}</li>
        </ol>
      </nav>

      <PageHeroSection title={service.title} description={service.description} />

      <Card>
        <h2 className="text-lg font-semibold text-foreground">
          {servicesPageContent.detailSectionTitle}
        </h2>
        {service.detailBody ? (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {service.detailBody}
          </p>
        ) : null}
      </Card>

      <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
        <Button href="/contact" variant="primary" className="w-full sm:w-auto">
          {servicesPageContent.detailPrimaryCtaLabel}
        </Button>
        <Button href="/services" variant="outline" className="w-full sm:w-auto">
          {servicesPageContent.detailSecondaryCtaLabel}
        </Button>
      </div>
    </Container>
  );
}
