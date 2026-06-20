# Daymark visual design — Open Design workspace

**Edit and preview:** `daymark-visual-design.html` only (primary artifact).

Do **not** add or restore `index.html` in this folder. Open Design previously inferred a stale `index.html` and native preview showed outdated nav/layout. That file was renamed to `_stale-index-do-not-use.html` for history only.

| File | Role |
| ---- | ---- |
| `daymark-visual-design.html` | Full homepage Open Design PoC — primary native preview artifact |
| `nav-visual-direction.html` | Nav/header-only reference — Warm tint direction comparison (Direction B locked; A rejected) |
| `auth-account-visual-direction.html` | Historical auth/account visual direction reference only — superseded by shipped localhost implementation |
| `auth-account-cursor-handoff.md` | Current auth/account reference note for shipped auth primitives and released header/logo baseline |
| `header-logo-visual-standard.md` | Locked Daymark header/logo visual standard: homepage brand treatment is the default |
| `assets/geist-latin.woff2` | Geist variable font (v1.7.2) — loaded via `@font-face` so O.D./HTML preview matches localhost |
| `daymark-site-element-map.html` | Reference diagram — not shippable |
| `_stale-index-do-not-use.html` | Archived duplicate — ignore |

**External browser check:** open `daymark-visual-design.html` via `file:///` after Open Design saves; hard-refresh Firefox (`Ctrl+Shift+R`). Typography uses embedded Geist — if headline weight looks wrong, confirm `assets/geist-latin.woff2` is present beside the HTML file.

**Template belt:** endless carousel — **six** cards per `.template-track-set`, **three** identical sets on `.template-track` (`--template-belt-copies: 3`), `translateX(calc(-100% / copies))` loop (AtlasFront: `af-template-drift`). Belt is full-bleed; edge vignette should look similar at all desktop widths.

**Hero scene:** main + side-a/b always on desktop; **side-c/d** appear at **≥2400px**; cluster repositions at **≥1900px**; scene hidden **≤767px**. Port target: `BuilderHeroShowcaseSection` + `.af-hero-*` CSS.

**Carousel spacing rule:**

- Six unique cards per `.template-track-set`; **three** identical sets on `.template-track` for a continuous belt (`--template-belt-copies: 3`).
- Card spacing: **`--template-set-gap`** on `.template-track-set { gap }` plus matching **`padding-inline-end`** (replaces margin between sets).
- **Never** add `gap` on **`.template-track`**.
- Loop keyframe: `translateX(calc(-100% / var(--template-belt-copies)))` (AtlasFront: `af-template-drift` + `--af-template-belt-copies`).

**Desktop xl “teal guide”:** invisible layout offset only — header/hero content shifts **100px** from the left at ≥1280px. There is no visible teal line on the shipped page (that was an Open Design alignment aid).

**Responsive testing in Firefox:** `Ctrl+Shift+M` → set width to **768** (tablet), **1440** (laptop), **1920** (desktop), **2560** (ultrawide).

**Promotion:** active packet **`homepage-product-marketing-visual-system-2026-06-18`** — see `CURRENT-HOMEPAGE.md`.

**Nav mega-menu (v1, synced 2026-06-20):** localhost `/` and `/templates` are the accepted source of truth for this nav update. Native preview files have been aligned to Direction B / Warm tint: transparent header at rest, Warm tint on nav hover/open and scroll, detached content-sized Warm tint popovers, trigger-targeted pointer, underline + chevron active state, non-interactive blank header space, no clipping, and existing mobile hamburger accordion behavior.

**Auth/account visual system (shipped 2026-06-20, baseline tagged 2026-06-21):** repo + localhost are ahead of the older Open Design auth previews. Current source of truth is Daymark `0.13.1-alpha.0` (`daymark-v0.13.1-alpha.0` → `8f306cf`) with AtlasFront `0.11.1-alpha.0` (`atlasfront-v0.11.1-alpha.0` → `1192447`) for header/logo/nav baseline. Auth/account pages ship through AtlasFront auth visual primitives: separate `/sign-in` and `/create-account` entry points, email verification/password/profile flow, password reset, desktop full helper rail, and mobile compact helper summary. Do not treat `auth-account-visual-direction.html` or `auth-account-visual-direction-2.html` as current implementation; if they conflict with localhost, localhost wins. See also [`../../docs/solutions/marketing-header-nav-reference.md`](../../docs/solutions/marketing-header-nav-reference.md).

**Header/logo visual standard (locked 2026-06-20):** homepage brand treatment is the default for all Daymark pages unless explicitly overridden. Use the homepage 34px mark, green-to-blue gradient, 12px radius, 11px brand gap, foreground wordmark, and homepage container alignment. Current Daymark-specific target is an `80px` header band, top edge at `0`, vertically centered contents, `100px` desktop brand left, `24px` desktop right inset, and `16px` mobile side inset. Auth/account pages remain auth-only, but their logo treatment and brand positioning match the homepage. These values belong to the `daymarkProductMarketing` visual preset, not AtlasFront universal defaults. See `header-logo-visual-standard.md`.

**Surface port rules:** [`../../design-handoffs/open-design/SURFACE-PORT-RULES.md`](../../design-handoffs/open-design/SURFACE-PORT-RULES.md) — label sections **light / on-dark / special**; on-dark blocks (e.g. `#hosting-handoff` `.ownership`) must use scoped CSS and flat copy-column structure; do not assume a shared light-surface section head on localhost.

**Ownership handoff (`#hosting-handoff`):** **on-dark** surface. Headline `#ffffff` @ **70px fixed** / `--font-display` / **700**, two lines via `.ownership-title-line` spans (“Your website” / “files stay yours.”); copy `rgba(255,255,255,0.72)` @ 17px; file names via `<strong>` @ **700**. Port: `HostingHandoffSection` + `titleLines` + self-contained `.af-marketing-ownership-*` CSS — no shared kicker/section-head components.

Workflow docs: [`../../design-handoffs/open-design/README.md`](../../design-handoffs/open-design/README.md)
