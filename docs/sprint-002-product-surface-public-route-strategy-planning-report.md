# Daymark Sprint 002 Report — Product Surface + Public Route Strategy Planning

**Track:** A+B  
**Type:** planning (docs-only)  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

**Legacy mapping:** Supersedes AtlasFront platform-era “Sprint 191 — Public Route Scaffold Planning” as Daymark’s combined planning step — not Daymark Sprint 191.

Format: [`daymark-sprint-report-template.md`](daymark-sprint-report-template.md) — Format A (planning).

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting commit** | `07818e9` — `docs: capture Turbopack root + exports-resolution learnings in docs/solutions` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront remote** | `https://github.com/Discount152/AtlasFront.git` (inspected only) |
| **AtlasFront HEAD (inspected)** | `62434a7` — Merge pull request #3 from Discount152/feat/package-exports |
| **Docs inspected** | `start-here.md`, `MIGRATION.md`, `public-route-model-planning.md`, `publish-architecture-planning.md`, `publish-ui-planning.md`, `sprint-decision-checklist.md`, `implementation-rules.md`, `gated-work-registry.md`, `public-usage-matrix.md`, `site-slug-data-model-scaffold-report.md`, `framework-backlog.md`, `home.content.ts` |
| **Baseline gates before edits** | lint / typecheck / test / build / prisma validate — pass |

### Daymark recent commits

```txt
07818e9 docs: capture Turbopack root + exports-resolution learnings in docs/solutions
582c2fc Merge pull request #1 from Discount152/feat/consume-atlasfront-core
8b5ec70 docs: document local @atlasfront/core consumption
0a2d210 feat: consume @atlasfront/core instead of duplicating the framework
30d2020 chore: pin turbopack root and drop stray workspace manifest
```

---

## 2. Summary Of Planning

- Produced durable planning doc [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) aligning Track A (Daymark product website) with Track B (public tenant routes).
- Confirmed **three-surface model**: product marketing, `/app` builder, `/sites/[siteSlug]` tenant sites.
- Confirmed public tenant routes **belong in Daymark**; `@atlasfront/core` supplies presentational primitives only.
- Documented **real vs placeholder matrix** and copy guardrails.
- **Recommended Sprint 3 = Product Website Shell (Track A)**, Sprint 4 = Public Route Scaffold (Track B).
- Confirmed report naming: `docs/sprint-<NNN>-<kebab-slug>-report.md`.
- Updated `README.md`, `start-here.md`, `documentation-map.md`, `framework-backlog.md`, `public-usage-matrix.md`, and legacy “Sprint 191 next” pointers.

**Verdict: Healthy Enough To Build On**

