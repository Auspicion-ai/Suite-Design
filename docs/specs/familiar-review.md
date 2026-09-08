# Familiar — Proposal Review (Change-Analysis Verdict)

- **Document ID**: `FAMILIAR-REVIEW-001`
- **Component**: Familiar (PROPOSED) — a "smart assistant" agent harness for
  organization, knowledge, communication, and research tasks
- **Status**: **PROCEED-WITH-RESHAPES** — the proposal is a good idea on balance,
  but it does not work as written. It must be reshaped (the MUST list below)
  before the spec gate. Only a passing review PLUS the user's go-ahead may
  proceed to `docs/specs/familiar.md`.
- **Date**: 2026-09-07
- **Inputs**: `docs/specs/familiar-proposal.md`; the validity review (step 1),
  the critique review (step 2), the architecture review (step 3); the current
  contracts `docs/specs/horoscope.md`, `docs/specs/astrographer.md`,
  `docs/specs/solomon.md`, `docs/specs/astral-mvp-design.md`, `docs/decisions.md`,
  `docs/pending.md`.

---

## 1. Verdict

**PROCEED-WITH-RESHAPES.**

Familiar is a good idea on balance: it is the natural expression of D3
(interconnection as the selling point) and D4 (GUI-first assistant with MCP
parity), and the standalone-assistant core (D2) is a coherent Layer-2
application. All three reviews agree the core concept is sound and
architecturally consistent with the four design constraints. But the proposal as
written does not work: it claims "no contract change" while F2 and F7 each
contradict an existing contract (Horoscope has no create-TODO surface; Solomon's
`instanceTypes` enum is pinned to `zodiac|astral|astrographer`); it leaves the
highest-risk item — agent-execution ownership and safety — unresolved and
duplicated across Familiar and Horoscope; it routes F5 through a direct
Familiar→Astral graph push that duplicates F1 and skips Astrographer's
concurrency and publish-gate invariants; it cites two specs that do not exist
(`mystery.md`, `alchemist.md`); and it is over-broad (four domains + a standalone
assistant core + orchestration + nine edges). None of these are fatal — each has
a concrete reshape — so the verdict is PROCEED-WITH-RESHAPES, not REJECT. The
reshapes below are the decisions the spec must pin before `docs/specs/familiar.md`
is written.

---

## 2. The reshapes that MUST be incorporated (before the spec is written)

These are the decisions `docs/specs/familiar.md` must pin. Ordered by priority.

### MUST-1 — Resolve the agent-execution ownership + safety model (HIGH)

**Decision to pin:** Either (a) define a **shared suite-wide agent-execution
contract** that both Familiar and Horoscope honor, or (b) **delegate all
agent-execution to Horoscope** and pin Familiar's boundary as
conversation + orchestration only (Familiar never executes a task itself; it
requests execution through Horoscope's opt-in per-widget path, `horoscope.md`
§4.3). The proposal's internal contradiction (§2.2 "plans and executes tasks" vs
§5.1 "delegate task execution to Horoscope") must be resolved in favor of one
model. The suite has no shared agent-execution contract (`horoscope.md` §7.3);
Familiar must not invent a second, incompatible one. **Recommendation:** option
(b) for the first pass — delegate execution to Horoscope, pin Familiar as the
conversation/orchestration front-end — and record the shared-contract question
as a deferred ACTIVE decision. The safety model (opt-in scope, credential
handling, audit trail) is inherited from Horoscope §4.3.3, not re-invented.

### MUST-2 — Pin the standalone assistant core scope (HIGH)

**Decision to pin:** the minimal assistant core (conversation, task state,
memory) that satisfies D2 without duplicating the orchestrated tools. Resolve
the model-ownership inconsistency (Familiar pins its own model vs delegates to
Horoscope). **Recommendation:** the assistant core owns conversation + a small
local task-state/memory store; knowledge memory delegates to Astrographer's
document store (do NOT conflate document store with memory store — see
SHOULD-FIX 6). The spec must enumerate the core's states and fail-states so a
TestWriter can derive them.

