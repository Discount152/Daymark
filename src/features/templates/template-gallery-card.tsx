import Link from "next/link";
import type { TemplateGalleryItem } from "./template-gallery-utils";
import { getTemplateGalleryFacetChipLabel } from "./template-gallery-utils";
import cardStyles from "./template-gallery-card.module.css";

type TemplateGalleryCardProps = {
  item: TemplateGalleryItem;
};

export function TemplateGalleryCard({ item }: TemplateGalleryCardProps) {
  const facetLabel = getTemplateGalleryFacetChipLabel(item);

  return (
    <Link
      href={item.showroomPath}
      className={cardStyles.card}
      aria-label={`${item.name} template — open showroom preview`}
    >
      {item.previewSrc ? (
        /* eslint-disable-next-line @next/next/no-img-element -- static public SVG previews with explicit dimensions */
        <img
          src={item.previewSrc}
          alt=""
          width={item.previewWidth}
          height={item.previewHeight}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={cardStyles.cardImage}
          aria-hidden
        />
      ) : (
        <div className={cardStyles.cardFallback} aria-hidden />
      )}

      <div className={cardStyles.cardVeil} aria-hidden />

      <span className={cardStyles.facet}>{facetLabel}</span>

      <div className={cardStyles.meta}>
        <span className={cardStyles.name}>{item.name}</span>
        <span className={cardStyles.caption}>{item.galleryOverlayLine}</span>
      </div>
    </Link>
  );
}
