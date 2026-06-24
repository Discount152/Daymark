# Daymark Release Ledger

Retroactive release buckets for Daymark product capability. Tags are annotated and point at existing historical commits; no history was rewritten. Full per-commit classification: [`daymark-commit-inventory.md`](daymark-commit-inventory.md). Cross-repo compatibility: [`../dependency-compatibility.md`](../dependency-compatibility.md).

| Version | Tag | Commit | Date | Type | Theme | Included range | Verification | Known limitations |
| ------- | --- | ------ | ---- | ---- | ----- | -------------- | ------------ | ----------------- |
| 0.1.0-alpha.0 | daymark-v0.1.0-alpha.0 | 07818e9 | 2026-06-09 | Infrastructure | Repo split and AtlasFront core consumption | 02743a4..07818e9 | Bootstrap; Turbopack root + exports resolution documented | No product UI yet; depends on local AtlasFront |
| 0.2.0-alpha.0 | daymark-v0.2.0-alpha.0 | eebd5b8 | 2026-06-09 | Feature | Product homepage and public preview route foundation | cce98ce..eebd5b8 | Homepage + public routes scaffolded; Sprint 4 QA notes | Preview routes are scaffolds; no auth/editor yet |
| 0.2.1-alpha.0 | daymark-v0.2.1-alpha.0 | bb66fa8 | 2026-06-09 | Fix | Customer journey copy repair | eec2c4e..bb66fa8 | Sprint 5 audit + Sprint 6 repair review | Copy-only; no new capability |
| 0.2.2-alpha.0 | daymark-v0.2.2-alpha.0 | 21451f9 | 2026-06-09 | Fix | Tenant route layout isolation | 259a2e7..21451f9 | Sprint 7 verify + Sprint 8 report | `/sites/*` chrome isolation only |
| 0.3.0-alpha.0 | daymark-v0.3.0-alpha.0 | 5f6599b | 2026-06-09 | Docs | Preview/export language model | 4c4afe2..5f6599b | Sprint 9-10 reframe; preview-not-hosting copy | Export package still not built |
| 0.4.0-alpha.0 | daymark-v0.4.0-alpha.0 | 6961428 | 2026-06-10 | Feature | Initial get-started wizard | 6961428 | First guided self-service site creation | Single-archetype depth; pre-QA |
| 0.4.1-alpha.0 | daymark-v0.4.1-alpha.0 | 61f3d91 | 2026-06-10 | Enhancement | Offerings and wizard QA | d371900..61f3d91 | Multi-entry offerings, stepper nav, status badges | Still pre-folders/redo |
| 0.5.0-alpha.0 | daymark-v0.5.0-alpha.0 | b6511ef | 2026-06-10 | Feature | Site manager and redo setup | 0fa1600..b6511ef | Duplicate/delete + reapply wizard | Redo replaces homepage draft only |
| 0.6.0-alpha.0 | daymark-v0.6.0-alpha.0 | 5e4985a | 2026-06-10 | Feature | Branch questions and wizard-aligned marketing | c542ebe..5e4985a | Per-archetype branch steps + homepage refresh | No folders/weekly-hours/image step yet |
| 0.7.0-alpha.0 | daymark-v0.7.0-alpha.0 | 7335747 | 2026-06-10 | Feature | Wizard polish and site folders | 7335747 | Weekly hours, image URL step, folders, postinstall prisma generate | No file upload; image URLs not injected into draft |
| 0.8.0-alpha.0 | daymark-v0.8.0-alpha.0 | 47f67de | 2026-06-14 | Docs | Completion loop audit | 47f67de | Docs-only; editability matrix; gates previously green | Generated CTA/FAQ/testimonials read-only at this point |
| 0.9.0-alpha.0 | daymark-v0.9.0-alpha.0 | 4b1462c | 2026-06-14 | Feature | Editable marketing CTA | 4b1462c | lint + typecheck + 66 tests + build green | FAQ and testimonials preview still read-only |
| 0.10.0-alpha.0 | daymark-v0.10.0-alpha.0 | 2c4ffbb | 2026-06-15 | Feature | Product marketing homepage + templates setup | 4b1462c..2c4ffbb | lint + typecheck + 72 tests + build green | Structural templates only; no export package |
| 0.11.0-alpha.0 | daymark-v0.11.0-alpha.0 | 19c4cee | 2026-06-19 | Feature | Marketing nav mega-menu + homepage PM sync | 2c4ffbb..6337394 | lint + typecheck + 72 tests + build green | Structural templates only; no export package |
| 0.12.0-alpha.0 | daymark-v0.12.0-alpha.0 | df5c2d2 | 2026-06-20 | Enhancement | Warm tint detached nav + Open Design sync | 19c4cee..89bd3a3 | lint + typecheck + 72 tests + build green | Structural templates only; no export package |
| 0.13.0-alpha.0 | daymark-v0.13.0-alpha.0 | db94583 | 2026-06-20 | Feature | Email/password accounts + auth visual system | df5c2d2..f7fab27 | lint + typecheck + 108 tests + build green | Production email provider not wired; no export package |
| 0.13.1-alpha.0 | daymark-v0.13.1-alpha.0 | 4480e9b | 2026-06-21 | Compatibility | AtlasFront header/logo baseline compatibility | db94583..4480e9b | lint + typecheck + 108 tests + build green | Docs/compatibility only; no Daymark source changes |
| 0.14.0-alpha.0 | daymark-v0.14.0-alpha.0 | 33802d1 | 2026-06-24 | Feature | Template browsing journey QA | 8f306cf..33802d1 | lint + typecheck + 156 tests + build green | Wizard URL may change; export package not live; requires AtlasFront `a154730` |

## Notes

- **Latest release:** `0.14.0-alpha.0` (template browsing journey — carousel, gallery, showrooms, full journey QA). Tag **`daymark-v0.14.0-alpha.0`** points at boundary commit **`33802d1`**; release-cut metadata (`package.json`, ledgers) on `main` is commit **`1a32ce3`** — one commit ahead by design.
- **Boundary tag policy:** tags identify the last shipped capability/fix/docs commit in the bucket; the release-cut commit is intentionally **not** retagged. A tag checkout may show the previous `package.json` version while still containing all runtime changes in the bucket.
- **Tag policy:** `daymark-v0.10.0-alpha.0` points at **`2c4ffbb`** — the PR #3 merge commit on `main` (not the pre-merge release-cut commit).
- **Unreleased:** empty after `0.14.0-alpha.0`.
- **Range notation** `A..B` is exclusive of `A` and inclusive of `B` in git terms; here it lists the commits belonging to the bucket up to and including the tagged boundary commit `B`.
