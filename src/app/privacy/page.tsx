import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Container } from "@atlasfront/core/components/layout/container";
import { Badge } from "@atlasfront/core/components/ui/badge";
import { Card } from "@atlasfront/core/components/ui/card";
import { privacyContent } from "@/content/legal/privacy.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: privacyContent.title,
  description: privacyContent.summary,
  pathname: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container size="narrow" className="space-y-10 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={privacyContent.eyebrow}
        title={privacyContent.title}
        description={privacyContent.summary}
      />

      <Card className="space-y-3 border-dashed bg-surface-muted/30">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Last updated {privacyContent.lastUpdated}
        </p>
        <p className="text-sm text-foreground">{privacyContent.disclaimer}</p>
        <Badge variant="dashed">Placeholder policy</Badge>
      </Card>

      <div className="space-y-8">
        {privacyContent.sections.map((section) => (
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

      <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {privacyContent.bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <p className="text-sm text-muted-foreground">{privacyContent.closing}</p>
    </Container>
  );
}
