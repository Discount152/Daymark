# Version Patch System Implementation Handoff

This handoff defines the complete implementation plan for adding a retroactive version patch system to both repositories:

- `F:\Frameworks\Daymark`
- `F:\Frameworks\AtlasFront`

The goal is to label everything already done, including updates, feature additions, bug fixes, docs-only milestones, compatibility changes, and known limitations, without rewriting git history.

This is a developer implementation plan. It is intentionally explicit.

---

## 1. Core Decision

Use a **release ledger + changelog + annotated git tag** system.

Do **not** rewrite commit history.
Do **not** rename old commits.
Do **not** squash historical work.
Do **not** retroactively edit old package versions inside old commits.

Instead:

1. Create release/version policy docs.
2. Create a commit inventory for each repo.
3. Group existing commits into retroactive release buckets.
4. Create human-readable changelogs.
5. Add annotated tags to existing historical commits.
6. Document Daymark-to-AtlasFront compatibility.
7. Use the same system for future changes.

This gives the project release discipline without damaging the existing history.

---

## 2. Repository Roles

### Daymark

Daymark versions track **product capability**.

Examples:

- product homepage
- sign-in/app workspace
- guided setup wizard
- site folders
- redo setup
- editor completion loop
- publish and in-Daymark preview
- future export package flow

Daymark depends on AtlasFront through:

```json
"@atlasfront/core": "link:../AtlasFront"
```

Until AtlasFront is published as a real package, Daymark compatibility is documented by AtlasFront git tag/commit, not by package-manager resolution.

### AtlasFront

AtlasFront versions track **framework/API capability**.

Examples:

- reusable UI primitives
- layout primitives
- feature modules
- homepage recipes
- design/token conventions
- package exports
- package-consumption fixes
- framework-era/platform-era anchors

AtlasFront must not be versioned as though it is the Daymark product. It is the reusable framework layer that Daymark consumes.

---

## 3. Required Output Files

### Daymark Files To Add Or Update

Create:

```txt
CHANGELOG.md
docs/versioning-policy.md
docs/releases/daymark-commit-inventory.md
docs/releases/daymark-release-ledger.md
docs/dependency-compatibility.md
```

Optional, but recommended for major milestones:

```txt
docs/releases/daymark-v0.1.0-alpha.0.md
docs/releases/daymark-v0.2.0-alpha.0.md
docs/releases/daymark-v0.3.0-alpha.0.md
...
```

Update:

```txt
README.md
docs/start-here.md
docs/documentation-map.md
package.json
```

`package.json` update rule:

- Only update `version` to the latest release represented by the current committed HEAD.
- Do not try to make old historical commits contain old package versions.
- If current Daymark HEAD is still `47f67de`, the latest documented release is the completion-loop audit release.
- If Slice 2A editable CTA has been committed, the latest documented release should be the editable CTA release.

### AtlasFront Files To Add Or Update

Create:

```txt
CHANGELOG.md
docs/versioning-policy.md
docs/releases/atlasfront-commit-inventory.md
docs/releases/atlasfront-release-ledger.md
```

Optional, but recommended for major milestones:

```txt
docs/releases/atlasfront-v0.1.0-alpha.0.md
docs/releases/atlasfront-v0.2.0-alpha.0.md
docs/releases/atlasfront-v0.3.0-alpha.0.md
...
```

Update if present:

```txt
README.md
docs/start-here.md
docs/documentation-map.md
package.json
```

`package.json` update rule:

- AtlasFront current observed package name is `@atlasfront/core`.
- AtlasFront current observed package version is `0.1.0`.
- Update `version` to the latest release represented by current `main` only if the versioning implementation is intended to change package metadata now.
- Because AtlasFront is still private and locally linked, package version is informational until publishing exists.

---

## 4. Version Naming Rules

Use repo-prefixed annotated tags:

```txt
daymark-v0.8.0-alpha.0
atlasfront-v0.7.1-alpha.0
```

Rationale:

