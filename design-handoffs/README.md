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

## Suggested layout

```text
design-handoffs/
  <topic>-<date>/        e.g. website-builder-visual-lock-2026-06-15/
    README.md            what was approved + Design Decision Handoff notes
    drafts/              mockups, prototype files (intake only)
    assets/              images, icons, exports
    notes/               critique, decisions, open questions
```

## Status

Empty of topic handoffs at creation time — awaiting the first Open Design decision packet. No prototype, visual lock, or export-flow handoff has been added yet.
