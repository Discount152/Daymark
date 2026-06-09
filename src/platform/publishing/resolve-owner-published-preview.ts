import {
  getPublishedHomePage,
  getPublishedPageById,
  parsePublishedSnapshotPayloadJson,
  type PublishedSnapshotPayload,
} from "@/platform/publishing";
import type { PageSchema } from "@/platform/schema/page-schema";

export type OwnerPublishedSnapshotRecord = {
  id: string;
  publishedAt: Date;
  siteSchema: unknown;
  pageSchemas: unknown;
};

export type OwnerPublishedPreviewReady = {
  status: "ready";
  snapshotId: string;
  publishedAt: Date;
  payload: PublishedSnapshotPayload;
  selectedPage: PageSchema;
  selectedPageId: string;
  invalidPageMessage?: string;
};

export type OwnerPublishedPreviewInvalid = {
  status: "invalid_snapshot";
  snapshotId: string;
};

export type OwnerPublishedPreviewResolved =
  | OwnerPublishedPreviewReady
  | OwnerPublishedPreviewInvalid;

/**
 * Resolve selected page + payload from a stored snapshot row.
 * Caller must verify site ownership before loading the snapshot.
 */
export function resolveOwnerPublishedPreviewFromSnapshot(
  snapshot: OwnerPublishedSnapshotRecord,
  pageParam?: string,
): OwnerPublishedPreviewResolved {
  const payload = parsePublishedSnapshotPayloadJson(
    snapshot.siteSchema,
    snapshot.pageSchemas,
  );

  if (!payload) {
    return { status: "invalid_snapshot", snapshotId: snapshot.id };
  }

  const homePage = getPublishedHomePage(payload);
  if (!homePage) {
    return { status: "invalid_snapshot", snapshotId: snapshot.id };
  }

  const trimmedPage = pageParam?.trim();
  if (!trimmedPage) {
    return {
      status: "ready",
      snapshotId: snapshot.id,
      publishedAt: snapshot.publishedAt,
      payload,
      selectedPage: homePage,
      selectedPageId: payload.siteSchema.homePageId,
    };
  }

  const requested = getPublishedPageById(payload.pageSchemas, trimmedPage);
  if (requested) {
    return {
      status: "ready",
      snapshotId: snapshot.id,
      publishedAt: snapshot.publishedAt,
      payload,
      selectedPage: requested,
      selectedPageId: trimmedPage,
    };
  }

  return {
    status: "ready",
    snapshotId: snapshot.id,
    publishedAt: snapshot.publishedAt,
    payload,
    selectedPage: homePage,
    selectedPageId: payload.siteSchema.homePageId,
    invalidPageMessage: `Page "${trimmedPage}" is not in this published snapshot. Showing the home page instead.`,
  };
}
