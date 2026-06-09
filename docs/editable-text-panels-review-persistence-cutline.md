# Editable Text Panels Review And Persistence Cutline

**Sprint 142 — durable review.** Evaluates the shared hero + page-hero local editable text pattern after Sprint 141 and draws the cutline for persistence planning vs further section expansion. Evidence: [`editable-page-hero-panel-scaffold-report.md`](editable-page-hero-panel-scaffold-report.md), [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md), [`editable-hero-panel-review-draft-boundary.md`](editable-hero-panel-review-draft-boundary.md).

---

## Review answer (summary)

| Question | Verdict |
| -------- | ------- |
| **Is the editable text pattern healthy across hero + page-hero?** | **Yes** — same pattern, shared helper, no form engine creep. |
| **Is client draft boundary still contained?** | **Yes** — workspace + two editable panel components only. |
| **Is draft reset UX still acceptable?** | **Yes** — aggressive but honest; multi-section draft retention belongs with persistence planning. |
| **Plan persistence next or expand editing first?** | **Plan persistence next** (Sprint 143 docs-first). |
| **Recommended Sprint 143** | **Draft Persistence Architecture Planning** |

---

## 1. Editable text pattern review

### Inspected

- `editable-hero-section-panel.tsx`
- `editable-page-hero-section-panel.tsx`
- `update-section-prop-path.ts` (`EditableTextPropPath`)
- `editor-draft-workspace.tsx` (`EDITABLE_TEXT_SECTION_TYPES`)

### Findings

| Check | hero | page-hero |
| ----- | ---- | --------- |
| Same conceptual pattern | Pass | Pass — controlled inputs, local callbacks, draft banner |
| Shared update helper | Pass | Pass — `updateSectionPropPath` + `EditableTextPropPath` |
| Generic form engine avoided | Pass | Pass — hardcoded fields per panel; metadata not driving inputs |
| Only intended fields editable | Pass | Pass — eyebrow, title, description only |
| Warnings consistent | Pass | Pass — local empty title/description warnings |
| Copy consistent | Pass | Pass — shared `editable-panel-copy.ts` + type-specific notices |

**Verdict:** Pattern is **proven twice** with acceptable duplication. A generic text-panel abstraction is **not** warranted yet — two panels share helper/copy but keep distinct labels; premature abstraction risk outweighs ~80 lines of duplication.

---

## 2. Client draft boundary review

| Check | Result |
| ----- | ------ |
| `"use client"` confined | **Pass** — `editor-draft-workspace.tsx`, `editable-hero-section-panel.tsx`, `editable-page-hero-section-panel.tsx` |
| Single orchestration island | **Pass** — `EditorDraftWorkspace` |
| Top bar / left tree / route server-side | **Pass** |
| Global state | **None** |
| Persistence / storage | **None** |

**Verdict:** Boundary **unchanged and healthy** since Sprint 140 review.

---

## 3. Draft reset UX review

### Current behavior

```txt
key = `${page.id}-${selectedSectionId ?? "none"}`
→ remount EditorDraftWorkspace
→ structuredClone(initialPage) in useState initializer
```

| Event | Resets draft? |
| ----- | ------------- |
| Page change | Yes |
| Section change (hero ↔ page-hero ↔ FAQ) | Yes |
| Refresh | Yes |
| Typing in fields | No |

### Assessment after two editable types

Section-change reset remains **acceptable** for the current scaffold:

- Switching `hero-main` → `page-hero-main` (different pages) or `hero-main` → `faq-preview-main` discards unsaved text — expected for ephemeral local draft.
- Retaining unsaved edits across section changes would require a **multi-section draft model** (map of sectionId → partial props), which is persistence-adjacent design — not a Sprint 142 hack.
- Copy (`EDITABLE_DRAFT_RESET_NOTICE`, preview chrome) remains clear.

**Verdict:** Keep current reset. Plan multi-section / dirty-state behavior **with** persistence architecture, not before.

---

## 4. Preview / parser fallback review

| Behavior | Assessment |
| -------- | ---------- |
| Preview from `draftPage` | Working for hero and page-hero |
| Empty title/description | `parseHeroSectionProps` / `parsePageHeroSectionProps` → null → unsupported render |
| Local warnings precede fallback | Yes — inline field warnings |
| User experience | Slightly jarring but **acceptable** for unscaffolded local draft |

**Verdict:** Parser fallback is **not** the primary blocker for persistence. Softer draft-only render fallback can be planned **after** persistence cutline (or alongside validation architecture later). **Do not** block persistence planning on this.

---

## 5. Non-editable section boundary review

### Inspected metadata complexity

