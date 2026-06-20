import Link from "next/link";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { PasswordSignInForm } from "@/components/auth/password-sign-in-form";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";
import { normalizeEmail } from "@/lib/auth/normalize-email";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Sign in with password",
  description: "Enter your Daymark password to continue.",
  pathname: "/sign-in/password",
});

type PasswordSignInPageProps = {
  searchParams: Promise<{
    email?: string | string[];
    callbackUrl?: string | string[];
  }>;
};

export default async function PasswordSignInPage({
  searchParams,
}: PasswordSignInPageProps) {
  const query = await searchParams;
  const emailRaw = Array.isArray(query.email) ? query.email[0] : query.email;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);

  if (!emailRaw) {
    redirect(appendCallbackUrl("/sign-in", callbackUrl));
  }

  const email = normalizeEmail(emailRaw);

  return (
    <AuthPageShell
      title="Sign in with password"
      description="We’ll bring you back to where you left off."
    >
      <PasswordSignInForm email={email} callbackUrl={callbackUrl} />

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
