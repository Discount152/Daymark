"use server";

import { signIn } from "@/auth";
import { safeCallbackUrl } from "@/lib/auth/safe-callback-url";

export async function signInWithGoogle(formData: FormData): Promise<void> {
  const callbackUrl = safeCallbackUrl(formData.get("callbackUrl")?.toString());
  await signIn("google", { redirectTo: callbackUrl });
}
