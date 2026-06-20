import Link from "next/link";

import { AuthErrorMessage } from "@/components/auth/auth-error-message";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { EmailSignInForm } from "@/components/auth/email-sign-in-form";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { Button } from "@atlasfront/core/components/ui/button";
import { signInPageCopy } from "@/lib/auth/auth-page-copy";
import { CREATE_ACCOUNT_PATH } from "@/lib/auth/auth-routes";
import { appendCallbackUrl, safeCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";
import { auth, signOut } from "@/auth";

export const metadata = buildPageMetadata({
  title: signInPageCopy.title,
  description: signInPageCopy.description,
  pathname: "/sign-in",
});

type SignInPageProps = {
  searchParams: Promise<{
    callbackUrl?: string | string[];
    error?: string | string[];
  }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { callbackUrl, error } = await searchParams;
  const session = await auth();
  const destination = safeCallbackUrl(callbackUrl);

  async function signOutAndReturn() {
    "use server";
    await signOut({ redirectTo: "/sign-in" });
  }

  const signedInLabel =
    session?.user?.email ?? session?.user?.name ?? "your account";

  return (
    <AuthPageShell
      title={signInPageCopy.title}
      description={signInPageCopy.description}
      footer="Daymark saves your sites, drafts, and published snapshots to your account."
    >
      <AuthErrorMessage
        error={error}
        callbackUrl={destination}
        entryPath="/sign-in"
      />

      {session?.user ? (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            You are signed in as {signedInLabel}.
          </p>
          <div className="flex flex-col gap-3">
            <Button href={destination}>Go to app</Button>
            <form action={signOutAndReturn}>
              <Button type="submit" variant="outline" className="w-full">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <GoogleSignInButton callbackUrl={destination} />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" aria-hidden="true" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-surface px-2 text-muted-foreground">or</span>
            </div>
          </div>

          <EmailSignInForm callbackUrl={destination} />

          <p className="text-center text-sm">
            <Link
              href={appendCallbackUrl("/forgot-password", destination)}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {signInPageCopy.forgotPasswordLabel}
            </Link>
          </p>

          <p className="text-center text-sm">
            <Link
              href={appendCallbackUrl(CREATE_ACCOUNT_PATH, destination)}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {signInPageCopy.createAccountLink.label}
            </Link>
          </p>
        </div>
      )}
    </AuthPageShell>
  );
}