No source/schema/package changes. Docs-only planning sprint.

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Daymark = product target | Yes — `F:\Frameworks\Daymark` |
| AtlasFront = framework package | Yes — `@atlasfront/core` via `link:../AtlasFront` |
| AtlasFront modified this sprint | **No** |
| Co-location required | Yes — `F:\Frameworks\` parent |
| Daymark Sprint numbering | Sprint 2 complete; use Daymark numbers only forward |
| `docs/contributor-handoff.md` recreated | **No** |

---

## 4. Docs Created

| Doc | Purpose |
| --- | ------- |
| [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) | Durable Track A+B strategy |
| [`sprint-002-product-surface-public-route-strategy-planning-report.md`](sprint-002-product-surface-public-route-strategy-planning-report.md) | Sprint 2 evidence (this file) |

---

## 5. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Package consumption status; Sprint 2 complete; link to planning doc |
| `docs/start-here.md` | Current status, framework link, next sprint routing |
| `docs/documentation-map.md` | Sprint 2 entries + Daymark sprint note |
| `docs/framework-backlog.md` | Footer points to Daymark Sprint track; legacy 191 row annotated |
| `docs/public-usage-matrix.md` | Product surface planning row |
| `docs/public-route-model-planning.md` | Next-step pointer → Daymark Sprint 4 |
| `docs/site-slug-data-model-scaffold-report.md` | Next-step pointer → Daymark planning track |
| `docs/publish-architecture-planning.md` | Next-step pointer updated |

---

## 6. Product Surface Plan

**Current issue:** `/` and `home.content.ts` still market **AtlasFront the framework** (“A modular frontend framework for premium client websites”).

**Target:** Daymark product homepage for small business owners—primary CTA **Sign in / Get started** → `/sign-in`; secondary **How it works** with honest steps.

**Sprint 3 scope (proposed):** Product layout shell + replace `/` hero/sections; static templates/pricing teasers; de-emphasize framework reference nav—not full rework of `/recipes` and legacy routes in one sprint.

**Visual direction:** Mood only (premium, clear, modern)—reuse `@atlasfront/core` tokens/sections; full design system UNDECIDED.

Full detail: [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) §5–6.

---

## 7. Public Route Strategy Alignment

Existing [`public-route-model-planning.md`](public-route-model-planning.md) **unchanged in substance**:

- `/sites/[siteSlug]` + `/sites/[siteSlug]/[pageSlug]`
- Snapshot-only render; 404 when not published
- Owner preview remains private by `siteId`
- `Site.slug` already shipped

**Repo decision:** Implementation in Daymark Sprint 4 — route files and `PublicSiteShell` in Daymark; no framework tenant routing.

Full detail: planning doc §7.

---

## 8. Real vs Placeholder Matrix

| Capability | Today | Marketing may show | Builder may show |
| ---------- | ----- | ------------------ | ---------------- |
| Sign in | Real | CTA | — |
| Create / edit / save / publish / private preview | Real | Describe | Real UI |
| Public route | Not built | “Coming soon” | No public URL |
| Templates (selectable) | Not built | Static teaser | — |
| Billing / contact delivery | Not built | Placeholder / honest stub | — |

Full matrix: planning doc §8.

---

## 9. Sprint 3 / Sprint 4 Recommendation

**Recommended: Option A**

| Sprint | Track | Title |
| ------ | ----- | ----- |
| **3** | A | Product Website Shell |
| **4** | B | Public Route Scaffold |

**Rationale:** Marketing shell is static and honest—does not fake engine features. Public routes deserve a focused sprint (resolver, 404, security). Full vertical slice completes after Sprint 4; Sprint 5 = Customer Journey QA.

**Alternative:** Swap 3/4 if user prioritizes engine doorway first.

**Vertical slice after this planning:** Steps 1–6 already shipped; step 7 (public view) → Sprint 4; step 8 (status clarity) → Sprint 5 QA.

---

## 10. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No `src/` changes | Yes |
| No `prisma/` changes | Yes |
| No product homepage implementation | Yes |
| No public routes implemented | Yes |
| No publish UI changes | Yes |
| No contact provider wiring | Yes |
| No fake live/signup/payment claims in new docs | Yes |
| AtlasFront unchanged | Yes |
| `docs/contributor-handoff.md` not recreated | Yes |

---

## 11. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 19/19 |
| `pnpm build` | Pass — no `/sites/*` routes |
| `pnpm prisma validate` | Pass |
| `git diff -- src prisma package.json` | No changes (docs-only) |

---

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Repo** | Daymark only |
| **Commit** | `cce98ce` — `docs(product): plan surface and public route strategy` |
| **Pushed to origin/main** | Yes — `07818e9..cce98ce` (follow-up sync: `9caaa9a`) |
| **AtlasFront inspected HEAD** | `62434a7` — Merge pull request #3 from Discount152/feat/package-exports |
| **AtlasFront changed** | No |

---

## 13. Recommended Next Sprint

**Daymark Sprint 3 — Product Website Shell**

- **Track:** A  
- **Type:** implementation  
- **Repo:** `F:\Frameworks\Daymark`  
- **Read first:** [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) §11  

Do **not** implement public routes or onboarding wizard in Sprint 3.
