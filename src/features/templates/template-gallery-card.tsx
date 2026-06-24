import Link from "next/link";
import type { TemplateGalleryItem } from "./template-gallery-utils";
import { getTemplateGalleryFacetChipLabel } from "./template-gallery-utils";

type TemplateGalleryCardProps = {
  item: TemplateGalleryItem;
};

export function TemplateGalleryCard({ item }: TemplateGalleryCardProps) {
  const facetLabel = getTemplateGalleryFacetChipLabel(item);

  return (
    <Link
      href={item.showroomPath}
      className="group block overflow-hidden rounded-[22px] bg-muted shadow-[0_10px_30px_rgba(28,42,61,0.10)] transition-[box-shadow,filter] duration-200 hover:shadow-[0_16px_38px_rgba(28,42,61,0.14)] hover:brightness-[1.02] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[oklch(51%_0.13_168)]"
      aria-label={`${item.name} template — open showroom preview`}
    >
      <article className="relative aspect-[4/5] w-full overflow-hidden">
        {item.previewSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element -- static public JPEG previews with explicit dimensions */
          <img
            src={item.previewSrc}
            alt=""
            width={item.previewWidth}
            height={item.previewHeight}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 size-full object-cover"
            aria-hidden
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/40"
          />
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(8,22,30,0.78)] via-[rgba(8,22,30,0.18)_42%] to-transparent"
        />

        <span className="absolute left-3.5 top-3.5 z-[2] rounded-full border border-white/30 bg-[rgba(8,22,30,0.42)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
          {facetLabel}
        </span>

        <div className="absolute inset-x-0 bottom-0 z-[2] space-y-1 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
          <h2 className="text-lg font-semibold leading-tight tracking-tight text-white drop-shadow-sm">
            {item.name}
          </h2>
          <p className="text-sm leading-snug text-white/90 drop-shadow-sm">
            {item.galleryOverlayLine}
          </p>
        </div>
      </article>
    </Link>
  );
}
