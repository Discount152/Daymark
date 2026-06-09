# AtlasFront Project Direction

**Navigation:** [`start-here.md`](start-here.md) · [`documentation-map.md`](documentation-map.md)

## Purpose

AtlasFront is currently being built as a clean, modular, reusable website framework/library for modern business websites.

The immediate goal is to create a strong foundation that can build real websites.

AtlasFront is not currently a fully automated AI-maintained enterprise platform. That may become part of the long-term roadmap, but only after the foundation exists, is useful, and can be repeated across projects.

## Current strategic decision

Continue building AtlasFront as a reusable website framework/library first.

The correct order is:

1. Build the foundation.
2. Make it repeatable.
3. Add maintenance systems.
4. Add AI-assisted automation.

Future-proofing ideas are valuable, but they should guide the roadmap without derailing current foundation work.

## AtlasFront now

AtlasFront is currently:

**A reusable website framework/library for building modern business websites.**

It should provide:

- reusable structure
- reusable UI components
- page patterns
- layout patterns
- design conventions
- content architecture
- metadata helpers
- SEO helpers
- routing conventions
- forms
- legal placeholders
- sitemap/robots support
- documentation
- clean project organization

## AtlasFront later

In the future, AtlasFront could become:

**A managed web platform/workflow system** with maintenance tooling, security checks, update workflows, AI-assisted reviews, documentation systems, and scalable client-site support.

That future version should not be built yet.

Current architecture should avoid blocking it later, but should not prematurely implement it.

## Phase 1: Build the foundation

**This is the current phase.**

Focus on:

- reusable UI components
- page templates
- layout patterns
- content structure
- metadata helpers
- SEO helpers
- routing conventions
- styling/theme system
- starter sites
- good documentation
- clean project organization

**Mental model:** Build the car first. Do not build the robot mechanic yet.

**Sprint 005 (Phase 1):** shared layout primitives (`Container`, `Section`), consistent page heroes/CTAs, UI primitive audit—still no repeatability or automation layers.

**Sprint 006 (Phase 1):** form primitives (`Label`, `Input`, `Textarea`, `FormMessage`), typography conventions, responsive/accessibility polish—contact delivery remains a stub.

**Sprint 007 (Phase 2 prep):** manual repeatability documentation—[`client-site-setup.md`](client-site-setup.md), [`customization-map.md`](customization-map.md), [`framework-vs-starter.md`](framework-vs-starter.md). No generator or monorepo.

**Sprint 008 (Phase 2 validation):** first client dry run, [`template-readiness-audit.md`](template-readiness-audit.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md)—confirms manual reuse works with documented caveats.

**Sprint 009 (Phase 2 deploy readiness):** [`deployment-runbook.md`](deployment-runbook.md), [`assets-and-media.md`](assets-and-media.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), commented `.env.example`.

**Sprint 010 (Phase 2 fork validation):** real local copy dry run, [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md)—confirms manual copy/customize/build path works.

**Sprint 011 (Phase 2 boundary cleanup):** [`core-boundary.md`](core-boundary.md), content-driven route copy—refocus on AtlasFront Core over demo-site polish.

**Sprint 012 (Phase 2 API clarity):** [`core-api.md`](core-api.md), [`feature-module-contract.md`](feature-module-contract.md), [`package-extraction-notes.md`](package-extraction-notes.md)—document how Core and feature modules are consumed and extended.

**Sprint 013 (Phase 2 Core stability):** section prop decoupling—generic section contracts, section stability tiers, import re-audit ([`core-api.md`](core-api.md)).

**Sprint 014 (Phase 2 refocus):** [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`framework-backlog.md`](framework-backlog.md)—explicitly deprioritize demo-site polish; prioritize Core/framework work.

**Sprint 015 (Phase 2 module audit):** [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md)—classify all feature modules; prioritize improvements by reuse need, not demo polish.

**Sprint 017 (Phase 2 governance):** [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md)—growth rules; future implementation sprints must pass the decision checklist.

