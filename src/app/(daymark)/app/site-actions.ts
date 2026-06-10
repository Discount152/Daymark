"use server";

import { auth } from "@/auth";
import { deleteOwnedSite } from "@/platform/sites/delete-owned-site";
import { duplicateOwnedSite } from "@/platform/sites/duplicate-owned-site";
import { revalidatePath } from "next/cache";

export type SiteActionResult =
  | { ok: true; siteId?: string }
  | { ok: false; error: string };

export async function deleteSiteAction(siteId: string): Promise<SiteActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You must be signed in." };
  }

  if (!siteId || typeof siteId !== "string") {
    return { ok: false, error: "Site not found." };
  }

  const result = await deleteOwnedSite({
    siteId,
    ownerUserId: session.user.id,
  });

  if (!result.ok) {
    return { ok: false, error: "Site not found." };
  }

  revalidatePath("/app");
  return { ok: true };
}

export async function duplicateSiteAction(
  siteId: string,
): Promise<SiteActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You must be signed in." };
  }

  if (!siteId || typeof siteId !== "string") {
    return { ok: false, error: "Site not found." };
  }

  const result = await duplicateOwnedSite({
    siteId,
    ownerUserId: session.user.id,
  });

  if (!result.ok) {
    if (result.code === "no_drafts") {
      return {
        ok: false,
        error: "This site has no saved drafts to duplicate.",
      };
    }
    return { ok: false, error: "Site not found." };
  }

  revalidatePath("/app");
  return { ok: true, siteId: result.site.id };
}
