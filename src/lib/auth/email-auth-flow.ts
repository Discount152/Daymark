import { prisma } from "@/lib/prisma";
import { normalizeEmail, isValidEmailFormat } from "./normalize-email";

export type EmailAuthFlowDecision =
  | { kind: "invalid_email" }
  | { kind: "password_sign_in"; email: string }
  | { kind: "google_only"; email: string }
  | { kind: "start_signup"; email: string };

export async function decideEmailAuthFlow(
  rawEmail: string,
): Promise<EmailAuthFlowDecision> {
  const email = normalizeEmail(rawEmail);

  if (!isValidEmailFormat(email)) {
    return { kind: "invalid_email" };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      passwordCredential: true,
      accounts: true,
    },
  });

  if (user?.passwordCredential) {
    return { kind: "password_sign_in", email };
  }

  if (user && user.accounts.some((account) => account.provider === "google")) {
    return { kind: "google_only", email };
  }

  return { kind: "start_signup", email };
}
