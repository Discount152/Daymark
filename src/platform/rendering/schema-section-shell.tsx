import type { ReactNode } from "react";
import { cn } from "@atlasfront/core/lib/cn";
import type { SectionPresentation } from "@/platform/schema/section-presentation";

const spacingClasses = {
  compact: "py-8 sm:py-10",
  normal: "py-12 sm:py-16",
  spacious: "py-16 sm:py-20",
} as const;

const toneClasses = {
  default: "bg-background",
  muted: "border-y border-border bg-surface-muted/40",
  accent: "border-b border-border bg-surface",
} as const;

export type SchemaSectionShellProps = {
  presentation?: SectionPresentation;
  /** Stable section id for layout traversal and read-only editor preview targeting. */
  sectionId: string;
  /** Passive read-only selection marker — not interactive. */
  isSelected?: boolean;
  children: ReactNode;
};

/** Applies schema presentation metadata around a registered section render. */
export function SchemaSectionShell({
  presentation,
  sectionId,
  isSelected = false,
  children,
}: SchemaSectionShellProps) {
  const spacing = presentation?.spacing ?? "normal";
  const tone = presentation?.tone ?? "default";

  return (
    <div
      className={cn(
        "schema-section-shell relative",
        spacingClasses[spacing],
        toneClasses[tone],
        isSelected &&
          "schema-section-shell--selected-read-only cursor-default ring-2 ring-inset ring-primary/30",
      )}
      data-schema-section-id={sectionId}
      data-selected-section={isSelected ? "true" : undefined}
      data-schema-spacing={spacing}
      data-schema-tone={tone}
      aria-current={isSelected ? "true" : undefined}
    >
      {isSelected ? (
        <p
          className="pointer-events-none absolute right-4 top-4 z-10 rounded border border-primary/40 bg-primary/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-primary"
          role="status"
        >
          Selected section · read-only
        </p>
      ) : null}
      {children}
    </div>
  );
}
