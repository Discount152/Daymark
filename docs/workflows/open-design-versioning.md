# Open Design Versioning

How “versions” work for **design handoffs** — separate from Daymark/AtlasFront **npm semver**.

Plain-language overview: [`../versioning-for-humans.md`](../versioning-for-humans.md)

---

## What this is not

Open Design handoff versioning does **not**:

- bump `package.json` in Daymark or AtlasFront,
- replace git tags or release cuts,
- mean the runtime app changed (until engineering ports and you optionally cut a release).

---

## Three identifiers (use all on promotion)

| Identifier | Example | Purpose |
| ---------- | ------- | ------- |
| **Packet folder name** | `homepage-product-marketing-visual-system-2026-06-20` | Immutable snapshot on disk; archive old folders instead of overwriting |
| **Current pointer** | [`CURRENT-HOMEPAGE.md`](../design-handoffs/open-design/02-approved-for-technical-review/CURRENT-HOMEPAGE.md) | Single place prompts and engineering read for “which packet is active” — update on every superseding promotion |
| **Cache-bust query** | `styles.css?v=2026-06-20` | Forces Open Design preview to reload CSS/JS after promotion |

Use the **same `YYYY-MM-DD`** for the new folder name and the `?v=` parameter unless you document otherwise in `SYNC-NOTES.md`.

Optional suffix for a second promotion same day: `?v=2026-06-20-section-center` — rare; prefer a new date when possible.

---

## When to create a new handoff “version”

Create a **new dated folder** when:

- You approve visual direction for technical review / implementation.
- The change supersedes the current approved homepage packet (even small layout fixes — promote fresh, archive old).

Do **not** overwrite the active packet in place. That breaks Open Design projects opened **From folder** on the old path (see “working folder no longer exists”).

---

## Promotion workflow (version bump)

1. Edit **`daymark-visual-design.html`** in `Open_Design/131b079b-…/` (active workspace).
2. Approve → run promotion (Open Design or manual) using [`PROMOTION-CHECKLIST.template.md`](../design-handoffs/open-design/04-decisions/PROMOTION-CHECKLIST.template.md).
3. **New folder:** `02-approved-for-technical-review/homepage-product-marketing-visual-system-{YYYY-MM-DD}/`
4. Split files: `index.html`, `styles.css`, `script.js`, `README.md`, `SYNC-NOTES.md`.
5. Set `?v={YYYY-MM-DD}` on stylesheet/script links in `index.html`.
6. **Archive** previous packet → `05-archive/{old-folder-name}/`
7. **Update** `CURRENT-HOMEPAGE.md` to the new folder name.
8. Note in `CHANGELOG.md` under `[Unreleased]` (design intake — not a runtime release claim until ported).
9. **Repoint** Open Design if it was opened on the archived folder (**Choose folder…**).

---

## Active workspace vs approved packet

| Location | Versioning | Role |
| -------- | ---------- | ---- |
| `Open_Design/{project-id}/daymark-visual-design.html` | No dated folder — living draft | Where you design |
| `02-approved-for-technical-review/…-{date}/` | Dated packet + `?v=` | What engineering ports from |
| `05-archive/…` | Frozen history | Do not port from unless researching |

The Open Design **project UUID folder** does not need a date in its path — only **approved packets** are dated.

---

## Relationship to npm releases

| Event | Handoff version | npm version |
| ----- | --------------- | ----------- |
| Promote handoff | New dated folder + `CURRENT-HOMEPAGE.md` | No change |
| Port to AtlasFront + Daymark | Same packet (already dated) | Still no change |
| Merge capability PR that includes ported work | — | Release cut per [`release-cut-checklist.md`](release-cut-checklist.md) |

You may promote and port **multiple** handoff dates before the next npm minor/patch — all can accumulate under `[Unreleased]` until a release cut.

---

## Prompts (no hardcoded dates)

**Approval / promotion (Open Design):**

```text
Read CURRENT-HOMEPAGE.md for the active packet. Promote daymark-visual-design.html to a NEW folder homepage-product-marketing-visual-system-{today YYYY-MM-DD}. Archive the superseded packet, update CURRENT-HOMEPAGE.md and ?v= to the same date. Design intake only — no src/ changes.
```

**Port (engineering):**

```text
Read CURRENT-HOMEPAGE.md and port that packet to AtlasFront + Daymark.
```

---

## Open questions (product owner)

Decide explicitly and record in `SYNC-NOTES.md` if you diverge:

- **Same-day iterations:** new folder with `-b` suffix vs wait until next calendar day?
- **In-place packet edits:** discouraged — always prefer promote + archive for audit trail.
- **Templates / other pages:** add `CURRENT-TEMPLATES.md` (or similar) when those get their own approved packets.
