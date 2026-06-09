# AtlasFront Sprint 188 Report — Publish UI Review

## 1. Preflight

- **Starting commit:** `f89fae5` — `docs(platform): fix Sprint 187 report commit note`
- **Branch:** `main`
- **Working tree before changes:** `README.md` had unstaged Sprint 187 status line (reconciled in hub updates)
- **Pull status:** Already up to date with `origin/main`
- **Sprint 187 report inspected:** [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md)
- **Sprint 186 planning inspected:** [`publish-ui-planning.md`](publish-ui-planning.md), [`publish-ui-planning-report.md`](publish-ui-planning-report.md)
- **Preview + publish docs inspected:** owner preview review/scaffold, publish API review, audit, validation harness
- **Source reviewed (no changes):** `editor-publish-control.tsx`, `editor-draft-workspace.tsx`, `read-only-editor-shell.tsx`, editor/preview pages, publish API, `prisma/schema.prisma`
- **Baseline checks before review:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

**Brand context:** Atlas = umbrella; AtlasFront = framework; **Daymark** = placeholder self-service builder name (docs only; no renames).

## 2. Summary Of Review

- **Docs-only review sprint** — no source changes; no new product features.
- **`EditorPublishControl` source review:** Pass — `Publish snapshot` label; `POST` with no body; dirty/saving/publishing disabled; 422 issue list; success copy + private preview link; no public/live/share copy.
- **Editor integration:** Pass — render only when `saveTarget` exists; adjacent to Save draft; publish does not mutate `draftPage` or auto-save.
- **Platform boundary:** Pass — `/platform/editor` has no `saveTarget`; browser snapshot shows no Draft save / Publish controls; copy says “No save or publish”.
- **Runtime QA:** Partial — unsigned publish API **401** verified; platform editor visited; signed-in editor/preview/publish flows **not completed** (Google OAuth manual step).
- **Verdict:** **Healthy Enough To Build On** — recommend Sprint 189 Public Route Model Planning (planning only).

## 3. Source Files Created

None — docs-only review sprint.

## 4. Source Files Updated

None — docs-only review sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-ui-review-report.md` | Sprint 188 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-ui-scaffold-report.md` | Sprint 188 forward pointer |
| `docs/publish-ui-planning.md` | Review complete status |
| `docs/owner-published-preview-review-report.md` | Publish stack forward pointer |
| `docs/publish-api-review-report.md` | Forward pointer |
| `docs/publish-feature-audit-2026-06-08.md` | Next step |
| `README.md` | Sprint 188 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 188 entry |
| `docs/framework-backlog.md` | Review done |
| `docs/core-boundary.md` | Sprint 188 note |
| `docs/public-usage-matrix.md` | Publish UI reviewed row |

## 7. Main Sprint Areas Covered

### 3.1 Publish control — source-verified pass

| Check | Result |
| ----- | ------ |
| Button `Publish snapshot` | Yes — line 180 |
| `POST /api/sites/${siteId}/publish` | Yes — no body |
| Blocked while dirty/saving/publishing | Yes — `publishDisabled` + early return |
| 422 → issue list | Yes — `validation_failed` branch |
| Success message | Yes — “Published snapshot created…” |
| Warnings on success | Yes — non-blocking list |
| Preview link | Yes — `/app/sites/${siteId}/published-preview` |
| No public/live copy | Yes |

### 3.2 Editor integration — source-verified pass

- `EditorPublishControl` only inside `{saveTarget ? ...}` block in `editor-draft-workspace.tsx`.
- `handlePublish` does not touch `draftPage`, `lastSavedDraftPage`, or `saveDraft`.
- Unsaved navigation guard unchanged (`EditorDirtyNavigationProvider`).

### 3.3 Platform boundary — runtime + source pass

- `resolveEditorShellPagePreview()` never sets `saveTarget`.
- Browser `/platform/editor`: no Publishing panel; status “No save or publish · No accounts”.

### 3.4 Copy — pass

No Go live / Launch / View live / Public URL / Share / Make public in publish UI paths.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| Publish UI only in persisted editor | Yes |
| No publish on `/platform/editor` or schema-demo | Yes |
| No public `/sites` route | Yes — build output |
| No `Site.slug` | Yes |
| No app list publish status | Yes |
| No public/live/share copy in publish UI | Yes |
| Contact 501 preserved | Yes |
| `docs/contributor-handoff.md` not recreated | Yes |

**Local QA sites (not committed):** `cmq5g9tjc000qug6cdrvwm7wp` (publishable + snapshots), `cmq53722n000iug6caf4yx6me` (validation candidate per Sprint 181).

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 |
| `pnpm build` | Pass |
| `Publish snapshot` grep | `editor-publish-control.tsx` + persisted shell copy only |
| Forbidden live/public grep in editor publish paths | None |
| `git diff -- src prisma package.json` | Empty (docs only) |

## 10. Runtime / Manual QA Notes

| Scenario | Method | Result |
| -------- | ------ | ------ |
| **4.1 Owner preview spot-check** | Browser unsigned | Redirect to sign-in — signed-in QA **not completed** |
| **4.2 Persisted editor clean state** | Source | Pass — control gated on `saveTarget` |
| **4.3 Dirty state block** | Source | Pass — `publishDisabled` includes `isDirty`; helper copy present |
| **4.4 Save then publish** | Source + API 401 | Publish API contract verified unsigned; signed-in flow **deferred** |
| **4.5 Preview link** | Source | Pass — `previewPath` under `/app/.../published-preview` |
| **4.6 Validation failure UI** | Source + Sprint 181 precedent | 422 branch renders issues; runtime **deferred** |
| **4.7 Warnings on success** | Source | Pass — warning list in success block |
| **4.8 Platform boundary** | Browser + source | Pass — `/platform/editor` has no publish UI |
| **Publish API unsigned** | HTTP | **401** `unauthenticated` |

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `19b4444` — `docs(platform): review publish ui` |
| **Message** | `docs(platform): review publish ui` |
| **Pushed to `origin/main`** | Yes — `19b4444` on `main` |

## 12. Remaining Caveats / Follow-Up

- Signed-in save-then-publish + preview-link click-through still recommended as human spot-check before public-route planning implementation.
- Sprint 181 HTTP **200** publish capture caveat unchanged.
- `pnpm prisma generate` Windows EPERM may still occur.

## 13. Recommended Next Sprint

**Verdict: Healthy Enough To Build On**

**Sprint 189 — Public Route Model Planning** — complete ([`public-route-model-planning.md`](public-route-model-planning.md)). **Next:** Sprint 190 — Site Slug Data Model Scaffold.
