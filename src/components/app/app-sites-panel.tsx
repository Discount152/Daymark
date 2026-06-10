"use client";

import { useState } from "react";

import { Button } from "@atlasfront/core/components/ui/button";

import type { DashboardSite } from "@/components/app/dashboard-site-types";
import { SiteManagerModal } from "@/components/app/site-manager-modal";
import {
  formatSiteStatus,
  formatSiteUpdatedAt,
  statusBadgeClasses,
} from "@/components/app/site-status";

type AppSitesPanelProps = {
  sites: DashboardSite[];
};

export function AppSitesPanel({ sites }: AppSitesPanelProps) {
  const [managerOpen, setManagerOpen] = useState(false);

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="text-center text-sm text-muted-foreground sm:text-left">
            Your sites. Open the editor to save drafts, publish snapshots, and
            preview your site inside Daymark when published.
          </p>
          <Button
            type="button"
            variant="outline"
            className="h-8 shrink-0 px-3 text-xs"
            onClick={() => setManagerOpen(true)}
          >
            Manage sites
          </Button>
        </div>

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
                  <Button
                    href={`/app/sites/${site.id}/setup`}
                    variant="ghost"
                    className="w-full sm:w-auto"
                  >
                    Redo setup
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

      <SiteManagerModal
        sites={sites}
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
      />
    </>
  );
}
