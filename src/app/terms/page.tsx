import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Container } from "@atlasfront/core/components/layout/container";
import { Badge } from "@atlasfront/core/components/ui/badge";
import { Card } from "@atlasfront/core/components/ui/card";
import { termsContent } from "@/content/legal/terms.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: termsContent.title,
  description: termsContent.summary,
  pathname: "/terms",
});

export default function TermsPage() {
  return (
    <Container size="narrow" className="space-y-10 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={termsContent.eyebrow}
        title={termsContent.title}
        description={termsContent.summary}
      />

      <Card className="space-y-3 border-dashed bg-surface-muted/30">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Last updated {termsContent.lastUpdated}
        </p>
        <p className="text-sm text-foreground">{termsContent.disclaimer}</p>
        <Badge variant="dashed">Placeholder terms</Badge>
      </Card>

      <div className="space-y-8">
        {termsContent.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              {section.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">{termsContent.closing}</p>
    </Container>
  );
}
