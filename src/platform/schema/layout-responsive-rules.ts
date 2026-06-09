import type {
  LayoutContainerSchema,
  LayoutContainerType,
  LayoutSpacing,
  LayoutZoneMaxWidth,
} from "@/platform/schema/layout-schema";

export type LayoutBreakpoint = "desktop" | "tablet" | "mobile";

export type LayoutResponsiveBehavior = {
  breakpoint: LayoutBreakpoint;
  columns?: 1 | 2 | 3;
  stack?: boolean;
  gap?: LayoutSpacing;
  maxWidth?: LayoutZoneMaxWidth;
};

/**
 * Default responsive behavior per container type — metadata for future editor breakpoints.
 * Not a responsive editor or layout engine.
 */
export type LayoutResponsiveRule = {
  id: string;
  label: string;
  description?: string;
  containerType: LayoutContainerType;
  defaults: readonly LayoutResponsiveBehavior[];
};

export const DEFAULT_LAYOUT_RESPONSIVE_RULES: readonly LayoutResponsiveRule[] = [
  {
    id: "responsive-stack-default",
    label: "Stack — single column",
    description: "Stack containers stay one column at all breakpoints.",
    containerType: "stack",
    defaults: [
      { breakpoint: "desktop", columns: 1, stack: true, gap: "normal" },
      { breakpoint: "tablet", columns: 1, stack: true, gap: "normal" },
      { breakpoint: "mobile", columns: 1, stack: true, gap: "compact" },
    ],
  },
  {
    id: "responsive-grid-default",
    label: "Grid — reduce columns on smaller breakpoints",
    description:
      "Grid containers may use multiple columns on desktop; stack or reduce on tablet/mobile.",
    containerType: "grid",
    defaults: [
      { breakpoint: "desktop", columns: 3, stack: false, gap: "normal" },
      { breakpoint: "tablet", columns: 2, stack: false, gap: "normal" },
      { breakpoint: "mobile", columns: 1, stack: true, gap: "compact" },
    ],
  },
  {
    id: "responsive-split-default",
    label: "Split — side-by-side then stack",
    description:
      "Split containers use two columns on desktop when allowed; stack on tablet/mobile.",
    containerType: "split",
    defaults: [
      { breakpoint: "desktop", columns: 2, stack: false, gap: "normal" },
      { breakpoint: "tablet", columns: 1, stack: true, gap: "normal" },
      { breakpoint: "mobile", columns: 1, stack: true, gap: "compact" },
    ],
  },
  {
    id: "responsive-freeform-reserved",
    label: "Freeform placeholder (reserved)",
    description:
      "Reserved — not active freeform canvas or responsive editing. Safe single-column metadata only.",
    containerType: "freeform-placeholder",
    defaults: [
      { breakpoint: "desktop", columns: 1, stack: true, gap: "normal" },
      { breakpoint: "tablet", columns: 1, stack: true, gap: "normal" },
      { breakpoint: "mobile", columns: 1, stack: true, gap: "compact" },
    ],
  },
];

export function listLayoutResponsiveRules(): readonly LayoutResponsiveRule[] {
  return DEFAULT_LAYOUT_RESPONSIVE_RULES;
}

export function getResponsiveRuleForContainer(
  container: LayoutContainerSchema,
): LayoutResponsiveRule | undefined {
  return DEFAULT_LAYOUT_RESPONSIVE_RULES.find(
    (rule) => rule.containerType === container.type,
  );
}

export function getResponsiveDefaultsForContainer(
  container: LayoutContainerSchema,
): readonly LayoutResponsiveBehavior[] {
  return getResponsiveRuleForContainer(container)?.defaults ?? [];
}

export function getContainerBreakpointDefaults(
  container: LayoutContainerSchema,
  breakpoint: LayoutBreakpoint,
): LayoutResponsiveBehavior | undefined {
  return getResponsiveDefaultsForContainer(container).find(
    (behavior) => behavior.breakpoint === breakpoint,
  );
}

/** Compact summary for data attributes / demo (e.g. desktop:3,tablet:2,mobile:1). */
export function formatResponsiveBreakpointHint(
  container: LayoutContainerSchema,
): string | undefined {
  const defaults = getResponsiveDefaultsForContainer(container);
  if (defaults.length === 0) {
    return undefined;
  }
  return defaults
    .map((behavior) => {
      const cols = behavior.columns ?? 1;
      const stack = behavior.stack ? "stack" : "flow";
      return `${behavior.breakpoint}:${cols}/${stack}`;
    })
    .join(",");
}

export function getMobileResponsiveDefault(
  container: LayoutContainerSchema,
): LayoutResponsiveBehavior | undefined {
  return getContainerBreakpointDefaults(container, "mobile");
}
