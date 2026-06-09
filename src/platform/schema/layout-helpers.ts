import type {
  LayoutContainerSchema,
  LayoutZoneSchema,
  PageLayoutSchema,
} from "@/platform/schema/layout-schema";
import {
  IMPLICIT_MAIN_CONTAINER_ID,
  IMPLICIT_MAIN_ZONE_ID,
} from "@/platform/schema/layout-schema";
import type {
  PageSchema,
  PageSectionSchema,
} from "@/platform/schema/page-schema";

function createImplicitMainZone(page: PageSchema): LayoutZoneSchema {
  return {
    id: IMPLICIT_MAIN_ZONE_ID,
    label: "Main",
    type: "main",
    containers: [
      {
        id: IMPLICIT_MAIN_CONTAINER_ID,
        type: "stack",
        sectionIds: page.sections.map((section) => section.id),
      },
    ],
  };
}

/**
 * Resolves layout zones for a page.
 * When `page.layout.zones` is absent, returns one implicit main zone over flat `sections[]`.
 */
export function getPageLayoutZones(page: PageSchema): readonly LayoutZoneSchema[] {
  const zones = page.layout?.zones;
  if (zones && zones.length > 0) {
    return zones;
  }
  return [createImplicitMainZone(page)];
}

/** Builds an explicit main-zone stack layout from section ids (seeds / migration). */
export function createMainStackPageLayout(
  sections: readonly Pick<PageSectionSchema, "id">[],
): PageLayoutSchema {
  return {
    zones: [
      {
        id: "zone-main",
        label: "Main content",
        type: "main",
        settings: { maxWidth: "normal", spacing: "normal" },
        containers: [
          {
            id: "container-main-stack",
            label: "Page sections",
            type: "stack",
            sectionIds: sections.map((section) => section.id),
            settings: { stackOnMobile: true, gap: "normal" },
          },
        ],
      },
    ],
  };
}

export function getPageSectionsById(
  page: PageSchema,
): ReadonlyMap<string, PageSectionSchema> {
  return new Map(page.sections.map((section) => [section.id, section]));
}

export function getSectionsForContainer(
  page: PageSchema,
  container: LayoutContainerSchema,
): readonly PageSectionSchema[] {
  const byId = getPageSectionsById(page);
  return container.sectionIds
    .map((id) => byId.get(id))
    .filter((section): section is PageSectionSchema => section !== undefined);
}

/** Section ids in zone → container order (layout-aware or implicit main). */
export function iteratePageSectionIdsInLayoutOrder(page: PageSchema): string[] {
  const ids: string[] = [];
  for (const zone of getPageLayoutZones(page)) {
    for (const container of zone.containers) {
      ids.push(...container.sectionIds);
    }
  }
  return ids;
}

/**
 * Sections in layout order; unreferenced flat sections append at end for safety.
 */
export function getOrderedPageSections(
  page: PageSchema,
): readonly PageSectionSchema[] {
  const byId = getPageSectionsById(page);
  const orderedIds = iteratePageSectionIdsInLayoutOrder(page);
  const seen = new Set<string>();
  const ordered: PageSectionSchema[] = [];

  for (const id of orderedIds) {
    if (seen.has(id)) {
      continue;
    }
    const section = byId.get(id);
    if (section) {
      ordered.push(section);
      seen.add(id);
    }
  }

  for (const section of page.sections) {
    if (!seen.has(section.id)) {
      ordered.push(section);
      seen.add(section.id);
    }
  }

  return ordered;
}

export function pageUsesExplicitLayout(page: PageSchema): boolean {
  return Boolean(page.layout?.zones && page.layout.zones.length > 0);
}

export function countPageLayoutZones(page: PageSchema): number {
  return getPageLayoutZones(page).length;
}

export function countPageLayoutContainers(page: PageSchema): number {
  return getPageLayoutZones(page).reduce(
    (total, zone) => total + zone.containers.length,
    0,
  );
}
