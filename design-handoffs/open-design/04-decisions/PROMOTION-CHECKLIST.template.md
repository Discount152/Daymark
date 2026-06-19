# Promotion Checklist (template)

Copy this file when moving approved visual work from **Open Design active workspace** → **staged intake** for engineering implementation.

**Rename on copy:** `{design-area-slug}-{YYYY-MM-DD}-promotion.md`  
**Example:** `homepage-product-marketing-visual-system-2026-06-20-promotion.md`

Promotion stages design for Git and implementation. It does **not** update localhost by itself.

---

## 1. Promotion metadata


| Field                    | Value                                                                                                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| **Design area**          | *(e.g. Homepage product-marketing visual system)*                                                                       |
| **Promoted on**          | *YYYY-MM-DD*                                                                                                            |
| **Approved by**          | *(product owner)*                                                                                                       |
| **Open Design project**  | Daymark visual design                                                                                                   |
| **Source artifact**      | `Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-visual-design.html`                                           |
| **Target packet**        | `02-approved-for-technical-review/{folder-name}/`                                                                       |
| **Supersedes**           | *(path to previous approved packet, or “none”)*                                                                         |
| **Design version**       | *Homepage in progress* / *Homepage design v1* / *Templates design v1* — bump only when the **whole page** is signed off |
| **Implementation scope** | *(e.g. homepage header + hero only; full homepage; templates page)*                                                     |


---

## 2. Milestones (section sign-offs)

**You record milestones** — Open Design does not track them automatically. Add a line here on each promotion when a section is approved but the **page is not finished yet**.

A milestone is **not** a design version bump. Example: nav approved on desktop, tablet, and mobile while the rest of the homepage is still in progress.


| Milestone                | Viewports / notes             | Date         |
| ------------------------ | ----------------------------- | ------------ |
| *(e.g. Nav approved)*    | *(desktop / tablet / mobile)* | *YYYY-MM-DD* |
| template card formatting | all good                      | 2026-06-17   |
|                          |                               |              |


- [ ] **Milestone reached this promotion:** *(describe, or “none — full-page promotion”)*
- [ ] If a milestone was reached, the same line is copied into the packet’s `**SYNC-NOTES.md`** under `## Milestones` (optional but helps engineering)

When the **whole page** is signed off, set **Design version** in section 1 (e.g. `Homepage design v1`) and update the decision record in section 6 — not on every section milestone.

---

## 3. Source verification

- [ ] Edits were made in `**daymark-visual-design.html`** (primary artifact), not `_stale-index-do-not-use.html` or any workspace `index.html` (removed — do not recreate)
- [ ] Open Design preview matches the intended approved state at desktop **1440px** (and tablet/mobile if in scope)
- [ ] No reliance on `%APPDATA%\Open Design\...` — that copy is obsolete
- [ ] `daymark-site-element-map.html` was reference-only and not treated as the shippable homepage

---

## 4. Target packet setup

Create or update the folder under `02-approved-for-technical-review/`:

```text
design-handoffs/open-design/02-approved-for-technical-review/{folder-name}/
```

- [ ] **Folder name** is dated and descriptive (kebab-case)
- [ ] **Files reconciled** from source into the packet:
  - [ ] `index.html`
  - [ ] `styles.css` (extracted from monolithic source if needed)
  - [ ] `script.js` (if interactive behavior is in scope)
  - [ ] `assets/geist-latin.woff2` (when typography uses embedded Geist — copy from living `Open_Design/.../assets/`)
  - [ ] `README.md` (packet summary)
  - [ ] `SYNC-NOTES.md` (what was synced, known deltas, verification notes)
  - [ ] `critique.json` (if Open Design generated one)
  - [ ] Sub-routes in scope (`templates/`, `app/sites/new/`, etc.)
- [ ] Cache-bust query on stylesheet link updated if styles changed (e.g. `styles.css?v=YYYY-MM-DD-topic`)

---

## 5. Supersede previous approval (if applicable)

When replacing an older approved packet for the same design area:

- [ ] Move superseded folder to `05-archive/{folder-name}/` with a short note in `05-archive/README.md` (create if missing)
- [ ] Update this checklist **Supersedes** field with the archived path
- [ ] Update `[CURRENT-HOMEPAGE.md](../CURRENT-HOMEPAGE.md)` (or area-specific `CURRENT-*.md`) with the new packet folder name
- [ ] Confirm engineering and docs will port from the **new** packet only

**Do not hardcode dated folder names in Open Design prompts.** Read the active packet from `[CURRENT-HOMEPAGE.md](../CURRENT-HOMEPAGE.md)`.

---

## 6. Decision record

- [ ] Design Decision Handoff exists or updated in `04-decisions/{design-area-slug}-{YYYY-MM-DD}.md`
- [ ] Decision record lists the new approved packet path under **Assets Created**
- [ ] **Do Not Implement Yet** section updated if runtime work is now explicitly requested

---

## 7. Repo honesty

- [ ] `Daymark/CHANGELOG.md` — `[Unreleased]` entry notes the promoted handoff (design-only; not a runtime claim unless implemented)
- [ ] No runtime claims in changelog unless engineering has already ported and verified
- [ ] Two-repo scan recorded:
  - **Daymark:** *(handoff-only / app changes pending)*
  - **AtlasFront:** *(clean / port pending / changes present)*

---

## 8. Known constraints (carry forward unless explicitly changed)

- [ ] **Surface types** recorded per [`../SURFACE-PORT-RULES.md`](../SURFACE-PORT-RULES.md) in packet `SYNC-NOTES.md` (light / on-dark / special); on-dark blocks must not assume shared light-surface React section heads on port
- [ ] Teal **100px left guide** applies to **header + hero only** at desktop xl — not all marketing sections
- [ ] Template belt vignette stays **3% / 97%**, full viewport width, outside marketing container
- [ ] Daymark does **not** host final customer websites — hosting-handoff language preserved
- [ ] `SiteFooter` on marketing pages remains intentional
- [ ] Signed-in header state remains TBD unless this promotion includes it

---

## 9. Implementation trigger (separate step)

Promotion is complete when sections 1–8 are checked. **localhost does not update until this step.**

- [ ] Product owner explicitly requests: **“Port approved handoff to AtlasFront + Daymark”**
- [ ] engineering confirms source path: `02-approved-for-technical-review/{folder-name}/`
- [ ] Port targets:
  - **AtlasFront:** `product-marketing-visual-system.css`, shared marketing components — follow [`../SURFACE-PORT-RULES.md`](../SURFACE-PORT-RULES.md) for on-dark / special sections
  - **Daymark:** copy, routes, content config only unless scoped otherwise
- [ ] Validation after port: `pnpm lint`, `pnpm typecheck`, `pnpm build` in affected repos
- [ ] Visual check: localhost vs Open Design preview at agreed viewport(s)

**Implementation requested on:** *YYYY-MM-DD or “not yet”*  
**Implementation completed on:** *YYYY-MM-DD or “pending”*

---

## 10. Sign-off


| Role                          | Name | Date | Notes |
| ----------------------------- | ---- | ---- | ----- |
| Visual approval               |      |      |       |
| Promotion staged              |      |      |       |
| Implementation (if requested) |      |      |       |


