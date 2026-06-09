# First Editable Panel Architecture Planning

**Sprint 138 — durable planning.** Defines how AtlasFront introduces the **first editable builder panel** before implementation. **Sprint 139 shipped** the hero scaffold per §14 — [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md). **Sprint 140 reviewed** the draft boundary — healthy; [`editable-hero-panel-review-draft-boundary.md`](editable-hero-panel-review-draft-boundary.md). **Sprint 141 shipped** page-hero editable scaffold — [`editable-page-hero-panel-scaffold-report.md`](editable-page-hero-panel-scaffold-report.md). **Sprint 142 reviewed** hero + page-hero pattern — plan persistence next — [`editable-text-panels-review-persistence-cutline.md`](editable-text-panels-review-persistence-cutline.md). **Sprint 143 planned** draft persistence architecture — [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md). Read-only selection loop complete Sprint 137 — [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md). Builder panel model read-only since Sprint 120. Editor shell boundaries — [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md).

Related: [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`read-only-selected-preview-feedback-planning.md`](read-only-selected-preview-feedback-planning.md), [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **What is the first editable panel for?** | **Architecture proof** — metadata → real controls → local draft object → preview path. Not a complete CMS or saved site. |
| **First section type?** | **`hero`** — simplest scalar `props` (eyebrow, title, description). `page-hero` follows after hero scaffold is stable. |
| **First editable fields?** | `props.eyebrow`, `props.title`, `props.description` only — text/textarea. No presentation, variant, links, repeatables. |
| **State model?** | **Isolated client-side draft** — structured clone of server `PageSchema` in a client island. No DB, save, autosave, or server mutation. |
| **Preview update?** | **Yes — live local preview** from draft page, clearly labeled *temporary / not saved*. Refresh or navigation resets to seed. |
| **Validation?** | Local required-field warnings; runtime **prop parsers remain render safety net** (`parseHeroSectionProps` returns `null` → unsupported fallback). |
| **Selected section?** | Editable panel only when `?section=` resolves to a **`hero`** section on the displayed page. All other types stay read-only. |
| **Where does code live?** | `src/platform/editor/editing/` (client draft workspace) + `src/platform/builder/editable-panel/` (hero controls). Read-only panel source unchanged. |
| **Schema-demo?** | **No** editable controls — `/platform/editor` only. |
| **What is Sprint 139?** | **First Editable Hero Panel Scaffold** — one isolated client island + hero text inputs + local draft preview. |

**Sprint 138 does not implement any of the above in source** — planning only.

---

## 1. Editable panel purpose

The first editable panel proves the **metadata → control → draft → preview** pipeline without pretending the product can save or publish sites.

### What it should prove

| Proof | Detail |
| ----- | ------ |
| Metadata drives UI | `BuilderModuleMetadata.propFields` for `hero` become real `<input>` / `<textarea>` |
| Draft shape matches schema | Edits target `PageSectionSchema.props` paths (`props.title`, etc.) |
| Preview path accepts draft | `SchemaPageRenderer` receives draft `PageSchema` — same registry/parsers as seed |
| Validation boundaries | Local warnings vs parser/runtime fallback are understood |

### What it must not imply

| Risk | Guardrail |
| ---- | --------- |
| Saved website | Copy: *temporary local preview only* |
| Published website | No publish button, status, or fake “Live” badge |
| User account / tenancy | No auth, site ownership, or dashboard |
| Database persistence | No ORM, API writes, or draft records |
| Complete CMS / visual builder | One section type, three text fields |
| Drag-and-drop editor | DnD deferred |

**Verdict:** First editable panel is an **architecture proof**, not the product editor.

---

## 2. First editable scope candidate

### Candidates evaluated

| Type | Prop complexity | Repeatables / nested | Links / URL fields | Verdict |
| ---- | --------------- | -------------------- | ------------------ | ------- |
| **`hero`** | 3 scalar props | No | No | **Chosen — Sprint 139** |
| `page-hero` | Same 3 scalars | No | No | **Second** — same control pattern after hero |
| `marketing-cta` | 6+ props, 2 URLs | No | Yes — url validation deferred | Defer |
| `faq-preview` | Repeatable FAQ items | Yes | No | Defer |
| `testimonials-preview` | Repeatable items | Yes | No | Defer |

### Why `hero` first

1. **Simplest prop surface** — `eyebrow` (optional text), `title` (required text), `description` (required textarea) in `heroMetadata` (`builder-metadata-registry.ts`).
2. **Parser already strict** — `parseHeroSectionProps` requires non-empty `title` and `description`; documents render safety behavior for empty drafts.
3. **Seed presence** — `hero-main` on `basic-business-home` in site defaults — easy manual QA on `/platform/editor` and `?section=hero-main`.
4. **No link fields** — avoids URL validation in first scaffold.
5. **`page-hero` is parallel** — identical field shape; reuse hero panel pattern in a follow-up sprint without new architecture.

### Why not `page-hero` in Sprint 139

Same architecture applies, but proving one type end-to-end first reduces sprint scope. `page-hero` is the natural **Sprint 140** extension (shared text-field control component).

---

## 3. Editable field boundary

### In scope (Sprint 139)

| Path | Control | Metadata type |
| ---- | ------- | ------------- |
| `props.eyebrow` | Single-line text | `text` |
| `props.title` | Single-line text | `text` |
| `props.description` | Multi-line text | `textarea` |

### Out of scope (first scaffold)

| Path / area | Why deferred |
| ----------- | ------------ |
| `sectionFields` / `presentation.*` | Style/layout controls — not content proof |
| `variant` | Select + “stored only” semantics — confusing before persistence |
| `props.className` | Not in builder metadata today |
| Repeatable / group fields | FAQ, testimonials |
| URL / select / boolean types | CTA, layout selects |
| Multi-section editing | Single selected `hero` only |
| Editing `page.sections[]` structure | No add/remove/reorder sections |

---

## 4. State model boundary

### Options evaluated

| Model | Sprint 139 decision |
| ----- | ------------------- |
| URL params for field values | **Reject** — pollutes shareable URLs, wrong persistence metaphor |
| Server action / mutation | **Reject** — implies save path |
| Database draft | **Reject** — gated |
| Temporary in-memory seed clone | **Chosen** — client island holds draft |
| Local client state only | **Chosen** — `useState` / `useReducer` inside isolated client component |

### Chosen model: isolated client draft

```txt
Server (page.tsx)
  → resolveEditorShellPagePreview() — static seed, URL selection
  → ReadOnlyEditorShell (server)
       → left tree + top bar (server, URL links)
       → EditorDraftWorkspace (client island) — NEW in Sprint 139
            initialPage: PageSchema from server
            selectedSectionId from server resolution
            draftPage state = structuredClone(initialPage)
            on field change → update draft section props immutably
            refresh / full navigation → server remount → draft resets
```

### Rules

1. **Never mutate server-passed props** — clone on mount.
2. **Reset draft** when `page.id` or resolved `sectionId` changes (React `key` on island).
3. **No write-back** to seed files, API, or `localStorage` in Sprint 139.
4. **Tree and URL remain source of truth** for page/section *selection*; draft only holds *content* edits for current mount.

---

## 5. Preview update boundary

### Options evaluated

| Option | Decision |
| ------ | -------- |
| Form state only, preview frozen | Valid fallback — **not chosen**; weaker proof |
| Live local preview from draft | **Chosen** — proves draft → renderer path |
| Apply button before preview | **Reject** — unnecessary friction for scaffold |
| Fake save button | **Reject** — guardrail violation |

### Chosen behavior (Sprint 139)

- `EditorDraftWorkspace` passes **`draftPage`** (not seed `page`) into `SchemaPageRenderer` inside preview chrome.
- `selectedSectionId` unchanged — still from server URL resolution passed as prop.
- Prominent copy in draft workspace: **“Temporary local preview only. Refreshing or navigating away loses changes. Not saved.”**
- No “Save”, “Publish”, or “Draft saved” UI.

### Parser safety

If user clears required fields, `parseHeroSectionProps` returns `null` → registry renders `UnsupportedSection` for that block. This is acceptable render-time feedback; local warnings should precede empty submit-like states where possible.

---

## 6. Validation boundary

### Current truth (inspected)

| Layer | Role |
| ----- | ---- |
| `BuilderFieldDefinition.required` | Documentary in metadata — not enforced in read-only panel |
| `parseHeroSectionProps` | Runtime truth — empty `title`/`description` → `null` → unsupported render |
| `getRenderModule` + registry | Uses parser output |

### Sprint 139 validation plan

| Check | Approach |
| ----- | -------- |
| Empty required `title` / `description` | Local inline warning text; preview may show unsupported fallback |
| Empty optional `eyebrow` | Allowed |
| Full schema validation system | **Defer** |
| Link URL format | **Defer** (no URL fields in hero scaffold) |
| Cross-field rules (CTA secondary) | **Defer** |

**Verdict:** Basic local required-field warnings are OK. Parser fallback remains the render safety net.

---

## 7. Selected section boundary

| State | Right panel behavior (Sprint 139) |
| ----- | --------------------------------- |
| No `?section=` | Existing “No section selected” context; all panels read-only |
| Invalid `?section=` | Existing invalid status; no editable panel |
| Selected non-`hero` type | Read-only `BuilderPagePanelModels` + note: *“Editing not enabled for this section type yet.”* |
| Selected `hero` section | Show **`EditableHeroSectionPanel`** for that section; other sections’ panels remain read-only summaries below (layout order preserved) |
| Selected `hero` missing metadata | Should not occur for registry `hero`; if it did, stay read-only |

**Selection remains URL-driven** — no client-side section picker. Editable panel is a *view* on the URL-selected section, not a new selection model.

---

## 8. Component / file boundary

### Recommended structure (Sprint 139+)

| Path | Responsibility |
| ---- | -------------- |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | `"use client"` — draft state, preview + panel orchestration |
| `src/platform/editor/editing/update-section-prop-path.ts` | Pure helper — immutable `props` path updates (no React) |
| `src/platform/builder/editable-panel/editable-hero-section-panel.tsx` | `"use client"` — hero inputs bound to draft callbacks |
| `src/platform/builder/editable-panel/editable-panel-copy.ts` | Shared honest UI strings (*not saved*, etc.) |
| `src/platform/builder/panel/*` | **Unchanged** — read-only panel model summaries |
| `src/platform/editor/read-only-editor-shell.tsx` | **Minimal change in 139** — compose `EditorDraftWorkspace` for center+right columns only; keep top bar + left tree server-side |

### Separation rules

1. Do **not** add `useState` to read-only panel components.
2. Do **not** turn `BuilderPanelModelSummary` into inputs — parallel editable component.
3. Keep prop-path helpers pure and testable without DOM.

---

## 9. Server / client boundary

### Current state (Sprint 137)

| Area | Rendering |
| ---- | --------- |
| `page.tsx` | Server — parses `?page=` / `?section=` |
| `ReadOnlyEditorShell` | Server component |
| `EditorLayoutTree` | Server — `Link` navigation |
| `SchemaPageRenderer` | Server — used inside server shell |
| Platform `src/platform/` | **No `"use client"`** today |

### Sprint 139 boundary

| Stay server | Move to client island |
| ----------- | --------------------- |
| Route + `resolveEditorShellPagePreview` | Draft `PageSchema` state |
| Top bar, left layout tree (URL links) | Text inputs + `onChange` handlers |
| Initial seed data pass-through | Live preview `SchemaPageRenderer(draftPage)` |

**Rule:** Smallest possible client island — `EditorDraftWorkspace` wrapping center preview + right panel column only. Do not mark entire `/platform/editor` route as client.

### Navigation interaction

- Tree `Link` navigation triggers full server navigation → new props → client island remounts → **draft resets** (honest behavior, no merge conflict).

---

## 10. Persistence boundary

Explicitly **not** in Sprint 139 or this planning phase:

| Capability | Status |
| ---------- | ------ |
| Save button | Forbidden |
| Autosave | Forbidden |
| Database | Forbidden |
| Account / site ownership | Forbidden |
| Draft persistence (`localStorage`, API) | Forbidden |
| Publish / deploy | Forbidden |

### Required copy (Sprint 139)

- *“Temporary local preview only.”*
- *“Refreshing loses changes.”*
- *“Not saved — no account or database.”*

Do not show fake “Saved”, “Published”, “Draft synced”, or timestamps implying persistence.

---

## 11. Schema-demo boundary

| Route | Editable controls |
| ----- | ----------------- |
| `/platform/editor` | Sprint 139 hero scaffold only |
| `/platform/schema-demo` | **Never** — remains primitive/dev bench |

Schema-demo continues read-only panel models and seed inspection. No `"use client"` draft workspace on schema-demo.

---

## 12. Relationship to future persistence

```txt
Sprint 139: local client draft + hero text inputs (no save)
    ↓
Future: draft model API design (siteId, pageId, revision)
    ↓
Future: auth + site ownership
    ↓
Future: persisted drafts (database)
    ↓
Future: publish flow (generated routes / deployment — gated)
```

Sprint 139 draft shape should mirror `PageSectionSchema` so a future persistence layer can serialize the same object — but **no persistence seam is implemented** yet (no `saveDraft()` stub with fake success).

---

## 13. Deferrals

- `page-hero`, `marketing-cta`, `faq-preview`, `testimonials-preview` editing
- Repeatable / nested / group fields
- Presentation spacing/tone controls
- Variant / select controls
- Link URL validation
- Preview click selection
- Auto-scroll
- Drag-and-drop, move/reorder
- Save, autosave, auth, database
- Publishing, CMS, admin, ecommerce
- Provider-backed contact
- Wizard UI, route generation
- Schema-demo editable mode

---

## 14. Sprint 139 implementation boundary

**Recommended:** **AtlasFront Sprint 139 — First Editable Hero Panel Scaffold**

### In scope

| Item | Detail |
| ---- | ------ |
| `EditorDraftWorkspace` | Client island; `structuredClone` initial page; draft state |
| `EditableHeroSectionPanel` | Text inputs for `props.eyebrow`, `props.title`, `props.description` |
| Live preview | `SchemaPageRenderer` with `draftPage` + existing `selectedSectionId` |
| Selected section gating | Editable UI only for selected `hero`; others read-only |
| Honest copy | Temporary / not saved messaging |
| Local validation | Required-field warnings for title/description |

### Out of scope

- Save / publish / autosave / persistence / auth
- `page-hero` and other section types
- Presentation / variant fields
- Schema mutation on server
- Schema-demo changes
- DnD, preview click, new dependencies (expected: **none**)

### Blockers

**None.** State, client boundary, field scope, and preview path are clear.

---

## Dependency map

```txt
Sprint 120: read-only builder panel model
Sprint 132–137: URL selection + tree + panel + preview marker
Sprint 138: first editable panel planning (this doc)
Sprint 139 (next): hero editable scaffold
Sprint 140 (likely): page-hero parity or persistence planning
Future: auth → saved drafts → publish
```
