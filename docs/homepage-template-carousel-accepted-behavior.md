# Homepage Template Carousel — Accepted Behavior (Canonical Baseline)

**Status:** Product-owner accepted after `c43aaea` (2026-06-23); layout belt/card scale updated per journey QA (2026-06-24).

**Product-owner statement:** *"This is exactly what we've been reaching for."*

This document is the **solid baseline** for the homepage template carousel. Future contributors must preserve this behavior unless the product owner explicitly approves a change.

**Implementation:** `src/features/templates/homepage-template-carousel.tsx`, `template-carousel-card.tsx`, `template-carousel-utils.ts` on `/` (`#template-showcase`).

**Related:** [`runs/2026-06-22-homepage-template-carousel-runtime-repair-summary.md`](runs/2026-06-22-homepage-template-carousel-runtime-repair-summary.md), [`template-browsing-showroom-surface-repair-plan.md`](template-browsing-showroom-surface-repair-plan.md).

---

## Layout / Stage

- Carousel **belt is full-bleed** across the page width within `#template-showcase` (header copy remains in marketing container; belt is a sibling — see `f43a7f1`).
- Desktop stage wrapper uses **`w-full`** (no `1180px` cap) — PO direction 2026-06-24.
- Active card remains **centered in the carousel viewport**.
- Default focus: **Local Storefront** (registry index 2, `local-storefront`).
- Carousel lives only on the homepage template showcase surface.
- `/dev/template-carousel-compare` remains **deleted** — do not restore without explicit approval.

---

## Card scale and size

**Desktop layout:** fixed height **400px** (original max portrait height at acceptance). **Width only** widens with the belt viewport — `(viewport − 2×30px gap) ÷ 3` layout slots so **three cards** remain visible (not five). Image emphasis uses `scale()` on an inner visual layer; **title and cue stay unscaled** so focused text stays crisp.

**Accepted — carousel-state scaling (visual layer only):**

| State | Visual layer scale |
| --- | --- |
| Focused (center) card | `scale(1.2)` on image/veil only |
| Side cards | `scale(0.8)` on image/veil only |

Link layout box stays fixed width × 400px height — centering math uses unscaled layout dimensions.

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

Desktop emphasis uses **inline** `transform` and `filter` on the **visual layer** (image + veil), plus link-level `opacity` — not Tailwind scale class swaps on the whole card (keeps label/cue sharp).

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
