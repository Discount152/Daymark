# Get-started onboarding wizard (Phase 1)

## Problem

New self-service customers landed on a single "site name" form at `/app/sites/new` that always
seeded the same `basic-business-site` template. There was no guidance, no segment match, and the
generated draft was identical for a plumber, a photographer, and a campaign landing page. The
[user stories](../../src/user-stories.md) call for an adaptive ingestion flow that recommends a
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

- `onboarding-types.ts` — answer model (`OnboardingAnswers`) + 6 `SiteArchetypeId`s + branch fields.
- `site-archetypes.ts` — plain-language labels/taglines/page summaries (no internal recipe names).
- `recommend-archetype.ts` — **pure** `(siteType, visitorGoal) → { recommendedId, alternativeIds, reason }`.
- `get-wizard-branch-steps.ts` — per-archetype branch step order after structure selection.
- `sanitize-onboarding-branch.ts` — strips branch fields that do not apply to the chosen archetype.
- `apply-branch-personalization.ts` — hero prefix, FAQ overrides, CTA label from branch answers.
- `build-onboarding-draft.ts` — generates a single personalized home `PageSchema` (valid props,
  explicit main-stack layout). **Honesty rule:** testimonials section is added only when
  `proof === "yes"`; never auto-generate fake quotes.
- `validate-onboarding-answers.ts` — validates the untrusted client payload server-side.
- `create-site-from-onboarding.ts` + `persistGeneratedSite` — shared atomic `Site` + `PageDraft`
  persistence (status stays `DRAFT`).
- `reapply-onboarding-to-site.ts` — same wizard in `mode="reapply"` at `/app/sites/[siteId]/setup`;
  replaces homepage draft only.
- `wizard/onboarding-wizard.tsx` — dynamic step flow, GOV.UK one-question-per-screen, clickable
  breadcrumb stepper, editable review.
- `wizard/wizard-branch-panels.tsx` — branch step UI (offerings chips, trust toggles, local info preview).
- `onboarding-setup-checklist.tsx` — first-run task list in the editor on `?onboarded=1`.

## Dynamic steps (core + branch + proof + review)

Core steps are always: **name → type → goal → structure**.

Branch steps depend on `SiteArchetypeId` (see `get-wizard-branch-steps.ts`):

| Archetype | Branch steps (in order) |
| --------- | ----------------------- |
| service-business | offerings → service-area → trust-signals → contact-method → images |
| local-business | visit-mode → location → hours → offerings → visit-notes → local-action → images |
| product-brand | offerings → images |
| studio-portfolio | work-type → specialties → inquiry-method → pricing → images |
| landing-page | images |
| personal-brand | contact-method → images |

Then **proof → review** for all archetypes.

The breadcrumb stepper may show branch step labels once type + goal are chosen (recommended
structure drives step count before structure is confirmed). Changing structure on step 4 **resets**
branch form state.

## Branch question behavior

- **Optional text/chips:** offerings, service area, location, visit notes, specialties,
  image URLs — user can skip and add detail in the editor.
- **Weekly hours:** local-business `hours` step uses a Mon–Sun widget (closed toggle per day,
  “Copy Mon to Mon–Fri”, “Add later”); serializes to the existing `hours` string for drafts.
- **Images step:** all archetypes get an optional `images` step — later, paste URLs (logo +
  marketing/lifestyle/work-sample links), or skip. File upload is not available in Phase 1;
  nothing is injected into the draft.
- **Required radios:** visit-mode, local-action, work-type (incl. custom when "Other"), inquiry-method,
  pricing (starting-at requires a price string).
- **Offerings:** comma-separated paste; dedupe (case-insensitive); cap `MAX_OFFERINGS = 12`; hero
  lists up to 4 then "and more".
- **Trust signals:** multi-select checklist; never invented credentials.
- **Local info preview:** small card on location/hours steps when visit mode, address, or hours are set.
- **Draft personalization:** branch answers prefix hero copy, override FAQ items, and set CTA label
  (e.g. "Request a quote", "Get directions", "Send an email").

## Wiring gotchas

- Server actions: `app/(daymark)/app/sites/new/page.tsx` (create) and
  `app/(daymark)/app/sites/[siteId]/setup/page.tsx` (reapply).
- **Template-selected setup:** `/app/sites/new?template=<SiteArchetypeId>` (from `/templates`)
  passes `initialArchetypeId` into the wizard. Valid ids are validated with
  `parseTemplateSearchParam`; invalid values fall back to normal recommendation mode. In
  template-selected mode, `resolveWizardSelectedArchetype` keeps the URL template unless the
  user intentionally picks a different structure on the structure step — site type and visitor
  goal answers personalize copy but do not auto-recommend a competing archetype.
- On success, redirect to `/app/sites/[siteId]/editor?section=hero-main&onboarded=1`.
- Core `Button` with `href` does **not** accept `disabled` — only native buttons.
- Generated section props must pass `parse*SectionProps` or the renderer shows "Invalid props".

## Verify

```bash
pnpm test   # onboarding + branch step + draft suites (61+ tests)
pnpm lint && pnpm typecheck && pnpm build
```

## Deferred (wizard polish — later)

- **File upload** in wizard (logo, work samples) — URL paste only today.
- Multi-page onboarding beyond a single generated homepage.
