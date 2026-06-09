# Daymark Sprint 005 Report — Customer Journey QA

**Track:** Review  
**Type:** review / QA  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

**Guiding question:** Can I experience this like a customer would?

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting HEAD** | `eebd5b8` — `docs: finalize Sprint 4 report commit and QA notes` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront remote** | `https://github.com/Discount152/AtlasFront.git` (inspected only) |
| **AtlasFront HEAD (inspected)** | `62434a7` — unchanged |
| **Docs read** | Sprint 2–4 reports, product-surface planning, public-route-model, publish/owner-preview docs, public-usage-matrix, gated-work-registry, implementation-rules, sprint-decision-checklist |
| **Baseline gates** | lint / typecheck / test (25) / build / prisma validate — all pass |
| **Legacy sprint numbering** | `docs/public-route-model-planning-report.md` still lists “Sprint 191/192” as next steps (historical evidence doc). Active pointers in `start-here.md` and Sprint 2+ reports use Daymark numbering. No giant cleanup performed. |
| **Planning caveat** | `docs/public-route-scaffold-planning.md` still absent (noted Sprint 4). |

---

## 2. Summary Of Review

The **engineering vertical slice exists**: product homepage → sign-in → app → create → editor (save/publish) → private preview → public routes (`/sites/[siteSlug]`). Gates are green; public routes read `PublishedSnapshot` only; forbidden platform claims are absent.

From a **customer perspective**, the journey is **not yet coherent**. Multiple surfaces still say save/publish/public routes are unavailable or “not a public website,” while Sprint 4 added working public routes and the publish API sets `Site.status = PUBLISHED`. Sign-in, dashboard, create flow, and editor chrome still say **Atlas** instead of **Daymark**. After publish, no UI surfaces the public slug URL.

**Verdict:** Vertical slice is **technically complete** but **copy and journey wiring need a focused repair pass** before more features. Nothing blocks the underlying publish/public route mechanics; customer confusion is the main gap.

**Does anything block the vertical slice?** No engineering blocker. **Customer-experience blocker:** stale/contradictory messaging and missing public URL discovery.

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Review sprint — no source changes by default | Yes (docs only) |
| No `src/**` changes | Yes |
| No `prisma/**` changes | Yes |
| No package/lockfile changes | Yes |
| AtlasFront unchanged | Yes |
| `docs/contributor-handoff.md` recreated | No |
| Forbidden claims grep (`src`) | No matches |

---

## 4. Runtime Journey Coverage

Dev server: `http://localhost:3001/` (existing instance).

| Step | Route / action | Result |
| ---- | -------------- | ------ |
| 1 | Visit `/` | **Pass** — Daymark branding, hero, CTAs, how-it-works, capabilities render |
| 2 | Click “Start building” | **Pass** — navigates to `/sign-in` (verified via homepage CTA href) |
| 3 | Sign in | **Blocked** — Google OAuth requires manual browser consent; not automated |
| 4 | `/app` | **Partial** — unauthenticated redirect to `/sign-in?callbackUrl=/app` works |
| 5–8 | Create site, edit, save draft | **Source-verified** — not runtime-tested (auth blocked) |
| 9 | Publish snapshot | **Source-verified** — API + UI exist; success copy reviewed in source |
| 10 | Private preview | **Source-verified** — route + shell exist; copy reviewed |
| 11 | Public route | **Partial** — unknown slug 404 verified; published-site render not runtime-tested (no auth) |
| 12 | Unknown slug 404 | **Pass** — `/sites/not-a-real-site-slug` → 404, title “Site not found \| Daymark”, generic copy |
| 13 | DRAFT site 404 | **Source-verified** — resolver requires `Site.status = PUBLISHED` |

**OAuth stop point:** Step 3. Remaining signed-in steps require manual Google sign-in.

---

## 5. Product Homepage Review

**Route:** `/`  
**Branding:** Daymark — clear and consistent on homepage.  
**Hero:** Clear value prop; primary CTA → `/sign-in`; secondary → `#how-it-works`.  
**Honesty:** Templates “Coming later”; publish ≠ live section is appropriately cautious.  
**Mobile/desktop:** Standard responsive layout (source + browser snapshot); readable.

### Stale copy (Sprint 4 shipped public routes)

| Location | Exact stale copy |
| -------- | ---------------- |
| `product-home.content.ts` → `value.items[1].body` | “Private preview is available today; **public visitor routes are on the way**.” |
| `howItWorks.steps[6]` | “**Public routes next** — Visitor URLs at /sites/your-slug are **planned— not available yet**.” |
| `howItWorks.description` | “from first sign-in to **private preview**” (omits public route step) |
| `capabilities.items` | Lists private preview only — **no public route capability** |
| `publishNote.body` | “it does not mean your site is **publicly visible yet** … **Public visitor routes are being built next**.” |
| `publicRoutesNote.body` | “**That route is not built yet**—Daymark will not claim your site is live until it is.” |
| `value.items[2].body` | “**public site links will arrive** as the product matures” |

