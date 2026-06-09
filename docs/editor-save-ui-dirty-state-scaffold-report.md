# AtlasFront Sprint 170 Report — Editor Save UI And Dirty State Scaffold

## 1. Preflight

- **Starting commit:** `abc69c9` — `docs(platform): fix Sprint 169 report follow-up commit note`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** Draft save API route, persisted editor preview resolver, `EditorDraftWorkspace`, `ReadOnlyEditorShell`, persisted editor page, platform editor page, editable panels, Sprint 169 docs
- **Docs inspected:** `draft-save-api-scaffold-report.md`, `draft-save-api-architecture-planning.md`, persisted editor reports, hub docs
- **Current official docs checked:** React `useState`; Next.js Client Components; `fetch` from client components; Auth.js session cookies (runtime context); Sprint 169 API contract
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Implementation

- Wired **persisted editor save UI** on `/app/sites/[siteId]/editor` only — `saveTarget` prop from server preview when PageDraft exists.
- **`EditorDraftWorkspace`** tracks `draftPage`, `lastSavedDraftPage`, `isDirty`, `isSaving`, `saveError`, `lastSavedAt`, `saveWarnings`; calls **`PUT /api/sites/[siteId]/pages/[pageId]/draft`** via `fetch` with session cookies.
- **Save draft** button in builder panel; honest copy: Unsaved changes, Saving…, Draft saved, Save failed — local edits kept.
- **`/platform/editor`** and **`/platform/schema-demo`** unchanged — no `saveTarget`, no save UI, no fetch.

## 3. Source Files Created

None.

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/editor/editor-shell-page-preview.ts` | `EditorSaveTarget` type on preview result |
| `src/platform/editor/persisted-editor/persisted-editor-page-preview.ts` | Populate `saveTarget` when PageDraft exists |
| `src/platform/editor/read-only-editor-shell.tsx` | Pass `saveTarget`; updated persisted top-bar copy |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | Dirty state, save UI, PUT fetch, success/error handling |
| `src/platform/builder/editable-panel/editable-panel-copy.ts` | Persisted-editor honest copy |
| `src/app/app/sites/[siteId]/editor/page.tsx` | Page intro/metadata copy |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-save-ui-dirty-state-scaffold-report.md` | Sprint 170 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 170 complete; save UI status |
| `docs/start-here.md` | Persisted editor save UI |
| `docs/documentation-map.md` | Sprint 170 entry |
| `docs/framework-backlog.md` | Save UI scaffold done |
| `docs/public-usage-matrix.md` | Editor save UI row |
| `docs/core-boundary.md` | Sprint 170 note |
| `docs/draft-save-api-scaffold-report.md` | UI wired cross-ref |
| `docs/draft-save-api-architecture-planning.md` | Sprint 170 note |
| `docs/persisted-editor-route-read-only-scaffold-report.md` | Save UI wired |

## 7. Editor Save UI And Dirty State Areas Covered

### Save Target Prop

- `saveTarget?: { siteId, pageId, lastSavedAt }` on `EditorShellPagePreviewResult`; set only when persisted PageDraft loads successfully.

### Dirty State

- `lastSavedDraftPage` initialized from `initialPage`; `isDirty` via `JSON.stringify` comparison; clears on successful save.

### Save Draft Button

- In builder panel when `saveTarget` exists; disabled when clean or saving; label "Save draft" / "Saving…".

### Save API Call

- `fetch` PUT with `{ pageSchema: draftPage, clientLastKnownSavedAt }`; session cookies automatic.

### Save Success Handling

- Updates `lastSavedDraftPage`, `lastSavedAt`; clears `saveError`; stores warnings; shows "Draft saved · Saved at …".

### Save Error Handling

- Keeps `draftPage` and dirty state; shows API message or "Save failed — local edits kept."

### Warning Handling

- Shows "Saved with warnings · N warnings" after successful save with warnings.

### Refresh Persistence

- Not browser-tested in Sprint 170 — requires signed-in OAuth session; code path saves to PageDraft via Sprint 169 API. **Sprint 171 browser E2E verified** — edit → save → refresh persists; see [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md).

### Page / Section Navigation Boundary

- Workspace remounts on page/section change; unsaved edits may be lost; honest copy in `PERSISTED_EDITABLE_DRAFT_RESET_NOTICE`.

### `/platform/editor` Boundary

- No `saveTarget`; no save UI; no fetch.

### `/platform/schema-demo` Boundary

- Unchanged.

### No Autosave / Publish Boundary

- Manual save only; no autosave, publish, or route generation.

### Runtime Result

- Build/lint/typecheck pass; platform no-save guardrails pass. Full browser save E2E not verified in Sprint 170 (OAuth session). **Sprint 171 verified** full save loop — see [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md).

### Source / Docs Reality

- Persisted editor has save UI; platform editor does not; docs updated.

## 8. Guardrail Confirmation

All guardrails confirmed — save UI only on persisted editor; no autosave, publish, PageDraft create/upsert, or platform editor save behavior.

## 9. Verification Results

- **git status:** Source + docs changes; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** Pass (via build)
- **prisma migrate status:** Up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** All required routes including `/api/sites/[siteId]/pages/[pageId]/draft`
- **save UI checks:** Pass — save UI in persisted editor paths only
- **platform no-save checks:** Pass — no save in `/platform/editor`
- **API preservation checks:** Pass — Sprint 169 PUT route intact
- **forbidden save-scope checks:** Pass
- **route guardrail checks:** Pass
- **provider boundary checks:** Pass
- **fake data checks:** Pass
- **env safety checks:** `.env` gitignored; not staged
- **schema-demo preservation search:** Pass
- **platform editor preservation search:** Pass
- **existing persisted editor behavior checks:** Pass
- **app site list/onboarding preservation checks:** Pass
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** Pass — 501 preserved

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally)
- **Postgres running:** Yes
- **Save button visibility result:** Code verified — `saveTarget` renders `EditorDraftSaveControls`; not browser-tested
- **Platform editor no-save result:** Verified via grep — no saveTarget/fetch in `src/app/platform`
- **Dirty state result:** Code verified — `isDirty` on JSON comparison; not browser-tested
- **Successful save result:** Not browser-tested — requires OAuth session
- **Refresh persistence result:** Not browser-tested
- **Failed save result:** Not browser-tested
- **Warning result:** Code path stores warnings; not browser-tested
- **No autosave result:** Verified — no `setInterval` or debounced save
- **Database safety result:** Save UI calls existing PUT API only; no create/upsert in client
- **Issues found:** None blocking in static verification
- **Reason if not fully tested:** Full save E2E requires signed-in browser session with owned site

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `0ca26b4`
- **Commit message:** `feat(platform): scaffold editor save ui`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes (`0ca26b4`)

## 12. Remaining Caveats / Follow-Up

- Navigating away with unsaved edits may lose local changes (no beforeunload).
- Multi-page unsaved buffer not implemented.
- ~~Browser save + refresh persistence should be manually verified with OAuth.~~ **Sprint 171 verified** — see [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md).

## 13. Recommended Sprint 171

**AtlasFront Sprint 171 — Editor Save Flow Review And Boundary** — **complete** — see [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md).
