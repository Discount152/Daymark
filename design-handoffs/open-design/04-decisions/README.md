# Design decisions & promotion

This folder holds **decision records** and the **promotion checklist** process.

| File type | Purpose |
| --------- | ------- |
| `{area}-{date}.md` | Design Decision Handoff — what was approved, why, scope, questions |
| `{area}-{date}-promotion.md` | Completed promotion checklist — proof design was staged for implementation |
| `PROMOTION-CHECKLIST.template.md` | Copy this when promoting Open Design work to `02-approved-for-technical-review/` |

## When to use which

```text
Designing in Open Design
        ↓
Visual direction agreed
        ↓
Design Decision Handoff (optional update or new file)
        ↓
Copy PROMOTION-CHECKLIST.template.md → fill in → check all boxes
        ↓
Files live in 02-approved-for-technical-review/{packet}/
        ↓
Ask engineering to port → AtlasFront + Daymark (implementation trigger)
```

**Promotion** = staging on disk for Git and engineering.  
**Implementation** = separate explicit request after promotion.

See also: [`../README.md`](../README.md), [`../../docs/workflows/open-design-integration.md`](../../docs/workflows/open-design-integration.md).
