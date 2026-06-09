import type { ReactNode } from "react";

import { PublicSitePageNav } from "@/platform/publishing/public-site-page-nav";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type PublicSiteShellProps = {
  siteSlug: string;
  site: SiteSchema;
  selectedPage: PageSchema;
  selectedPageId: string;
  homePageId: string;
  navigationPages: readonly PageSchema[];
  children: ReactNode;
};

/**
 * Anonymous visitor chrome for published tenant sites — not owner preview or app shell.
 */
export function PublicSiteShell({
  siteSlug,
  site,
  selectedPage,
  selectedPageId,
  homePageId,
  navigationPages,
  children,
}: PublicSiteShellProps) {
  return (
    <div data-public-site-shell="true" className="border-y border-border bg-background">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl space-y-1 px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {site.name}
          </h1>
          {site.description ? (
            <p className="max-w-3xl text-sm text-muted-foreground">{site.description}</p>
          ) : null}
          <p className="sr-only">Published page: {selectedPage.title}</p>
        </div>
      </header>

      <PublicSitePageNav
        siteSlug={siteSlug}
        homePageId={homePageId}
        navigationPages={navigationPages}
        selectedPageId={selectedPageId}
      />

      <main className="public-site-shell-content">{children}</main>
    </div>
  );
}
