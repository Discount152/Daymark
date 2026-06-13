# Near-Term Completion Loop Plan

This document defines the next three near-term Daymark moves after the Phase 1 self-service wizard, site manager, redo setup, folders, published snapshot, and in-Daymark preview work.

The theme is **Completion Loop Hardening**: Daymark can now generate a useful first draft, but the next product risk is whether a real owner can finish that draft, trust what is happening, and understand the path from preview to a real hosted website.

This is a planning document. It does not authorize unrelated feature expansion.

**Status:** Move 1 (Sprint A) complete — see [`completion-loop-reality-audit.md`](completion-loop-reality-audit.md). **Next authorized work:** Move 2 Slice 2A (`marketing-cta` editing).

---

## Current Product Baseline

Daymark currently supports:

- Google sign-in.
- A signed-in `/app` workspace.
- Site folders, duplicate, delete, and move-to-folder management.
- A guided get-started wizard at `/app/sites/new`.
- Redo setup for existing sites at `/app/sites/[siteId]/setup`.
- Six wizard archetypes:
  - service business
  - local business
  - studio portfolio
  - product brand
  - landing page
  - personal brand
- Per-archetype branch questions.
- Optional image URL intent in the wizard.
- Weekly hours input for local-business setup.
- Editable persisted drafts.
- Save draft.
- Publish snapshot.
- Private owner published preview.
- In-Daymark site preview at `/sites/[siteSlug]`.

Daymark does **not** currently support:

- Final website hosting.
- Website export packages.
- Custom domains.
- Contact-provider delivery.
- Ecommerce.
- Booking.
- Real file upload or media placement from the wizard.
- Multi-page onboarding beyond the generated homepage.
- Drag-and-drop page composition.
- Full editable panels for every generated section.

---

## Strategic Decision

Do **not** add more ingestion complexity before confirming the post-ingestion completion loop.

The wizard now creates richer drafts than the editor can fully edit. The next product question is not "can we ask better setup questions?" It is:

> Can a non-technical owner turn the generated draft into a credible site they understand, can safely edit, can preview, and can eventually export?

The next three near-term moves are:

1. **Phase 1 Reality Audit And Source Sync**
2. **Editable Generated Sections**
3. **Export Package Direction And Handoff Scaffold**

They should happen in this order unless a user explicitly changes the priority.

---

## Move 1: Phase 1 Reality Audit And Source Sync

### Purpose

Create a clean, current, trustworthy baseline before more implementation. This move verifies the shipped product from the perspective of a real owner and repairs stale documentation that still describes the pre-wizard product.

### Why This Comes First

The repo has moved quickly. Some durable docs still describe the earlier product state, including the old single-field site creation flow and the old next-sprint recommendation. Starting implementation without a reality audit risks building from stale assumptions.

This move is intentionally not a feature sprint.

### Primary Questions

- Does the current product match the handoff summary?
- Can a new owner complete the full journey for each archetype?
- Where does the current editor prevent the user from finishing generated content?
- Which docs are now stale enough to mislead future work?
- Are the copy guardrails still accurate after wizard, folders, redo setup, and preview changes?

### Scope

#### In

- Run a source review of current routes and key flows.
- Review current product copy on `/`, `/app`, wizard, editor, redo setup, published preview, and `/sites/*`.
- Review generated output for all six archetypes.
- Review whether generated sections are editable, read-only, or missing metadata.
- Update stale durable docs that incorrectly describe current behavior.
- Produce a concrete findings document with prioritized follow-up work.

#### Out

- No new wizard questions.
- No new section editors.
- No export implementation.
- No file upload.
- No contact provider.
- No custom domains.
- No public hosting claims.
- No redesign of the whole app shell.
- No cleanup of unrelated historical sprint reports unless they actively misroute current work.

### Files To Inspect

Core orientation:

- `README.md`
- `docs/start-here.md`
- `docs/documentation-map.md`
- `docs/solutions/onboarding-wizard.md`
- `docs/solutions/site-manager.md`
- `src/user-stories.md`

Product routes:

- `src/app/(daymark)/page.tsx`
- `src/content/pages/product-home.content.ts`
- `src/app/(daymark)/sign-in/page.tsx`
- `src/app/(daymark)/app/page.tsx`
- `src/app/(daymark)/app/sites/new/page.tsx`
- `src/app/(daymark)/app/sites/[siteId]/editor/page.tsx`
- `src/app/(daymark)/app/sites/[siteId]/setup/page.tsx`
- `src/app/(daymark)/app/sites/[siteId]/published-preview/page.tsx`
- `src/app/sites/[siteSlug]/page.tsx`
- `src/app/sites/[siteSlug]/[pageSlug]/page.tsx`

