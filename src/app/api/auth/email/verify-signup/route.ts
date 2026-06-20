import { prisma } from "@/lib/prisma";
import {
  CREATE_ACCOUNT_CREATE_PASSWORD_PATH,
  CREATE_ACCOUNT_PATH,
} from "@/lib/auth/auth-routes";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";
import {
  consumeEmailAuthToken,
  createEmailAuthToken,
} from "@/lib/auth/tokens";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawToken = url.searchParams.get("token") ?? "";
  const callbackUrl = safeCallbackUrl(url.searchParams.get("callbackUrl"));

  if (!rawToken) {
    return NextResponse.redirect(
      new URL(appendCallbackUrl(CREATE_ACCOUNT_PATH, callbackUrl), url.origin),
    );
  }

  const consumed = await consumeEmailAuthToken(rawToken, "SIGNUP_VERIFY");

  if (!consumed) {
    return NextResponse.redirect(
      new URL(
        appendCallbackUrl(`${CREATE_ACCOUNT_PATH}?error=verify`, callbackUrl),
        url.origin,
      ),
    );
  }

  const now = new Date();

  let user = await prisma.user.findUnique({
    where: { email: consumed.email },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: consumed.email,
        emailVerified: now,
      },
    });
  } else if (!user.emailVerified) {
    user = await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: now },
    });
  }

  const { rawToken: setupToken } = await createEmailAuthToken({
    email: consumed.email,
    purpose: "PASSWORD_SETUP",
    callbackUrl: consumed.callbackUrl || callbackUrl,
  });

  const destination = new URL(CREATE_ACCOUNT_CREATE_PASSWORD_PATH, url.origin);
  destination.searchParams.set("token", setupToken);
  destination.searchParams.set(
    "callbackUrl",
    safeCallbackUrl(consumed.callbackUrl || callbackUrl),
  );
  destination.searchParams.set("email", consumed.email);

  return NextResponse.redirect(destination);
}
