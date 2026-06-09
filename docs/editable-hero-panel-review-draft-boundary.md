# Editable Hero Panel Review And Draft Boundary

**Sprint 140 — durable review.** Evaluates the Sprint 139 editable hero scaffold before expanding editing or planning persistence. Implementation evidence: [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md). Planning authority: [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md).

---

## Review answer (summary)

| Question | Verdict |
| -------- | ------- |
| **Is the editable hero / local draft boundary healthy?** | **Yes** — confined, honest, and buildable. |
| **Does it need repair before expansion?** | **No** — no critical source, UX, guardrail, or copy defects found. |
| **Recommended next sprint** | **Sprint 141 — Editable Page-Hero Panel Scaffold** (same local-draft pattern). |
| **Persistence planning now?** | **Defer** — prove pattern on a second section type first. |

---

## 1. Client draft boundary review

### Inspected

- `read-only-editor-shell.tsx` — server component; composes client island with remount key
- `editor-draft-workspace.tsx` — `"use client"`; owns `useState` draft
- `editable-hero-section-panel.tsx` — `"use client"`; controlled inputs only
- `page.tsx` — async server route; no client state

### Findings

| Check | Result |
| ----- | ------ |
| `"use client"` confined to intended files | **Pass** — platform editor client files: `editor-draft-workspace.tsx`, `editable-hero-section-panel.tsx` only |
| Server route remains server-side | **Pass** — `page.tsx` resolves preview on server |
| Left tree remains server/link driven | **Pass** — `EditorLayoutTree` in server shell; URL `Link`s |
| Local state scoped to one draft | **Pass** — single `draftPage` in workspace |
| Accidental global state | **None** |
| Accidental persistence | **None** — no storage APIs, server actions, or write-back |

**Verdict:** Client boundary is **healthy**.

---

## 2. Draft reset / navigation review

### Mechanism

```txt
ReadOnlyEditorShell
  draftWorkspaceKey = `${page.id}-${selectedSectionId ?? "none"}`
  <EditorDraftWorkspace key={draftWorkspaceKey} initialPage={page} ... />
```

Inside workspace: `useState(() => structuredClone(initialPage))`.

### Behavior

| Event | Draft reset? | Communicated? |
| ----- | ------------ | ------------- |
| Full refresh | Yes — server remount from seed | Yes — copy mentions refresh |
| Page change (`?page=`) | Yes — key includes `page.id` | Yes — navigation copy |
| Section change (`?section=`) | Yes — key includes `selectedSectionId` | Yes — navigation copy |
| Typing in hero fields | No — expected | N/A |

### Assessment

Reset on **both** page and section change is **intentional and acceptable** for Sprint 139–140. It is slightly aggressive (switching from `hero-main` to `faq-preview-main` on the same page discards unsaved hero edits), but:

- Matches Sprint 138 planning (“reset draft when page.id or resolved sectionId changes”)
- Avoids stale draft leaking across selection contexts
- Is honestly communicated in preview chrome and panel copy

**Verdict:** Reset behavior is **acceptable**; no repair required. Future sprints may revisit “preserve draft per page while changing section” only if product direction requires it — not now.

---

## 3. Local draft mutation review

### Inspected

`update-section-prop-path.ts` — pure immutable helper.

### Findings

| Check | Result |
| ----- | ------ |
| Updates only matching section id | **Pass** |
| Preserves section id, type, variant, presentation | **Pass** — spreads section, only merges `props` |
| Preserves non-edited props | **Pass** — `{ ...section.props, [propKey]: value }` |
| Avoids mutating input page | **Pass** — returns new `PageSchema` |
| Hero-only prop paths | **Pass** — typed `HeroEditablePropPath` union |
| Non-hero sections untouched | **Pass** — map skips non-matching ids |

**Verdict:** Mutation helper is **correct and minimal**.

---

## 4. Editable hero panel review

### Inspected

`editable-hero-section-panel.tsx`, `editable-panel-copy.ts`.

### Findings

| Check | Result |
| ----- | ------ |
| Only eyebrow / title / description editable | **Pass** |
| Labels clear | **Pass** |
| Title/description warnings local-only | **Pass** — does not block typing |
| Eyebrow optional | **Pass** |
| Temporary / not saved copy | **Pass** — panel notice + draft banner |
| No save/publish wording | **Pass** |

**Verdict:** Editable panel is **fit for purpose**.

---

## 5. Preview update review

### Inspected

`editor-draft-workspace.tsx` → `SchemaPageRenderer page={draftPage} selectedSectionId={selectedSectionId}`.

### Findings

