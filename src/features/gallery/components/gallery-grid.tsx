import type { GalleryItem } from "@/features/gallery/types/gallery.types";
import { GalleryCard } from "@/features/gallery/components/gallery-card";
import {
  getGalleryReadinessNote,
  summarizeGalleryReadiness,
} from "@/features/gallery/lib/gallery-readiness";
import { cn } from "@/lib/cn";

export type GalleryGridProps = {
  items: readonly GalleryItem[];
  /** When true, shows an honest readiness note for empty / no-image / partial grids. */
  showReadinessNote?: boolean;
  className?: string;
};

export function GalleryGrid({
  items,
  showReadinessNote = false,
  className,
}: GalleryGridProps) {
  const readiness = summarizeGalleryReadiness(items);
  const readinessNote = showReadinessNote
    ? getGalleryReadinessNote(readiness)
    : null;

  if (items.length === 0) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        {getGalleryReadinessNote("empty")}
      </p>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {readinessNote ? (
        <p
          className="rounded-lg border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground"
          role="status"
        >
          {readinessNote}
        </p>
      ) : null}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <GalleryCard item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
