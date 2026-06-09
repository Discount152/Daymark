import { Container } from "@atlasfront/core/components/layout/container";
import { getRenderModule } from "@/platform/registry/render-registry";
import {
  SchemaLayoutContainerShell,
  SchemaLayoutZoneShell,
} from "@/platform/rendering/schema-layout-shell";
import { SchemaSectionShell } from "@/platform/rendering/schema-section-shell";
import { UnsupportedSection } from "@/platform/rendering/unsupported-section";
import {
  getPageLayoutZones,
  getSectionsForContainer,
} from "@/platform/schema/layout-helpers";
import type { PageSchema, PageSectionSchema } from "@/platform/schema/page-schema";

export type SchemaPageRendererProps = {
  page: PageSchema;
  /** Editor-only: passive read-only highlight when matching URL `?section=`. */
  selectedSectionId?: string | null;
};

function renderSection(
  section: PageSectionSchema,
  selectedSectionId: string | null,
) {
  const isSelected =
    selectedSectionId !== null && section.id === selectedSectionId;
  const renderModule = getRenderModule(section.type);
  if (!renderModule) {
    return (
      <SchemaSectionShell
        key={section.id}
        sectionId={section.id}
        isSelected={isSelected}
        presentation={section.presentation}
      >
        <Container className="py-6">
          <UnsupportedSection sectionId={section.id} type={section.type} />
        </Container>
      </SchemaSectionShell>
    );
  }
  return (
    <SchemaSectionShell
      key={section.id}
      sectionId={section.id}
      isSelected={isSelected}
      presentation={section.presentation}
    >
      {renderModule.render(section)}
    </SchemaSectionShell>
  );
}

/**
 * Renders a PageSchema through the platform render registry.
 * Walks layout zones → containers → section ids (implicit main zone when layout absent).
 * Wrappers expose stable data attributes and conservative flow classes — not DnD or editing.
 */
export function SchemaPageRenderer({
  page,
  selectedSectionId = null,
}: SchemaPageRendererProps) {
  const zones = getPageLayoutZones(page);

  return (
    <div
      className="schema-page-layout space-y-0"
      data-schema-layout-traversal="zones-containers-sections"
    >
      {zones.map((zone) => (
        <SchemaLayoutZoneShell key={zone.id} zone={zone}>
          {zone.containers.map((container) => (
            <SchemaLayoutContainerShell key={container.id} container={container}>
              {getSectionsForContainer(page, container).map((section) =>
                renderSection(section, selectedSectionId),
              )}
            </SchemaLayoutContainerShell>
          ))}
        </SchemaLayoutZoneShell>
      ))}
    </div>
  );
}
