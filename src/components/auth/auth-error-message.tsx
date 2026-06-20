import Link from "next/link";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { resolveAuthErrorMessage } from "@/lib/auth/auth-error-messages";
import { CREATE_ACCOUNT_PATH } from "@/lib/auth/auth-routes";
import { appendCallbackUrl } from "@/lib/auth/safe-callback-url";

type AuthErrorMessageProps = {
  error?: string | string[];
  callbackUrl: string;
  /** Page the user started from — used for verify-error recovery link. */
  entryPath: "/sign-in" | "/create-account";
};

function readError(error: string | string[] | undefined): string | undefined {
  return Array.isArray(error) ? error[0] : error;
}

export function AuthErrorMessage({
  error,
  callbackUrl,
  entryPath,
}: AuthErrorMessageProps) {
  const resolved = resolveAuthErrorMessage(readError(error));

  if (!resolved) {
    return null;
  }

  if (resolved.code === "verify" && entryPath === "/sign-in") {
    return (
      <FormMessage tone="error">
        That verification link expired or was already used.{" "}
        <Link
          href={appendCallbackUrl(CREATE_ACCOUNT_PATH, callbackUrl)}
          className="underline underline-offset-4"
        >
          Create an account
        </Link>{" "}
        to try again.
      </FormMessage>
    );
  }

  return <FormMessage tone="error">{resolved.message}</FormMessage>;
}
