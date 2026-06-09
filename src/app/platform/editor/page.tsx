import { Container } from "@atlasfront/core/components/layout/container";
import { ReadOnlyEditorShell } from "@/platform/editor/read-only-editor-shell";
import { resolveEditorShellPagePreview } from "@/platform/editor/editor-shell-page-preview";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Editor shell",
    description:
      "Atlas editor shell with layout tree, section selection, local hero/page-hero draft scaffold, and builder panels. Not saved — no publish or persistence.",
    pathname: "/platform/editor",
  }),
  robots: { index: false, follow: false },
};

type PlatformEditorPageProps = {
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

export default async function PlatformEditorPage({
  searchParams,
}: PlatformEditorPageProps) {
  const params = await searchParams;
  const pageParam = firstQueryParam(params.page);
  const sectionParam = firstQueryParam(params.section);

  const preview = resolveEditorShellPagePreview(pageParam, sectionParam);

  return (
    <Container className="py-8 sm:py-12">
      <p className="mb-4 text-xs text-muted-foreground">
        Product workspace scaffold at{" "}
        <code className="rounded bg-surface-muted px-1">/platform/editor</code>{" "}
        (layout tree, <code>?section=</code> selection, temporary local hero/page-hero
        draft editing — not saved; no publish or persistence).
        For primitive proofs use{" "}
        <a
          href="/platform/schema-demo"
          className="text-primary underline-offset-2 hover:underline"
        >
          /platform/schema-demo
        </a>
        .
      </p>
      <ReadOnlyEditorShell preview={preview} />
    </Container>
  );
}
