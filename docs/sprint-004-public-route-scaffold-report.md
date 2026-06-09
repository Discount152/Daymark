# Daymark Sprint 004 Report — Public Route Scaffold

**Track:** B — Platform Engine  
**Type:** scaffold / implementation  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

Format: [`daymark-sprint-report-template.md`](daymark-sprint-report-template.md) — Sprint 4 prompt §17 (implementation variant).

**Planning caveat:** `docs/public-route-scaffold-planning.md` does not exist post-split. Used [`public-route-model-planning.md`](public-route-model-planning.md) and Sprint 2 planning as source of truth.

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting commit** | `8eee528` — `docs: align Daymark sprint reports with report template` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront remote** | `https://github.com/Discount152/AtlasFront.git` (inspected only) |
| **AtlasFront HEAD (inspected)** | `62434a7` — unchanged |
| **Docs inspected** | Sprint 2–3 reports, `public-route-model-planning.md`, publish/owner-preview docs, `public-usage-matrix.md`, `site-slug-data-model-scaffold-report.md` |
| **Baseline gates before edits** | lint / typecheck / test (19) / build / prisma validate — pass |

---

## 2. Summary Of Implementation

- Added anonymous public routes **`/sites/[siteSlug]`** and **`/sites/[siteSlug]/[pageSlug]`**.
- Implemented **`loadPublicPublishedRoute`** + pure **`resolvePublicPublishedRouteFromSnapshot`** (snapshot-only; never `PageDraft`).
- Added **`PublicSiteShell`**, **`PublicSitePageNav`**, and slug-based path helpers.
- Added **`getPublishedPageBySlug`** on snapshot payload.
- Public gate: `Site.status = PUBLISHED` + latest valid `PublishedSnapshot`; otherwise **`notFound()`**.
- Home page slug in path segment redirects to site root (`RedirectType.replace`).
- Six new unit tests (25 total passing).
- No publish API/UI, Prisma schema, or AtlasFront changes.

**Verdict: Healthy Enough To Build On**

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Daymark only | Yes |
| AtlasFront unchanged | Yes |
| Public routes read `PublishedSnapshot` only | Yes |
| No `PageDraft` reads in public path | Yes |
| No publish-on-demand | Yes |
| No Prisma migration | Yes |
| `docs/contributor-handoff.md` recreated | No |

---

## 4. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/app/sites/[siteSlug]/page.tsx` | Public tenant home route |
| `src/app/sites/[siteSlug]/[pageSlug]/page.tsx` | Public tenant page route |
| `src/platform/publishing/resolve-public-published-route.ts` | DB loader + snapshot resolver |
| `src/platform/publishing/public-site-shell.tsx` | Anonymous visitor chrome |
| `src/platform/publishing/public-site-page-nav.tsx` | Slug-based public nav |
| `src/platform/publishing/public-site-paths.ts` | Public URL builder |
| `src/platform/publishing/__tests__/resolve-public-published-route.test.ts` | Resolver/path unit tests |

---

## 5. Source Files Updated

| File | Change |
| ---- | ------ |
| `src/platform/publishing/published-snapshot-payload.ts` | Added `getPublishedPageBySlug` |
| `src/platform/publishing/index.ts` | Export `getPublishedPageBySlug` |

---

## 6. Docs Created

| Doc | Purpose |
| --- | ------- |
| `docs/sprint-004-public-route-scaffold-report.md` | Sprint 4 evidence (this file) |

---

## 7. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Public routes shipped |
| `docs/start-here.md` | Routes table, Sprint 4 status |
| `docs/documentation-map.md` | Sprint 4 entry |
| `docs/public-usage-matrix.md` | Public route row shipped |
| `docs/framework-backlog.md` | Sprint 4 done; Sprint 5 next |
| `docs/public-route-model-planning.md` | Sprint 4 shipped pointer |

---

## 8. Public Route Behavior

