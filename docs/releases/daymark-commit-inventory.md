# Daymark Commit Inventory

Every non-merge commit is classified for the retroactive release-ledger system. Daymark versions track product capability, not AtlasFront framework capability. History is not rewritten; this is a labeling layer. See [`../versioning-policy.md`](../versioning-policy.md).

Boundary commits (last commit of each bucket) are marked **[tag]**.

| Commit | Date | Subject | Change type | Release bucket | Area | Risk | Notes |
| ------ | ---- | ------- | ----------- | -------------- | ---- | ---- | ----- |
| 02743a4 | 2026-06-09 | Initial commit | Infrastructure | 0.1.0-alpha.0 | repo-bootstrap | Low | Repo init |
| 7bfc70d | 2026-06-09 | chore: bootstrap Daymark from AtlasFront (Sprint 1) | Infrastructure | 0.1.0-alpha.0 | repo-bootstrap | Medium | Sprint 1 split out of AtlasFront |
| 30d2020 | 2026-06-09 | chore: pin turbopack root and drop stray workspace manifest | Infrastructure | 0.1.0-alpha.0 | build-tooling | Low | Turbopack root pin |
| 0a2d210 | 2026-06-09 | feat: consume @atlasfront/core instead of duplicating the framework | Infrastructure | 0.1.0-alpha.0 | atlasfront-consumption | Medium | link:../AtlasFront consumption |
| 8b5ec70 | 2026-06-09 | docs: document local @atlasfront/core consumption (co-located layout, exports workflow) | Docs | 0.1.0-alpha.0 | atlasfront-consumption | Low | Consumption docs |
| 07818e9 | 2026-06-09 | docs: capture Turbopack root + exports-resolution learnings in docs/solutions | Docs | 0.1.0-alpha.0 | docs-governance | Low | **[tag]** 0.1.0; solution learnings |
| cce98ce | 2026-06-09 | docs(product): plan surface and public route strategy | Docs | 0.2.0-alpha.0 | product-marketing | Low | Sprint 2 plan |
| 9caaa9a | 2026-06-09 | docs: sync Sprint 2 report commit and push notes | Docs | 0.2.0-alpha.0 | docs-governance | Low | Report sync |
| ce8779a | 2026-06-09 | feat(product): scaffold Daymark homepage | Feature | 0.2.0-alpha.0 | product-marketing | Medium | Product homepage |
| e6e3ffc | 2026-06-09 | docs: sync Sprint 3 report and copy fix | Docs | 0.2.0-alpha.0 | docs-governance | Low | Report sync |
| 8eee528 | 2026-06-09 | docs: align Daymark sprint reports with report template | Docs | 0.2.0-alpha.0 | docs-governance | Low | Template align |
| 2504c49 | 2026-06-09 | feat(platform): scaffold public routes | Feature | 0.2.0-alpha.0 | site-preview | Medium | Public tenant routes foundation |
| eebd5b8 | 2026-06-09 | docs: finalize Sprint 4 report commit and QA notes | Docs | 0.2.0-alpha.0 | docs-governance | Low | **[tag]** 0.2.0 |
| eec2c4e | 2026-06-09 | docs(review): audit customer journey vertical slice | Docs | 0.2.1-alpha.0 | docs-governance | Low | Sprint 5 audit |
| a706aaf | 2026-06-09 | docs: finalize Sprint 5 report commit section | Docs | 0.2.1-alpha.0 | docs-governance | Low | Report sync |
| 5f25ebb | 2026-06-09 | fix(product): align customer journey copy | Fix | 0.2.1-alpha.0 | product-marketing | Low | Copy repair |
| bb66fa8 | 2026-06-09 | docs: finalize Sprint 6 report commit section | Docs | 0.2.1-alpha.0 | docs-governance | Low | **[tag]** 0.2.1 |
| 259a2e7 | 2026-06-09 | docs(review): verify customer journey repairs | Docs | 0.2.2-alpha.0 | docs-governance | Low | Sprint 7 review |
| 3be8fb1 | 2026-06-09 | docs: finalize Sprint 7 report commit section | Docs | 0.2.2-alpha.0 | docs-governance | Low | Report sync |
| b39373a | 2026-06-09 | fix(platform): isolate tenant route layout | Fix | 0.2.2-alpha.0 | site-preview | Medium | Tenant route layout isolation |
| 21451f9 | 2026-06-09 | docs: finalize Sprint 8 report commit section | Docs | 0.2.2-alpha.0 | docs-governance | Low | **[tag]** 0.2.2 |
| 4c4afe2 | 2026-06-09 | docs(product): reframe preview and export model | Docs | 0.3.0-alpha.0 | preview-export-language | Low | Sprint 9 reframe |
| 5d205f9 | 2026-06-09 | docs: finalize Sprint 9 report commit section | Docs | 0.3.0-alpha.0 | docs-governance | Low | Report sync |
| b5b32f6 | 2026-06-09 | fix(product): reframe site preview copy | Fix | 0.3.0-alpha.0 | preview-export-language | Low | Preview-not-hosting copy |
| 5f6599b | 2026-06-09 | docs: finalize Sprint 10 report commit section | Docs | 0.3.0-alpha.0 | docs-governance | Low | **[tag]** 0.3.0 |
| 6961428 | 2026-06-10 | feat(onboarding): add get-started wizard for self-service sites | Feature | 0.4.0-alpha.0 | onboarding-wizard | Medium | **[tag]** 0.4.0; first guided wizard |
| d371900 | 2026-06-10 | feat(onboarding): add offerings branch question to wizard | Feature | 0.4.1-alpha.0 | onboarding-wizard | Medium | Offerings branch |
| 61f3d91 | 2026-06-10 | feat(onboarding): QA fixes — multi-entry offerings, stepper nav, status badges | Enhancement | 0.4.1-alpha.0 | onboarding-wizard | Medium | **[tag]** 0.4.1; wizard QA hardening |
| 0fa1600 | 2026-06-10 | feat(app): site manager with delete and duplicate | Feature | 0.5.0-alpha.0 | site-manager | Medium | Duplicate/delete |
| b6511ef | 2026-06-10 | feat(onboarding): redo setup wizard for existing sites | Feature | 0.5.0-alpha.0 | onboarding-wizard | Medium | **[tag]** 0.5.0; reapply wizard |
| c542ebe | 2026-06-10 | fix(onboarding): red text on reapply confirmation for contrast | Fix | 0.6.0-alpha.0 | onboarding-wizard | Low | Contrast fix |
| 5910055 | 2026-06-10 | feat(onboarding): add per-archetype wizard branch questions | Feature | 0.6.0-alpha.0 | onboarding-wizard | Medium | Per-archetype branch steps |
| b23b06d | 2026-06-10 | docs(onboarding): refresh wizard solution doc after branch questions | Docs | 0.6.0-alpha.0 | docs-governance | Low | Solution doc refresh |
| 5e4985a | 2026-06-10 | feat(marketing): refresh product homepage for wizard workflow | Feature | 0.6.0-alpha.0 | product-marketing | Low | **[tag]** 0.6.0; homepage refresh |
| 7335747 | 2026-06-10 | feat(onboarding): polish wizard and add site folders | Feature | 0.7.0-alpha.0 | folders | Medium | **[tag]** 0.7.0; weekly hours, image URL step, folders, postinstall prisma generate |
| 47f67de | 2026-06-14 | docs: audit completion loop and update Daymark status | Docs | 0.8.0-alpha.0 | completion-loop | Low | **[tag]** 0.8.0; editability matrix, docs-only |
| 4b1462c | 2026-06-14 | feat(editor): make marketing CTA sections editable | Feature | 0.9.0-alpha.0 | editor | Medium | **[tag]** 0.9.0; persisted CTA editing + validation |
| a37d53d | 2026-06-14 | docs(versioning): add Daymark release ledger and compatibility policy | Governance | 0.10.0-alpha.0 | docs-governance | Low | Version-patch system |
| 2656cba | 2026-06-14 | docs(versioning): confirm AtlasFront 0.7.1-alpha.0 in compatibility matrix | Docs | 0.10.0-alpha.0 | docs-governance | Low | Compatibility matrix |
| cc8f900 | 2026-06-14 | docs(workflow): document Open Design integration | Docs | 0.10.0-alpha.0 | docs-governance | Low | Open Design workflow |
| 87fcb15 | 2026-06-14 | docs(design): add Open Design save location under design-handoffs | Docs | 0.10.0-alpha.0 | docs-governance | Low | Design handoffs README |
| a8b3207 | 2026-06-15 | feat(marketing): adopt product-marketing visual system on homepage | Feature | 0.10.0-alpha.0 | product-marketing | Medium | Preset + PM sections |
| 4242467 | 2026-06-15 | feat(marketing): apply polished product homepage layout | Feature | 0.10.0-alpha.0 | product-marketing | Medium | PM header + nav |
| fc9b245 | 2026-06-15 | feat(marketing): add templates starting-points page | Feature | 0.10.0-alpha.0 | product-marketing | Medium | `/templates` route |
| 2f0ea80 | 2026-06-15 | docs(marketing): add templates page implementation handoff | Docs | 0.10.0-alpha.0 | product-marketing | Low | Implementation handoff |
| a55fc55 | 2026-06-15 | feat(onboarding): respect template selection in setup wizard | Feature | 0.10.0-alpha.0 | onboarding-wizard | Medium | `?template=` wizard mode |
| dc4515c | 2026-06-15 | chore(release): cut daymark v0.10.0-alpha.0 | Governance | 0.10.0-alpha.0 | docs-governance | Low | Release cut (pre-merge) |
| 2c4ffbb | 2026-06-15 | Merge pull request #3 from Discount152/feat/templates-starting-points-page | Feature | 0.10.0-alpha.0 | product-marketing | Medium | **[tag]** 0.10.0; merge commit on `main` |
| 5c7705a | 2026-06-15 | docs(releases): record daymark v0.10.0 tag on main merge commit | Docs | 0.11.0-alpha.0 | docs-governance | Low | Tag boundary note |
| 14ff1d4 | 2026-06-16 | docs(handoff): sync homepage PM visual system with app | Docs | 0.11.0-alpha.0 | product-marketing | Low | Handoff sync |
| 27e34aa | 2026-06-16 | fix(handoff): restore locked template belt edge vignette | Fix | 0.11.0-alpha.0 | product-marketing | Low | Belt vignette handoff |
| 6337394 | 2026-06-19 | feat(homepage): wire mega-menu nav and fix template belt wizard links | Feature | 0.11.0-alpha.0 | product-marketing | Medium | Nav groups + wizard id map |
| d8013ab | 2026-06-19 | docs(handoff): promote homepage PM visual system through nav mega-menu v1 | Docs | 0.11.0-alpha.0 | product-marketing | Low | O.D. workspace + handoff promotion |
| 19c4cee | 2026-06-19 | chore(release): cut daymark v0.11.0-alpha.0 | Governance | 0.11.0-alpha.0 | docs-governance | Low | **[tag]** 0.11.0; release cut |
| 3b4022f | 2026-06-19 | feat(marketing): enable detached transparent product-marketing header | Feature | 0.12.0-alpha.0 | product-marketing | Medium | `appearance="detached-transparent"` on product shell |
| 89bd3a3 | 2026-06-20 | docs(open-design): sync Warm tint nav preview to accepted localhost | Docs | 0.12.0-alpha.0 | product-marketing | Low | O.D. nav preview + handoff decision sync |
| df5c2d2 | 2026-06-20 | chore(release): cut daymark v0.12.0-alpha.0 | Governance | 0.12.0-alpha.0 | docs-governance | Low | **[tag]** 0.12.0; release cut |
| 70b9ca7 | 2026-06-20 | docs(releases): align v0.12.0 ledger and compatibility commit ids with tag | Docs | 0.13.0-alpha.0 | docs-governance | Low | Follow-up after 0.12 release tag |
| 75ad932 | 2026-06-20 | feat(auth): add email accounts and split create-account flow | Feature | 0.13.0-alpha.0 | auth | High | Email verification, password setup/reset, profile gate, database sessions |
| 8246b7a | 2026-06-20 | feat(auth): apply auth visual system to account routes | Feature | 0.13.0-alpha.0 | auth-visual-system | Medium | AtlasFront auth primitives wired across account routes |
| f7fab27 | 2026-06-20 | fix(auth): compact helper rail on mobile | Fix | 0.13.0-alpha.0 | auth-visual-system | Low | Mobile compact helper summary; desktop helper rail preserved |
| db94583 | 2026-06-20 | chore(release): cut daymark v0.13.0-alpha.0 | Governance | 0.13.0-alpha.0 | docs-governance | Low | **[tag]** 0.13.0; release cut |
| e48796b | 2026-06-20 | docs(releases): align daymark v0.13.0 tag commit | Docs | 0.13.1-alpha.0 | docs-governance | Low | Follow-up after 0.13.0 release tag |
| 4480e9b | 2026-06-21 | docs(open-design): sync header logo baseline to AtlasFront 87aa6ef | Docs | 0.13.1-alpha.0 | open-design | Low | Reference sync only; no Daymark source changes |
| 174bcd8 | 2026-06-22 | feat(templates): add template registry contract | Feature | 0.14.0-alpha.0 | templates | Medium | Registry JPEG previews, showroom/wizard paths |
| d486ac4 | 2026-06-23 | feat(templates): repair templates gallery | Feature | 0.14.0-alpha.0 | templates | Medium | Open Design gallery layout |
| 30aefdd | 2026-06-23 | feat(templates): repair template showroom surfaces | Feature | 0.14.0-alpha.0 | templates | Medium | Guided demo showrooms |
| 169c98a | 2026-06-24 | fix(templates): full-bleed carousel belt and close journey QA milestone | Fix | 0.14.0-alpha.0 | templates | Medium | Carousel belt width-only cards |
| 9354795 | 2026-06-24 | docs(templates): add full template browsing journey QA package | Docs | 0.14.0-alpha.0 | templates | Low | Journey QA baseline docs + tests |
| 82f82fd | 2026-06-24 | fix(templates): close journey QA after 390px hosting-handoff repair | Fix | 0.14.0-alpha.0 | templates | Medium | Coordinated AtlasFront handoff overflow closeout |
| 33802d1 | 2026-06-24 | docs(templates): avoid self-referential hash in journey QA summary | Docs | 0.14.0-alpha.0 | templates | Low | **`[tag boundary]`** journey QA doc sync |
