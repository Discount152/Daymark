import { prisma } from "@/lib/prisma";
import { buildDuplicateSiteName } from "@/platform/sites/build-duplicate-site-name";
import { generateUniqueSiteSlug } from "@/platform/sites/site-slug";
import type { SiteSchema } from "@/platform/schema/site-schema";
import type { Prisma, Site } from "@prisma/client";

export type DuplicateOwnedSiteResult =
  | { ok: true; site: Site }
  | { ok: false; code: "not_found" | "no_drafts" };

function cloneSiteSchemaShell(
  siteSchema: SiteSchema,
  newName: string,
): SiteSchema {
  const cloned = structuredClone(siteSchema);
  cloned.name = newName;
  if (cloned.metadata) {
    cloned.metadata = { ...cloned.metadata, title: newName };
  } else {
    cloned.metadata = { title: newName };
  }
  return cloned;
}

/**
 * Clones an owned site's saved drafts into a new DRAFT site with a fresh slug.
 * Published snapshots are not copied — the duplicate must be published separately.
 */
export async function duplicateOwnedSite(input: {
  siteId: string;
  ownerUserId: string;
}): Promise<DuplicateOwnedSiteResult> {
  const source = await prisma.site.findFirst({
    where: {
      id: input.siteId,
      ownerUserId: input.ownerUserId,
    },
    include: {
      pageDrafts: true,
    },
  });

  if (!source) {
    return { ok: false, code: "not_found" };
  }

  if (source.pageDrafts.length === 0) {
    return { ok: false, code: "no_drafts" };
  }

  const newName = buildDuplicateSiteName(source.name);
  const sourceSiteSchema = source.siteSchema as unknown as SiteSchema;
  const newSiteSchema = cloneSiteSchemaShell(sourceSiteSchema, newName);
  const createdAt = new Date();

  const site = await prisma.$transaction(async (tx) => {
    const slug = await generateUniqueSiteSlug(newName, async (candidate) => {
      const existing = await tx.site.findUnique({
        where: { slug: candidate },
        select: { id: true },
      });
      return existing !== null;
    });

    const created = await tx.site.create({
      data: {
        ownerUserId: input.ownerUserId,
        name: newName,
        slug,
        description: source.description,
        homePageId: source.homePageId,
        status: "DRAFT",
        siteSchema: newSiteSchema as unknown as Prisma.InputJsonValue,
        folderId: source.folderId,
      },
    });

    await tx.pageDraft.createMany({
      data: source.pageDrafts.map((draft) => ({
        siteId: created.id,
        pageId: draft.pageId,
        pageSchema: structuredClone(draft.pageSchema) as Prisma.InputJsonValue,
        updatedByUserId: input.ownerUserId,
        lastSavedAt: draft.lastSavedAt ?? createdAt,
      })),
    });

    return created;
  });

  return { ok: true, site };
}
