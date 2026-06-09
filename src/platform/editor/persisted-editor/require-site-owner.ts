import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Site } from "@prisma/client";
import { notFound, redirect } from "next/navigation";
import type { Session } from "next-auth";

export type SiteOwnerSession = Session & {
  user: { id: string };
};

export type SiteOwnerContext = {
  session: SiteOwnerSession;
  site: Site;
};

/**
 * Requires a signed-in user who owns the site. Unsigned → sign-in redirect.
 * Missing or non-owned site → notFound() (no existence leak).
 */
export async function requireSiteOwner(
  siteId: string,
  callbackUrl: string,
): Promise<SiteOwnerContext> {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/sign-in?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  const site = await prisma.site.findFirst({
    where: {
      id: siteId,
      ownerUserId: session.user.id,
    },
  });

  if (!site) {
    notFound();
  }

  return {
    session: session as SiteOwnerSession,
    site,
  };
}
