# AtlasFront Sprint 173 Report — Unsaved Navigation Warning Scaffold

## 1. Preflight

- **Starting commit:** `aa95d31` — `docs(platform): fix Sprint 172 report follow-up note`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Sprint 172 planning inspected:** [`unsaved-navigation-warning-planning.md`](unsaved-navigation-warning-planning.md) — v1 tree intercept + Save/Discard/Stay dialog
- **Source inspected:** `editor-draft-workspace.tsx`, `read-only-editor-shell.tsx`, `editor-layout-tree.tsx`, `get-editor-layout-tree.ts`, `editor-section-selection.ts`, persisted editor page route
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Implementation

- Implemented **unsaved navigation warning scaffold** on persisted editor `/app/sites/[siteId]/editor`.
- **Guarded surfaces:** layout tree page + section links when `saveTarget && isDirty && !isSaving`.
- **Dialog:** Unsaved draft changes — Stay here / Discard changes / Save draft and continue.
- **Save logic:** Refactored `saveDraft(): Promise<boolean>` in `EditorDraftWorkspace`; shared by Save draft button and dialog.
- **Architecture:** Server editor route unchanged; client `EditorShellBody` + `EditorDirtyNavigationProvider` wraps tree + workspace.
- **`/platform/editor`:** No `saveTarget` → guard inactive; links behave as before.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/editor/editing/editor-dirty-navigation-context.tsx` | Client context — pending navigation, dialog actions, guard state |
| `src/platform/editor/editing/guarded-editor-link.tsx` | Intercepts tree `<Link>` clicks when dirty |
| `src/platform/editor/editing/unsaved-changes-dialog.tsx` | Accessible warning dialog |
| `src/platform/editor/editing/editor-shell-body.tsx` | Client shell wrapper — provider, tree, workspace, dialog |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | `saveDraft()` refactor; registers navigation API with provider |
| `src/platform/editor/layout-tree/editor-layout-tree.tsx` | Client component; uses `GuardedEditorLink` for page/section links |
| `src/platform/editor/read-only-editor-shell.tsx` | Delegates body to `EditorShellBody`; server auth/load unchanged |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/unsaved-navigation-warning-scaffold-report.md` | Sprint 173 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 173 complete; Sprint 174 pointer |
| `docs/start-here.md` | Navigation warning shipped status |
| `docs/documentation-map.md` | Sprint 173 catalog entry |
| `docs/framework-backlog.md` | Scaffold done; review sprint planned |
| `docs/core-boundary.md` | Sprint 173 platform note |
| `docs/public-usage-matrix.md` | Unsaved navigation warning shipped row |
| `docs/unsaved-navigation-warning-planning.md` | Implementation status note |

## 7. Main Sprint Areas Covered

### Guard activation

- Active only when `saveTarget` exists (persisted editor with saveable draft).
- Gate: `isDirty && !isSaving`.

### Tree link interception

- `GuardedEditorLink` wraps page and section tree links.
- Modifier clicks (Ctrl/Cmd/Shift/Alt) not intercepted — opens new tab/window per browser default.
- Clean state: normal Next.js client navigation.

### Dialog UX

- Heading: Unsaved draft changes
- Body: honest draft-only copy; no publish/autosave language
- Actions: Stay here, Discard changes, Save draft and continue
- Escape and backdrop click behave as Stay here

### Save before navigate

- Reuses PUT draft API via `saveDraft()`.
- Navigates with `router.push(pendingHref)` only on success.

### Discard

- Restores `lastSavedDraftPage` locally; no API call; navigates.

### Failed save

- Dialog stays open; `saveError` shown; no navigation.

### Server boundary

- `/app/sites/[siteId]/editor/page.tsx` remains server component.

### Platform boundary

- `/platform/editor` and `/platform/schema-demo` unchanged — no save, no effective guard.

## 8. Guardrail Confirmation

- **No beforeunload:** Yes
- **No sign-out intercept:** Yes
- **No app-shell intercept:** Yes
- **No autosave:** Yes
- **No publish:** Yes
- **No route generation:** Yes
- **No new editable section types:** Yes
- **Contact 501 preserved:** Yes
- **docs/agent-handoff.md not recreated:** Yes
- **`.env` not committed:** Yes

## 9. Verification Results

- **prisma validate:** Pass
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **beforeunload grep:** None in `src/`
- **platform no-save checks:** Pass
- **forbidden scope checks:** Pass
- **contact 501:** Pass

## 10. Runtime / Manual QA Notes

**Site:** `cmq52cign0001ugog1g3i6aqe` on `localhost:3000`

| Test | Result |
| --- | --- |
| Clean page link navigation | Pass — no dialog |
| Dirty → dialog appears | Pass |
| Stay here | Pass — URL unchanged, edits kept |
| Discard changes | Pass — navigated, local edit reverted, DB unchanged |
| Save draft and continue | Pass — saved, navigated, reload shows new title |
| Save failure during navigation | Not manually tested — code path returns false, no `router.push` |

**Platform editor / schema-demo:** Not re-tested browser; guard inactive without `saveTarget` (grep + architecture).

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `cd7c011`
- **Commit message:** `feat(platform): scaffold unsaved editor navigation warning`
- **Follow-up commits, if any:** `278b43c` — note Sprint 173 push in report
- **Pushed to main:** Yes (`cd7c011`, `278b43c`)

## 12. Remaining Caveats / Follow-Up

- No `beforeunload` for refresh/close.
- No sign-out or app-shell link interception.
- Stale editable panel “temporary local draft · not saved” copy on persisted editor (pre-existing).
- `toLocaleString()` hydration warning in dev (pre-existing).
- Dialog lacks full focus trap (documented).
- Save failure during navigation not manually failure-tested.

## 13. Recommended Next Sprint

**AtlasFront Sprint 174 — Editor Save And Navigation Safety Review**

**Reason:** Combined save + navigation warning behavior should be reviewed in browser before publish architecture or broader app navigation work.
