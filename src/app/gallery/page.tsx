import { galleryPageContent } from "@/content/gallery/gallery.content";
import { Container } from "@atlasfront/core/components/layout/container";
import { PageHeroSection } from "@atlasfront/core/components/sections/page-hero-section";
import { Button } from "@atlasfront/core/components/ui/button";
import { GalleryGrid } from "@atlasfront/core/features/gallery/components/gallery-grid";
import { getGalleryItems } from "@/features/gallery/data/get-gallery-items";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: galleryPageContent.title,
  description: galleryPageContent.intro,
  pathname: "/gallery",
});

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <Container className="space-y-12 py-12 sm:py-16">
      <PageHeroSection
        eyebrow={galleryPageContent.eyebrow}
        title={galleryPageContent.title}
        description={galleryPageContent.intro}
      />

      <p className="max-w-2xl text-sm text-muted-foreground">
        {galleryPageContent.readinessIntro}
      </p>

      <section aria-labelledby="gallery-grid-heading">
        <h2 id="gallery-grid-heading" className="sr-only">
          Gallery items
        </h2>
        <GalleryGrid items={items} showReadinessNote />
      </section>

      <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
        <Button
          href={galleryPageContent.ctaPrimary.href}
          variant="primary"
          className="w-full sm:w-auto"
        >
          {galleryPageContent.ctaPrimary.label}
        </Button>
        <Button
          href={galleryPageContent.ctaSecondary.href}
          variant="outline"
          className="w-full sm:w-auto"
        >
          {galleryPageContent.ctaSecondary.label}
        </Button>
      </div>
    </Container>
  );
}
