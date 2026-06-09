import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  validatePublishReadiness,
  type PublishValidationIssue,
} from "@/platform/publishing";
import type { Prisma } from "@prisma/client";

type PublishRouteParams = {
  params: Promise<{ siteId: string }>;
};

function publishError(status: number, code: string, message: string) {
  return Response.json(
    {
      status: "error",
      code,
      message,
    },
    { status },
  );
}

function siteNotFound() {
  return publishError(404, "not_found", "Site not found.");
}

function maxDraftUpdatedAt(
  drafts: readonly { updatedAt: Date }[],
): Date | null {
  if (drafts.length === 0) {
    return null;
  }

  return drafts.reduce(
    (max, draft) => (draft.updatedAt > max ? draft.updatedAt : max),
    drafts[0].updatedAt,
  );
}

export async function POST(
  _request: Request,
  { params }: PublishRouteParams,
) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return publishError(
      401,
      "unauthenticated",
      "You must be signed in to publish this site.",
    );
  }

  const { siteId } = await params;

  const site = await prisma.site.findFirst({
    where: {
      id: siteId,
      ownerUserId: session.user.id,
    },
    select: {
      id: true,
      ownerUserId: true,
      status: true,
      homePageId: true,
      siteSchema: true,
    },
  });

  if (!site) {
    return siteNotFound();
  }

  const pageDrafts = await prisma.pageDraft.findMany({
    where: { siteId: site.id },
    select: {
      pageId: true,
      pageSchema: true,
      updatedAt: true,
    },
  });

  const validation = validatePublishReadiness({
    siteId: site.id,
    siteStatus: site.status,
    homePageId: site.homePageId,
    siteSchema: site.siteSchema,
    pageDrafts: pageDrafts.map((draft) => ({
      pageId: draft.pageId,
      pageSchema: draft.pageSchema,
      updatedAt: draft.updatedAt,
    })),
  });

  if (!validation.canPublish || !validation.payload) {
    return Response.json(
      {
        status: "validation_failed",
        canPublish: false,
        issues: validation.issues,
      },
      { status: 422 },
    );
  }

  const payload = validation.payload;
  const sourceDraftUpdatedAt = maxDraftUpdatedAt(pageDrafts);
  const warnings: PublishValidationIssue[] = validation.issues.filter(
    (issue) => issue.severity === "warning",
  );

  try {
    const snapshot = await prisma.$transaction(async (tx) => {
      const created = await tx.publishedSnapshot.create({
        data: {
          siteId: site.id,
          siteSchema: payload.siteSchema as unknown as Prisma.InputJsonValue,
          pageSchemas: payload.pageSchemas as unknown as Prisma.InputJsonValue,
          publishedByUserId: userId,
          sourceDraftUpdatedAt,
        },
      });

      await tx.site.update({
        where: { id: site.id },
        data: { status: "PUBLISHED" },
      });

      return created;
    });

    return Response.json({
      status: "published",
      siteId: site.id,
      snapshotId: snapshot.id,
      publishedAt: snapshot.publishedAt.toISOString(),
      publishedByUserId: snapshot.publishedByUserId,
      sourceDraftUpdatedAt: snapshot.sourceDraftUpdatedAt?.toISOString() ?? null,
      warnings,
    });
  } catch {
    return publishError(
      500,
      "server_error",
      "Unable to publish site.",
    );
  }
}
