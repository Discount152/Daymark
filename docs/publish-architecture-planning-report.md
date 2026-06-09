# AtlasFront Sprint 175 Report — Publish Architecture Planning

## 1. Preflight

- **Starting commit:** `15b7a48` — `docs(platform): fix Sprint 174 report follow-up note`
- **Working tree before changes:** `.cursor/` untracked (intentionally not committed); otherwise clean
- **Pull status:** Already up to date with `origin/main`
- **Sprint 174 review inspected:** [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md), [`editor-save-navigation-safety-review-report.md`](editor-save-navigation-safety-review-report.md)
- **Sprint 174 verdict confirmed:** Healthy enough to build on
- **Publish-adjacent planning inspected:** [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md) (§4 PublishedSnapshot boundary), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md)
- **Source inspected (no changes):** `prisma/schema.prisma`, `src/app/app/sites/[siteId]/editor/page.tsx`, `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`, `src/app/app/page.tsx`, `src/app/app/sites/new/page.tsx`, `src/platform/schema/defaults/`, `src/platform/schema/`, `src/platform/rendering/`, `src/platform/editor/`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass
- **`pnpm prisma generate`:** Not re-run; existing generated client sufficient for validate/lint/typecheck/build (no schema changes this sprint)

## 2. Summary Of Planning

- **Docs-only planning sprint** — no publish implementation, no public routes, no Prisma changes.
- **Save draft ≠ publish** — save updates private `PageDraft`; publish copies **saved** drafts into a public snapshot.
- **Recommended v1 data model:** Site-level **`PublishedSnapshot`** — one row per publish with bundled `siteSchema` + all `pageSchemas` (Option A).
- **Future API (plan only):** `POST /api/sites/[siteId]/publish` — auth, ownership, stricter validation, transactional snapshot write.
- **Public routes phased:** Owner-only published preview first (`/app/sites/[siteId]/published-preview` planned); public `/sites/[siteSlug]` deferred until `Site.slug` migration.
- **Draft-after-publish:** `PageDraft` diverges privately; UI concept **Unpublished changes** when drafts newer than snapshot (diff deferred).
- **Failed publish:** Transaction rollback — no public output change.
- **Recommended Sprint 176:** PublishedSnapshot Data Model Scaffold (Prisma model + migration only).

## 3. Source Files Created

None — docs-only planning sprint.

## 4. Source Files Updated

