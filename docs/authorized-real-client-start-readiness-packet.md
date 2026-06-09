# Authorized Real-Client Start Readiness Packet

Compact **go/no-go** before formal engagement preflight and intake — after the docs/workflow OS is closed and the **product** readiness gate allows real-client work.

Related: [`authorized-real-client-start-readiness-packet-report.md`](authorized-real-client-start-readiness-packet-report.md), [`real-client-readiness-next-milestone-decision.md`](real-client-readiness-next-milestone-decision.md), [`docs-workflow-operating-system-closure-review.md`](docs-workflow-operating-system-closure-review.md), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`gated-work-registry.md`](gated-work-registry.md).

Sprint 099 — **template only** in AtlasFront main. **Do not** store filled copies, client names, or private notes in this repo.

---

## Purpose

This packet answers:

```txt
Can an authorized real-client engagement safely begin discovery/intake?
```

It bridges:

```txt
docs/workflow operating system is ready (Sprint 097)
→ this engagement may begin (authorization + workspace + screening)
→ engagement preflight → kickoff/intake
```

**Not this packet:**

| Not | Where |
| --- | ----- |
| Full intake | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) + [`client-intake-packet.md`](client-intake-packet.md) |
| Proposal / scope / approval | Proposal + approval workflows |
| Fork / dry-run / implementation | Fork procedure + downstream |
| Fake-client simulation | Disallowed — no fictional filled records |
| Pricing / legal / SLA / invoices | Out of scope — [`gated-work-registry.md`](gated-work-registry.md) §3 |
| Workflow-doc re-polish | OS closed — targeted repair only if contradiction found |

**Does not reopen** workflow-doc polishing. If this packet exposes a real contradiction, open a **targeted repair** sprint — do not restart the 089–097 polish lane.

---

## Layer order (do not skip)

| Step | Doc | Question |
| ---- | --- | -------- |
| 1 | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) | Is AtlasFront ready to support a real client at all? |
| 2 | **This packet** | Is **this** authorized engagement allowed to start discovery/intake? |
| 3 | [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) | Is engagement routed and private workspace confirmed in detail? |
| 4 | Kickoff + intake | Business discovery |

---

## 1. Authorization check

```txt
Do we have permission to begin discovery/intake with this real client?
```

| Field | Value |
| ----- | ----- |
| Authorized to begin discovery/intake? | Yes / No / Unclear |
| Who authorized (role/name, not legal contract)? | |
| Date | |

Plain language only — not a contract. If **No** or **Unclear** → **Pause — authorization missing**.

---

## 2. Real client check

| Check | OK |
| ----- | -- |
| Real business/client exists (not fictional) | |
| Contact person / requester known | |
| Not a fake/test workflow simulation | |
| Not creating a project only to exercise docs | |

If engagement is only to test workflow → **Stop — fake/test simulation request**.

---

## 3. Private workspace check

| Field | Value |
| ----- | ----- |
| Private project folder / location | |
| Private PM tool / notes location (if any) | |
| Planned client fork / private repo path (if known) | |
| Who can access private materials | |
| AtlasFront main stays template-only | Yes — required |

If workspace unknown → **Pause — private workspace missing**.

---

## 4. Private record placement check

Filled records live in **client fork** or **private workspace only** — never AtlasFront main.

Examples (filled copies only in private areas):

- `CLIENT-SCOPE-APPROVAL.md`, `CLIENT-IMPLEMENTATION-HANDOFF.md`
- `CLIENT-LAUNCH-SIGNOFF.md`, `CLIENT-GO-LIVE-DECISION.md`
- `CLIENT-POST-LAUNCH-HANDOFF.md`, `CLIENT-MAINTENANCE-REQUESTS.md`, `CLIENT-CHANGE-REQUESTS.md`
- `CLIENT-QA-FINDINGS.md`, `CLIENT-LAUNCH-BLOCKERS.md`
- `docs/sprint-reports/SPRINT-###.md`, `maintenance-requests/MNT-###.md`
- `preview-feedback/PF-###.md`, change-request logs

| Check | OK |
| ----- | -- |
| Filled start-readiness copy will **not** go to AtlasFront main | |
| Team understands templates in main vs filled records in private | |

---

## 5. Entry workflow routing

If decision is **Go**, continue in order:

```txt
authorized-real-client-start-readiness-packet.md (this — filled in private)
  → real-client-engagement-preflight-packet.md
  → real-client-kickoff-packet.md
  → client-intake-packet.md
```

Canonical map: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

## 6. Gated-work screening (early)

