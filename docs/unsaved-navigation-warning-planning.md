# Unsaved Navigation Warning Architecture Planning

**Sprint 172 — durable planning.** Designs how AtlasFront warns persisted-editor users before losing unsaved hero/page-hero changes during in-app navigation — without autosave, publish, `beforeunload`, or fake saved state. Prerequisites: [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md), [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md).

Related: [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md), [`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Problem?** | Local `draftPage` edits lost when URL navigation remounts `EditorDraftWorkspace` before save |
| **v1 warning scope?** | **Persisted editor tree page + section links** when `saveTarget` + `isDirty` |
| **v1 UX?** | **Confirmation dialog** — Save draft / Discard changes / Stay here |
| **Save then navigate?** | **Yes** — reuse existing PUT; navigate only on success |
| **Discard?** | Reset `draftPage` from `lastSavedDraftPage`; navigate; **no DB delete** |
| **Stay?** | Close dialog; keep dirty state; no navigation |
| **Link interception?** | Client-side click handler on tree links when dirty; store `pendingHref` |
| **beforeunload?** | **Deferred** — browser refresh/close warning not v1 |
| **Sign-out warning?** | **Deferred** — no sign-out in persisted editor UI yet; plan when app shell nav added |
| **`/platform/editor`?** | **No warning** — local-only scaffold |
| **Server route?** | **Stay server** — auth/load on RSC; warning logic client-only in shell/workspace |
| **Sprint 172 implements?** | **No** — planning only |
| **Sprint 173 implements?** | **Yes** — see [`unsaved-navigation-warning-scaffold-report.md`](unsaved-navigation-warning-scaffold-report.md) |
| **Recommended Sprint 174** | **Editor Save And Navigation Safety Review** |

---

## Official docs checked (Sprint 172)

| Source | Notes |
| ------ | ----- |
| [nextjs.org/docs/app/building-your-application/routing/linking-and-navigating](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating) | `<Link>` client-side transitions; intercept via `onClick` + `preventDefault` + `router.push` after confirm |
| [nextjs.org/docs/app/api-reference/components/link](https://nextjs.org/docs/app/api-reference/components/link) | `Link` is client component; can wrap or replace with button-styled anchor |
| React client state | `isDirty` lives in `EditorDraftWorkspace`; navigation guard needs lifted state or small client context |
| MDN `beforeunload` | Inconsistent UX; mobile limited; defer v1 |

---

## 1. Unsaved navigation problem

Sprint 171 verified save → refresh works. **Gap:** navigation inside the editor can discard local edits silently.

| Trigger | Current behavior |
| ------- | ---------------- |
| **Change page** (tree `?page=` link) | Full RSC navigation; `EditorDraftWorkspace` remounts with server `initialPage`; local `draftPage` lost |
| **Change section** (tree `?section=` link) | `draftWorkspaceKey` changes (`page.id-sectionId`); workspace remounts; unsaved edits on current page lost |
| **Leave editor** (`/app`, browser back) | No warning; unsaved edits lost |
| **Sign out** (`/app` form only today) | No warning from editor; user not on editor when signing out from `/app` |
| **Browser refresh/close** | May prompt only if `beforeunload` added — **not planned v1** |
| **Manual URL edit** | Same as navigation; no warning |

Copy already honest in `PERSISTED_EDITABLE_DRAFT_RESET_NOTICE` — but users still lose work without a blocking choice.

---

## 2. Current save state model

From `EditorDraftWorkspace` (Sprint 170):

| State | Role |
| ----- | ---- |
| `draftPage` | Live edited `PageSchema` |
| `lastSavedDraftPage` | Baseline after load or successful save |
| `isDirty` | `JSON.stringify(draftPage) !== JSON.stringify(lastSavedDraftPage)` |
| `isSaving` | PUT in flight |
| `saveError` | Last save failure message |
| `lastSavedAt` | Server timestamp; sent as `clientLastKnownSavedAt` |
| `saveWarnings` | API content warnings |

Warning decisions use **`saveTarget && isDirty && !isSaving`** — do not warn when clean, saving, or no save capability.

---

## 3. Navigation surfaces

| Surface | Location | Link type | v1 scope |
| ------- | -------- | --------- | -------- |
| **Page links** | `EditorLayoutTree` | `buildEditorPageHref(basePath, site, pageId)` | **Yes** (persisted editor only) |
| **Section links** | `EditorLayoutTree` | `buildEditorSectionHref(...)` | **Yes** (persisted editor only) |
| **`/app` link** | Not in editor shell today | N/A | Defer — no in-editor app nav yet |
| **`/app/sites/new`** | Not in editor | N/A | Defer |
| **Sign-out** | `/app` and `/sign-in` only | Server Action | Defer until editor/app shell exposes sign-out |
| **Marketing header links** | Site chrome in preview | External/static | Defer — out of editor tree |
| **Browser refresh/close** | — | `beforeunload` | Defer |
| **Manual URL** | Address bar | — | Defer |

Tree links are real Next.js `<Link>` components in `editor-layout-tree.tsx` — immediate client navigation when not intercepted.

---

## 4. Warning scope (v1)

**Cover:**

- Persisted editor (`saveTarget` present) tree **page** and **section** navigation when `isDirty`.

**Defer:**

- `beforeunload` (refresh/close/tab close)
- App-wide links from editor chrome (none exist yet)
- Sign-out from editor (no sign-out control on editor route)
- `/platform/editor` and `/platform/schema-demo`

**Justification:** Tree navigation is the highest-frequency accidental loss path during editing; smallest surface area; reuses existing save API and dirty state.

---

## 5. Warning UX model

**Recommended v1:** Modal/dialog (or focused inline panel) with three explicit actions:

```txt
You have unsaved changes.
Save before leaving?

[Save draft and continue]  [Discard changes]  [Stay here]
```

| Action | Behavior |
| ------ | -------- |
| **Save draft and continue** | Call existing save handler; on success → navigate to `pendingHref` |
| **Discard changes** | `setDraftPage(clone(lastSavedDraftPage))`; clear dirty; navigate |
| **Stay here** | Clear `pendingHref`; close dialog |

Do **not** disable entire tree when dirty — use intercept-on-click instead (clearer than grayed links).

Alternative rejected for v1: disabled links only — poor discoverability.

---

## 6. Save before navigate

Flow:

```txt
user clicks tree link while dirty
→ preventDefault on Link
→ pendingHref = link.href
→ show warning UI
→ user chooses Save draft and continue
→ await PUT (existing handleSaveDraft logic)
→ on 200: navigate(pendingHref)
→ on failure: stay, show saveError, keep dialog open or close with error visible
```

Edge cases:

- Double-click save: guard with `isSaving`
- Save succeeds but navigation fails: rare; user can click link again (clean state)

---

## 7. Discard behavior

```txt
setDraftPage(structuredClone(lastSavedDraftPage))
setSaveError(null)
setSaveWarnings([])
navigate(pendingHref)
```

- **Does not** call DELETE or revert DB
- **Does not** write to server
- Preview returns to last saved baseline locally, then navigation loads target page from server

---

## 8. Stay behavior

- Close warning UI
- `pendingHref = null`
- Keep `draftPage` and `isDirty` unchanged
- User continues editing

---

## 9. Page/section link interception boundary

**Problem:** `EditorLayoutTree` is server-renderable; `isDirty` is client-only in `EditorDraftWorkspace`.

**Recommended approach (Sprint 173):**

1. Introduce thin **client wrapper** `EditorDirtyNavigationProvider` (or lift shell client split) scoped to persisted editor when `saveTarget` exists.
2. Lift `isDirty`, save handler, and discard reset to provider **or** pass callbacks from workspace up via ref/callback registration.
3. Replace tree `<Link onClick>` when dirty:

```tsx
onClick={(e) => {
  if (!isDirty) return;
  e.preventDefault();
  setPendingHref(href);
  setWarningOpen(true);
}}
```

4. On clean navigation, default `<Link>` behavior unchanged.

**Risks:**

- State lift adds coupling between workspace and tree — mitigate with single provider at shell level
- Section change remounts workspace even on same page — warning still needed for section links if edits are page-level (they are — `draftPage` is whole page)
- Must not intercept when `!saveTarget` (platform editor)

---

## 10. Server / client boundary

| Piece | Stay |
| ----- | ---- |
| `/app/sites/[siteId]/editor/page.tsx` | **Server** — `requireSiteOwner`, `resolvePersistedEditorPagePreview` |
| `ReadOnlyEditorShell` | **Split or client wrapper** — only navigation-warning slice becomes client |
| `EditorLayoutTree` | **Client when** interception enabled; or pass `linkComponent` render prop |
| `EditorDraftWorkspace` | **Client** — already; owns dirty state |

Do **not** convert full editor route to client component.

---

## 11. `/platform/editor` boundary

- No `saveTarget` → no interception props → plain `<Link>` navigation
- Local edits remain intentionally ephemeral
- No warning UI

---

## 12. Browser refresh / beforeunload boundary

**Defer `beforeunload` for v1.**

Reasons:

- Inconsistent browser UX; often ignored or overly aggressive
- Does not help in-app Next.js client transitions (main loss path)
- Can add Sprint 175+ after tree warning proven

If added later: only when `saveTarget && isDirty`; honest generic message; never claim "autosaved".

---

## 13. Sign-out boundary

Today sign-out exists on `/app` and `/sign-in`, not on persisted editor.

**Plan:** When app shell adds sign-out or "Back to sites" inside editor, apply same warning pattern with `pendingAction: "sign-out"`.

**Sprint 173:** Sign-out warning **out of scope** unless trivial to hook — defer.

---

## 14. Failed save during navigation

```txt
Save draft and continue fails
→ do not router.push(pendingHref)
→ keep isDirty true
→ show "Save failed — local edits kept."
→ user may Stay, retry save, or Discard
```

Never navigate after failed save. Never show "Draft saved" on failure.

---

## 15. Copy / honesty boundary

| Context | Copy |
| ------- | ---- |
| Warning title | You have unsaved changes. |
| Warning body | Save before leaving? |
| Primary | Save draft and continue |
| Secondary destructive | Discard changes |
| Cancel | Stay here |
| Save failure | Save failed — local edits kept. |

Forbidden: Published, Live, Synced, Autosaved.

**Follow-up (non-blocking):** Align `EditableHeroSectionPanel` static banners with persisted save reality — separate copy-repair sprint optional.

---

## 16. Accessibility boundary

Future dialog:

- `role="dialog"` + `aria-modal="true"`
- `aria-labelledby` for title
- Focus trap while open
- Return focus to triggering link on Stay
- Keyboard: Escape → Stay (or explicit only — prefer explicit buttons)
- Button labels match visible text

---

## 17. Testing plan (Sprint 173+)

| Test | Expected |
| ---- | -------- |
| Clean + page link | Navigate immediately; no dialog |
| Dirty + page link | Dialog; Stay keeps edits |
| Dirty + Save and continue | Saves; navigates; clean on new page |
| Dirty + Discard | Reverts local; navigates |
| Dirty + section link | Same as page link |
| Save fails during navigate | Stays; dirty; error shown |
| `/platform/editor` dirty + link | No dialog; edits lost (unchanged) |
| Schema demo | No dialog |

---

## 18. Implementation scope preview (Sprint 173)

**AtlasFront Sprint 173 — Unsaved Navigation Warning Scaffold**

Likely files:

- `src/platform/editor/editing/editor-dirty-navigation.tsx` (provider + dialog) — optional name
- `src/platform/editor/layout-tree/editor-layout-tree.tsx` — optional `onNavigateAttempt` / dirty props
- `src/platform/editor/read-only-editor-shell.tsx` — wire provider when `saveTarget`
- `src/platform/editor/editing/editor-draft-workspace.tsx` — expose dirty/save/discard to provider

Out of scope Sprint 173:

- `beforeunload`
- Sign-out intercept
- Autosave
- Publish
- App shell nav links

---

## 19. Deferrals

- Browser refresh/close (`beforeunload`)
- Multi-page unsaved buffer (track dirty per pageId)
- Autosave
- 409 conflict UI
- Publish / route generation
- Version history / undo-redo
- App-wide navigation shell (`/app` header in editor)
- New editable section types
- Marketing header link warnings

---

## Sprint flow

```txt
Sprint 170 — save UI + dirty state
Sprint 171 — save flow verified
Sprint 172 — unsaved navigation warning planning (this doc)
Sprint 173 — unsaved navigation warning scaffold (planned)
```

*Sprint 172 — planning only. No warning UI, route blocking, beforeunload, autosave, or publish.*
