import Link from "next/link";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Forgot password",
  description: "Request a password reset link for your Daymark account.",
  pathname: "/forgot-password",
});

type ForgotPasswordPageProps = {
  searchParams: Promise<{
    email?: string | string[];
    callbackUrl?: string | string[];
  }>;
};

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const query = await searchParams;
  const email = Array.isArray(query.email) ? query.email[0] : query.email;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);

  return (
    <AuthPageShell
      title="Forgot password?"
      description="If an account exists for that email, we sent a reset link."
    >
      <ForgotPasswordForm callbackUrl={callbackUrl} defaultEmail={email ?? ""} />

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
