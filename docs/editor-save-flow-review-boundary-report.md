# AtlasFront Sprint 171 Report — Editor Save Flow Review And Boundary

## 1. Preflight

- **Starting commit:** `648d0a3` — `docs(platform): note Sprint 170 push in report`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** Persisted editor page, draft save API route, preview resolvers, `ReadOnlyEditorShell`, `EditorDraftWorkspace`, editable panels, platform editor, schema-demo paths
- **Docs inspected:** Sprint 169–170 reports, draft save architecture docs, hub docs
- **Current official docs checked:** React `useState`; Next.js Client Components; `fetch` from client; Auth.js session cookies (runtime context); Sprint 169 API contract
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Review

- **Verdict: Save flow is healthy enough to build on** — no repair sprint required before publish planning or more editing surfaces.
- **Full browser loop verified** on owned site `cmq52cign0001ugog1g3i6aqe`: edit hero title → Unsaved changes → Save draft → Draft saved → refresh → saved title persists.
- **Boundaries confirmed:** `saveTarget` only on persisted PageDraft load; `/platform/editor` and `/platform/schema-demo` have no save UI or fetch; save ≠ publish; no autosave.
- **Caveats documented:** unsaved edits lost on page/section navigation (acceptable v1); stale “not saved” copy inside editable panels on persisted editor; minor hydration warning from `toLocaleString()` on `lastSavedAt`.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-save-flow-review-boundary-report.md` | Sprint 171 evidence report |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 171 complete; save flow verified; Sprint 172 pointer |
| `docs/start-here.md` | Save flow review status |
| `docs/documentation-map.md` | Sprint 171 entry |
| `docs/framework-backlog.md` | Save flow review done |
| `docs/public-usage-matrix.md` | Persisted editor save loop verified |
| `docs/core-boundary.md` | Sprint 171 note |
| `docs/editor-save-ui-dirty-state-scaffold-report.md` | Browser E2E verified cross-ref |
| `docs/draft-save-api-scaffold-report.md` | UI + E2E verified cross-ref |

## 5. Review Areas Covered

### Save Target Boundary

- `saveTarget` set only in `resolvePersistedEditorPagePreview` when PageDraft exists and parses; missing/invalid draft returns `missingDraftMessage` without `saveTarget` — no save UI.

### Dirty State Boundary

- Initial state clean (`isDirty` false, Save draft disabled).
- Edit sets dirty (“Unsaved changes”, button enabled) — **verified browser**.
- Successful save clears dirty (“Draft saved”, button disabled) — **verified browser**.
- Failed save preserves dirty (code path: early return without updating `lastSavedDraftPage`) — not failure-tested.

### API Call Boundary

- Single save route: `PUT /api/sites/${siteId}/pages/${pageId}/draft` via `buildSaveApiPath`.
- Body includes `pageSchema` and `clientLastKnownSavedAt` when available.
- No other draft save routes in source.

### Refresh Persistence

- **Verified browser:** After saving hero title `Sprint 171 save flow QA title`, full page refresh reloads title from PageDraft.

### Error Handling

- Code preserves `draftPage` on non-200; shows API message or “Save failed — local edits kept.” Not practically failure-tested (DB disconnect not attempted).

### Warning Handling

- `saveWarnings` stored and summarized (“Saved with warnings · N warnings”). Not warning-tested this sprint.

### Navigation Boundary

- Workspace remounts on page/section change (`key` on `EditorDraftWorkspace`); unsaved edits may be lost.
- Honest copy in `PERSISTED_EDITABLE_DRAFT_RESET_NOTICE`.
- **Acceptable for v1** — recommend dedicated unsaved-navigation planning sprint before route-blocking.

### `/platform/editor` Boundary

- **Verified browser + grep:** No Save draft button, no `saveTarget`, no fetch; static-seed copy intact.

### `/platform/schema-demo` Boundary

- **Verified browser + grep:** No save UI, no auth, no editable controls.

### Publish Boundary

- Save remains separate; no publish, route generation, or public output.

### Next-Step Decision

- **Healthy enough to build on.** Recommend **Sprint 172 — Unsaved Navigation Warning Planning** (not publish yet). Minor copy alignment in editable panels can follow without blocking.

## 6. Guardrail Confirmation

All guardrails confirmed — docs-only review; no publish, autosave, new editable types, or platform editor save behavior added.

## 7. Verification Results

- **git status:** Docs changes; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** Pass (via build)
- **prisma migrate status:** Up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** All required routes present
- **save UI checks:** Pass — save UI only in persisted editor paths
- **platform no-save checks:** Pass
- **API preservation checks:** Pass
- **forbidden scope checks:** Pass
- **contact/provider search:** Pass — 501 preserved

## 8. Runtime / Manual QA

- **Local Google credentials available:** Yes
- **Postgres running:** Yes
- **Full save loop result:** **Pass** — edit → Unsaved changes → Saving… → Draft saved
- **Refresh persistence result:** **Pass** — `Sprint 171 save flow QA title` persists after reload
- **Platform editor no-save result:** **Pass** — no Save draft UI
- **Schema demo no-save result:** **Pass** — no save UI
- **Failure behavior result:** Not tested
- **Warning behavior result:** Not tested
- **Issues found:** (1) Editable panel banners still say “not saved” on persisted editor; (2) React hydration warning on `lastSavedAt` locale formatting
- **Reason if not fully tested:** Failure/warning scenarios deferred; core loop verified

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `d73f6a7`
- **Commit message:** `docs(platform): review editor save flow boundary`
- **Follow-up commits, if any:** `9cecc0c` — note Sprint 171 push in report
- **Pushed to main:** Yes (`d73f6a7`, `9cecc0c`)

## 10. Remaining Caveats / Follow-Up

- Unsaved edits lost on page/section navigation — **planned** in Sprint 172 ([`unsaved-navigation-warning-planning.md`](unsaved-navigation-warning-planning.md)); implementation deferred to Sprint 173.
- `EditableHeroSectionPanel` / `EditablePageHeroSectionPanel` static copy still says “temporary local draft · not saved” even when `saveTarget` exists — copy alignment follow-up.
- `formatSavedAt` uses `toLocaleString()` — may trigger hydration mismatch in dev.
- Failure and warning save paths not manually tested.

## 11. Recommended Sprint 172

**AtlasFront Sprint 172 — Unsaved Navigation Warning Planning** — **completed** ([`unsaved-navigation-warning-planning-report.md`](unsaved-navigation-warning-planning-report.md)).

**Reason:** The save loop is verified healthy (edit → save → refresh persists). The largest honest gap is navigation without unsaved-change protection. Publish planning should wait; this planning sprint addresses the documented navigation boundary before adding more editing surfaces or app shell work.

## 12. Recommended Sprint 173

**AtlasFront Sprint 173 — Unsaved Navigation Warning Scaffold**

**Reason:** Sprint 172 defines v1 scope (tree link intercept + Save/Discard/Stay dialog) reusing existing dirty state and PUT API. Implementation is the natural next step before publish planning or app navigation shell.
