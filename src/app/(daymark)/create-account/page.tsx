import { auth, signOut } from "@/auth";
import { AuthErrorMessage } from "@/components/auth/auth-error-message";
import { AuthGoogleEmailEntry } from "@/components/auth/auth-google-email-entry";
import { AuthRouteLayout } from "@/components/auth/auth-route-layout";
import { Button } from "@atlasfront/core/components/ui/button";
import { createAccountPageCopy } from "@/lib/auth/auth-page-copy";
import { buildAuthRouteSwitch } from "@/lib/auth/auth-route-switch";
import { SIGN_IN_PATH } from "@/lib/auth/auth-routes";
import { safeCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: createAccountPageCopy.title,
  description: createAccountPageCopy.description,
  pathname: "/create-account",
});

type CreateAccountPageProps = {
  searchParams: Promise<{
    callbackUrl?: string | string[];
    error?: string | string[];
  }>;
};

export default async function CreateAccountPage({
  searchParams,
}: CreateAccountPageProps) {
  const { callbackUrl, error } = await searchParams;
  const session = await auth();
  const destination = safeCallbackUrl(callbackUrl);

  async function signOutAndReturn() {
    "use server";
    await signOut({ redirectTo: "/create-account" });
  }

  const signedInLabel =
    session?.user?.email ?? session?.user?.name ?? "your account";

  return (
    <AuthRouteLayout
      routeKey="create-account"
      title={createAccountPageCopy.title}
      description={createAccountPageCopy.description}
      routeSwitch={buildAuthRouteSwitch(
        "Already have an account?",
        "Sign in",
        SIGN_IN_PATH,
        destination,
      )}
    >
      <AuthErrorMessage
        error={error}
        callbackUrl={destination}
        entryPath="/create-account"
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
          mode="create-account"
          callbackUrl={destination}
          signInHref={SIGN_IN_PATH}
          signInLabel={createAccountPageCopy.signInLink.label}
        />
      )}
    </AuthRouteLayout>
  );
}
