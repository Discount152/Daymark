# Daymark Sprint 003 Report — Product Website Shell

**Track:** A — Product Surface  
**Type:** implementation  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

Format: [`daymark-sprint-report-template.md`](daymark-sprint-report-template.md) — Format B (implementation).

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting commit** | `9caaa9a` — `docs: sync Sprint 2 report commit and push notes` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront remote** | `https://github.com/Discount152/AtlasFront.git` (inspected only) |
| **AtlasFront HEAD (inspected)** | `62434a7` — Merge pull request #3 from Discount152/feat/package-exports |
| **Docs inspected** | `product-surface-public-route-strategy-planning.md`, `sprint-002-product-surface-public-route-strategy-planning-report.md`, `start-here.md`, `MIGRATION.md`, `public-usage-matrix.md`, `gated-work-registry.md`, `implementation-rules.md`, `sprint-decision-checklist.md`, `public-route-model-planning.md`, `publish-ui-planning.md`, `publish-architecture-planning.md` |
| **Baseline gates before edits** | lint / typecheck / test / build / prisma validate — pass |

---

## 2. Summary Of Implementation

- Replaced inherited AtlasFront framework homepage at `/` with a **Daymark product marketing shell**.
- Added customer-facing copy in `src/content/pages/product-home.content.ts`.
- Composed homepage from `@atlasfront/core` layout/section/button/card primitives.
- Updated `site.config.ts` (name **Daymark**, product description, default URL port **3001**).
- Simplified product nav/footer in `navigation.config.ts` and `footer.config.ts` (Home, How it works, Sign in).
- Primary CTA **Start building** → `/sign-in`; secondary **See how it works** → `#how-it-works`.
- No public routes, schema, publish UI, or AtlasFront changes.

**Verdict: Healthy Enough To Build On**

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Daymark = product target | Yes — `F:\Frameworks\Daymark` |
| AtlasFront modified this sprint | **No** |
| No `/sites/[siteSlug]` routes | Yes |
| No prisma migrations | Yes |
| No publish/editor/platform publishing changes | Yes |
| Co-location / `@atlasfront/core` link | Unchanged |
| `docs/contributor-handoff.md` recreated | **No** |

---

## 4. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/content/pages/product-home.content.ts` | Daymark product homepage copy |

---

## 5. Source Files Updated

| File | Change |
| ---- | ------ |
| `src/app/page.tsx` | Daymark product homepage sections + page metadata |
| `src/config/site.config.ts` | Daymark branding, description, default localhost:3001 |
| `src/config/navigation.config.ts` | Product nav (Home, How it works, Sign in) |
| `src/config/footer.config.ts` | Product footer explore links |

---

## 6. Docs Created

| Doc | Purpose |
| --- | ------- |
| `docs/sprint-003-product-website-shell-report.md` | Sprint 3 evidence (this file) |

---

## 7. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 3 status |
| `docs/start-here.md` | Routes, next sprint |
| `docs/documentation-map.md` | Sprint 3 entry |
| `docs/public-usage-matrix.md` | Homepage shipped |
| `docs/framework-backlog.md` | Next sprint pointer |

---

## 8. Product Homepage Changes

### Sections on `/`

1. **Hero** — Daymark value prop + CTAs  
2. **Value** — three owner-focused cards (PrinciplesSection)  
3. **How it works** — seven steps including honest “public routes next”  
4. **What works today** — checklist of real features  
5. **Publish note** — snapshot ≠ live on the internet  
6. **Templates teaser** — static “Coming later” cards  
7. **Public routes note** — planned `/sites/your-site-slug`, not built  
8. **Final CTA** — MarketingCtaSection → sign-in  

### Copy replaced

Removed primary use of AtlasFront framework hero (“modular frontend framework…”), planned modules, and developer next-steps from `/`.

### CTAs added

| CTA | Target |
| --- | ------ |
| Start building (primary) | `/sign-in` |
| See how it works (secondary) | `#how-it-works` |

### Claims intentionally avoided

No “your site is live,” “go live,” public URL promises, billing, AI builder, template marketplace, or custom-domain claims.

### Routes not added

No `/sites/*`, no new marketing subpages in this sprint.

---

## 9. Honesty / Copy Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No “your site is live” / “go live” / “launch site” as claims | Pass — negation only in public-routes note |
| No public URL / share-your-site promises | Pass |
| No billing, AI, marketplace, custom domain claims | Pass |
| Templates marked “Coming later” | Pass |
| Primary CTA → real `/sign-in` (Google) | Pass |
| Contact 501 unchanged | Pass |

---

## 10. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 19/19 |
| `pnpm build` | Pass — no `/sites/*` routes |
| `pnpm prisma validate` | Pass |
| Forbidden phrase grep (`src/`) | Pass — no false claims |
| `git diff -- prisma src/app/sites src/app/app/sites src/app/api/sites src/platform/publishing src/platform/editor` | No changes |

---

## 11. Runtime / Manual QA Notes

Dev server already running at `http://localhost:3001/` (new `pnpm dev` attempt hit EADDRINUSE — existing instance used).

Verified:

- `/` renders Daymark product homepage; page title **Daymark — Build and publish your website**.
- Header site name **Daymark**; nav: Home, How it works, Sign in.
- Primary CTA links to `/sign-in`.
- `#how-it-works` section present (7 steps).
- `/sign-in` loads.
- Legacy routes (`/about`, `/services`) still exist but removed from primary nav.

---

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Repo** | Daymark only |
| **Commit** | `ce8779a` — `feat(product): scaffold Daymark homepage` |
| **Pushed to origin/main** | Yes — `9caaa9a..e6e3ffc` (includes `e6e3ffc` report sync) |
| **AtlasFront inspected HEAD** | `62434a7` — Merge pull request #3 from Discount152/feat/package-exports |
| **AtlasFront changed** | No |

---

## 13. Recommended Next Sprint

**Daymark Sprint 4 — Public Route Scaffold**

- **Track:** B  
- **Type:** scaffold  
- **Repo:** `F:\Frameworks\Daymark`  
- **Purpose:** `/sites/[siteSlug]` + `[pageSlug]` per `public-route-model-planning.md`  

Completes vertical slice step 7 (public view) after implementation and review.

Do **not** recommend another Track A implementation unless Sprint 4 reveals immediate product-surface repair.
