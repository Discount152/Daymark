# Daymark visual design — Open Design workspace

**Edit and preview:** `daymark-visual-design.html` only (primary artifact).

Do **not** add or restore `index.html` in this folder. Open Design previously inferred a stale `index.html` and native preview showed outdated nav/layout. That file was renamed to `_stale-index-do-not-use.html` for history only.

| File | Role |
| ---- | ---- |
| `daymark-visual-design.html` | Living homepage design — source of truth |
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

**Nav mega-menu (v1, in design):** IA locked in [`../../design-handoffs/open-design/04-decisions/marketing-nav-mega-menu-2026-06-20.md`](../../design-handoffs/open-design/04-decisions/marketing-nav-mega-menu-2026-06-20.md) — implement Products · Solutions · Resources in `daymark-visual-design.html` when ready.

**Surface port rules:** [`../../design-handoffs/open-design/SURFACE-PORT-RULES.md`](../../design-handoffs/open-design/SURFACE-PORT-RULES.md) — label sections **light / on-dark / special**; on-dark blocks (e.g. `#hosting-handoff` `.ownership`) must use scoped CSS and flat copy-column structure; do not assume a shared light-surface section head on localhost.

**Ownership handoff (`#hosting-handoff`):** **on-dark** surface. Headline `#ffffff` @ **70px fixed** / `--font-display` / **700**, two lines via `.ownership-title-line` spans (“Your website” / “files stay yours.”); copy `rgba(255,255,255,0.72)` @ 17px; file names via `<strong>` @ **700**. Port: `HostingHandoffSection` + `titleLines` + self-contained `.af-marketing-ownership-*` CSS — no shared kicker/section-head components.

Workflow docs: [`../../design-handoffs/open-design/README.md`](../../design-handoffs/open-design/README.md)