- Repo prefixes prevent confusion when both repos are checked out together.
- Pre-1.0 versions reflect active product/framework development.
- Annotated tags can carry release names and notes.

Do not remove the existing AtlasFront tag:

```txt
framework-era-final
```

That tag remains a historical anchor. AtlasFront can also receive a semver-style tag on the same commit if useful.

---

## 5. Change Type Taxonomy

Every commit in each inventory must receive one primary change type.

Use these values:

| Type | Meaning |
| ---- | ------- |
| `Feature` | New user-facing or reusable capability |
| `Enhancement` | Improves an existing capability without changing the core capability boundary |
| `Fix` | Bug fix, copy repair, hydration fix, validation fix, contrast fix |
| `Docs` | Documentation, planning, audit, report, handoff, roadmap |
| `Refactor` | Internal restructuring with no intended behavior change |
| `Test` | Test harness or test coverage |
| `Infrastructure` | Prisma, package exports, build tooling, migrations, package consumption |
| `Compatibility` | Change made to keep Daymark/AtlasFront or package consumption working |
| `Governance` | Process, gates, policies, sprint controls, workflow rules |
| `Maintenance` | Cleanup, dependency maintenance, generated metadata repair |

If a commit could fit multiple types, choose the most important type for release understanding and mention secondary detail in notes.

---

## 6. Release Bucket Rules

Not every commit needs a tag. Every commit does need a bucket.

Each non-merge commit must be either:

1. Included in a tagged release bucket.
2. Included in an untagged patch bucket under the next release.
3. Marked as intentionally historical/internal with a reason.

This is how the system retroactively labels everything already done without creating hundreds of tags.

### Release Bucket Fields

Each release ledger row must include:

```txt
Version
Tag
Commit
Date
Repo
Release type
Primary theme
Included commit range
Highlights
Fixes
Docs/governance
Known limitations
Verification
Compatibility notes
```

### Commit Inventory Fields

Each commit inventory row must include:

```txt
Commit
Date
Subject
Change type
Release bucket
Product/framework area
Breaking/compatibility risk
Notes
```

No commit inventory row should be left with blank type or release bucket.

---

## 7. Daymark Retroactive Release Plan

Observed Daymark baseline at the time this handoff was written:

```txt
Repo: F:\Frameworks\Daymark
Observed HEAD: 47f67de docs: audit completion loop and update Daymark status
Observed origin/main: 7335747 feat(onboarding): polish wizard and add site folders
Known uncommitted work at observation time: Move 2 Slice 2A editable marketing-cta may exist in working tree
```

Before implementing, re-check current state. Do not assume this observation is still current.

### Recommended Daymark Release Tags

Use this table as the starting tag plan.

| Version | Tag | Commit | Theme | Notes |
| ------- | --- | ------ | ----- | ----- |
| `0.1.0-alpha.0` | `daymark-v0.1.0-alpha.0` | `07818e9` | Repo split and AtlasFront core consumption | Includes bootstrap, Turbopack root, local package consumption docs |
| `0.2.0-alpha.0` | `daymark-v0.2.0-alpha.0` | `eebd5b8` | Product homepage and public preview route foundation | Includes product surface planning, homepage, public routes |
| `0.2.1-alpha.0` | `daymark-v0.2.1-alpha.0` | `bb66fa8` | Customer journey copy repair | Branding, stale copy repair, public URL discovery |
| `0.2.2-alpha.0` | `daymark-v0.2.2-alpha.0` | `21451f9` | Tenant route layout isolation | `/sites/*` no longer inherits Daymark product chrome |
| `0.3.0-alpha.0` | `daymark-v0.3.0-alpha.0` | `5f6599b` | Preview/export language model | Site preview inside Daymark; not final hosting |
| `0.4.0-alpha.0` | `daymark-v0.4.0-alpha.0` | `6961428` | Initial get-started wizard | First guided self-service site creation |
| `0.4.1-alpha.0` | `daymark-v0.4.1-alpha.0` | `61f3d91` | Offerings and wizard QA | Offerings branch, navigation, validation hardening, status badges |
| `0.5.0-alpha.0` | `daymark-v0.5.0-alpha.0` | `b6511ef` | Site manager and redo setup | Duplicate/delete plus reapply wizard |
| `0.6.0-alpha.0` | `daymark-v0.6.0-alpha.0` | `5e4985a` | Branch questions and wizard-aligned marketing | Per-archetype branch steps plus homepage refresh |
| `0.7.0-alpha.0` | `daymark-v0.7.0-alpha.0` | `7335747` | Wizard polish and site folders | Weekly hours, image URL step, folders, postinstall Prisma generate |
| `0.8.0-alpha.0` | `daymark-v0.8.0-alpha.0` | `47f67de` | Completion loop audit | Docs-only audit and current-state sync |
| `0.9.0-alpha.0` | `daymark-v0.9.0-alpha.0` | `TBD` | Editable marketing CTA | Only tag after Slice 2A is committed and verified |

