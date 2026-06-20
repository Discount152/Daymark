# Design Decision Handoff — Marketing nav mega-menu (v1)

## Metadata

| Field | Value |
| ----- | ----- |
| **Design area** | Product-marketing header — desktop mega-menu + mobile grouped nav |
| **Status** | Accepted on localhost; Open Design native preview synced to match |
| **Decided on** | 2026-06-20 |
| **Approved by** | Product owner |
| **Living artifact** | `Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-visual-design.html` |
| **Target packet (on promotion)** | `02-approved-for-technical-review/homepage-product-marketing-visual-system-2026-06-18/` (same packet; nav milestone) |
| **Homepage design version** | Still **Homepage in progress** — this is a **section milestone**, not a full-page v1 bump |
| **Supersedes (nav only)** | Flat center links: Templates · How it works · Handoff |

---

## Current source-of-truth sync (2026-06-20)

- `http://localhost:3001/` and `http://localhost:3001/templates` are the accepted source of truth for this nav update.
- Rendered inspection checked both routes on desktop and the mobile hamburger accordion path.
- Earlier Open Design markup was confusing because Direction A was statically marked active in `nav-visual-direction.html`; that was not the accepted state.
- The locked visual state is **Direction B / Warm tint**.
- Header is transparent at rest, then shifts to Warm tint on real nav hover/open and on scroll.
- Products / Solutions / Resources popovers are detached, content-sized, Warm tint surfaces with a slight visible gap below the header/nav edge.
- Popover pointer/extrusion targets the active trigger; active trigger uses underline plus chevron rotation.
- Blank header/header-left space is not an interactive target.
- Popover text must not clip or overflow.
- Mobile keeps the hamburger accordion behavior.
- This sync updates Open Design native preview and handoff notes only; no Daymark or AtlasFront code changes.

---

## Problem

Competitors (Wix, Squarespace, Shopify) use a small set of top-level nav labels with rich sub-menus. Daymark’s flat three-link nav is clear but does not scale as we add audiences, product surfaces, and trust content. We need competitor-style **information architecture** without implying shipped features we do not have.

---

## Locked product decisions

1. **Top-level labels (v1):** **Products** · **Solutions** · **Resources** only. **Pricing** is deferred — do not show as a top-level item until a real pricing page exists.
2. **Solutions depth (v1):** List **six audiences** as flat rows (no industry grouping yet). Grouping or more verticals can come later.
3. **CTA placement:** **Sign in** and **Create your site** stay **always visible** in the header on all breakpoints. Mega-menu is for discovery, not conversion.
4. **Honesty rule:** Any link without a live destination must be labeled **Coming soon** in the UI and must not navigate to a fake route. Prefer `href="#"` or no link + muted styling in HTML mirror; implementation may use `aria-disabled` / non-interactive rows.
5. **Homepage relationship:** Mega-menu items **point at** existing homepage sections and live routes. The homepage remains the narrative spine until dedicated landing pages exist.

---

## What changes in the header

### Remove (center nav)

| Old label | Old href |
| --------- | -------- |
| Templates | `/templates` |
| How it works | `/#guided-creation-flow` |
| Handoff | `/#hosting-handoff` |

These destinations **move inside** Products / Solutions / Resources. They are not deleted from the product — only reorganized.

### Add (center nav)

| Top-level | Interaction (desktop) | Interaction (mobile) |
| --------- | --------------------- | -------------------- |
| **Products** | Hover/focus opens panel | Hamburger → **Products** group (expand/collapse) |
| **Solutions** | Hover/focus opens panel | Hamburger → **Solutions** group |
| **Resources** | Hover/focus opens panel | Hamburger → **Resources** group |

### Unchanged (right side)

| Element | href / behavior |
| ------- | ---------------- |
| Brand | `/` |
| Sign in | `/sign-in` |
| Create your site | `/sign-in` (primary CTA) |

### Unchanged (layout rules from prior handoff)

- Header stays **sticky**, transparent at rest, and uses **Warm tint** on nav hover/open and scroll; no Frost/glass blur treatment.
- Marketing column alignment: brand left; **nav cluster viewport-centered** separately from brand (see prior packet README).
- **≤980px:** center mega triggers hidden; grouped links live in **hamburger** (extend current mobile nav pattern).
- Brand, Sign in, and Create your site remain in the bar on small screens; Create your site may hide from bar per existing mobile rules — **do not regress** locked mobile CTA behavior without explicit review.

