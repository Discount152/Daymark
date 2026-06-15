# Open Design — Save Location

**Default write root for Open Design visual work in this project.**

```text
F:\Frameworks\Daymark\design-handoffs\open-design\
```

Open Design may save drafts, assets, mockups, and decision notes here. This folder is **design intake only** — not the running app.

Full workflow: [`../../docs/workflows/open-design-integration.md`](../../docs/workflows/open-design-integration.md).

---

## Folder guide

| Folder | Purpose |
| ------ | ------- |
| `00-inbox/` | New drops from Open Design — unreviewed, not yet sorted |
| `01-active-drafts/` | Work in progress with the product owner (revisions, alternatives) |
| `02-approved-for-technical-review/` | Product-owner-approved direction ready for planning / engineering feasibility review |
| `03-assets/` | Shared images, icons, exports, reference files used across drafts |
| `04-decisions/` | Design Decision Handoff records (approved direction, screens, add/remove/change) |
| `05-archive/` | Superseded or rejected drafts kept for history |

Move work forward through the numbered stages as decisions are made. Nothing in this tree changes Daymark or AtlasFront runtime code by itself.

---

## Rules

**Open Design may:**
- save drafts, mockups, screenshots, prototype files, and decision notes under this tree
- read AtlasFront for framework context (components, tokens, recipes)

**Open Design must not:**
- directly modify Daymark production app code (`src/`, routes, editor, API)
- directly modify AtlasFront production code
- scatter design files across `src/` or other production folders

**engineering:**
- inspects this tree before implementing any Open-Design-driven visual work
- promotes **approved** designs into Daymark (default) or AtlasFront (only when reuse is clear) after technical review
- keeps prototype handoffs distinct from runtime features in reports and commits

**Repo ownership:**
- **Daymark** = default visual handoff target and customer-facing product UI
- **AtlasFront** = reusable framework-level design support **only when needed** — do not write into AtlasFront from Open Design yet; if a design raises a reusable framework question, create a separate AtlasFront handoff deliberately in a follow-up

---

## Two-repo scan

Before a visual handoff moves to technical review, scan both repos:

```text
F:\Frameworks\Daymark
F:\Frameworks\AtlasFront
```

Record the result in simple language:

- what changed in Daymark
- whether AtlasFront is clean or has changes
- whether the work is still design-only or touches real app code
- whether the next review is Daymark-only, AtlasFront-only, or needs both

Do not treat AtlasFront changes as part of a Daymark visual handoff unless the product owner has approved reusable framework work.

---

## Honesty rule

Content here is **documented design direction**, not a shipped feature. If `CHANGELOG.md` or other docs claim a handoff exists, the corresponding files must exist under this tree (or be moved to `05-archive/` with a note).

---

## Status

Structure initialized. Active drafts, approved review packets, and decision notes may now live in the stage folders above.
