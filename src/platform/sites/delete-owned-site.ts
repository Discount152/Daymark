import { prisma } from "@/lib/prisma";

export type DeleteOwnedSiteResult =
  | { ok: true }
  | { ok: false; code: "not_found" };

/**
 * Deletes a site owned by the given user. PageDraft and PublishedSnapshot rows
 * cascade via Prisma (see schema). Does not delete the user account.
 */
export async function deleteOwnedSite(input: {
  siteId: string;
  ownerUserId: string;
}): Promise<DeleteOwnedSiteResult> {
  const site = await prisma.site.findFirst({
    where: {
      id: input.siteId,
      ownerUserId: input.ownerUserId,
    },
    select: { id: true },
  });

  if (!site) {
    return { ok: false, code: "not_found" };
  }

  await prisma.site.delete({
    where: { id: site.id },
  });

  return { ok: true };
}
