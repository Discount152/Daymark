import {
  parsePageSchemaJson,
  parseSiteSchemaJson,
} from "@/platform/editor/persisted-editor/persisted-editor-schema-guards";
import type { PageSchema } from "@/platform/schema/page-schema";

import type {
  PublishedPageSchemaMap,
  PublishedSnapshotPayload,
} from "@/platform/publishing/published-snapshot-payload";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Parse `PublishedSnapshot.pageSchemas` JSON into a typed page map. */
export function parsePublishedPageSchemasJson(json: unknown): PublishedPageSchemaMap | null {
  if (!isRecord(json)) {
    return null;
  }

  const pageSchemas: PublishedPageSchemaMap = {};
  for (const [pageId, value] of Object.entries(json)) {
    const parsed = parsePageSchemaJson(value);
    if (!parsed || parsed.id !== pageId) {
      return null;
    }
    pageSchemas[pageId] = parsed;
  }

  return pageSchemas;
}

/** Parse `PublishedSnapshot.siteSchema` + `pageSchemas` JSON into a typed payload. */
export function parsePublishedSnapshotPayloadJson(
  siteSchemaJson: unknown,
  pageSchemasJson: unknown,
): PublishedSnapshotPayload | null {
  const siteSchema = parseSiteSchemaJson(siteSchemaJson);
  const pageSchemas = parsePublishedPageSchemasJson(pageSchemasJson);
  if (!siteSchema || !pageSchemas) {
    return null;
  }

  const homePage = pageSchemas[siteSchema.homePageId];
  if (!homePage) {
    return null;
  }

  for (const pageStub of siteSchema.pages) {
    if (!pageSchemas[pageStub.id]) {
      return null;
    }
  }

  return { siteSchema, pageSchemas };
}

/** List all published pages in site schema order. */
export function listPublishedPagesInSiteOrder(
  payload: PublishedSnapshotPayload,
): PageSchema[] {
  return payload.siteSchema.pages
    .map((stub) => payload.pageSchemas[stub.id])
    .filter((page): page is PageSchema => page !== undefined);
}