### Daymark Commit Inventory Command

Generate the raw inventory:

```powershell
git log --reverse --no-merges --format="| %h | %cs | %s |  |  |  |  |" > docs/releases/daymark-commit-inventory.md
```

Then manually add the table header:

```md
# Daymark Commit Inventory

Every non-merge commit must be classified.

| Commit | Date | Subject | Change type | Release bucket | Area | Risk | Notes |
| ------ | ---- | ------- | ----------- | -------------- | ---- | ---- | ----- |
```

Then fill every blank.

### Daymark Areas

Use these area labels:

```txt
repo-bootstrap
atlasfront-consumption
product-marketing
auth-workspace
onboarding-wizard
site-manager
folders
editor
publishing
site-preview
preview-export-language
completion-loop
docs-governance
tests
prisma
build-tooling
```

### Daymark CHANGELOG Structure

Create `CHANGELOG.md`:

```md
# Changelog

All notable Daymark changes are tracked here. Daymark versions describe product capability, not AtlasFront framework capability.

## [0.9.0-alpha.0] - TBD

### Added
- Editable marketing CTA sections in the persisted editor.

### Fixed
- TBD

### Known Limitations
- FAQ and testimonials preview sections remain read-only until later slices.

## [0.8.0-alpha.0] - YYYY-MM-DD

### Added
- Completion loop audit and editability matrix.

### Changed
- Current-state docs now point to editable generated sections as the next product move.

### Known Limitations
- Generated CTA, FAQ, and testimonial sections are read-only at this point.
```

Continue backwards through every release bucket.

Dates must come from the tagged commit date:

```powershell
git show -s --format=%cs 47f67de
```

### Daymark Release Ledger Structure

Create `docs/releases/daymark-release-ledger.md`:

```md
# Daymark Release Ledger

| Version | Tag | Commit | Date | Type | Theme | Included range | Verification | Known limitations |
| ------- | --- | ------ | ---- | ---- | ----- | -------------- | ------------ | ----------------- |
| 0.8.0-alpha.0 | daymark-v0.8.0-alpha.0 | 47f67de | YYYY-MM-DD | Docs/Audit | Completion loop audit | 7335747..47f67de | Docs-only; gates previously green | CTA/FAQ/testimonials read-only |
```

### Daymark Compatibility Matrix

Create `docs/dependency-compatibility.md`:

```md
# Dependency Compatibility

Daymark consumes AtlasFront through `link:../AtlasFront`. Until AtlasFront is published, compatibility is documented by AtlasFront commit/tag.

| Daymark version | Daymark commit | Required AtlasFront tag/commit | AtlasFront package version | Notes |
| --------------- | -------------- | ------------------------------ | -------------------------- | ----- |
| 0.7.0-alpha.0 | 7335747 | 09405ce or later | 0.7.1-alpha.0 recommended | Wizard/folders baseline; Daymark uses `@atlasfront/core` UI |
| 0.8.0-alpha.0 | 47f67de | 09405ce or later | 0.7.1-alpha.0 recommended | Completion loop docs only |
| 0.9.0-alpha.0 | TBD | 09405ce or later | 0.7.1-alpha.0 recommended | Editable CTA; no AtlasFront API change expected |
```

