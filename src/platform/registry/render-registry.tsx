import type { ReactNode } from "react";
import { Container } from "@atlasfront/core/components/layout/container";
import { Section } from "@atlasfront/core/components/layout/section";
import { HeroSection } from "@atlasfront/core/components/sections/hero-section";
import { EditorialMediaMosaic } from "@atlasfront/core/components/sections/editorial-media-mosaic";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { MediaHeroSection } from "@atlasfront/core/components/sections/media-hero-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Card } from "@atlasfront/core/components/ui/card";
import { Button } from "@atlasfront/core/components/ui/button";
import Link from "next/link";
import { RecipeFaqPreviewSection } from "@atlasfront/core/components/recipes/homepage/recipe-faq-preview-section";
import { RecipeTestimonialsPreviewSection } from "@atlasfront/core/components/recipes/homepage/recipe-testimonials-preview-section";
import type { PageSectionSchema } from "@/platform/schema/page-schema";
import {
  parseActionInfoBandSectionProps,
  parseCardGridSectionProps,
  parseEditorialWorkSectionProps,
  parseFaqPreviewSectionProps,
  parseHeroSectionProps,
  parseMarketingCtaSectionProps,
  parseMediaHeroSectionProps,
  parsePageHeroSectionProps,
  parseSpecialtiesPreviewSectionProps,
  parseStepsSectionProps,
  parseStudioIntroSectionProps,
  parseTestimonialsPreviewSectionProps,
  parseVisitGuidanceSectionProps,
} from "@/platform/registry/parse-section-props";

export type RenderModuleDefinition = {
  type: string;
  displayName: string;
  category: string;
  description: string;
  render: (section: PageSectionSchema) => ReactNode;
};

function invalidPropsMessage(type: string, sectionId: string): ReactNode {
  return (
    <p
      className="rounded-lg border border-dashed border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground"
      role="status"
    >
      Invalid props for section type &quot;{type}&quot; (id: {sectionId}). Check
      schema props against the registry contract.
    </p>
  );
}

const heroModule: RenderModuleDefinition = {
  type: "hero",
  displayName: "Hero band",
  category: "Sections",
  description:
    "Full-width homepage-style hero using Core HeroSection. Variant on hero is stored-only (Core band tone is fixed).",
  render(section) {
    const props = parseHeroSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return <HeroSection {...props} />;
  },
};

const pageHeroModule: RenderModuleDefinition = {
  type: "page-hero",
  displayName: "Page hero",
  category: "Sections",
  description: "Inner-page header using Core PageHeroSection inside Container.",
  render(section) {
    const props = parsePageHeroSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Container className="py-8 sm:py-10">
        <PageHeroSection {...props} />
      </Container>
    );
  },
};

const marketingCtaModule: RenderModuleDefinition = {
  type: "marketing-cta",
  displayName: "Marketing CTA",
  category: "Sections",
  description:
    "CTA band using Core MarketingCtaSection. Variant `stack` or `row` maps to layout.",
  render(section) {
    const props = parseMarketingCtaSectionProps(section.props, section.variant);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Container>
        <MarketingCtaSection {...props} />
      </Container>
    );
  },
};

const faqPreviewModule: RenderModuleDefinition = {
  type: "faq-preview",
  displayName: "FAQ preview",
  category: "Features",
  description: "FAQ preview band using recipe FaqList wrapper.",
  render(section) {
    const props = parseFaqPreviewSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <RecipeFaqPreviewSection
        {...props}
        sectionId={`schema-${section.id}`}
      />
    );
  },
};

const testimonialsPreviewModule: RenderModuleDefinition = {
  type: "testimonials-preview",
  displayName: "Testimonials preview",
  category: "Features",
  description: "Testimonials preview using recipe TestimonialsGrid wrapper.",
  render(section) {
    const props = parseTestimonialsPreviewSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <RecipeTestimonialsPreviewSection
        {...props}
        sectionId={`schema-${section.id}`}
      />
    );
  },
};

const mediaHeroModule: RenderModuleDefinition = {
  type: "media-hero",
  displayName: "Media hero",
  category: "Sections",
  description:
    "Work-first hero with media slot using AtlasFront MediaHeroSection.",
  render(section) {
    const props = parseMediaHeroSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return <MediaHeroSection {...props} />;
  },
};

const editorialWorkModule: RenderModuleDefinition = {
  type: "editorial-work",
  displayName: "Editorial work mosaic",
  category: "Features",
  description:
    "Featured work mosaic using AtlasFront EditorialMediaMosaic.",
  render(section) {
    const props = parseEditorialWorkSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="default">
        <Container>
          <EditorialMediaMosaic {...props} />
        </Container>
      </Section>
    );
  },
};

