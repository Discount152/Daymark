# Release Cut Checklist

Standard workflow when a Daymark or AtlasFront PR ships **new product/framework capability**. Do this as part of the same PR (or immediately before merge) — not only when someone asks about versions.

Related: [`../versioning-policy.md`](../versioning-policy.md) · [`../dependency-compatibility.md`](../dependency-compatibility.md)

---

## When to cut

| Signal | Typical bump |
| ------ | ------------- |
| New user-facing capability (route, wizard behavior, editor feature) | **MINOR** (`0.10.0` → `0.11.0`) |
| Fix, copy repair, QA hardening on existing capability | **PATCH** |
| Docs-only milestone (audit, strategy freeze) | **MINOR** or **PATCH** per ledger precedent |

**Do not** bump `package.json` on every commit. Accumulate under `[Unreleased]` in `CHANGELOG.md`, then cut when the PR merges.

**AtlasFront first** when Daymark depends on new exports, props, or CSS from `@atlasfront/core`.

---

## AtlasFront release cut

Repo: `F:\Frameworks\AtlasFront`

1. Confirm `[Unreleased]` in `CHANGELOG.md` lists all framework changes since the last tag.
2. Classify every commit since the last boundary in `docs/releases/atlasfront-commit-inventory.md`.
3. Move `[Unreleased]` → `## [X.Y.Z-alpha.N] - YYYY-MM-DD` in `CHANGELOG.md`.
4. Bump `package.json` `version` to match.
5. Add a row to `docs/releases/atlasfront-release-ledger.md` (boundary commit = release commit or last feature commit — be consistent with prior rows).
6. Run gates: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
7. Commit: `chore(release): cut atlasfront vX.Y.Z-alpha.N`
8. Tag (annotated): `git tag -a atlasfront-vX.Y.Z-alpha.N -m "AtlasFront vX.Y.Z-alpha.N - short theme"`
9. Push commit, then push the tag explicitly (never `git push --tags`).

---

## Daymark release cut

Repo: `F:\Frameworks\Daymark`

1. Confirm AtlasFront baseline is tagged and recorded (see below).
2. Confirm `[Unreleased]` includes **all** work since the last Daymark tag (including commits already on `main` from earlier merged PRs).
3. Classify commits in `docs/releases/daymark-commit-inventory.md` since the last `[tag]` row.
4. Move `[Unreleased]` → version section in `CHANGELOG.md` (include **Known limitations** when relevant).
5. Bump `package.json` `version`.
6. Add a row to `docs/releases/daymark-release-ledger.md`.
7. Update `docs/dependency-compatibility.md` with the new Daymark version and **minimum AtlasFront tag/commit**.
8. Update `docs/start-here.md` **Current status** release line.
9. Run gates: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
10. Commit: `chore(release): cut daymark vX.Y.Z-alpha.N`
11. Merge the capability PR to `main`.
12. Tag (annotated) on the **`main` merge commit**: `git tag -a daymark-vX.Y.Z-alpha.N <merge-commit> -m "Daymark vX.Y.Z-alpha.N - short theme"`
13. If a tag was pushed on the PR branch tip during review, delete and recreate it on the merge commit (`git push origin :refs/tags/daymark-vX.Y.Z-alpha.N`, then push the new tag).
14. Record the merge commit in the release ledger and commit inventory.
15. Push commit, then push the tag explicitly.

**Policy:** release tags live on **`main` merge commits**, not PR branch tips — easier to reason about long-term.

---

## PR template (contributor reminder)

When opening or updating a capability PR, include:

```markdown
## Release
- [ ] CHANGELOG `[Unreleased]` updated during feature commits
- [ ] Release cut included (or N/A — docs-only / no capability change)
- [ ] AtlasFront tag/commit recorded in dependency-compatibility (if applicable)
```

---

## Retroactive catch-up

If capability merged without a cut (e.g. PR #2 on `main` still under `[Unreleased]`):

1. Do **not** rewrite history or retag old commits in place.
2. Bundle all untagged work since the last tag into the **next** release cut.
3. Record every intervening commit in the commit inventory under that release bucket.

---

## Verify after cut

- `package.json` `version` matches changelog heading and ledger row.
- Latest tag points at the release (or merge) commit.
- Daymark `dependency-compatibility.md` minimum AtlasFront commit is satisfied by the linked checkout.
