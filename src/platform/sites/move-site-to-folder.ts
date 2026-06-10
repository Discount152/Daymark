import { prisma } from "@/lib/prisma";

export type MoveSiteToFolderResult =
  | { ok: true }
  | { ok: false; code: "site_not_found" | "folder_not_found" };

export async function moveSiteToFolder(input: {
  siteId: string;
  ownerUserId: string;
  folderId: string | null;
}): Promise<MoveSiteToFolderResult> {
  const site = await prisma.site.findFirst({
    where: {
      id: input.siteId,
      ownerUserId: input.ownerUserId,
    },
    select: { id: true },
  });

  if (!site) {
    return { ok: false, code: "site_not_found" };
  }

  if (input.folderId) {
    const folder = await prisma.siteFolder.findFirst({
      where: {
        id: input.folderId,
        ownerUserId: input.ownerUserId,
      },
      select: { id: true },
    });
    if (!folder) {
      return { ok: false, code: "folder_not_found" };
    }
  }

  await prisma.site.update({
    where: { id: input.siteId },
    data: { folderId: input.folderId },
  });

  return { ok: true };
}
