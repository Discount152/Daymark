# Draft Save API Architecture Planning

**Sprint 168 — durable planning.** **Sprint 169 — implemented (API scaffold only):** `PUT /api/sites/[siteId]/pages/[pageId]/draft` shipped per [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md). **Sprint 170 — editor save UI wired:** Save draft UI, dirty state, and PUT `fetch` on persisted editor per [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md); `/platform/editor` unchanged; no autosave or publish.

Designs the first authenticated **PageDraft save API** for `/app/sites/[siteId]/editor` — route shape, auth/ownership, request/response contract, validation, dirty-state contract, editor UI boundaries, and deferrals — **before** any save implementation, save button, autosave, or publish. Prerequisites: [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md), [`persisted-editor-route-read-only-scaffold-report.md`](persisted-editor-route-read-only-scaffold-report.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md).

Related: [`app-site-list-scaffold-report.md`](app-site-list-scaffold-report.md), [`first-site-onboarding-scaffold-report.md`](first-site-onboarding-scaffold-report.md), [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Why save now?** | Product loop creates/loads real PageDrafts; hero/page-hero edits are local-only and lost on refresh |
| **Save boundary v1?** | **Route Handler** — `PUT /api/sites/[siteId]/pages/[pageId]/draft` |
| **Why not Server Action v1?** | Explicit HTTP contract, testable, clear authz; Server Actions deferred |
| **Request body?** | `{ pageSchema: PageSchema; clientLastKnownSavedAt?: string }` |
| **Response success?** | `{ status: "saved", pageId, lastSavedAt, updatedByUserId, warnings? }` |
| **Non-owned / missing?** | **404 JSON** — match Sprint 162 `notFound()` (no existence leak) |
| **Unauthenticated?** | **401 JSON** |
| **Validation?** | Shape + `pageSchema.id === pageId` required; content gaps → **warnings** only |
| **DB write?** | **`PageDraft.update`** only — `pageSchema`, `lastSavedAt`, `updatedByUserId` |
| **Dirty state?** | Client: `lastSavedDraftPage` vs `draftPage`; server returns `lastSavedAt` |
| **Conflict v1?** | **`clientLastKnownSavedAt` accepted but not enforced** — 409 deferred to v2 |
| **Autosave?** | **Deferred** — manual save only |
| **Publish?** | **Deferred** — save ≠ publish |
| **`/platform/editor`?** | **No save** — local scaffold forever (or until explicit deprecation) |
| **Save UI?** | Top bar on persisted editor only — **not in Sprint 169 API scaffold** |
| **Sprint 168 implements?** | **No** — planning only |
| **Recommended Sprint 169** | **Draft Save API Scaffold** — PUT route + auth + update; no save button yet |

---

## Official docs checked (Sprint 168)

Summarized from current Next.js App Router, Auth.js, and Prisma documentation:

| Source | Notes |
| ------ | ----- |
| [nextjs.org/docs/app/building-your-application/routing/route-handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) | `route.ts` exports `PUT`; `params` is Promise in App Router; return `Response.json()` |
| [nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations) | Alternative — deferred; less explicit contract for save |
| [authjs.dev/reference/nextjs](https://authjs.dev/reference/nextjs) | `auth()` in Route Handler; `session.user.id` for ownership |
| [prisma.io/docs/orm/prisma-client/queries/crud](https://www.prisma.io/docs/orm/prisma-client/queries/crud) | `pageDraft.update` where `siteId_pageId` unique |
| [prisma.io/docs/orm/prisma-client/working-with-fields/working-with-json-fields](https://www.prisma.io/docs/orm/prisma-client/working-with-fields/working-with-json-fields) | `pageSchema` as `Json`; assign typed object after validation |

**Implementation-relevant notes:**

- Route file: `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`
- Reuse lightweight guards from `persisted-editor-schema-guards.ts` (`parsePageSchemaJson`) for save payload
- No Zod — not in dependencies; keep type guards

---

## 1. Draft save purpose

The live product loop (Sprints 165–167):

```txt
sign in → /app → list/create site → /app/sites/[siteId]/editor → load PageDraft
```

**Gap:** `EditorDraftWorkspace` holds `draftPage` in `useState`. Hero/page-hero text edits update local state via `updateSectionPropPath`. **Refresh loses changes** — nothing writes back to `PageDraft.pageSchema`.

Save closes the loop:

```txt
edit locally → Save draft → PUT API → PageDraft.pageSchema updated → honest saved state
```

**Sprint 168 does not implement save.**

---

## 2. Current state review

| Area | State (verified Sprint 168) |
| ---- | --------------------------- |
| `/app` | Lists owned `Site` rows; links to editor |
| `/app/sites/new` | Creates `Site` + `PageDraft` via `$transaction` |
| `/app/sites/[siteId]/editor` | Loads `Site` + `PageDraft`; read-only load |
| `EditorDraftWorkspace` | Client `draftPage` state; hero/page-hero editable |
| Save API | **None** |
| PageDraft update | **None** in `src/` |
| Save button / autosave | **None** |
| Publish | **None** |
| `/platform/editor` | Public static seed; local edits only |

---

## 3. Save boundary choice

| Option | Pros | Cons | Verdict |
| ------ | ---- | ---- | ------- |
| **Route Handler `PUT`** | Clear HTTP contract; curl/test friendly; matches Sprint 147 | Extra route file | **Chosen v1** |
| Server Action | Colocated with editor page | Opaque; harder to document; couples to RSC | **Defer** |

**Verdict:** **Route Handler** — aligns with [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md) §2.

---

## 4. Save route shape

```http
PUT /api/sites/[siteId]/pages/[pageId]/draft
```

**Planned file (not created in Sprint 168):**

```txt
src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts
```

**Companion (future, not Sprint 169 v1):**

```http
GET /api/sites/[siteId]/pages/[pageId]/draft
```

Load remains via RSC on editor page for now.

---

## 5. Request body shape

```typescript
type SavePageDraftRequest = {
  pageSchema: PageSchema;
  clientLastKnownSavedAt?: string; // ISO8601 — optional; v1 ignored for conflict
};
```

| Rule | Detail |
| ---- | ------ |
| `siteId` / `pageId` | URL params only — not repeated in body |
| Payload | **Full `PageSchema` snapshot** — same shape as `draftPage` in workspace |
| Patches / field ops | **Deferred** |

---

## 6. Response body shape

### Success (200)

```typescript
type SavePageDraftSuccess = {
  status: "saved";
  pageId: string;
  lastSavedAt: string;
  updatedByUserId: string;
  warnings?: DraftValidationWarning[];
};

type DraftValidationWarning = {
  code: string;
  message: string;
  path?: string;
};
```

### Errors

| HTTP | Code | When |
| ---- | ---- | ---- |
| 401 | `unauthenticated` | No session |
| 404 | `not_found` | Site missing, non-owned, PageDraft missing, or page not in site index |
| 400 | `invalid_payload` | Malformed JSON, shape fail, `pageSchema.id !== pageId` |
| 409 | `conflict` | **Deferred v2** — stale `clientLastKnownSavedAt` |
| 500 | `server_error` | Unexpected failure |

**Decision:** Use **404** for non-owner (not 403) — consistent with persisted editor `notFound()` — avoids confirming `siteId` exists to strangers.

---

## 7. Auth / ownership boundary

```txt
1. session = await auth()
2. if !session?.user?.id → 401 { code: "unauthenticated" }
3. site = prisma.site.findFirst({ where: { id: siteId, ownerUserId: session.user.id } })
4. if !site → 404 { code: "not_found" }
5. draft = prisma.pageDraft.findUnique({ where: { siteId_pageId: { siteId, pageId } } })
6. if !draft → 404 { code: "not_found" }
7. validate pageSchema → update draft
```

| Rule | Detail |
| ---- | ------ |
| `ownerUserId` source | **`session.user.id` only** |
| Client trust | Never accept user id from body |
| `siteId` in URL | **Not authorization** — ownership check required |

---

## 8. Page belongs to site boundary

| Check | Required |
| ----- | -------- |
| `Site` owned by session user | Yes |
| `PageDraft` exists for `(siteId, pageId)` | Yes — update target |
| `pageId` in `site.siteSchema.pages[].id` | Yes — validate stub list |

If stub list and draft disagree (corruption), **stub list is source of truth** for page membership; log server-side.

---

## 9. PageSchema payload validation

Reuse / extend `parsePageSchemaJson` from `persisted-editor-schema-guards.ts`:

| Check | Fail save? |
| ----- | ---------- |
| Valid JSON object | Yes — 400 |
| `pageSchema.id === pageId` (URL) | Yes — 400 |
| `sections` is array | Yes — 400 |
| Each section has `id`, `type`, `props` object | Yes — 400 |
| `layout` if present | Parse or warn — do not crash |

No new validation dependencies.

---

## 10. Draft content validation

| Content issue | v1 behavior |
| ------------- | ----------- |
| Empty hero title | **Warning** — save allowed |
| Empty description | **Warning** |
| Unknown section type | **Warning** — renderer may fallback |
| Layout integrity issues | **Warning** |

**Publish** (future) will be stricter. **Save** is permissive + warnings.

---

## 11. Database update boundary

```typescript
await prisma.pageDraft.update({
  where: { siteId_pageId: { siteId, pageId } },
  data: {
    pageSchema: validatedPageSchema,
    lastSavedAt: new Date(),
    updatedByUserId: session.user.id,
  },
});
```

| Field | Updated? |
| ----- | -------- |
| `pageSchema` | Yes |
| `lastSavedAt` | Yes |
| `updatedByUserId` | Yes |
| `updatedAt` | Prisma automatic |
| `Site` row | **No** in v1 |
| `Site.siteSchema` stubs | **No** in v1 — page title/slug in draft only |

**No** `upsert` on save — PageDraft must exist (created by onboarding). Missing draft → 404.

---

## 12. Dirty state boundary

### Today

- `draftPage` in `useState`
- Remount on page/section change (`key` on workspace)
- No `lastSavedDraftPage`, no dirty flag

### Future (client — Sprint 170+ UI)

```txt
On load:
  lastSavedDraftPage = clone(loaded pageSchema)
  draftPage = clone(lastSavedDraftPage)

On edit:
  isDirty = !deepEqual(draftPage, lastSavedDraftPage)

On successful save:
  lastSavedDraftPage = clone(saved pageSchema)
  lastSavedAt = response.lastSavedAt
  isDirty = false
```

| State | Future field |
| ----- | ------------ |
| Saving | `isSaving` |
| Error | `saveError` |
| Last saved | `lastSavedAt` from server |

Compare dirty **client-side** — server does not compute dirty.

---

## 13. Editor UI save boundary

| Surface | Save UI |
| ------- | ------- |
| `/app/sites/[siteId]/editor` | **Future** — Save draft button in top bar (Sprint 170+) |
| `/platform/editor` | **Never** in v1 |

**Sprint 169** implements API only — **no save button** yet.

Implementation note: `ReadOnlyEditorShell` top bar may gain optional `onSave` / save slot prop in Sprint 170 — not planned in Sprint 168 source changes.

---

## 14. Save button copy / honesty

| State | Copy |
| ----- | ---- |
| Dirty | "Unsaved changes" |
| Saving | "Saving…" |
| Success | "Draft saved" / "Saved at {time}" |
| Failure | "Save failed — local edits kept" |

**Forbidden until real save works:**

- "Published" / "Live" / "Synced" / "Autosaved"

Persisted editor top bar today says "Not saved to database" — update when save ships.

---

## 15. Error handling boundary

| Failure | Client behavior |
| ------- | --------------- |
| Network / 500 | Keep `draftPage`; show error; remain dirty |
| 400 validation | Keep local draft; show errors |
| 401 | Redirect to sign-in or show re-auth |
| 404 | Show error — site/page gone; do not silently discard without message |

**Never** discard local `draftPage` on save failure.

---

## 16. Conflict / stale draft boundary

| Strategy | v1 |
| -------- | -- |
| Accept `clientLastKnownSavedAt` in body | Yes — store for future |
| Compare to server `lastSavedAt` → 409 | **Deferred v2** |
| Last-write-wins | **v1 default** — single owner, manual save |

**Verdict:** Document optional field; **implement last-write-wins in Sprint 169**; add 409 in later sprint if needed.

---

## 17. Autosave boundary

- **Manual save only** for v1
- No interval save, no debounced PUT, no `beforeunload` auto-save in v1 planning

---

## 18. Publish boundary

| Concern | Boundary |
| ------- | -------- |
| Save draft | Updates `PageDraft.pageSchema` |
| Publish | **Separate** — `PublishedSnapshot` deferred |
| Route generation | **Deferred** |
| Public site output | **Deferred** |

Save does not change `Site.status` beyond remaining `DRAFT`.

---

## 19. Security / privacy boundary

| Topic | Rule |
| ----- | ---- |
| Authorization | Server ownership check every write |
| `siteId` / `pageId` | Not proof of access |
| Secrets | Session cookie only — no tokens in body |
| Draft privacy | Owner-only; no public read API in v1 |
| Logging | Avoid logging full `pageSchema` in production |

---

## 20. `/platform/editor` boundary

| Rule | Detail |
| ---- | ------ |
| Auth | **None** |
| Save API calls | **None** |
| Save button | **None** |
| Data | Static seeds only |

Platform editor remains the public dev scaffold.

---

## 21. First implementation scope preview

### Sprint 169 (recommended) — Draft Save API Scaffold

| In scope | Out of scope |
| -------- | ------------ |
| `PUT .../draft` route | Save button in UI |
| `auth()` + ownership | Autosave |
| `parsePageSchemaJson` validation | Publish |
| `pageDraft.update` | 409 conflict enforcement |
| JSON success/error responses | `GET` load API (editor uses RSC) |
| Warnings for soft content issues | Site row update |

### Sprint 170 (following) — Editor Save UI Scaffold

| In scope | Out of scope |
| -------- | ------------ |
| Save draft button on persisted editor | Autosave |
| `fetch` PUT from client island | Publish |
| Dirty state + save status copy | Conflict UI |

---

## 22. Deferrals

| Item | Status |
| ---- | ------ |
| Save API implementation | Sprint 169 |
| Save button / dirty UI | Sprint 170 |
| Autosave | Deferred |
| Publish | Deferred |
| Version history | Deferred |
| Undo/redo | Deferred |
| Collaboration | Deferred |
| 409 conflict UI | Deferred v2 |
| GET draft API | Deferred — RSC load sufficient |
| Section patches | Deferred |
| Zod / validation framework | Deferred |
| Site `updatedAt` bump on save | Deferred |
| Route generation | Deferred |
| CMS/admin/ecommerce | Deferred |
| DnD | Deferred |

---

## Save flow (target)

```txt
Sprint 168  planning (this doc)
Sprint 169  PUT API scaffold
Sprint 170  editor save UI + dirty state
Sprint 171+ publish planning / implementation
```

---

*Sprint 168 — planning only. No save API, save button, autosave, publish, or PageDraft writes.*
