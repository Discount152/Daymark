import Link from "next/link";
import type { HomepageTemplateCarouselItem } from "./template-carousel-utils";
import { TemplateGalleryCardPreview } from "./template-gallery-card-preview";

type TemplateCarouselCardProps = {
  item: HomepageTemplateCarouselItem;
  position: "left" | "center" | "right";
  isFocused: boolean;
};

export function TemplateCarouselCard({
  item,
  position,
  isFocused,
}: TemplateCarouselCardProps) {
  const positionClass =
    position === "center"
      ? "z-20 scale-100 opacity-100 shadow-lg"
      : "z-10 scale-[0.88] opacity-80 shadow-sm motion-safe:blur-[0.2px]";

  return (
    <article
      className={`relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-2xl border border-border bg-background transition-[transform,opacity,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:min-h-[26rem] ${positionClass} ${
        isFocused ? "border-foreground/20" : "border-border/80"
      }`}
      aria-hidden={!isFocused}
    >
      <Link
        href={item.showroomPath}
        className="group absolute inset-0 z-0"
        aria-label={`Preview ${item.name} template direction`}
        tabIndex={isFocused ? 0 : -1}
      />

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col pointer-events-none">
        <div className="min-h-0 flex-1 overflow-hidden">
          <TemplateGalleryCardPreview item={item} />
        </div>

        <div className="pointer-events-auto space-y-3 bg-gradient-to-t from-background via-background/95 to-transparent p-4 pt-8 sm:p-5">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              {item.name}
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href={item.showroomPath}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-border bg-background/90 px-4 text-sm font-medium text-foreground transition hover:border-foreground/30"
              tabIndex={isFocused ? 0 : -1}
            >
              Preview this template
            </Link>
            <Link
              href={item.useTemplatePath}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition hover:opacity-90"
              tabIndex={isFocused ? 0 : -1}
            >
              Use this template
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