const specialtiesPreviewModule: RenderModuleDefinition = {
  type: "specialties-preview",
  displayName: "Specialties preview",
  category: "Features",
  description: "Creative services / specialties card grid for portfolio starters.",
  render(section) {
    const props = parseSpecialtiesPreviewSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="muted">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {props.title}
            </h2>
            {props.description ? (
              <p className="text-base text-muted-foreground">
                {props.description}
              </p>
            ) : null}
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {props.items.map((item) => (
              <li key={item.title}>
                <Card className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      <Link
                        href={item.href}
                        className="text-foreground underline-offset-4 hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Button href={item.href} variant="outline">
                    Learn more
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    );
  },
};

const studioIntroModule: RenderModuleDefinition = {
  type: "studio-intro",
  displayName: "Studio intro",
  category: "Sections",
  description: "Studio context and working-style intro band.",
  render(section) {
    const props = parseStudioIntroSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="default">
        <Container size="narrow" className="space-y-6">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {props.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {props.body}
          </p>
          {props.ctaHref && props.ctaLabel ? (
            <Button href={props.ctaHref} variant="outline">
              {props.ctaLabel}
            </Button>
          ) : null}
        </Container>
      </Section>
    );
  },
};

const actionInfoBandModule: RenderModuleDefinition = {
  type: "action-info-band",
  displayName: "Action info band",
  category: "Sections",
  description:
    "Trust/service promise (local-service) or visit/directions info (local-storefront) band with optional CTA.",
  render(section) {
    const props = parseActionInfoBandSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="muted">
        <Container className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {props.title}
            </h2>
            {props.description ? (
              <p className="text-base text-muted-foreground">
                {props.description}
              </p>
            ) : null}
          </div>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {props.items.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="text-base text-foreground">{item.value}</dd>
                {item.note ? (
                  <p className="text-sm text-muted-foreground">{item.note}</p>
                ) : null}
              </div>
            ))}
          </dl>
          {props.primaryCta ? (
            <Button href={props.primaryCta.href}>
              {props.primaryCta.label}
            </Button>
          ) : null}
        </Container>
      </Section>
    );
  },
};

const servicesPreviewModule: RenderModuleDefinition = {
  type: "services-preview",
  displayName: "Services preview",
  category: "Features",
  description: "Service offerings card grid for local-service starters.",
  render(section) {
    const props = parseCardGridSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="default">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {props.title}
            </h2>
            {props.description ? (
              <p className="text-base text-muted-foreground">
                {props.description}
              </p>
            ) : null}
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {props.items.map((item) => (
              <li key={item.title}>
                <Card className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Button href={item.href} variant="outline">
                    Learn more
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    );
  },
};

const processPreviewModule: RenderModuleDefinition = {
  type: "process-preview",
  displayName: "Process preview",
  category: "Features",
  description: "How-it-works ordered steps for local-service starters.",
  render(section) {
    const props = parseStepsSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="muted">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {props.title}
            </h2>
            {props.description ? (
              <p className="text-base text-muted-foreground">
                {props.description}
              </p>
            ) : null}
          </div>
          <ol className="grid gap-6 sm:grid-cols-3">
            {props.steps.map((step, index) => (
              <li key={step.title} className="space-y-2">
                <span className="text-sm font-semibold text-muted-foreground">
                  Step {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    );
  },
};

const offeringsPreviewModule: RenderModuleDefinition = {
  type: "offerings-preview",
  displayName: "Offerings preview",
  category: "Features",
  description: "Storefront offerings/categories card grid for local-storefront starters.",
  render(section) {
    const props = parseCardGridSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="default">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {props.title}
            </h2>
            {props.description ? (
              <p className="text-base text-muted-foreground">
                {props.description}
              </p>
            ) : null}
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {props.items.map((item) => (
              <li key={item.title}>
                <Card className="flex h-full flex-col gap-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    <Link
                      href={item.href}
                      className="text-foreground underline-offset-4 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    );
  },
};

const visitGuidanceModule: RenderModuleDefinition = {
  type: "visit-guidance",
  displayName: "Visit guidance",
  category: "Sections",
  description: "Store context / plan-your-visit band for local-storefront starters.",
  render(section) {
    const props = parseVisitGuidanceSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return (
      <Section spacing="lg" tone="muted">
        <Container size="narrow" className="space-y-6">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            {props.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {props.body}
          </p>
          {props.ctaHref && props.ctaLabel ? (
            <Button href={props.ctaHref} variant="outline">
              {props.ctaLabel}
            </Button>
          ) : null}
        </Container>
      </Section>
    );
  },
};

const RENDER_MODULES: readonly RenderModuleDefinition[] = [
  heroModule,
  pageHeroModule,
  marketingCtaModule,
  faqPreviewModule,
  testimonialsPreviewModule,
  mediaHeroModule,
  editorialWorkModule,
  specialtiesPreviewModule,
  studioIntroModule,
  actionInfoBandModule,
  servicesPreviewModule,
  processPreviewModule,
  offeringsPreviewModule,
  visitGuidanceModule,
];

const registryByType = new Map(
  RENDER_MODULES.map((definition) => [definition.type, definition]),
);

export function getRenderModule(
  type: string,
): RenderModuleDefinition | undefined {
  return registryByType.get(type);
}

export function listRenderModules(): readonly RenderModuleDefinition[] {
  return RENDER_MODULES;
}
