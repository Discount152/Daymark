# Homepage Template Carousel — Accepted Behavior (Canonical Baseline)

**Status:** Product-owner accepted after `c43aaea` (2026-06-23).

**Product-owner statement:** *"This is exactly what we've been reaching for."*

This document is the **solid baseline** for the homepage template carousel. Future contributors must preserve this behavior unless the product owner explicitly approves a change.

**Implementation:** `src/features/templates/homepage-template-carousel.tsx`, `template-carousel-card.tsx`, `template-carousel-utils.ts` on `/` (`#template-showcase`).

**Related:** [`runs/2026-06-22-homepage-template-carousel-runtime-repair-summary.md`](runs/2026-06-22-homepage-template-carousel-runtime-repair-summary.md), [`template-browsing-showroom-surface-repair-plan.md`](template-browsing-showroom-surface-repair-plan.md).

---

## Layout / Stage

- Carousel stage is **centered on the page** within `#template-showcase` (belt wrapper is a sibling of the left-aligned marketing header container — see `f43a7f1`).
- Active card remains **centered in the carousel stage**.
- Default focus: **Local Storefront** (registry index 2, `local-storefront`).
- Carousel lives only on the homepage template showcase surface.
- `/dev/template-carousel-compare` remains **deleted** — do not restore without explicit approval.

---

## Card Scale

**Accepted — carousel-state scaling only:**

| State | Scale |
| --- | --- |
| Focused (center) card | inline `scale(1.2)` |
| Side cards | inline `scale(0.8)` |

**Not accepted — interaction zoom:**

- No hover scale
- No focus / focus-visible scale
- No `hover:scale-[1.225]` or similar
- Hover and keyboard focus must **not** change card size or shift the belt

**Allowed on hover/focus:**

- engineering change
- `focus-visible` outline (required for accessibility)
- Subtle cue background (`group-hover:bg-white/24`)
- Side-card `focus-visible:opacity-85` (opacity only)

---

## Motion

Daymark’s own motion — **not** a Squarespace clone.

- Incoming card **begins visually focusing during the slide**, not after it settles.
- Position (belt `translateX`), scale, opacity, saturation/filter, lift (`drop-shadow` in filter), and cue timing are **coordinated**.
- Motion feels smooth, intentional, and premium.
- No mid-animation snap.
- No “slide, pause, then focus.”

**Timing tokens** (`template-carousel-utils.ts`):

| Layer | Duration | Easing |
| --- | ---: | --- |
| Belt + card scale | 680ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Opacity / filter emphasis | 420ms | `cubic-bezier(0.35, 0.95, 0.45, 1)` |
| “View template” cue | 280ms | `cubic-bezier(0.35, 0.95, 0.45, 1)` |

Desktop emphasis uses **inline** `transform`, `opacity`, and `filter` — not Tailwind scale class swaps.

---

## Focus / Emphasis Timing

- `visualFocusIndex` lag path was **removed** — do not reintroduce.
- `isFocused` follows `focusIndex` directly.
- Incoming card starts becoming focused **early in the transition** (~100ms: opacity ~0.77, scale ~1.01, cue ~0.76 in browser audits).
- Cue may reveal quickly but must **not** define focus only after the slide completes.
- Extra hover/focus zoom is **removed** (`c43aaea`).

---

## Interaction

| Action | Behavior |
| --- | --- |
| Side-card click | Recenters; does **not** navigate |
| Focused-card click | Opens `/templates/[templateSlug]` showroom |
| After side recenter | Clicking the now-focused card opens its showroom |
| Previous arrow | Bounded — disabled at first card |
| Next arrow | Bounded — disabled at last card |
| Keyboard arrows | Same bounded navigation via `goToIndex` |
| Mobile (<768px) | Single-card belt layout unchanged |
| Swipe | Works; threshold suppresses accidental click/navigation |

---

## Visual / UX Guardrails

**Must not add:**

- Visible dots or progress indicators
- Visible card buttons
- Card footer or description blocks on carousel cards
- Unsupported export/hosting claims on cards
- Fake proof, testimonials, reviews, awards, clients, booking, checkout, or other unsupported claims

**Out of scope for this baseline (separate milestones):**

- `/templates` gallery repair
- Showroom repair
- Phase E / wizard / export / preview behavior

---

## Accepted Commit Path

| Commit | Summary |
| --- | --- |
| `f43a7f1` | Center homepage carousel stage (belt out of left-aligned marketing container) |
| `829bf88` | Finalize motion baseline; remove temporary comparison route |
| `5f64dd2` | Repair visible focus timing — emphasis begins during motion |
| `c43aaea` | Remove extra hover/focus zoom — **final accepted behavior** |

---

## Rejected Paths — Do Not Restore Without PO Approval

| Path | Outcome |
| --- | --- |
| `/dev/template-carousel-compare` | Diagnostic only; deleted |
| Squarespace / slot-based desktop rewrite (`00d5399`) | Rejected; reverted in `75fd31e` |
| `visualFocusIndex` delayed until `transitionend` | Removed — caused slide-then-focus lag |
| `hover:scale-[1.225]` on focused cards | Removed in `c43aaea` |

---

## Golden / Reference Materials

Used for direction and QA — **runtime behavior is defined by this doc and the implementation**, not by cloning reference HTML:

- `Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-template-carousel-direction.html`
- `Open_Design/.../template-browsing-direction.html` (unified browsing handoff)

Do **not** use stale `template-carousel-visual-direction.html` as implementation source.

---

## Verification Checklist

Desktop (1280px+):

- [ ] Stage and active card centered
- [ ] Local Storefront default focus
- [ ] Arrow glide; incoming card focuses during slide
- [ ] Hover/focus: no extra scale
- [ ] Side-card recenter; focused-card → showroom

Mobile (<768px):

- [ ] Single-card layout and swipe unchanged

Commands: `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`
