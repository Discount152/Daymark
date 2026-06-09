import {
  getSchemaDemoRenderSite,
  SCHEMA_DEMO_SITE_DEFAULT_ID,
} from "@/platform/schema/defaults/get-site-schema-default";
import { listSitePageSummaries } from "@/platform/schema/defaults/site-page-collection";

/** Read-only site collection summary — no navigation UI or page switching. */
export function SiteSchemaDemoSummary() {
  const { siteDefault, site } = getSchemaDemoRenderSite();
  const pages = listSitePageSummaries(site);

  return (
    <section
      className="space-y-3 rounded-lg border border-border bg-background px-4 py-3"
      aria-labelledby="site-schema-demo-heading"
    >
      <h3
        id="site-schema-demo-heading"
        className="text-sm font-semibold text-foreground"
      >
        Site schema (static collection)
      </h3>
      <p className="text-xs text-muted-foreground">
        Demo site seed:{" "}
        <code className="text-foreground">{SCHEMA_DEMO_SITE_DEFAULT_ID}</code>.
        Home page id: <code className="text-foreground">{site.homePageId}</code>.
        Use preview shell navigation for other seed pages. Site nav hrefs remain
        illustrative only — not generated app routes.
      </p>
      <p className="text-xs font-medium text-foreground">{siteDefault.label}</p>
      <p className="text-xs text-muted-foreground">{siteDefault.description}</p>
      <div className="space-y-2 text-xs">
        <p className="font-medium text-foreground">Pages in collection</p>
        <ul className="list-inside list-disc text-muted-foreground">
          {pages.map((page) => (
            <li key={page.id}>
              {page.title}{" "}
              <span className="text-muted-foreground/80">
                ({page.id} · slug seed: {page.slug})
              </span>
            </li>
          ))}
        </ul>
      </div>
      {site.navigation && site.navigation.length > 0 ? (
        <div className="space-y-2 text-xs">
          <p className="font-medium text-foreground">Navigation (seed only)</p>
          <ul className="list-inside list-disc text-muted-foreground">
            {site.navigation.map((item) => (
              <li key={item.id}>
                {item.label} → page {item.pageId}
                {item.href ? (
                  <span className="text-muted-foreground/80">
                    {" "}
                    (href seed: {item.href})
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {site.metadata ? (
        <p className="text-xs text-muted-foreground">
          Site metadata: {site.metadata.title}
          {site.metadata.description
            ? ` — ${site.metadata.description}`
            : null}
        </p>
      ) : null}
    </section>
  );
}
