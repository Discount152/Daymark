import { prisma } from "@/lib/prisma";

export type DeleteSiteFolderResult =
  | { ok: true }
  | { ok: false; code: "not_found" };

export async function deleteSiteFolder(input: {
  folderId: string;
  ownerUserId: string;
}): Promise<DeleteSiteFolderResult> {
  const folder = await prisma.siteFolder.findFirst({
    where: {
      id: input.folderId,
      ownerUserId: input.ownerUserId,
    },
    select: { id: true },
  });

  if (!folder) {
    return { ok: false, code: "not_found" };
  }

  await prisma.$transaction([
    prisma.site.updateMany({
      where: { folderId: input.folderId, ownerUserId: input.ownerUserId },
      data: { folderId: null },
    }),
    prisma.siteFolder.delete({
      where: { id: input.folderId },
    }),
  ]);

  return { ok: true };
}
