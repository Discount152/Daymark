import {
  countPageLayoutContainers,
  countPageLayoutZones,
  getPageLayoutZones,
} from "@/platform/schema/layout-helpers";
import { getPageLayoutFullAudit } from "@/platform/schema/layout-placement-audit";
import {
  canPlaceSectionInContainer,
  getAllowedSectionTypesForContainer,
  getPrimaryPlacementRuleForContainer,
} from "@/platform/schema/layout-placement-rules";
import {
  getResponsiveDefaultsForContainer,
  getResponsiveRuleForContainer,
} from "@/platform/schema/layout-responsive-rules";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PageLayoutDemoSummaryProps = {
  page: PageSchema;
  pageTitle: string;
};

/** Read-only layout structure, placement, and responsive constraints — not a layout editor. */
export function PageLayoutDemoSummary({
  page,
  pageTitle,
}: PageLayoutDemoSummaryProps) {
  const audit = getPageLayoutFullAudit(page);
  const { structure, placement, responsive } = audit;
  const zones = getPageLayoutZones(page);
  const sectionById = new Map(
    page.sections.map((section) => [section.id, section]),
  );

  return (
    <section
      className="rounded-lg border border-border bg-surface-muted/40 px-4 py-3 text-xs"
      aria-labelledby="page-layout-summary-heading"
    >
      <h3
        id="page-layout-summary-heading"
        className="text-sm font-medium text-foreground"
      >
        Page layout structure
      </h3>
      <p className="mt-1 text-muted-foreground">
        &quot;{pageTitle}&quot; —{" "}
        {structure.usesExplicitLayout
          ? "explicit layout zones in schema"
          : "flat sections[] with implicit main zone"}
        . Placement = what can go where; responsive = how containers behave per
        breakpoint (metadata only). Not editing, DnD, or a layout engine.
      </p>
      <p
        className="mt-2 rounded-md border border-border/80 bg-background px-3 py-2 text-[10px]"
        role="status"
      >
        Structure:{" "}
        {structure.isHealthy ? (
          <span className="text-foreground">healthy</span>
        ) : (
          <span className="text-primary">
            {structure.issues.length} structural issue
            {structure.issues.length === 1 ? "" : "s"}
          </span>
        )}
        {" · "}
        Placement:{" "}
        {placement.isPlacementValid ? (
          <span className="text-foreground">valid</span>
        ) : (
          <span className="text-primary">
            {placement.issues.length} placement warning
            {placement.issues.length === 1 ? "" : "s"}
          </span>
        )}
        {" · "}
        Responsive:{" "}
        {responsive.isResponsiveValid ? (
          <span className="text-foreground">valid</span>
        ) : (
          <span className="text-primary">
            {responsive.issues.length} responsive warning
            {responsive.issues.length === 1 ? "" : "s"}
          </span>
        )}
        {" · "}
        {structure.zoneCount} zone{structure.zoneCount === 1 ? "" : "s"},{" "}
        {structure.containerCount} container
        {structure.containerCount === 1 ? "" : "s"},{" "}
        {page.sections.length} flat section
        {page.sections.length === 1 ? "" : "s"} (rendering always proceeds).
      </p>
      {audit.warnings.length > 0 ? (
        <ul className="mt-2 space-y-1 rounded-md border border-dashed border-primary/40 bg-background px-3 py-2">
          {audit.warnings.map((warning) => (
            <li key={warning} className="text-[10px] text-muted-foreground">
              {warning}
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="mt-3 space-y-2">
        {zones.map((zone) => (
          <li
            key={zone.id}
            className="rounded-md border border-border/80 bg-background px-3 py-2"
          >
            <p className="font-medium text-foreground">
              {zone.label}{" "}
              <span className="font-normal text-muted-foreground">
                ({zone.type})
              </span>
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">
              {zone.id}
              {zone.settings?.maxWidth
                ? ` · maxWidth ${zone.settings.maxWidth}`
                : ""}
              {zone.settings?.spacing
                ? ` · spacing ${zone.settings.spacing}`
                : ""}
            </p>
            <ul className="mt-2 space-y-2 pl-2">
              {zone.containers.map((container) => {
                const rule = getPrimaryPlacementRuleForContainer(zone, container);
                const responsiveRule = getResponsiveRuleForContainer(container);
                const responsiveDefaults =
                  getResponsiveDefaultsForContainer(container);
                const allowedTypes = getAllowedSectionTypesForContainer(
                  zone,
                  container,
                );
                const resolved = container.sectionIds.map((id) => ({
                  id,
                  section: sectionById.get(id),
                }));
                const missing = resolved.filter((entry) => !entry.section);
                const placementChecks = resolved.flatMap((entry) => {
                  if (!entry.section) {
                    return [];
                  }
                  return [
                    {
                      id: entry.id,
                      type: entry.section.type,
                      check: canPlaceSectionInContainer(
                        zone,
                        container,
                        entry.section.type,
                      ),
                    },
                  ];
                });
                const invalidPlacement = placementChecks.filter(
                  (entry) => !entry.check.allowed,
                );

                return (
                  <li key={container.id}>
                    <p className="text-foreground">
                      {container.label ?? container.id}{" "}
                      <span className="text-muted-foreground">
                        — {container.type}
                      </span>
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      {container.id}
                      {rule
                        ? ` · rule ${rule.id}`
                        : " · no placement rule"}
                    </p>
                    {rule ? (
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Allowed section types:{" "}
                        {allowedTypes.length > 0
                          ? allowedTypes.join(", ")
                          : container.type === "freeform-placeholder"
                            ? "(none — reserved)"
                            : "(see rule)"}
                        {" · "}
                        Future flags: reorder=
                        {String(rule.allowReorder ?? false)}, moveIn=
                        {String(rule.allowMoveIn ?? false)}, moveOut=
                        {String(rule.allowMoveOut ?? false)}
                      </p>
                    ) : null}
                    {responsiveRule ? (
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Responsive rule: {responsiveRule.id}
                        {responsiveDefaults.length > 0
                          ? ` — ${responsiveDefaults
                              .map(
                                (behavior) =>
                                  `${behavior.breakpoint}: cols=${behavior.columns ?? 1}, stack=${String(behavior.stack ?? true)}, gap=${behavior.gap ?? "normal"}`,
                              )
                              .join("; ")}`
                          : ""}
                      </p>
                    ) : (
                      <p className="mt-1 text-[10px] text-primary">
                        No responsive rule for container type.
                      </p>
                    )}
                    {container.type === "freeform-placeholder" ? (
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Reserved — not active freeform canvas or responsive editor.
                      </p>
                    ) : null}
                    <p className="mt-1 text-muted-foreground">
                      Section ids ({container.sectionIds.length}):{" "}
                      {container.sectionIds.length > 0
                        ? container.sectionIds.join(", ")
                        : "(none)"}
                    </p>
                    {missing.length > 0 ? (
                      <p className="mt-1 text-[10px] text-primary">
                        Missing from page.sections:{" "}
                        {missing.map((entry) => entry.id).join(", ")}
                      </p>
                    ) : null}
                    {invalidPlacement.length > 0 ? (
                      <p className="mt-1 text-[10px] text-primary">
                        Placement-invalid:{" "}
                        {invalidPlacement
                          .map(
                            (entry) =>
                              `${entry.id} (${entry.type}: ${entry.check.reason ?? "not allowed"})`,
                          )
                          .join("; ")}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] text-muted-foreground">
        Renderer uses zone → container → section traversal. Builder panel order
        follows flat{" "}
        <code className="rounded bg-background px-1">page.sections[]</code>.
      </p>
      <p className="mt-1 text-[10px] text-muted-foreground">
        Totals: {countPageLayoutZones(page)} zone
        {countPageLayoutZones(page) === 1 ? "" : "s"},{" "}
        {countPageLayoutContainers(page)} container
        {countPageLayoutContainers(page) === 1 ? "" : "s"}.
      </p>
    </section>
  );
}
