import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { itemHasGalleryImage } from "@/features/gallery/lib/gallery-readiness";
import type { GalleryItem } from "@/features/gallery/types/gallery.types";

export type GalleryCardProps = {
  item: GalleryItem;
  className?: string;
};

export function GalleryCard({ item, className }: GalleryCardProps) {
  const hasImage = itemHasGalleryImage(item);
  const image = hasImage ? item.image : undefined;

  return (
    <Card
      className={cn("flex h-full flex-col gap-0 overflow-hidden p-0", className)}
    >
      <figure className="relative aspect-[4/3] bg-surface-muted">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1 p-4 text-center">
            <span className="sr-only">
              No image added yet for {item.title}. Add an image in gallery
              content when assets are ready.
            </span>
            <p
              aria-hidden="true"
              className="text-sm font-medium text-muted-foreground"
            >
              No image added yet
            </p>
          </div>
        )}
      </figure>
      <figcaption className="space-y-3 px-6 py-6">
        <div className="flex flex-wrap items-center gap-2">
          {item.featured ? <Badge variant="default">Featured</Badge> : null}
          {item.category ? <Badge>{item.category}</Badge> : null}
          <h2 className="text-lg font-semibold text-foreground">{item.title}</h2>
        </div>
        {item.description ? (
          <p className="text-sm text-muted-foreground">{item.description}</p>
        ) : null}
      </figcaption>
    </Card>
  );
}
