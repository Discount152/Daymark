# Daymark Sprint Report Template

Fill **after each Daymark sprint** so the next sprint (human, planning, or engineering) can continue without guessing.

Related: [`start-here.md`](start-here.md), [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md).

**Template only** — filled reports use `docs/sprint-<NNN>-<kebab-slug>-report.md` (3-digit Daymark sprint number).

---

## Boundaries

| vs | Rule |
| -- | ---- |
| **Planning doc** | `docs/<topic>-planning.md` = durable decisions; report = evidence the sprint ran |
| **Legacy platform reports** | Sprint 110–190 reports in `docs/` = AtlasFront platform-era background — not Daymark sprint numbers |
| **Client fork template** | [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) is for client forks only |
| **`contributor-handoff.md`** | Do not recreate — use sprint reports + [`start-here.md`](start-here.md) |

---

## Report header (all sprints)

Every filled report starts with:

```markdown
# Daymark Sprint <NNN> Report — <Title>

**Track:** <A | B | A+B | Review>
**Type:** <planning | scaffold | implementation | review | docs-only>
**Repo:** `F:\Frameworks\Daymark`
**GitHub:** `https://github.com/Discount152/Daymark`

**Legacy mapping (optional):** <e.g. concept from pivot draft — not a Daymark number>
```

Use **exact section numbers and titles** from the format below for the sprint **type**. Do not add extra top-level sections (e.g. no §14) unless a future sprint prompt explicitly extends the format. Fold strategy notes into **Recommended Next Sprint** or the type-specific body sections.

For empty sections, write: `None.`

**Verdict** (end of §2 Summary): `Healthy Enough To Build On` | `Needs Follow-up` | `Blocked`

---

## Format A — Planning sprint (docs-only)

Use when **Type** is `planning` and no `src/` implementation is in scope (e.g. Daymark Sprint 2).

| § | Section title | Contents |
| - | ------------- | -------- |
| 1 | **Preflight** | Starting commit, branch, clean tree, remotes, AtlasFront inspected HEAD, docs read, baseline gates |
| 2 | **Summary Of Planning** | Bullets + verdict; state docs-only if no source changes |
| 3 | **Repo Boundary Confirmation** | Daymark vs AtlasFront, co-location, numbering, contributor-handoff |
| 4 | **Docs Created** | Table or `None.` |
| 5 | **Docs Updated** | Table or `None.` |
| 6 | **Product Surface Plan** | Track A outcomes; `None.` if N/A |
| 7 | **Public Route Strategy Alignment** | Track B outcomes; `None.` if N/A |
| 8 | **Real vs Placeholder Matrix** | Table or pointer to planning doc |
| 9 | **Sprint N / Sprint N+1 Recommendation** | Next two sprints, track labels, rationale |
| 10 | **Guardrail Confirmation** | Checklist (no forbidden scope) |
| 11 | **Verification Results** | Gates + `git diff` scope checks |
| 12 | **Commit** | Standard commit table (below) |
| 13 | **Recommended Next Sprint** | Single primary next sprint + track/type/repo |

Rename §9 title to match sprint scope when needed (e.g. **Sprint 3 / Sprint 4 Recommendation**).

---

## Format B — Implementation sprint (code + docs)

Use when **Type** is `scaffold`, `implementation`, or `review` with product/code changes (e.g. Daymark Sprint 3+).

| § | Section title | Contents |
| - | ------------- | -------- |
| 1 | **Preflight** | Same as Format A |
| 2 | **Summary Of Implementation** | Bullets + verdict; for review-only sprints use **Summary Of Review** only if sprint prompt says so |
| 3 | **Repo Boundary Confirmation** | Same as Format A + sprint-specific forbidden paths |
| 4 | **Source Files Created** | Table or `None.` |
| 5 | **Source Files Updated** | Table or `None.` |
| 6 | **Docs Created** | Table or `None.` |
| 7 | **Docs Updated** | Table or `None.` |
| 8 | **Product Homepage Changes** | Sprint-specific main work — rename per sprint (e.g. **Public Route Changes**, **Main Sprint Areas Covered**) only when sprint prompt specifies |
| 9 | **Honesty / Copy Guardrail Confirmation** | Copy audit checklist |
| 10 | **Verification Results** | Gates + forbidden-path checks |
| 11 | **Runtime / Manual QA Notes** | Browser/dev notes or `None.` |
| 12 | **Commit** | Standard commit table (below) |
| 13 | **Recommended Next Sprint** | Single primary next sprint |

For **review** sprints, §8 may be **Review Findings** and §2 **Summary Of Review** if the sprint prompt requires it.

---

## Standard §12 Commit table

```markdown
## 12. Commit

| Field | Value |
| ----- | ----- |
| **Repo** | Daymark only |
| **Commit** | `<sha>` — `<message>` |
| **Pushed to origin/main** | Yes / No — `<before>..<after>` |
| **AtlasFront inspected HEAD** | `<sha>` — `<subject>` or not inspected |
| **AtlasFront changed** | No |
```

---

## Filename convention

```txt
docs/sprint-<NNN>-<kebab-slug>-report.md
```

Examples:

- `docs/sprint-002-product-surface-public-route-strategy-planning-report.md`
- `docs/sprint-003-product-website-shell-report.md`
- `docs/sprint-004-public-route-scaffold-report.md`

Durable planning (optional, separate from report):

```txt
docs/<topic>-planning.md
```

---

## Quality bar

Legacy platform-era reports (e.g. [`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md)) remain useful for depth; **Daymark-numbered reports** must follow this template’s section order and titles.

---

## Blank copy-paste — Format A (planning)

```markdown
# Daymark Sprint NNN Report — [Title]

**Track:** A+B
**Type:** planning
**Repo:** `F:\Frameworks\Daymark`
**GitHub:** `https://github.com/Discount152/Daymark`

---

## 1. Preflight

## 2. Summary Of Planning

**Verdict:**

## 3. Repo Boundary Confirmation

## 4. Docs Created

## 5. Docs Updated

## 6. Product Surface Plan

## 7. Public Route Strategy Alignment

## 8. Real vs Placeholder Matrix

## 9. Sprint N / Sprint N+1 Recommendation

## 10. Guardrail Confirmation

## 11. Verification Results

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Repo** | Daymark only |
| **Commit** | |
| **Pushed to origin/main** | |
| **AtlasFront inspected HEAD** | |
| **AtlasFront changed** | No |

## 13. Recommended Next Sprint
```

---

## Blank copy-paste — Format B (implementation)

```markdown
# Daymark Sprint NNN Report — [Title]

**Track:** A
**Type:** implementation
**Repo:** `F:\Frameworks\Daymark`
**GitHub:** `https://github.com/Discount152/Daymark`

---

## 1. Preflight

## 2. Summary Of Implementation

**Verdict:**

## 3. Repo Boundary Confirmation

## 4. Source Files Created

## 5. Source Files Updated

## 6. Docs Created

## 7. Docs Updated

## 8. Product Homepage Changes

## 9. Honesty / Copy Guardrail Confirmation

## 10. Verification Results

## 11. Runtime / Manual QA Notes

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Repo** | Daymark only |
| **Commit** | |
| **Pushed to origin/main** | |
| **AtlasFront inspected HEAD** | |
| **AtlasFront changed** | No |

## 13. Recommended Next Sprint
```
