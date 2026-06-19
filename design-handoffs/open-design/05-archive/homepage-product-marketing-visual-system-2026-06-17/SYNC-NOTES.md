# Sync Notes — June 17, 2026

Scope: Template showcase belt section promotion + full homepage packet refresh.

## Supersedes

`homepage-product-marketing-visual-system-2026-06-16` → archived to `05-archive/`.

## Synced (template belt / `#template-showcase`)

- Card bodies: title, description, starts label, ghost **Use template**, **Preview / Selected** status.
- Endless carousel: two `.template-track-set` groups (5 cards each), `template-drift` 48s linear infinite (64s at ≤640px).
- Loop fix: no flex `gap` on `.template-track` (gap only inside each set); belt `padding-left: 16px`.
- Card selection JS: click card (skip link clicks); duplicates `aria-hidden` with `tabindex="-1"` on links.
- Mobile: `.template-track-set { gap: 14px }` at ≤640px.

## Ported to localhost (2026-06-17)

| Layer | Location |
| ----- | -------- |
| Component | `AtlasFront` → `TemplateShowcaseSection` (client, track sets, card bodies, selection) |
| CSS | `AtlasFront` → `product-marketing-visual-system.css` |
| Content | `Daymark` → `product-home.content.ts` (`startsLabel`, `useTemplate`) |
| Wiring | `Daymark` → `page.tsx` (unchanged props shape) |

## Milestones

| Milestone | Viewports / notes | Date |
| --------- | ----------------- | ---- |
| Template showcase belt (full section) | Card bodies + endless carousel; desktop/tablet/mobile | 2026-06-17 |

## Verification

- [ ] `file://` open `Open_Design/.../daymark-visual-design.html` — belt loops without half-card stall
- [ ] `file://` open packet `index.html` — same belt behavior
- [ ] `http://localhost:3001` — `#template-showcase` matches HTML mirror at 375, 768, 1440, 1920

## Open / Intentional

- Homepage design version remains **in progress** (nav, hero, guided flow, etc. signed off separately).
- Signed-in marketing-header state still TBD.