| Check | Result |
| ----- | ------ |
| Preview renders from `draftPage` | **Pass** |
| Live update on typing | **Pass** |
| Selected preview marker remains | **Pass** — URL-driven `selectedSectionId` unchanged |
| Empty title/description → parser fallback | **Pass** — `parseHeroSectionProps` returns `null` → unsupported render |
| Parser fallback acceptable for now | **Yes** — local warnings precede; softer draft-only fallback deferred |

**Verdict:** Preview path **proves draft → renderer** as intended.

---

## 6. Selected section / panel integration review

### Inspected

Panel orchestration in `EditorDraftWorkspace` — `isSelectedHeroSlot` replaces read-only summary.

### Findings

| Check | Result |
| ----- | ------ |
| Hero slot replaced, not duplicated | **Pass** |
| Non-hero sections read-only | **Pass** — `BuilderPanelModelSummary` |
| Invalid selection honest | **Pass** — invalid status message |
| No contradictory “read-only” on hero edit | **Pass** — neutral “Selected section” + hero edit notice |
| Context understandable | **Pass** |

**Verdict:** Integration is **clean**; read-only panel components remain pure.

---

## 7. Schema-demo boundary review

| Check | Result |
| ----- | ------ |
| No `EditorDraftWorkspace` on schema-demo | **Pass** |
| No editable inputs on schema-demo | **Pass** |
| Editable behavior editor-only | **Pass** |

**Verdict:** Schema-demo boundary **preserved**.

---

## 8. Copy honesty review

### Required messaging (present)

- Temporary local draft
- Not saved
- Refresh/navigation resets changes
- No save / autosave / publish / account / database

### Locations

| Surface | Copy |
| ------- | ---- |
| Preview chrome (hero selected) | `EDITABLE_PREVIEW_CHROME_DESCRIPTION` + `EDITABLE_DRAFT_RESET_NOTICE` |
| Selected section context | `EDITABLE_HERO_PANEL_NOTICE` or `EDITABLE_NON_HERO_NOTICE` |
| Editable panel | `EDITABLE_DRAFT_BANNER`, field help |
| Top bar | “Local hero draft scaffold · No save or publish · No accounts” |

### Minor lag (non-blocking)

- `page.tsx` route intro blurb still mentions “read-only layout tree” — page-level scaffold copy; workspace copy is authoritative during edit.
- `data-editor-shell="read-only"` attribute on shell wrapper — developer marker only; not user-facing contradiction.

**Verdict:** Copy is **honest enough to build on**; minor route-level copy sync optional in a future polish sprint.

---

## 9. Guardrail / search review

Sprint 140 verification (see report §7):

- No `localStorage` / `sessionStorage` / `IndexedDB` in platform editor paths
- No save/autosave/publish/database/auth implementation in source
- No new editable section types
- Contact API **501** unchanged
- `lint` / `typecheck` / `build` pass

**Verdict:** Guardrails **held**.

---

## 10. Expansion decision

### Options evaluated

| Candidate | Assessment |
| --------- | ---------- |
| **A — Page-hero scaffold** | **Chosen** — Sprint 138 planned `page-hero` after hero; same three text fields; boundary proven |
| **B — Persistence planning** | Premature — only one editable type; persistence seam needs more editing surface proof |
| **C — Hero repair** | Not needed — review found no critical defects |
| **D — Expansion planning** | Unnecessary — Sprint 138 + this review already cut the line |
| **E — Pause** | Not indicated |

### Recommended Sprint 141

**AtlasFront Sprint 141 — Editable Page-Hero Panel Scaffold**

Apply the same local-draft pattern to `page-hero` (`props.eyebrow`, `props.title`, `props.description`). Manual QA target: a page with `page-hero-main` selected (e.g. `/platform/editor?page=<non-home>&section=page-hero-main`). Still no persistence.

---

## 11. Deferrals

| Capability | Status |
| ---------- | ------ |
| Save / autosave / publish | Deferred |
| Database / auth / accounts | Deferred |
| Draft persistence (`localStorage`, API) | Deferred |
| `marketing-cta`, FAQ, testimonials editing | Deferred |
| Repeatable / nested fields | Deferred |
| Presentation / variant / layout editing | Deferred |
| Drag-and-drop / move-reorder | Deferred |
| Preview click selection / auto-scroll | Deferred |
| CMS / admin / ecommerce / provider contact | Deferred |
| Softer draft-only parser fallback UI | Deferred (optional future UX) |
| Preserve draft across section change on same page | Deferred (product decision) |

---

## Dependency map

```txt
Sprint 139: hero editable scaffold (shipped)
Sprint 140: review + cutline (this doc)
Sprint 141 (next): page-hero editable scaffold
Future: persistence architecture planning → auth → saved drafts → publish
```
