# Daymark Sprint 008 Report — Tenant Route Layout Isolation

**Track:** B — Platform Engine  
**Type:** repair / polish  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

> **Sprint 9 note:** [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md) reframes `/sites/*` as **site preview inside Daymark**, not final hosting. Sprint 8 layout isolation **remains valid** for that preview UX.

**Guiding question:** Can I experience this like a customer would?

Primary input: [`sprint-007-customer-journey-repair-review-report.md`](sprint-007-customer-journey-repair-review-report.md)

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting HEAD** | `3be8fb1` — `docs: finalize Sprint 7 report commit section` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront HEAD (inspected)** | `62434a7` — unchanged |
| **Baseline gates before edits** | lint / typecheck / test (25) / build / prisma validate — pass |

---

## 2. Summary Of Implementation

Isolated tenant public routes from Daymark product marketing chrome using App Router route groups:

- **Root layout** — document shell only (fonts, globals, body).
- **`(daymark)` route group** — product marketing, sign-in, builder app, platform demos, legacy marketing pages — wrapped in `DaymarkProductShell` (SiteHeader + SiteFooter).
- **`sites/` segment** — sibling to `(daymark)`; uses minimal `sites/layout.tsx` only; renders `PublicSiteShell` without product nav.

Public route resolver, publish flow, and snapshot rendering unchanged.

**Verdict: Repair Complete — Layout Review Recommended**

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Daymark only | Yes |
| AtlasFront unchanged | Yes |
| No Prisma schema/migration changes | Yes |
| No package.json / lockfile changes | Yes |
| Publish API / UI unchanged | Yes |
| Public route gating unchanged | Yes |
| No PageDraft reads on public routes | Yes |
| `docs/contributor-handoff.md` recreated | No |

---

## 4. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/components/layout/daymark-product-shell.tsx` | Extracted Daymark product header/footer wrapper |
| `src/app/(daymark)/layout.tsx` | Product/app route group layout |
| `src/app/sites/layout.tsx` | Minimal tenant route segment layout |

---

## 5. Source Files Updated

| File | Change |
| ---- | ------ |
| `src/app/layout.tsx` | Minimal root — removed global SiteHeader/SiteFooter |

**Moved into `src/app/(daymark)/`** (URLs unchanged — route groups are invisible):

`page.tsx`, `sign-in/`, `app/`, `about/`, `contact/`, `faq/`, `gallery/`, `privacy/`, `terms/`, `team/`, `testimonials/`, `services/`, `recipes/`, `platform/`

**Unchanged at app root:** `sites/`, `api/`, `not-found.tsx`, `robots.ts`, `sitemap.ts`

---

## 6. Docs Created

| Doc | Purpose |
| --- | ------- |
| `docs/sprint-008-tenant-route-layout-isolation-report.md` | Sprint 8 evidence (this file) |

---

## 7. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 8 status |
| `docs/start-here.md` | Layout isolation note, next sprint |
| `docs/documentation-map.md` | Sprint 8 entry |
| `docs/framework-backlog.md` | Sprint 8 done |

---

## 8. Layout Isolation Details

### Finding (Sprint 7 issue)

`src/app/layout.tsx` wrapped **all** routes in Daymark product `SiteHeader` / `SiteFooter`, including `/sites/[siteSlug]`.

### Approach chosen

**Option A variant:** minimal root layout + `(daymark)` route group with product chrome.

No pathname conditionals in root layout.

### Route behavior

| Surface | Layout chain | Chrome |
| ------- | ------------ | ------ |
| `/`, `/sign-in`, `/app/*`, marketing pages | root → `(daymark)` | Daymark product header/footer |
| `/sites/[siteSlug]/*` | root → `sites` | `PublicSiteShell` only |
| `/api/*` | N/A | No layout chrome |
| Global `not-found.tsx` | root only | No product chrome (404 page only) |

### Intentional follow-up

Unknown **marketing** URLs hitting root `not-found.tsx` also omit product chrome. Acceptable for this repair; can add `(daymark)/not-found.tsx` later if desired.

---

## 9. Route Behavior Verification

| Check | Result |
| ----- | ------ |
| `/sites/[siteSlug]` in build | Pass |
| `/sites/[siteSlug]/[pageSlug]` in build | Pass |
| All product URLs unchanged in build | Pass |
| Resolver / PublicSiteShell unchanged | Pass (no edits to resolver) |

---

## 10. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No custom domains / SEO / billing claims | Yes |
| No publish API/UI changes | Yes |
| No tenant design system redesign | Yes |
| No Daymark marketing CTAs on tenant pages | Yes |
| AtlasFront unchanged | Yes |

---

## 11. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25/25 |
| `pnpm build` | Pass |
| `pnpm prisma validate` | Pass |
| `pageDraft` grep in public path | No draft reads |

---

## 12. Runtime / Manual QA Notes

Dev server restarted after route moves (stale instance returned 500 until restart).

| Route | Result |
| ----- | ------ |
| `/` | Pass — Daymark header/footer, “How it works”, Sign in |
| `/sign-in` | Pass — product chrome present (browser) |
| `/sites/not-a-real-site-slug` | Pass — 404 without product nav (“How it works” absent); “Back to home” only |
| `/sites/[published slug]` | Not runtime-tested (OAuth / no published test data in session) |

---

## 13. Commit And Recommended Next Sprint

| Field | Value |
| ----- | ----- |
| **Commit** | `b39373a` — `fix(platform): isolate tenant route layout` |
| **Pushed to origin/main** | Yes |
| **AtlasFront inspected HEAD** | `62434a7` |
| **AtlasFront changed** | No |

### Recommended next sprint

**Daymark Sprint 9 — Tenant Route Layout Review**

- **Track:** Review  
- **Type:** review  
- **Purpose:** Verify published tenant page in browser (no product chrome); confirm marketing 404 behavior acceptable; optional manual publish → public view QA.

**Alternate:** Dashboard Status Clarity polish if layout review is clean.

Do not recommend template marketplace, billing, AI, drag-and-drop, custom domains, or SEO automation next.
