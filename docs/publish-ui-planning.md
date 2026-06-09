# Publish UI Planning

**Sprint 186 — durable planning; Sprint 187 — scaffold shipped.** Designs and implements how the **persisted editor** exposes publishing. Evidence: [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md).

**Product naming context:** Atlas = umbrella; AtlasFront = framework/developer layer; **Daymark** = temporary placeholder for the self-service builder/product layer (not final branding).

Prerequisites: [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md), [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md).

Related: [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md), [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md), [`unsaved-navigation-warning-scaffold-report.md`](unsaved-navigation-warning-scaffold-report.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **First publish control placement?** | **Persisted editor** (`/app/sites/[siteId]/editor`) — status/save region near existing **Save draft** controls |
| **Preview route publish button?** | **No** — preview stays read-only; link back to editor only |
| **`/app` site list status in v1?** | **No** — defer badges until after editor publish UI scaffold + review |
| **v1 button label?** | **`Publish snapshot`** |
| **Dirty editor + publish?** | **Block publish while dirty** — owner must **Save draft** first |
| **API called?** | `POST /api/sites/[siteId]/publish` — saved DB state only; no request body |
| **After success?** | Success banner + link to **`/app/sites/[siteId]/published-preview`** — private, not live |
| **Public/live copy?** | **Forbidden** until public routes exist |
| **`Site.status = PUBLISHED` meaning?** | At least one snapshot exists — **not** “site is publicly live” |
| **Sprint 186 implements?** | **No** — planning only |
| **Sprint 187 implements?** | **Yes** — `EditorPublishControl` in persisted editor |
| **Sprint 188 review?** | **Yes** — [`publish-ui-review-report.md`](publish-ui-review-report.md); healthy enough to build on |
| **Sprint 189 public routes?** | **Planned** — [`public-route-model-planning.md`](public-route-model-planning.md) |
| **Recommended Sprint 190** | **Site Slug Data Model Scaffold** |

---

## 1. Purpose

Owners can save drafts and call the publish API manually, but **no editor control exposes publishing**. Sprint 184–185 shipped and reviewed a **private owner preview** of the latest `PublishedSnapshot`. Sprint 186 plans the **honest publish UI** that connects editor → API → preview **without** implying a public website.

```txt
sign in → edit → save draft → [future: Publish snapshot] → private owner preview → (later) public routes
```

**Critical distinction (carry everywhere):**

| State | Meaning for UI copy |
| ----- | ------------------- |
| `PublishedSnapshot` row created | “Published snapshot created” — success |
| `Site.status = PUBLISHED` | Snapshot exists — show “Published snapshot exists” internally; **not** “Live” |
| Owner preview route | Private view of latest snapshot |
| Public website | Anonymous slug/domain URLs — **deferred** |

---

## 2. Current publish foundation baseline (Sprint 186)

| Piece | Status |
| ----- | ------ |
| `PublishedSnapshot` model + helpers | Shipped (Sprint 176) |
| `validatePublishReadiness()` + 11 Vitest tests | Shipped (Sprints 178, 182) |
| `POST /api/sites/[siteId]/publish` | Shipped (Sprint 180); reviewed (Sprint 181) |
| Owner preview `/app/sites/[siteId]/published-preview` | Shipped (Sprint 184); reviewed (Sprint 185) |
| Persisted editor + Save draft + unsaved nav warning | Shipped (Sprints 165–173) |
| Publish UI / button | **Does not exist** |
| Public routes / `Site.slug` | **Do not exist** |

Publish API contract (unchanged by UI planning):

- **401** `unauthenticated`
- **404** `not_found` (non-owned/missing site)
- **422** `validation_failed` + `issues[]`
- **200** `status: published` + `snapshotId`, `publishedAt`, `warnings[]`
- **500** `server_error`

API reads **saved** `Site` + `PageDraft` rows only — no client payload.

---

## 3. Publish UI placement

### Recommended v1 — primary control in persisted editor

**Surface:** `/app/sites/[siteId]/editor` only.

**Location:** Adjacent to existing **Draft save** block in `EditorDraftSaveControls` / editor builder panel header region (`editor-draft-workspace.tsx`). Conceptually a **“Publishing”** strip below or beside **“Draft save”**:

```txt
┌ Draft save ──────────────── [Save draft] ┐
│ Unsaved changes / Draft saved · time      │
└──────────────────────────────────────────┘
┌ Publishing ───────────── [Publish snapshot] ┐
│ Never published / Last published · time   │
└───────────────────────────────────────────┘
```

**Why editor first:**

- Publish is the natural “I’m done editing saved state” action beside Save draft.
- API publishes **saved DB drafts** — same mental model as save.
- Owner preview is the post-publish destination — editor already links to editing flow.

### Surfaces that must **not** get publish v1

| Surface | v1 behavior |
| ------- | ----------- |
| `/app/sites/[siteId]/published-preview` | **No publish button** — read-only; “Back to editor” only (already shipped) |
| `/app` site list | **No publish status badges** in first scaffold — defer |
| `/platform/editor` | Unchanged — no save, no publish |
| Future site settings | Deferred |

### `/app` site list (deferred)

Possible **later** sprint: badge per site — `Draft` / `Published snapshot` / `Unpublished changes`. Not part of Sprint 187 scaffold unless explicitly split.

---

## 4. Publish button copy

### Recommended v1 label: **Publish snapshot**

| Candidate | Verdict |
| --------- | ------- |
| **Publish snapshot** | **Chosen** — explicit; matches `PublishedSnapshot`; does not imply public live site |
| Publish draft | Acceptable but blurs “draft” vs “snapshot” for lay users |
| Create published snapshot | Accurate but long for a button |
| Update published snapshot | Good for re-publish helper text; optional subtitle, not primary button |
| **Publish** alone | **Avoid v1** — too easy to read as “go live” |

### Forbidden until public routes exist

Go live · Launch site · Make public · View live site · Share public site · Your site is online

### Re-publish

Same button label **`Publish snapshot`** for first and subsequent publishes. Helper line: “Creates a new published snapshot from your saved drafts.” Re-publish **appends** history; UI must not imply overwrite-in-place.

---

## 5. Status copy

### Editor publishing status strip (planned)

| State | Owner-facing copy (examples) |
| ----- | ------------------------------ |
| Never published | “No published snapshot yet.” |
| Published snapshot exists | “Published snapshot exists.” |
| Last published | “Last published: {date}” — from latest `PublishedSnapshot.publishedAt` or last success response |
| Unpublished draft changes | “Saved draft differs from latest published snapshot.” (future enhancement — requires comparing draft `updatedAt` vs `sourceDraftUpdatedAt`; **defer** strict detection in v1 scaffold if costly) |
| Publish blocked (dirty) | “Save your draft before publishing.” |
| Publish blocked (validation) | “Fix publish issues below.” |
| Publishing in progress | “Publishing snapshot…” |
| Published with warnings | “Published snapshot created with warnings.” |

### `Site.status = PUBLISHED`

Internal/owner copy may say **“Published snapshot exists.”** Must **not** say Live, Public, Online, or Synced.

### Avoid

Live · Public · Online · Autosaved (for publish context) · Synced

---

## 6. Publish validation UI

### Blockers — HTTP 422

Response shape:

```json
{
  "status": "validation_failed",
  "canPublish": false,
  "issues": [ { "severity": "blocker", "code": "...", "message": "...", "pageId": "...", "sectionId": "..." } ]
}
```

**Planned UI:**

- Inline **publish issues panel** below publish button (not modal for v1).
- Group by `pageId` / `sectionId` when present; flat list fallback.
- Tone: **content guidance** — “Add a headline to your hero section” — not “System failure.”
- **Do not** navigate to preview on failure.
- **Preserve** editor draft state and dirty flag.

Reuse issue `code` / `message` from API; optional future mapping to friendlier labels.

### Warnings — HTTP 200 with `warnings[]`

- Show **non-blocking** list after success (e.g. orphan draft warning from Sprint 180A).
- Do not hide warnings behind success-only toast.
- Still offer **View private published preview** link.

---

## 7. Successful publish UI

### Recommended flow

1. Owner clicks **Publish snapshot** (enabled only when clean + not dirty + not already publishing).
2. `POST /api/sites/[siteId]/publish` — no body.
3. On **200**:
   - Banner: **“Published snapshot created.”**
   - Subtext: **“This is a private snapshot, not a public website.”**
   - Link: **View private published preview** → `/app/sites/[siteId]/published-preview`
   - Show `warnings` if any.
   - Update local **last published** display from `publishedAt`.
4. **Do not** show public URL, share, or “site is live.”

### Optional v1 enhancements (scaffold may defer)

- Refresh server component props for `Site.status` (may need `router.refresh()`).
- Query latest snapshot timestamp on editor load in a follow-up sprint.

---

## 8. Dirty / unsaved editor state

### Decision: **Option A — Block publish while dirty**

When `isDirty === true`:

- **Disable** publish button (or show blocked state with same effect).
- Message: **“Save your draft before publishing.”**

**Rejected for v1:**

| Option | Why not v1 |
| ------ | ---------- |
| B — Save then publish | Combines two failure domains; save errors mid-publish confuse owners |
| C — Publish last saved with warning | Easy to misread; unsaved work silently excluded |

**Rationale:** API reads DB only; dirty state is explicitly **not** in DB. Blocking aligns with save-first discipline and existing unsaved-navigation warning patterns.

**Interaction with `isSaving`:** Publish disabled while `isSaving` or `isPublishing`.

---

## 9. Loading / disabled states

| State | Publish button | Notes |
| ----- | -------------- | ----- |
| `isDirty` | Disabled | “Save your draft before publishing.” |
| `isSaving` | Disabled | Wait for save to finish |
| `isPublishing` | Disabled + loading label | “Publishing snapshot…” |
| Clean + saved | Enabled | |
| No save target for page | Enabled if site-level publish still valid | Publish is site-level; hero save target absence does not block site publish if other pages valid |
| Recent success | Enabled | Re-publish allowed; guard double-submit |

**Double-click / duplicate requests:** Disable button for duration of in-flight `POST`; ignore duplicate clicks. Re-publish intentionally creates **new** snapshot — UI prevents accidental double-tap, not intentional second publish.

---

## 10. Error states

| HTTP | UI behavior |
| ---- | ----------- |
| **401** | Redirect/sign-in per app auth pattern |
| **404** | Generic “Site not found.” — no ownership leak |
| **422** | Show validation issues panel; no success state |
| **500** | “Unable to publish right now. Try again.” — retry-safe; **do not** claim snapshot created |
| **Network** | Same as 500 — offline-safe copy |

Failed publish must leave editor drafts unchanged.

---

## 11. Relationship to owner preview

| Rule | Detail |
| ---- | ------ |
| Post-success link | **View private published preview** → `/app/sites/[siteId]/published-preview` |
| Preview route | **No publish button** — keeps preview read-only and honest |
| Copy | “Private owner preview” — never “live site” |
| No public URL | No share, no slug, no domain |

Optional editor link (always available after first publish): **Open published preview** in publishing strip when `PublishedSnapshot` exists.

---

## 12. Relationship to public routes

Publish UI v1 must **not** depend on:

- `Site.slug`
- Public `/sites/*` routes
- Route generation
- SEO / sitemap automation
- Custom domains
- Analytics

When public routes ship (later sprint), copy may evolve from **“Published snapshot created”** to stronger launch language — **only after** anonymous output exists.

---

## 13. Relationship to app site list

**v1 scaffold:** No changes to `/app` site list cards.

**Later:** Optional status badge sprint — `Draft` / `Published snapshot` / `Unpublished changes` — separate from Sprint 187 unless bundled intentionally.

---

## 14. Sprint 185 caveat decision

Sprint 185 noted a **signed-in browser spot-check** of preview shell/nav/empty state before publish UI.

**Decision:** Require that spot-check in **Sprint 187 preflight** (not a separate sprint). Sprint 185 already runtime-verified auth redirect, draft divergence, resolver, and page selection. Remaining gap is signed-in shell UX — low risk if preflight checklist is explicit.

**Sprint 187 preflight checklist (planned):**

1. Sign in → open owned site with snapshot → preview shell + nav + last published visible.
2. Sign in → owned site without snapshot → empty state, no publish on preview.
3. Confirm no public/live copy on preview or planned publish UI mock.

If preflight fails, stop and open **Publish UI Repair** or **Owner Preview Repair** before wiring publish.

---

## 15. Explicit deferrals

Do not plan or implement in publish UI v1:

- Public routes, `Site.slug`, route generation, custom domains, SEO/sitemap
- Publish from preview route or `/app` list
- Unpublish, rollback/version picker, snapshot retention policy
- Scheduled publishing, team permissions, billing limits
- Autosave, `beforeunload`, sign-out intercept
- App-wide publish dashboard
- Save-then-publish combo, publish-while-dirty
- New editable sections, layout/style editing, drag/drop
- Contact provider wiring
- “Go live” / “Launch” / public URL / share copy

---

## 16. Recommended architecture (v1)

```txt
Persisted editor (/app/sites/[siteId]/editor)
  └─ Publishing strip (new, client component)
       ├─ Publish snapshot button
       │    └─ disabled when: isDirty | isSaving | isPublishing
       ├─ Status: never published | last published
       ├─ Issues panel (422)
       ├─ Success banner + warnings (200)
       └─ Link → /app/sites/[siteId]/published-preview

POST /api/sites/[siteId]/publish  (existing — no changes required for v1 UI)
```

**Module placement (future implementation hint — not Sprint 186):**

- `src/platform/editor/publishing/` or extend `editor-draft-workspace.tsx` with `EditorPublishControls` sibling to `EditorDraftSaveControls`.
- Persisted editor page only — pass `siteId` + optional `lastPublishedAt` from server loader later.

---

## 17. Recommended next sprint

**Sprint 187 — Publish UI Scaffold**

Implement editor publish control per this plan: honest copy, dirty-block, validation panel, success link to private preview. **Preflight:** Sprint 185 browser spot-check.

**Then:** Sprint 188 — Publish UI Review.

**Not yet:** Public route model planning, `Site.slug`, public renderer.

---

*Planning doc version: Sprint 186. Evidence: [`publish-ui-planning-report.md`](publish-ui-planning-report.md).*
