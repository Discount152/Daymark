# Daymark Sprint 007 Report — Customer Journey Repair Review

**Track:** Review  
**Type:** review / QA  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

**Guiding question:** Can I experience this like a customer would?

Primary checklist: [`sprint-006-customer-journey-repair-pass-report.md`](sprint-006-customer-journey-repair-pass-report.md)

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting HEAD** | `bb66fa8` — `docs: finalize Sprint 6 report commit section` |
| **Implementation commit reviewed** | `5f25ebb` — `fix(product): align customer journey copy` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront HEAD (inspected)** | `62434a7` — unchanged |
| **Baseline gates** | lint / typecheck / test (25) / build / prisma validate — pass |

---

## 2. Summary Of Review

**Sprint 6 repairs verified successfully** for the primary customer journey surfaces. Copy now matches shipped behavior: public Daymark routes exist, save/publish works, Daymark branding on sign-in/app/create/editor/preview, and public URL discovery is wired in source (editor publish success, owner preview, dashboard for published sites).

**Authenticated end-to-end browser QA remains blocked** at Google sign-in (step 3). Anonymous routes (`/`, `/sign-in`, `/app` redirect, public 404) verified in browser. Signed-in flows source-verified against Sprint 6 changes.

**Customer journey is now coherent at the copy/branding layer.** The **largest remaining customer-facing gap** is tenant public pages inheriting Daymark product header/footer — classified as **polish/repair**, not a vertical-slice blocker.

**Verdict: Sprint 6 Repairs Hold — Proceed to Tenant Layout Isolation**

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Review sprint — no source changes | Yes (docs only) |
| No `src/**` changes | Yes |
| No `prisma/**` changes | Yes |
| No package/lockfile changes | Yes |
| AtlasFront unchanged | Yes |
| `docs/contributor-handoff.md` recreated | No |
| Forbidden claims grep (`src`) | No matches |

---

## 4. Runtime Journey Coverage

Dev server: `http://localhost:3001/`

| Step | Route / action | Result |
| ---- | -------------- | ------ |
| 1 | Visit `/` | **Pass** — Daymark branding; step 7 “Daymark public route”; capabilities include public route |
| 2 | Click “Start building” | **Pass** — CTA href `/sign-in` (source + prior QA) |
| 3 | Sign in | **Blocked** — Google OAuth requires manual consent |
| 4 | `/app` | **Partial** — redirects to `/sign-in?callbackUrl=/app` ✓ |
| 5–10 | Create → publish → links | **Source-verified** — Sprint 6 wiring present; not runtime-tested |
| 11 | Owner preview | **Source-verified** — public link + updated copy |
| 12–13 | Public routes | **Partial** — unknown slug 404 ✓; published render not runtime-tested |
| 14 | Unknown slug 404 | **Pass** — generic 404, title “Site not found \| Daymark” |
| 15 | DRAFT site 404 | **Source-verified** — resolver requires `PUBLISHED` |

**OAuth stop point:** Step 3. Manual sign-in required for publish → public link click-through verification.

---

## 5. Homepage / Sign-In Review

### Homepage (`/`)

| Check | Result |
| ----- | ------ |
| Daymark branding | Pass |
| Public route copy accurate | Pass — no “not built yet” |
| Step 7 Daymark public route | Pass |
| Capabilities include public route | Pass |
| Custom domains deferred | Pass — honest “not available yet” |
| Templates honest | Pass — “Coming later” |
| CTA to `/sign-in` | Pass |
| Forbidden claims | None found |
| Readability | Pass (browser snapshot) |

### Sign-in (`/sign-in`)

| Check | Result |
| ----- | ------ |
| Says Daymark, not Atlas | Pass — title “Sign in to Daymark” |
| Footer describes saved sites/drafts | Pass |
| Google sign-in available | Pass — button present |
| Callback behavior | Pass — `/app` → `?callbackUrl=/app` |
| Fake signup/payment claims | None |

**Atlas on customer app paths:** None in `src/app/app/**` or `src/app/sign-in/**`.

---

## 6. Builder / App Flow Review

### Dashboard (`/app`) — source-verified

| Check | Result |
| ----- | ------ |
| “Daymark app” copy | Pass |
| Plain-language Draft/Published labels | Pass — `formatSiteStatus()` |
| “View public site” for published sites | Pass — when `status === PUBLISHED` && slug |
| Create-site path | Pass — `/app/sites/new` |
| No “edits not saved to DB” | Pass — repaired Sprint 6 |
| Dashboard redesign | None introduced |

### Create site (`/app/sites/new`) — source-verified

| Check | Result |
| ----- | ------ |
| “Create a Daymark site” | Pass |
| No “creation only” messaging | Pass |
| Redirect to editor | Pass — unchanged flow |
| No premature public link | Pass |

### Editor (`/app/sites/[siteId]/editor`) — source-verified

| Check | Result |
| ----- | ------ |
| “Daymark site editor” chrome | Pass |
| No “no publish” page banner | Pass — repaired |
| Save draft / dirty guard / publish gating | Unchanged behavior (Sprint 6 did not alter) |
| Publish success: private + public links | Pass — `EditorPublishControl` + `siteSlug` on `EditorSaveTarget` |
| No “not a public website” success copy | Pass |

