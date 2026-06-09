# Controlled Client Fork Validation

**Sprint 024 validation.** Documents a controlled repeatability test using a fictional client scenario—**not** a permanent client site and **not** committed to AtlasFront main.

Related: [`../repeatability-readiness-gate.md`](../repeatability-readiness-gate.md), [`../phase-1-exit-review.md`](../phase-1-exit-review.md), [`../client-site-setup.md`](../client-site-setup.md), [`../customization-map.md`](../customization-map.md), [`first-real-client-fork-dry-run.md`](first-real-client-fork-dry-run.md) (Sprint 010), [`first-client-site-dry-run.md`](first-client-site-dry-run.md) (Sprint 008).

---

## Purpose

This validates whether AtlasFront can be reused for a **client-style site** without changing the framework foundation.

It answers:

- Can a developer copy AtlasFront outside the main repo and customize it?
- Do `src/content/` and `src/config/` carry client-specific changes cleanly?
- Does the site build after customization?
- Where does customization pressure leak into routes, Core, or modules?

This is **not** a production client launch, **not** contact delivery implementation, and **not** starter/reference polish in the upstream AtlasFront repo.

---

## Validation Scenario

| Field | Value |
| ----- | ----- |
| **Client name** | Harbor & Pine Studio |
| **Type** | Small creative / service business (validation vehicle only) |
| **Services** | Brand identity, web design, local business consulting |
| **Tone** | Calm, professional, warm, premium but approachable |
| **Location** | Portland, OR (fictional) |

**Routes exercised (all existing—no new routes added):**

`/`, `/about`, `/services`, `/services/[slug]`, `/gallery`, `/faq`, `/contact`, `/testimonials`, `/team`, `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt`, `/api/contact`

---

## Source Baseline

| Item | Value |
| ---- | ----- |
| **Main repo** | `https://github.com/Discount152/AtlasFront` |
| **Branch** | `main` |
| **Starting commit** | `97e0c22` — `docs(governance): add phase one exit readiness gate` |
| **Working tree** | Clean before validation |

### Main repo baseline checks (before validation copy)

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass — 20 routes (4 service slugs) |

---

## Validation Workspace

| Item | Value |
| ---- | ----- |
| **Path** | `C:\Users\ekfkn\OneDrive\Desktop\Frameworks\atlasfront-validation-harbor-pine` |
| **Method** | `robocopy` from AtlasFront main, excluding `node_modules`, `.next`, `.git` |
| **Starting commit (source)** | `97e0c22` |
| **`.git` preserved** | No — excluded by robocopy |
| **Dependencies** | Fresh `pnpm install` (355 packages) |
| **Committed to AtlasFront main** | **No** |
| **Pushed anywhere** | **No** |

### Robocopy command (PowerShell)

```powershell
robocopy "C:\Users\ekfkn\OneDrive\Desktop\Frameworks\AtlasFront" `
  "C:\Users\ekfkn\OneDrive\Desktop\Frameworks\atlasfront-validation-harbor-pine" /E /XD node_modules .next .git
```

Robocopy exit code `1` = files copied successfully.

---

## Customization Performed

All changes were made **only in the validation copy**.

### Config

| File | Changes |
| ---- | ------- |
| `src/config/site.config.ts` | Harbor & Pine Studio name, description, business contact, social URLs |
| `src/config/seo.config.ts` | Twitter handle `@harborandpine` (derives title/description from `site.config`) |
| `src/config/navigation.config.ts` | Unchanged — default nav already matched required routes |
| `src/config/footer.config.ts` | Unchanged |
| `src/config/features.config.ts` | Unchanged |
| `.env.local` | Created; `NEXT_PUBLIC_SITE_URL=http://localhost:3000` |

### Content

| Area | Files |
| ---- | ----- |
| Homepage | `src/content/pages/home.content.ts` |
| About | `src/content/pages/about.content.ts` |
| Services page + records | `src/content/pages/services.content.ts`, `src/content/services/services.content.ts` — **3 services** with new slugs (`brand-identity`, `web-design`, `local-business-consulting`) |
| Gallery | `src/content/gallery/gallery.content.ts` |
| FAQ | `src/content/faqs/faqs.content.ts` |
| Contact | `src/content/pages/contact.content.ts` |
| Testimonials | `src/content/pages/testimonials.content.ts`, `src/content/testimonials/testimonials.content.ts` |
| Team | `src/content/pages/team.content.ts`, `src/content/team/team.content.ts` |
| Legal placeholders | `src/content/legal/privacy.content.ts`, `src/content/legal/terms.content.ts` — client-responsibility wording only |

No edits to `src/components/`, `src/features/`, `src/lib/`, `src/styles/`, or `src/app/` routes.

### Assets

| Test | Result |
| ---- | ------ |
| Documented locations reviewed | `public/`, `public/images/gallery/`, favicon/OG conventions per [`assets-and-media.md`](../assets-and-media.md) |
| Files added | **None** — gallery items omit `image`; build uses placeholder UI |
| Build dependency on real assets | **No** — validation confirms client can defer photography until launch prep |

Default Next.js SVGs in `public/` remain (not replaced—acceptable for validation).

### Routes

All expected routes built. Service static params regenerated from content:

- `/services/brand-identity`
- `/services/web-design`
- `/services/local-business-consulting`

Route count dropped from 20 → 19 (one fewer service slug than starter’s four).

### Contact

- Contact form UI unchanged (Core/feature code untouched).
- `POST /api/contact` route unchanged — still **501 stub**.
- **Live API smoke not run** — validation focused on build path; contact honesty already proven in prior sprints. Acceptable for this sprint per scope.
- Contact page copy updated to state 501 stub explicitly in `formNote`.

