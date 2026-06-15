# Design Handoffs (Open Design Intake)

This folder is the **design intake area** for Open Design output. It holds visual proposals, prototype handoffs, mockups, screenshots, decision records, and notes for planning / engineering review.

Full workflow: [`../docs/workflows/open-design-integration.md`](../docs/workflows/open-design-integration.md).

## What this folder is

- A staging area for **design intake** — visual direction, not production code.
- Inspected by engineering **before** any Open-Design-driven visual implementation.

## What this folder is NOT

- It is **not** the running app. Files here do not change Daymark runtime routes, components, save/publish/preview behavior, or AtlasFront.
- A "visual lock," prototype, or export-flow handoff here means **documented design direction**, not a shipped feature.

## Honesty rule

If `CHANGELOG.md` says a handoff (visual lock, export flow, etc.) exists, the corresponding files **must** exist in this folder. Do not record handoff content in the changelog that is not present on disk.

## Canonical write location

Open Design saves work here:

```text
design-handoffs/open-design/
  00-inbox/
  01-active-drafts/
  02-approved-for-technical-review/
  03-assets/
  04-decisions/
  05-archive/
  README.md
```

See [`open-design/README.md`](open-design/README.md) for folder rules and Daymark vs AtlasFront ownership.

## Topic handoffs (optional)

For a self-contained decision packet, you may also use a dated topic folder:

```text
design-handoffs/
  <topic>-<date>/        e.g. website-builder-visual-lock-2026-06-15/
    README.md            what was approved + Design Decision Handoff notes
    drafts/              mockups, prototype files (intake only)
    assets/              images, icons, exports
    notes/               critique, decisions, open questions
```

Prefer `open-design/` for day-to-day saves; use topic folders when a handoff is ready for planning/engineering as a single bundle.

## Status

`open-design/` structure initialized; awaiting first design drops. No prototype, visual lock, or export-flow handoff has been added yet.
