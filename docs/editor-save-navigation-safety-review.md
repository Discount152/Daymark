# Editor Save And Navigation Safety Review

**Sprint 174 — durable review.** Assesses combined persisted-editor save flow (Sprints 170–171) and unsaved navigation warning (Sprints 172–173) before publish architecture planning.

Related: [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md), [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md), [`unsaved-navigation-warning-planning.md`](unsaved-navigation-warning-planning.md), [`unsaved-navigation-warning-scaffold-report.md`](unsaved-navigation-warning-scaffold-report.md).

---

## Safety verdict

**Healthy enough to build on.**

The combined loop is coherent: dirty state, manual save, tree-link guarding, and dialog actions behave as designed. Failed save during navigation is safe (no navigation, edits preserved, error shown). Boundaries for `/platform/editor`, `/platform/schema-demo`, and contact 501 remain intact. No forbidden feature creep detected.

**Recommended next sprint:** Sprint 175 — Publish Architecture Planning (planning only).

**Repair sprint:** Not required.

---

## Current architecture (summary)

```
Server: /app/sites/[siteId]/editor/page.tsx
  → auth + ownership + Prisma load + preview resolution

Server: ReadOnlyEditorShell
  → getEditorLayoutTree (server)

Client: EditorShellBody
  → EditorDirtyNavigationProvider (saveTarget-gated)
  → EditorLayoutTree (GuardedEditorLink)
  → EditorDraftWorkspace (draftPage, isDirty, saveDraft)
  → UnsavedChangesDialog
```

| Concern | Owner | Mechanism |
| ------- | ----- | --------- |
| Local edits | `EditorDraftWorkspace` | `draftPage` state |
| Saved baseline | `EditorDraftWorkspace` | `lastSavedDraftPage` |
| Dirty | `EditorDraftWorkspace` | JSON compare |
| Save | `saveDraft()` | PUT `/api/sites/.../draft` |
| Guard gate | `EditorDirtyNavigationProvider` | `saveTarget && isDirty && !isSaving` |
| Intercept | `GuardedEditorLink` | `preventDefault` + `pendingHref` |
| Dialog | `UnsavedChangesDialog` | Stay / Discard / Save and continue |

---

## What is working

### Save state (source + manual)

- `draftPage` is the active local copy; `lastSavedDraftPage` is the baseline after load or successful save.
- `isDirty` compares serialized `draftPage` vs `lastSavedDraftPage`.
- `saveDraft(): Promise<boolean>` returns `true` only on HTTP success with `status: "saved"`.
- Save Draft button and Save draft and continue share the same `saveDraft()` path — no duplicated PUT logic.
- Save failure preserves `draftPage`, keeps dirty state, sets `saveError`.

### Navigation warning (source + manual)

- Guard activates only when `saveTarget` exists and `isDirty && !isSaving`.
- Clean tree navigation: no dialog.
- Dirty Stay: dialog closes, URL unchanged, edits and dirty state remain.
- Dirty Discard: local restore from `lastSavedDraftPage`, navigate, no API call.
- Save and continue: save then `router.push` only on success.
- Failed save during navigation: dialog stays open, error shown, no navigation (verified via CDP `Network.setBlockedURLs` on draft API).

### Guarded links

- Page and section tree links use `GuardedEditorLink`.
- Modifier clicks (Ctrl/Cmd/Shift/Alt) not intercepted.
- Without `saveTarget` (`/platform/editor`), `shouldGuardNavigation` is always false — links behave normally.

### Dialog copy and semantics

- Honest draft-only language; explicitly states saving does not publish.
- `role="dialog"`, heading, labeled buttons, Escape = Stay.
- No full focus trap (documented caveat).

### Server boundary

- Persisted editor page remains server component with auth, ownership, Prisma, `notFound`.

### Deferred items (confirmed absent)

- No `beforeunload`, sign-out intercept, app-shell intercept, autosave, publish, route generation.

---

## Manual QA evidence

**Site tested:** `cmq52cign0001ugog1g3i6aqe` on `localhost:3000`

| Test | Result |
| ---- | ------ |
| Clean section + page navigation | Pass |
| Dirty → Stay here | Pass |
| Dirty → Discard changes | Pass |
| Save Draft + refresh | Pass (prior sprints; title persisted) |
| Save draft and continue + reload | Pass (Sprint 173 title persisted) |
| Failed save during navigation | Pass (blocked PUT; dialog open, error shown, no navigation) |
| `/platform/editor` boundary | Pass — no Save draft, no dialog on tree nav |
| `/platform/schema-demo` | Not re-tested browser; read-only dev scaffold unchanged |

---

## Known remaining caveats (non-blocking)

1. **Stale editable panel copy** — `EditableHeroSectionPanel` banners still say “temporary local draft · not saved” on persisted editor when `saveTarget` exists.
2. **Hydration warning** — `formatSavedAt` / `toLocaleString()` may mismatch server vs client in dev.
3. **No focus trap** — dialog has semantics and Escape but not full trap/return focus.
4. **Browser refresh/close** — still loses unsaved edits (deferred by design).
5. **Sign-out / app-shell links** — not guarded (deferred).

None of these block publish architecture planning.

---

## Before publish planning

Sprint 175 should plan publish only — not implement. Prerequisites met:

- Manual save loop verified
- Navigation warning verified on tree links
- Failed save safe during navigation
- Platform dev routes unchanged
- Contact 501 preserved

Optional follow-up (not required before Sprint 175):

- Editor save copy repair sprint for stale panel banners
- Runtime QA expansion if new environments lack auth/DB

---

## Repair sprint criteria (not triggered)

Would recommend repair if: dirty state unreliable, save-and-continue loses edits, failed save navigates, discard writes DB, warning leaks to platform routes, or build fails. None observed.
