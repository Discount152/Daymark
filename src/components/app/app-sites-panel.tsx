"use client";

import { useMemo, useState, type ReactNode } from "react";

import { Button } from "@atlasfront/core/components/ui/button";

import type {
  DashboardFolder,
  DashboardSite,
} from "@/components/app/dashboard-site-types";
import { SiteManagerModal } from "@/components/app/site-manager-modal";
import {
  formatSiteStatus,
  formatSiteUpdatedAt,
  statusBadgeClasses,
} from "@/components/app/site-status";

type AppSitesPanelProps = {
  sites: DashboardSite[];
  folders: DashboardFolder[];
};

type FolderFilter = "all" | "uncategorized" | string;

function filterSites(sites: DashboardSite[], filter: FolderFilter): DashboardSite[] {
  if (filter === "all") {
    return sites;
  }
  if (filter === "uncategorized") {
    return sites.filter((site) => site.folderId === null);
  }
  return sites.filter((site) => site.folderId === filter);
}

function folderNameForSite(
  site: DashboardSite,
  folders: DashboardFolder[],
): string | null {
  if (!site.folderId) {
    return null;
  }
  return folders.find((folder) => folder.id === site.folderId)?.name ?? null;
}

export function AppSitesPanel({ sites, folders }: AppSitesPanelProps) {
  const [managerOpen, setManagerOpen] = useState(false);
  const [folderFilter, setFolderFilter] = useState<FolderFilter>("all");

  const hasUncategorized = sites.some((site) => site.folderId === null);
  const showFolderFilters = folders.length > 0 || hasUncategorized;

  const visibleSites = useMemo(
    () => filterSites(sites, folderFilter),
    [sites, folderFilter],
  );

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

        {showFolderFilters ? (
          <div
            className="flex flex-wrap justify-center gap-2 sm:justify-start"
            role="tablist"
            aria-label="Filter sites by folder"
          >
            <FilterChip
              active={folderFilter === "all"}
              onClick={() => setFolderFilter("all")}
            >
              All
            </FilterChip>
            {folders.map((folder) => (
              <FilterChip
                key={folder.id}
                active={folderFilter === folder.id}
                onClick={() => setFolderFilter(folder.id)}
              >
                {folder.name}
              </FilterChip>
            ))}
            {hasUncategorized ? (
              <FilterChip
                active={folderFilter === "uncategorized"}
                onClick={() => setFolderFilter("uncategorized")}
              >
                Uncategorized
              </FilterChip>
            ) : null}
          </div>
        ) : null}

        <ul className="space-y-3" aria-label="Your sites">
          {visibleSites.map((site) => {
            const folderName = folderNameForSite(site, folders);
            return (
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
                      {folderFilter === "all" && folderName ? (
                        <span className="rounded-full bg-muted px-2 py-0.5 font-semibold normal-case">
                          {folderName}
                        </span>
                      ) : null}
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
            );
          })}
        </ul>

        {visibleSites.length === 0 ? (
          <p className="text-center text-xs text-muted-foreground">
            No sites in this folder yet.
          </p>
        ) : null}

        <div className="flex justify-center">
          <Button href="/app/sites/new" variant="ghost">
            Create another site
          </Button>
        </div>
      </div>

      <SiteManagerModal
        sites={sites}
        folders={folders}
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
      />
    </>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-surface-muted/40 text-muted-foreground hover:bg-surface-muted"
      }`}
    >
      {children}
    </button>
  );
}
