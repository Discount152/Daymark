import Link from "next/link";
import type { ReactNode } from "react";

import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type OwnerPublishedPreviewShellProps = {
  siteId: string;
  siteSlug: string;
  site: SiteSchema;
  selectedPage: PageSchema;
  selectedPageId: string;
  previewBasePath: string;
  publishedAt: Date;
  snapshotId: string;
  invalidPageMessage?: string;
  children: ReactNode;
};

function formatPublishedAt(date: Date): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/**
 * Private owner chrome around published snapshot rendering — not a public site layout.
 */
export function OwnerPublishedPreviewShell({
  siteId,
  siteSlug,
  site,
  selectedPage,
  selectedPageId,
  previewBasePath,
  publishedAt,
  snapshotId,
  invalidPageMessage,
  children,
}: OwnerPublishedPreviewShellProps) {
  const editorPath = `/app/sites/${siteId}/editor`;
  const sitePreviewPath = `/sites/${encodeURIComponent(siteSlug)}`;

  return (
    <div data-owner-published-preview-shell="true" className="space-y-4">
      <div
        className="rounded-lg border border-border bg-surface-muted/40 px-4 py-3 text-sm text-muted-foreground"
        role="status"
      >
        <p>
          <span className="font-medium text-foreground">Private owner preview.</span>{" "}
          This shows your latest published snapshot. You can also open your site
          preview inside Daymark.
        </p>
        <p className="mt-1 text-xs">
          Last published: {formatPublishedAt(publishedAt)} · Snapshot{" "}
          <code className="text-foreground">{snapshotId}</code>
        </p>
        <p className="mt-2 text-xs">
          <Link href={editorPath} className="font-medium text-primary hover:underline">
            Back to editor
          </Link>
          {" · "}
          <Link
            href={sitePreviewPath}
            className="font-medium text-primary hover:underline"
          >
            Preview site
          </Link>
        </p>
      </div>

      <SchemaPreviewShell
        site={site}
        selectedPage={selectedPage}
        selectedPageId={selectedPageId}
        invalidPageMessage={invalidPageMessage}
        pageNavBasePath={previewBasePath}
        showPageNav
        chromeLabel="Published preview · Owner preview"
        chromeDescription="Read-only render from your latest published snapshot. No editor controls or draft saves."
      >
        {children}
      </SchemaPreviewShell>
    </div>
  );
}

export type OwnerPublishedPreviewEmptyStateProps = {
  siteId: string;
};

export function OwnerPublishedPreviewEmptyState({
  siteId,
}: OwnerPublishedPreviewEmptyStateProps) {
  const editorPath = `/app/sites/${siteId}/editor`;

  return (
    <div
      className="rounded-lg border border-dashed border-border bg-surface-muted/30 px-6 py-8 text-center"
      role="status"
    >
      <h2 className="text-lg font-semibold text-foreground">
        No published snapshot yet
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Publish a snapshot in the editor to see your private preview and site
        preview inside Daymark here.
      </p>
      <p className="mt-4 text-sm">
        <Link href={editorPath} className="font-medium text-primary hover:underline">
          Open editor
        </Link>
      </p>
    </div>
  );
}

export type OwnerPublishedPreviewErrorStateProps = {
  siteId: string;
  snapshotId: string;
  message?: string;
};

export function OwnerPublishedPreviewErrorState({
  siteId,
  snapshotId,
  message = "Published snapshot could not be loaded.",
}: OwnerPublishedPreviewErrorStateProps) {
  const editorPath = `/app/sites/${siteId}/editor`;

  return (
    <div
      className="rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-8 text-center"
      role="alert"
    >
      <h2 className="text-lg font-semibold text-foreground">
        Published snapshot unavailable
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {message} Snapshot{" "}
        <code className="text-foreground">{snapshotId}</code> was not rendered.
        Your drafts were not changed.
      </p>
      <p className="mt-4 text-sm">
        <Link href={editorPath} className="font-medium text-primary hover:underline">
          Back to editor
        </Link>
      </p>
    </div>
  );
}
