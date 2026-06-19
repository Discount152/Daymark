# Versioning for Humans

Plain-language guide to how Daymark and AtlasFront versions work — and what **does not** get a version number.

Full rules: [`versioning-policy.md`](versioning-policy.md) · Release process: [`workflows/release-cut-checklist.md`](workflows/release-cut-checklist.md)

---

## The one-minute version

| Layer | What gets “versioned” | When it changes |
| ----- | --------------------- | --------------- |
| **Daymark app** | `package.json` → e.g. `0.10.0-alpha.0` | When you **cut a release** after shipping capability |
| **AtlasFront framework** | Its own `package.json` | Same — cut when framework exports/CSS change |
| **While building** | `CHANGELOG.md` → `[Unreleased]` | Every meaningful commit or handoff — **no** `package.json` bump yet |
| **Open Design handoffs** | Dated folder + `CURRENT-HOMEPAGE.md` + `?v=` on CSS/JS | When you **promote** approved design — **not** npm semver |

**Rule of thumb:** If a user couldn’t do something new in the running app, it probably stays under `[Unreleased]` until the next release cut. Design files in `design-handoffs/` never bump npm versions by themselves.

---

## Two repos, two numbers

- **Daymark** = the product (wizard, editor, homepage, routes).
- **AtlasFront** = shared UI/components Daymark imports.

Each repo has its own version and git tags (`daymark-v…`, `atlasfront-v…`). Daymark’s changelog records which AtlasFront tag it needs.

If a feature needs new AtlasFront components, **cut AtlasFront first**, then Daymark.

---

## What the numbers mean

Example: **`0.10.0-alpha.0`**

- **`0`** — still pre-1.0 (alpha product).
- **`10` (minor)** — a **capability milestone** (e.g. product-marketing homepage + `/templates`).
- **`0` (patch)** — fixes/polish on top of that milestone.
- **`alpha.0`** — pre-release label.

**Minor** = new thing users can do. **Patch** = fix or polish on existing capability.

---

## Day-to-day (no bump)

1. Do the work (code, design handoff, port from handoff).
2. Add a line under **`[Unreleased]`** in `CHANGELOG.md` if it’s worth recording.
3. Leave **`package.json` unchanged**.

Open Design promotion, localhost port, and workflow docs follow this pattern unless they ship as part of a **capability PR** you’re releasing.

---

## Release cut (the bump)

When a **capability PR merges** (new or materially extended user-facing behavior):

1. Run [`workflows/release-cut-checklist.md`](workflows/release-cut-checklist.md).
2. Move `[Unreleased]` entries into a dated version section in `CHANGELOG.md`.
3. Bump **`package.json`**.
4. Update release ledger + dependency compatibility.
5. Tag (`daymark-v…` / `atlasfront-v…`) and push.

You **don’t** bump on every commit, every design tweak, or every handoff promotion.

---

## Open Design is different

Visual design uses **four labels** — only the last one is npm semver.

| Label | One sentence | Example |
| ----- | ------------ | ------- |
| **Milestone** | “This section looks good.” | Nav approved — desktop, tablet, mobile |
| **Snapshot** | “Save this design to a folder for Git / porting.” | `homepage-…-2026-06-20` + `?v=2026-06-20-nav` |
| **Design version** | “This whole page is done.” | Homepage design v1 |
| **Product release** | “Shipped code — bump npm.” | `0.10.0-alpha.0` → `0.11.0-alpha.0` |

Handoff snapshots use **dates and pointer files**, not npm:

- Folder: `homepage-product-marketing-visual-system-YYYY-MM-DD/`
- Pointer: [`design-handoffs/open-design/02-approved-for-technical-review/CURRENT-HOMEPAGE.md`](../design-handoffs/open-design/02-approved-for-technical-review/CURRENT-HOMEPAGE.md)
- Cache-bust: `styles.css?v=YYYY-MM-DD-topic` (same-day promotions use a topic suffix, e.g. `-nav`, `-hero`)

Full rules: [`workflows/open-design-versioning.md`](workflows/open-design-versioning.md)

---

## Snapshot vs product release

These are the two that get mixed up most often.

### Snapshot (design filing)

A **snapshot** is a frozen copy of approved design files in `design-handoffs/open-design/02-approved-for-technical-review/`.

- Happens when you **promote** (new folder, archive old, update `CURRENT-HOMEPAGE.md`).
- Can happen **many times** while you are still designing the same page (including same-day promotions).
- Does **not** change localhost until you ask engineering to **port**.
- Does **not** bump `package.json`.

Think: *“File this design so Git and engineering can read it.”*

### Product release (shipped code)

A **product release** is a new **Daymark or AtlasFront npm version** after a **capability PR merges** and you run the release-cut checklist.

- Happens when **code ships** — not when design is approved or promoted.
- Changes what “the app version” means in `package.json`, tags, and release notes.
- May include work that started as one or more design snapshots and was ported earlier.

Think: *“The running app officially includes this capability.”*

### How they connect (typical path)

```text
Draft in Open Design
  → Milestone noted (e.g. nav approved) — you write this; not automatic
  → Snapshot (promote to dated handoff folder) — no npm bump
  → Port (engineering → AtlasFront + Daymark src/) — localhost updates; still no npm bump
  → Design version (whole page signed off, e.g. Homepage v1) — your sign-off, not npm
  → Product release (merge + release cut) — npm bump + tag
```

You can promote and port several snapshots before the next product release. That is normal during alpha.

---

## Cheat sheet

```text
Editing code or design
  → CHANGELOG [Unreleased] (optional but honest)
  → no package.json change

Section approved (milestone)
  → note in promotion checklist (+ optional SYNC-NOTES)
  → not a design version bump

Promoting Open Design handoff (snapshot)
  → new dated folder under 02-approved-for-technical-review/
  → update CURRENT-HOMEPAGE.md
  → ?v= on styles.css / script.js (use -topic suffix same day)
  → archive superseded packet to 05-archive/
  → CHANGELOG [Unreleased] note
  → still no package.json change

Whole page signed off (design version)
  → e.g. Homepage design v1 in checklist + decision doc
  → still no package.json change until release cut

Merging capability PR
  → release-cut checklist
  → package.json bump + tag
```

---

## Where to look

| Question | Document |
| -------- | -------- |
| Full policy | [`versioning-policy.md`](versioning-policy.md) |
| How to cut a release | [`workflows/release-cut-checklist.md`](workflows/release-cut-checklist.md) |
| What shipped when | [`CHANGELOG.md`](../CHANGELOG.md), [`releases/daymark-release-ledger.md`](releases/daymark-release-ledger.md) |
| Daymark ↔ AtlasFront pairs | [`dependency-compatibility.md`](dependency-compatibility.md) |
| Open Design handoff versioning | [`workflows/open-design-versioning.md`](workflows/open-design-versioning.md) |
