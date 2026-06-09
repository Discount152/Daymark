# Publish Validation Architecture Planning

**Sprint 177 — durable planning.** Defines server-side validation rules that must pass before a future publish API writes a `PublishedSnapshot`. **No implementation in Sprint 177.**

Prerequisites: [`publish-architecture-planning.md`](publish-architecture-planning.md), [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md).

Related: [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Draft save validation?** | Schema-safe enough to store; content gaps → **warnings**; save still succeeds |
| **Publish validation?** | Visitor-ready enough to freeze public snapshot; **blockers** prevent write |
| **Validation input?** | Saved `Site` + parsed `siteSchema` + all `PageDraft` rows + actor `userId` |
| **Trust client state?** | **Never** — read DB only |
| **Unknown section type?** | **Blocker** — visitors must not see unsupported fallback UI |
| **Invalid registered props?** | **Blocker** — reuse `parse*SectionProps` null = not publishable |
| **hero / page-hero empty title/description?** | **Blocker** (matches parsers + draft warnings, but publish hard-fails) |
| **Layout missing-section / duplicate?** | **Blocker** |
| **Layout unreferenced-section?** | **Warning** — flat `sections[]` still renders |
| **Layout placement invalid?** | **Blocker** |
| **Layout responsive issues?** | **Warning** — audits are non-blocking today |
| **Future module location?** | `src/platform/publishing/validation/` |
| **Sprint 178** | **Publish Validation Scaffold** — shipped ([`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md)) |
| **Sprint 179** | **Publish API Architecture Planning** — shipped ([`publish-api-architecture-planning.md`](publish-api-architecture-planning.md)) |
| **Recommended Sprint 180** | **Publish API Scaffold** |

---

## 1. Purpose

Sprint 176 poured the concrete pad (`PublishedSnapshot` storage). Sprint 177 defines the **bouncer rules** — what saved draft state must satisfy before anything enters the vault.

```txt
save draft  →  private PageDraft (lenient validation)
publish     →  validate saved DB state  →  write PublishedSnapshot (strict validation)
```

Failed validation must **not** write a snapshot and must **not** change any existing public output.

---

## 2. Current baseline

### Private draft flow (live)

```txt
sign in → /app → create site → persisted editor → save draft → reload persists
```

### Publish foundation (Sprint 176)

| Piece | Status |
| ----- | ------ |
| `PublishedSnapshot` table | Exists — empty |
| `SiteStatus.PUBLISHED` | Enum value exists — no transitions yet |
| `src/platform/publishing/` helpers | Payload types + JSON parsers |
| Publish API / button / routes | **Do not exist** |

### Draft save validation today

`PUT /api/sites/[siteId]/pages/[pageId]/draft`:

- **Blocks:** invalid JSON, invalid `PageSchema`, `pageSchema.id !== pageId`
- **Warns only:** `collectDraftSaveContentWarnings()` — empty hero/page-hero text, unknown section type
- **Always saves** when shape checks pass

Publish validation must be **stricter** on the same underlying data.

---

## 3. Validation boundary

| | Draft save | Publish |
| --- | --- | --- |
| **Runs where** | Draft save API | Future publish API (server-only module) |
| **Reads** | Request body `pageSchema` | `Site` + all `PageDraft` rows from DB |
| **Client trust** | Validates submitted page only | **No client payload for page content** |
| **Incomplete hero text** | Warning | **Blocker** |
| **Unknown section type** | Warning | **Blocker** |
| **Invalid section props** | May render invalid-props message in preview | **Blocker** |
| **On failure** | 400, no save | No `PublishedSnapshot` write; existing snapshot untouched |

---

## 4. Validation inputs (future)

```ts
type PublishValidationInput = {
  site: {
    id: string;
    ownerUserId: string;
    status: SiteStatus;
    siteSchema: unknown; // raw JSON — parse with parseSiteSchemaJson
    homePageId: string;
  };
  pageDrafts: readonly {
    pageId: string;
    pageSchema: unknown; // parse with parsePageSchemaJson
    updatedAt: Date;
  }[];
  actorUserId: string;
};
```

**Optional future input (deferred v1 validation):**

- `latestPublishedSnapshot` — for unchanged re-publish or diff messaging; not required for blocker checks in Sprint 178 scaffold.

**Load order in future publish API:**

1. Authenticate session
2. Load `Site` where `id === siteId && ownerUserId === session.user.id` — else **404** (match draft save convention)
3. Load all `PageDraft` for `siteId`
4. Run `validatePublishReadiness(input)` — pure function
5. If `canPublish === false`, return validation failure — **no DB write**
6. If pass, assemble payload via `createPublishedSnapshotPayload()` and write in transaction

---

## 5. Validation result shape

```ts
type PublishValidationSeverity = "blocker" | "warning";

type PublishValidationIssue = {
  severity: PublishValidationSeverity;
  code: string;
  message: string;
  pageId?: string;
  sectionId?: string;
  fieldPath?: string;
};

type PublishValidationResult = {
  canPublish: boolean;
  issues: PublishValidationIssue[];
};
```

### Rules

| Rule | Decision |
| ---- | -------- |
| **`canPublish`** | `true` iff zero issues with `severity === "blocker"` |
| **Warnings with `canPublish === true`** | **Allowed** — publish succeeds; warnings returned to owner |
| **Issue codes** | `snake_case` — align with `DraftValidationWarning.code` (`empty_hero_title`, `unknown_section_type`, …) |
| **Ordering** | Site-level → page-level → section-level → layout; stable sort within tier |

---

## 6. Site-level rules

### Blockers

| Code | Condition |
| ---- | --------- |
| `site_not_found` | Handled by auth/load layer before validation (404) |
| `site_archived` | `Site.status === ARCHIVED` |
| `invalid_site_schema` | `parseSiteSchemaJson(site.siteSchema)` returns null |
| `missing_home_page_id` | `homePageId` empty or not in parsed `siteSchema` |
| `home_page_not_in_pages` | `homePageId` not listed in `siteSchema.pages` |
| `site_has_no_pages` | `siteSchema.pages.length === 0` |
| `no_page_drafts` | Zero `PageDraft` rows for site |
| `missing_page_draft` | Any `siteSchema.pages[].id` lacks matching `PageDraft` |
| `navigation_unknown_page` | `navigation[].pageId` not in `siteSchema.pages` |
| `duplicate_page_slug` | Two pages share same trimmed `slug` |

### Warnings

| Code | Condition |
| ---- | --------- |
| `missing_site_description` | `siteSchema.description` empty |
| `missing_site_metadata_description` | `metadata.description` empty |
| `empty_navigation` | No navigation items (single-page site OK) |

**Not v1:** SEO scoring, custom domain checks, billing limits.

---

## 7. Page-level rules

Applied per `PageDraft` after `parsePageSchemaJson`.

### Blockers

| Code | Condition |
| ---- | --------- |
| `invalid_page_schema` | Parser returns null |
| `page_schema_id_mismatch` | `pageSchema.id !== PageDraft.pageId` |
| `page_has_no_sections` | `sections.length === 0` |
| `unknown_section_type` | `getRenderModule(section.type)` undefined |
| `invalid_section_props` | Registered type but matching `parse*SectionProps` returns null |

### Warnings

| Code | Condition |
| ---- | --------- |
| `duplicate_page_title` | Another page shares same trimmed `title` |
| `short_page_title` | Title under 3 chars (after trim) |

---

## 8. Section-level rules (registered types)

Reuse existing parsers in `src/platform/registry/parse-section-props.ts` and registry in `render-registry.tsx`.

Registered v1 types: `hero`, `page-hero`, `marketing-cta`, `faq-preview`, `testimonials-preview`.

### hero / page-hero

| Severity | Code | Condition |
| -------- | ---- | --------- |
| Blocker | `empty_hero_title` / `empty_page_hero_title` | `title` missing or whitespace |
| Blocker | `empty_hero_description` / `empty_page_hero_description` | `description` missing or whitespace |
| Warning | `missing_hero_eyebrow` / `missing_page_hero_eyebrow` | `eyebrow` empty (optional field) |

*Note:* Parser null already implies title/description blockers — explicit codes improve API UX.

### marketing-cta

Parser requires: `title`, `body`, `ctaHref`, `ctaLabel` (all non-empty strings).

| Severity | Code | Condition |
| -------- | ---- | --------- |
| Blocker | `invalid_marketing_cta_props` | `parseMarketingCtaSectionProps` returns null |
| Warning | `placeholder_cta_href` | `ctaHref` is `#`, empty path, or `example.com` pattern |

### faq-preview

Parser requires: non-empty `title`, non-empty `items[]` with each `question` + `answer`.

| Severity | Code | Condition |
| -------- | ---- | --------- |
| Blocker | `invalid_faq_preview_props` | Parser returns null |
| Warning | `faq_preview_few_items` | Fewer than 2 items (if structurally valid) |

### testimonials-preview

Parser requires: `title`, `idPrefix`, non-empty `items[]` with `quote` + `attribution`.

| Severity | Code | Condition |
| -------- | ---- | --------- |
| Blocker | `invalid_testimonials_preview_props` | Parser returns null |
| Warning | `testimonials_preview_few_items` | Fewer than 1 item (if structurally valid — parser requires ≥1) |

---

## 9. Unsupported section handling

| Case | v1 rule |
| ---- | ------- |
| Unknown `section.type` (not in registry) | **Blocker** — `unknown_section_type` |
| Known type, parser returns null | **Blocker** — `invalid_section_props` |
| Layout references section id missing from `page.sections` | **Blocker** — `layout_missing_section` |
| Section in `page.sections` not referenced by layout | **Warning** — `layout_unreferenced_section` |
| Duplicate layout reference to same section id | **Blocker** — `layout_duplicate_section` |

**Rationale:** Public visitors must not see `invalidPropsMessage` dashed-border fallback or unsupported-section debug output.

---

## 10. Layout / navigation validation

Reuse existing audit helpers — **do not invent new layout rules in Sprint 177**.

| Helper | Location | Publish use |
| ------ | -------- | ----------- |
| `auditPageLayoutStructure` | `layout-integrity.ts` | Map issues to blockers/warnings |
| `auditPageLayoutPlacement` | `layout-placement-audit.ts` | Placement `issues` → blockers |
| `auditPageLayoutResponsive` | `layout-responsive-audit.ts` | Responsive `issues` → **warnings only** |
| `getPageLayoutFullAudit` | `layout-placement-audit.ts` | Orchestration entry for page validation |

### Mapping

| Audit issue | Publish severity |
| ----------- | ---------------- |
| `missing-section` | Blocker |
| `duplicate-section` | Blocker |
| `unreferenced-section` | Warning |
| Placement `issues` (invalid section, max exceeded, no rule) | Blocker |
| Placement `warnings` | Warning |
| Responsive `issues` | Warning (non-blocking per responsive audit doc) |

Pages without explicit layout (`pageUsesExplicitLayout === false`) skip structure/placement blockers except section-level checks on flat `sections[]`.

---

## 11. Snapshot payload validation

Before future `PublishedSnapshot` insert, validation must confirm:

| Check | Severity |
| ----- | -------- |
| Parsed `siteSchema` matches `Site.homePageId` and page list | Blocker (site rules) |
| Every publishable page present in `pageSchemas` map | Blocker |
| `createPublishedSnapshotPayload(siteSchema, pages)` succeeds | Implicit after page rules pass |
| `getPublishedHomePage(payload)` non-null | Blocker — `snapshot_home_page_missing` |
| Every `navigation[].pageId` resolves in `pageSchemas` | Blocker |
| `pageSchemas` keys match `PageSchema.id` values | Blocker — `snapshot_page_key_mismatch` |

**Deferred:** content hashing, snapshot diff, `sourceDraftUpdatedAt` population logic (publish API sprint).

---

## 12. Auth / ownership boundary

Future publish API sequence:

```txt
auth() → 401 if missing
load Site (owner scope) → 404 if missing
load PageDraft[] 
validatePublishReadiness()
if !canPublish → 422 validation_failed
else transaction: INSERT PublishedSnapshot, UPDATE Site.status
```

| Rule | v1 |
| ---- | -- |
| Owner-only | `session.user.id === Site.ownerUserId` |
| Non-owned site | **404** (match draft save — no leak) |
| Team roles | Deferred |
| Anonymous publish | Forbidden |
| `/platform/editor` publish | Forbidden — no site context |
| `/platform/schema-demo` publish | Forbidden |

Validation module itself is **auth-agnostic** — caller passes already-authorized data.

---

## 13. Error and response boundary

### Validation failure (future)

```json
{
  "status": "validation_failed",
  "canPublish": false,
  "issues": [/* PublishValidationIssue[] */]
}
```

HTTP **422** recommended (semantic validation failure, not auth).

### Success (from Sprint 175 plan)

```json
{
  "status": "published",
  "siteId": "…",
  "publishedAt": "ISO8601",
  "warnings": [/* optional PublishValidationIssue[] with severity warning */]
}
```

Warnings on success: **yes** — owner sees non-blocking issues at publish time.

---

## 14. Failure safety

Non-negotiable:

```txt
validate first → if blockers, return without write
if write fails mid-transaction → rollback → latest snapshot unchanged
```

No partial `PublishedSnapshot`. No public route updates in v1 publish API.

---

## 15. Recommended architecture decision

**Recommended v1:**

Create a **server-only pure validation module** at `src/platform/publishing/validation/` in Sprint 178 that:

1. Accepts `PublishValidationInput` (parsed site + drafts)
2. Returns `PublishValidationResult`
3. Reuses `parseSiteSchemaJson`, `parsePageSchemaJson`, `getRenderModule`, `parse*SectionProps`, `getPageLayoutFullAudit`
4. Does **not** import Prisma
5. Does **not** write `PublishedSnapshot`

Suggested files (Sprint 178):

```txt
src/platform/publishing/validation/
  publish-validation-types.ts
  publish-validation.ts          // validatePublishReadiness()
  publish-validation-site.ts
  publish-validation-page.ts
  publish-validation-section.ts
  publish-validation-layout.ts
```

Export from `src/platform/publishing/index.ts` when implemented.

---

## 16. Sprint 178 scaffold (shipped)

Pure module at `src/platform/publishing/validation/` — `validatePublishReadiness()` with site/page/section/layout/snapshot checks. No Prisma, no auth, no writes.

Evidence: [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md).

---

## 17. Explicit deferrals

- Publish API implementation
- Publish API, button, UI
- `PublishedSnapshot` writes
- Owner preview route, public `/sites` routes
- `Site.slug`, route generation, custom domains, sitemap, SEO automation
- Rollback/history, scheduled publish, unpublish, share links
- Team permissions, billing limits
- Autosave, navigation intercept expansions
- New editable sections, layout/style editing, drag/drop
- Demo copy / fallback-text detection beyond simple warnings
- Content hashing for "unpublished changes" UI

---

## 18. Sprint 179 publish API planning (shipped)

[`publish-api-architecture-planning.md`](publish-api-architecture-planning.md) — `POST /api/sites/[siteId]/publish` contract.

---

## 19. Recommended Sprint 180

**AtlasFront Sprint 180 — Publish API Scaffold**

---

## 20. Implementation sequence (updated)

| Sprint | Scope |
| ------ | ----- |
| 176 | PublishedSnapshot model ✅ |
| **177** | Publish validation planning ✅ |
| **178** | Publish validation scaffold ✅ |
| **179** | Publish API architecture planning ✅ |
| **180** | Publish API scaffold |
| 181+ | Publish UI, owner preview, public routes |
