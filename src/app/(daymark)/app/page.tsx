import { auth, signOut } from "@/auth";
import { AppSitesPanel } from "@/components/app/app-sites-panel";
import type { DashboardFolder, DashboardSite } from "@/components/app/dashboard-site-types";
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

export default async function AppLandingPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/sign-in?callbackUrl=/app");
  }

  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/sign-in" });
  }

  const [sites, folders] = await Promise.all([
    prisma.site.findMany({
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
        folderId: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    }),
    prisma.siteFolder.findMany({
      where: {
        ownerUserId: session.user.id,
      },
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  const dashboardSites: DashboardSite[] = sites.map((site) => ({
    id: site.id,
    name: site.name,
    description: site.description,
    status: site.status,
    slug: site.slug,
    updatedAt: site.updatedAt.toISOString(),
    folderId: site.folderId,
  }));

  const dashboardFolders: DashboardFolder[] = folders.map((folder) => ({
    id: folder.id,
    name: folder.name,
  }));

  const signedInLabel =
    session.user.email ?? session.user.name ?? "your account";
  const hasSites = dashboardSites.length > 0;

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
          <AppSitesPanel sites={dashboardSites} folders={dashboardFolders} />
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