Update this matrix whenever:

- Daymark consumes a new AtlasFront export.
- AtlasFront changes public exports.
- AtlasFront changes component props used by Daymark.
- Daymark requires an AtlasFront bug fix.

---

## 8. AtlasFront Retroactive Release Plan

Observed AtlasFront baseline at the time this handoff was written:

```txt
Repo: F:\Frameworks\AtlasFront
Observed HEAD: 09405ce fix(footer): use config copyrightYear to prevent hydration mismatch
Observed existing tag: framework-era-final at e433858
Observed package name: @atlasfront/core
Observed package version: 0.1.0
Observed worktree: clean
```

Before implementing, re-check current state.

### Recommended AtlasFront Release Tags

Use this table as the starting tag plan.

| Version | Tag | Commit | Theme | Notes |
| ------- | --- | ------ | ----- | ----- |
| `0.1.0-alpha.0` | `atlasfront-v0.1.0-alpha.0` | `67fada0` | Foundation UI and form primitives | Covers Sprints 001-006 foundation, routes, metadata, contact stub, primitives |
| `0.2.0-alpha.0` | `atlasfront-v0.2.0-alpha.0` | `4c2da8f` | Repeatability and governance foundation | Core boundary, API docs, feature audit, module governance |
| `0.3.0-alpha.0` | `atlasfront-v0.3.0-alpha.0` | `7158e34` | Homepage recipe family | Service, studio, local, product, landing, personal recipes |
| `0.3.1-alpha.0` | `atlasfront-v0.3.1-alpha.0` | `3401b0a` | Recipe preview and adoption validation | Recipe preview index plus adoption dry run |
| `0.4.0-alpha.0` | `atlasfront-v0.4.0-alpha.0` | `e433858` | Framework-era final reusable module baseline | Same commit as `framework-era-final`; includes module hardening and feature component parity |
| `0.5.0-alpha.0` | `atlasfront-v0.5.0-alpha.0` | `b77447b` | Platform schema/render/layout foundation | Schema registry, builder metadata, layout zones, layout readiness |
| `0.6.0-alpha.0` | `atlasfront-v0.6.0-alpha.0` | `5981d16` | Persisted platform and site slug foundation | Auth/data/editor/publish/public-route planning and scaffolds before Daymark split |
| `0.7.0-alpha.0` | `atlasfront-v0.7.0-alpha.0` | `62434a7` | Packageable core for Daymark consumption | Framework-only strip, packageable core, generated package exports |
| `0.7.1-alpha.0` | `atlasfront-v0.7.1-alpha.0` | `09405ce` | Daymark compatibility patch | Footer hydration fix via config `copyrightYear` |

Do not delete or rename:

```txt
framework-era-final
```

### AtlasFront Commit Inventory Command

Generate the raw inventory:

```powershell
git log --reverse --no-merges --format="| %h | %cs | %s |  |  |  |  |" > docs/releases/atlasfront-commit-inventory.md
```

Then manually add:

```md
# AtlasFront Commit Inventory

Every non-merge commit must be classified.

| Commit | Date | Subject | Change type | Release bucket | Area | Risk | Notes |
| ------ | ---- | ------- | ----------- | -------------- | ---- | ---- | ----- |
```

Then fill every blank.

### AtlasFront Areas

Use these area labels:

```txt
foundation
core-ui
layout
forms
metadata
content
contact
feature-modules
gallery
faq
testimonials
services
team
recipes
visual-system
client-workflow
governance
platform-schema
platform-editor
platform-persistence
platform-publishing
auth
package-exports
daymark-compatibility
docs
tests
build-tooling
```

### AtlasFront CHANGELOG Structure

Create `CHANGELOG.md`:

