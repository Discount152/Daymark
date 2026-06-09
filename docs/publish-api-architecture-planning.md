# Publish API Architecture Planning

**Sprint 179 — durable planning.** Defines how a future owner-only publish API will authenticate, load saved DB state, call `validatePublishReadiness()`, and transactionally write `PublishedSnapshot` rows. **No implementation in Sprint 179.**

Prerequisites: [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md), [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md), [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md).

Related: [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Future route?** | `POST /api/sites/[siteId]/publish` (plan only) |
| **Auth?** | `auth()` → `session.user.id` required |
| **Ownership?** | Load `Site` where `id === siteId && ownerUserId === session.user.id` — else **404** (match draft save) |
| **Request body?** | **Empty `{}` or no body** — publish reads DB only |
| **Validation?** | `validatePublishReadiness()` before any write |
| **Blockers?** | **422** `validation_failed` — no snapshot write |
| **Warnings?** | Allow publish; return on success response |
| **Transaction?** | **`prisma.$transaction`** — create snapshot + set `Site.status = PUBLISHED` |
| **Re-publish?** | New snapshot row each time; latest by `publishedAt` |
| **`sourceDraftUpdatedAt`?** | `max(PageDraft.updatedAt)` at publish time |
| **Sprint 179** | Planning only ✅ |
| **Sprint 180** | **Publish API Scaffold** — shipped ([`publish-api-scaffold-report.md`](publish-api-scaffold-report.md)) |
| **Recommended Sprint 181** | **Publish API Review** |

---

## 1. Purpose

Sprint 178 built the inspection booth (`validatePublishReadiness`). Sprint 179 designs the **publish gate** — how a future API safely moves validated saved drafts into `PublishedSnapshot` storage.

```txt
POST /api/sites/[siteId]/publish
→ auth + ownership
→ load Site + PageDraft[] from DB
→ validatePublishReadiness()
→ if blockers: 422, no write
→ if pass: transaction → PublishedSnapshot + Site.status = PUBLISHED
```

---

## 2. Current foundation (verified Sprint 179)

| Piece | Status |
| ----- | ------ |
| `PublishedSnapshot` model + migration | Exists — no rows |
| `SiteStatus.PUBLISHED` | Enum exists — no transitions yet |
| `src/platform/publishing/` payload helpers | `createPublishedSnapshotPayload`, etc. |
| `validatePublishReadiness()` | Shipped Sprint 178 |
| Publish API | **Shipped Sprint 180** — no button/public routes |

### Reference API pattern

`PUT /api/sites/[siteId]/pages/[pageId]/draft` — auth, 404 for non-owned, JSON errors, Prisma writes. Publish API should mirror this style.

---

## 3. API route boundary

### Route (plan only)

```txt
POST /api/sites/[siteId]/publish
```

**File (future):** `src/app/api/sites/[siteId]/publish/route.ts`

### Why POST

Publishing is an intentional, state-changing action that creates a new `PublishedSnapshot`. Not idempotent in v1 (each call may create a new row). POST matches semantic intent.

**Implemented Sprint 180:** `src/app/api/sites/[siteId]/publish/route.ts`

---

## 4. Auth and ownership

```txt
const session = await auth();
if (!session?.user?.id) → 401 unauthenticated

const site = await prisma.site.findFirst({
  where: { id: siteId, ownerUserId: session.user.id },
  ...
});
if (!site) → 404 not_found (no existence leak)
```

| Rule | v1 |
| ---- | -- |
| Anonymous publish | Forbidden |
| Non-owned site | **404** (match draft save) |
| `/platform/editor` | Cannot call API (no site context; no save/publish wiring) |
| `/platform/schema-demo` | Cannot call API |
| Team/workspace roles | Deferred |

---

## 5. Database loading

### Required loads

```txt
Site (id, ownerUserId, status, homePageId, siteSchema)
PageDraft[] where siteId = site.id (pageId, pageSchema, updatedAt)
```

### Rules

- **Saved DB state only** — no client `pageSchema` payload
- **No unsaved editor state** — client cannot publish local dirty edits without saving first
- Request body: `{}` or omitted

### Optional (deferred v1)

- Latest `PublishedSnapshot` — for future "unchanged re-publish" or response metadata; not required for v1 scaffold

### PageDraft ordering

Load all drafts; pass to validator as:

```ts
pageDrafts: drafts.map((d) => ({
  pageId: d.pageId,
  pageSchema: d.pageSchema,
  updatedAt: d.updatedAt,
}))
```

---

## 6. Validation call

After ownership passes, before any write:

```ts
import { validatePublishReadiness } from "@/platform/publishing";

const result = validatePublishReadiness({
  siteId: site.id,
  siteStatus: site.status,
  homePageId: site.homePageId,
  siteSchema: site.siteSchema,
  pageDrafts: drafts.map(...),
});

if (!result.canPublish) {
  return Response.json(
    {
      status: "validation_failed",
      canPublish: false,
      issues: result.issues,
    },
    { status: 422 },
  );
}
```

| Rule | Decision |
| ---- | -------- |
| Run before write | **Always** |
| Blockers | Prevent publish |
| Warnings | Do **not** prevent publish |
| `canPublish` | Zero blockers in `result.issues` |

Extract warnings for success response:

```ts
const warnings = result.issues.filter((i) => i.severity === "warning");
```

---

## 7. Validation failure response

**HTTP 422** Unprocessable Entity

```json
{
  "status": "validation_failed",
  "canPublish": false,
  "issues": [
    {
      "severity": "blocker",
      "code": "empty_hero_title",
      "message": "…",
      "pageId": "…",
      "sectionId": "…",
      "fieldPath": "…"
    }
  ]
}
```

- Include **all** issues (blockers + warnings) so future UI can show full picture
- **No** `PublishedSnapshot` write
- **No** `Site.status` change
- Existing snapshots unchanged

---

## 8. Success response

**HTTP 200**

```json
{
  "status": "published",
  "siteId": "…",
  "snapshotId": "…",
  "publishedAt": "ISO8601",
  "publishedByUserId": "…",
  "warnings": []
}
```

| Field | Source |
| ----- | ------ |
| `snapshotId` | New `PublishedSnapshot.id` |
| `publishedAt` | `PublishedSnapshot.publishedAt` |
| `warnings` | Validation issues with `severity === "warning"` |

**Honest copy note:** Response means snapshot created — **not** that a public URL is live (no public routes yet).

---

## 9. Snapshot payload construction

After validation passes, parse drafts for payload build:

```ts
import { parsePageSchemaJson, parseSiteSchemaJson } from "...";
import { createPublishedSnapshotPayload } from "@/platform/publishing";

const siteSchema = parseSiteSchemaJson(site.siteSchema)!; // safe after validation
const pages = drafts
  .map((d) => parsePageSchemaJson(d.pageSchema))
  .filter((p): p is PageSchema => p !== null);

const payload = createPublishedSnapshotPayload(siteSchema, pages);
```

### Prisma write shape

```ts
{
  siteId: site.id,
  siteSchema: payload.siteSchema as Prisma.InputJsonValue,
  pageSchemas: payload.pageSchemas as Prisma.InputJsonValue,
  publishedByUserId: session.user.id,
  sourceDraftUpdatedAt: maxUpdatedAt,
  publishedAt: new Date(),
}
```

`pageSchemas` = `Record<string, PageSchema>` per Sprint 176/177/178.

---

## 10. Transaction boundary

**Recommended: `prisma.$transaction`**

```txt
BEGIN (implicit)
  INSERT PublishedSnapshot
  UPDATE Site SET status = 'PUBLISHED'
COMMIT
```

On any failure: **rollback** — no partial state.

| Failure point | Outcome |
| ------------- | ------- |
| Validation blockers | No transaction started |
| Insert fails | Site status unchanged |
| Status update fails | Snapshot rolled back |
| Mid-transaction error | All changes rolled back |

### Future implementation sketch

```ts
const snapshot = await prisma.$transaction(async (tx) => {
  const created = await tx.publishedSnapshot.create({ data: { ... } });
  await tx.site.update({
    where: { id: site.id },
    data: { status: "PUBLISHED" },
  });
  return created;
});
```

---

## 11. SiteStatus.PUBLISHED behavior

| Event | `Site.status` |
| ----- | ------------- |
| Onboarding create | `DRAFT` (unchanged) |
| Save draft | Unchanged |
| Validation failure | Unchanged |
| Publish transaction failure | Unchanged |
| **Successful publish** | **`PUBLISHED`** |

Re-publish on already-`PUBLISHED` site: status stays `PUBLISHED`; new snapshot row appended.

**Deferred:** unpublish, `ARCHIVED` transitions, "unpublished changes" UI.

---

## 12. sourceDraftUpdatedAt

Set at publish time:

```ts
const sourceDraftUpdatedAt = drafts.reduce(
  (max, d) => (d.updatedAt > max ? d.updatedAt : max),
  drafts[0]?.updatedAt ?? new Date(),
);
```

**Purpose:** Future "unpublished changes" comparison (`max(PageDraft.updatedAt) > sourceDraftUpdatedAt`) without full diffing in v1.

---

## 13. Error response boundary

Match draft save JSON style where possible:

| HTTP | `status` / `code` | When |
| ---- | ----------------- | ---- |
| 401 | `error` / `unauthenticated` | No session |
| 404 | `error` / `not_found` | Site not found or not owned |
| 422 | `validation_failed` | `!canPublish` |
| 500 | `error` / `server_error` | Unexpected DB failure |

Helper pattern (mirror `draftSaveError`):

```ts
function publishError(status: number, code: string, message: string) {
  return Response.json({ status: "error", code, message }, { status });
}
```

Do not leak whether a `siteId` exists for another user — use same 404 message as draft save.

---

## 14. Re-publish behavior

| v1 rule | Decision |
| ------- | -------- |
| Each successful publish | **New** `PublishedSnapshot` row |
| Old snapshots | Retained (no overwrite) |
| "Latest" for readers | `ORDER BY publishedAt DESC LIMIT 1` (future preview/public routes) |
| Rollback UI | Deferred |
| Retention/cleanup | Deferred |

---

## 15. Honesty / copy boundary

Future UI after API exists:

| Use | Avoid (until public routes exist) |
| --- | --------------------------------- |
| Published | Live |
| Published snapshot created | Your site is on the internet |
| Warnings | Synced |
| Last published at {time} | Autosaved |

API success does **not** imply public visibility until owner preview / public routes ship.

---

## 16. Explicit deferrals

- Publish API implementation (Sprint 180)
- Publish button / UI
- Owner preview route
- Public `/sites` routes
- `Site.slug`
- Route generation, custom domains, sitemap, SEO, analytics
- Rollback/history UI, retention policy
- Scheduled publish, unpublish, share links
- Team permissions, billing limits
- Autosave, navigation intercept expansions
- New editable sections, layout/style editing

---

## 17. Recommended architecture decision

**Recommended v1:**

Implement `POST /api/sites/[siteId]/publish` in Sprint 180 as an owner-only JSON Route Handler that:

1. Authenticates via `auth()`
2. Loads `Site` + all `PageDraft` rows (owner scope)
3. Calls `validatePublishReadiness()`
4. Returns **422** with issues when blockers exist
5. On pass, uses **`prisma.$transaction`** to `publishedSnapshot.create` + `site.update({ status: PUBLISHED })`
6. Sets `sourceDraftUpdatedAt` to max draft `updatedAt`
7. Returns **200** with `snapshotId`, `publishedAt`, and warnings

**No client page content in request body.**

---

## 18. Sprint 180 scaffold (shipped)

Route implemented per this plan — evidence: [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md).

---

## 19. Recommended Sprint 181

**AtlasFront Sprint 181 — Publish API Review**

---

## 20. Implementation sequence (updated)

| Sprint | Scope |
| ------ | ----- |
| 176 | PublishedSnapshot model ✅ |
| 177 | Publish validation planning ✅ |
| 178 | Publish validation scaffold ✅ |
| **179** | Publish API architecture planning ✅ |
| **180** | Publish API scaffold ✅ |
| **181** | Publish API review |
| 182+ | Publish UI planning → scaffold → owner preview → public routes |
