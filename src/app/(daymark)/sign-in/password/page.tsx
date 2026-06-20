import Link from "next/link";

import { AuthRouteLayout } from "@/components/auth/auth-route-layout";
import { PasswordSignInForm } from "@/components/auth/password-sign-in-form";
import { buildAuthRouteSwitch } from "@/lib/auth/auth-route-switch";
import { CREATE_ACCOUNT_PATH, SIGN_IN_PATH } from "@/lib/auth/auth-routes";
import { normalizeEmail } from "@/lib/auth/normalize-email";
import { appendCallbackUrl, safeCallbackUrl } from "@/lib/auth/safe-callback-url";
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
    redirect(appendCallbackUrl(SIGN_IN_PATH, callbackUrl));
  }

  const email = normalizeEmail(emailRaw);

  return (
    <AuthRouteLayout
      routeKey="password-sign-in"
      title="Sign in with password"
      description="We’ll bring you back to where you left off."
      routeSwitch={buildAuthRouteSwitch(
        "New to Daymark?",
        "Create an account",
        CREATE_ACCOUNT_PATH,
        callbackUrl,
      )}
    >
      <PasswordSignInForm email={email} callbackUrl={callbackUrl} />

      <p className="text-sm">
        <Link
          href={appendCallbackUrl(SIGN_IN_PATH, callbackUrl)}
          className="text-muted-foreground underline-offset-4 hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </AuthRouteLayout>
  );
}
