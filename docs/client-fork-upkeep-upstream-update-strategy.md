# Client Fork Upkeep And Upstream Update Strategy

**Phase 3 Lane E — planning only.** How launched client forks stay maintainable and how AtlasFront main improvements may flow into forks **without** overwriting client-specific work.

Related: [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`gated-work-registry.md`](gated-work-registry.md), [`framework-backlog.md`](framework-backlog.md).

Sprint 085 — **no real upstream merge/rebase/cherry-pick**, no fake fork records, no automation. Guardrails: [`gated-work-registry.md`](gated-work-registry.md) — cite relevant categories only.

---

## 1. Client Fork Upkeep Purpose

**Client fork upkeep** keeps launched client sites maintainable over time while **protecting** client-specific customization.

Fork upkeep is **not** automatically:

- real maintenance work (use `MNT-###` per post-launch §14–§30),
- a support SLA or priced update,
- a legal obligation,
- a full upstream merge of AtlasFront main,
- package extraction, generator/CLI, or Road Repave execution,
- automated fork sync tooling.

It **is** the discipline of: knowing what belongs in the fork vs main, when to port AtlasFront improvements, how to report conflicts, and how to verify after changes.

---

## 2. AtlasFront Main Vs Client Fork Boundary

| Location | Contains |
| -------- | -------- |
| **AtlasFront main** | Reusable framework/product docs, templates, Core/modules/recipes, workflow guidance — **no filled private client records** |
| **Client fork** | Client content (`src/content/`), config (`src/config/`), assets, styling choices, filled `CLIENT-*` records, `MNT-###` / `CR-###` logs, launch/handoff records, client-specific routes/recipe adoption |

**Rule:** Client-specific work stays in the fork unless repeated reuse proves a **framework sprint** in main ([`sprint-decision-checklist.md`](sprint-decision-checklist.md)).

Recipes in main (`serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`) are **reference** — client forks adopt per [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md). Upstream `/` remains framework reference — do not replace with client branding in main.

---

## 3. Upstream Update Definition

An **upstream update** is a **deliberate decision** to bring a relevant AtlasFront main improvement into an existing client fork.

It may be executed by (planning level only — choose per situation):

| Method | When it tends to fit |
| ------ | -------------------- |
| **Manual port** | Docs/process, highly customized forks, selective file copy |
| **Cherry-pick** | Isolated commits with clear scope |
| **Merge** | Clean fork relationship; risk understood; few client divergences |
| **Rebase** | Rare for client forks — high conflict risk; plan carefully |
| **Copied workflow/doc update** | Process improvement with no `src/` conflict |

Do **not** use force-push or casual overwrite of client branches. Document the chosen approach in the maintenance sprint plan (§27a) and report (§12e).

---

## 4. Upstream Update Candidate Types

| Type | Fork applicability | Caution |
| ---- | ------------------ | ------- |
| Workflow doc improvement | High (process in fork notes) | Low `src/` risk |
| Bug fix | High if fork shares affected code | Verify client overrides |
| Accessibility/usability fix | High when same module/recipe | Visual check |
| Reusable component improvement | Medium–high | May touch shared patterns client customized |
| Recipe/section improvement | Medium | Client may have omitted sections or custom order |
| Feature module improvement | Medium | services, gallery, faq, testimonials, team, contact |
| Asset/media workflow improvement | High (docs) | Low if docs-only |
| Contact workflow improvement | Medium | **Outcome 1/2/3** — do not change without approval |
| Maintenance/reporting workflow | High (templates in fork) | Docs/process |
| Security/dependency/config | Medium–high | Test full build; note breaking changes |
| Framework/Core candidate | Backlog only in main | **Do not** silently port “nice idea” from one client |

Gated platform work (CMS, ecommerce, booking, provider, automation, extraction) — see [`gated-work-registry.md`](gated-work-registry.md) §4; usually **not** a routine upstream port.