None — docs-only planning sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-architecture-planning.md` | Durable publish architecture blueprint |
| `docs/publish-architecture-planning-report.md` | Sprint 175 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 175 complete; Sprint 176 pointer |
| `docs/start-here.md` | Publish planning status; next sprint |
| `docs/documentation-map.md` | Sprint 175 entries |
| `docs/framework-backlog.md` | Publish planning done; PublishedSnapshot scaffold next |
| `docs/core-boundary.md` | Sprint 175 note |
| `docs/public-usage-matrix.md` | Publish architecture planning row |

## 7. Main Sprint Areas Covered

### 4.1 Save draft vs publish boundary

- Save = private owner working copy in `PageDraft`.
- Publish = intentional action from **saved** DB drafts only; never from unsaved client state.
- Safest v1: publish button reads DB; optional save-then-publish deferred.

### 4.2 Published data shape

- **Option A chosen:** site-level `PublishedSnapshot` JSON bundle.
- Options B (per-page) and C (hybrid) deferred.
- Planned fields documented; not implemented.

### 4.3 Ownership and authorization

- `session.user.id === Site.ownerUserId` required.
- No anonymous publish; no publish from `/platform/editor`.

### 4.4 Publish API boundary

- `POST /api/sites/[siteId]/publish` planned — auth, ownership, validation, transactional write.
- Conceptual response shape documented.

### 4.5 Validation boundary

- Draft save: schema-safe storage with warnings.
- Publish: stricter visitor-readiness (home page, all nav pages drafted, hero/page-hero text required, etc.).

### 4.6 Public route model

- Phase 1: owner-only published preview (authenticated).
- Phase 2: `/sites/[siteSlug]` and `/sites/[siteSlug]/[pageSlug]` after `Site.slug` migration.
- Custom domains, sitemap, preview share links — deferred.

### 4.7 Publish UI boundary

- Future: persisted editor top bar + app list badges.
- Honest copy: Publish, Published, Unpublished changes, Last published — not Live/Synced/Autosaved.

### 4.8 Draft after publish

- Snapshot frozen for public render; drafts editable privately; re-publish overwrites v1 snapshot.

### 4.9 Failure modes

- All failures leave public output unchanged; publish transactional.

### 4.10 Deferrals

- Full deferral list in planning doc — no implementation this sprint.

### Recommended architecture decision

- **Site-level `PublishedSnapshot`** — atomic publish, simple public read path, aligns with onboarding copy model and Sprint 145 boundary note.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish implementation | Yes |
| No publish API route | Yes |
| No publish button / publish UI | Yes |
| No `PublishedSnapshot` model | Yes |
| No Prisma schema changes | Yes |
| No new migration | Yes |
| No public site routes | Yes |
| No route generation | Yes |
| No custom domains / sitemap / SEO automation | Yes |
| No autosave / beforeunload / sign-out intercept | Yes |
| Contact 501 preserved | Yes (no contact changes) |
| No provider SDK wiring | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |
| No `src/**` changes | Yes |

**Grep / inspection summary:**

- `rg PublishedSnapshot prisma` — no matches
- `rg '/publish' src/app` — no publish API route (only comment strings mentioning "no publish")
- Build route list — no `/sites/[siteSlug]` or publish API
- `prisma/migrations/` — only `20260607192550_init` (unchanged)

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass |
| No Prisma schema changes | Confirmed |
| No new migration | Confirmed |
| No publish API | Confirmed |
| No publish UI | Confirmed |
| No `PublishedSnapshot` model | Confirmed |
| No public site route | Confirmed |
| No contact provider wiring | Confirmed |

## 10. Runtime / Docs Check Notes

- Current Prisma models: `User`, `Site` (`DRAFT` \| `ARCHIVED`), `PageDraft` — no publish storage.
- Persisted editor loop unchanged: sign in → `/app` → create → editor → save draft → reload persists; navigation guard when dirty (Sprint 173).
- Sprint 174 caveats still apply: stale panel copy, refresh unguarded, sign-out unguarded — documented; not blockers for publish planning.
- Planning doc cites actual file names from repo; no `docs/agent-handoff.md`.

## 11. Commit

- **Commit hash:** `8edc147` — `docs(platform): plan publish architecture`
- **Commit message:** `docs(platform): plan publish architecture`
- **Pushed to origin/main:** Yes (`15b7a48..8edc147`)
- **Follow-up commits:** `ad14fca` — `docs(platform): fix Sprint 175 report commit note`

## 12. Remaining Caveats / Follow-Up

- `Site.slug` not in schema yet — required before public `/sites/...` routes.
- `SiteStatus.PUBLISHED` enum value not added — planned in data model sprint.
- Publish validation module not built — separate sprint after model scaffold.
- Owner preview route not built — gates public URL exposure.
- Content diff for "Unpublished changes" deferred — timestamp/hash heuristic planned only.
- Sprint 174 editor caveats (panel copy, refresh/sign-out unguarded) remain; repair deferred.

## 13. Recommended Next Sprint

**AtlasFront Sprint 176 — PublishedSnapshot Data Model Scaffold**

Add Prisma `PublishedSnapshot` model, migration, and typed JSON accessors — **no** publish API, **no** publish button, **no** public routes. Architecture is concrete enough to scaffold safely.

**Not recommended next:** Full publish implementation or public routes — prerequisites (model, validation, owner preview) must land first.

**Option C (Publish Validation Architecture Planning) deferred** — validation rules are documented in Sprint 175; model scaffold is the tighter next step.
