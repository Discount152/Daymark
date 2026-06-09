import { ContactDeliveryNotice } from "@atlasfront/core/features/contact/components/contact-delivery-notice";
import { ContactForm } from "@atlasfront/core/features/contact/components/contact-form";
import { ContactStudioPanel } from "@atlasfront/core/features/contact/components/contact-studio-panel";
import { getContactPageContent } from "@/features/contact/data/get-contact-page-content";
import { Container } from "@atlasfront/core/components/layout/container";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Card } from "@atlasfront/core/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: getContactPageContent().title,
  description: getContactPageContent().intro,
  pathname: "/contact",
});

export default function ContactPage() {
  const content = getContactPageContent();
  const { business } = siteConfig;

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.intro}
      />

      <ContactDeliveryNotice message={content.deliveryBoundaryIntro} />

      <p className="max-w-2xl text-sm text-muted-foreground">
        {content.alternatePathNote}
      </p>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <ContactStudioPanel
          title={content.studioTitle}
          studio={{
            legalName: business.legalName,
            email: business.email,
            phone: business.phone,
            addressLine: business.addressLine,
            city: business.city,
            region: business.region,
            postalCode: business.postalCode,
            country: business.country,
          }}
          officeNote={content.officeNote}
        />

        <Card>
          <h2 className="text-lg font-semibold text-foreground">
            {content.formTitle}
          </h2>
          <div className="mt-4">
            <ContactForm
              labels={content.formLabels}
              formNote={content.formNote}
              notConfiguredMessage={content.notConfiguredMessage}
            />
          </div>
        </Card>
      </div>
    </Container>
  );
}
