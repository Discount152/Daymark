import { requireAppAccess } from "@/lib/auth/require-app-access";
import { prisma } from "@/lib/prisma";
import type { Site } from "@prisma/client";
import { notFound } from "next/navigation";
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
 * Email/password accounts must finish profile setup before reaching /app routes.
 * Missing or non-owned site → notFound() (no existence leak).
 */
export async function requireSiteOwner(
  siteId: string,
  callbackUrl: string,
): Promise<SiteOwnerContext> {
  const session = await requireAppAccess(callbackUrl);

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
