# Daymark Sprint 006 Report — Customer Journey Repair Pass

**Track:** A+B — Product Surface + Platform Experience  
**Type:** focused repair  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

**Guiding question:** Can I experience this like a customer would?

Primary input: [`sprint-005-customer-journey-qa-report.md`](sprint-005-customer-journey-qa-report.md)

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting HEAD** | `a706aaf` — `docs: finalize Sprint 5 report commit section` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront HEAD (inspected)** | `62434a7` — unchanged |
| **Baseline gates before edits** | lint / typecheck / test (25) / build / prisma validate — pass |

---

## 2. Summary Of Implementation

Repaired customer-facing copy and branding across the vertical slice so product language matches shipped behavior:

- Homepage no longer denies public routes exist.
- Sign-in, app, create-site, editor, publish success, and owner preview use **Daymark** branding and honest capability copy.
- **Public URL discovery** added after publish (editor success), on owner preview, and on dashboard for published sites.
- Plain-language site status labels on dashboard (`Draft` / `Published` / `Archived`).
- **Deferred:** tenant route layout isolation (product header/footer on `/sites/*`).

**Verdict: Repair Complete — Review Recommended**

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Daymark only | Yes |
| AtlasFront unchanged | Yes |
| No Prisma schema/migration changes | Yes |
| No package.json / lockfile changes | Yes |
| Publish API behavior unchanged | Yes |
| Public route gating unchanged | Yes |
| Contact 501 preserved | Yes |
| `docs/contributor-handoff.md` recreated | No |

---

## 4. Source Files Created

None.

---

## 5. Source Files Updated

| File | Change |
| ---- | ------ |
| `src/content/pages/product-home.content.ts` | Public route copy, capabilities, how-it-works step 7 |
| `src/app/sign-in/page.tsx` | Daymark branding |
| `src/app/app/page.tsx` | Daymark branding, status labels, public site link |
| `src/app/app/sites/new/page.tsx` | Daymark branding, persistence copy |
| `src/app/app/sites/[siteId]/editor/page.tsx` | Editor intro copy |
| `src/app/app/sites/[siteId]/published-preview/page.tsx` | Intro copy, pass `siteSlug` |
| `src/platform/editor/editor-shell-page-preview.ts` | `siteSlug` on `EditorSaveTarget` |
| `src/platform/editor/persisted-editor/persisted-editor-page-preview.ts` | Populate `siteSlug` |
| `src/platform/editor/read-only-editor-shell.tsx` | Daymark editor chrome label |
| `src/platform/editor/editing/editor-publish-control.tsx` | Success copy + public site link |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | Pass `siteSlug` to publish control |
| `src/platform/publishing/owner-published-preview-shell.tsx` | Private vs public copy + public link |

---

## 6. Docs Created

| Doc | Purpose |
| --- | ------- |
| `docs/sprint-006-customer-journey-repair-pass-report.md` | Sprint 6 evidence (this file) |

---

## 7. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/start-here.md` | Sprint 6 status, next sprint |
| `docs/documentation-map.md` | Sprint 6 entry |
| `docs/framework-backlog.md` | Repair pass done; Sprint 7 review |

---

## 8. Customer Journey Repairs

### Homepage (`product-home.content.ts`)

| Before | After |
| ------ | ----- |
| “public visitor routes are on the way” | Private preview + Daymark public route |
| Step 7 “not available yet” | “Daymark public route” at `/sites/your-slug` |
| “route is not built yet” | Published sites available on Daymark; custom domains deferred |
| Capabilities omit public route | Added public route capability |

### Sign-in / app / create

- “Sign in to **Atlas**” → “Sign in to **Daymark**”
- Footer denies editing → describes saved sites/drafts/snapshots
- “**Atlas app**” → “**Daymark app**”
- Dashboard denies DB save → describes save/publish/public route
- Create flow “creation only” removed; Daymark site creation copy

### Editor / publish / preview

- Removed “no publish” banner on editor page
- “Atlas persisted editor” → “Daymark site editor”
- Publish success no longer says “not a public website”
- Owner preview distinguishes private preview vs Daymark public route

### Intentionally unchanged

- `/platform/editor` developer route (still Atlas/editor scaffold copy — not customer journey)
- Recipe pages (AtlasFront reference content)
- Tenant layout isolation (Sprint 7 candidate)

---

## 9. Public URL Discovery

**Approach:** Option A — pass `Site.slug` via `EditorSaveTarget.siteSlug` from persisted editor server route.

| Surface | Discovery |
| ------- | --------- |
| Publish success (editor) | “View public site” link → `/sites/{slug}` |
| Owner preview shell | “View public site” link |
| Dashboard (`/app`) | “View public site” button when `status === PUBLISHED` |

No publish API changes. Slug comes from existing `Site.slug` on owner context.

---

## 10. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No custom domains / SEO / billing claims | Yes |
| No publish API behavior change | Yes |
| No public route gating change | Yes |
| Honest “custom domains not available yet” where mentioned | Yes |
| AtlasFront unchanged | Yes |

---

## 11. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25/25 |
| `pnpm build` | Pass — public routes still in route table |
| `pnpm prisma validate` | Pass |
| Stale copy grep (customer paths) | No matches for Sprint 5 stale phrases |
| Forbidden claims grep | No matches |

---

## 12. Runtime / Manual QA Notes

| Route | Result |
| ----- | ------ |
| `/` | Pass — step 7 “Daymark public route”; capabilities include public route |
| `/sign-in` | Pass — “Sign in to Daymark”; updated footer |
| `/app` and authenticated flows | Not runtime-tested (Google OAuth) — source-verified |
| `/sites/not-a-real-site-slug` | Unchanged — generic 404 (Sprint 4 behavior) |

---

## 13. Commit And Recommended Next Sprint

| Field | Value |
| ----- | ----- |
| **Commit** | `5f25ebb` — `fix(product): align customer journey copy` |
| **Pushed to origin/main** | Yes |
| **AtlasFront inspected HEAD** | `62434a7` |
| **AtlasFront changed** | No |

### Recommended next sprint

**Daymark Sprint 7 — Customer Journey Repair Review**

- **Track:** Review  
- **Type:** review  
- **Purpose:** Verify Sprint 6 repairs across full signed-in journey; confirm public URL discovery after manual publish.

**Alternate if review finds layout is top issue:**

**Daymark Sprint 7 — Tenant Route Layout Isolation** — route-group split so `/sites/*` does not inherit Daymark product header/footer.

Do not recommend template marketplace, billing, AI, drag-and-drop, or custom domains next.
