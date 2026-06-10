"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";

import type {
  DashboardFolder,
  DashboardSite,
} from "@/components/app/dashboard-site-types";
import {
  formatSiteStatus,
  formatSiteUpdatedAt,
  statusBadgeClasses,
} from "@/components/app/site-status";
import {
  createFolderAction,
  deleteFolderAction,
  deleteSiteAction,
  duplicateSiteAction,
  moveSiteToFolderAction,
} from "@/app/(daymark)/app/site-actions";
import { MAX_FOLDER_NAME_LENGTH } from "@/platform/sites/create-site-folder";

type SiteManagerModalProps = {
  sites: DashboardSite[];
  folders: DashboardFolder[];
  open: boolean;
  onClose: () => void;
};

type PendingDelete = DashboardSite | null;

export function SiteManagerModal({
  sites,
  folders,
  open,
  onClose,
}: SiteManagerModalProps) {
  const router = useRouter();
  const titleId = useId();
  const folderNameId = useId();
  const [pendingDelete, setPendingDelete] = useState<PendingDelete>(null);
  const [pendingFolderDelete, setPendingFolderDelete] =
    useState<DashboardFolder | null>(null);
  const [busySiteId, setBusySiteId] = useState<string | null>(null);
  const [busyFolderId, setBusyFolderId] = useState<string | null>(null);
  const [folderDraft, setFolderDraft] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const resetTransient = useCallback(() => {
    setActionError(null);
    setActionNotice(null);
  }, []);

  const handleClose = useCallback(() => {
    setPendingDelete(null);
    setPendingFolderDelete(null);
    resetTransient();
    setBusySiteId(null);
    setBusyFolderId(null);
    setFolderDraft("");
    onClose();
  }, [onClose, resetTransient]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !pendingDelete && !pendingFolderDelete) {
        event.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose, pendingDelete, pendingFolderDelete]);

  if (!open) {
    return null;
  }

  async function handleCreateFolder() {
    resetTransient();
    setBusyFolderId("create");
    try {
      const result = await createFolderAction(folderDraft);
      if (!result.ok) {
        setActionError(result.error);
        return;
      }
      setFolderDraft("");
      setActionNotice("Folder created.");
      router.refresh();
    } finally {
      setBusyFolderId(null);
    }
  }

  async function handleMoveSite(siteId: string, folderId: string | null) {
    resetTransient();
    setBusySiteId(siteId);
    try {
      const result = await moveSiteToFolderAction(siteId, folderId);
      if (!result.ok) {
        setActionError(result.error);
        return;
      }
      router.refresh();
    } finally {
      setBusySiteId(null);
    }
  }

  async function handleDeleteFolderConfirm() {
    if (!pendingFolderDelete) {
      return;
    }
    resetTransient();
    setBusyFolderId(pendingFolderDelete.id);
    try {
      const result = await deleteFolderAction(pendingFolderDelete.id);
      if (!result.ok) {
        setActionError(result.error);
        return;
      }
      setPendingFolderDelete(null);
      setActionNotice(`Deleted folder "${pendingFolderDelete.name}".`);
      router.refresh();
    } finally {
      setBusyFolderId(null);
    }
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
          if (!pendingDelete && !pendingFolderDelete) {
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
            Open, preview, duplicate, or delete sites. Organize sites into folders.
            Duplicating copies your saved drafts only — not published snapshots.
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

          <section className="mb-4 space-y-3 rounded-md border border-border bg-surface-muted/10 p-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Folders
            </h3>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex-1 space-y-1">
                <Label htmlFor={folderNameId} className="sr-only">
                  New folder name
                </Label>
                <Input
                  id={folderNameId}
                  value={folderDraft}
                  maxLength={MAX_FOLDER_NAME_LENGTH}
                  placeholder="New folder name"
                  onChange={(event) => setFolderDraft(event.target.value)}
                />
              </div>
              <Button
                type="button"
                variant="outline"
                className="h-10 shrink-0 text-xs"
                disabled={busyFolderId === "create"}
                onClick={() => void handleCreateFolder()}
              >
                {busyFolderId === "create" ? "Creating…" : "Create folder"}
              </Button>
            </div>
            {folders.length > 0 ? (
              <ul className="space-y-2" aria-label="Your folders">
                {folders.map((folder) => (
                  <li
                    key={folder.id}
                    className="flex items-center justify-between gap-2 rounded border border-border px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-foreground">{folder.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-7 px-2 text-destructive hover:text-destructive"
                      disabled={busyFolderId === folder.id}
                      onClick={() => {
                        resetTransient();
                        setPendingFolderDelete(folder);
                      }}
                    >
                      Delete
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">
                No folders yet. Create one to group related sites.
              </p>
            )}
          </section>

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
                    <div className="space-y-2">
                      <label className="block text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                        Folder
                      </label>
                      <select
                        className="h-8 w-full rounded-md border border-border bg-background px-2 text-xs"
                        value={site.folderId ?? ""}
                        disabled={isBusy}
                        onChange={(event) => {
                          const value = event.target.value;
                          void handleMoveSite(
                            site.id,
                            value.length > 0 ? value : null,
                          );
                        }}
                      >
                        <option value="">Uncategorized</option>
                        {folders.map((folder) => (
                          <option key={folder.id} value={folder.id}>
                            {folder.name}
                          </option>
                        ))}
                      </select>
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

        {pendingFolderDelete ? (
          <FolderDeleteConfirmOverlay
            folderName={pendingFolderDelete.name}
            busy={busyFolderId === pendingFolderDelete.id}
            onCancel={() => setPendingFolderDelete(null)}
            onConfirm={() => void handleDeleteFolderConfirm()}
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

function FolderDeleteConfirmOverlay({
  folderName,
  busy,
  onCancel,
  onConfirm,
}: {
  folderName: string;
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
          Delete folder &ldquo;{folderName}&rdquo;?
        </h3>
        <p className="mt-2 text-xs text-muted-foreground">
          Sites in this folder move to Uncategorized. The sites themselves are not
          deleted.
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
            {busy ? "Deleting…" : "Delete folder"}
          </Button>
        </div>
      </div>
    </div>
  );
}
