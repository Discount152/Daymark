import type { ReactNode } from "react";
import { SchemaDemoPageNav } from "@/platform/schema/defaults/schema-demo-page-nav";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type SchemaPreviewShellProps = {
  site: SiteSchema;
  selectedPage: PageSchema;
  selectedPageId: string;
  invalidPageMessage?: string;
  children: ReactNode;
  /** Override page nav links (e.g. `/platform/editor`). */
  pageNavBasePath?: string;
  /** When false, hides seed page nav (editor shell uses left tree). Default true. */
  showPageNav?: boolean;
  chromeLabel?: string;
  chromeDescription?: string;
};

/**
 * Read-only site preview chrome for schema demo routes (Sprint 118).
 * Not a builder shell, dashboard, or published site layout.
 */
export function SchemaPreviewShell({
  site,
  selectedPage,
  selectedPageId,
  invalidPageMessage,
  children,
  pageNavBasePath,
  showPageNav = true,
  chromeLabel = "Schema preview scaffold",
  chromeDescription = "Read-only preview of schema-rendered pages from site seed data. No editor controls, persistence, generated routes, or publishing.",
}: SchemaPreviewShellProps) {
  return (
    <div
      className="border-y border-border bg-background"
      data-schema-preview-shell="true"
    >
      <div className="border-b border-border bg-surface-muted/50">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              {chromeLabel}
            </p>
            <h2 className="text-2xl font-semibold text-foreground">{site.name}</h2>
            {site.description ? (
              <p className="max-w-3xl text-sm text-muted-foreground">
                {site.description}
              </p>
            ) : null}
            <p className="text-xs text-muted-foreground">{chromeDescription}</p>
          </div>

          {invalidPageMessage ? (
            <p
              className="rounded-lg border border-dashed border-border bg-background px-4 py-3 text-sm text-muted-foreground"
              role="status"
            >
              {invalidPageMessage}
            </p>
          ) : null}

          <div className="rounded-lg border border-border bg-background px-4 py-3">
            <p className="text-xs font-medium text-muted-foreground">
              Previewing page
            </p>
            <p className="text-lg font-semibold text-foreground">
              {selectedPage.title}
            </p>
            <p className="text-xs text-muted-foreground">
              Page id:{" "}
              <code className="text-foreground">{selectedPageId}</code>
              {" · "}
              Slug seed:{" "}
              <code className="text-foreground">{selectedPage.slug}</code>
              {" · "}
              {selectedPage.sections.length} section
              {selectedPage.sections.length === 1 ? "" : "s"}
            </p>
          </div>

          {showPageNav ? (
            <SchemaDemoPageNav
              site={site}
              selectedPageId={selectedPageId}
              basePath={pageNavBasePath}
            />
          ) : null}
        </div>
      </div>

      <div className="schema-preview-shell-content">{children}</div>
    </div>
  );
}
