import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarketingCtaSection } from "@/components/sections/marketing-cta-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type {
  ProductBrandBenefitsSection,
  ProductBrandBuyingCtaSection,
  ProductBrandCategoriesSection,
  ProductBrandFeaturedProductsSection,
  ProductBrandHomepageProps,
  ProductBrandProofPreviewSection,
  ProductBrandStorySection,
} from "./product-brand-homepage.types";

function hasFeaturedProductsSection(
  section: ProductBrandFeaturedProductsSection | undefined,
): section is ProductBrandFeaturedProductsSection {
  return Boolean(section && section.items.length > 0);
}

function hasCategoriesSection(
  section: ProductBrandCategoriesSection | undefined,
): section is ProductBrandCategoriesSection {
  return Boolean(section && section.items.length > 0);
}

function hasBrandStorySection(
  section: ProductBrandStorySection | undefined,
): section is ProductBrandStorySection {
  return Boolean(section && section.title && section.body);
}

function hasBenefitsSection(
  section: ProductBrandBenefitsSection | undefined,
): section is ProductBrandBenefitsSection {
  return Boolean(section && section.items.length > 0);
}

function hasProofPreviewSection(
  section: ProductBrandProofPreviewSection | undefined,
): section is ProductBrandProofPreviewSection {
  return Boolean(section && section.items.length > 0);
}

function hasBuyingCtaSection(
  section: ProductBrandBuyingCtaSection | undefined,
): section is ProductBrandBuyingCtaSection {
  return Boolean(
    section &&
      section.title &&
      section.body &&
      section.ctaHref &&
      section.ctaLabel,
  );
}

/** Client-facing homepage recipe for product/catalog-forward brands — not ecommerce; not the framework reference homepage. */
export function ProductBrandHomepage({
  content,
  className,
}: ProductBrandHomepageProps) {
  const {
    hero,
    featuredProducts,
    categories,
    brandStory,
    benefits,
    proofPreview,
    buyingCta,
  } = content;

  return (
    <div className={cn("flex flex-col", className)}>
      <HeroSection
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.subtitle}
      />

      {hero.primaryCta || hero.secondaryCta ? (
        <Section spacing="md" tone="elevated" className="border-b pt-0">
          <Container
            size="narrow"
            className="flex flex-wrap justify-center gap-3 sm:justify-start"
          >
            {hero.primaryCta ? (
              <Button href={hero.primaryCta.href} variant="primary">
                {hero.primaryCta.label}
              </Button>
            ) : null}
            {hero.secondaryCta ? (
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasFeaturedProductsSection(featuredProducts) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {featuredProducts.title}
              </h2>
              {featuredProducts.description ? (
                <p className="text-base text-muted-foreground">
                  {featuredProducts.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.items.map((item) => (
                <li key={item.title}>
                  <Card className="flex h-full flex-col overflow-hidden p-0">
                    <div className="relative aspect-[4/3] bg-surface-muted">
                      {item.image ? (
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <p className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
                          {item.label ?? "Featured product slot — add image in client fork"}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      {item.label ? <Badge>{item.label}</Badge> : null}
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="text-foreground underline-offset-4 hover:underline"
                          >
                            {item.title}
                          </Link>
                        ) : (
                          item.title
                        )}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
            {featuredProducts.viewAllHref && featuredProducts.viewAllLabel ? (
              <div>
                <Button href={featuredProducts.viewAllHref} variant="secondary">
                  {featuredProducts.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasCategoriesSection(categories) ? (
        <Section spacing="lg" tone="muted">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {categories.title}
              </h2>
              {categories.description ? (
                <p className="text-base text-muted-foreground">
                  {categories.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.items.map((item) => (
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
                      Explore category
                    </Button>
                  </Card>
                </li>
              ))}
            </ul>
            {categories.viewAllHref && categories.viewAllLabel ? (
              <div>
                <Button href={categories.viewAllHref} variant="secondary">
                  {categories.viewAllLabel}
                </Button>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasBrandStorySection(brandStory) ? (
        <Section spacing="lg" tone="default">
          <Container size="narrow" className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {brandStory.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {brandStory.body}
            </p>
            {brandStory.ctaHref && brandStory.ctaLabel ? (
              <Button href={brandStory.ctaHref} variant="outline">
                {brandStory.ctaLabel}
              </Button>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {hasBenefitsSection(benefits) ? (
        <PrinciplesSection title={benefits.title} items={benefits.items} />
      ) : null}

      {hasProofPreviewSection(proofPreview) ? (
        <Section spacing="lg" tone="default">
          <Container className="space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {proofPreview.title}
              </h2>
              {proofPreview.description ? (
                <p className="text-base text-muted-foreground">
                  {proofPreview.description}
                </p>
              ) : null}
            </div>
            <ul className="grid gap-6 md:grid-cols-2">
              {proofPreview.items.map((item, index) => (
                <li key={`${item.attribution}-${index}`}>
                  <Card className="h-full">
                    <blockquote className="text-sm leading-relaxed text-muted-foreground">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <p className="mt-4 text-sm font-medium text-foreground">
                      {item.attribution}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {hasBuyingCtaSection(buyingCta) ? (
        <Section spacing="lg" tone="default">
          <Container>
            <MarketingCtaSection
              titleId="product-brand-home-cta"
              title={buyingCta.title}
              body={buyingCta.body}
              ctaHref={buyingCta.ctaHref}
              ctaLabel={buyingCta.ctaLabel}
              secondaryCtaHref={buyingCta.secondaryCtaHref}
              secondaryCtaLabel={buyingCta.secondaryCtaLabel}
            />
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