---

## v1 link map — Products

Column header suggestion: **BUILD WITH DAYMARK** (designer may shorten).

| Label | Description (one line for panel) | href | Status |
| ----- | -------------------------------- | ---- | ------ |
| **Starting points** | Six website shapes to begin from—not blank pages. | `/templates` | **Live** |
| **Guided creation** | Choose a shape, answer plain-language questions, get a draft. | `/#guided-creation-flow` | **Live** |
| **Preview before handoff** | Review a working preview route before you commit. | `/#preview-note` | **Live** — preview band uses `id="preview-note"` on `<aside class="preview-note">` in HTML mirror + localhost |
| **Export-ready files** | Prepare a file pack for hosting wherever you choose. | `/#hosting-handoff` | **Live** |
| **Editor** | Shape copy and sections after setup. | — | **Coming soon** |

**Notes for Open Design**

- First four rows are the current homepage promise; descriptions can tighten but must not claim final hosting on Daymark or live export generation.
- “Editor” is **Coming soon** until editor is marketed as a public surface (signed-in `/app` stays out of v1 nav).

---

## v1 link map — Solutions

Column header suggestion: **BUILT FOR** or **SOLUTIONS FOR**.

Six flat rows — use **homepage marketing names** (template belt / audience language):

| Label | Description (one line) | href (v1) | Wizard / template id (for port) |
| ----- | ---------------------- | --------- | -------------------------------- |
| **Local service** | Trust, service area, booking path, and proof. | `/templates` | `local-service` → setup uses marketing id in homepage CTAs today |
| **Portfolio studio** | Selected work, services, story, and inquiry. | `/templates` | `portfolio-studio` |
| **Local storefront** | Hours, location, highlights, and updates. | `/templates` | `local-storefront` |
| **Simple offer** | One promise, a short proof path, and a clear action. | `/templates` | `simple-offer` |
| **Personal brand** | Credibility, links, writing, and contact. | `/templates` | `personal-brand` |
| **Product showcase** | Product highlights, customer proof, and a clear inquiry path. | `/templates` | `product-brand` (wizard id) |

**Notes for Open Design**

- v1: every Solutions row may share **`/templates`** — that is honest and shippable.
- Optional footer row in panel: **View all starting points →** `/templates`.
- Homepage `#audience-examples` currently lists **five** cards (no Product showcase). Solutions nav lists **six** to match the template belt. Design may add a sixth audience card later; not required for this nav milestone.
- **Future (not v1):** deep links such as `/templates?focus=local-service` or `/sign-in?next=/app/sites/new?template=…` — do not design fake query URLs until implemented.

---

## v1 link map — Resources

Column header suggestion: **LEARN & TRUST**.

| Label | Description (one line) | href | Status |
| ----- | ---------------------- | ---- | ------ |
| **How Daymark works** | The guided path from starting point to handoff. | `/#guided-creation-flow` | **Live** |
| **Ownership & hosting** | You choose where the site lives; Daymark does not host the final site. | `/#hosting-handoff` | **Live** |
| **Help center** | Guides and answers as the product grows. | — | **Coming soon** |
| **Blog** | Product updates and website tips. | — | **Coming soon** |

**Notes for Open Design**

- Lead with **ownership honesty** — core differentiator vs Wix/Squarespace.
- **Preview before handoff** (Products) anchors to `#preview-note` — the preview note band between audience examples and closing CTA.
- Ownership row may mention preview in description copy but primary anchor stays `#hosting-handoff`.
- **Pricing** is intentionally omitted until a pricing page exists.

---

## Visual direction (Open Design)

- **Surface:** **Direction B / Warm tint** is locked. Popovers use the Warm tint surface (`--surface-tint`) and the same warm border/shadow as localhost; do not describe Frost glass, white panels, or competitor-dark panels as the chosen state.
- **Pattern:** Wix-style **bold title + muted description** per row is a good fit; Shopify-style column headers optional.
- **Coming soon:** Muted text + small **Coming soon** badge/pill; no hover “clickable” affordance.
- **Active trigger:** Underline plus chevron rotation on the open top-level item.
- **Panel width:** Detached and content-sized: Products / Solutions / Resources are not full-bleed panels and must not clip at 1440px laptop.
- **Motion:** Subtle open/close; respect `prefers-reduced-motion`.
- **Accessibility (design intent):** Focusable triggers, visible focus ring, ESC closes panel, `aria-expanded` on triggers — implementation detail for port, but design should show focus states.

