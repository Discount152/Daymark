# Preview And Export Model Reframe Planning

**Daymark Sprint 9 — durable planning.** Reframes `/sites/*`, publish language, and the customer delivery model after the product rule change: **Daymark does not host customers’ finished websites.** **No implementation in Sprint 9.**

**Authoritative product rule (Sprint 9+):**

```txt
Daymark does not host customers’ final websites.
Daymark helps customers build and preview their website inside the product.
The finished product is delivered as a code/export package.
The customer gives that code/package to the hosting provider of their choice.
Visitors should not be expected to visit /sites/joes-barber-shop as the final live website.
```

**Supersedes in part:** hosting-oriented language in [`public-route-model-planning.md`](public-route-model-planning.md) and [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) where those docs describe anonymous “public sites” as the customer’s live web presence. **URLs and code from Sprints 4–8 remain** until a later sprint changes behavior or copy.

**Related:** [`sprint-009-preview-export-model-reframe-planning-report.md`](sprint-009-preview-export-model-reframe-planning-report.md), [`sprint-008-tenant-route-layout-isolation-report.md`](sprint-008-tenant-route-layout-isolation-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md).

---

## 1. Purpose

Daymark shipped a working builder → save → publish → preview → `/sites/[siteSlug]` vertical slice (Sprints 4–8). Sprint 6–7 aligned customer copy with that slice; Sprint 8 isolated tenant layout so `/sites/*` looks like the customer’s site, not Daymark marketing.

The **business model has shifted:** Daymark is a **build + preview + export** product, not a **hosting** product. Sprint 9 plans vocabulary, preview semantics, and export handoff **before** more code changes so implementation sprints do not entrench the wrong mental model.

---

## 2. New hard product rule

| Rule | Detail |
| ---- | ------ |
| **No final hosting** | Daymark does not claim to host the customer’s production website on `/sites/*` or elsewhere. |
| **Preview inside Daymark** | `/sites/[siteSlug]` is a **Daymark site preview** — useful while building and before export, not the customer’s public URL for the world. |
| **Export is the deliverable** | Customer receives a **code/export package** (format TBD) and deploys with a provider they choose. |
| **Honesty** | No “live site,” “go live on Daymark,” or “your site is hosted here” unless explicitly scoped to in-product preview. |

Sprint 8 layout isolation **remains correct:** preview pages should not show Daymark product header/footer.

---

## 3. Current route / publish baseline (unchanged in Sprint 9)

| Piece | Current behavior |
| ----- | ---------------- |
| **URLs** | `/sites/[siteSlug]`, `/sites/[siteSlug]/[pageSlug]` |
| **Layout** | Root minimal; `(daymark)` product chrome; `sites/` → `PublicSiteShell` only |
| **Data** | Latest `PublishedSnapshot`; `Site.status = PUBLISHED`; never `PageDraft` |
| **Gate** | Unknown slug / draft / no snapshot → 404 |
| **Publish API** | Creates snapshot; sets `PUBLISHED` |
| **Owner preview** | `/app/sites/[siteId]/published-preview` — private, snapshot-only |

Code and routes are **unchanged** in Sprint 9. Customer copy in `src/` was reframed in **Daymark Sprint 10** (see [`sprint-010-preview-copy-and-button-scaffold-report.md`](sprint-010-preview-copy-and-button-scaffold-report.md)).

---

## 4. `/sites/*` reframe

### What `/sites/*` is now (product language)

| Preferred term | Usage |
| -------------- | ----- |
| **Site preview** | Noun — “Open your site preview at `/sites/your-slug`” |
| **Preview site** | Button / CTA — “Preview site” |
| **Preview route** | Technical/docs — route path `/sites/[siteSlug]` |

### Avoid

```txt
public hosted site
live site
final website
customer public website
Daymark-hosted website
go live (without “preview” qualifier)
```

### URL policy (Sprint 9)

- **Keep** `/sites/[siteSlug]` paths — no rename in Sprint 9.
- **Reframe meaning** only: same URL, documented as in-product preview, not production hosting.
- Sprint 8 isolation supports preview feeling like the customer’s site **inside Daymark**, not like Daymark marketing.

---

## 5. Preview source model options

### Option A — Latest published snapshot (current code)

| Pros | Cons |
| ---- | ---- |
| Already shipped; stable; matches publish/export checkpoint | Preview lags until customer publishes; “Preview site” after Save Draft may show stale content |
| Export-ready artifact already exists | Feels like “public publish” if copy wrong |

### Option B — Latest saved draft

| Pros | Cons |
| ---- | ---- |
| Preview matches saved work after Save Draft | Resolver must read `PageDraft` / site schema; breaks “snapshot-only” public path |
| Aligns with “preview while building” | Anonymous `/sites/*` exposing drafts needs auth or careful gating |
| | Diverges from current 404/PUBLISHED gate |

