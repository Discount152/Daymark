import { notFound, redirect, RedirectType } from "next/navigation";

import { buildPageMetadata } from "@/lib/metadata";
import { PublicSiteShell } from "@/platform/publishing/public-site-shell";
import {
  isPublicHomePageSlug,
  loadPublicPublishedRoute,
} from "@/platform/publishing/resolve-public-published-route";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";

type PublicSitePageRouteProps = {
  params: Promise<{ siteSlug: string; pageSlug: string }>;
};

export async function generateMetadata({ params }: PublicSitePageRouteProps) {
  const { siteSlug, pageSlug } = await params;
  const resolved = await loadPublicPublishedRoute(siteSlug, pageSlug);

  if (resolved.status === "not_found") {
    return buildPageMetadata({
      title: "Page not found",
      description: "This published page is not available.",
      pathname: `/sites/${siteSlug}/${pageSlug}`,
    });
  }

  return buildPageMetadata({
    title: resolved.selectedPage.title,
    description:
      resolved.payload.siteSchema.description ?? resolved.selectedPage.title,
    pathname: `/sites/${resolved.siteSlug}/${pageSlug.trim()}`,
  });
}

export default async function PublicSitePageRoute({ params }: PublicSitePageRouteProps) {
  const { siteSlug, pageSlug } = await params;
  const resolved = await loadPublicPublishedRoute(siteSlug, pageSlug);

  if (resolved.status === "not_found") {
    notFound();
  }

  if (isPublicHomePageSlug(resolved.payload, pageSlug)) {
    redirect(`/sites/${encodeURIComponent(resolved.siteSlug)}`, RedirectType.replace);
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