**Assessment:** Homepage is the largest stale-copy surface. Does not contradict guardrails if read literally as “custom domains / full launch” — but **incorrectly denies public routes that now exist**.

**Recommended action:** Focused copy repair (Sprint 6), not done in this review sprint.

---

## 6. Builder / App Flow Review

### Sign-in (`/sign-in`)

| Check | Finding |
| ----- | ------- |
| Path from homepage | Clear via “Start building” |
| Google sign-in | Button present; OAuth configured (NextAuth + Google) |
| Callback | `callbackUrl` supported with open-redirect guard; `/app` redirect verified |
| Copy issues | H1 “**Sign in to Atlas**”; footer “Atlas is building … **future** site editing and saved drafts” — **stale and wrong product name** |
| Fake signup/payment | None |

### Dashboard (`/app`)

| Check | Finding |
| ----- | ------- |
| Site list | Shows name, description, raw `DRAFT`/`PUBLISHED` enum, updated time |
| Create path | “Start a first site” / “Create another site” → `/app/sites/new` |
| Stale copy | “edits are **not saved to the database yet**” — **false**; save draft API works |
| Status confusion | Raw enum (`PUBLISHED`) is engineer-facing; no explanation of draft vs published vs public |
| Public route link | **Absent** — no slug, no `/sites/...` link even for published sites |
| Branding | H1 “**Atlas app**” |

### Create site (`/app/sites/new`)

| Check | Finding |
| ----- | ------- |
| Flow | Server action → `createFirstSite` → redirect to editor |
| Slug | Generated via `generateUniqueSiteSlug`; **not shown to user** |
| Stale copy | “**No … save-to-database editing yet — creation only**”; H1 always “Create your first **Atlas** site” |
| Premature public link | None (correct) |

### Editor (`/app/sites/[siteId]/editor`)

| Check | Finding |
| ----- | ------- |
| Editable fields | Hero / page-hero text (limited scope — not obvious from dashboard) |
| Save draft | Works via PUT API; dirty state + navigation guard present |
| Publish | Visible in builder panel; blocked while dirty with clear helper copy |
| Stale banner | Page-level “**Manual save only — no autosave or publish**” contradicts publish control |
| Publish success | “**private snapshot, not a public website**” — **contradicts** public routes + `PUBLISHED` status |
| Post-publish links | Private preview only — **no public route URL** |
| Technical language | “Atlas persisted editor”, “Persisted editor”, `snapshotId` in UI, validation blockers with page/section IDs |

---

## 7. Publish / Preview / Public Route Review

### Publish flow (source)

- Requires saved drafts; validation with blockers/warnings.
- Success: creates `PublishedSnapshot`, sets `Site.status = PUBLISHED`.
- UI success message does not mention public availability or slug URL.

### Private owner preview (`/app/sites/[siteId]/published-preview`)

- Renders latest snapshot only; `?page=` navigation works.
- Shell: “**It is not publicly accessible yet**” — **stale after Sprint 4**.
- No link to `/sites/{slug}`.
- Owner boundary intact (auth-gated route).

### Public routes (`/sites/[siteSlug]`, `/sites/[siteSlug]/[pageSlug]`)

| Check | Finding |
| ----- | ------- |
| Published home/page render | Source-verified; not runtime-tested with live published data |
| Unknown slug 404 | **Pass** — generic 404, no private details |
| DRAFT/ARCHIVED 404 | Source-verified via resolver |
| PageDraft reads | None in public path |
| Public nav | Slug URLs (`public-site-paths.ts`) |
| Product chrome inheritance | Tenant pages wrapped in Daymark marketing `SiteHeader`/`SiteFooter` from root `layout.tsx` |

**Tenant layout assessment:** **Polish issue**, not an engineering blocker. Acceptable temporary scaffold for Sprint 4, but customers visiting `/sites/{slug}` will see Daymark product nav (“Sign in”, “How it works”) — breaks “this is my website” illusion. Recommend route-group isolation in a later repair/polish sprint.

**404 UX:** Same global `not-found.tsx` for bad marketing URLs and unpublished tenant slugs — acceptable; does not leak status.

---

## 8. Customer Understanding Findings

