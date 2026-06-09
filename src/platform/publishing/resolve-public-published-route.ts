import { SiteStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import {
  getPublishedHomePage,
  getPublishedNavigationPages,
  getPublishedPageBySlug,
  parsePublishedSnapshotPayloadJson,
  type PublishedSnapshotPayload,
} from "@/platform/publishing";
import { normalizeSiteSlug } from "@/platform/sites/site-slug";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PublicPublishedSnapshotRecord = {
  publishedAt: Date;
  siteSchema: unknown;
  pageSchemas: unknown;
};

export type PublicPublishedRouteReady = {
  status: "ok";
  siteSlug: string;
  selectedPage: PageSchema;
  payload: PublishedSnapshotPayload;
  navigationPages: PageSchema[];
  publishedAt: Date;
  homePageId: string;
};

export type PublicPublishedRouteResult =
  | PublicPublishedRouteReady
  | { status: "not_found" };

/**
 * Resolve a public page from a stored snapshot row (no DB).
 * Returns `not_found` when snapshot JSON or requested page is unavailable.
 */
export function resolvePublicPublishedRouteFromSnapshot(
  snapshot: PublicPublishedSnapshotRecord,
  siteSlug: string,
  pageSlug?: string,
): PublicPublishedRouteResult {
  const payload = parsePublishedSnapshotPayloadJson(
    snapshot.siteSchema,
    snapshot.pageSchemas,
  );

  if (!payload) {
    return { status: "not_found" };
  }

  const homePage = getPublishedHomePage(payload);
  if (!homePage) {
    return { status: "not_found" };
  }

  const navigationPages = getPublishedNavigationPages(payload);
  const trimmedSlug = pageSlug?.trim();

  if (!trimmedSlug) {
    return {
      status: "ok",
      siteSlug,
      selectedPage: homePage,
      payload,
      navigationPages,
      publishedAt: snapshot.publishedAt,
      homePageId: payload.siteSchema.homePageId,
    };
  }

  if (trimmedSlug === homePage.slug.trim()) {
    return {
      status: "ok",
      siteSlug,
      selectedPage: homePage,
      payload,
      navigationPages,
      publishedAt: snapshot.publishedAt,
      homePageId: payload.siteSchema.homePageId,
    };
  }

  const requested = getPublishedPageBySlug(payload, trimmedSlug);
  if (!requested) {
    return { status: "not_found" };
  }

  return {
    status: "ok",
    siteSlug,
    selectedPage: requested,
    payload,
    navigationPages,
    publishedAt: snapshot.publishedAt,
    homePageId: payload.siteSchema.homePageId,
  };
}

/** Whether `[pageSlug]` matches the snapshot home page slug (caller may redirect to site root). */
export function isPublicHomePageSlug(
  payload: PublishedSnapshotPayload,
  pageSlug: string,
): boolean {
  const homePage = getPublishedHomePage(payload);
  if (!homePage) {
    return false;
  }
  return homePage.slug.trim() === pageSlug.trim();
}

/**
 * Load latest published snapshot for a public site slug.
 * Requires `Site.status = PUBLISHED` and valid snapshot payload.
 */
export async function loadPublicPublishedRoute(
  siteSlugInput: string,
  pageSlug?: string,
): Promise<PublicPublishedRouteResult> {
  const siteSlug = normalizeSiteSlug(siteSlugInput);

  const site = await prisma.site.findUnique({
    where: { slug: siteSlug },
    select: { id: true, status: true, slug: true },
  });

  if (!site || site.status !== SiteStatus.PUBLISHED) {
    return { status: "not_found" };
  }

  const snapshot = await prisma.publishedSnapshot.findFirst({
    where: { siteId: site.id },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    select: {
      publishedAt: true,
      siteSchema: true,
      pageSchemas: true,
    },
  });

  if (!snapshot) {
    return { status: "not_found" };
  }

  return resolvePublicPublishedRouteFromSnapshot(snapshot, site.slug, pageSlug);
}
