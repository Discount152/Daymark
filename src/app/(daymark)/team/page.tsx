import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Container } from "@atlasfront/core/components/layout/container";
import { TeamGrid } from "@atlasfront/core/features/team/components/team-grid";
import { teamPageContent } from "@/content/pages/team.content";
import { getTeamMembers } from "@/features/team/data/get-team-members";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: teamPageContent.title,
  description: teamPageContent.description,
  pathname: "/team",
});

export default function TeamPage() {
  const members = getTeamMembers();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={teamPageContent.eyebrow}
        title={teamPageContent.title}
        description={teamPageContent.intro}
      />

      <p className="max-w-2xl text-sm text-muted-foreground">
        {teamPageContent.readinessIntro}
      </p>

      <section aria-labelledby="team-grid-heading">
        <h2 id="team-grid-heading" className="sr-only">
          Team members
        </h2>
        <TeamGrid members={members} showReadinessNote />
      </section>

      <MarketingCtaSection
        titleId="team-page-cta"
        title={teamPageContent.ctaTitle}
        body={teamPageContent.ctaBody}
        ctaHref={teamPageContent.ctaHref}
        ctaLabel={teamPageContent.ctaLabel}
      />
    </Container>
  );
}
