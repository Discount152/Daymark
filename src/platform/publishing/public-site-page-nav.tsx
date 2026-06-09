import Link from "next/link";

import { cn } from "@atlasfront/core/lib/cn";
import { buildPublicSitePagePath } from "@/platform/publishing/public-site-paths";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PublicSitePageNavProps = {
  siteSlug: string;
  homePageId: string;
  navigationPages: readonly PageSchema[];
  selectedPageId: string;
};

/** Slug-based public navigation for tenant `/sites/[siteSlug]` routes. */
export function PublicSitePageNav({
  siteSlug,
  homePageId,
  navigationPages,
  selectedPageId,
}: PublicSitePageNavProps) {
  if (navigationPages.length === 0) {
    return null;
  }

  return (
    <nav className="border-b border-border bg-surface-muted/30" aria-label="Site">
      <ul className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {navigationPages.map((page) => {
          const href = buildPublicSitePagePath(siteSlug, page, homePageId);
          const isActive = page.id === selectedPageId;

          return (
            <li key={page.id}>
              <Link
                href={href}
                className={cn(
                  "inline-flex rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {page.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
