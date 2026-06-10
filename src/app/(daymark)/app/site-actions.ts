"use server";

import { auth } from "@/auth";
import { createSiteFolder } from "@/platform/sites/create-site-folder";
import { deleteOwnedSite } from "@/platform/sites/delete-owned-site";
import { deleteSiteFolder } from "@/platform/sites/delete-site-folder";
import { duplicateOwnedSite } from "@/platform/sites/duplicate-owned-site";
import { moveSiteToFolder } from "@/platform/sites/move-site-to-folder";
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

export async function createFolderAction(name: string): Promise<SiteActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You must be signed in." };
  }

  const result = await createSiteFolder({
    ownerUserId: session.user.id,
    name,
  });

  if (!result.ok) {
    if (result.code === "duplicate_name") {
      return { ok: false, error: "You already have a folder with that name." };
    }
    return { ok: false, error: "Enter a folder name." };
  }

  revalidatePath("/app");
  return { ok: true };
}

export async function moveSiteToFolderAction(
  siteId: string,
  folderId: string | null,
): Promise<SiteActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You must be signed in." };
  }

  const result = await moveSiteToFolder({
    siteId,
    ownerUserId: session.user.id,
    folderId,
  });

  if (!result.ok) {
    return { ok: false, error: "Could not move that site." };
  }

  revalidatePath("/app");
  return { ok: true };
}

export async function deleteFolderAction(folderId: string): Promise<SiteActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You must be signed in." };
  }

  const result = await deleteSiteFolder({
    folderId,
    ownerUserId: session.user.id,
  });

  if (!result.ok) {
    return { ok: false, error: "Folder not found." };
  }

  revalidatePath("/app");
  return { ok: true };
}