```md
# Changelog

All notable AtlasFront changes are tracked here. AtlasFront versions describe framework/API capability, not Daymark product capability.

## [0.7.1-alpha.0] - YYYY-MM-DD

### Fixed
- `SiteFooter` can receive a stable `copyrightYear` from config to prevent hydration mismatch.

### Compatibility
- Supports Daymark consumption through `@atlasfront/core`.

## [0.7.0-alpha.0] - YYYY-MM-DD

### Added
- Packageable `@atlasfront/core` exports for raw-source local consumption.

### Changed
- AtlasFront curated into framework-only dependency for Daymark.
```

Continue backwards through every release bucket.

### AtlasFront Release Ledger Structure

Create `docs/releases/atlasfront-release-ledger.md`:

```md
# AtlasFront Release Ledger

| Version | Tag | Commit | Date | Type | Theme | Included range | Verification | Known limitations |
| ------- | --- | ------ | ---- | ---- | ----- | -------------- | ------------ | ----------------- |
| 0.7.1-alpha.0 | atlasfront-v0.7.1-alpha.0 | 09405ce | YYYY-MM-DD | Patch | Daymark compatibility footer hydration fix | 62434a7..09405ce | lint/typecheck/build if run | Package remains private/local-link |
```

---

## 9. Tag Creation Procedure

### Preflight For Each Repo

Run:

```powershell
git status --short
git fetch --all --tags
git tag --list --sort=creatordate
```

Rules:

- Do not create tags from a dirty worktree unless the dirty files are unrelated and explicitly accepted.
- Do not create a tag name that already exists.
- Do not move an existing tag without explicit approval.
- Do not use `git push --tags` if unrelated local tags exist. Push explicit tag names.

### Verify Each Commit Exists

For each planned tag:

```powershell
git rev-parse --verify 47f67de
git show -s --format="%h %cs %s" 47f67de
```

If a commit does not exist locally:

1. Fetch.
2. Re-check.
3. If still missing, stop and update the plan.

### Create Annotated Tags

Example:

```powershell
git tag -a daymark-v0.8.0-alpha.0 47f67de -m "Daymark v0.8.0-alpha.0 - completion loop audit"
```

AtlasFront example:

```powershell
git tag -a atlasfront-v0.7.1-alpha.0 09405ce -m "AtlasFront v0.7.1-alpha.0 - Daymark compatibility footer hydration fix"
```

### Inspect Tags Before Push

```powershell
git show daymark-v0.8.0-alpha.0
git show atlasfront-v0.7.1-alpha.0
```

Confirm:

- Tag points to intended commit.
- Tag message is correct.
- Tag name is correct.

### Push Tags Explicitly

Daymark:

```powershell
git push origin daymark-v0.1.0-alpha.0
git push origin daymark-v0.2.0-alpha.0
git push origin daymark-v0.2.1-alpha.0
git push origin daymark-v0.2.2-alpha.0
git push origin daymark-v0.3.0-alpha.0
git push origin daymark-v0.4.0-alpha.0
git push origin daymark-v0.4.1-alpha.0
git push origin daymark-v0.5.0-alpha.0
git push origin daymark-v0.6.0-alpha.0
git push origin daymark-v0.7.0-alpha.0
git push origin daymark-v0.8.0-alpha.0
```

Do not push `daymark-v0.9.0-alpha.0` until the editable CTA commit exists and has passed verification.

AtlasFront:

```powershell
git push origin atlasfront-v0.1.0-alpha.0
git push origin atlasfront-v0.2.0-alpha.0
git push origin atlasfront-v0.3.0-alpha.0
git push origin atlasfront-v0.3.1-alpha.0
git push origin atlasfront-v0.4.0-alpha.0
git push origin atlasfront-v0.5.0-alpha.0
git push origin atlasfront-v0.6.0-alpha.0
git push origin atlasfront-v0.7.0-alpha.0
git push origin atlasfront-v0.7.1-alpha.0
```

---

## 10. Rollback Procedure

### Local Tag Created By Mistake, Not Pushed

```powershell
git tag -d daymark-v0.8.0-alpha.0
```

### Pushed Tag Created By Mistake