---

## Boundary Observations

### Customization stayed inside expected areas

| Area | Used? | Notes |
| ---- | ----- | ----- |
| `src/content/` | Yes | All page copy and records |
| `src/config/` | Yes | Site identity + SEO handle |
| Documented `public/` asset paths | Reviewed only | No files required for build |

### Pressure toward other layers (documented—not acted on)

| Pressure | Observation | Category |
| -------- | ----------- | -------- |
| **Route files** | Hero eyebrows hardcoded in routes (`Modules`, `People`, `Visuals`, `Proof`, `Answers`, `Legal (demo)`) — not in page content modules | Content gap (known) |
| **Route files** | Gallery page CTA label `"Discuss a shoot"` hardcoded in `src/app/gallery/page.tsx` | Content gap |
| **Homepage route** | `PlannedModulesSection` lists reserved modules (Blog, Booking, Commerce, Admin) from `features.config` — reference-specific UX | Feature/module gap (by design) |
| **Homepage route** | `moduleLabels` map lives in `src/app/page.tsx` — not client-configurable without route edit | Content gap (low) |
| **Core components** | No changes needed | No issue |
| **Feature modules** | No changes needed | No issue |
| **Layout components** | No changes needed | No issue |
| **Provider / contact delivery** | Not attempted — 501 accepted | Deferred by design |
| **Starter polish** | Not attempted | No issue |

**Conclusion:** Client branding and offers were achievable **without** Core or feature refactors. Remaining leaks are **route-level copy** and **reference-specific homepage section**—already partially documented; see friction points below.

---

## Verification Results

### Validation copy

| Command | Result |
| ------- | ------ |
| `pnpm install` | Pass — 355 packages, ~7.7s |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass — 19 routes, 3 service slugs |

No build warnings beyond standard Next.js output.

### Route / API smoke

**Not performed** in this sprint. Build + static param generation confirm route wiring. Contact 501 behavior assumed from unchanged `src/app/api/contact/route.ts` and prior sprint QA.

---

## Friction Points

| # | Category | Friction | Severity |
| - | -------- | -------- | -------- |
| 1 | Content gap | Generic hero eyebrows in route files (`Modules`, `People`, `Visuals`, etc.) require route edits if client cares | Low — documented in customization map |
| 2 | Content gap | Gallery route hardcoded CTA `"Discuss a shoot"` not in content modules | Low |
| 3 | Feature/module gap | `PlannedModulesSection` + `features.config` reserved flags expose framework roadmap on homepage | Low — reference-specific by design |
| 4 | Documentation gap | Customization map lists some route eyebrows but not per-route CTA strings (e.g. gallery) | Low |
| 5 | Config gap | `seo.config.ts` twitter handle is separate from `site.config` social URLs | Low — one extra file |
| 6 | Asset gap | None for build — omitting gallery `image` works as documented | No issue |
| 7 | Deferred-system gap | Contact 501 requires client acceptance or provider sprint before launch | Expected |
| 8 | No issue | Service slug add/remove via content only | — |
| 9 | No issue | Install → lint → typecheck → build path | — |
| 10 | No issue | Robocopy + fresh install workflow | — |

### Sprint 025 resolution

Friction items **#1**, **#2**, and **#4** (route hero eyebrows and gallery CTA copy) were resolved in Sprint 025—values moved to `src/content/`; routes now consume content. Historical finding preserved above.

---

## Repeatability Assessment

**Outcome: Green**

| Factor | Assessment |
| ------ | ---------- |
| Copy/fork outside main repo | Works — robocopy + fresh install |
| Config replacement | Straightforward — 2 files changed (`site.config`, `seo.config`) |
| Content replacement | Straightforward — all modules via `src/content/` |
| Assets | Optional for build; docs accurate |
| Build after customization | Pass — no framework edits required |
| Boundary clarity | Good — pressure points are route-level, not Core |
| Blockers | None for controlled fork validation |

**Why not Red:** Build passes; customization did not require Core/feature changes.

**Why Green (not Yellow):** Sprint 024 **executed** the fork validation successfully. Yellow in Sprint 023 reflected lack of proof; this sprint provides that proof with only documented, accepted limitations (501 contact, placeholder legal, route-level copy leaks).

---

## Recommended Follow-Ups

### Must fix before real client launch

- Replace legal placeholders with counsel-approved copy (client responsibility).
- Clarify contact delivery expectation — accept 501 until provider sprint or wire provider before launch.
- Supply favicon, OG, and gallery assets per [`assets-and-media.md`](../assets-and-media.md).

### Should fix soon

- ~~Move generic route hero eyebrows to page content modules~~ — **Done (Sprint 025)**
- ~~Move gallery page CTA label to content module~~ — **Done (Sprint 025)**

### Later

- Optional homepage replacement for `PlannedModulesSection` on client forks (hide reserved modules or swap section via route/content sprint).
- Favicon/OG baseline in starter backlog item.

### Defer until real pressure

- Contact provider implementation
- Gallery lightbox / filters
- Package extraction / generator / CLI
- CMS / admin / auth / ecommerce

---

## Cleanup Notes

| Item | Recommendation |
| ---- | -------------- |
| Validation copy at `..\atlasfront-validation-harbor-pine` | **Safe to delete locally** after this report is committed. Not part of AtlasFront product. |
| Harbor & Pine content | **Not** merged into AtlasFront main — validation only |

---

*Controlled client fork validation version: Sprint 024.*