| Question | Answer |
| -------- | ------ |
| Do I know what to click first? | **Mostly yes** on homepage — “Start building” is clear. Sign-in page breaks trust (“Atlas”, “future editing”). |
| Do I understand Save Draft? | **Partially** — editor panel is OK; dashboard/create copy denies DB save exists. |
| Do I understand Publish snapshot? | **Partially** — button and gating are clear; success message implies nothing is public even when it is. |
| Private preview vs public route? | **No** — no copy connects the two; preview says “not publicly accessible”; homepage says routes unbuilt; no public URL shown after publish. |
| Is the site publicly available? | **Customer cannot tell** — `PUBLISHED` on dashboard is opaque; publish success denies public website. |
| What is still coming later? | Homepage is **over-cautious** on public routes (already shipped) but **honest** on templates, billing, custom domains. |
| Too technical? | Raw `DRAFT`/`PUBLISHED`, `snapshotId`, “persisted editor”, validation issue page IDs. |
| Still feels like framework demo? | **Yes** — Atlas naming, stale scaffold disclaimers, inherited marketing chrome on tenant sites, `/platform/*` routes still in build (internal). |

---

## 9. Issue Classification

| Issue | Area | Severity | Recommended sprint | Notes |
| ----- | ---- | -------- | ------------------ | ----- |
| Homepage denies public routes exist | Product homepage | **repair** | Sprint 6 | Multiple stale strings in `product-home.content.ts` |
| Sign-in says “Atlas”; footer denies editing exists | Sign-in | **repair** | Sprint 6 | Brand + stale capability copy |
| Dashboard denies DB save; says “Atlas app” | Dashboard | **repair** | Sprint 6 | Undermines trust in working editor |
| Create flow stale “creation only” disclaimer | Create site | **repair** | Sprint 6 | |
| Editor page banner “no publish” | Editor | **repair** | Sprint 6 | Contradicts builder panel |
| Publish success “not a public website” | Editor / publish | **repair** | Sprint 6 | Should explain Daymark public route honestly |
| Owner preview “not publicly accessible yet” | Private preview | **repair** | Sprint 6 | Add optional link to `/sites/{slug}` |
| No public URL shown after publish | Editor / dashboard / preview | **repair** | Sprint 6 | Slug exists on `Site` but hidden from customer |
| Raw `DRAFT`/`PUBLISHED` enum on dashboard | Dashboard | **polish** | Sprint 6 or 7 | Plain-language status; not full badge system |
| Tenant routes inherit Daymark product header/footer | Public routes | **polish** | Sprint 6 or 7 | Route-group layout split |
| Limited editor scope (hero only) not explained | Editor | **polish** | Future | Document in onboarding later |
| `snapshotId` shown to owners | Editor / preview | **polish** | Future | Developer-facing |
| Google OAuth blocks automated E2E QA | QA infra | **future** | Future | Manual sign-in required |
| Legacy “Sprint 191” in old planning-report doc | Docs | **polish** | Future | Historical doc; active docs updated |
| Global 404 same for all missing routes | Public routes | **polish** | Future | Acceptable for now |

**Blockers:** None for engineering continuity.  
**Repair cluster:** Copy + branding + public URL discovery — should land before new features.

---

## 10. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No new features implemented | Yes |
| No dashboard redesign / status badges | Yes |
| No homepage copy repair in sprint | Yes (documented only) |
| No tenant layout isolation | Yes |
| No forbidden platform claims in `src` | Yes |
| Contact 501 preserved | Yes (not re-tested; unchanged) |
| AtlasFront unchanged | Yes |
| `docs/contributor-handoff.md` not recreated | Yes |

---

## 11. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25/25 |
| `pnpm build` | Pass |
| `pnpm prisma validate` | Pass |
| `git diff -- src prisma package.json pnpm-lock.yaml` | No changes (docs-only sprint) |
| Forbidden-claims grep | No matches in `src` |

---

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Commit** | *(filled after commit)* |
| **Message** | `docs(review): audit customer journey vertical slice` |
| **Pushed to origin/main** | *(filled after push)* |
| **AtlasFront inspected HEAD** | `62434a7` |
| **AtlasFront changed** | No |

---

## 13. Recommended Next Sprint

**Daymark Sprint 6 — Customer Journey Repair Pass**

- **Track:** A + B (focused repair, not new features)
- **Type:** repair
- **Repo:** `F:\Frameworks\Daymark`

**Scope (recommended):**

1. **Copy alignment** — homepage how-it-works step 7, publish note, capabilities; sign-in/app/create/editor/preview/publish-success strings.
2. **Daymark branding** — replace “Atlas” on customer-facing app surfaces.
3. **Public URL discovery** — after publish, show `/sites/{slug}` link in editor success, owner preview, and optionally dashboard for `PUBLISHED` sites.
4. **Honest public language** — “View your published site at its Daymark public route” (not custom domains / SEO / “go live” overclaim).

**Defer to Sprint 7+ if needed:** tenant route layout isolation (route group without product header/footer), plain-language status labels (without full badge system).

Do **not** recommend template marketplace, billing, AI, drag-and-drop, or custom domains next.