### Option C — Unsaved live editor state

| Pros | Cons |
| ---- | ---- |
| Instant preview | Large architecture (live preview channel); not near-term |

### Evaluation

| Criterion | A | B | C |
| --------- | - | - | - |
| Matches export checkpoint | Yes | Partial | No |
| Matches “preview while editing” | No | Yes | Yes |
| Implementation risk (next sprint) | Low (copy only) | Medium (resolver + gating) | High |
| Security for anonymous URL | OK (published only) | Needs design | N/A |

---

## 6. Recommended preview source model

### Phased recommendation

**Phase 1 — Sprint 10 (copy + button, no resolver change):**

- Keep **Option A** in code: `/sites/*` shows **latest published snapshot**.
- Relabel all customer copy: **“Preview published version”** / **“Site preview”** — not “View public site” or “Daymark public route.”
- Add editor **“Preview site”** button → `/sites/[siteSlug]` with helper: **“Save draft, then publish a snapshot to update this preview.”**

**Phase 2 — Sprint 11 (preview source repair, if approved):**

- **Target:** Preview route shows **latest saved draft** for **signed-in owner** (session matches site owner); anonymous `/sites/*` continues to show **published snapshot only** OR returns 404 when no snapshot — product decision in Sprint 11 planning.
- Alternative lighter path: separate owner preview URL under `/app/...` for draft preview; keep `/sites/*` as export-checkpoint preview only. **Defer choice to Sprint 11 planning** after Sprint 10 copy lands.

**Export (Sprint 12+):**

- Export always from **published / export snapshot**, not unsaved draft.

### Summary table

| Action | Data source | When |
| ------ | ----------- | ---- |
| **Save Draft** | `PageDraft` | Anytime in editor |
| **Site preview** (Phase 1) | Latest **published snapshot** | After Publish snapshot |
| **Site preview** (Phase 2 target) | Latest **saved draft** (owner) + snapshot fallback | After Save Draft (owner); after publish for shareable checkpoint |
| **Publish snapshot** | Creates **export-ready snapshot** | Customer locks a version for preview/export |
| **Export website code** | From **export snapshot** | Future — not Sprint 9–10 |

---

## 7. Save / Preview / Publish / Export mental model

| Step | Customer meaning | Technical note (unchanged until later sprints) |
| ---- | ---------------- | --------------------------------------------- |
| **Save Draft** | Saves your work inside Daymark | `PUT` draft API |
| **Preview site** | See how your site looks in Daymark (not your live hosted URL) | `/sites/[siteSlug]` — Phase 1: published snapshot |
| **Publish snapshot** | Create a stable, export-ready version | Creates `PublishedSnapshot`; consider future label **“Create export snapshot”** |
| **Export website code** | Download package for your host | **Deferred** — ZIP / static / Next export TBD |

### “Publish snapshot” naming

| Option | Recommendation |
| ------ | -------------- |
| Keep **Publish snapshot** | OK for Sprint 10 if subcopy explains export-ready checkpoint |
| **Create export snapshot** | Clearer under new model; plan for Sprint 10 copy pass |
| **Lock export version** | Accurate but jargon-heavy |

**Sprint 9 decision:** Plan Sprint 10 copy to add **export-ready** explanation under existing button label; evaluate rename to **Create export snapshot** in Sprint 10 if it tests clearer.

**Private owner preview** (`/app/sites/.../published-preview`) stays — owner-only, snapshot render, distinct from anonymous `/sites/*` preview.

---

## 8. Future editor Preview button plan

| Field | Plan |
| ----- | ---- |
| **Label** | **Preview site** |
| **Placement** | Builder panel near Save Draft / Publish snapshot |
| **Href** | `/sites/[siteSlug]` |
| **Phase 1 behavior** | Opens published-version preview; disabled or helper if never published |
| **Phase 1 helper** | “Publish a snapshot to update your site preview.” |
| **Phase 2 behavior** | After draft preview: “Save draft to update preview” |
| **Implementation** | **Sprint 10** — not Sprint 9 |

---

## 9. Export delivery model (planning questions)

| # | Question | Sprint 9 direction |
| - | -------- | ---------------- |
| 1 | What does Daymark provide? | Host-agnostic **export package** (folder or ZIP) |
| 2 | ZIP? | Likely yes for handoff |
| 3 | Static folder vs Next project? | **Evaluate Sprint 12** — static HTML/CSS/JS minimum; optional Next export if aligned with AtlasFront |
| 4 | HTML/CSS/JS? | Primary candidate for v1 export |
| 5 | Assets included? | Yes — images/fonts referenced by snapshot |
| 6 | Deployment instructions? | Short README in package; no provider-specific automation in v1 |
| 7 | Host-agnostic? | **Yes** — customer chooses provider |
| 8 | Compatible hosts later? | Any static/hosting provider; no Daymark hosting |
| 9 | Export from draft or snapshot? | **Snapshot only** — stable, repeatable |
| 10 | When does export happen? | After **Publish snapshot** / export checkpoint — future **Export website code** action |

