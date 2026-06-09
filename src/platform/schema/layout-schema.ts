/**
 * Layout zone / container schema (Sprint 122).
 * Metadata for future editor drop targets — not a layout engine or DnD runtime.
 */

export type LayoutZoneType =
  | "main"
  | "header"
  | "footer"
  | "sidebar"
  | "custom";

export type LayoutZoneMaxWidth = "narrow" | "normal" | "wide" | "full";

export type LayoutSpacing = "compact" | "normal" | "spacious";

export type LayoutZoneSettings = {
  maxWidth?: LayoutZoneMaxWidth;
  spacing?: LayoutSpacing;
};

export type LayoutContainerType =
  | "stack"
  | "grid"
  | "split"
  | "freeform-placeholder";

export type LayoutContainerSettings = {
  columns?: 1 | 2 | 3;
  stackOnMobile?: boolean;
  gap?: LayoutSpacing;
};

/** Groups section instances within a layout zone. */
export type LayoutContainerSchema = {
  id: string;
  label?: string;
  type: LayoutContainerType;
  /** References `PageSectionSchema.id` values on the same page. */
  sectionIds: readonly string[];
  settings?: LayoutContainerSettings;
};

/** Named page region for future constrained drag-and-drop. */
export type LayoutZoneSchema = {
  id: string;
  label: string;
  type: LayoutZoneType;
  containers: readonly LayoutContainerSchema[];
  settings?: LayoutZoneSettings;
};

export type PageLayoutSchema = {
  zones: readonly LayoutZoneSchema[];
};

/** Implicit zone id when `page.layout` is absent. */
export const IMPLICIT_MAIN_ZONE_ID = "zone-main-implicit";

/** Implicit stack container id for flat `sections[]` compatibility. */
export const IMPLICIT_MAIN_CONTAINER_ID = "container-main-stack-implicit";
