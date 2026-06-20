"use server";

import { prisma } from "@/lib/prisma";
import { authenticateWithPassword } from "@/lib/auth/authenticate-with-password";
import { establishDatabaseSession } from "@/lib/auth/establish-database-session";
import { decideEmailAuthFlow } from "@/lib/auth/email-auth-flow";
import { normalizeEmail } from "@/lib/auth/normalize-email";
import {
  hashPassword,
} from "@/lib/auth/password";
import { validatePassword } from "@/lib/auth/password-policy";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";
import {
  sendPasswordResetEmail,
  sendSignupVerificationEmail,
  buildAuthLink,
} from "@/lib/auth/send-email";
import {
  createEmailAuthToken,
  invalidateActiveTokensForEmail,
} from "@/lib/auth/tokens";
import {
  CREATE_ACCOUNT_CHECK_EMAIL_PATH,
  CREATE_ACCOUNT_PROFILE_PATH,
  authEntryPathForCallback,
  signInPasswordPath,
} from "@/lib/auth/auth-routes";
import { redirect } from "next/navigation";

export type EmailAuthActionState = {
  error?: string;
  message?: string;
  /** Development only — reset link when EMAIL_PROVIDER=console */
  devResetLink?: string;
};

function googleOnlyEmailError(): EmailAuthActionState {
  return {
    error:
      "This email uses Google sign-in. Continue with Google below, or use a different email.",
  };
}

export async function submitEmailForSignIn(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const emailRaw = String(formData.get("email") ?? "");
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  const decision = await decideEmailAuthFlow(emailRaw);

  switch (decision.kind) {
    case "invalid_email":
      return { error: "Enter a valid email address." };
    case "password_sign_in":
      redirect(
        appendCallbackUrl(signInPasswordPath(decision.email), callbackUrl),
      );
    case "google_only":
      return googleOnlyEmailError();
    case "start_signup":
      return {
        error:
          "No account found for this email. Create an account to get started.",
      };
    default:
      return { error: "Something went wrong. Please try again." };
  }
}

export async function submitEmailForCreateAccount(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const emailRaw = String(formData.get("email") ?? "");
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  const decision = await decideEmailAuthFlow(emailRaw);

  switch (decision.kind) {
    case "invalid_email":
      return { error: "Enter a valid email address." };
    case "password_sign_in":
      redirect(
        appendCallbackUrl(signInPasswordPath(decision.email), callbackUrl),
      );
    case "google_only":
      return googleOnlyEmailError();
    case "start_signup": {
      try {
        const { rawToken } = await createEmailAuthToken({
          email: decision.email,
          purpose: "SIGNUP_VERIFY",
          callbackUrl,
        });
        const verifyLink = buildAuthLink(
          "/api/auth/email/verify-signup",
          rawToken,
        );
        await sendSignupVerificationEmail(decision.email, rawToken);

        let checkEmailPath = `${CREATE_ACCOUNT_CHECK_EMAIL_PATH}?email=${encodeURIComponent(decision.email)}`;
        if (process.env.NODE_ENV === "development") {
          checkEmailPath += `&devVerifyLink=${encodeURIComponent(verifyLink)}`;
        }

        redirect(appendCallbackUrl(checkEmailPath, callbackUrl));
      } catch (error) {
        if (error instanceof Error && error.message === "RESEND_COOLDOWN") {
          return {
            error: "Please wait a minute before requesting another email.",
          };
        }
        throw error;
      }
    }
    default:
      return { error: "Something went wrong. Please try again." };
  }
}

/** @deprecated Use submitEmailForSignIn or submitEmailForCreateAccount. */
export async function submitEmailForAuth(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  return submitEmailForCreateAccount(_prev, formData);
}

export async function submitPasswordSignIn(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  if (!email || !password) {
    return { error: "Enter your email and password." };
  }

  const user = await authenticateWithPassword(email, password);

  if (!user) {
    return { error: "Email or password is incorrect." };
  }

  await establishDatabaseSession(user.id);
  redirect(callbackUrl);
}