---

## 5. Upstream Update Decision Model

### Consider applying when

- Fix addresses an issue **reproduced in the client fork**
- Improvement affects **shared framework code** the fork still uses
- Doc/process change helps **ongoing maintenance** in the fork
- Accessibility/usability fix applies to fork routes/modules
- Bug/regression in fork matches fixed upstream behavior
- Client requests an improvement that exists upstream
- Repeated maintenance pain suggests upstream port would help

### Skip or defer when

- Update irrelevant to this fork (wrong recipe, module not used)
- Would **overwrite** client copy, assets, brand, section order, contact path, or metadata
- Requires **gated work** without CR/authorization
- Changes **visual identity** or **contact outcome** without approval
- Adds **scope** (→ **CR** or §33 future-phase)
- **Major conflicts** — defer until discovery/planned sprint
- Fork is **stable** and benefit does not justify risk
- Item belongs in **§33** future-phase, not now

**Decision labels:** Apply | Skip | Defer | Needs discovery

---

## 6. Client Customization Protection

**Never blindly overwrite client-specific customization with AtlasFront starter/reference defaults.**

Protect in the fork:

| Area | Examples |
| ---- | -------- |
| Copy | `src/content/pages/*.content.ts`, section copy |
| Assets | `public/`, client images, logo, favicon, OG |
| Brand | Colors, typography, tokens in `globals.css` / theme |
| Structure | Section order, omitted recipe slots, custom routes |
| Contact | Approved Outcome 1/2/3 path — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| Metadata | Title, description, sitemap entries |
| Overrides | Client-specific components or fork-only patches |
| Records | Filled `CLIENT-*`, handoff §9/§10, §32/§33 registers |

Before any port: list **client-specific areas at risk** in the update plan.

---

## 7. Update Planning Checklist

Copy into **client fork** or private PM **before** attempting an upstream update. Not in AtlasFront main.

```markdown
# Upstream Update Plan — [title]

- **Client fork / project reference:**
- **AtlasFront source commit/range:** (main SHA or range — read-only reference)
- **Target client fork branch:**
- **Update type:** (from §4 table)
- **Reason for update:**
- **Chosen method:** manual port | cherry-pick | merge | rebase | docs-only
- **Affected files/areas:** (paths or categories)
- **Client-specific areas at risk:**
- **Related MNT-### / CR-### / §32 ref / §33 ref:**
- **Expected conflicts:** (files or “none known”)
- **Verification plan:** (§10)
- **Rollback/revert plan:** (commit SHA or branch to restore)
- **Client input needed:** (Y/N — what)
- **Decision:** apply | skip | defer | needs discovery
```

No pricing, legal, SLA, or response-time fields.

When update changes fork `src/` or live behavior → treat as **maintenance sprint** (post-launch §27a + §12e).

---

## 8. Merge / Cherry-Pick / Manual Port Guidance

| Method | Planning notes |
| ------ | -------------- |
| **Manual port** | Safest for customized forks; copy diff hunks; document every file |
| **Cherry-pick** | One or few commits; verify each file against client overrides |
| **Merge** | Only when fork divergence is understood; expect conflict resolution time |
| **Rebase** | High risk for long-lived client forks — avoid unless expert review |

**Never** force-push client remotes or overwrite client `main` without explicit client/process approval.

Record in §12e: method, source commit(s), conflicts resolved, verification outcome.

---

## 9. Conflict Reporting

When AtlasFront change and client customization disagree, log in fork notes and maintenance report:

| Field | Purpose |
| ----- | ------- |
| Conflicting file | Path |
| AtlasFront change | What upstream introduced |
| Client customization | What must be preserved |
| Decision | Keep client / take upstream / hybrid / defer |
| Owner | Who resolves |
| Verification needed | Route/module check |
| Client input needed? | Y/N |
| Routed to | MNT / CR / §33 / framework candidate / none |

