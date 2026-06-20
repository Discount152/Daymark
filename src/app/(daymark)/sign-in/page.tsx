import { auth, signOut } from "@/auth";
import { AuthErrorMessage } from "@/components/auth/auth-error-message";
import { AuthGoogleEmailEntry } from "@/components/auth/auth-google-email-entry";
import { AuthRouteLayout } from "@/components/auth/auth-route-layout";
import { Button } from "@atlasfront/core/components/ui/button";
import { signInPageCopy } from "@/lib/auth/auth-page-copy";
import { buildAuthRouteSwitch } from "@/lib/auth/auth-route-switch";
import { CREATE_ACCOUNT_PATH } from "@/lib/auth/auth-routes";
import { safeCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";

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
    <AuthRouteLayout
      routeKey="sign-in"
      title={signInPageCopy.title}
      description={signInPageCopy.description}
      routeSwitch={buildAuthRouteSwitch(
        "New to Daymark?",
        "Create an account",
        CREATE_ACCOUNT_PATH,
        destination,
      )}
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
        <AuthGoogleEmailEntry
          mode="sign-in"
          callbackUrl={destination}
          createAccountHref={CREATE_ACCOUNT_PATH}
          createAccountLabel={signInPageCopy.createAccountLink.label}
          forgotPasswordHref="/forgot-password"
          forgotPasswordLabel={signInPageCopy.forgotPasswordLabel}
        />
      )}
    </AuthRouteLayout>
  );
}