Do not delete pushed tags casually.

If deletion is approved:

```powershell
git tag -d daymark-v0.8.0-alpha.0
git push origin :refs/tags/daymark-v0.8.0-alpha.0
```

Then document the correction in the relevant release ledger.

### Wrong Changelog Or Ledger Commit

Create a normal correction commit.

Do not amend or rewrite already-pushed release history unless the user explicitly approves.

---

## 11. Implementation Order

### Phase 0: Decide Current Daymark State

Before starting, decide whether the editable marketing CTA Slice 2A work is committed.

If Slice 2A is uncommitted:

1. Either commit it first as a separate feature commit.
2. Or stash it before versioning work.

Do not mix uncommitted feature work with versioning documentation.

Recommended Slice 2A commit message if not already committed:

```txt
feat(editor): make marketing CTA sections editable
```

### Phase 1: Daymark Docs And Inventory

In `F:\Frameworks\Daymark`:

1. Create `docs/releases/`.
2. Create `docs/versioning-policy.md`.
3. Create `docs/releases/daymark-commit-inventory.md`.
4. Classify every non-merge commit.
5. Create `docs/releases/daymark-release-ledger.md`.
6. Create `CHANGELOG.md`.
7. Create `docs/dependency-compatibility.md`.
8. Update `README.md` to link changelog, policy, release ledger, and compatibility matrix.
9. Update `docs/start-here.md` to route release/versioning work.
10. Update `docs/documentation-map.md` to include all durable versioning docs.
11. If choosing package version alignment now, update `package.json` `version` to the current Daymark release version.

### Phase 2: Daymark Verification

Run:

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

If only docs changed and package version did not change, still run at least:

```powershell
pnpm lint
pnpm typecheck
```

Record results in the Daymark release ledger or implementation report.

### Phase 3: Daymark Commit

Suggested commit message:

```txt
docs(versioning): add Daymark release ledger and compatibility policy
```

### Phase 4: Daymark Tags

Create tags after the docs commit is made and pushed or ready to push.

Important:

- Historical tags point to historical commits.
- The docs commit itself may become the next patch release only if desired.
- If the docs commit merely implements the versioning system, it can remain untagged or be included in the next patch release.

### Phase 5: AtlasFront Docs And Inventory

In `F:\Frameworks\AtlasFront`:

1. Create `docs/releases/`.
2. Create `docs/versioning-policy.md`.
3. Create `docs/releases/atlasfront-commit-inventory.md`.
4. Classify every non-merge commit.
5. Create `docs/releases/atlasfront-release-ledger.md`.
6. Create `CHANGELOG.md`.
7. Update `README.md`.
8. Update `docs/start-here.md` and `docs/documentation-map.md` if present.
9. If choosing package version alignment now, update `package.json` `version` to the current AtlasFront release version.

### Phase 6: AtlasFront Verification

Run:

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Record results.

### Phase 7: AtlasFront Commit

Suggested commit message:

```txt
docs(versioning): add AtlasFront release ledger and version policy
```

### Phase 8: AtlasFront Tags

Create and inspect tags explicitly.

Do not delete `framework-era-final`.

### Phase 9: Push

Recommended push order:

1. Push AtlasFront versioning docs commit.
2. Push AtlasFront tags explicitly.
3. Push Daymark versioning docs commit.
4. Push Daymark tags explicitly.

Reason:

Daymark compatibility docs reference AtlasFront tags. Those tags should exist before Daymark's compatibility matrix is treated as remote truth.

---

## 12. Future Release Workflow

After this system exists, every future release should follow this checklist.

### Before Work

- Confirm target repo.
- Confirm release bucket or create `Unreleased` entry.
- Confirm whether the work affects the other repo.
- Confirm compatibility impact.

### During Work

- Keep commits focused.
- Use conventional-ish commit prefixes where useful:
  - `feat`
  - `fix`
  - `docs`
  - `refactor`
  - `test`
  - `chore`

### Before Commit

