# Site manager — delete and duplicate (Note B)

## Problem

The `/app` dashboard listed sites with Open editor / Preview only. Owners could not
duplicate a working site or remove one they no longer need.

## Solution

Phased implementation (folders deferred — needs schema):

1. **`deleteOwnedSite`** — owner-scoped delete; `PageDraft` + `PublishedSnapshot` cascade via Prisma.
2. **`duplicateOwnedSite`** — clones `Site` + all `PageDraft` rows; new slug; status always `DRAFT`;
   published snapshots are **not** copied (duplicate must be published separately).
3. **Dashboard UI** — **Manage sites** opens a modal (bookmark-manager style) with Open editor,
   Preview site, Duplicate, Delete per row. Delete requires an in-modal confirmation.

Server actions: `src/app/(daymark)/app/site-actions.ts` (`revalidatePath("/app")` after mutations).

## Verify

```bash
pnpm test   # includes buildDuplicateSiteName
pnpm lint && pnpm typecheck && pnpm build
```

Manual: `/app` → Manage sites → duplicate (copy appears at top after refresh) → delete with confirm.

## Deferred

**Folder organization** — requires a new Prisma field/model and UX design; not shipped in Note B.
