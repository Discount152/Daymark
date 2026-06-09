# AtlasFront Sprint 110 Report — Strategic Roadmap Realignment And Visual Builder Architecture

**Combined Sprint 110** — Step 0 tag + docs-only realignment and architecture planning. **No** `src/` changes, **no** builder implementation.

---

## 1. Preflight

- **Starting commit:** `e433858`
- **Working tree:** Clean before edits
- **Pull status:** Matched `origin/main`

---

## 2. Step 0 — Framework era tag

| Item | Value |
| ---- | ----- |
| **Tag** | `framework-era-final` |
| **Points to** | `e433858` (Sprint 109 complete) |
| **Pushed** | Yes — `origin/framework-era-final` |
| **Doc** | [`framework-era-snapshot.md`](framework-era-snapshot.md) |

---

## 3. Summary

- Locked **strategic pivot**: AtlasFront → self-service platform (Phase 1 layperson → Phase 2 B2B → Phase 3 franchise).
- Split **Layer 1 product** vs **Layer 2 governance**; demoted manual-delivery docs from product ceiling.
- Reclassified **gated-work-registry**: visual builder, DnD, wizard, schema persistence → **authorized**; CMS/commerce/booking → **packs**.
- Documented **schema-driven** architecture: single render registry, paired builder modules, layout engine, draft/preview/publish.
- **Stop list** for framework-era-only sprints (manual recipes, workflow polish, fake clients).

---

## 4. Docs created

| Doc | Purpose |
| --- | --- |
| [`framework-era-snapshot.md`](framework-era-snapshot.md) | Tag reference |
| [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md) | Strategic phases, tenets, preserve/stop |
| [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md) | Schema, registry, layout, persistence, sprint sequence |
| [`strategic-roadmap-realignment-and-architecture-report.md`](strategic-roadmap-realignment-and-architecture-report.md) | This report |

---

## 5. Docs updated

| Doc | Why |
| --- | --- |
| `gated-work-registry.md` | Platform pivot + §4 authorized / §5 packs |
| `README.md`, `start-here.md` | Current direction + Sprint 112 recommendation |
| `documentation-map.md` | New planning docs |
| `framework-backlog.md` | Platform lanes; stop framework-era autopilot |
| `product-code-roadmap-decision.md` | Historical note + pointer to Sprint 110 |

---

## 6. Verification

- `pnpm lint`, `typecheck`, `build` — pass (no source edits)
- Tag visible on remote

---

## 7. Contradictions remaining

| Topic | Status |
| ----- | ------ |
| Many historical sprint reports still say “not a visual builder” | **Historical evidence** — superseded by Sprint 110 hubs, not bulk-rewritten |
| `src/` still static composition | **Expected** — implementation starts Sprint 112+ |
| Phase 2/3 docs in repo describe old “Phase 2 closed” maintenance | **Terminology clash** — company Phase 1/2/3 in strategic doc is **market phase**; rename or annotate old phase docs when they next surface |

---

## 8. Recommended Sprint 112 (first implementation)

**AtlasFront Sprint 112 — Page Schema And Render Registry Scaffold**

**Scope:** Add schema types + minimal registry + render one dev route/page from JSON using an existing Hero (or similar) module. **No** full editor, **no** auth, **no** DnD yet.

**Why:** Smallest code step that proves the architecture decision before layout engine and builder UI.

**Do not start:** Full Elementor clone, workflow-doc polish, manual recipe expansion, contact provider in main unless explicitly selected.

---

*Sprint 110 — strategic realignment + visual builder architecture (combined).*