- Update `CHANGELOG.md` under `Unreleased`.
- Update release ledger if the release is being cut now.
- Update compatibility matrix if cross-repo behavior changed.
- Update package version only when cutting a release.

### Before Tag

- Worktree clean.
- Gates pass.
- Changelog updated.
- Ledger updated.
- Compatibility matrix updated.
- Known limitations recorded.

### Tag

Use annotated tags only:

```powershell
git tag -a daymark-vX.Y.Z-alpha.N <commit> -m "Daymark vX.Y.Z-alpha.N - short release title"
```

### Push

Push commit first, then explicit tags.

---

## 13. Definition Of Done

This update is complete only when all of the following are true.

### Daymark Done Criteria

- `CHANGELOG.md` exists.
- `docs/versioning-policy.md` exists.
- `docs/releases/daymark-commit-inventory.md` exists and every non-merge commit is classified.
- `docs/releases/daymark-release-ledger.md` exists.
- `docs/dependency-compatibility.md` exists.
- `README.md` links the versioning docs.
- `docs/start-here.md` routes versioning/release work.
- `docs/documentation-map.md` lists all durable versioning docs.
- Planned Daymark tags through the current completed release exist locally.
- Approved Daymark tags are pushed.
- Verification commands have been run and recorded.

### AtlasFront Done Criteria

- `CHANGELOG.md` exists.
- `docs/versioning-policy.md` exists.
- `docs/releases/atlasfront-commit-inventory.md` exists and every non-merge commit is classified.
- `docs/releases/atlasfront-release-ledger.md` exists.
- `README.md` links the versioning docs.
- `docs/start-here.md` and/or `docs/documentation-map.md` list durable versioning docs if those files exist.
- Existing `framework-era-final` tag remains.
- Planned AtlasFront semver-style tags exist locally.
- Approved AtlasFront tags are pushed.
- Verification commands have been run and recorded.

### Cross-Repo Done Criteria

- Daymark compatibility matrix references real AtlasFront tags/commits.
- No Daymark release claims an AtlasFront version that does not exist.
- No AtlasFront release claims Daymark product behavior.
- No historical commit history has been rewritten.
- No tag has been force-moved.
- Both repos have a clear future release workflow.

---

## 14. Common Failure Modes

### Failure: Tag Points To Wrong Commit

Prevention:

- Always run `git show <tag>` before pushing.

Correction:

- If not pushed, delete local tag and recreate.
- If pushed, get explicit approval before remote tag deletion.

### Failure: Changelog Claims Unsupported Feature

Prevention:

- Cross-check known limitations in README, completion audit, and solution docs.
- Use conservative wording.

Correction:

- Normal docs correction commit.

### Failure: Daymark Compatibility References Missing AtlasFront Tag

Prevention:

- Push AtlasFront tags before finalizing Daymark compatibility matrix.

Correction:

- Push missing AtlasFront tag or correct Daymark matrix.

### Failure: Package Version And Changelog Disagree

Prevention:

- Only update package version at current release cut.
- Historical versions live in tags/changelog, not old package files.

Correction:

- Normal patch commit to align package metadata with current release.

### Failure: Every Sprint Gets A Tag

Prevention:

- Tag milestones, not every sprint.
- Use commit inventory to classify every commit.

Correction:

- Leave harmless extra tags only if already pushed and not misleading.
- Avoid deleting pushed tags unless truly wrong.

---

## 15. Final Recommendation

Implement versioning in this order:

1. Commit or stash current Daymark Slice 2A work.
2. Add Daymark versioning docs and commit inventory.
3. Add AtlasFront versioning docs and commit inventory.
4. Create/push AtlasFront tags.
5. Create/push Daymark tags.
6. Update Daymark compatibility matrix with confirmed AtlasFront tags.
7. Record verification.

This keeps the system honest:

```txt
AtlasFront framework capability
  -> tagged and documented first
Daymark product capability
  -> tagged with compatibility back to AtlasFront
Future work
  -> changelog + ledger + tag discipline from this point forward
```