export async function submitCreatePassword(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const rawToken = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  if (!rawToken) {
    return { error: "This setup link is invalid. Start again with your email." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const validation = validatePassword(password);
  if (!validation.ok) {
    return { error: validation.message };
  }

  const { consumeEmailAuthToken } = await import("@/lib/auth/tokens");
  const consumed = await consumeEmailAuthToken(rawToken, "PASSWORD_SETUP");

  if (!consumed) {
    return { error: "This setup link expired or was already used." };
  }

  const user = await prisma.user.findUnique({
    where: { email: consumed.email },
  });

  if (!user) {
    return { error: "We could not finish account setup. Start again with your email." };
  }

  const passwordHash = await hashPassword(password);

  await prisma.passwordCredential.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      passwordHash,
    },
    update: {
      passwordHash,
      passwordChangedAt: new Date(),
    },
  });

  await establishDatabaseSession(user.id);
  redirect(appendCallbackUrl(CREATE_ACCOUNT_PROFILE_PATH, callbackUrl));
}

export async function submitProfileSetup(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const { auth } = await import("@/auth");
  const session = await auth();
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  if (!session?.user?.id) {
    redirect(
      appendCallbackUrl(authEntryPathForCallback(callbackUrl), callbackUrl),
    );
  }

  const displayName = String(formData.get("displayName") ?? "").trim();
  const workspaceName = String(formData.get("workspaceName") ?? "").trim();
  const roleIntent = String(formData.get("roleIntent") ?? "").trim();

  if (displayName.length < 2) {
    return { error: "Enter your name (at least 2 characters)." };
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: displayName,
      workspaceName: workspaceName || null,
      roleIntent: roleIntent || null,
      profileCompletedAt: new Date(),
    },
  });

  redirect(callbackUrl);
}

export async function submitForgotPassword(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const emailRaw = String(formData.get("email") ?? "");
  const email = normalizeEmail(emailRaw);
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  // Generic response — do not reveal account existence.
  const genericMessage =
    "If an account exists for that email, we sent a reset link.";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { message: genericMessage };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    include: { passwordCredential: true },
  });

  if (user?.passwordCredential) {
    try {
      await invalidateActiveTokensForEmail(email, "PASSWORD_RESET");
      const { rawToken } = await createEmailAuthToken({
        email,
        purpose: "PASSWORD_RESET",
        callbackUrl,
      });
      const resetLink = buildAuthLink("/reset-password", rawToken);
      await sendPasswordResetEmail(email, rawToken);

      return {
        message: genericMessage,
        ...(process.env.NODE_ENV === "development"
          ? { devResetLink: resetLink }
          : {}),
      };
    } catch (error) {
      if (error instanceof Error && error.message === "RESEND_COOLDOWN") {
        return { message: genericMessage };
      }
      throw error;
    }
  }

  return { message: genericMessage };
}

export async function submitResetPassword(
  _prev: EmailAuthActionState,
  formData: FormData,
): Promise<EmailAuthActionState> {
  const rawToken = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());

  if (!rawToken) {
    return { error: "This reset link is invalid." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const validation = validatePassword(password);
  if (!validation.ok) {
    return { error: validation.message };
  }

  const { consumeEmailAuthToken } = await import("@/lib/auth/tokens");
  const consumed = await consumeEmailAuthToken(rawToken, "PASSWORD_RESET");

  if (!consumed) {
    return { error: "This reset link expired or was already used." };
  }

  const user = await prisma.user.findUnique({
    where: { email: consumed.email },
    include: { passwordCredential: true },
  });

  if (!user?.passwordCredential) {
    return { error: "This reset link is no longer valid." };
  }

  const passwordHash = await hashPassword(password);
  const now = new Date();

  await prisma.$transaction([
    prisma.passwordCredential.update({
      where: { userId: user.id },
      data: {
        passwordHash,
        passwordChangedAt: now,
      },
    }),
    prisma.session.deleteMany({ where: { userId: user.id } }),
    prisma.emailAuthToken.updateMany({
      where: {
        email: consumed.email,
        purpose: "PASSWORD_RESET",
        consumedAt: null,
      },
      data: { consumedAt: now },
    }),
  ]);

  redirect(
    appendCallbackUrl(signInPasswordPath(consumed.email), callbackUrl),
  );
}
