import type { ReactNode } from "react";
import { Container } from "@atlasfront/core/components/layout/container";
import { HeroSection } from "@atlasfront/core/components/sections/hero-section";
import { MarketingCtaSection } from "@atlasfront/core/components/sections/marketing-cta-section";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { RecipeFaqPreviewSection } from "@atlasfront/core/components/recipes/homepage/recipe-faq-preview-section";
import { RecipeTestimonialsPreviewSection } from "@atlasfront/core/components/recipes/homepage/recipe-testimonials-preview-section";
import type { PageSectionSchema } from "@/platform/schema/page-schema";
import {
  parseFaqPreviewSectionProps,
  parseHeroSectionProps,
  parseMarketingCtaSectionProps,
  parsePageHeroSectionProps,
  parseTestimonialsPreviewSectionProps,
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

const RENDER_MODULES: readonly RenderModuleDefinition[] = [
  heroModule,
  pageHeroModule,
  marketingCtaModule,
  faqPreviewModule,
  testimonialsPreviewModule,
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
