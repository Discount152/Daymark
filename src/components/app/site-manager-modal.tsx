"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";

import type { DashboardSite } from "@/components/app/dashboard-site-types";
import {
  formatSiteStatus,
  formatSiteUpdatedAt,
  statusBadgeClasses,
} from "@/components/app/site-status";
import {
  deleteSiteAction,
  duplicateSiteAction,
} from "@/app/(daymark)/app/site-actions";

type SiteManagerModalProps = {
  sites: DashboardSite[];
  open: boolean;
  onClose: () => void;
};

type PendingDelete = DashboardSite | null;

export function SiteManagerModal({
  sites,
  open,
  onClose,
}: SiteManagerModalProps) {
  const router = useRouter();
  const titleId = useId();
  const [pendingDelete, setPendingDelete] = useState<PendingDelete>(null);
  const [busySiteId, setBusySiteId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const resetTransient = useCallback(() => {
    setActionError(null);
    setActionNotice(null);
  }, []);

  const handleClose = useCallback(() => {
    setPendingDelete(null);
    resetTransient();
    setBusySiteId(null);
    onClose();
  }, [onClose, resetTransient]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !pendingDelete) {
        event.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose, pendingDelete]);

  if (!open) {
    return null;
  }

  async function handleDuplicate(site: DashboardSite) {
    resetTransient();
    setBusySiteId(site.id);
    try {
      const result = await duplicateSiteAction(site.id);
      if (!result.ok) {
        setActionError(result.error);
        return;
      }
      setActionNotice(`Created "${buildCopyLabel(site.name)}".`);
      router.refresh();
    } finally {
      setBusySiteId(null);
    }
  }

  async function handleDeleteConfirm() {
    if (!pendingDelete) {
      return;
    }
    resetTransient();
    setBusySiteId(pendingDelete.id);
    try {
      const result = await deleteSiteAction(pendingDelete.id);
      if (!result.ok) {
        setActionError(result.error);
        return;
      }
      setPendingDelete(null);
      setActionNotice(`Deleted "${pendingDelete.name}".`);
      router.refresh();
    } finally {
      setBusySiteId(null);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-foreground/40"
        aria-label="Close site manager"
        onClick={() => {
          if (!pendingDelete) {
            handleClose();
          }
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[min(90vh,720px)] w-full max-w-lg flex-col rounded-lg border border-border bg-background shadow-lg"
      >
        <header className="shrink-0 border-b border-border px-5 py-4">
          <h2 id={titleId} className="text-base font-semibold text-foreground">
            Manage your sites
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Open, preview, duplicate, or delete sites. Duplicating copies your
            saved drafts only — not published snapshots.
          </p>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {actionError ? (
            <FormMessage tone="error" className="mb-3">
              {actionError}
            </FormMessage>
          ) : null}
          {actionNotice ? (
            <p className="mb-3 text-xs text-emerald-800" role="status">
              {actionNotice}
            </p>
          ) : null}

          <ul className="space-y-3" aria-label="Site manager list">
            {sites.map((site) => {
              const isBusy = busySiteId === site.id;
              return (
                <li
                  key={site.id}
                  className="rounded-md border border-border bg-surface-muted/20 px-3 py-3"
                >
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        {site.name}
                      </p>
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
                    <div className="flex flex-wrap gap-2">
                      <Button
                        href={`/app/sites/${site.id}/editor`}
                        variant="outline"
                        className="h-8 px-3 text-xs"
                      >
                        Open editor
                      </Button>
                      {site.status === "PUBLISHED" && site.slug ? (
                        <Button
                          href={`/sites/${encodeURIComponent(site.slug)}`}
                          variant="ghost"
                          className="h-8 px-3 text-xs"
                        >
                          Preview site
                        </Button>
                      ) : null}
                      <Button
                        href={`/app/sites/${site.id}/setup`}
                        variant="ghost"
                        className="h-8 px-3 text-xs"
                      >
                        Redo setup
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        className="h-8 px-3 text-xs"
                        disabled={isBusy}
                        onClick={() => void handleDuplicate(site)}
                      >
                        {isBusy ? "Working…" : "Duplicate"}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        className="h-8 px-3 text-xs text-destructive hover:text-destructive"
                        disabled={isBusy}
                        onClick={() => {
                          resetTransient();
                          setPendingDelete(site);
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="shrink-0 border-t border-border px-5 py-3">
          <div className="flex flex-wrap justify-between gap-2">
            <Button href="/app/sites/new" variant="outline" className="text-xs">
              Create new site
            </Button>
            <Button type="button" variant="secondary" onClick={handleClose}>
              Done
            </Button>
          </div>
        </footer>

        {pendingDelete ? (
          <DeleteConfirmOverlay
            siteName={pendingDelete.name}
            busy={busySiteId === pendingDelete.id}
            onCancel={() => setPendingDelete(null)}
            onConfirm={() => void handleDeleteConfirm()}
          />
        ) : null}
      </div>
    </div>
  );
}

function buildCopyLabel(sourceName: string): string {
  const label = `Copy of ${sourceName.trim()}`;
  return label.length > 80 ? `${label.slice(0, 77)}…` : label;
}

function DeleteConfirmOverlay({
  siteName,
  busy,
  onCancel,
  onConfirm,
}: {
  siteName: string;
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const headingId = useId();

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center rounded-lg bg-background/95 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="w-full max-w-sm rounded-lg border border-destructive/30 bg-background p-5 shadow-lg"
      >
        <h3 id={headingId} className="text-sm font-semibold text-foreground">
          Delete &ldquo;{siteName}&rdquo;?
        </h3>
        <p className="mt-2 text-xs text-muted-foreground">
          This permanently removes the site, all saved drafts, and published
          snapshots. This cannot be undone.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            disabled={busy}
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 sm:w-auto"
            disabled={busy}
            onClick={onConfirm}
          >
            {busy ? "Deleting…" : "Delete site"}
          </Button>
        </div>
      </div>
    </div>
  );
}
