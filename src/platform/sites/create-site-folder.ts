import { prisma } from "@/lib/prisma";
import type { SiteFolder } from "@prisma/client";

export const MAX_FOLDER_NAME_LENGTH = 40;

export type CreateSiteFolderResult =
  | { ok: true; folder: SiteFolder }
  | { ok: false; code: "invalid_name" | "duplicate_name" };

export function normalizeFolderName(raw: string): string | null {
  const trimmed = raw.trim().slice(0, MAX_FOLDER_NAME_LENGTH);
  return trimmed.length > 0 ? trimmed : null;
}

export async function createSiteFolder(input: {
  ownerUserId: string;
  name: string;
}): Promise<CreateSiteFolderResult> {
  const name = normalizeFolderName(input.name);
  if (!name) {
    return { ok: false, code: "invalid_name" };
  }

  try {
    const folder = await prisma.siteFolder.create({
      data: {
        ownerUserId: input.ownerUserId,
        name,
      },
    });
    return { ok: true, folder };
  } catch {
    return { ok: false, code: "duplicate_name" };
  }
}
