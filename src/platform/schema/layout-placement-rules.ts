import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import type {
  LayoutContainerSchema,
  LayoutContainerType,
  LayoutZoneSchema,
  LayoutZoneType,
} from "@/platform/schema/layout-schema";

export type LayoutPlacementTarget = {
  zoneType?: LayoutZoneType;
  containerType?: LayoutContainerType;
};

/**
 * Read-only placement constraint for future editor/DnD — no move/reorder runtime.
 */
export type LayoutPlacementRule = {
  id: string;
  label: string;
  description?: string;
  allowedZoneTypes?: readonly LayoutZoneType[];
  allowedContainerTypes?: readonly LayoutContainerType[];
  allowedSectionTypes?: readonly string[];
  disallowedSectionTypes?: readonly string[];
  maxSections?: number;
  /** Future editor metadata — not enforced at runtime in Sprint 124. */
  allowReorder?: boolean;
  allowMoveIn?: boolean;
  allowMoveOut?: boolean;
};

const REGISTERED_SECTION_TYPES = (): readonly string[] =>
  listPairedPlatformModuleTypes();

function buildDefaultPlacementRules(): readonly LayoutPlacementRule[] {
  const registered = REGISTERED_SECTION_TYPES();

  return [
    {
      id: "main-stack-sections",
      label: "Main stack sections",
      description:
        "Vertical stack containers in main/custom zones accept registered section modules.",
      allowedZoneTypes: ["main", "custom", "header", "footer", "sidebar"],
      allowedContainerTypes: ["stack"],
      allowedSectionTypes: registered,
      allowReorder: false,
      allowMoveIn: false,
      allowMoveOut: false,
    },
    {
      id: "main-grid-sections",
      label: "Main grid sections",
      description:
        "Grid containers accept registered sections; responsive columns remain metadata-only.",
      allowedZoneTypes: ["main", "custom"],
      allowedContainerTypes: ["grid"],
      allowedSectionTypes: registered,
      maxSections: 6,
      allowReorder: false,
      allowMoveIn: false,
      allowMoveOut: false,
    },
    {
      id: "main-split-sections",
      label: "Main split sections",
      description:
        "Split containers accept registered sections with conservative side-by-side intent.",
      allowedZoneTypes: ["main", "custom"],
      allowedContainerTypes: ["split"],
      allowedSectionTypes: registered,
      maxSections: 4,
      allowReorder: false,
      allowMoveIn: false,
      allowMoveOut: false,
    },
    {
      id: "reserved-freeform-placeholder",
      label: "Freeform placeholder (reserved)",
      description:
        "Reserved container type — not an active freeform canvas. No sections should be placed until a future editor phase defines safe bounds.",
      allowedContainerTypes: ["freeform-placeholder"],
      allowedSectionTypes: [],
      allowReorder: false,
      allowMoveIn: false,
      allowMoveOut: false,
    },
  ];
}

export const DEFAULT_LAYOUT_PLACEMENT_RULES: readonly LayoutPlacementRule[] =
  buildDefaultPlacementRules();

export function listLayoutPlacementRules(): readonly LayoutPlacementRule[] {
  return DEFAULT_LAYOUT_PLACEMENT_RULES;
}

export function getLayoutPlacementRuleById(
  id: string,
): LayoutPlacementRule | undefined {
  return DEFAULT_LAYOUT_PLACEMENT_RULES.find((rule) => rule.id === id);
}

/** Rules whose container type matches the given container (first match wins for display). */
export function getPlacementRulesForContainer(
  zone: LayoutZoneSchema,
  container: LayoutContainerSchema,
): readonly LayoutPlacementRule[] {
  return DEFAULT_LAYOUT_PLACEMENT_RULES.filter(
    (rule) =>
      (!rule.allowedContainerTypes ||
        rule.allowedContainerTypes.includes(container.type)) &&
      (!rule.allowedZoneTypes || rule.allowedZoneTypes.includes(zone.type)),
  );
}

/** Primary rule for a zone/container pair — prefers exact container type match. */
export function getPrimaryPlacementRuleForContainer(
  zone: LayoutZoneSchema,
  container: LayoutContainerSchema,
): LayoutPlacementRule | undefined {
  const matches = getPlacementRulesForContainer(zone, container);
  const exact = matches.find((rule) =>
    rule.allowedContainerTypes?.includes(container.type),
  );
  return exact ?? matches[0];
}

export function getAllowedSectionTypesForContainer(
  zone: LayoutZoneSchema,
  container: LayoutContainerSchema,
): readonly string[] {
  const rule = getPrimaryPlacementRuleForContainer(zone, container);
  if (!rule) {
    return [];
  }
  if (container.type === "freeform-placeholder") {
    return [];
  }
  return rule.allowedSectionTypes ?? [];
}

export type PlacementCheckResult = {
  allowed: boolean;
  ruleId?: string;
  reason?: string;
};

export function canPlaceSectionInContainer(
  zone: LayoutZoneSchema,
  container: LayoutContainerSchema,
  sectionType: string,
): PlacementCheckResult {
  if (container.type === "freeform-placeholder") {
    return {
      allowed: false,
      ruleId: "reserved-freeform-placeholder",
      reason:
        "freeform-placeholder is reserved — not active freeform positioning or DnD.",
    };
  }

  const rule = getPrimaryPlacementRuleForContainer(zone, container);
  if (!rule) {
    return {
      allowed: false,
      reason: `No placement rule for zone "${zone.type}" and container "${container.type}".`,
    };
  }

  if (
    rule.allowedZoneTypes &&
    !rule.allowedZoneTypes.includes(zone.type)
  ) {
    return {
      allowed: false,
      ruleId: rule.id,
      reason: `Zone type "${zone.type}" is not allowed by rule "${rule.id}".`,
    };
  }

  if (
    rule.allowedContainerTypes &&
    !rule.allowedContainerTypes.includes(container.type)
  ) {
    return {
      allowed: false,
      ruleId: rule.id,
      reason: `Container type "${container.type}" is not allowed by rule "${rule.id}".`,
    };
  }

  if (rule.disallowedSectionTypes?.includes(sectionType)) {
    return {
      allowed: false,
      ruleId: rule.id,
      reason: `Section type "${sectionType}" is disallowed in rule "${rule.id}".`,
    };
  }

  const allowed = rule.allowedSectionTypes;
  if (allowed && allowed.length > 0 && !allowed.includes(sectionType)) {
    return {
      allowed: false,
      ruleId: rule.id,
      reason: `Section type "${sectionType}" is not in allowed types for rule "${rule.id}".`,
    };
  }

  return { allowed: true, ruleId: rule.id };
}
