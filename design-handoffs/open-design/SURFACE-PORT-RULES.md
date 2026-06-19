# Surface port rules — Open Design ↔ localhost

**Give this file to Open Design** when starting or revising homepage (or any product-marketing) sections. It prevents ports that look correct in the HTML mirror but break on localhost because shared React components assume a light background.

---

## The rule (one sentence)

**Every section has a surface type. On-dark and special-surface blocks must stay self-contained in HTML/CSS and must never be ported through light-surface shared components.**

---

## Surface types

| Type | Description | HTML examples | Port rule |
| ---- | ----------- | ------------- | --------- |
| **Light** | Default page background; dark text on light | Most section heads, template cards, audience grid, preview note band | May use shared section components (`ProductMarketingSectionHead`, etc.) |
| **On-dark** | Dark fill; light text on dark | `#hosting-handoff` `.ownership` block | **Dedicated markup + scoped CSS only** — no shared light-surface section head |
| **Special** | Tinted band, inverted chip, hero scene overlay | Hero export chip, preview-note tint, flow preview panel | Scoped CSS + section-specific component; do not reuse light typography utilities |

When in doubt, treat the block as **on-dark** or **special** and keep it self-contained.

---

## Open Design — what to do in the HTML mirror

1. **Scope styles to the section**, not global light-surface tokens alone.
   - Good: `.ownership h2 { color: white; }`, `.ownership .section-copy { color: rgba(255,255,255,0.72); }`
   - Risky: relying only on global `h2` / `.section-copy` without a section wrapper override on a dark card.

2. **Keep structure flat** inside on-dark blocks — match what localhost should render:
   ```html
   <div class="ownership">
     <div>  <!-- copy column -->
       <p class="section-kicker">…</p>
       <h2>…</h2>
       <p class="section-copy">…</p>
     </div>
     <div class="code-pack">…</div>
   </div>
   ```
   Avoid extra wrapper divs that only exist for spacing utilities unless they are reflected in CSS.

3. **Label the surface in SYNC-NOTES** when promoting (one line per section):
   - `hosting-handoff` → **on-dark**
   - `preview-note` → **special** (tinted band, not dark card)
   - `template-showcase` → **light**

4. **Call out text colors and typography explicitly** in the element map or promotion notes when text is not default `--fg` / `--muted`:
   - Ownership headline: `#ffffff`, `--font-display`, **70px fixed**, weight **700**, two lines via `.ownership-title-line` block spans (“Your website” / “files stay yours.”; `titleLines` on localhost)
   - Ownership body copy: `rgba(255,255,255,0.72)` @ `17px`, `--font-body`, weight **400**
   - File row labels (`strong`): weight **700** (HTML `<strong>` default — not 650)
   - File row hints (`span`): `13px`, `rgba(255,255,255,0.62)`

5. **Do not assume** that “same kicker / h2 / section-copy class names” mean localhost can reuse one shared React section head — on-dark blocks need their own component or variant.

---

## engineering — what to do when porting

1. **Read surface type** from this file, packet `SYNC-NOTES.md`, or the HTML (dark `background` on the block wrapper).

2. **Never route on-dark blocks through** `ProductMarketingSectionHead` (or any component that applies `text-foreground`, `text-muted-foreground`, `text-base`, `lg:text-lg`, `font-semibold`, `space-y-*` for light sections).

3. **Port structure + scoped CSS together:**
   - Match HTML DOM shape (copy column + file pack, flat kicker → h2 → p).
   - Mirror pixel/CSS values from `daymark-visual-design.html` / packet `styles.css` under section-specific classes (e.g. `.af-marketing-ownership-*`).

4. **Verify computed styles** on localhost against the HTML mirror — at minimum:
   - headline `color`, **`font-family`**, **`font-weight`**
   - body copy `color`, `font-size`, `line-height`
   - card `border-radius`, padding, grid breakpoints

5. **Set explicit typography on on-dark blocks.** Tailwind preflight resets `h1`–`h6` to `font-weight: inherit` (body = 400). The HTML mirror does not — display `h2` elements render at browser bold (~700) with `--font-display`. Ports must set `font-family` and `font-weight` in scoped CSS; never rely on bare heading tags.

6. **If a shared primitive is reused** (e.g. `ProductMarketingKicker`), add a **section-scoped override class** that sets on-dark colors and wins over default kicker accent color.

---

## Reference: ownership handoff failure (2026-06-19)

| Element | Open Design / HTML | Broken localhost (before fix) |
| ------- | ------------------ | ------------------------------ |
| Headline | `#ffffff`, `--font-display`, **700** (browser bold in HTML) | `font-weight: 400` from Tailwind preflight inherit |
| Description | `rgba(255,255,255,0.72)` @ 17px | `text-muted-foreground` @ 18px |
| Spacing | 12px under h2 | Extra `space-y-4` gap |
| Mobile ≤980px | Both columns centered | Copy column only |

**Fix:** `HostingHandoffSection` with ownership-native markup + explicit `--font-display` / `font-weight` on scoped classes. See [`../../docs/solutions/ownership-preview-note-port.md`](../../docs/solutions/ownership-preview-note-port.md).

---

## Promotion checklist hook

When promoting, add to packet `SYNC-NOTES.md`:

```markdown
## Surface types (this promotion)

| Section | Surface | Port note |
| ------- | ------- | --------- |
| #hosting-handoff | on-dark | Dedicated component — no ProductMarketingSectionHead |
| #preview-note | special | `<aside>` + band CSS only |
| … | light | Shared section head OK |
```

---

## Quick copy for Open Design prompts

```text
Follow design-handoffs/open-design/SURFACE-PORT-RULES.md:
- Mark each section light / on-dark / special.
- On-dark blocks (e.g. #hosting-handoff .ownership): scoped CSS for all text colors; flat kicker → h2 → copy structure; do not design assuming a shared light-surface React section head.
- When promoting, list surface types in SYNC-NOTES.
```
