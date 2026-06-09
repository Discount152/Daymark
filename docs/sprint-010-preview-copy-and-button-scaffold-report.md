# Daymark Sprint 10 — Preview Copy And Button Scaffold Report

**Track:** A+B — Product Surface + Platform Experience  
**Type:** Focused implementation  
**Repo:** `F:\Frameworks\Daymark`  
**Base HEAD:** `5d205f9`  
**Sprint commit:** `b5b32f6` — `fix(product): reframe site preview copy`  

---

## 1. Preflight

| Check | Result |
| ----- | ------ |
| Branch | `main` |
| Remote | `https://github.com/Discount152/Daymark` |
| Pre-sprint HEAD | `5d205f9` — docs: finalize Sprint 9 report commit section |
| Working tree | Clean before edits |
| AtlasFront | Unchanged at `62434a7` (`F:\Frameworks\AtlasFront`) |

**Baseline gates (pre-edit):** Not re-run separately; all gates passed after implementation (see §11).

---

## 2. Summary Of Implementation

Reframed customer-facing Daymark copy from hosting-oriented “public route / View public site” language to Sprint 9’s **site preview inside Daymark** model. Added a **Preview site** navigation action in the persisted editor builder panel (uses existing `saveTarget.siteSlug`). No resolver, publish API, Prisma, or export changes.

---

## 3. Repo Boundary Confirmation

| Repo | Touched |
| ---- | ------- |
| Daymark | Yes — copy + editor control + docs |
| AtlasFront | No |

---

## 4. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/platform/editor/editing/editor-site-preview-control.tsx` | Editor **Preview site** link + Phase 1 helper copy |

---

## 5. Source Files Updated

| File | Change |
| ---- | ------ |
| `src/content/pages/product-home.content.ts` | Homepage hero, value, how-it-works step 7, capabilities, publish note, preview note |
| `src/platform/editor/editing/editor-publish-control.tsx` | Publish success copy; **Preview site** link |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | Renders `EditorSitePreviewControl` when `siteSlug` present |
| `src/platform/publishing/owner-published-preview-shell.tsx` | Owner preview copy + **Preview site** link |
| `src/app/(daymark)/app/page.tsx` | Dashboard intro + **Preview site** button |
| `src/app/(daymark)/app/sites/[siteId]/published-preview/page.tsx` | Metadata + page intro |
| `src/platform/editor/editor-shell-page-preview.ts` | Comment on `siteSlug` |
| `src/app/sites/layout.tsx` | Comment — tenant site preview routes |
| `src/components/layout/daymark-product-shell.tsx` | Comment — not used on tenant preview routes |

**Intentionally unchanged:** `src/app/sites/**` route handlers, `resolve-public-published-route.ts`, Prisma, publish API.

---

## 6. Docs Created

| File |
| ---- |
| `docs/sprint-010-preview-copy-and-button-scaffold-report.md` |

---

## 7. Docs Updated

| File | Change |
| ---- | ------ |
| `README.md` | Site preview wording; Sprint 10 report link |
| `docs/start-here.md` | Sprint 9–10 status; preview doc routing |
| `docs/documentation-map.md` | Sprint 10 report entry |
| `docs/framework-backlog.md` | Sprint 10 marked done; Sprint 11 recommended |
| `docs/preview-export-model-reframe-planning.md` | § intro + §15 next sprint |

**Not updated:** `docs/public-usage-matrix.md` (no matrix row change required this sprint).

---

## 8. Preview Copy Repairs

| Location | Before (summary) | After (summary) |
| -------- | ---------------- | --------------- |
| Product homepage | “Daymark public route”, “Daymark-hosted public routes” | “Site preview inside Daymark”, export-ready snapshot, host elsewhere |
| Editor publish success | “View public site”, “Daymark public route” | “Preview site”, “site preview” |
| Owner preview shell | “View public site”, “Daymark public route” | “Preview site”, “site preview inside Daymark” |
| Owner preview page | Metadata + intro “public route” | “site preview inside Daymark” |
| Dashboard `/app` | “View public site”, “Daymark public route” | “Preview site”, “preview your site inside Daymark” |

**Remaining `src/` matches (intentional):**

| Match | Why kept |
| ----- | -------- |
| `owner-published-preview-shell.tsx` — “not a public site layout” | Internal comment; distinguishes owner chrome from tenant preview layout |
| `resolve-public-published-route.ts` — “public site slug” | Out of scope; resolver unchanged |
| `site-slug.ts` — “public routes” | Out of scope; reserved slug comment |
| Recipe/marketing starter content — “before launch”, “public launch” | AtlasFront reference-site copy about client fork delivery, not Daymark product hosting claims |

---

## 9. Preview Site Action

**Component:** `EditorSitePreviewControl`  
**Placement:** Builder panel in `EditorDraftWorkspace`, between **Save draft** and **Publish snapshot**  
**Destination:** `/sites/[siteSlug]` via `saveTarget.siteSlug`  
**Helper copy:** Preview shows latest published snapshot; publish a snapshot to update; final hosting stays with customer’s provider.

---

## 10. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No export / ZIP / SSG | ✓ |
| No preview source switch (still published snapshot) | ✓ |
| No publish API / Prisma changes | ✓ |
| No `/sites/*` resolver behavior change | ✓ |
| No AtlasFront changes | ✓ |
| `Publish snapshot` label kept | ✓ |
| `docs/contributor-handoff.md` not recreated | ✓ |
| Contact 501 preserved | ✓ (untouched) |

---

## 11. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25 tests |
| `pnpm build` | Pass |
| `pnpm prisma validate` | Pass |
| `git diff -- prisma package.json pnpm-lock.yaml` | No changes |

**Post-edit grep (`src/`):** No customer-facing “View public site” or “Daymark public route” remains.

---

## 12. Runtime / Manual QA Notes

Runtime browser QA not executed in this sprint session (OAuth may block authenticated routes locally). Source verification:

- Homepage content updated in `product-home.content.ts`
- Editor renders preview control when `saveTarget.siteSlug` is set (same path as publish link)
- Dashboard button shown when `status === PUBLISHED` && slug
- `/sites/[siteSlug]` routes unchanged in build output

---

## 13. Commit And Recommended Next Sprint

**Commit message:** `fix(product): reframe site preview copy`  
**Commit hash:** `b5b32f6`  
**Pushed to origin/main:** Yes — `5d205f9..b5b32f6`  

**Recommended next sprint:** **Daymark Sprint 11 — Preview Route Source Planning** (Track B, planning) — design owner preview at `/sites/*` from saved draft vs published snapshot, without implementation until planned.

**Alternate:** **Daymark Sprint 11 — Export Package Architecture Planning** if export architecture is the larger gap after copy stabilization.

---

## Commit section (post-push)

| Field | Value |
| ----- | ----- |
| Commit | `b5b32f6` |
| Message | `fix(product): reframe site preview copy` |
| AtlasFront | Unchanged (`62434a7`) |
| Pushed | Yes — `origin/main` at `b5b32f6` |
