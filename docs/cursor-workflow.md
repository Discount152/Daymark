# Cursor workflow

## Sprint discipline

1. Read the active sprint brief end-to-end before editing.
2. Run [`sprint-decision-checklist.md`](sprint-decision-checklist.md) for implementation sprints.
3. Inspect the repo (`git status`, existing files) before scaffolding.
3. Stay inside the sprint scope—no speculative modules, dependencies, or refactors.
4. Prefer **useful files** over empty scaffolding. If a folder is not needed yet, omit it and document intent in `docs/architecture.md`.
5. Run verification commands and record honest results.

## Required report-back format (agents)

When closing a sprint, respond with:

1. Repo inspection summary
2. Summary of changes
3. Files created
4. Files modified
5. Dependencies added (and why)
6. Tailwind / theme wiring notes
7. Commands run + pass/fail
8. Verification status (lint, typecheck, build, dev)
9. Scope compliance + anything borderline
10. Issues / blockers
11. Recommended next sprint (no implementation)—select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) + [`framework-backlog.md`](framework-backlog.md)

## Verification commands

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev
```

Never claim a command passed without executing it in the target environment.
