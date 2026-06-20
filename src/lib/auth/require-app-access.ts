import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import type { Session } from "next-auth";
import {
  authEntryPathForCallback,
  profileSetupPath,
} from "./auth-routes";
import { appendCallbackUrl, safeCallbackUrl } from "./safe-callback-url";

export type AppAccessSession = Session & {
  user: { id: string; email?: string | null; name?: string | null };
};

/**
 * Requires a signed-in user with a completed email/password onboarding path when applicable.
 * Google-only users may enter /app without profileCompletedAt.
 */
export async function requireAppAccess(
  callbackUrl: string,
): Promise<AppAccessSession> {
  const session = await auth();
  const destination = safeCallbackUrl(callbackUrl);

  if (!session?.user?.id) {
    redirect(
      appendCallbackUrl(authEntryPathForCallback(destination), destination),
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      profileCompletedAt: true,
      passwordCredential: { select: { id: true } },
    },
  });

  if (user?.passwordCredential && !user.profileCompletedAt) {
    redirect(appendCallbackUrl(profileSetupPath(), destination));
  }

  return session as AppAccessSession;
}

export { authEntryPathForCallback, isNewSiteCallback } from "./auth-routes";
