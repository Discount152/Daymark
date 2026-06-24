# Daymark Versioning Policy

How Daymark releases are numbered, labeled, and tagged. This system was added retroactively to label work already done **without rewriting git history**. It applies to all future work as well.

**Plain-language summary:** [`versioning-for-humans.md`](versioning-for-humans.md) · **Open Design handoff versions (separate):** [`workflows/open-design-versioning.md`](workflows/open-design-versioning.md)

See also: [`CHANGELOG.md`](../CHANGELOG.md) · [`releases/daymark-release-ledger.md`](releases/daymark-release-ledger.md) · [`releases/daymark-commit-inventory.md`](releases/daymark-commit-inventory.md) · [`dependency-compatibility.md`](dependency-compatibility.md).

---

## 1. What Daymark versions describe

Daymark versions track **product capability** — what a signed-in user can do (wizard, site manager, folders, editor, publish, in-Daymark preview, future export).

They do **not** track AtlasFront framework/API capability. AtlasFront is the reusable layer Daymark consumes through `link:../AtlasFront` (`@atlasfront/core`); it is versioned separately in its own repo. Cross-repo compatibility is recorded in [`dependency-compatibility.md`](dependency-compatibility.md).

---

## 2. Version scheme

Pre-1.0 semver with an alpha pre-release, repo-prefixed in tags:

```txt
daymark-v<MAJOR>.<MINOR>.<PATCH>-alpha.<N>
```

- **MINOR** bumps for a new product capability (a feature milestone).
- **PATCH** bumps for fixes, copy repair, QA hardening, or docs-only milestones on top of a capability.
- **MAJOR** stays `0` during active pre-product development.
- `-alpha.N` marks the product as pre-release; `N` is `0` unless a release is re-cut.
- The `daymark-` prefix prevents confusion when Daymark and AtlasFront are checked out together.

---

## 3. History is not rewritten

This system **never**:

- rewrites, renames, or squashes historical commits,
- edits old `package.json` versions inside old commits,
- force-moves an existing tag.

Instead it adds a **labeling layer**: a commit inventory, release buckets, a changelog, a release ledger, a compatibility matrix, and annotated tags on existing commits.

---

## 4. Buckets vs tags

- **Every** non-merge commit belongs to exactly one **release bucket** (see [`releases/daymark-commit-inventory.md`](releases/daymark-commit-inventory.md)). No commit is left unclassified.
- **Not** every commit gets a tag. Tags mark release milestones, not every sprint.
- A docs/governance commit that merely implements process (like the commit that adds this system) may stay **untagged** and roll into the next release.

---

## 5. Change type taxonomy

Each inventory commit gets one primary change type: `Feature`, `Enhancement`, `Fix`, `Docs`, `Refactor`, `Test`, `Infrastructure`, `Compatibility`, `Governance`, `Maintenance`. When several fit, pick the most important for release understanding and note the rest.

---

## 6. `package.json` version rule

- `version` reflects only the **latest release represented by the current committed HEAD**.
- Old versions live in tags and the changelog, never by editing historical commits.
- Bump `version` only when cutting a release.

Current Daymark release: **`0.14.0-alpha.0`** (template browsing journey QA; requires AtlasFront **`atlasfront-v0.12.0-alpha.0`** / `a154730`).

---

## 7. Future release workflow

**Standard checklist:** [`workflows/release-cut-checklist.md`](workflows/release-cut-checklist.md) — follow on every capability PR merge, not only when versioning is mentioned.

**Before work:** confirm the release bucket (or add an `Unreleased` changelog entry); confirm whether the work affects AtlasFront and its compatibility.

**During work:** keep commits focused; use `feat` / `fix` / `docs` / `refactor` / `test` / `chore` prefixes; append notable changes to `CHANGELOG.md` under `[Unreleased]`.

**Before merge (capability PRs):** run the release-cut checklist — cut AtlasFront first if needed, then Daymark; bump `package.json` only as part of that cut.

**Before tag:** worktree clean, gates pass, changelog + ledger + inventory + compatibility + known limitations updated.

**Tag (annotated only):**

```powershell
git tag -a daymark-vX.Y.Z-alpha.N <commit> -m "Daymark vX.Y.Z-alpha.N - short title"
```

**Push:** push the commit first, then explicit tag names. Do not use `git push --tags`.

---

## 8. Rollback

- **Local tag, not pushed, wrong:** `git tag -d <tag>` and recreate.
- **Pushed tag, wrong:** do not delete casually; only with explicit approval (`git push origin :refs/tags/<tag>`), then record the correction in the ledger.
- **Wrong changelog/ledger:** normal correction commit. Never rewrite already-pushed release history without explicit approval.
