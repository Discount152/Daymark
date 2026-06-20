# Marketing header and nav — implementation reference

Practical reference for Daymark product-marketing header, mega-menu nav, and related logo/header alignment. Covers source of truth, behavior, wiring, Open Design artifact roles, QA, and ownership between Daymark and AtlasFront.

> **Renamed from `warm-tint-detached-nav.md`** because this document now covers source of truth, behavior, wiring, artifacts, and QA — not only the Warm tint visual decision.

## Current released baseline

| Repo | Release | Tag / commit |
| ---- | ------- | ------------ |
| Daymark | `0.13.1-alpha.0` | `daymark-v0.13.1-alpha.0` → `8f306cf` |
| AtlasFront | `0.11.1-alpha.0` | `atlasfront-v0.11.1-alpha.0` → `1192447` |

The locked baseline includes:

- Warm tint detached nav and popovers (Direction B)
- `80px` Daymark header band under `daymarkProductMarketing`
- Homepage and auth header/logo alignment (shared brand primitives)
- Approved **rounded-square** Daymark logo (`34px`, `12px` radius)
- Daymark-specific header/logo/nav values scoped through `[data-visual-preset="daymarkProductMarketing"]` only
- AtlasFront primitives remain reusable with generic fallbacks; Daymark values are **not** universal AtlasFront defaults

See also: [`dependency-compatibility.md`](../dependency-compatibility.md), Open Design [`header-logo-visual-standard.md`](../../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/header-logo-visual-standard.md).

### Historical note (pre-release verification)

Before the `0.11.1` / `0.13.1` release cut, header/logo work was verified on AtlasFront main `87aa6ef` and the logo shape regression was fixed on `b0c0dfb`. The **current released baseline** is AtlasFront `v0.11.1-alpha.0` (`1192447`), which includes both commits.

## Source of truth

After acceptance, **localhost + current repos** are authoritative:

- `http://localhost:3001/`
- `http://localhost:3001/templates`
- Auth routes (`/sign-in`, `/create-account`, etc.) for header/logo alignment

Open Design HTML mirrors sync to match — not the other way around. Older Open Design previews are historical; if they conflict with localhost, **localhost wins**.

## Warm tint nav — locked visual direction

Originally shipped: Daymark `0.12.0-alpha.0` · AtlasFront `0.10.0-alpha.0` · Decision [`design-handoffs/open-design/04-decisions/marketing-nav-mega-menu-2026-06-20.md`](../../design-handoffs/open-design/04-decisions/marketing-nav-mega-menu-2026-06-20.md)

- **Direction B / Warm tint** — chosen.
- **Direction A / Frost glass** — rejected; comparison label only in `nav-visual-direction.html`.
- Header **transparent at rest**; **Warm tint** on nav hover, open panel, and scroll.
- Popovers: **detached**, content-sized, Warm tint (`--surface-tint`), ~10px gap below header, trigger-targeted pointer.
- Panel widths (desktop): Products ~480px, Solutions ~640px, Resources ~400px.
- Active trigger: underline + chevron rotation.
- Mobile: hamburger accordion (unchanged IA).
- **Hit targets:** brand link is `fit-content` only (grid no longer stretches it); `.nav-links` uses `pointer-events: none` with `pointer-events: auto` on triggers and open panels — blank header gap is not an invisible link.

## Open Design artifact roles

| Artifact | Role |
| -------- | ---- |
| `Open_Design/.../daymark-visual-design.html` | Full homepage Open Design PoC / overall homepage QA preview |
| `Open_Design/.../nav-visual-direction.html` | Nav/header-only reference; direction comparison UI |
| `Open_Design/.../header-logo-visual-standard.md` | Locked header/logo standard (preset-scoped Daymark values) |
| Staged handoff packet `02-approved/.../2026-06-18/` | Homepage sections intake; packet nav CSS at `?v=2026-06-20-nav` may predate Warm tint detach — use living HTML + localhost for nav QA |

## Wiring

- **Daymark:** `appearance="detached-transparent"` on `ProductMarketingHeader` via `daymark-product-shell.tsx`; copy/hrefs in `productMarketingNavGroups` (`product-marketing-shell.config.ts`). Preset: `daymarkProductMarketing` on `<html>` in `src/app/layout.tsx`.
- **AtlasFront:** `ProductMarketingHeader`, `ProductMarketingNavMegaMenu`, `ProductMarketingBrandMark`, `ProductMarketingBrandLink`, `AuthHeader`; tokens in `globals.css`; layout in `product-marketing-visual-system.css`.

## QA checklist

**Desktop @ 1440px:** Products (480px), Solutions (640px), Resources (400px); pointer aligned; no text clipping; Escape closes panel; scroll tint above 60px; header band 80px; brand left 100px (Daymark preset); logo rounded-square 34×34px / 12px radius.

**Mobile @ ≤980px:** hamburger, accordion groups, Sign in in menu; brand inset 16px; same logo treatment as homepage.

**Auth pages:** auth-only header (no mega nav / hamburger); logo matches homepage; same 80px band and preset-scoped brand position.
