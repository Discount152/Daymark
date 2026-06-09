import { Container } from "@atlasfront/core/components/layout/container";
import { buildPageMetadata } from "@/lib/metadata";
import { ReadOnlyEditorShell } from "@/platform/editor/read-only-editor-shell";
import { resolvePersistedEditorPagePreview } from "@/platform/editor/persisted-editor/persisted-editor-page-preview";
import { requireSiteOwner } from "@/platform/editor/persisted-editor/require-site-owner";
import { notFound } from "next/navigation";

type PersistedEditorPageProps = {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ page?: string | string[]; section?: string | string[] }>;
};

function firstQueryParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

function buildPersistedEditorCallbackPath(
  siteId: string,
  page?: string,
  section?: string,
): string {
  const base = `/app/sites/${siteId}/editor`;
  const query = new URLSearchParams();
  if (page) {
    query.set("page", page);
  }
  if (section) {
    query.set("section", section);
  }
  const serialized = query.toString();
  return serialized ? `${base}?${serialized}` : base;
}

export async function generateMetadata({ params }: PersistedEditorPageProps) {
  const { siteId } = await params;
  return {
    ...buildPageMetadata({
      title: "Site editor",
      description:
        "Authenticated persisted editor — load, save, and publish snapshots privately; not a public website.",
      pathname: `/app/sites/${siteId}/editor`,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function PersistedEditorPage({
  params,
  searchParams,
}: PersistedEditorPageProps) {
  const { siteId } = await params;
  const query = await searchParams;
  const pageParam = firstQueryParam(query.page);
  const sectionParam = firstQueryParam(query.section);

  const callbackUrl = buildPersistedEditorCallbackPath(
    siteId,
    pageParam,
    sectionParam,
  );

  const { site } = await requireSiteOwner(siteId, callbackUrl);

  const preview = await resolvePersistedEditorPagePreview({
    siteId,
    siteRow: site,
    pageId: pageParam,
    sectionId: sectionParam,
  });

  if (!preview) {
    notFound();
  }

  const editorBasePath = `/app/sites/${siteId}/editor`;

  return (
    <Container className="py-8 sm:py-12">
      <p className="mb-4 text-xs text-muted-foreground">
        Persisted editor at{" "}
        <code className="rounded bg-surface-muted px-1">{editorBasePath}</code>{" "}
        — loads your saved Site and PageDraft records. Use Save draft in the builder
        panel to persist hero/page-hero edits. Manual save only — no autosave or
        publish.
      </p>
      <ReadOnlyEditorShell preview={preview} editorBasePath={editorBasePath} />
    </Container>
  );
}
