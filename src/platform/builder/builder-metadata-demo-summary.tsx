import { getBuilderMetadataForSectionType } from "@/platform/builder/builder-metadata-registry";
import type { BuilderFieldDefinition } from "@/platform/builder/builder-metadata";
import { auditPlatformModuleAlignment } from "@/platform/builder/platform-module-alignment";

function countFields(fields: readonly BuilderFieldDefinition[]): number {
  return fields.reduce((total, field) => {
    const nested = field.fields ? countFields(field.fields) : 0;
    return total + 1 + nested;
  }, 0);
}

/** Dev-only summary of builder metadata — no editing controls. */
export function BuilderMetadataDemoSummary() {
  const alignment = auditPlatformModuleAlignment();
  const types = alignment.pairedTypes;

  return (
    <section
      className="max-w-3xl space-y-4 rounded-xl border border-dashed border-border bg-surface-muted/60 p-6"
      aria-labelledby="builder-metadata-demo-heading"
    >
      <h2
        id="builder-metadata-demo-heading"
        className="text-lg font-semibold text-foreground"
      >
        Builder metadata (dev read-only)
      </h2>
      <p className="text-sm text-muted-foreground">
        Field definitions for a future editor UI — not editable controls today.
        Runtime validation uses prop parsers;{" "}
        <code className="text-foreground">required</code> flags are documentary
        only.
      </p>
      <p
        className="text-xs text-muted-foreground"
        role="status"
      >
        Registry alignment (Sprint 119):{" "}
        {alignment.isAligned
          ? "render registry, builder metadata, and page/site defaults agree."
          : `${alignment.registryIssues.length + alignment.defaultSectionIssues.length} issue(s) — see platform-module-alignment.ts.`}
      </p>
      <ul className="space-y-3 text-sm">
        {types.map((type) => {
          const metadata = getBuilderMetadataForSectionType(type);
          if (!metadata) {
            return null;
          }
          const propCount = countFields(metadata.propFields);
          const sectionCount = metadata.sectionFields
            ? countFields(metadata.sectionFields)
            : 0;
          return (
            <li
              key={type}
              className="rounded-lg border border-border bg-background px-4 py-3"
            >
              <p className="font-medium text-foreground">
                {metadata.label}{" "}
                <span className="font-normal text-muted-foreground">
                  ({type})
                </span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {metadata.category} — {propCount} prop field
                {propCount === 1 ? "" : "s"}
                {sectionCount > 0
                  ? `, ${sectionCount} section control${sectionCount === 1 ? "" : "s"}`
                  : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
