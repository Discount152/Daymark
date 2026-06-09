import Link from "next/link";
import { cn } from "@atlasfront/core/lib/cn";
import type { SiteSchema } from "@/platform/schema/site-schema";
import { listSitePageSummaries } from "@/platform/schema/defaults/site-page-collection";

export const SCHEMA_DEMO_PATH = "/platform/schema-demo";

export type SchemaDemoPageNavProps = {
  site: SiteSchema;
  selectedPageId: string;
  /** Preview route base — defaults to schema demo. */
  basePath?: string;
};

/** Read-only preview links via `?page=` — not generated site routing. */
export function SchemaDemoPageNav({
  site,
  selectedPageId,
  basePath = SCHEMA_DEMO_PATH,
}: SchemaDemoPageNavProps) {
  const pages = listSitePageSummaries(site);

  return (
    <nav className="space-y-2" aria-label="Schema demo page preview">
      <p className="text-xs font-medium text-foreground">Site pages</p>
      <p className="text-xs text-muted-foreground">
        Query param <code className="text-foreground">?page=</code> — seed page ids only.
      </p>
      <ul className="flex flex-wrap gap-2">
        {pages.map((page) => {
          const isHome = page.id === site.homePageId;
          const href = isHome
            ? basePath
            : `${basePath}?page=${encodeURIComponent(page.id)}`;
          const isActive = page.id === selectedPageId;

          return (
            <li key={page.id}>
              <Link
                href={href}
                className={cn(
                  "inline-flex rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-surface-muted text-muted-foreground hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {page.title}
                <span className="ml-1.5 font-normal text-muted-foreground">
                  ({page.id})
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