Wizard and generated draft:

- `src/platform/onboarding/onboarding-types.ts`
- `src/platform/onboarding/recommend-archetype.ts`
- `src/platform/onboarding/get-wizard-branch-steps.ts`
- `src/platform/onboarding/validate-onboarding-answers.ts`
- `src/platform/onboarding/sanitize-onboarding-branch.ts`
- `src/platform/onboarding/apply-branch-personalization.ts`
- `src/platform/onboarding/build-onboarding-draft.ts`
- `src/platform/onboarding/create-site-from-onboarding.ts`
- `src/platform/onboarding/reapply-onboarding-to-site.ts`
- `src/platform/onboarding/wizard/onboarding-wizard.tsx`
- `src/platform/onboarding/wizard/wizard-branch-panels.tsx`

Editor completion:

- `src/platform/editor/editing/editor-draft-workspace.tsx`
- `src/platform/builder/builder-metadata-registry.ts`
- `src/platform/builder/panel/get-builder-panel-model.ts`
- `src/platform/builder/panel/builder-panel-model-summary.tsx`
- `src/platform/builder/editable-panel/editable-hero-section-panel.tsx`
- `src/platform/builder/editable-panel/editable-page-hero-section-panel.tsx`
- `src/platform/editor/editing/update-section-prop-path.ts`

Preview and publish:

- `src/platform/publishing/resolve-public-published-route.ts`
- `src/platform/publishing/public-site-shell.tsx`
- `src/platform/publishing/owner-published-preview-shell.tsx`
- `src/platform/publishing/validation/validate-publish-readiness.ts`
- `src/app/api/sites/[siteId]/publish/route.ts`

### Manual QA Matrix

Run the same owner journey for each archetype:

| Archetype | Required Journey |
| --------- | ---------------- |
| service business | Create site, answer offerings/service area/trust/contact/images/proof, open editor, save, publish, preview |
| local business | Create site, answer visit mode/location/hours/offerings/visit notes/local action/images/proof, open editor, save, publish, preview |
| studio portfolio | Create site, answer work type/specialties/inquiry/pricing/images/proof, open editor, save, publish, preview |
| product brand | Create site, answer offerings/images/proof, open editor, save, publish, preview |
| landing page | Create site, answer images/proof, open editor, save, publish, preview |
| personal brand | Create site, answer contact/images/proof, open editor, save, publish, preview |

For each journey, record:

- Which generated sections appear.
- Which generated sections are editable.
- Which generated sections are only read-only summaries.
- Whether the first-run checklist points to the right next action.
- Whether the user can confidently tell what to do after preview.
- Whether any copy implies hosting, contact delivery, upload, ecommerce, booking, or custom domain support that does not exist.

### Documentation Repairs Expected

At minimum, verify and likely update:

- `README.md` current status and documentation list.
- `docs/start-here.md` current status, routes, and next recommendation.
- `docs/documentation-map.md` direction section.

Do not rewrite every historical report. Historical sprint reports can remain historical as long as current entry docs clearly identify the active source of truth.

### Deliverables

- Updated current-state docs where stale.
- A new audit report or sprint report documenting:
  - product state verified
  - archetypes tested
  - editor completion gaps
  - copy gaps
  - recommended implementation order for Move 2
- No feature code unless the user explicitly authorizes a repair discovered during the audit.

### Acceptance Criteria

- A future developer can open `README.md` and `docs/start-here.md` without being sent to Sprint 10 as the next step.
- The current wizard, site manager, redo setup, folders, and preview model are reflected in active docs.
- All six archetype flows have been reviewed at source level, and runtime-tested where auth/local setup permits.
- The Move 2 scope is based on observed editor completion gaps, not assumption.

### Verification

