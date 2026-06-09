# Visual QA Checklist

Practical **visual quality and contrast review** for AtlasFront **client forks** after token, branding, or layout changes.

Related: [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`theme-token-audit.md`](theme-token-audit.md).

Sprint 034 — **QA gate only**; not a theme system.

---

## Purpose

Use this checklist **after client-specific visual/token changes** to decide whether a draft is **visually ready for local or client review**.

It makes clear:

- **Not public launch approval** — use [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) for launch.
- **Not formal WCAG certification** — dedicated tooling/review required for compliance claims.
- **Not client brand sign-off** — stakeholder approval is separate.
- **Practical visual QA** for AtlasFront client forks before presenting a draft.

Run after [`token-change-safety-gate.md`](token-change-safety-gate.md) verification steps when tokens changed.

### Pass / stop

| Result | Meaning |
| ------ | ------- |
| **Pass** | No critical contrast/readability failures; limitations documented → **continue** to local preview / client review |
| **Stop** | Illegible text, broken layout on key routes, or missing assets misrepresented as final → fix before calling draft ready |

---

## When To Use

Run after:

- Manual visual preset adoption ([`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md))
- Semantic token changes in `globals.css`
- Brand color or typography/font changes
- Homepage recipe adoption or section omission
- Logo, favicon, OG, or gallery asset updates
- Major content or layout changes affecting first impression

Also run before calling a client draft **ready for local review** in [`local-preview-checklist.md`](local-preview-checklist.md).

---

## Required Review Contexts

| Context | How to check |
| ------- | ------------ |
| **Desktop** | Default browser width (~1280px+) |
| **Tablet / narrow** | ~768px viewport |
| **Mobile** | ~375px viewport; nav wrap |
| **Light / dark system** | OS light and dark if client tokens override `prefers-color-scheme` block |
| **Homepage** | Client `/` or recipe homepage |
| **Services** | `/services` + one `/services/[slug]` |
| **Contact** | `/contact` + form readability |
| **Gallery / cards** | `/gallery` if in scope |
| **Legal** | `/privacy`, `/terms` if linked in footer |

Client forks may omit routes — review **active** routes only.

AtlasFront main: optionally `/recipes/service-business` when validating recipe preview (not a client site).

---

## Visual First Impression

| Check | OK |
| ----- | -- |
| Site name / identity obvious in header | |
| Homepage feels intentional for the client (not accidental starter) | |
| Layout not broken at first glance | |
| Page hierarchy clear (hero → sections → CTA) | |
| Primary CTAs visible without hunting | |
| Important message readable above the fold on mobile | |
| No obvious AtlasFront **reference** copy (module roadmap, framework principles) on client draft | |
| Recipe preview used intentionally if applicable | |

---

## Contrast / Readability

**Practical review only** — not formal WCAG unless separately tested.

| Check | OK |
| ----- | -- |
| Body text (`--foreground` on `--background`) readable | |
| Muted text (`--muted-foreground`) not too faint on background and cards | |
| Primary button text readable on `--primary` | |
| Secondary / outline buttons readable on surfaces | |
| Button hover states distinguishable | |
| Focus rings visible (`--ring`) on links and buttons | |
| Inline and nav links visible | |
| Footer text readable | |
| Card body text readable on `bg-surface` | |
| Form labels readable | |
| Input/textarea text and placeholders readable | |
| `FormMessage` error text readable if shown | |
| Success/warning/info tokens readable if used | |

---

## Component Checks

Verify semantic tokens work across Core usage (inspect in browser):

| Component | What to verify |
| --------- | -------------- |
| **Button** | Primary, secondary, outline variants; link mode |
| **Card** | Border, surface, text contrast |
| **Badge** | Text on badge background |
| **Input** | Border, focus ring, text |
| **Textarea** | Same as input |
| **FormMessage** | Error/destructive readability |
| **SiteHeader** | Nav idle/hover; site name |
| **SiteFooter** | Links and muted text |
| **Section** | `default`, `muted`, `elevated` tones — no band clashes |
| **serviceBusiness recipe** | Hero, value cards, service cards, process, testimonials, CTA bands |

---

## Layout / Spacing Checks

| Check | OK |
| ----- | -- |
| No obviously cramped section padding | |
| No accidental huge empty gaps between bands | |
| Grids stack cleanly on mobile | |
| Hero CTAs wrap without overflow | |
| Service/testimonial cards align reasonably | |
| Long service or testimonial text does not break card layout | |
| Header/footer do not overlap content | |

---

## Asset Checks

| Check | OK |
| ----- | -- |
| Logo displays if configured | |
| Favicon present or deferral documented | |
| OG image path reviewed if configured | |
| Gallery placeholders intentional (labeled if demo) | |
| Missing images use acceptable placeholders — layout not broken | |
| Meaningful `alt` text where images used | |

See [`assets-and-media.md`](assets-and-media.md).

---

## Contact / Form Checks

| Check | OK |
| ----- | -- |
| Contact page states delivery status honestly (501 stub if no provider) | |
| Form fields readable and usable | |
| Submit button visible and clickable | |
| Not-configured / error messaging readable | |
| Site does **not** imply email is sent when provider not configured | |

See [`contact-provider-contract.md`](contact-provider-contract.md).

---

## Visual QA Outcomes

| Outcome | Meaning |
| ------- | ------- |
| **Pass** | Ready for local/client visual review |
| **Pass with notes** | Reviewable; document limitations (placeholders, contrast notes, deferred assets) |
| **Fail** | Do not present until blockers fixed |

---

## Visual Blockers

Treat as **fail** until resolved:

- Unreadable body, button, or nav text
- Invisible or indistinguishable CTAs
- Broken navigation or footer links
- Broken responsive layout (horizontal scroll, clipped content)
- Starter/reference framework copy visible on client draft unintentionally
- Contact form **visually implies** working delivery when not configured
- Missing critical client identity (wrong name, obvious placeholder business)
- Severe contrast issues on primary reading paths

---

## Report Template

Save in **client copy**:

```markdown
# Visual QA Report

## Site / Client

## Date

## Visual Direction

(concept preset label or client brief)

## Routes Reviewed

## Device Widths Checked

(desktop, tablet, mobile; light/dark if relevant)

## Pass / Pass With Notes / Fail

## Contrast Notes

## Component Notes

## Layout Notes

## Asset Notes

## Contact/Form Notes

## Required Fixes Before Review

## Launch-Only Follow-Ups

(items OK for draft but must fix before public launch)
```

---

## Relationship To Launch

| Gate | Doc |
| ---- | --- |
| Local draft review | [`local-preview-checklist.md`](local-preview-checklist.md) |
| Visual QA (this doc) | After token/visual changes |
| Public launch | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |

Launch may require legal, production contact delivery, and final assets beyond this checklist.

---

*Visual QA checklist version: Sprint 034.*
