# AtlasFront Sprint 145 Report — Site And Page Draft Data Model Planning

## 1. Preflight

- **Starting commit:** `864847c` — `docs(platform): finalize Sprint 144 report metadata` (feature `2a9a90c`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `site-schema.ts`, `page-schema.ts`, `site-schema-defaults.ts`, `page-schema-defaults.ts`, `get-site-schema-default.ts`, `site-page-collection.ts`, `editor-draft-workspace.tsx`, `update-section-prop-path.ts`, `editable-hero-section-panel.tsx`, `editable-page-hero-section-panel.tsx`, `platform/editor/page.tsx`, `schema-demo/page.tsx`, `src/app/`, `package.json`
- **Docs inspected:** Sprint 144 auth/ownership planning/report, Sprint 143 persistence planning/report, Sprint 142 cutline, editable panel docs, editor shell architecture, visual builder architecture, strategic direction, gated-work registry, core-boundary, public-usage matrix, framework backlog, hub docs. **`docs/contributor-handoff.md` — absent (`9ae839d`); not recreated.**
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Planning

- **Answer:** **SiteRecord** = ownership/lifecycle + site shell (`SiteSchema` with page stubs); **PageDraftRecord** = full **`PageSchema` JSON** keyed by **`(siteId, pageId)`**; manual save sends one page snapshot; editor loads SiteRecord + selected PageDraftRecord; **PublishedSnapshot deferred**.
- Tool-agnostic contracts defined before ORM/auth/save implementation.
- **No source changes** — docs-only planning.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/site-page-draft-data-model-planning.md` | Durable Sprint 145 data model planning |
| `docs/site-page-draft-data-model-planning-report.md` | Sprint 145 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 145 complete; Sprint 146 pointer |
| `docs/auth-site-ownership-architecture-planning.md` | Cross-reference Sprint 145 complete |
| `docs/draft-persistence-architecture-planning.md` | Data model alignment |
| `docs/public-usage-matrix.md` | Data model planning status |

## 5. Planning Areas Covered

### Data Model Purpose

Define record shapes before tool selection — planning only.

### SiteRecord Shape

New persisted `id`, `ownerUserId`, lifecycle fields, `siteSchema` shell with page stubs; slug/domain deferred.

### PageDraftRecord Shape

Full `PageSchema` per `(siteId, pageId)`; `lastSavedAt`, `updatedByUserId`.

### PublishedSnapshot Boundary

Conceptual only — deferred to publish planning.

### ID / Key Strategy

New SiteRecord.id; preserve PageSchema/section ids from seed copy.

### Schema Payload Boundary

Page content in PageDraftRecord; site nav/index in SiteRecord.siteSchema.

### Seed Copy / Onboarding Model

Copy defaults into owned records; seeds immutable.

### Editor Load Contract

Load SiteRecord + selected PageDraftRecord; same EditorDraftWorkspace props shape.

### Save Contract

PUT full PageSchema for one page; owner authz; replace snapshot.

### Dirty / Revision Boundary

Client compare to last loaded snapshot; lastSavedAt on server; history deferred.

### Validation Boundary

Draft save allows incomplete with warnings; calculated not stored.

### Auth Provider Dependency

Abstract ownerUserId; provider deferred to Sprint 146.

### Storage / ORM Boundary

No ORM/database choice in Sprint 145.

### API / Server Boundary

Read/write operations and authz defined; not implemented.

### Next Sprint Decision

Sprint 146 — Auth Provider And Session Strategy Planning.

### Deferrals

Documented in planning doc §16.

## 6. Guardrail Confirmation

All guardrails confirmed — no auth, DB, save, fake state, contributor-handoff recreation, or editor regressions. Contact 501 preserved.

## 7. Verification Results

- **git status:** Clean before Sprint 145 doc edits
- **lint / typecheck / build:** Pass
- **build route output:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **source-boundary / forbidden implementation:** No auth/DB/save in `src/` or `package.json`
- **data-model planning search:** Documented in new planning doc
- **schema-demo / editor preservation:** Pass
- **contributor handoff removal check:** `docs/contributor-handoff.md` absent
- **contact/provider search:** 501 unchanged

## 8. Commit

- **Commit created:** Yes (at push time)
- **Primary commit hash:** `8c6f190`
- **Commit message:** `docs(platform): plan site page draft data model`
- **Pushed to main:** Yes

## 9. Remaining Caveats / Follow-Up

- Page stubs vs full pages in siteSchema.pages — implementation must enforce stub shape on onboarding.
- Save API path naming deferred to save boundary sprint.
- Auth provider not chosen.

## 10. Recommended Sprint 146

**AtlasFront Sprint 146 — Auth Provider And Session Strategy Planning**

Record shapes and save/load contracts are defined. Save implementation requires mapping session → `ownerUserId` before database or save API work.
