# Open Design Integration

How **Open Design** fits into the Daymark / AtlasFront workflow. This is a workflow-alignment document. Open Design output is **design intake**, not drop-in production code.

> **One-line model:** Product owner + Open Design decide visual direction → planning plans product/architecture fit → engineering implements approved, scoped work safely → AtlasFront is touched only for genuinely reusable framework needs.

---

## 1. Roles

| Lane | Owner | Responsibility |
| ---- | ----- | -------------- |
| **Visual direction** | Product owner **+ Open Design** | Co-design visual style, layouts, components, mood, color, type, imagery, UI hierarchy, customer-flow concepts. The product owner is an active co-designer and the final visual decision-maker — not just a reviewer. |
| **Planning / scope** | planning | Evaluate whether agreed design fits the product model, conflicts with Daymark rules, implies unfinished features, and whether work belongs in Daymark, AtlasFront, or both; sequence what engineering does next. |
| **Implementation / repo safety** | engineering | Inspect handoffs, evaluate fit against the real codebase, decide repo ownership, preserve working behavior, report framework needs, implement only approved scoped work. |
| **Reusable framework** | AtlasFront | Lower-level reusable support — only when the reuse case is clear. |
| **Customer product** | Daymark | Default home for customer-facing UI and product-specific components. |

---

## 2. Workflow

```text
Product owner identifies a visual need
        ↓
Product owner co-designs with Open Design (drafts, revisions, alternatives)
        ↓
Product owner approves specific visual ideas for technical review
        ↓
Decisions relayed to planning + engineering
        ↓
planning + engineering evaluate feasibility, repo ownership, architecture fit
        ↓
Decision: Daymark-only · add AtlasFront support · coordinate both · defer
        ↓
engineering implements approved work safely → reports → planning plans next step
```

---

## 3. Design intake is not production

Open Design output — even when it looks like code — is a **visual proposal / design handoff / design intake**. It must be inspected and translated into the existing architecture, never merged blindly.

A prototype, "visual lock," or export-flow handoff means **documented design direction**, not a runtime feature. It does **not** imply:

- the app has the feature,
- a route's behavior changed,
- the export system exists,
- the user can access it at runtime.

engineering preserves this prototype-vs-runtime distinction in every report and commit.

The project already has working foundations that visual work must not silently replace or break: app routes, product homepage, dashboard surfaces, editor/builder foundations, Save Draft, Publish Snapshot, preview route behavior, the Daymark/AtlasFront split, and the product language/preview-export rules.

---

## 4. The `design-handoffs/` intake area

`design-handoffs/` (repo root) is the design intake area. engineering inspects it before implementing any Open-Design-driven visual work. Expected contents: visual-lock handoffs, export-flow handoffs, screenshots, mockups, design notes, decision records, prototype-only files, and handoff documents for planning/engineering.

**Honesty rule:** content in `design-handoffs/` does **not** mean the runtime app changed. If a CHANGELOG entry says a visual-lock/export-flow handoff exists, the corresponding files **must** exist in `design-handoffs/`. Do not claim handoff content that is not on disk.

See [`../../design-handoffs/README.md`](../../design-handoffs/README.md) for the intake folder's own guidance.

---

## 5. Daymark vs AtlasFront ownership

**Default: Daymark.** Marketing homepage, sign-in polish, dashboard UI, editor/builder UI, preview modal, export flow UI, onboarding/setup visuals, hosting-walkthrough UI, customer navigation and copy layout, product-specific components.

**AtlasFront only when reuse is clear:** reusable rendering support, shared theme/token infrastructure, reusable section patterns, shared component primitives, reusable builder/editor contracts, framework-level styling hooks — capabilities meant to serve more than just Daymark.

Do not put Daymark-specific product screens into AtlasFront. Do not move code into AtlasFront just because it "looks reusable" — the reuse case must be explicit. **If uncertain, report the uncertainty instead of guessing**, and any AtlasFront change is a separate, product-owner-approved follow-up.

---

## 6. Product model rules to preserve

Daymark is **not** the final host for customer websites.

```text
Daymark = build, edit, preview, prepare export
Customer host/provider = final website destination
```

- `/sites/[siteSlug]` = Daymark **preview / export-verification** route — never described as the customer's final hosted site.
- Approved language: `Save Draft`, `Preview site`, `Publish Snapshot`, `Generate Export Code`, `Export-ready version`, `Hosting handoff`, `Host Setup Walkthrough`.
- Avoid implying: Daymark hosts the final site, export already exists when it doesn't, automatic hosting, Daymark logging into customer host accounts, or customers "going live on Daymark."

---

## 7. Current visual direction

Premium and polished · friendly and guided · a little creative and visual · clear enough for non-technical users. Trustworthy, beginner-friendly without feeling cheap. Avoid: childish, generic-SaaS-bland, intimidatingly technical, corporate/cold, too flashy to trust, too minimal to guide, or developer-tool-first. (Current direction, not a permanent rule.)

---

## 8. engineering's review checklist for any Open Design output

1. What files were created? 2. Which screens/flows do they apply to? 3. Approved direction vs rough concept? 4. What product behavior is implied? 5. Conflicts with the preview/export model? 6. Daymark-only? 7. Needs AtlasFront support? 8. Needs coordinated Daymark+AtlasFront changes? 9. Implies unbuilt features? 10. Safe to implement now? 11. Defer what? 12. Needs product-owner clarification? 13. Verification needed after implementation?

---

## 9. Design Decision Handoff format

When a visual decision is agreed, expect (or normalize handoffs into) this structure:

```text
# Design Decision Handoff
## Design Area
## Approved Visual Direction
## Screens Affected
## Elements To Add
## Elements To Remove
## Elements To Change
## Visual Style Notes
## Assets Created
## Functionality Implied
## Daymark Fit
## Possible AtlasFront Need
## Questions For planning / engineering
## Do Not Implement Yet
```

---

## 10. Guardrails

**engineering will not:** blindly merge design-generated code; overwrite working routes without scope approval; move Daymark UI into AtlasFront without a clear reuse reason; rename product concepts without approval; imply Daymark final hosting; mark prototype handoffs as runtime features; implement export unless explicitly scoped; skip the release-cut checklist when merging capability work ([`release-cut-checklist.md`](release-cut-checklist.md)); commit unrelated files; or make broad redesigns from a handoff without product-owner approval.

**engineering will:** preserve the repo split; treat `design-handoffs/` as intake; keep implementation scoped and reviewable; distinguish prototype from runtime; report when AtlasFront support may be needed; keep Daymark UI in Daymark by default; run appropriate checks; update docs/changelog honestly; and surface — rather than silently apply — any implementation constraint that would override approved visual direction.

> The goal is seamless integration, not a glitter cannon fired into the source tree.