Run these when possible:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm db:validate
```

If authenticated browser QA is blocked by Google OAuth or local credentials, document exactly where runtime testing stopped and which remaining steps were source-verified.

---

## Move 2: Editable Generated Sections

### Purpose

Let owners edit the sections that the wizard now generates. This closes the largest visible gap between a good setup flow and a finishable website.

### Why This Comes Second

The current editor can persist edits for `hero` and `page-hero` text. The wizard also generates `marketing-cta`, `faq-preview`, and sometimes `testimonials-preview`. If those remain read-only, Daymark can create a helpful draft but cannot yet help the owner finish it.

### Primary Questions

- Which generated section must become editable first to make the site finishable?
- Can the existing builder metadata drive editable forms instead of duplicating section-specific UI forever?
- How do we preserve honesty rules while allowing proof and CTA editing?
- How do we validate nested repeatable fields safely before saving?

### Recommended Implementation Order

Implement in small slices, not as one giant generic form engine.

#### Slice 2A: Marketing CTA Editing

This is the first implementation target.

Reason:

- CTA text and links are business-critical.
- CTA appears across archetypes.
- The shape is simpler than repeatable FAQ/testimonial arrays.
- It tests editing non-hero section fields without immediately solving repeatable list UI.

Editable fields:

- `props.title`
- `props.body`
- `props.ctaLabel`
- `props.ctaHref`
- `props.secondaryCtaLabel`
- `props.secondaryCtaHref`
- `variant` or `props.layout`, only if implementation can avoid ambiguity

Rules:

- Primary CTA label and href should be required when the section exists.
- Secondary CTA label and href must be paired.
- Internal links may be relative paths.
- External links must be valid `http` or `https`.
- Do not imply contact delivery is configured unless the link points to a real external contact path or an explicitly configured route.

#### Slice 2B: FAQ Preview Editing

Reason:

- Branch personalization often writes FAQ answers.
- Owners need to correct details after setup.
- FAQ editing introduces repeatable field UI, which is needed for testimonials later.

Editable fields:

- `props.title`
- `props.description`
- `props.items[]`
  - `question`
  - `answer`
- `props.viewAllLabel`
- `props.viewAllHref`

Rules:

- At least one question/answer pair if the section remains visible.
- Empty question or empty answer should block save or block publish, depending on chosen validation level.
- Provide add, remove, and reorder only if they can be implemented clearly. If not, add/remove first and defer reorder.
- Do not auto-generate unsupported claims.

#### Slice 2C: Testimonials Preview Editing

Reason:

- Proof is high-value but high-risk.
- The current honesty rule says testimonials appear only when `proof === "yes"`.
- Editing must not encourage fake proof.

Editable fields:

- `props.title`
- `props.description`
- `props.items[]`
  - `quote`
  - `attribution`

Rules:

- Never create fake testimonial copy.
- If an owner removes all quotes, either remove the section or mark it as publish-blocking until resolved.
- Add helper copy: only use testimonials, reviews, or client names you have permission to publish.
- Do not ask for roles, companies, ratings, or credentials unless the rendered module supports them.

### Scope

#### In

- Add persisted editable controls for generated non-hero sections.
- Reuse existing `EditorDraftWorkspace` save path.
- Reuse or extend builder metadata where practical.
- Keep edits scoped to the selected section.
- Preserve dirty-state navigation guard.
- Add unit tests around update helpers and validation where useful.
- Add focused manual QA for create → edit section → save → publish → preview.

#### Out

- No drag-and-drop.
- No add-section library.
- No delete-section workflow unless required for testimonial empty-state handling.
- No visual style editor.
- No arbitrary JSON editor.
- No file upload.
- No image placement.
- No contact provider.
- No export package.
- No new section types.
- No rewrite of `SchemaPageRenderer`.

### Files Likely To Change

Editor:

- `src/platform/editor/editing/editor-draft-workspace.tsx`
- `src/platform/editor/editing/update-section-prop-path.ts`
- new editable panel files under `src/platform/builder/editable-panel/`

Builder metadata:

- `src/platform/builder/builder-metadata-registry.ts`
- possibly `src/platform/builder/builder-metadata.ts`

Validation and warnings:

- `src/platform/editor/persisted-editor/draft-save-content-warnings.ts`
- `src/platform/publishing/validation/validate-publish-sections.ts`
- `src/platform/publishing/validation/validate-publish-readiness.ts`

Tests:

- existing onboarding tests if generated assumptions change
- new editor/update helper tests if new update helpers are added
- publish validation tests if blocker/warning behavior changes

### UI Requirements

Each editable section panel must:

- Clearly identify the section type.
- Explain whether changes are saved immediately or require Save draft.
- Use the existing Save draft control rather than its own separate save mechanism.
- Show required fields plainly.
- Preserve existing draft if a save fails.
- Avoid technical section IDs in the primary user-facing copy.

For repeatable items:

- Each item must have a visible label.
- Add/remove controls must not shift unrelated content unexpectedly.
- Empty item states must be obvious.
- Removal should require no modal unless it deletes substantial content; inline confirmation is acceptable.

### Acceptance Criteria

For `marketing-cta`:

- User can select a CTA section.
- User can edit title, body, primary CTA label, and primary CTA URL.
- User can save draft.
- Reloading the editor shows the saved CTA edits.
- Publishing creates a snapshot with the edited CTA.
- `/sites/[siteSlug]` preview renders the edited CTA.

For `faq-preview`:

- User can edit section heading and intro.
- User can edit at least existing question/answer pairs.
- User can save draft.
- Reloading the editor shows saved FAQ edits.
- Publishing creates a snapshot with edited FAQ content.
- Preview renders edited FAQ content.

For `testimonials-preview`:

- User can edit existing proof only when the section exists.
- User-facing copy warns against fake testimonials.
- User can save, publish, and preview edited proof.
- Empty or invalid proof cannot silently publish as fake credibility.

### Verification

Run:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Manual QA:

1. Create a service-business site with proof yes.
2. Edit hero, CTA, FAQ, and testimonial content.
3. Save draft.
4. Navigate away and back.
5. Confirm edits persist.
6. Publish snapshot.
7. Open private owner preview.
8. Open `/sites/[siteSlug]`.
9. Confirm the edited content renders in both previews.

Repeat a no-proof archetype to confirm testimonials are absent and no proof editing panel appears.

---

## Move 3: Export Package Direction And Handoff Scaffold

### Purpose

Turn Daymark's preview model into a believable path toward the customer's real website. Daymark explicitly does not host final customer sites. Therefore, export is the bridge from "site preview inside Daymark" to "deploy with the provider you choose."

### Why This Comes Third

Export should not come before users can finish the generated site. Once generated sections are editable enough, export becomes the next product promise to clarify.

This move should start with architecture and a small scaffold, not a full hosting integration.

### Primary Questions

- What exactly is the export artifact?
- Is the first export a ZIP, folder, static HTML/CSS/JS, or a minimal Next.js project?
- What snapshot is exported?
- How are assets included or referenced?
- What README or handoff instructions are included?
- What should happen when contact delivery is still unconfigured?
- How does export handle custom domains if Daymark does not manage them?

### Recommended Direction

Export should be snapshot-based, not draft-based.

The export source should be:

```txt
latest PublishedSnapshot for the site
```

Do not export unsaved local editor state. Do not export arbitrary PageDraft rows unless a later product decision explicitly changes this.

### Phase 3A: Export Architecture Planning

#### In

- Define export artifact shape.
- Define what files are included.
- Define snapshot input.
- Define unsupported feature handling.
- Define generated README content.
- Define whether export is synchronous or queued.
- Define first UI placement.

#### Out

- No ZIP implementation yet unless architecture is complete and explicitly approved.
- No hosting provider APIs.
- No custom domain automation.
- No DNS setup.
- No CI/CD.
- No payment or plan gating.
- No contact provider implementation.

#### Decisions To Make

| Decision | Recommended Default |
| -------- | ------------------- |
| Export source | Latest `PublishedSnapshot` |
| First artifact | ZIP or generated folder |
| Site format | Static HTML/CSS/JS if feasible; otherwise documented minimal project handoff |
| Assets | Include referenced local assets; document external URLs |
| Contact forms | Export honest disabled/placeholder behavior unless provider configured |
| Custom domains | Document as hosting-provider responsibility |
| UI label | "Export website package" |
| Required precondition | Site has at least one valid published snapshot |

### Phase 3B: Export Handoff Scaffold

After architecture is approved, create a minimal scaffold that proves the product path without pretending hosting exists.

Possible first scaffold:

- Add an owner-only export page or panel:
  - `/app/sites/[siteId]/export`
  - or an export card near publish/preview controls.
- Show current export readiness:
  - latest snapshot date
  - pages included
  - known unsupported items
  - contact delivery warning
- Provide "Export package coming soon" if implementation is not ready.
- Or, if implementation is approved, generate a basic package from the latest snapshot.

### Files To Inspect

Publish and snapshot:

- `src/platform/publishing/published-snapshot-payload.ts`
- `src/platform/publishing/published-snapshot-json.ts`
- `src/platform/publishing/resolve-owner-published-preview.ts`
- `src/platform/publishing/resolve-public-published-route.ts`
- `src/app/api/sites/[siteId]/publish/route.ts`

Rendering:

- `src/platform/rendering/schema-page-renderer.tsx`
- `src/platform/rendering/schema-preview-shell.tsx`
- `src/platform/publishing/public-site-shell.tsx`

App routes:

- `src/app/(daymark)/app/sites/[siteId]/editor/page.tsx`
- `src/app/(daymark)/app/sites/[siteId]/published-preview/page.tsx`
- potential new route: `src/app/(daymark)/app/sites/[siteId]/export/page.tsx`

Validation:

- `src/platform/publishing/validation/validate-publish-readiness.ts`
- `src/platform/publishing/validation/publish-validation-types.ts`

### Export Readiness Rules

An export should be blocked or marked unavailable when:

- The user is not the site owner.
- The site has no `PublishedSnapshot`.
- The latest snapshot cannot be parsed.
- Publish validation has unresolved blockers.

An export should warn, but not necessarily block, when:

- Contact delivery is not configured.
- Some images are external URLs.
- The user has skipped optional proof or image content.
- The site preview is available only inside Daymark until exported.

### Acceptance Criteria For Architecture

- A future implementation sprint knows the exact export source, artifact shape, route/API boundary, and user-facing language.
- The architecture does not imply Daymark hosts final websites.
- Contact, domains, and provider deployment are honestly deferred.
- Export cannot use stale draft data by accident.

### Acceptance Criteria For First Scaffold

- Owner can see whether a site is export-ready.
- Owner can see which snapshot would be exported.
- Owner can see what Daymark does and does not provide.
- No public visitor can access export controls.
- The UI does not claim custom domains, hosting automation, or provider deployment.

### Verification

Run:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Manual QA:

1. Visit export UI for a draft-only site.
2. Confirm export is unavailable with plain explanation.
3. Publish a snapshot.
4. Visit export UI again.
5. Confirm latest snapshot metadata appears.
6. Confirm export language says package/handoff, not Daymark hosting.

---

## Recommended Sprint Breakdown

### Sprint A: Reality Audit And Current-State Docs

Type: review / documentation repair

Output:

- Current-state audit report.
- Updated `README.md`, `docs/start-here.md`, and `docs/documentation-map.md`.
- Confirmed Move 2 implementation order.

Do not implement section editing in this sprint unless the user explicitly changes scope.

### Sprint B: Editable CTA Section

Type: implementation

Output:

- Persisted editing for `marketing-cta`.
- Save/publish/preview verified.
- Tests for helper changes.

### Sprint C: Editable FAQ Section

Type: implementation

Output:

- Persisted editing for `faq-preview`.
- Repeatable question/answer UI.
- Save/publish/preview verified.

### Sprint D: Editable Testimonials Section

Type: implementation

Output:

- Persisted editing for `testimonials-preview`.
- Honesty guardrails visible in UI and validation.
- Save/publish/preview verified.

### Sprint E: Export Architecture Planning

Type: planning

Output:

- Export package architecture document.
- Explicit artifact decision.
- Route/API boundaries.
- Scaffold recommendation.

### Sprint F: Export Handoff Scaffold

Type: implementation

Output:

- Owner-only export readiness surface.
- Snapshot metadata and honest unsupported-feature messaging.
- No provider hosting integration.

---

## Global Non-Goals

The following work must not be included in these three moves unless the user explicitly re-scopes:

- Drag-and-drop builder.
- Full module library.
- New archetype categories.
- More wizard branch questions.
- File upload/media pipeline.
- Image placement editor.
- Contact provider integration.
- Ecommerce.
- Booking.
- Payments.
- User roles or agency workspace.
- Franchise dashboards.
- Custom domain setup.
- Hosting provider API integration.
- AI content generation.
- Automatic deployment.
- Rewriting `/recipes/*` into editor seeds.

---

## Product Language Rules

Use:

- "Save draft"
- "Publish snapshot"
- "Private owner preview"
- "Site preview inside Daymark"
- "Export website package"
- "Host with the provider you choose"

Avoid:

- "Go live on Daymark"
- "Your final website is hosted here"
- "Custom domain ready"
- "Contact form is working" unless delivery is configured
- "Upload images" for wizard URL paste
- "Public website" when referring to `/sites/[siteSlug]` as final hosting

---

## Final Recommendation

Start with **Sprint A: Reality Audit And Current-State Docs**.

Then implement editable generated sections in the order:

1. `marketing-cta`
2. `faq-preview`
3. `testimonials-preview`

Only after those are usable should Daymark move into export package architecture and scaffold work.

This sequence keeps Daymark focused on the owner's actual completion path:

```txt
wizard answers
  -> generated draft
  -> owner edits all important generated content
  -> save draft
  -> publish snapshot
  -> preview inside Daymark
  -> export package for external hosting
```
