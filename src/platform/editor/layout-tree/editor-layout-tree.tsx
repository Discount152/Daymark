"use client";

import { cn } from "@atlasfront/core/lib/cn";
import { GuardedEditorLink } from "@/platform/editor/editing/guarded-editor-link";
import type { EditorLayoutTreeModel } from "@/platform/editor/layout-tree/editor-layout-tree-model";

export type EditorLayoutTreeProps = {
  tree: EditorLayoutTreeModel;
};

function WarningBadge({ count, label }: { count: number; label: string }) {
  if (count === 0) {
    return null;
  }
  return (
    <span
      className="ml-1 inline-flex rounded border border-primary/30 bg-primary/10 px-1 py-0.5 text-[9px] font-medium text-primary"
      title={`${count} ${label} warning${count === 1 ? "" : "s"}`}
    >
      {count}
    </span>
  );
}

function PageAuditStatus({ audit }: { audit: EditorLayoutTreeModel["pageAudit"] }) {
  if (audit.isHealthy) {
    return (
      <p className="text-[10px] text-muted-foreground" role="status">
        Layout audit: healthy
      </p>
    );
  }

  return (
    <p className="text-[10px] text-muted-foreground" role="status">
      Layout audit:{" "}
      {audit.structureIssueCount > 0 ? (
        <span>
          structure {audit.structureIssueCount}
        </span>
      ) : null}
      {audit.structureIssueCount > 0 && audit.placementIssueCount > 0
        ? " · "
        : null}
      {audit.placementIssueCount > 0 ? (
        <span>
          placement {audit.placementIssueCount}
        </span>
      ) : null}
      {(audit.structureIssueCount > 0 || audit.placementIssueCount > 0) &&
      audit.responsiveIssueCount > 0
        ? " · "
        : null}
      {audit.responsiveIssueCount > 0 ? (
        <span>
          responsive {audit.responsiveIssueCount}
        </span>
      ) : null}
    </p>
  );
}

/**
 * Read-only site → pages → zones → containers → sections tree.
 * Page links use `?page=` only — no section selection, DnD, or editing.
 */
export function EditorLayoutTree({ tree }: EditorLayoutTreeProps) {
  return (
    <nav
      className="space-y-4 text-xs"
      aria-label="Editor layout tree"
      data-editor-layout-tree="read-only"
    >
      <header className="space-y-1 border-b border-border pb-3">
        <p className="font-medium text-foreground">Layout tree</p>
        <p className="text-[10px] text-muted-foreground">
          Read-only · Static seed · Section links use <code>?section=</code>
        </p>
        <p className="font-medium text-foreground">{tree.siteName}</p>
        <p className="font-mono text-[10px] text-muted-foreground">
          {tree.siteId}
        </p>
      </header>

      <section aria-labelledby="editor-tree-pages-heading">
        <h3
          id="editor-tree-pages-heading"
          className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"
        >
          Pages
        </h3>
        <ul className="space-y-1">
          {tree.pages.map((page) => (
            <li key={page.id}>
              <GuardedEditorLink
                href={page.href}
                className={cn(
                  "block rounded-md border px-2 py-1.5 transition-colors",
                  page.isSelected
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:bg-surface-muted/50 hover:text-foreground",
                )}
                aria-current={page.isSelected ? "page" : undefined}
              >
                <span className="font-medium">{page.title}</span>
                <span className="mt-0.5 block font-mono text-[10px] opacity-80">
                  {page.id}
                </span>
              </GuardedEditorLink>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="editor-tree-layout-heading">
        <h3
          id="editor-tree-layout-heading"
          className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"
        >
          Layout — {tree.selectedPageTitle}
        </h3>
        <PageAuditStatus audit={tree.pageAudit} />
        <ul className="mt-2 space-y-3">
          {tree.zones.map((zone) => (
            <li key={zone.id} className="rounded-md border border-border/80 p-2">
              <p className="font-medium text-foreground">
                Zone: {zone.label ?? zone.id}
                <WarningBadge count={zone.warningCount} label="zone" />
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                {zone.type} · {zone.id}
              </p>
              <ul className="mt-2 space-y-2 border-l border-border pl-2">
                {zone.containers.map((container) => (
                  <li key={container.id}>
                    <p className="font-medium text-foreground">
                      {container.label ?? container.id}
                      <WarningBadge
                        count={container.warningCount}
                        label="container"
                      />
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      {container.type} · {container.id}
                    </p>
                    <ul className="mt-1 space-y-1 border-l border-border/60 pl-2">
                      {container.sections.length === 0 ? (
                        <li className="text-[10px] italic text-muted-foreground">
                          No sections
                        </li>
                      ) : (
                        container.sections.map((section) => (
                          <li key={section.id}>
                            <GuardedEditorLink
                              href={section.href}
                              className={cn(
                                "block rounded px-1.5 py-1 transition-colors",
                                section.isSelected
                                  ? "border border-primary bg-primary/10"
                                  : "bg-surface-muted/40 hover:bg-surface-muted/70",
                              )}
                              aria-current={section.isSelected ? "true" : undefined}
                            >
                              <p className="text-foreground">
                                {section.label}
                                <WarningBadge
                                  count={section.warningCount}
                                  label="section"
                                />
                              </p>
                              <p className="font-mono text-[10px] text-muted-foreground">
                                {section.type} · {section.id}
                                {section.metadataStatus === "missing-metadata" ? (
                                  <span className="text-primary">
                                    {" "}
                                    · no builder metadata
                                  </span>
                                ) : null}
                              </p>
                            </GuardedEditorLink>
                          </li>
                        ))
                      )}
                    </ul>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </nav>
  );
}
