import { Container } from "@atlasfront/core/components/layout/container";
import { BuilderMetadataDemoSummary } from "@/platform/builder/builder-metadata-demo-summary";
import { BuilderPagePanelModels } from "@/platform/builder/panel/builder-page-panel-models";
import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import { resolveSchemaDemoPagePreview } from "@/platform/schema/defaults/schema-demo-page-preview";
import { PageLayoutDemoSummary } from "@/platform/schema/defaults/page-layout-demo-summary";
import { SchemaDefaultsDemoSummary } from "@/platform/schema/defaults/schema-defaults-demo-summary";
import { SiteSchemaDemoSummary } from "@/platform/schema/defaults/site-schema-demo-summary";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold with read-only site preview shell, multi-page schema preview, and builder metadata.",
    pathname: "/platform/schema-demo",
  }),
  robots: { index: false, follow: false },
};

type PlatformSchemaDemoPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function PlatformSchemaDemoPage({
  searchParams,
}: PlatformSchemaDemoPageProps) {
  const params = await searchParams;
  const rawPage = params.page;
  const pageParam = Array.isArray(rawPage) ? rawPage[0] : rawPage;

  const preview = resolveSchemaDemoPagePreview(pageParam);
  const registered = listPairedPlatformModuleTypes();

  return (
    <>
      <Container className="py-12 sm:py-16">
        <header className="max-w-3xl space-y-4 rounded-xl border border-dashed border-border bg-surface-muted/60 p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Platform scaffold — Sprint 125
          </p>
          <h1 className="text-2xl font-semibold text-foreground">
            Schema preview + layout constraints demo
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Developer reference: layout zones, placement rules, responsive breakpoint
            defaults (read-only), and combined layout audit. Not the visual editor,
            drag-and-drop, or a customer launch surface.
          </p>
          <p className="text-xs text-muted-foreground">
            Paired render + builder types:{" "}
            {registered.join(", ") || "(none)"}. Route excluded from sitemap.
          </p>
          <details className="rounded-lg border border-border bg-background text-sm">
            <summary className="cursor-pointer px-4 py-3 font-medium text-foreground">
              Seed &amp; metadata reference (read-only)
            </summary>
            <div className="space-y-4 border-t border-border px-4 py-4">
              <SiteSchemaDemoSummary />
              <SchemaDefaultsDemoSummary />
              <BuilderMetadataDemoSummary />
            </div>
          </details>
          <details className="rounded-lg border border-border bg-background text-sm">
            <summary className="cursor-pointer px-4 py-3 font-medium text-foreground">
              Page layout structure (read-only)
            </summary>
            <div className="border-t border-border px-4 py-4">
              <PageLayoutDemoSummary
                page={preview.page}
                pageTitle={preview.page.title}
              />
            </div>
          </details>
          <details className="rounded-lg border border-border bg-background text-sm" open>
            <summary className="cursor-pointer px-4 py-3 font-medium text-foreground">
              Builder panel model — selected page sections
            </summary>
            <div className="border-t border-border px-4 py-4">
              <BuilderPagePanelModels
                page={preview.page}
                pageTitle={preview.page.title}
              />
            </div>
          </details>
        </header>
      </Container>

      <SchemaPreviewShell
        site={preview.site}
        selectedPage={preview.page}
        selectedPageId={preview.selectedPageId}
        invalidPageMessage={preview.invalidPageMessage}
      >
        <SchemaPageRenderer page={preview.page} />
      </SchemaPreviewShell>
    </>
  );
}
