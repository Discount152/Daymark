import { auth, signIn, signOut } from "@/auth";
import { Container } from "@atlasfront/core/components/layout/container";
import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Sign in to Daymark",
  description: "Use Google to continue to Daymark.",
  pathname: "/sign-in",
});

const DEFAULT_POST_SIGN_IN_PATH = "/app";

/** Only allow same-site relative paths as a post-login destination (guards against open redirects). */
function safeCallbackUrl(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return DEFAULT_POST_SIGN_IN_PATH;
}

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
  const hasError = Boolean(error);

  async function signInWithGoogle() {
    "use server";
    await signIn("google", { redirectTo: destination });
  }

  async function signOutAndReturn() {
    "use server";
    await signOut({ redirectTo: "/sign-in" });
  }

  const signedInLabel =
    session?.user?.email ?? session?.user?.name ?? "your account";

  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-md space-y-8 text-center">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Sign in to Daymark
          </h1>
          <p className="text-muted-foreground">Use Google to continue.</p>
        </div>

        {hasError ? (
          <FormMessage tone="error">
            We couldn&apos;t sign you in. Please try again.
          </FormMessage>
        ) : null}

        {session?.user ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              You are signed in as {signedInLabel}.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button href={destination}>Go to app</Button>
              <form action={signOutAndReturn}>
                <Button type="submit" variant="outline">
                  Sign out
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <form action={signInWithGoogle} className="flex justify-center">
            <Button type="submit">Sign in with Google</Button>
          </form>
        )}

        <p className="text-xs text-muted-foreground">
          Daymark uses Google sign-in to save your sites, drafts, and published
          snapshots.
        </p>
      </div>
    </Container>
  );
}
