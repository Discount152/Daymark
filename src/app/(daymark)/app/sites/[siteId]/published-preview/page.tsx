import type React from "react";

import { Container } from "@atlasfront/core/components/layout/container";
import { prisma } from "@/lib/prisma";
import { buildPageMetadata } from "@/lib/metadata";
import { requireSiteOwner } from "@/platform/editor/persisted-editor/require-site-owner";
import {
  OwnerPublishedPreviewEmptyState,
  OwnerPublishedPreviewErrorState,
  OwnerPublishedPreviewShell,
} from "@/platform/publishing/owner-published-preview-shell";
import { resolveOwnerPublishedPreviewFromSnapshot } from "@/platform/publishing/resolve-owner-published-preview";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";

type OwnerPublishedPreviewPageProps = {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

function firstQueryParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

function buildPublishedPreviewCallbackPath(
  siteId: string,
  page?: string,
): string {
  const base = `/app/sites/${siteId}/published-preview`;
  if (!page) {
    return base;
  }
  const query = new URLSearchParams({ page });
  return `${base}?${query.toString()}`;
}

export async function generateMetadata({ params }: OwnerPublishedPreviewPageProps) {
  const { siteId } = await params;
  return {
    ...buildPageMetadata({
      title: "Published preview",
      description:
        "Private owner preview of the latest published snapshot and site preview inside Daymark.",
      pathname: `/app/sites/${siteId}/published-preview`,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function OwnerPublishedPreviewPage({
  params,
  searchParams,
}: OwnerPublishedPreviewPageProps) {
  const { siteId } = await params;
  const query = await searchParams;
  const pageParam = firstQueryParam(query.page);

  const callbackUrl = buildPublishedPreviewCallbackPath(siteId, pageParam);

  const { site: siteRow } = await requireSiteOwner(siteId, callbackUrl);

  const snapshot = await prisma.publishedSnapshot.findFirst({
    where: { siteId },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      publishedAt: true,
      siteSchema: true,
      pageSchemas: true,
    },
  });

  const previewBasePath = `/app/sites/${siteId}/published-preview`;

  let previewContent: React.ReactNode;

  if (!snapshot) {
    previewContent = <OwnerPublishedPreviewEmptyState siteId={siteId} />;
  } else {
    const resolved = resolveOwnerPublishedPreviewFromSnapshot(
      snapshot,
      pageParam,
    );

    if (resolved.status === "invalid_snapshot") {
      previewContent = (
        <OwnerPublishedPreviewErrorState
          siteId={siteId}
          snapshotId={resolved.snapshotId}
        />
      );
    } else {
      previewContent = (
        <OwnerPublishedPreviewShell
          siteId={siteId}
          siteSlug={siteRow.slug}
          site={resolved.payload.siteSchema}
          selectedPage={resolved.selectedPage}
          selectedPageId={resolved.selectedPageId}
          previewBasePath={previewBasePath}
          publishedAt={resolved.publishedAt}
          snapshotId={resolved.snapshotId}
          invalidPageMessage={resolved.invalidPageMessage}
        >
          <SchemaPageRenderer page={resolved.selectedPage} />
        </OwnerPublishedPreviewShell>
      );
    }
  }

  return (
    <Container className="py-8 sm:py-12">
      <p className="mb-4 text-xs text-muted-foreground">
        Owner published preview at{" "}
        <code className="rounded bg-surface-muted px-1">{previewBasePath}</code>{" "}
        — renders the latest published snapshot. Also available as site preview
        inside Daymark at{" "}
        <code className="text-foreground">/sites/{siteRow.slug}</code> when
        published.
      </p>
      {previewContent}
    </Container>
  );
}
