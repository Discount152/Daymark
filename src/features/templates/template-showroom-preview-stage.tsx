import type { TemplateRegistryEntry } from "@/platform/templates/template-registry.types";
import {
  getShowroomPreviewLayout,
  getShowroomPreviewPanels,
} from "./template-showroom-utils";

type TemplateShowroomPreviewStageProps = {
  entry: TemplateRegistryEntry;
};

function PreviewPanel({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex min-h-24 flex-col justify-end rounded-lg border border-dashed border-border bg-muted/30 p-4 ${className ?? ""}`}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Section placeholder
      </p>
      <p className="mt-1 text-sm text-foreground">{label}</p>
    </div>
  );
}

export function TemplateShowroomPreviewStage({
  entry,
}: TemplateShowroomPreviewStageProps) {
  const panels = getShowroomPreviewPanels(entry);
  const layout = getShowroomPreviewLayout(entry);
  const [heroLabel, ...bodyPanels] = panels;
  const heroTitle = heroLabel ?? entry.shortName;

  return (
    <section
      aria-labelledby="template-showroom-preview-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2
          id="template-showroom-preview-title"
          className="text-lg font-semibold text-foreground"
        >
          Preview stage
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Structure-only preview for the {entry.shortName.toLowerCase()}{" "}
          direction. Replace placeholders with your own copy and media in
          Daymark—no live hosting, checkout, or contact delivery is shown here.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        <div className="border-b border-border bg-muted/20 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Starter layout shell
          </p>
          <p className="text-sm text-foreground">{entry.name}</p>
        </div>

        <div className="space-y-4 p-4 sm:p-6">
          <PreviewPanel
            label={heroTitle}
            className={
              layout === "minimal"
                ? "min-h-40"
                : layout === "image-led"
                  ? "min-h-52 sm:min-h-64"
                  : "min-h-44"
            }
          />

          {layout === "minimal" ? (
            <div className="grid gap-4">
              {bodyPanels.map((label) => (
                <PreviewPanel key={label} label={label} />
              ))}
            </div>
          ) : layout === "practical" ? (
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="grid gap-4">
                {bodyPanels.slice(0, 2).map((label) => (
                  <PreviewPanel key={label} label={label} />
                ))}
              </div>
              <PreviewPanel
                label={bodyPanels[2] ?? "Contact or inquiry area"}
                className="min-h-full"
              />
            </div>
          ) : layout === "image-led" ? (
            <div className="grid gap-4 sm:grid-cols-3">
              {bodyPanels.map((label) => (
                <PreviewPanel key={label} label={label} className="min-h-28" />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {bodyPanels.map((label) => (
                <PreviewPanel key={label} label={label} />
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="af-marketing-preview-note text-sm text-muted-foreground">
        Final showroom visuals will use approved preview assets later. Open
        Design matrix references remain planning-only (
        <code className="text-xs">runtimeReady: false</code>).
      </p>
    </section>
  );
}
