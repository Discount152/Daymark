# Get-started onboarding wizard (Phase 1)

## Problem

New self-service customers landed on a single "site name" form at `/app/sites/new` that always
seeded the same `basic-business-site` template. There was no guidance, no segment match, and the
generated draft was identical for a plumber, a photographer, and a campaign landing page. The
[user stories](../../src/user-stories.md) called for an adaptive ingestion flow that recommends a
structure and produces a personalized, honest draft.

## Key constraint discovered

Only **one** persisted editor template exists (`basic-business-site` = `basic-business-home` +
`lead-generation-home`). The six "recipes" under `/recipes/*` are **AtlasFront marketing reference
pages** (content files), not editor seeds — they are not wired into `SITE_SCHEMA_DEFAULTS` or the
persisted editor. So the wizard cannot "pick a recipe"; it must **generate** an archetype-specific
draft from the five registered section types: `hero`, `page-hero`, `marketing-cta`, `faq-preview`,
`testimonials-preview` (see `src/platform/registry/render-registry.tsx`).

## Solution shape

Pure domain logic in `src/platform/onboarding/`, UI under `wizard/`:

- `onboarding-types.ts` — answer model (`OnboardingAnswers`) + 6 `SiteArchetypeId`s.
- `site-archetypes.ts` — plain-language labels/taglines/page summaries (no internal recipe names).
- `recommend-archetype.ts` — **pure** `(siteType, visitorGoal) → { recommendedId, alternativeIds, reason }`.
  Site type sets the default; strong goals (`visit`, `view-work`, `browse-products`) override it.
- `build-onboarding-draft.ts` — generates a single personalized home `PageSchema` (valid props,
  explicit main-stack layout). **Honesty rule:** testimonials section is added only when
  `proof === "yes"`; never auto-generate fake quotes.
- `validate-onboarding-answers.ts` — validates the untrusted client payload server-side.
- `create-site-from-onboarding.ts` + `persistGeneratedSite` (extracted from `create-first-site.ts`)
  — shared atomic `Site` + `PageDraft` persistence (status stays `DRAFT`).
- `wizard/onboarding-wizard.tsx` — `"use client"` 6-step flow (name → type → goal → structure →
  proof → check answers), GOV.UK one-question-per-screen + progress bar + editable review.
- `onboarding-setup-checklist.tsx` — first-run task list rendered in the editor on `?onboarded=1`.

## Wiring gotchas

- The server action lives in `app/(daymark)/app/sites/new/page.tsx`, is passed to the client
  wizard as a prop, validates, then `redirect`s to
  `/app/sites/[siteId]/editor?section=hero-main&onboarded=1` (the editor already honors `?section=`).
- Core `Button` in link mode (`href`) is typed from `next/link` and does **not** accept `disabled`
  — only pass `disabled` to native (no-`href`) buttons.
- Generated section props must pass `parse*SectionProps`, or the renderer shows an
  "Invalid props" placeholder. The draft test asserts every archetype's sections parse cleanly.

## Verify

```bash
pnpm test   # recommend-archetype + build-onboarding-draft suites
pnpm lint && pnpm typecheck && pnpm build
```

## Branch questions

The wizard steps are **dynamic** (`steps: StepKey[]` computed from the selected archetype). The
first branch question — **"What do you offer?"** (chip input, max 6) — appears only for
offering-led archetypes (`archetypeSupportsOfferings`: service-business, local-business,
product-brand). When provided, offerings personalize the hero teaser and the first FAQ item with
real, user-entered copy. Both the validator (`sanitizeOfferings`) and the generator guard on the
archetype, so offerings are ignored if the structure does not support them.

The offerings input accepts a single entry (Enter) or a **comma-separated paste**; duplicates
(case-insensitive) and the cap (`MAX_OFFERINGS = 12`) are reported inline. The hero teaser lists up
to 4 then "and more"; the FAQ answer lists all. `sanitizeOfferings` re-applies trim/dedupe/cap and
strips offerings entirely for unsupported archetypes, so the server is authoritative
(`validate-onboarding-answers.test.ts`).

The wizard uses a **clickable breadcrumb stepper** (`visited: StepKey[]`) for non-linear navigation
between completed steps, plus an always-visible **Exit** link to `/app`.

To add more branch questions: add the field to `OnboardingAnswers`, add a `StepKey` + render block
gated by state in `onboarding-wizard.tsx`, sanitize it in `validate-onboarding-answers.ts`, and use
it in `build-onboarding-draft.ts`.

## Deferred (next iteration)

Remaining per-archetype questions in `user-stories.md` (hours, work samples, pricing display),
image upload, and the live info-card preview are still future work.