Unresolved conflicts → **stop** (§15) until decided.

---

## 10. Verification After Upstream Update

Run **in the client fork** after any update that touches code:

```bash
git status
pnpm lint
pnpm typecheck
pnpm build
```

**Manual checks** (as relevant):

| Check | Why |
| ----- | --- |
| Affected routes load | No broken pages |
| Client copy still present | No starter leak |
| Client assets present | Logo, gallery, OG |
| Contact path matches approved outcome | No silent Outcome change |
| Visual / no-clone identity | Not default starter look |
| Feature modules touched | services, gallery, contact, etc. |
| §32 / §33 / handoff tables | Update if limitation/future-phase affected |
| No reference-only demo copy | Replace or document temp |

Route baseline on uncustomized copy is often **~27 routes** — note count if routes added/removed.

Do not add automated fork sync tooling in Sprint 085.

---

## 11. Maintenance Sprint Integration

Use **maintenance sprint** process when upstream update:

- Changes client fork files,
- Addresses `MNT-###`,
- Resolves §32 known limitation,
- Touches live behavior,
- Needs verification/reporting or client input,
- Has material conflict risk.

**§27a plan** — add upstream fields (see post-launch §34 / template §12e).

**§12e report** — document source commit, method, conflicts, verification, next action.

Upstream-only doc/template sync with **no** `src/` change may use a lightweight note in fork PM — still no fake records in AtlasFront main.

---

## 12. MNT / CR / Future-Phase / Known Limitation Integration

| Workflow | Upstream link |
| -------- | ------------- |
| **MNT** | Client may request “apply AtlasFront fix”; classify §17; plan upstream port in §27a |
| **CR** | Upstream port that **changes scope**, contact outcome, or adds modules → **CR-###** before implement |
| **§32 limitation** | Upstream fix may **resolve** limitation; update register; or stay open if skipped |
| **§33 future-phase** | Upstream may **enable** deferred work — promote via CR/§33, not silent port of gated features |

**Skip upstream** when limitation is accepted-as-is or item is deferred future-phase only.

---

## 13. Framework / Core Candidate Integration

**Canonical capture:** [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md).

Fork upkeep and upstream attempts may signal candidates: repeated conflict, manual port pain, override risk, verification gap, drift. **One fork pain** → fork-only fix. **Repeated signal** → capture workflow → backlog → sprint checklist. **Not** automatic Core.

---

## 14. Client Communication / Record Placement

| Record | Location |
| ------ | -------- |
| Upstream update plan | Client fork / private PM |
| Conflict log | Client fork notes + §12e |
| Filled handoff/MNT/CR | Client fork only |
| Reusable strategy | AtlasFront `docs/` (this file) |

Client-facing wording: plain language — “framework improvement available for your site” — not git jargon unless technical audience.

No pricing, legal, or SLA terms in these docs.

---

## 15. Stop Conditions

**Stop before applying** an upstream update when:

- Client fork state unclear or dirty uncommitted work
- Missing client input for contact/visual/scope decisions
- Update would overwrite protected customization (§6)
- Contact **outcome** would change without approval
- Visual identity would change without approval
- Update introduces **gated work** ([`gated-work-registry.md`](gated-work-registry.md) §4)
- Requires **architecture** decision (package extraction, repave, generator) — gated §5
- Should remain **§33** future-phase
- **Unresolved conflicts** without decision
- **Verification plan** missing
- Private client data would be copied into AtlasFront main
- Pricing/legal/SLA questions arise (outside AtlasFront docs)

---

## 16. Prompt Hygiene

Sprint prompts should reference [`gated-work-registry.md`](gated-work-registry.md) with **sprint-specific** items only — not the full registry or Road Repave boilerplate.

Upstream merge **automation** remains gated per registry §7 until explicitly authorized.

---

*Client fork upkeep and upstream update strategy — Sprint 085 (Lane E).*
