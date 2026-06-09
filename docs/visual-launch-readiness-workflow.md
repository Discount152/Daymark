# Visual Launch Readiness Workflow

Single reader path for **asset, branding, visual QA, and token safety** in AtlasFront **client forks** — from intake through deploy.

Related: [`asset-visual-launch-qa-alignment-report.md`](asset-visual-launch-qa-alignment-report.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

Sprint 065 — **workflow only**; no source changes, no fake assets, no runtime preset switching.

---

## Purpose

Visual launch readiness was spread across asset, favicon/OG, gallery, token, and checklist docs. This file is the **hub** — use it to pick the right state, category, and next doc.

**AtlasFront main** is framework/starter — missing client assets are expected. **Client forks** own final logo, favicon, OG, gallery files, and brand tokens.

---

## Readiness States

### 1. Draft / Starter State

**Use when:**

- Developing AtlasFront as framework/reference
- Client content not final
- Brand assets missing (logo, favicon, OG, gallery images)

**Expected:**

- `pnpm dev` / `pnpm build` continue
- Starter uses **text-only** header (`siteConfig.name`) — no logo image in Core
- `public/` has default Next placeholder SVGs only — **no** client favicon/OG in main
- Gallery items may omit `image` — honest placeholders
- Do **not** add fake client logos, favicons, OG images, or portfolio photos to AtlasFront main

**Docs:** [`starter-readiness-checklist.md`](starter-readiness-checklist.md) for framework; not [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

### 2. Local Client Preview State

**Use when:**

- Client fork exists; copy/config partially adapted
- Some assets pending; internal/stakeholder review

**Expected:**

- Missing assets **allowed** if tracked in intake/fork notes
- Preview notes list: temporary, missing, awaiting approval
- Run [`local-preview-checklist.md`](local-preview-checklist.md)
- If tokens/visuals changed: [`token-change-safety-gate.md`](token-change-safety-gate.md) → [`visual-qa-checklist.md`](visual-qa-checklist.md)
- Do **not** treat starter/reference assets as client-final

**Stop preview sign-off if:** illegible contrast, broken layout, or assets misrepresented as final without documentation.

---

### 3. Public Launch Candidate State

**Use when:**

- Real client site targets public deployment
- Visual assets should be final, approved, client-owned

**Expected:**

| Category | Launch expectation |
| -------- | ------------------ |
| **Logo** | Final file in header **or** documented text-only brand |
| **Favicon** | Final in client fork **or** Yellow written acceptance |
| **OG / social** | Final image wired in metadata **or** Yellow acceptance |
| **Gallery** | Launch-ready per [`gallery-asset-workflow.md`](gallery-asset-workflow.md) when gallery is primary proof |
| **Brand tokens** | Edited in client `globals.css`; token gate + visual QA complete |
| **Typography** | Client font choice QA’d if Geist replaced |

**Gate:** [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) (Green / Yellow / Red).

---

## Asset Categories (quick map)

| Category | Primary docs | Preview OK? | Launch |
| -------- | ------------ | ------------- | ------ |
| **Logo** | [`asset-starter-pack.md`](asset-starter-pack.md) | Text-only or placeholder | Final or documented text-brand |
| **Favicon** | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) | Missing/deferred | Final or Yellow acceptance |
| **OG / social** | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) | Metadata copy OK; image deferred | Final or Yellow acceptance |
| **Gallery** | [`gallery-asset-workflow.md`](gallery-asset-workflow.md) | No / partial / launch-ready states | Launch-ready if primary proof section |
| **Brand colors / tokens** | [`token-change-safety-gate.md`](token-change-safety-gate.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) | Draft tokens OK | QA after changes; no static preset files in Core |
| **Typography / styling** | [`visual-qa-checklist.md`](visual-qa-checklist.md) | Starter typography OK | Client fonts QA’d if changed |

**Paths:** Client files under `public/` (e.g. `public/logos/`, `public/images/og/`, `public/images/gallery/`). Conventions: [`assets-and-media.md`](assets-and-media.md).

**Source facts (main @ Sprint 065):** `buildRootMetadata()` — OG title/description, **no default `openGraph.images`**; no `favicon.ico` in `public/`.

---

## Reader Path (intake → deploy)

| Step | Action | Docs |
| ---- | ------ | ---- |
| **1. Intake / kickoff** | Collect asset list, recipe, visual direction | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`asset-starter-pack.md`](asset-starter-pack.md) quick table |
| **2. Asset collection** | Logo, favicon, OG, gallery, licensing | [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| **3. Fork setup** | Place files in `public/`; wire content/metadata | [`client-fork-procedure.md`](client-fork-procedure.md) |
| **4. Token / brand colors** (if needed) | Edit client `globals.css` only | [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`token-change-safety-gate.md`](token-change-safety-gate.md) |
| **5. Local preview** | Route smoke; document gaps | [`local-preview-checklist.md`](local-preview-checklist.md) |
| **6. Visual QA** | Contrast, layout, key routes | [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| **7. Launch readiness** | Green/Yellow/Red + contact gate | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| **8. Deploy** | `NEXT_PUBLIC_SITE_URL`, production smoke | [`first-deploy-checklist.md`](first-deploy-checklist.md), [`deployment-runbook.md`](deployment-runbook.md) |

Full delivery chain: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

## Launch-Blocking vs Non-Blocking (visual)

| Issue | Usually non-blocking (preview) | Usually launch-blocking |
| ----- | ------------------------------ | ------------------------ |
| Missing gallery images | Yes — if documented | Yes — when `/gallery` is primary proof |
| Missing favicon | Yes | No — unless Yellow accepted |
| Missing OG image | Yes | No — unless Yellow accepted |
| Missing logo (text brand) | Yes | No — if deliberate text-only documented |
| Wrong/starter OG on production | — | Yes |
| Illegible token contrast | — | Yes |
| Unlicensed client photography | — | Yes |

---

## Future-Only (do not implement in Sprint 065)

- Runtime visual preset switching
- Static visual preset token files in Core (Stage C2)
- Config-selected recipe switching
- Runtime validation of assets/content
- Generated asset manifests / automated image audits
- CMS-managed media / client admin asset UI
- Package extraction / generator CLI
- Road Repave Audit execution

See [`visual-preset-strategy.md`](visual-preset-strategy.md), [`framework-backlog.md`](framework-backlog.md).

---

*Visual launch readiness workflow version: Sprint 065.*
