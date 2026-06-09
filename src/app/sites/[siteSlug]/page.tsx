import { notFound } from "next/navigation";

import { buildPageMetadata } from "@/lib/metadata";
import { PublicSiteShell } from "@/platform/publishing/public-site-shell";
import { loadPublicPublishedRoute } from "@/platform/publishing/resolve-public-published-route";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";

type PublicSiteRoutePageProps = {
  params: Promise<{ siteSlug: string }>;
};

export async function generateMetadata({ params }: PublicSiteRoutePageProps) {
  const { siteSlug } = await params;
  const resolved = await loadPublicPublishedRoute(siteSlug);

  if (resolved.status === "not_found") {
    return buildPageMetadata({
      title: "Site not found",
      description: "This published site is not available.",
      pathname: `/sites/${siteSlug}`,
    });
  }

  const { siteSchema } = resolved.payload;

  return buildPageMetadata({
    title: resolved.selectedPage.title,
    description: siteSchema.description ?? resolved.selectedPage.title,
    pathname: `/sites/${resolved.siteSlug}`,
  });
}

export default async function PublicSiteHomePage({ params }: PublicSiteRoutePageProps) {
  const { siteSlug } = await params;
  const resolved = await loadPublicPublishedRoute(siteSlug);

  if (resolved.status === "not_found") {
    notFound();
  }

  return (
    <PublicSiteShell
      siteSlug={resolved.siteSlug}
      site={resolved.payload.siteSchema}
      selectedPage={resolved.selectedPage}
      selectedPageId={resolved.selectedPage.id}
      homePageId={resolved.homePageId}
      navigationPages={resolved.navigationPages}
    >
      <SchemaPageRenderer page={resolved.selectedPage} />
    </PublicSiteShell>
  );
}
