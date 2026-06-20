import { randomUUID } from "crypto";

import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";

/** Matches Auth.js default session max age (30 days). */
const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

function authSessionCookieName(): string {
  const authUrl = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL ?? "";
  const useSecureCookies =
    process.env.NODE_ENV === "production" && authUrl.startsWith("https://");
  return useSecureCookies
    ? "__Secure-authjs.session-token"
    : "authjs.session-token";
}

/**
 * Creates a Prisma Session row and sets the Auth.js database session cookie.
 *
 * Auth.js Credentials sign-in always writes a JWT session cookie, which does
 * not work with `session: { strategy: "database" }`. Email/password flows use
 * this helper instead so Google OAuth and password auth share database sessions.
 */
export async function establishDatabaseSession(userId: string): Promise<void> {
  const sessionToken = randomUUID();
  const expires = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);

  await prisma.session.create({
    data: {
      sessionToken,
      userId,
      expires,
    },
  });

  const cookieStore = await cookies();
  const isSecure = authSessionCookieName().startsWith("__Secure-");

  cookieStore.set(authSessionCookieName(), sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isSecure,
    expires,
  });
}
