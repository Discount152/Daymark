import Link from "next/link";

import { Button } from "@atlasfront/core/components/ui/button";

export type EditorSitePreviewControlProps = {
  siteSlug: string;
};

function buildSitePreviewPath(siteSlug: string): string {
  return `/sites/${encodeURIComponent(siteSlug)}`;
}

/**
 * Opens in-Daymark site preview at `/sites/[siteSlug]` (Phase 1: published snapshot).
 */
export function EditorSitePreviewControl({
  siteSlug,
}: EditorSitePreviewControlProps) {
  const previewPath = buildSitePreviewPath(siteSlug);

  return (
    <div
      className="mb-4 space-y-2 rounded-md border border-border bg-background px-3 py-3"
      role="region"
      aria-label="Site preview"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-foreground">Site preview</p>
        <Button href={previewPath} variant="outline" className="h-8 px-3 text-xs">
          Preview site
        </Button>
      </div>
      <p className="text-[10px] text-muted-foreground">
        Preview shows your latest published snapshot inside Daymark. Publish a
        snapshot to update this preview. Final hosting stays with the provider
        you choose.
      </p>
      <p className="text-[10px] text-muted-foreground">
        <Link href={previewPath} className="font-medium text-primary hover:underline">
          Open site preview
        </Link>
      </p>
    </div>
  );
}
