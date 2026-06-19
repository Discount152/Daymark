# Promotion Checklist — Marketing nav mega-menu v1

## 1. Promotion metadata

| Field | Value |
| ----- | ----- |
| **Design area** | Product-marketing header — desktop mega-menu + mobile grouped nav |
| **Promoted on** | 2026-06-20 |
| **Approved by** | Product owner |
| **Open Design project** | Daymark visual design |
| **Source artifact** | `Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-visual-design.html` |
| **Target packet** | `02-approved-for-technical-review/homepage-product-marketing-visual-system-2026-06-18/` |
| **Supersedes** | Same packet — nav milestone only (not a new folder) |
| **Design version** | Homepage in progress |
| **Implementation scope** | Header nav only (mega-menu v1); homepage sections below header unchanged |

---

## 2. Milestones

| Milestone | Viewports / notes | Date |
| --------- | ----------------- | ---- |
| Marketing nav mega-menu v1 approved | Desktop 1440; mobile accordion ≤980px | 2026-06-20 |

- [x] **Milestone reached this promotion:** Nav IA locked — Products / Solutions / Resources; flat Templates / How it works / Handoff removed from center nav.
- [x] Milestone copied to packet `SYNC-NOTES.md` under `## Milestones`

---

## 3. Source verification

- [x] Edits in `daymark-visual-design.html` (not stale index)
- [x] O.D. preview matches approved state at 1440 / 768 / 390 (product owner sign-off)
- [x] No reliance on `%APPDATA%\Open Design\...`
- [x] `daymark-site-element-map.html` reference-only; header diagram updated

---

## 4. Target packet setup

- [x] Folder: `homepage-product-marketing-visual-system-2026-06-18/`
- [x] `index.html`, `styles.css`, `script.js`, `assets/geist-latin.woff2` reconciled via `split-open-design-handoff.mjs`
- [x] `README.md`, `SYNC-NOTES.md` updated
- [x] Cache-bust: `styles.css?v=2026-06-20-nav`

---

## 5. Supersede previous approval

- [x] No folder move — incremental milestone on existing packet
- [x] `CURRENT-HOMEPAGE.md` updated with latest milestone date

---

## 6. Decision record

- [x] `04-decisions/marketing-nav-mega-menu-2026-06-20.md` exists with full link map
- [x] Living HTML implements decision record IA

---

## 7. Repo honesty

- [x] Open Design `CHANGELOG.md` — nav milestone noted
- [x] Runtime port completed same session (AtlasFront header + Daymark config)
- [x] Two-repo scan:
  - **Daymark:** `productMarketingNavGroups`, shell wired
  - **AtlasFront:** `ProductMarketingHeader`, `product-marketing-nav-mega-menu.tsx`, CSS

---

## 8. Known constraints

- [x] Light-surface mega panels; on-dark rules unchanged
- [x] Teal 100px guide — header + hero only
- [x] Footer Templates link unchanged
- [x] `id="preview-note"` preserved
- [x] Coming soon rows non-navigable (Editor, Help center, Blog)
- [x] Pricing deferred

---

## 9. Implementation trigger

- [x] Port requested and completed 2026-06-20
- [x] Source: same packet folder
- [x] `pnpm exec tsc --noEmit` in Daymark — pass

**Implementation requested on:** 2026-06-20  
**Implementation completed on:** 2026-06-20

---

## 10. Sign-off

| Role | Name | Date | Notes |
| ---- | ---- | ---- | ----- |
| Visual approval | Product owner | 2026-06-20 | O.D. implementation confirmed |
| Promotion staged | engineering | 2026-06-20 | Packet `?v=2026-06-20-nav` |
| Implementation | engineering | 2026-06-20 | localhost port |
