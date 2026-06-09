# Package extraction notes

Future-facing notes on how AtlasFront **might** split into packages—**no extraction is planned or implemented in this phase**.

Related: [`framework-roadmap.md`](framework-roadmap.md), [`framework-backlog.md`](framework-backlog.md), [`core-api.md`](core-api.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`feature-module-contract.md`](feature-module-contract.md), [`core-boundary.md`](core-boundary.md), [`project-direction.md`](project-direction.md).

---

## Current structure (correct for now)

AtlasFront is a **single-repo Next.js starter**. All Core, features, content, config, and routes live in one package.

This is the right structure for Phase 1–2:

- Foundation and repeatability are still being validated
- APIs are stabilizing but not frozen
- Manual fork/customize is working (Sprint 010–011)
- Monorepo overhead would slow iteration

**Do not extract packages in current sprints.**


---

## Possible future packages (illustrative)

If the project matures, logical split candidates might include:

| Package | Might contain |
| ------- | ------------- |
| `@atlasfront/ui` | `Button`, `Card`, `Badge`, form primitives |
| `@atlasfront/layout` | `Container`, `Section` (Core-stable); header/footer patterns only after prop-injection boundary is stable (Sprint 018) |
| `@atlasfront/theme` | Token CSS, theme config helpers |
| `@atlasfront/seo` | `buildPageMetadata`, sitemap/robots utilities |
| `@atlasfront/forms` | Form primitives + validation patterns |
| `@atlasfront/content` | Content architecture types, adapter interfaces |
| `@atlasfront/services` | Service types, getters, optional components |
| `@atlasfront/gallery` | Gallery types, getters, image components |

A client site might become:

```
apps/client-site/     # routes + client content/config
packages/ui/          # shared Core (versioned)
packages/services/    # optional feature module
```

**This is a sketch only.** Names, boundaries, and granularity would be decided after real-world reuse data—not now.

---

## Why not extract now?

| Reason | Detail |
| ------ | ------ |
| **Too early** | Only one reference app; no multi-client production fleet yet |
| **APIs still changing** | Homepage sections still couple to starter content types |
| **Starter still validating patterns** | Fork dry run succeeded with minor edits—process not painful enough |
| **Manual reuse works** | Copy + customize + deploy documented (Sprints 009–010) |
| **Overhead cost** | Monorepo tooling, versioning, publish CI, cross-package TypeScript paths |
| **No generator yet** | Extraction pairs with repeatability tooling—both deferred |

Extracting prematurely would optimize for distribution before the framework contract is stable.

---

## What would make extraction worthwhile later?

Consider package split when **several** of these are true:

1. **Multiple real client sites** run on AtlasFront Core concurrently
2. **Repeated copy/paste** of the same Core folders across forks becomes error-prone
3. **Component and helper APIs** stay stable for 2–3 client projects without breaking changes
4. **Versioned releases** are needed (`@atlasfront/ui@1.x` consumed by client apps)
5. **Shared maintenance** — security/token updates must propagate to many repos quickly
6. **Team scale** — separate teams own Core vs client delivery
7. **Generator/scaffold** exists and needs installable packages as dependencies

Until then, **merge Core fixes upstream** to the AtlasFront repo; client forks pull or cherry-pick.

---

## Extraction principles (when the time comes)

1. **Core before features** — extract stable UI/layout/lib first; feature modules second
2. **Keep content in client apps** — `@atlasfront/content` might ship **interfaces**, not demo copy
3. **Getters stay the seam** — CMS adapters replace helper internals; package boundaries follow module folders
4. **Section stability tiers** (Sprint 013) — only **Core-stable** sections (`HeroSection`, `PrinciplesSection`, `PageHeroSection`, etc.) belong in early `@atlasfront/ui` or `@atlasfront/layout` packages; `PlannedModulesSection` is reference-site-specific
5. **One breaking major** — document migration from single-repo fork to package consumption
6. **No big-bang monorepo** — pilot one package (e.g. `@atlasfront/ui`) before splitting everything

---

## What not to do in preparation sprints

- Do not create empty `packages/` workspace
- Do not publish to npm without a consumer strategy
- Do not split header/footer into packages until multi-client need exists—**prop injection from layout is in place** (Sprint 018); extraction still deferred
- Do not extract demo content into publishable packages

Sprint 012 **documents** the path only.

---

## Related roadmap

- Phase 2: manual repeatability (current) — docs, boundaries, fork validation
- Phase 2 later: generator sketch, possible workspace experiment
- Phase 3: maintenance + versioning may **trigger** extraction discussion
- See [`module-roadmap.md`](module-roadmap.md) and [`project-direction.md`](project-direction.md)

---

*Package extraction notes version: Sprint 013. No packages implemented.*