**Defer:** download UI, static site generator, CI, provider APIs, custom domains.

---

## 10. Current copy audit summary

Grep audit (`src/` + key docs). Classification: **change soon** = Sprint 10 target; **change later** = with resolver/export; **keep** = internal/historical; **docs-only** = update planning docs now.

| Location / phrase | Class | Notes |
| ----------------- | ----- | ----- |
| `product-home.content.ts` — “Daymark public route”, “Daymark-hosted public routes” | **change soon** | Homepage — highest visibility |
| `editor-publish-control.tsx` — “View public site”, “Daymark public route” | **change soon** | Publish success |
| `app/page.tsx` — “View public site”, “Daymark public route” | **change soon** | Dashboard |
| `owner-published-preview-shell.tsx` — “View public site”, “Daymark public route” | **change soon** | Owner preview |
| `published-preview/page.tsx` — metadata “Daymark public route” | **change soon** | Owner preview |
| `editor-shell-page-preview.ts` comment “public route discovery” | **change later** | Code comment |
| `resolve-public-published-route.ts` — “public” in names/comments | **change later** | Rename in refactor sprint, not Sprint 9 |
| `sites/layout.tsx` — “Tenant public routes” | **change later** | Comment → “tenant preview routes” |
| Sprint 4–8 reports — “public route”, “public site” | **docs-only** | Historical; add pointers to this doc |
| `public-route-model-planning.md` | **docs-only** | Add supersession note (Sprint 9) |
| Forbidden: “live site”, “custom domains ready” | **keep** | Not present in customer copy |

**No `src/` changes in Sprint 9.**

---

## 11. Preferred vocabulary table

| Old / risky term | Preferred term | Notes |
| ---------------- | -------------- | ----- |
| public site | **site preview** | Inside Daymark only |
| public route | **preview route** | Path still `/sites/...` |
| View public site | **Preview site** | Button label |
| Daymark public route | **site preview at /sites/your-slug** | Explain in-product, not hosted |
| Daymark-hosted (routes) | **preview inside Daymark** | Remove “hosted” for customer sites |
| live site / go live | **exported website** or **hosted website (your provider)** | Avoid for `/sites/*` |
| publish snapshot | **Publish snapshot** (short-term) or **Create export snapshot** | Add “export-ready checkpoint” subcopy |
| final website | **exported website package** | Deliverable after export |
| Published site (customer-facing) | **Published preview version** or **export-ready version** | Not “your site is live” |
| Private owner preview | **Private owner preview** | Keep — distinct from `/sites/*` preview |

---

## 12. Sprint 8 validation under new model

| Sprint 8 outcome | Still valid? | Why |
| ---------------- | ------------ | --- |
| Minimal root layout | **Yes** | Global document shell |
| `(daymark)` product chrome | **Yes** | Product/app surfaces |
| `/sites/*` without product header/footer | **Yes** | Preview should look like customer site |
| `PublicSiteShell` tenant chrome | **Yes** | Correct preview frame |
| URLs unchanged | **Yes** | Same paths, new meaning |

**Do not undo** Sprint 8. **Do not remove** `/sites/*`.

---

## 13. Roadmap reframe

| Sprint | Track | Type | Focus |
| ------ | ----- | ---- | ----- |
| **9** | A+B | planning | Preview + export model (this doc) |
| **10** | A+B | implementation | **Preview copy + Preview site button** — no resolver change |
| **11** | B | planning or repair | **Preview route source** — draft vs snapshot, owner gating |
| **12** | B | planning | **Export package architecture** — format, snapshot input, host-agnostic README |
| **13** | B | implementation | **Export package scaffold** — after architecture signed off |

**Not next:** export implementation before Sprint 12 planning; hosting integrations; custom domains.

---

## 14. Explicit deferrals

```txt
export implementation
download ZIP UI
static site generation
preview source resolver changes (Sprint 9)
publish API / validation changes
Prisma schema changes
hosting provider integrations
custom domains
deployment automation
billing/payments
template marketplace
AI assistant
drag-and-drop builder
advanced style controls
contact provider
SEO automation
analytics
team accounts
```

---

## 15. Recommended next sprint

**Daymark Sprint 11 — Preview Route Source Planning** (recommended)

- **Track:** B  
- **Type:** planning  
- **Scope:** Design switching `/sites/*` preview from published snapshot only to saved-draft preview for owners; **no** implementation until planned.

**Alternate:** **Daymark Sprint 11 — Export Package Architecture Planning** if preview language feels stable enough and export architecture is the bigger gap.

**Do not** jump to export package implementation before architecture is documented.
