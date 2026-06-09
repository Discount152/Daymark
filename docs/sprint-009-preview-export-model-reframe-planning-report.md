# Daymark Sprint 009 Report — Preview And Export Model Reframe Planning

**Track:** A+B — Product Surface + Platform Engine  
**Type:** planning / docs-only  
**Repo:** `F:\Frameworks\Daymark`  
**GitHub:** `https://github.com/Discount152/Daymark`

**Guiding question:** Can I experience this like a customer would?

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| **Starting HEAD** | `21451f9` — `docs: finalize Sprint 8 report commit section` |
| **Branch** | `main` |
| **Working tree before edits** | Clean |
| **Daymark remote** | `https://github.com/Discount152/Daymark.git` |
| **AtlasFront HEAD (inspected)** | `62434a7` — unchanged |
| **Baseline gates before edits** | lint / typecheck / test (25) / build / prisma validate — pass |

---

## 2. Summary Of Planning

Documented the shift from **hosting-oriented “public routes”** to **build → preview → export handoff**:

- **Hard rule:** Daymark does not host customers’ final websites; `/sites/*` is **site preview inside Daymark**, not production URL.
- **Preview source:** Phased plan — Sprint 10 keeps **published snapshot** (current code) with reframed copy; Sprint 11 evaluates **saved-draft preview** for owners.
- **Publish snapshot:** Export-ready checkpoint; optional future rename to **Create export snapshot**.
- **Export:** From published snapshot only; ZIP/static format — Sprint 12+ architecture.
- **Sprint 8:** Layout isolation remains valid and necessary for preview UX.

**Verdict: Planning Complete — Sprint 10 Copy + Button Recommended**

---

## 3. Repo Boundary Confirmation

| Check | Result |
| ----- | ------ |
| Docs-only sprint | Yes |
| No `src/**` changes | Yes |
| No `prisma/**` changes | Yes |
| No package changes | Yes |
| No export / preview behavior changes | Yes |
| AtlasFront unchanged | Yes |
| `docs/contributor-handoff.md` recreated | No |

---

## 4. Docs Created

| Doc | Purpose |
| --- | ------- |
| `docs/preview-export-model-reframe-planning.md` | Durable preview + export model (§1–15) |
| `docs/sprint-009-preview-export-model-reframe-planning-report.md` | Sprint 9 evidence (this file) |

---

## 5. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 9 status, delivery model pointer |
| `docs/start-here.md` | New product rule, preview route meaning, next sprint |
| `docs/documentation-map.md` | Sprint 9 + planning doc entry |
| `docs/framework-backlog.md` | Sprint 9 done; Sprint 10 next |
| `docs/public-route-model-planning.md` | Supersession pointer (partial) |
| `docs/product-surface-public-route-strategy-planning.md` | Supersession pointer (partial) |

---

## 6. New Product Rule

```txt
Daymark does not host customers’ final websites.
Daymark helps customers build and preview inside the product.
Deliverable = code/export package → customer’s chosen host.
/sites/joes-barber-shop is not the customer’s final public URL.
```

---

## 7. Preview Route Reframe

| Question | Decision |
| -------- | -------- |
| What to call `/sites/*`? | **Site preview** (noun); button **Preview site** |
| Keep URLs? | **Yes** — `/sites/[siteSlug]` unchanged |
| Sprint 8 isolation? | **Keep** — preview must not show Daymark marketing chrome |
| Anonymous access (Phase 1)? | Unchanged — published snapshot + PUBLISHED gate |

---

## 8. Save / Preview / Publish / Export Model

| Step | Meaning |
| ---- | ------- |
| Save Draft | Saves work inside Daymark |
| Preview site | In-product preview at `/sites/[slug]` — not live hosting |
| Publish snapshot | Export-ready checkpoint (keep label short-term; clarify subcopy Sprint 10) |
| Export website code | Future deliverable from snapshot — deferred |

**Recommended preview source:** Phase 1 = published snapshot (current code); Phase 2 = saved draft for owner preview path (Sprint 11).

**Export source:** Published/export snapshot only — not unsaved draft.

---

## 9. Copy Audit / Vocabulary

**Source files needing change (Sprint 10):** `product-home.content.ts`, `editor-publish-control.tsx`, `app/page.tsx`, owner preview shell/pages — **~24 matches** across `src/` for “public site / public route / View public site / Daymark public route / hosted.”

**Vocabulary:** See [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md) §11 — e.g. **View public site** → **Preview site**; **Daymark public route** → **site preview at /sites/your-slug**.

**Sprint 9:** Audit and classify only — no source edits.

---

## 10. Roadmap Reframe

| Sprint | Focus |
| ------ | ----- |
| 9 | Planning (done) |
| **10** | Preview copy + Preview site button |
| 11 | Preview route source (draft vs snapshot) |
| 12 | Export package architecture planning |
| 13 | Export scaffold |

---

## 11. Guardrail Confirmation

No export, preview button, resolver changes, schema changes, or AtlasFront changes in Sprint 9.

---

## 12. Verification Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 25/25 |
| `pnpm build` | Pass |
| `pnpm prisma validate` | Pass |
| `git diff -- src prisma package.json` | Empty (docs-only) |

---

## 13. Commit And Recommended Next Sprint

| Field | Value |
| ----- | ----- |
| **Commit** | `4c4afe2` — `docs(product): reframe preview and export model` |
| **Pushed to origin/main** | Yes |
| **AtlasFront inspected HEAD** | `62434a7` |
| **AtlasFront changed** | No |

### Recommended next sprint

**Daymark Sprint 10 — Preview Copy And Button Scaffold**

- Update customer-facing copy per vocabulary table.
- Add **Preview site** button in editor → `/sites/[siteSlug]`.
- Do **not** change preview resolver or add export yet.

**Alternate:** Sprint 10 — Preview Route Source Planning — if draft-preview architecture must be decided before any copy ships.

Do not recommend export implementation before Sprint 12 architecture planning.
