import Link from "next/link";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Reset password",
  description: "Choose a new password for your Daymark account.",
  pathname: "/reset-password",
});

type ResetPasswordPageProps = {
  searchParams: Promise<{
    token?: string | string[];
    callbackUrl?: string | string[];
  }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const query = await searchParams;
  const token = Array.isArray(query.token) ? query.token[0] : query.token;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);

  if (!token) {
    redirect(appendCallbackUrl("/forgot-password", callbackUrl));
  }

  return (
    <AuthPageShell
      title="Create a new password"
      description="Choose a strong password for your Daymark account."
    >
      <ResetPasswordForm token={token} callbackUrl={callbackUrl} />

      <p className="text-sm">
        <Link
          href={appendCallbackUrl("/sign-in", callbackUrl)}
          className="text-muted-foreground underline-offset-4 hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </AuthPageShell>
  );
}
