import { auth, signOut } from "@/auth";
import { Container } from "@atlasfront/core/components/layout/container";
import { Button } from "@atlasfront/core/components/ui/button";
import { prisma } from "@/lib/prisma";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Daymark app",
  description: "Signed-in workspace for your Daymark sites.",
  pathname: "/app",
});

function formatSiteStatus(status: string): string {
  switch (status) {
    case "PUBLISHED":
      return "Published";
    case "DRAFT":
      return "Draft";
    case "ARCHIVED":
      return "Archived";
    default:
      return status;
  }
}

/** Colored status pill — quick visual scan of site state on the dashboard. */
function statusBadgeClasses(status: string): string {
  switch (status) {
    case "PUBLISHED":
      return "bg-emerald-100 text-emerald-800";
    case "DRAFT":
      return "bg-amber-100 text-amber-800";
    case "ARCHIVED":
      return "bg-zinc-200 text-zinc-700";
    default:
      return "bg-surface-muted text-muted-foreground";
  }
}

function formatSiteUpdatedAt(date: Date): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function AppLandingPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/sign-in?callbackUrl=/app");
  }

  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/sign-in" });
  }

  const sites = await prisma.site.findMany({
    where: {
      ownerUserId: session.user.id,
    },
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      slug: true,
      homePageId: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const signedInLabel =
    session.user.email ?? session.user.name ?? "your account";
  const hasSites = sites.length > 0;

  return (
    <Container size="narrow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-md space-y-8">
        <div className="space-y-3 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Daymark app</h1>
          <p className="text-muted-foreground">
            You are signed in as {signedInLabel}.
          </p>
        </div>

        {hasSites ? (
          <div className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              Your sites. Open the editor to save drafts, publish snapshots, and
              preview your site inside Daymark when published.
            </p>

            <ul className="space-y-3" aria-label="Your sites">
              {sites.map((site) => (
                <li
                  key={site.id}
                  className="rounded-md border border-border bg-surface-muted/20 px-4 py-3"
                >
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">{site.name}</p>
                      {site.description ? (
                        <p className="text-xs text-muted-foreground">
                          {site.description}
                        </p>
                      ) : null}
                      <p className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wide text-muted-foreground">
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${statusBadgeClasses(
                            site.status,
                          )}`}
                        >
                          {formatSiteStatus(site.status)}
                        </span>
                        <span>Updated {formatSiteUpdatedAt(site.updatedAt)}</span>
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                      <Button
                        href={`/app/sites/${site.id}/editor`}
                        variant="outline"
                        className="w-full sm:w-auto"
                      >
                        Open editor
                      </Button>
                      {site.status === "PUBLISHED" && site.slug ? (
                        <Button
                          href={`/sites/${encodeURIComponent(site.slug)}`}
                          variant="ghost"
                          className="w-full sm:w-auto"
                        >
                          Preview site
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex justify-center">
              <Button href="/app/sites/new" variant="ghost">
                Create another site
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <p className="text-sm text-muted-foreground">
              No sites are connected here yet.
            </p>
            <p className="text-xs text-muted-foreground">
              Start your first site to create saved drafts you can edit and
              publish.
            </p>
            <div className="flex justify-center">
              <Button href="/app/sites/new">Start a first site</Button>
            </div>
          </div>
        )}

        <form action={signOutAction} className="flex justify-center">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </div>
    </Container>
  );
}
