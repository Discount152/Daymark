import { cn } from "@atlasfront/core/lib/cn";
import { BuilderPanelFieldList } from "@/platform/builder/panel/builder-panel-field-list";
import type { BuilderPanelModelResolved } from "@/platform/builder/panel/builder-panel-model";

export type BuilderPanelModelSummaryProps = {
  resolved: BuilderPanelModelResolved;
  isSelected?: boolean;
};

/** Single-section read-only builder panel model — no inputs or save behavior. */
export function BuilderPanelModelSummary({
  resolved,
  isSelected = false,
}: BuilderPanelModelSummaryProps) {
  const selectedRing = isSelected
    ? "border-primary ring-2 ring-primary/20"
    : "";

  if (resolved.status === "missing-metadata") {
    return (
      <article
        className={cn(
          "rounded-lg border border-dashed border-border bg-surface-muted/40 px-4 py-3",
          selectedRing,
        )}
        aria-labelledby={`panel-missing-${resolved.sectionId}`}
        aria-current={isSelected ? "true" : undefined}
      >
        <h4
          id={`panel-missing-${resolved.sectionId}`}
          className="text-sm font-medium text-foreground"
        >
          {isSelected ? (
            <span className="mr-1 text-[10px] font-semibold uppercase text-primary">
              Selected ·
            </span>
          ) : null}
          Section {resolved.sectionId}{" "}
          <span className="font-normal text-muted-foreground">
            ({resolved.sectionType})
          </span>
        </h4>
        <p className="mt-2 text-xs text-muted-foreground" role="status">
          {resolved.message}
        </p>
      </article>
    );
  }

  const { model, sectionId } = resolved;

  return (
    <article
      className={cn(
        "rounded-lg border border-border bg-background px-4 py-3",
        selectedRing,
      )}
      aria-labelledby={`panel-${sectionId}`}
      aria-current={isSelected ? "true" : undefined}
    >
      <header className="space-y-1 border-b border-border pb-3">
        <h4 id={`panel-${sectionId}`} className="text-sm font-semibold text-foreground">
          {isSelected ? (
            <span className="mr-1 text-[10px] font-semibold uppercase text-primary">
              Selected ·
            </span>
          ) : null}
          {model.moduleLabel}{" "}
          <span className="font-normal text-muted-foreground">
            ({model.sectionType})
          </span>
        </h4>
        <p className="text-xs text-muted-foreground">{model.moduleDescription}</p>
        <p className="text-[10px] text-muted-foreground">
          Section id: {sectionId} · Category: {model.category} · Read-only panel
          model (no controls rendered)
        </p>
      </header>
      <div className="mt-3 space-y-4">
        {model.groups.map((group) => (
          <div key={group.id}>
            <h5 className="mb-2 text-xs font-medium text-foreground">
              {group.label}
            </h5>
            <BuilderPanelFieldList fields={group.fields} />
          </div>
        ))}
      </div>
    </article>
  );
}
