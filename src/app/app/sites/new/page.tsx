import { auth } from "@/auth";
import { Container } from "@atlasfront/core/components/layout/container";
import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";
import { buildPageMetadata } from "@/lib/metadata";
import {
  createFirstSite,
  validateSiteName,
} from "@/platform/onboarding/create-first-site";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Create site",
  description: "Create your first Atlas site from the basic business starter template.",
  pathname: "/app/sites/new",
});

type NewSitePageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

function firstQueryParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

const ERROR_MESSAGES: Record<string, string> = {
  "name-required": "Site name is required.",
  "name-too-long": "Site name must be 80 characters or fewer.",
  "create-failed": "Could not create the site. Try again.",
};

export default async function NewSitePage({ searchParams }: NewSitePageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/sign-in?callbackUrl=/app/sites/new");
  }

  const params = await searchParams;
  const errorKey = firstQueryParam(params.error);
  const errorMessage = errorKey ? ERROR_MESSAGES[errorKey] : undefined;

  async function createSiteAction(formData: FormData) {
    "use server";

    const actionSession = await auth();
    if (!actionSession?.user?.id) {
      redirect("/sign-in?callbackUrl=/app/sites/new");
    }

    const rawName = formData.get("siteName");
    const validation = validateSiteName(
      typeof rawName === "string" ? rawName : "",
    );

    if (!validation.ok) {
      const errorParam =
        validation.error === ERROR_MESSAGES["name-required"]
          ? "name-required"
          : "name-too-long";
      redirect(`/app/sites/new?error=${errorParam}`);
    }

    let site;
    try {
      site = await createFirstSite({
        ownerUserId: actionSession.user.id,
        siteName: validation.name,
      });
    } catch {
      redirect("/app/sites/new?error=create-failed");
    }

    redirect(`/app/sites/${site.id}/editor`);
  }

  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-md space-y-8">
        <div className="space-y-3 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Create your first Atlas site
          </h1>
          <p className="text-sm text-muted-foreground">
            Give this site a working name. Atlas will create a starter site draft
            from the basic business template.
          </p>
          <p className="text-xs text-muted-foreground">
            No template picker, publish, or save-to-database editing yet — creation
            only.
          </p>
        </div>

        <form action={createSiteAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="siteName">Site name</Label>
            <Input
              id="siteName"
              name="siteName"
              type="text"
              required
              maxLength={80}
              autoComplete="off"
              placeholder="e.g. Harbor & Pine"
            />
          </div>

          {errorMessage ? (
            <FormMessage tone="error">{errorMessage}</FormMessage>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <Button type="submit" className="w-full sm:w-auto">
              Create site
            </Button>
            <Button
              href="/app"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Back to app
            </Button>
          </div>
        </form>
      </div>
    </Container>
  );
}