### MUST-3 — Reshape F2 (Familiar→Horoscope) to a realizable mechanism (HIGH)

**Decision to pin:** F2 as written ("create/update TODO items, trigger
grading/execution") is **not realizable** against Horoscope's contract — there
is no `create_todo` MCP tool, grading is automatic (no explicit trigger), and
TODO items are created only via Augur-event-driven detection (`horoscope.md`
§4.2, §4.5). Pick exactly one mechanism:
- **(a) Event-driven:** Familiar publishes an Augur event whose payload matches
  Horoscope's TODO-detection rule (§4.2.2), and Horoscope's detection creates the
  item. This requires NO Horoscope contract change.
- **(b) New create-TODO surface:** add a create-TODO MCP tool to Horoscope —
  this IS a Horoscope contract change and must be recorded as such.
**Recommendation:** (a) for the first pass — it preserves the "no contract
change" claim for Horoscope and reuses the existing detection path. Resolve the
task-model duplication (Familiar's task state vs Horoscope's TODO cache) by
making Familiar's task state a projection of Horoscope's cache, not a second
source of truth.

### MUST-4 — Reshape F5 (Familiar→Astral) to route through Astrographer (HIGH)

**Decision to pin:** F5 (Familiar publishes knowledge as Astral-hosted wiki
pages via direct `GRAPH` push) duplicates F1 and requires full
`provident-graph/1` conformance (registered source id, idempotency
`(unitId, revision, contentHash)`, honored `state`, and Astrographer's
optimistic-concurrency `ConflictError` + publish gate for `BROKEN`/`STALE`
references — `astrographer.md` §4.1.4, §4.2.3, §4.4). **Recommendation:** route
F5 through Astrographer (F1): Familiar creates/updates documents in Astrographer,
and Astrographer's existing `pushToAstral` (§4.4.3) publishes to Astral. Drop
the direct Familiar→Astral graph push unless a concrete justification for a
second push path is produced with full conformance.

### MUST-5 — Reshape F7 (Solomon ↔ Familiar) as a contract change (MED)

**Decision to pin:** F7 contradicts the "no contract change" claim. Solomon's
`instanceTypes` enum is pinned to `zodiac|astral|astrographer` (`solomon.md`
§4.2, §4.5.1, FS-6). Adding Familiar as a searchable instance type is a
**Solomon contract change** and must be recorded as such. Record F7 as **two
directed rows** (Familiar→Solomon and Solomon→Familiar), not one bidirectional
row (NIT 11). Pin "assistant memory" as a searchable instance type and add
`familiar` to Solomon's `instanceTypes`.

### MUST-6 — Enumerate a provisional MCP surface for the assistant core (MED)

**Decision to pin:** D4 parity for an agent harness is hand-waved in the
proposal. The spec must enumerate a **PROVISIONAL MCP surface** for the
assistant core (conversation, task state, memory) — the conversation-MCP mapping
is non-trivial and must be designed, not assumed. **Pin whether agent-execution
authorization is a D4 carve-out** (i.e. whether the privileged execution surface
is GUI-only or MCP-exposed, and under what containment/authorization/audit
model). This is the privileged-surface question the critique flagged as BLOCKING 2.

### MUST-7 — Pin F1's concurrency + publish-gate handling (MED)

**Decision to pin:** F1 (Familiar→Astrographer) must respect Astrographer's
optimistic concurrency (`ConflictError` on stale base revision, §4.1.4) and the
publish gate (`UnresolvedReference` on `BROKEN` links / `STALE` embeds, §4.2.3).
The spec must state how Familiar handles a `ConflictError` (re-read and re-apply)
and how it surfaces the publish gate to the user.

### MUST-8 — Pin F6's event schema as provisional (LOW)

**Decision to pin:** F6 (Familiar→Augur) event schema is **provisional and owned
by the Augur contract** (consistent with `horoscope.md` §5.4 and `astrographer.md`
§5.8). The spec must flag it as such and not treat it as final.

---

## 3. The reshapes that are DEFERRED or DROPPED

| Item | Disposition | Revisit condition |
| --- | --- | --- |
| **F3 (Familiar→Mystery)** | **DEFERRED** — `docs/specs/mystery.md` does not exist; the communication domain must be scoped to Mystery's actual scope (a message board that crosslinks references, not full messaging). | Revisit when the Mystery contract exists. |
| **F8 (Firmament→Familiar)** | **DEFERRED** — consistent with ASTRAL-MVP-DEPLOYMENT, which defers the Firmament bridge (`astral-mvp-design.md` §5.8, §8.1). F8 exposes an execution-capable agent via a remote bridge — a security surface. | If pursued, require a Firmament contract change + a security model for remote agent invocation. |
| **F9 (Familiar→Alchemist)** | **DROPPED** — a fifth domain not authorized by the four-domain scope; gated on Provident-Cordis; `docs/specs/alchemist.md` does not exist. | Revisit when Provident-Cordis lands and the Alchemist contract exists, and only if the user expands the domain scope. |
| **F4 (Familiar→Zodiac) direct RAG** | **CONSIDER ROUTING THROUGH ASTROGRAPHER** — route research through Astrographer's RAG surface (§4.3) rather than a direct Familiar→Zodiac edge, mirroring the F5 reshape. | Decide in the spec; direct edge only if justified. |
| **Familiar→Incanter direct RAG** | **CONSIDER** — the critique's SHOULD-FIX 10 (missing edge). | Decide in the spec; likely redundant if research routes through Astrographer. |

---

## 4. Design decisions to record in `docs/decisions.md` (on user go-ahead)

When the user gives go-ahead, record these as **ACTIVE** decisions:

1. **FAMILIAR-AGENT-EXECUTION-OWNERSHIP** — agent-execution is delegated to
   Horoscope (opt-in per-widget, `horoscope.md` §4.3); Familiar is the
   conversation + orchestration front-end and never executes tasks itself. The
   shared suite-wide agent-execution contract is a deferred question.
2. **FAMILIAR-F2-MECHANISM** — Familiar creates TODO items via the
   Augur-event-driven detection path (MUST-3 option a); no Horoscope contract
   change. Task state is a projection of Horoscope's TODO cache.
3. **FAMILIAR-F5-ROUTING** — knowledge publishing routes through Astrographer
   (F1); no direct Familiar→Astral graph push.
4. **FAMILIAR-ASSISTANT-CORE-SCOPE** — the standalone core is conversation +
   small local task-state/memory; knowledge memory delegates to Astrographer's
   document store (document store ≠ memory store).
5. **FAMILIAR-SOLOMON-CONTRACT-CHANGE** — adding `familiar` to Solomon's
   `instanceTypes` is a Solomon contract change; F7 recorded as two directed
   rows.
6. **FAMILIAR-MCP-SURFACE-PROVISIONAL** — the assistant-core MCP surface is
   provisional (pending #2); agent-execution authorization is a D4 carve-out
   decision.
7. **FAMILIAR-DEFERRED-EDGES** — F3 deferred (Mystery), F8 deferred (Firmament),
   F9 dropped (Alchemist/Provident-Cordis).

---

## 5. Recommended scope for `docs/specs/familiar.md`

The spec must contain these sections so a TestWriter can derive all states and
fail-states (mirroring the compile-horizon-review format of `horoscope.md` and
`astrographer.md`):

1. **Status** — DRAFT, per-component contract, with the review verdict and the
   user go-ahead recorded.
2. **What the proposal asks** — the reshaped scope: standalone assistant core +
   orchestration of the four domains, with the agent-execution boundary pinned
   (MUST-1) and the assistant-core scope pinned (MUST-2).
3. **Feasibility verdict** — FEASIBLE-WITH-RESHAPES, with the resolved
   contract-change items (F2, F7) and the deferred/dropped edges (F3, F8, F9).
4. **Behavior contract**:
   - **§4.1 The assistant core** — conversation model, task-state model, memory
     store; each operation with signature, return shape, and throw/fail-state;
     the state machine for conversation/task/memory.
   - **§4.2 The orchestration model** — how Familiar plans and delegates to the
     suite's tools; the agent-execution boundary (delegates to Horoscope, never
     executes itself).
   - **§4.3 The domain delegation edges** — F1 (Astrographer, with concurrency +
     publish-gate handling, MUST-7), F2 (Horoscope, event-driven mechanism,
     MUST-3), F4 (Zodiac, routing decision), F6 (Augur, provisional schema,
     MUST-8), F7 (Solomon, two directed rows, MUST-5).
   - **§4.4 MCP surface (D4)** — the PROVISIONAL assistant-core MCP tool set
     (MUST-6), the parity rule, and the agent-execution-authorization carve-out
     decision.
   - **§4.5 GUI surface (parity)** — the chat/assistant GUI mapping 1:1 to the
     MCP tools, plus the GUI-only security-configuration carve-out.
5. **Integration contract** — each directed edge with mechanism and value,
   cross-referencing the behavior contract; the deferred/dropped edges recorded
   with their revisit conditions.
6. **Fail-states (complete catalogue)** — every documented fail-state with the
   defining section and observable behavior, including: agent-execution
   delegation failure, Horoscope unreachable, Astrographer `ConflictError` /
   `UnresolvedReference`, Augur unavailable, Solomon peer unreachable, MCP access
   to a carve-out feature, invalid state transitions, unknown resources, invalid
   input.
7. **Gaps + costs-benefits** — the deferred items (F3, F8, F9), the provisional
   MCP surface (pending #2), and the provisional Augur event schema.
8. **Cross-reference index** — the registry row, layering, matrix edges, and the
   ACTIVE decisions from §4 above.

---

## 6. Costs and benefits (summary)

**Benefits of proceeding (with reshapes):** Familiar is the strongest expression
of D3 (a single agentic front-end that ties the suite together) and D4 (a
GUI-first assistant with MCP parity). It gives the suite a coherent
conversation/orchestration surface without duplicating the orchestrated tools'
contracts, once the boundary is pinned. The reshapes are cheap relative to the
value: they are contract-pinning decisions, not new architecture.

**Costs of proceeding:** the reshapes require (a) a Solomon contract change
(F7), (b) a decision on the agent-execution ownership model (MUST-1), and (c)
deferring/dropping three of the nine proposed edges (F3, F8, F9). The
assistant-core MCP surface (MUST-6) is a non-trivial design task.

**Costs of NOT proceeding:** the suite keeps no unified assistant surface; the
agent-execution safety question remains unresolved and would be re-litigated in
Horoscope alone; the D3 "interconnection as the selling point" story loses its
most user-facing expression.

**Costs of proceeding WITHOUT the reshapes:** the proposal as written would
produce a contract that contradicts Horoscope and Solomon, duplicates
Astrographer's push path, cites nonexistent specs, and leaves the highest-risk
safety item unpinned. That is the REJECT path — which is why the reshapes are
MUST, not SHOULD.

---

## 7. Cross-reference index

- Proposal: `docs/specs/familiar-proposal.md` (§2, §4 edges F1–F9, §5 open
  questions).
- Contracts verified: `docs/specs/horoscope.md` (§4.2 TODO capture, §4.3
  agent-execution, §4.5 MCP surface, §7.3 safety), `docs/specs/astrographer.md`
  (§4.1.4 concurrency, §4.2.3 publish gate, §4.4 graph push, §4.5 MCP),
  `docs/specs/solomon.md` (§4.2, §4.5.1, FS-6 instanceTypes),
  `docs/specs/astral-mvp-design.md` (§5.8, §8.1 Firmament deferred).
- Decisions: `docs/decisions.md` D1–D4, GRAPH-PUSH-FORMAT, ASTRAL-MVP-DEPLOYMENT,
  MCP-SURFACE-DEFERRED, D4-CARVEOUT-SCOPE.
- Pending: `docs/pending.md` #2 (MCP surface), #13 (Horoscope data-source model).
- Nonexistent specs cited by the proposal: `docs/specs/mystery.md`,
  `docs/specs/alchemist.md` (confirmed absent).
