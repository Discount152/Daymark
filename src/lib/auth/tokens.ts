import { createHash, randomBytes } from "node:crypto";
import type { EmailAuthTokenPurpose } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { normalizeEmail } from "./normalize-email";

export const TOKEN_BYTE_LENGTH = 32;

export const TOKEN_TTL_MS: Record<EmailAuthTokenPurpose, number> = {
  SIGNUP_VERIFY: 24 * 60 * 60 * 1000,
  PASSWORD_SETUP: 60 * 60 * 1000,
  PASSWORD_RESET: 60 * 60 * 1000,
};

export const RESEND_COOLDOWN_MS = 60 * 1000;

export function generateRawToken(): string {
  return randomBytes(TOKEN_BYTE_LENGTH).toString("base64url");
}

export function hashToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

export type CreateEmailAuthTokenInput = {
  email: string;
  purpose: EmailAuthTokenPurpose;
  callbackUrl: string;
};

export type CreateEmailAuthTokenResult = {
  rawToken: string;
  expiresAt: Date;
};

export async function createEmailAuthToken(
  input: CreateEmailAuthTokenInput,
): Promise<CreateEmailAuthTokenResult> {
  const email = normalizeEmail(input.email);
  const now = new Date();

  const recent = await prisma.emailAuthToken.findFirst({
    where: {
      email,
      purpose: input.purpose,
      consumedAt: null,
      createdAt: { gte: new Date(now.getTime() - RESEND_COOLDOWN_MS) },
    },
    orderBy: { createdAt: "desc" },
  });

  if (recent) {
    throw new Error("RESEND_COOLDOWN");
  }

  const rawToken = generateRawToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(now.getTime() + TOKEN_TTL_MS[input.purpose]);

  await prisma.emailAuthToken.create({
    data: {
      email,
      purpose: input.purpose,
      tokenHash,
      callbackUrl: input.callbackUrl,
      expiresAt,
    },
  });

  return { rawToken, expiresAt };
}

export type ConsumedEmailAuthToken = {
  id: string;
  email: string;
  purpose: EmailAuthTokenPurpose;
  callbackUrl: string;
};

export async function consumeEmailAuthToken(
  rawToken: string,
  expectedPurpose: EmailAuthTokenPurpose,
): Promise<ConsumedEmailAuthToken | null> {
  const tokenHash = hashToken(rawToken);
  const now = new Date();

  const record = await prisma.emailAuthToken.findUnique({
    where: { tokenHash },
  });

  if (
    !record ||
    record.purpose !== expectedPurpose ||
    record.consumedAt ||
    record.expiresAt <= now
  ) {
    return null;
  }

  await prisma.emailAuthToken.update({
    where: { id: record.id },
    data: { consumedAt: now },
  });

  return {
    id: record.id,
    email: record.email,
    purpose: record.purpose,
    callbackUrl: record.callbackUrl,
  };
}

export async function invalidateActiveTokensForEmail(
  email: string,
  purpose: EmailAuthTokenPurpose,
): Promise<void> {
  const normalized = normalizeEmail(email);
  const now = new Date();

  await prisma.emailAuthToken.updateMany({
    where: {
      email: normalized,
      purpose,
      consumedAt: null,
      expiresAt: { gt: now },
    },
    data: { consumedAt: now },
  });
}
