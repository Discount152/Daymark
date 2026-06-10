# Site manager — delete and duplicate (Note B)

## Problem

The `/app` dashboard listed sites with Open editor / Preview only. Owners could not
duplicate a working site or remove one they no longer need.

## Solution

Phased implementation:

1. **`deleteOwnedSite`** — owner-scoped delete; `PageDraft` + `PublishedSnapshot` cascade via Prisma.
2. **`duplicateOwnedSite`** — clones `Site` + all `PageDraft` rows; new slug; status always `DRAFT`;
   published snapshots are **not** copied (duplicate must be published separately). Duplicates keep
   the source site's folder assignment.
3. **Dashboard UI** — **Manage sites** opens a modal (bookmark-manager style) with Open editor,
   Preview site, Duplicate, Delete per row. Delete requires an in-modal confirmation.
4. **Site folders** — `SiteFolder` model + optional `Site.folderId`. Create/delete folders and move
   sites from the manager modal. `/app` lists folder filter chips; deleting a folder uncategorizes its
   sites (does not delete sites).

Server actions: `src/app/(daymark)/app/site-actions.ts` (`revalidatePath("/app")` after mutations).

Platform: `create-site-folder.ts`, `move-site-to-folder.ts`, `delete-site-folder.ts`.

## Verify

```bash
pnpm test   # includes buildDuplicateSiteName
pnpm lint && pnpm typecheck && pnpm build
```

Manual: `/app` → Manage sites → create folder → move site → filter by folder → duplicate → delete with confirm.

## Deferred

- Folder rename and drag-and-drop ordering.
