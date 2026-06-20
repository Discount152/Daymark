import { prisma } from "@/lib/prisma";

import { normalizeEmail } from "./normalize-email";
import { verifyPassword } from "./password";

export type PasswordAuthenticatedUser = {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
};

export async function authenticateWithPassword(
  emailRaw: string,
  password: string,
): Promise<PasswordAuthenticatedUser | null> {
  const email = normalizeEmail(emailRaw);

  if (!email || !password) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { email },
    include: { passwordCredential: true },
  });

  if (!user?.email || !user.passwordCredential) {
    return null;
  }

  const valid = await verifyPassword(
    password,
    user.passwordCredential.passwordHash,
  );

  if (!valid) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    image: user.image,
  };
}