---

## Screens / viewports to design

| Viewport | What to verify |
| -------- | ---------------- |
| **1440px** | Desktop mega-menu open for each of Products / Solutions / Resources |
| **981–1100px** | Panel still usable; no overlap with CTA cluster |
| **768px** | Hamburger takeover; grouped sections readable |
| **390px** | Mobile accordion; Sign in + Create your site still reachable |

Hard-refresh external check: `file:///` on `daymark-visual-design.html` after saves.

---

## Elements to add (HTML mirror)

- Three top-level nav triggers: Products, Solutions, Resources.
- Desktop dropdown / mega-panel markup per menu (scoped CSS e.g. `.nav-mega`, `.nav-mega-panel`, `.nav-mega-item`, `.nav-mega-item--soon`).
- Mobile grouped lists inside `.mobile-nav` (reuse existing hamburger pattern).
- `id="preview-note"` on preview band `<aside>` (anchor for Products → Preview before handoff).
- Optional: `data-od-id` on nav mega regions for element-map labeling.

## Elements to remove

- Flat center links: Templates, How it works, Handoff (as top-level peers).

## Elements unchanged (this milestone)

- Hero, template belt, guided flow, ownership handoff, preview note, audience grid, closing CTA, footer.
- Footer link policy: Footer **Templates** still goes to `/templates` (not homepage anchor).

---

## Carry-forward route rules (must not break)

From approved homepage handoff:

| User action | Destination |
| ----------- | ----------- |
| Starting points / Explore templates | `/templates` |
| Create your site (header + hero) | `/sign-in` |
| How it works (legacy label) | `/#guided-creation-flow` |
| Handoff (legacy label) | `/#hosting-handoff` |
| Preview before handoff (Products nav) | `/#preview-note` |
| Use template (from homepage belt) | `/app/sites/new?template=…` (signed-in flow) |

Mega-menu reorganizes discovery; it does **not** change these runtime routes.

---

## Daymark vs AtlasFront boundary

| Layer | Owns |
| ----- | ---- |
| **Daymark** | Nav copy, href map, Coming soon flags, `product-marketing-shell.config.ts` (future grouped nav config) |
| **AtlasFront** | Reusable `ProductMarketingHeader` + mega-menu primitives, a11y behavior, CSS in `product-marketing-visual-system.css` |
| **Open Design** | Visual layout, interaction spec in living HTML + element map |

---

## Historical promotion / port note

1. Copy [`PROMOTION-CHECKLIST.template.md`](PROMOTION-CHECKLIST.template.md) → `marketing-nav-mega-menu-2026-06-20-promotion.md`.
2. Regenerate handoff packet (`split-open-design-handoff.mjs`) with new cache-bust (e.g. `?v=2026-06-20-nav`).
3. Add milestone line to packet `SYNC-NOTES.md`.
4. Ask engineering to port: extend nav config schema, mega-menu component, wire Daymark config; ensure `id="preview-note"` on preview band (HTML mirror + localhost).

Superseded on 2026-06-20: localhost already contains the accepted implementation and is now the source of truth for the Open Design sync. Do not make Daymark or AtlasFront code changes from this Open Design alignment pass.

---

## Open questions (non-blocking for design)

- Should Solutions rows deep-link to `/templates` only in v1, or directly to `/sign-in` with return URL (needs auth UX review)?
- Optional featured card in Resources panel (competitor pattern) — **out of scope for v1** unless product owner asks.

## Resolved

- **Preview before handoff** → `/#preview-note` (2026-06-20).

---

## Reference

- Current flat nav config: `Daymark/src/config/product-marketing-shell.config.ts`
- Header component: `AtlasFront/src/components/layout/product-marketing-header.tsx`
- Homepage content / audiences: `Daymark/src/content/pages/product-home.content.ts`
- Prior homepage decision: [`homepage-product-marketing-visual-system-2026-06-15.md`](homepage-product-marketing-visual-system-2026-06-15.md)
- Workflow: [`../../docs/workflows/open-design-integration.md`](../../docs/workflows/open-design-integration.md)