### Framework-first priority (post–Sprint 011)

After the starter/reference site validated the foundation, future work should prioritize **AtlasFront Core boundaries**, reusable module APIs, package/extraction readiness, and repeatable client setup—**not** polishing the demo website for its own sake.

See [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`module-governance.md`](module-governance.md), and [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

Do not overcomplicate this phase with advanced automation.

## Phase 2: Make it repeatable

This comes after AtlasFront can build one good website.

Focus on:

- starter templates
- reusable client-site structure
- setup instructions
- project conventions
- improved documentation
- consistent component APIs
- clearer framework vs site-specific boundaries
- possible project generator later

**Guiding question:** Can we use AtlasFront to build another client site faster and more consistently?

## Phase 3: Add maintenance systems

This comes after multiple projects can realistically use AtlasFront.

Focus on:

- dependency update workflows
- security scans
- changelogs
- versioning
- migration notes
- automated testing
- accessibility audits
- performance checks
- compatibility checks across client projects

**Guiding question:** How do we keep AtlasFront and AtlasFront-based projects healthy over time?

## Phase 4: Add AI and automation

This is a long-term phase.

Potential areas:

- package checks
- update pull request preparation
- component consistency reviews
- documentation updates
- accessibility audits
- outdated pattern detection
- migration suggestions
- changelog assistance
- SEO/performance regression checks

**Important rule:** Do not automate a process before the process exists.

- AI should assist human-reviewed workflows.
- AI should not blindly rewrite production client code.

## What not to build right now

Do not prioritize:

- full AI caretaker system
- autonomous update contributors
- enterprise-scale infrastructure
- Kubernetes clusters
- contributor pools
- complicated multi-repo automation
- advanced CI/CD orchestration beyond immediate usefulness
- large-scale client maintenance dashboards
- fully automated migration systems

These may become relevant later, but they are not part of the current foundation-building stage.

## Future-proofing principles

Current development should still avoid painting the project into a corner.

Principles:

- keep components modular
- keep naming clean and consistent
- document architectural decisions
- avoid hardcoding client-specific content into framework areas
- separate framework functionality from demo/client content
- keep folder structure understandable
- prefer reusable patterns over one-off hacks
- keep component APIs predictable
- avoid unnecessary coupling between unrelated systems
- write down future ideas without implementing them too early

## Layered architecture mindset

AtlasFront should be understood as a layered system.

### Layer 1: Website-building layer

**Current priority.**

Includes:

- components
- layouts
- themes
- page templates
- content structures
- SEO helpers
- metadata helpers
- routing conventions
- reusable sections
- forms
- galleries
- service pages
- future admin/backoffice possibilities

### Layer 2: Repeatability layer

**Later.**

Includes:

- starter templates
- setup workflows
- project conventions
- reusable client-site patterns
- documentation
- scaffold/generator possibilities
- predictable project structure

### Layer 3: Maintenance layer

**Later.**

Includes:

- dependency management
- security patch workflows
- testing
- changelogs
- versioning
- migrations
- accessibility checks
- performance audits
- upgrade guides

### Layer 4: AI/automation layer

**Long-term.**

Includes:

- AI-assisted code review
- automated update proposals
- scheduled audits
- documentation helpers
- client-site upgrade checks
- accessibility review contributors
- SEO/performance review contributors
- migration assistants

## Enterprise readiness framing

AtlasFront can eventually support small businesses up to larger/enterprise work, but not by building enterprise complexity on day one.

Enterprise readiness comes from:

- reliable systems
- clear documentation
- testing
- repeatable setup workflows
- security practices
- accessibility standards
- performance standards
- maintainability processes
- client/project separation
- versioned releases
- migration paths

Enterprise readiness is not just “more features.”

## North Star

AtlasFront should eventually become:

**A modular, reusable web framework/library and managed workflow system for building and maintaining modern business websites efficiently.**

The immediate north star is simpler:

**Make AtlasFront good at building clean, modern, reusable websites first.**