**Minor remaining polish:** status chip still says “Persisted editor” (technical); page intro shows raw editor path in `<code>`.

---

## 7. Publish / Preview / Public Route Review

### Publish flow — source-verified

- API unchanged; success UI links to private preview and `/sites/{slug}`.
- Copy: “View your private preview or Daymark public route below.”

### Owner preview — source-verified

- Private vs public distinction repaired.
- “View public site” link present when `siteSlug` passed from page.
- `?page=` navigation unchanged.

### Public routes — source + partial runtime

| Check | Result |
| ----- | ------ |
| Resolver uses `PublishedSnapshot` only | Pass (Sprint 4, unchanged) |
| Unknown slug 404 | Pass (runtime) |
| Slug-based public nav | Pass (source) |
| Tenant product chrome | **Issue** — root `layout.tsx` wraps `/sites/*` with Daymark marketing header/footer |

**Tenant chrome classification:** **Polish / repair** — breaks “this is my website” illusion but does not block understanding or publish/public mechanics. **Recommended Sprint 8 focus.**

---

## 8. Customer Understanding Findings

| Question | Answer (post–Sprint 6) |
| -------- | ---------------------- |
| What to click first? | **Yes** — homepage → Start building → sign-in is clear |
| Save Draft? | **Yes** — editor panel + homepage step 4; dashboard no longer denies persistence |
| Publish snapshot? | **Yes** — homepage + editor copy aligned |
| Find public site after publish? | **Yes in source** — publish success, owner preview, dashboard links; runtime click-through not verified (OAuth) |
| Private preview vs public site? | **Yes** — owner preview copy distinguishes both |
| What is still coming? | **Yes** — custom domains, templates, pricing honestly deferred |
| Too technical? | **Some** — `snapshotId` in UI, “Persisted editor” chip, validation issue IDs, editor path `<code>` |
| Framework demo feel? | **Reduced** on journey copy; **remains** on tenant chrome inheritance and `/platform/*` dev routes |

---

## 9. Issue Classification

| Issue | Area | Severity | Recommended sprint | Notes |
| ----- | ---- | -------- | ------------------ | ----- |
| Tenant routes inherit Daymark product header/footer | Public routes | **repair/polish** | Sprint 8 | Biggest remaining customer-facing gap |
| Google OAuth blocks automated E2E | QA | **future** | — | Manual sign-in for full slice |
| “Persisted editor” status chip wording | Editor | **polish** | Sprint 8+ | Minor; “Site editor” would match chrome |
| `snapshotId` shown to owners | Editor / preview | **polish** | Future | Developer-facing |
| Editor/preview page intro shows raw paths | Editor / preview | **polish** | Future | Low priority |
| Limited edit scope (hero/page-hero only) | Editor | **future** | Future | Not advertised incorrectly |
| `/platform/editor` dev route copy | Internal | **future** | — | Not customer journey |
| Dashboard lacks private preview link | Dashboard | **polish** | Future | Public + editor links exist |
| Full publish → public click-through unverified | QA | **polish** | Manual QA | Source wiring confirmed |

**Blockers:** None.

---

## 10. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No new features implemented | Yes |
| No tenant layout isolation in sprint | Yes |
| No forbidden platform claims | Yes |
| Contact 501 preserved | Yes (unchanged) |
| AtlasFront unchanged | Yes |

---

## 11. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25/25 |
| `pnpm build` | Pass — `/sites/[siteSlug]` routes present |
| `pnpm prisma validate` | Pass |
| `git diff -- src prisma package.json` | Empty (docs-only sprint) |

---

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Commit** | *(filled after commit)* |
| **Message** | `docs(review): verify customer journey repairs` |
| **Pushed to origin/main** | *(filled after push)* |
| **AtlasFront inspected HEAD** | `62434a7` |
| **AtlasFront changed** | No |

---

## 13. Recommended Next Sprint

**Daymark Sprint 8 — Tenant Route Layout Isolation**

- **Track:** B — Platform Engine  
- **Type:** repair / polish  
- **Repo:** `F:\Frameworks\Daymark`  
- **Scope:** Route-group layout so `/sites/[siteSlug]/*` does not inherit Daymark product `SiteHeader`/`SiteFooter`; tenant pages use `PublicSiteShell` only (or minimal tenant chrome).

**Why not Dashboard Status Clarity or Product Surface Polish first:** Sprint 6 already added Draft/Published labels and public URL discovery; homepage/sign-in/app copy review passes. Tenant chrome is now the most visible “not my website” issue on the public route step.

Do **not** recommend template marketplace, billing, AI, drag-and-drop, custom domains, or SEO automation next.

---

## Sprint 6 Repair Verification Matrix

| Sprint 6 repair | Verified |
| --------------- | -------- |
| Homepage public-route copy | Yes — browser |
| Atlas → Daymark on customer surfaces | Yes — source + sign-in browser |
| Dashboard/create persistence copy | Yes — source |
| Editor “no publish” banner removed | Yes — source |
| Publish success public URL discovery | Yes — source |
| Owner preview private/public copy | Yes — source |
| Dashboard Draft/Published labels | Yes — source |
| View public site on dashboard | Yes — source |
