import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  collectDraftSaveContentWarnings,
  type DraftValidationWarning,
} from "@/platform/editor/persisted-editor/draft-save-content-warnings";
import {
  parsePageSchemaJson,
  parseSiteSchemaJson,
} from "@/platform/editor/persisted-editor/persisted-editor-schema-guards";
import type { Prisma } from "@prisma/client";

type DraftSaveRouteParams = {
  params: Promise<{ siteId: string; pageId: string }>;
};

type SavePageDraftRequestBody = {
  pageSchema?: unknown;
  clientLastKnownSavedAt?: unknown;
};

function draftSaveError(status: number, code: string, message: string) {
  return Response.json(
    {
      status: "error",
      code,
      message,
    },
    { status },
  );
}

function sitePageNotFound() {
  return draftSaveError(
    404,
    "not_found",
    "Draft page not found.",
  );
}

export async function PUT(
  request: Request,
  { params }: DraftSaveRouteParams,
) {
  const session = await auth();

  if (!session?.user?.id) {
    return draftSaveError(
      401,
      "unauthenticated",
      "You must be signed in to save this draft.",
    );
  }

  const { siteId, pageId } = await params;

  const site = await prisma.site.findFirst({
    where: {
      id: siteId,
      ownerUserId: session.user.id,
    },
    select: {
      id: true,
      ownerUserId: true,
      siteSchema: true,
    },
  });

  if (!site) {
    return sitePageNotFound();
  }

  const siteSchema = parseSiteSchemaJson(site.siteSchema);
  if (!siteSchema) {
    return sitePageNotFound();
  }

  const pageInSite = siteSchema.pages.some((page) => page.id === pageId);
  if (!pageInSite) {
    return sitePageNotFound();
  }

  const draft = await prisma.pageDraft.findUnique({
    where: {
      siteId_pageId: {
        siteId,
        pageId,
      },
    },
  });

  if (!draft) {
    return sitePageNotFound();
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return draftSaveError(
      400,
      "invalid_payload",
      "Request body must be valid JSON.",
    );
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return draftSaveError(
      400,
      "invalid_payload",
      "Request body must be a JSON object.",
    );
  }

  const record = body as SavePageDraftRequestBody;

  if (record.pageSchema === undefined) {
    return draftSaveError(
      400,
      "invalid_payload",
      "pageSchema is required.",
    );
  }

  // Accepted for future conflict detection — not enforced in v1.
  if (record.clientLastKnownSavedAt !== undefined) {
    void record.clientLastKnownSavedAt;
  }

  const validatedPageSchema = parsePageSchemaJson(record.pageSchema);
  if (!validatedPageSchema) {
    return draftSaveError(
      400,
      "invalid_payload",
      "pageSchema must be a valid PageSchema object.",
    );
  }

  if (validatedPageSchema.id !== pageId) {
    return draftSaveError(
      400,
      "invalid_payload",
      "pageSchema.id must match the pageId in the URL.",
    );
  }

  const warnings: DraftValidationWarning[] =
    collectDraftSaveContentWarnings(validatedPageSchema);

  const savedAt = new Date();

  const updatedDraft = await prisma.pageDraft.update({
    where: {
      siteId_pageId: {
        siteId,
        pageId,
      },
    },
    data: {
      pageSchema: validatedPageSchema as unknown as Prisma.InputJsonValue,
      lastSavedAt: savedAt,
      updatedByUserId: session.user.id,
    },
    select: {
      pageId: true,
      lastSavedAt: true,
      updatedByUserId: true,
    },
  });

  if (!updatedDraft.lastSavedAt || !updatedDraft.updatedByUserId) {
    return draftSaveError(
      500,
      "server_error",
      "Draft was saved but response metadata is incomplete.",
    );
  }

  return Response.json({
    status: "saved",
    pageId: updatedDraft.pageId,
    lastSavedAt: updatedDraft.lastSavedAt.toISOString(),
    updatedByUserId: updatedDraft.updatedByUserId,
    ...(warnings.length > 0 ? { warnings } : {}),
  });
}
