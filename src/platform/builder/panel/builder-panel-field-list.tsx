import type { BuilderPanelField } from "@/platform/builder/panel/builder-panel-model";

type BuilderPanelFieldListProps = {
  fields: readonly BuilderPanelField[];
  depth?: number;
};

/** Read-only field list — displays control types as text, not inputs. */
export function BuilderPanelFieldList({
  fields,
  depth = 0,
}: BuilderPanelFieldListProps) {
  return (
    <ul
      className="space-y-2 text-xs"
      style={{ marginLeft: depth > 0 ? depth * 12 : 0 }}
    >
      {fields.map((field) => (
        <li
          key={`${depth}-${field.path}`}
          className="rounded-md border border-border/80 bg-surface-muted/50 px-3 py-2"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-foreground">{field.label}</span>
            <span className="rounded bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              {field.controlType}
            </span>
            {field.required ? (
              <span className="text-[10px] text-primary">
                Required (documentary)
              </span>
            ) : null}
          </div>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            {field.path}
          </p>
          {field.helpText ? (
            <p className="mt-1 text-muted-foreground">{field.helpText}</p>
          ) : null}
          {field.options && field.options.length > 0 ? (
            <p className="mt-1 text-muted-foreground">
              Options:{" "}
              {field.options.map((o) => `${o.label} (${o.value})`).join(", ")}
            </p>
          ) : null}
          {field.fields && field.fields.length > 0 ? (
            <div className="mt-2">
              <p className="mb-1 text-[10px] font-medium text-muted-foreground">
                Nested fields
              </p>
              <BuilderPanelFieldList fields={field.fields} depth={depth + 1} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
