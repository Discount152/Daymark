import Link from "next/link";
import { Button } from "@atlasfront/core/components/ui/button";
import { Card } from "@atlasfront/core/components/ui/card";
import { Container } from "@atlasfront/core/components/layout/container";
import type { TemplateRegistryEntry } from "@/platform/templates/template-registry.types";
import { TemplateShowroomPreviewStage } from "./template-showroom-preview-stage";
import { formatTemplateTag } from "./template-showroom-utils";

type TemplateShowroomPageProps = {
  entry: TemplateRegistryEntry;
};

function TagList({ tags }: { tags: readonly string[] }) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border bg-muted/30 px-3 py-1 text-xs text-foreground"
        >
          {formatTemplateTag(tag)}
        </li>
      ))}
    </ul>
  );
}

export function TemplateShowroomPage({ entry }: TemplateShowroomPageProps) {
  const goalTags = [...entry.goals, ...entry.useCaseTags];

  return (
    <div className="flex flex-col">
      <section
        className="af-marketing-section-tight border-b border-border bg-background"
        aria-labelledby="template-showroom-title"
      >
        <Container size="marketing" className="space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/templates" className="hover:text-foreground">
                  Templates
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-foreground">{entry.shortName}</li>
            </ol>
          </nav>

          <div className="space-y-4">
            <p className="af-marketing-kicker">Template showroom</p>
            <h1
              id="template-showroom-title"
              className="af-marketing-display-flow max-w-[16ch] text-balance font-semibold text-foreground"
            >
              {entry.name}
            </h1>
            <p className="af-marketing-section-copy max-w-3xl text-muted-foreground">
              {entry.summary}
            </p>
            <p className="max-w-3xl text-sm text-muted-foreground">
              This is a starter direction—not a finished site, hosted website,
              or live business tool. Customize the structure in Daymark, then
              generate and export when you are ready.
            </p>
          </div>

          <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
            <Button
              href={entry.useTemplatePath}
              variant="primary"
              className="w-full sm:w-auto"
            >
              Use this template
            </Button>
            <Button
              href="/templates"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Browse all templates
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-muted/10 py-12 sm:py-16">
        <Container size="marketing">
          <TemplateShowroomPreviewStage entry={entry} />
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container size="marketing" className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="space-y-4 p-6">
              <h2 className="text-lg font-semibold text-foreground">Best for</h2>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                {entry.bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>

            <Card className="space-y-4 p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Visitor goals
              </h2>
              <TagList tags={goalTags} />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Designed to support honest next steps such as learning more,
                getting in touch, or reviewing work—without implying checkout,
                booking, maps, or automated lead capture.
              </p>
            </Card>
          </div>

          <Card className="space-y-4 p-6">
            <h2 className="text-lg font-semibold text-foreground">
              What this starter helps with
            </h2>
            <p className="text-sm text-muted-foreground">
              Section rhythm and copy starting points based on the template
              registry—not proof, reviews, or live integrations.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {entry.sectionNeeds.map((section) => (
                <li
                  key={section}
                  className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground"
                >
                  {section}
                </li>
              ))}
            </ul>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">
                Style and use-case tags
              </h3>
              <TagList tags={[...entry.styleTags, ...entry.useCaseTags]} />
            </div>
          </Card>

          <Card className="space-y-4 p-6">
            <h2 className="text-lg font-semibold text-foreground">
              Honest next step
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Start with this template, answer a few setup questions in
              Daymark, customize sections in the editor, then generate and export
              your site when you are ready. Daymark does not publish or host
              your final website for visitors.
            </p>
            <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
              <Button
                href={entry.useTemplatePath}
                variant="primary"
                className="w-full sm:w-auto"
              >
                Use this template
              </Button>
              <Button
                href="/templates"
                variant="outline"
                className="w-full sm:w-auto"
              >
                Browse all templates
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
