import type { ReactNode } from "react";
import { cn } from "@atlasfront/core/lib/cn";
import type {
  LayoutContainerSchema,
  LayoutZoneSchema,
} from "@/platform/schema/layout-schema";
import {
  formatResponsiveBreakpointHint,
  getResponsiveRuleForContainer,
} from "@/platform/schema/layout-responsive-rules";

const layoutGapClasses = {
  compact: "gap-4",
  normal: "gap-6",
  spacious: "gap-8",
} as const;

const zoneMaxWidthClasses = {
  narrow: "mx-auto w-full max-w-3xl",
  normal: "mx-auto w-full max-w-5xl",
  wide: "mx-auto w-full max-w-7xl",
  full: "w-full",
} as const;

const zoneSpacingClasses = {
  compact: "py-2",
  normal: "py-4",
  spacious: "py-6",
} as const;

function containerFlowClasses(container: LayoutContainerSchema): string {
  const gap = layoutGapClasses[container.settings?.gap ?? "normal"];
  const columns = container.settings?.columns ?? 1;
  const stackOnMobile = container.settings?.stackOnMobile ?? true;

  switch (container.type) {
    case "stack":
      return cn("flex flex-col", gap);
    case "grid":
      return cn(
        "grid",
        gap,
        columns === 3
          ? "grid-cols-1 md:grid-cols-3"
          : columns === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1",
      );
    case "split":
      return cn(
        stackOnMobile ? "flex flex-col" : "flex flex-row flex-wrap",
        gap,
        stackOnMobile && columns >= 2 ? "md:flex-row md:flex-wrap" : null,
      );
    case "freeform-placeholder":
      return cn(
        "flex flex-col",
        gap,
        "opacity-100",
      );
    default:
      return cn("flex flex-col", gap);
  }
}

export type SchemaLayoutZoneShellProps = {
  zone: LayoutZoneSchema;
  children: ReactNode;
};

/** Read-only zone wrapper — metadata hints only, not a layout engine or drop target. */
export function SchemaLayoutZoneShell({
  zone,
  children,
}: SchemaLayoutZoneShellProps) {
  const maxWidth = zone.settings?.maxWidth ?? "normal";
  const spacing = zone.settings?.spacing ?? "normal";

  return (
    <div
      className={cn(
        "schema-layout-zone border-b border-border/40 last:border-b-0",
        zoneSpacingClasses[spacing],
        zoneMaxWidthClasses[maxWidth],
      )}
      data-layout-zone-id={zone.id}
      data-layout-zone-type={zone.type}
      data-layout-zone-label={zone.label}
    >
      {children}
    </div>
  );
}

export type SchemaLayoutContainerShellProps = {
  container: LayoutContainerSchema;
  children: ReactNode;
};

/** Read-only container wrapper — safe vertical/grid flow from metadata, no freeform positioning. */
export function SchemaLayoutContainerShell({
  container,
  children,
}: SchemaLayoutContainerShellProps) {
  const responsiveRule = getResponsiveRuleForContainer(container);
  const breakpointHint = formatResponsiveBreakpointHint(container);

  return (
    <div
      className={cn(
        "schema-layout-container",
        `schema-layout-container--${container.type}`,
        containerFlowClasses(container),
      )}
      data-layout-container-id={container.id}
      data-layout-container-type={container.type}
      data-layout-container-label={container.label ?? undefined}
      data-layout-container-columns={container.settings?.columns ?? undefined}
      data-layout-stack-on-mobile={
        container.settings?.stackOnMobile ?? undefined
      }
      data-responsive-rule-id={responsiveRule?.id}
      data-responsive-breakpoint-hints={breakpointHint}
    >
      {children}
    </div>
  );
}