| Type | Scalar text | URLs / links | Repeatables | Verdict for next expansion |
| ---- | ----------- | ------------ | ----------- | -------------------------- |
| **marketing-cta** | title, body | ctaHref, secondary CtaHref + cross-field rules | No | **Needs planning first** — URL validation, variant/layout |
| **faq-preview** | title, description | optional link fields | **items[]** repeatable | **Too risky** for naive expansion |
| **testimonials-preview** | title, description | — | **items[]** repeatable | **Too risky** for naive expansion |

Read-only notice (`EDITABLE_NON_EDITABLE_SECTION_NOTICE`) correctly states editing is only for hero and page-hero.

**Verdict:** Non-editable boundaries are **honest**. FAQ/testimonials are **not** immediate candidates. Marketing-cta requires **architecture planning** (URLs, buttons) before implementation — and should come **after** persistence planning so local-only CTA edits are not another throwaway layer.

---

## 6. Persistence cutline (central decision)

### Question

> After hero and page-hero, should AtlasFront plan draft persistence next, or expand editable section coverage first?

### Answer

**Plan draft persistence next.**

### Rationale

1. **Pattern proof is sufficient** — two section types, same three prop paths, shared immutable helper, workspace orchestration, live preview, honest copy. Further local-only text panels duplicate proof without advancing product gates.
2. **Product gates** — self-service platform requires saved drafts, ownership, and publish — all gated ([`gated-work-registry.md`](gated-work-registry.md), [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md)). More unscaffolded local editing increases throwaway UI surface.
3. **Next section types increase complexity** — marketing-cta (URLs), FAQ/testimonials (repeatables) need planning beyond scalar text; doing them without persistence repeats Sprint 139–141 with higher risk.
4. **Draft model questions are now concrete** — hero + page-hero drafts are `PageSchema` clones; persistence planning can specify serialization shape, dirty state, reset/revert, and server boundary using real examples.
5. **No save UI yet** — correct. Persistence **planning** must precede save/autosave implementation ([`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md) §10–12).

### Persistence planning topics for Sprint 143 (planning only)

| Topic | Why now |
| ----- | ------- |
| Draft schema shape | Already mirrors `PageSchema` / `PageSectionSchema.props` |
| Site/page draft scope | Single page draft today; multi-page editor navigation exists |
| Auth / site ownership dependency | Cannot persist without identity — document gate |
| Storage choice (later) | DB vs API — planning only, no implementation |
| Manual save vs autosave | Product decision before UI |
| Dirty state / revert | Section-change reset policy ties here |
| Publish boundary | Separate from draft save |
| Server/client mutation boundary | Client island today; where writes land |

**Verdict:** **Sprint 143 — Draft Persistence Architecture Planning** (docs-only).

---

## 7. Next editable expansion review (if not persistence)

| Candidate | Assessment |
| --------- | ------------ |
| **marketing-cta** | Defer — URL fields, variant, cross-field parser rules |
| **Generic text panel abstraction** | Defer — only two panels; YAGNI |
| **FAQ / testimonials** | Defer — repeatable arrays |
| **Validation architecture** | Can run parallel or after persistence planning; not primary blocker |

**Verdict:** No editable expansion before persistence planning.

---

## 8. Product roadmap alignment

```txt
Sprint 132–137: read-only selection loop (complete)
Sprint 139–141: local editable text (hero, page-hero) — architecture proof
Sprint 142:     review + persistence cutline (this doc)
Sprint 143:     draft persistence architecture planning (recommended)
Future:         auth → persisted drafts → publish (gated)
```

- Editable panels prove **capability**; they do not constitute the product editor.
- Persistence, auth, and publish remain the **major product gates**.
- More read-only shell work is **not** needed unless regression found.

---

## 9. Guardrail / search review

Sprint 142 verification confirms: no save/autosave/publish/auth/database/storage in source; contact 501 unchanged; schema-demo read-only; hero + page-hero scaffolds preserved. See report §7.

---

## 10. Deferrals

| Capability | Status |
| ---------- | ------ |
| Save / autosave / publish | Deferred — plan first in Sprint 143 |
| Database / auth / accounts | Deferred |
| marketing-cta / FAQ / testimonials editing | Deferred — after persistence planning |
| Repeatable / nested fields | Deferred |
| Presentation / variant / layout editing | Deferred |
| Multi-section draft retention on section change | Deferred — with persistence model |
| Softer draft-only parser fallback UI | Deferred |
| Generic editable text panel abstraction | Deferred |
| Drag-and-drop, preview click, CMS/admin/ecommerce | Deferred |

---

## Recommended Sprint 143

**AtlasFront Sprint 143 — Draft Persistence Architecture Planning** — **complete** — see [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md). **Next:** Sprint 144 — Auth And Site Ownership Architecture Planning.

Hero and page-hero have proven the local editable text pattern. The next major blocker is how drafts will eventually be saved — not another local-only section type.
