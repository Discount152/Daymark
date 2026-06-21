import type { TemplateGalleryItem } from "./template-gallery-utils";
import { getShowroomPreviewPanels } from "./template-showroom-utils";

type TemplateGalleryCardPreviewProps = {
  item: TemplateGalleryItem;
};

function MiniPanel({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={`rounded-md border border-dashed border-border/80 bg-background/50 p-2 ${className ?? ""}`}
    >
      <p className="line-clamp-2 text-[10px] leading-snug text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

const PREVIEW_SHELL_CLASS: Record<
  TemplateGalleryItem["imageMode"],
  string
> = {
  "image-led":
    "bg-gradient-to-br from-muted/90 via-background to-muted/40",
  balanced: "bg-gradient-to-br from-muted/70 via-background to-muted/30",
  practical: "bg-gradient-to-tr from-muted/60 via-background to-muted/20",
  minimal: "bg-gradient-to-b from-muted/50 to-background",
};

export function TemplateGalleryCardPreview({
  item,
}: TemplateGalleryCardPreviewProps) {
  const panels = getShowroomPreviewPanels(item);
  const [heroLabel, ...bodyPanels] = panels;
  const heroTitle = heroLabel ?? item.shortName;

  return (
    <div
      className={`flex h-full min-h-48 flex-col gap-2 p-4 transition duration-200 group-hover:brightness-[1.02] sm:min-h-56 ${PREVIEW_SHELL_CLASS[item.imageMode]}`}
      aria-hidden
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          Preview direction
        </p>
        <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 text-[10px] text-foreground">
          {item.imageMode.replace("-", " ")}
        </span>
      </div>

      <MiniPanel label={heroTitle} className="min-h-16 flex-1 sm:min-h-20" />

      {item.imageMode === "minimal" ? (
        <div className="grid gap-2">
          {bodyPanels.slice(0, 2).map((label) => (
            <MiniPanel key={label} label={label} />
          ))}
        </div>
      ) : item.imageMode === "image-led" ? (
        <div className="grid grid-cols-3 gap-2">
          {bodyPanels.slice(0, 3).map((label) => (
            <MiniPanel key={label} label={label} className="min-h-12" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {bodyPanels.slice(0, 2).map((label) => (
            <MiniPanel key={label} label={label} />
          ))}
        </div>
      )}
    </div>
  );
}