### Data path

```txt
Site.slug (normalized lowercase)
→ Site.status = PUBLISHED
→ latest PublishedSnapshot (publishedAt desc, createdAt desc)
→ parsePublishedSnapshotPayloadJson()
→ home or getPublishedPageBySlug()
→ PublicSiteShell + SchemaPageRenderer
```

### Route files

| Route | Behavior |
| ----- | -------- |
| `/sites/[siteSlug]` | Renders snapshot home page (`homePageId`) |
| `/sites/[siteSlug]/[pageSlug]` | Renders page by `PageSchema.slug`; home slug redirects to site root |

### 404 matrix (public `notFound()`)

| Condition | Result |
| --------- | ------ |
| Unknown `siteSlug` | 404 |
| Site `DRAFT` or `ARCHIVED` | 404 |
| `PUBLISHED` but no snapshot | 404 |
| Invalid snapshot JSON | 404 |
| Unknown `pageSlug` | 404 |

No owner emails, site IDs, snapshot IDs, or validation details exposed.

### Shell

- **`PublicSiteShell`**: site name/description header, slug nav, `SchemaPageRenderer` body.
- No owner banner, editor controls, save/publish, or private preview copy.
- Nav links: `/sites/[siteSlug]` (home) and `/sites/[siteSlug]/[pageSlug]` (non-home).

### Known limitation (follow-up)

Tenant routes still inherit the **Daymark product** root layout (`SiteHeader` / `SiteFooter`). A route-group split to isolate tenant sites from product marketing chrome is **deferred** (not in Sprint 4 scope).

### Product homepage copy

`product-home.content.ts` still says public routes are “planned / not available yet.” Update deferred to Sprint 5 QA or polish — no contradiction in publish UI copy (still “Published snapshot created”).

---

## 9. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No `PageDraft` reads on public routes | Yes |
| No publish API/UI changes | Yes |
| No owner preview behavior changes | Yes |
| No Prisma/schema changes | Yes |
| No custom domains / sitemap / SEO / billing | Yes |
| No fake platform claims in new code | Yes |
| Contact 501 preserved | Yes |
| AtlasFront unchanged | Yes |
| `docs/contributor-handoff.md` not recreated | Yes |

---

## 10. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25/25 |
| `pnpm build` | Pass — `/sites/[siteSlug]` and `/sites/[siteSlug]/[pageSlug]` in route table |
| `pnpm prisma validate` | Pass |
| `pageDraft` grep in `src/app/sites`, `src/platform/publishing` (public path) | No draft reads |

---

## 11. Runtime / Manual QA Notes

Dev server at `http://localhost:3001/`.

- **`/sites/unknown-slug-test`** → Next.js 404 (expected).
- **`/sites/not-a-real-site-slug`** → 404 with title "Site not found | Daymark"; generic "Page not found" copy; no private site details leaked.
- Full published-site browser QA with sign-in → publish flow **not completed** in this session (Google OAuth requires manual sign-in). Source + build verification used instead.
- Recommended manual check after sign-in: publish a site, visit `/sites/{Site.slug}`, confirm snapshot render without owner banner.

---

## 12. Commit

| Field | Value |
| ----- | ----- |
| **Repo** | Daymark only |
| **Commit** | `2504c49` — `feat(platform): scaffold public routes` |
| **Pushed to origin/main** | Yes |
| **AtlasFront inspected HEAD** | `62434a7` |
| **AtlasFront changed** | No |

---

## 13. Recommended Next Sprint

**Daymark Sprint 5 — Customer Journey QA**

- **Track:** Review  
- **Type:** review  
- **Repo:** `F:\Frameworks\Daymark`  
- **Purpose:** Walk full vertical slice (sign-in through public route); audit copy including product homepage “public routes” step; verify 404 matrix with real published data.

Do **not** recommend another implementation sprint before review unless Sprint 5 finds a repair blocker.