Per [`gated-work-registry.md`](gated-work-registry.md) — screen only; do not paste full registry.

| Signal | Present? | Route |
| ------ | -------- | ----- |
| Provider-backed contact as default expectation | | Pause — contact clarification |
| CMS / admin / backoffice | | Pause — gated discovery |
| Ecommerce / cart / checkout / payments | | Pause — gated discovery |
| Booking / client portal | | Pause — gated discovery |
| Automation / visual builder | | Pause — gated discovery |
| Package extraction / generator / CLI | | Pause — gated discovery |
| Road Repave / large architecture rewrite | | Pause — gated discovery |

**Stop** if gated work is described as routine v1 public-site scope.

---

## 7. Contact outcome early screening

Early signal only — confirmed later in intake/proposal/approval.

| Likely expectation | Circle one |
| ------------------ | ---------- |
| **Outcome 1** — Stub / honest limitation (501 OK when honest) | |
| **Outcome 2** — Alternate path (mailto/tel/social primary) | |
| **Outcome 3** — Provider implementation required | |

AtlasFront main: **no** provider-backed form delivery by default. Outcome 3 needs separate scoped work in **client fork**.

If client expects “form just works” with email delivery → **Pause — contact outcome clarification needed**.

---

## 8. No-clone reminder

```txt
Same framework quality system.
Different client visual identity.
```

| Check | OK |
| ----- | -- |
| Not logo/name swap only | |
| Not clone of competitor site | |
| Not copy of starter/reference as final brand | |

Unresolved clone/copy request → **Pause** until style intake path is clear.

---

## 9. Basic starting inputs (lightweight)

Full intake comes later.

| Field | Value |
| ----- | ----- |
| Client / business name or private reference | |
| Contact person | |
| Business type (rough) | |
| Rough site goal | |
| Current website (if any) | |
| Preferred contact path (rough) | |
| Deadline pressure (if any) | |
| Obvious gated requests (summary) | |
| Assets/content known status (rough) | |
| Private workspace path (repeat) | |
| Expected next step after Go | Preflight → kickoff |

If critical fields unknown with no owner → **Pause — basic client info missing**.

---

## 10. Go / Pause / Stop decision

Record **one** status:

| Status | Meaning |
| ------ | ------- |
| **Go — proceed to engagement preflight / intake** | Authorization + workspace + screening OK |
| **Pause — authorization missing** | Clarify permission before intake |
| **Pause — private workspace missing** | Name folder/fork plan first |
| **Pause — basic client info missing** | Minimum fields or owner required |
| **Pause — gated-work discovery needed** | Re-scope or separate discovery before intake |
| **Pause — contact outcome clarification needed** | Align expectations before proposal |
| **Stop — outside current AtlasFront scope** | Not a fit now |
| **Stop — fake/test simulation request** | No fictional engagement in main |

---

## 11. Stop conditions (before preflight/intake)

**Stop** if any apply:

- No real client
- No authorization to begin discovery/intake
- No private workspace
- Filled records would go into AtlasFront main
- Fake/test workflow simulation requested
- Clearly outside current AtlasFront scope (e.g. full ecommerce/CMS as “simple site”)
- Gated work treated as normal v1 without authorization
- Contact expectation conflicts with 501/provider boundary
- Unresolved clone/copy-of-another-site requirement
- Pricing/legal/SLA negotiation required before any discovery (business process — not this template)

---

## 12. Handoff when Go

1. Save **filled** copy in private workspace only (suggested name: `CLIENT-START-READINESS.md`).
2. Run [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) in the same private area.
3. On preflight **Proceed to intake** → [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) + [`client-intake-packet.md`](client-intake-packet.md).
4. Keep AtlasFront main unchanged (templates only).
5. Do **not** create fork, fake records, or implementation in main.

---

## Fillable template (private workspace only)

Copy to private PM or client project folder — **not** AtlasFront main:

```markdown
# Client Start Readiness — [private reference]

- Date:
- Decided by:
- Product gate: Ready / Ready with limitations / Not checked
- Authorization: Yes / No
- Real client confirmed: Yes
- Private workspace:
- Planned fork path:
- Early contact signal: 1 / 2 / 3
- Gated flags:
- No-clone OK: Yes / No
- Decision: Go / Pause / Stop
- Next: Preflight → kickoff
```

---

*Authorized real-client start readiness packet — Sprint 099. Evidence: [`authorized-real-client-start-readiness-packet-report.md`](authorized-real-client-start-readiness-packet-report.md).*
