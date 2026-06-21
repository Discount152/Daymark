import Link from "next/link";
import type { TemplateGalleryItem } from "./template-gallery-utils";
import { formatTemplateTag } from "./template-showroom-utils";
import { TemplateGalleryCardPreview } from "./template-gallery-card-preview";

type TemplateGalleryCardProps = {
  item: TemplateGalleryItem;
};

export function TemplateGalleryCard({ item }: TemplateGalleryCardProps) {
  const displayTags = [
    ...item.goals.slice(0, 2),
    ...item.styleTags.slice(0, 1),
  ];

  return (
    <Link
      href={item.showroomPath}
      className="group block h-full rounded-2xl border border-border bg-background shadow-sm transition hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      aria-label={`Preview ${item.name} template direction`}
    >
      <article className="flex h-full flex-col overflow-hidden">
        <TemplateGalleryCardPreview item={item} />

        <div className="flex flex-1 flex-col gap-3 border-t border-border p-4 sm:p-5">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">{item.name}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Best for: {item.bestFor[0]}
          </p>

          {displayTags.length > 0 ? (
            <ul className="mt-auto flex flex-wrap gap-2">
              {displayTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border bg-muted/20 px-2.5 py-1 text-[11px] text-foreground"
                >
                  {formatTemplateTag(tag)}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </article>
    </Link>
  );
}
