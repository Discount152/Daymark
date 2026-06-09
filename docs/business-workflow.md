# Business workflow

AtlasFront supports a **repeatable client delivery pipeline**, not just a codebase.

## Phases

1. **Intake** — goals, audience, brand constraints, timeline, and risk register.
2. **Scope** — module selection (`features.config`), content responsibilities, and acceptance criteria.
3. **Content collection** — structured TypeScript content first; CMS or MDX only when the project truly needs it.
4. **Build** — feature slices, QA checkpoints, staging previews.
5. **QA** — accessibility, performance budget, responsive review, content proofing.
6. **Launch** — DNS, analytics hooks (when approved), monitoring.
7. **Handoff** — documentation, training for internal editors or partners.
8. **Maintenance** — cadence for dependency updates, content refreshes, and optional retainers.

AtlasFront Core should make each phase predictable: clear folders, docs, and scripts reduce chaos when multiple collaborators (human or contributor) touch the same repo.
