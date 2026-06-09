# AtlasFront Sprint 172 Report — Unsaved Navigation Warning Planning

## 1. Preflight

- **Starting commit:** `df99411` — `docs(platform): align Sprint 171 hub doc cross-refs`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `EditorDraftWorkspace`, `ReadOnlyEditorShell`, `EditorLayoutTree`, `get-editor-layout-tree`, section href builders, persisted editor page, `/app` sign-out, editable panels/copy
- **Docs inspected:** Sprint 171 save flow review, Sprint 170 save UI report, draft save API docs, hub docs
- **Current official docs checked:** Next.js Link/navigation; App Router client transitions; React client state; MDN `beforeunload` limitations
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Planning

- Planned **unsaved navigation warning** for persisted editor — addresses Sprint 171’s largest honest gap (edits lost on tree navigation).
- **v1 scope:** Intercept layout tree **page** and **section** `<Link>` clicks when `saveTarget && isDirty`; confirmation dialog with Save draft and continue / Discard / Stay.
- **Deferred:** `beforeunload`, sign-out intercept (no editor sign-out yet), app shell links, autosave, publish.
- **`/platform/editor` unchanged** — no warning on local-only scaffold.
- **Recommended Sprint 173:** Unsaved Navigation Warning Scaffold.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| None | Docs-only planning sprint. |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| None | Docs-only planning sprint. |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/unsaved-navigation-warning-planning.md` | Durable planning — 19 warning areas |
| `docs/unsaved-navigation-warning-planning-report.md` | Sprint 172 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 172 complete; Sprint 173 pointer |
| `docs/start-here.md` | Navigation warning planning status |
| `docs/documentation-map.md` | Sprint 172 entries |
| `docs/framework-backlog.md` | Planning done; Sprint 173 planned |
| `docs/editor-save-flow-review-boundary-report.md` | Sprint 172 outcome |
| `docs/core-boundary.md` | Sprint 172 note |
| `docs/public-usage-matrix.md` | Navigation warning planning row |

## 7. Unsaved Navigation Warning Planning Areas Covered

### Unsaved Navigation Problem

- Tree page/section links cause RSC navigation or workspace remount; local `draftPage` lost without save.

### Current Save State Model

- `isDirty` and related state in `EditorDraftWorkspace` powers warning gating.

### Navigation Surfaces

- Page/section tree links primary; sign-out on `/app` only; no in-editor app nav yet.

### Warning Scope

- v1: persisted editor tree links when dirty; defer beforeunload and sign-out.

### Warning UX Model

- Dialog: Save draft and continue / Discard changes / Stay here.

### Save Before Navigate

- Reuse PUT save; navigate only on success.

### Discard Behavior

- Restore `lastSavedDraftPage` locally; navigate; no DB writes.

### Stay Behavior

- Close dialog; keep dirty state.

### Page/Section Link Interception Boundary

- Client `onClick` + `preventDefault` when dirty; store `pendingHref`; lift state via provider at shell.

### Server Component / Client Component Boundary

- Editor route stays server; warning logic client-only in shell/tree/workspace.

### `/platform/editor` Boundary

- No `saveTarget`; no warning.

### Browser Refresh / beforeunload Boundary

- Deferred v1.

### Sign-Out Boundary

- Deferred until editor exposes sign-out.

### Failed Save During Navigation

- Stay on page; keep dirty; show error.

### Copy / Honesty Boundary

- Documented; no Published/Autosaved language.

### Accessibility Boundary

- Dialog semantics and focus plan documented.

### Testing Plan

- Manual matrix for Sprint 173.

### Implementation Scope Preview

- Sprint 173 scaffold: provider, tree intercept, dialog, no beforeunload.

### Deferrals

- beforeunload, multi-page buffer, autosave, publish, app shell nav — documented.

## 8. Guardrail Confirmation

All guardrails confirmed — no warning UI, route blocker, beforeunload, autosave, or publish implementation.

## 9. Verification Results

- **git status:** Docs changes; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** Pass (via build)
- **prisma migrate status:** Up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** All required routes present
- **source guardrail checks:** Pass — no beforeunload/pendingHref implementation in `src/`
- **save preservation checks:** Pass
- **platform no-save checks:** Pass
- **forbidden scope checks:** Pass
- **contact/provider search:** Pass — 501 preserved

## 10. Runtime / Docs Check Notes

- **Official docs:** Next.js Link client navigation; React state; beforeunload limitations — summarized in planning doc
- **Client navigation notes:** Intercept via `preventDefault` on Link when dirty
- **beforeunload notes:** Deferred — inconsistent UX
- **Runtime tested:** No — docs-only sprint
- **Reason if not tested:** No source changes

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `77a17ad`
- **Commit message:** `docs(platform): plan unsaved navigation warning`
- **Follow-up commits, if any:** `6f4b05d` — note Sprint 172 push in report
- **Pushed to main:** Yes (`77a17ad`, `6f4b05d`)

## 12. Remaining Caveats / Follow-Up

- Navigation still loses unsaved edits until Sprint 173 implementation.
- Stale editable panel “not saved” copy remains (optional copy-repair sprint).
- Sign-out and refresh warnings still unplanned for implementation.

## 13. Recommended Sprint 173

**AtlasFront Sprint 173 — Unsaved Navigation Warning Scaffold**

**Reason:** Sprint 172 defines clear v1 scope (tree link intercept + dialog + save/discard/stay), reuses existing dirty state and PUT API, and keeps server auth/load intact. Implementation is the natural next step before publish planning or app navigation shell.
