# Redo setup — re-apply wizard to existing site (Note 2)

## Problem

Owners who picked the wrong structure or changed their mind had no way to re-run the
get-started wizard without creating a new site from scratch.

## Solution

Route: `/app/sites/[siteId]/setup` (owner-only).

- Same `OnboardingWizard` in **`reapply`** mode — prefilled business name.
- Review step requires a checkbox: homepage draft will be replaced; published
  snapshot unchanged until publish again.
- `reapplyOnboardingToSite` regenerates the **home page draft** via
  `buildOnboardingHomePage(answers, existingIdentity)` — preserves page id, slug,
  title, site slug, status, and snapshots.
- Updates site display name + `siteSchema` metadata only.
- Redirects to editor with hero selected + setup checklist.

Entry points: **Manage sites** modal, dashboard card, editor intro link.

## Verify

```bash
pnpm test
pnpm lint && pnpm typecheck && pnpm build
```

Manual: edit homepage → Redo setup → change structure → confirm checkbox →
homepage draft replaced; secondary pages untouched; preview still old snapshot until publish.
