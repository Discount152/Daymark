# Framework Era Snapshot

**Git tag:** `framework-era-final` → commit `e433858` (Sprint 109 complete).

This tag marks the last state of AtlasFront as a **developer-controlled, manual fork-per-client framework** before the **self-service platform pivot** (Sprint 110).

## What the snapshot contains

- Static composition: content in `src/content/`, pages composed in React at build time.
- Six feature modules + six homepage recipes (manual adoption).
- Honest contact **501** stub; no visual builder, no schema runtime, no auth/persistence.
- Full workflow/governance documentation OS (intake → launch → maintenance).

## What changed after the tag

Strategic direction: AtlasFront becomes a **self-service website/business-building platform** (Phase 1 → Phase 2 B2B operators → Phase 3 franchise). See [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md) and [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md).

## Restoring or comparing

```bash
git checkout framework-era-final
# or
git diff framework-era-final..main
```

Do not treat tagged docs as the **product ceiling** after Sprint 110 — reclassify per [`gated-work-registry.md`](gated-work-registry.md) § Platform pivot.

---

*Framework era snapshot — Step 0 before Sprint 110.*
