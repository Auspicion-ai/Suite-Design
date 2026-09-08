# Provident-Cordis — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31.
- **Tool:** Provident-Cordis (`(planned)`, PLANNED) — an extension built on
  Provident-DSL that makes the overall framework compliant with the Cordis
  meta-framework specifications for maximal idempotency and modifiability.
- **Scope:** this is the top-level architecture contract for Provident-Cordis.
  It pins the Cordis-compliance model (idempotency, modifiability), how the
  package builds on Provident-DSL/SSR, the compliance guarantees, the D4 scope
  note (framework substrate), and the EMERALD-CORDIS-GATE. It is a
  documentation deliverable only — no code, no tests.
- **Authoritative inputs:** `docs/architecture-overview.md` (component registry
  §4.3, layering §5.1, cross-cutting principles §6, open questions §8);
  `docs/integration-matrix.md` (directed edge #11, MCP-GUI parity §5 incl. the
  D4 scope note for framework substrate, flows §6); `docs/decisions.md` (D1–D4,
  EMERALD-CORDIS-GATE, TOP-LEVEL-ARCH, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE);
  `docs/pending.md` (open item #2).

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Provident-Cordis is **PLANNED** (component registry §4.3; integration matrix §3.1).
This contract is the compile-horizon-review deliverable for the Provident-Cordis
concern. It is derived from the reviewed proposal and the ACTIVE decision
EMERALD-CORDIS-GATE (2026-08-31). It pins the **Cordis-compliance model** (§4),
the **integration contract** (§5), enumerates the **fail-states** (§6), and
records the **gaps + costs-benefits** (§7) that block finalization.

**Prerequisite flag:** the Cordis meta-framework specification itself is **not
yet captured** in this repo (see §3.1 and §7.1). This contract therefore pins
the *shape* of the compliance model and the guarantees the framework must
satisfy, but the concrete Cordis-spec rules (the exact idempotency and
modifiability axioms) are a prerequisite that must be captured before the
contract can be finalized. A TestWriter may derive states from the model in §4
but must NOT derive states from any Cordis-spec rule that is not yet captured.

---

## 2. What the proposal asks

### 2.1 Purpose

Provident-Cordis is an **extension built on Provident-DSL** that makes the
overall framework compliant with the **Cordis meta-framework specifications**
for **maximal idempotency and modifiability** (component registry §4.3;
integration matrix §3.1). It is a **framework-substrate package** in Layer 1
(the Provident foundation, architecture-overview §5.1), built on Provident-DSL
(which itself extends Provident-SSR). It is the mechanism by which the suite's
graph-based rendering framework becomes Cordis-compliant, so that operations on
the framework are idempotent and state is modifiable/reversible.

### 2.2 Scope

- **In scope:** the Cordis-compliance model (idempotency, modifiability), the
  compliance guarantees (what "maximal idempotency and modifiability" means
  concretely), the build-on-Provident-DSL/SSR relationship, the D4 scope note
  (framework substrate), and the EMERALD-CORDIS-GATE.
- **Out of scope:** the Cordis meta-framework specification itself (a
  prerequisite, not yet captured — §3.1, §7.1); the concrete Provident graph
  push format between Astrographer/Astral/Emerald (that is the
  Astrographer/Astral/Emerald concern, decision GRAPH-PUSH-FORMAT — though its
  idempotency guarantees are Cordis-relevant, §5.4); the exact MCP surface per
  consuming application (that is each app's own contract, `docs/pending.md` #2).

### 2.3 Design goals

1. **Cordis meta-framework compliance.** The framework must satisfy the Cordis
   meta-framework specifications for maximal idempotency and modifiability.
   This is the package's defining purpose (component registry §4.3).
2. **Maximal idempotency.** Operations on the framework must be idempotent —
   applying the same operation more than once must yield the same end state as
   applying it once (see §4.2 for the concrete model).
3. **Maximal modifiability.** Framework state must be modifiable and reversible —
   changes must be able to be applied, inspected, and undone (see §4.3 for the
   concrete model).
4. **Build on Provident-DSL/SSR.** Provident-Cordis extends Provident-DSL,
   which extends Provident-SSR. It must not re-implement the graph model or the
   DSL guardrailing; it layers Cordis compliance on top of them (architecture
   overview §5.1; integration matrix §3.2 #10/#11).
5. **Framework substrate (D4 scope note).** As framework substrate, D4's "design
   features reachable through a GUI" does not apply to Provident-Cordis
   directly. Its features are exposed through the consuming application's GUI +
   MCP surfaces (integration matrix §5 D4 scope note). This is out of scope for a
   standalone D4 check on the substrate itself.
6. **Hard gate for Emerald self-customization.** Cordis is a HARD GATE before
   Emerald's "customize/build plugins for an existing Auspicion app, including
   itself" feature (decision EMERALD-CORDIS-GATE; integration matrix §3.2 #16).

---

## 3. Feasibility verdict

**Verdict: FEASIBLE in shape, but NOT finalizable until the Cordis
meta-framework specification is captured.**

Reasoning:

1. **The package is PLANNED and the compliance target is external.** Provident-
   Cordis is PLANNED (component registry §4.3). Its purpose is to make the
   framework compliant with the Cordis meta-framework specifications — an
   external spec that is **not yet captured** in this repo (§7.1). The
   feasibility of the package therefore cannot be fully assessed until that
   spec is captured and its rules are mapped onto the Provident graph model.
2. **The compliance model is tractable to pin in shape.** The two compliance
   axes — idempotency and modifiability — are well-defined enough to pin a
   concrete, testable model (§4.2, §4.3) even before the Cordis spec is
   captured. This contract pins the *shape* of the guarantees and records the
   Cordis-spec capture as the blocking prerequisite (§7.1).
3. **The build-on-Provident-DSL/SSR relationship is clear and feasible.** The
   dependency chain Provident-Cordis → Provident-DSL → Provident-SSR is pinned
   (architecture overview §5.1; integration matrix §3.2 #10/#11). Cordis
   compliance is layered on top of the existing graph model and DSL guardrailing
   rather than re-implementing them, which is the correct, feasible approach.
4. **The D4 scope note removes a false constraint.** As framework substrate,
   Provident-Cordis is not subject to a standalone D4 GUI-parity check
   (integration matrix §5 D4 scope note). This keeps the contract tractable:
   the substrate's features are exposed through consuming applications, not
   through its own GUI/MCP surfaces.
5. **The EMERALD-CORDIS-GATE is a hard ordering constraint, not a feasibility
   risk.** The gate (decision EMERALD-CORDIS-GATE) blocks Emerald's
   self-customization until Provident-Cordis lands. This is an ordering
   constraint that makes Provident-Cordis a prerequisite for a flagship feature;
   it does not itself make the package infeasible.
6. **Status caveat.** Provident-Cordis is PLANNED and has no folder in this
   top-level repo (decision TOP-LEVEL-ARCH). This contract is the top-level
   contract the tool's own repo must honor; it does not assert that the tool's
   implementation exists.

**Net:** the compliance model is feasible to pin in shape now, but the contract
cannot be finalized until the Cordis meta-framework specification is captured
and mapped onto the Provident graph model (§7.1). The compliance test surface
(§7.2) is the second blocker.

---

## 4. Behavior contract

This section is the concrete contract a TestWriter can derive states from. It
pins the **Cordis-compliance model** (idempotency, modifiability), the
**compliance guarantees**, and the **D4 scope note**. Every method/API, its
signature, return shape, and throw patterns are enumerated. Section numbers are
cross-referenced.

> **Caveat for TestWriter:** the Cordis meta-framework specification is not
> yet captured (§7.1). A TestWriter may derive states from the model in this
> section, but must NOT derive states from any Cordis-spec rule that is not
> captured here. The concrete Cordis-spec axioms are a prerequisite.

### 4.1 Cordis-compliance model

#### 4.1.1 The two compliance axes

Provident-Cordis makes the framework compliant along two axes:

- **Idempotency** — an operation applied to the framework yields a deterministic
  end state, and applying it more than once yields the same end state as applying
  it once (§4.2).
- **Modifiability** — framework state is modifiable and reversible: a change can
  be applied, inspected, and undone, and the framework can be returned to a prior
  state (§4.3).

These two axes are the concrete meaning of "maximal idempotency and
modifiability" (component registry §4.3). The exact Cordis-spec axioms that
define "maximal" are a prerequisite (§7.1).

#### 4.1.2 The compliance target

- **Compliance target:** the overall framework — the Provident graph model and
  the operations performed on it (render, parse-back, DSL-guardrailed handler
  execution). Provident-Cordis makes these operations Cordis-compliant.
- **Compliance scope:** the framework substrate (Layer 1). Consuming
  applications (Layer 2) inherit Cordis compliance through the framework; their
  own compliance is their own contract.
- **Compliance surface:** the operations Provident-Cordis governs are the
  framework's mutating operations — the operations that change framework state.
  Read-only operations (e.g. render) are not idempotency-relevant in the same
  way (see §4.2.1).

### 4.2 Idempotency model

#### 4.2.1 Idempotent operations

- **Idempotent operation:** an operation `op` on framework state `S` is
  idempotent if `op(op(S)) == op(S)` — applying the operation twice yields the
  same end state as applying it once. Provident-Cordis must guarantee this for
  every mutating framework operation it governs.
- **Read-only operations:** read-only operations (render, parse-back, query)
  do not change state and are trivially idempotent. They are not the
  idempotency-relevant surface; the mutating operations are.
- **Mutating operations (governed):** the set of framework operations that change
  state and must be idempotent. This includes, at minimum: graph node
  insert/update/delete, graph edge insert/update/delete, and DSL-guardrailed
  handler execution that mutates state. The exact set is pinned by the Cordis
  spec once captured (§7.1).
- **Idempotency key:** each mutating operation carries an **idempotency key**
  (an opaque, stable identifier for the operation). Re-applying an operation
  with the same key must be a no-op that returns the already-applied result,
  rather than re-applying the mutation.
- **Idempotency result:** an idempotent operation returns a result that is
  identical whether the operation was applied once or many times. The result
  shape is the same; the end state is the same.

#### 4.2.2 Idempotency guarantees

- **G1 — Deterministic end state:** applying a governed mutating operation to a
  given state yields a deterministic end state.
- **G2 — Re-application is a no-op:** re-applying a governed mutating operation
  with the same idempotency key yields the same end state and the same result as
  the first application; it does not re-apply the mutation.
- **G3 — No partial application:** a governed mutating operation either applies
  fully or not at all. There is no state in which the operation is half-applied
  (see §6, fail-state FS-1).
- **G4 — Order independence where specified:** where the Cordis spec requires
  it, the end state of a set of idempotent operations is independent of the
  order in which they are applied. (The exact order-independence rules are a
  Cordis-spec prerequisite, §7.1.)

#### 4.2.3 Idempotency API

| Method | Signature | Return shape | Throw patterns |
| --- | --- | --- | --- |
| `apply` | `(op: Operation, key: IdempotencyKey, state: State) → ApplyResult` | `ApplyResult = { state: State, applied: boolean, result: OperationResult }` | Throws on: a non-idempotent operation (FS-2); a missing/empty `key` (FS-3); a state that is not Cordis-compliant (FS-4). Does NOT throw on re-application — re-application returns `applied: false` with the already-applied result (G2). |
| `isIdempotent` | `(op: Operation) → boolean` | `boolean` — `true` if the operation is governed and idempotent, `false` otherwise | Throws on: an unknown operation type (FS-5). |

### 4.3 Modifiability model

#### 4.3.1 Modifiable and reversible state

- **Modifiable state:** framework state is modifiable — a change can be applied
  to it (§4.2) and the change can be inspected.
- **Reversible state:** framework state is reversible — a change can be undone,
  returning the framework to the prior state. Provident-Cordis must guarantee
  that every governed mutation can be reversed.
- **Reversal mechanism:** each governed mutation records enough information to
  reverse it (the prior state, or an inverse operation). The reversal is itself
  an idempotent operation (§4.2).
- **Reversal result:** undoing a change returns the framework to the exact prior
  state. Undoing a change that was never applied, or undoing twice, is a no-op
  (idempotent).

#### 4.3.2 Modifiability guarantees

- **G5 — Every governed mutation is reversible:** for every governed mutating
  operation, there exists a reversal that returns the framework to the prior
  state.
- **G6 — Reversal is idempotent:** applying a reversal more than once yields the
  same state as applying it once (see §6, fail-state FS-6).
- **G7 — State is inspectable:** the current state and the set of applied
  changes (the change log) are inspectable at any point.
- **G8 — No irreversible mutation:** no governed mutation may be irreversible.
  A mutation that cannot be reversed is a fail-state (see §6, fail-state FS-7).

#### 4.3.3 Modifiability API

| Method | Signature | Return shape | Throw patterns |
| --- | --- | --- | --- |
| `revert` | `(changeId: ChangeId, state: State) → RevertResult` | `RevertResult = { state: State, reverted: boolean }` | Throws on: an unknown `changeId` (FS-8); a state that is not Cordis-compliant (FS-4). Does NOT throw on reverting a change that was never applied — that is a no-op returning `reverted: false` (G6). |
| `changes` | `(state: State) → ChangeLog` | `ChangeLog = { changes: { changeId, op, key, appliedAt }[] }` | Throws on: a state that is not Cordis-compliant (FS-4). |

### 4.4 Build-on-Provident-DSL/SSR

- **Dependency chain:** Provident-Cordis extends Provident-DSL, which extends
  Provident-SSR (architecture overview §5.1; integration matrix §3.2 #10/#11).
  Provident-Cordis must NOT re-implement the graph model (Provident-SSR) or the
  DSL guardrailing (Provident-DSL); it layers Cordis compliance on top of them.
- **Graph model reuse:** the idempotency and modifiability model (§4.2, §4.3)
  operates on the Provident graph model. The graph nodes/edges are the state
  that governed mutations change.
- **DSL guardrailing reuse:** DSL-guardrailed handler execution (Provident-DSL)
  is one of the governed mutating operations (§4.2.1). Provident-Cordis makes
  the guardrailed handler execution idempotent and reversible; it does not
  re-implement the guardrailing.
- **Inherited constraints:** Provident-SSR is AGPL-3.0, ESM-only, zero runtime
  deps (`docs/pending.md` UPSTREAM). Provident-Cordis, as a Layer-1 foundation
  package, inherits these constraints.

### 4.5 D4 scope note (framework substrate)

- **D4 does not apply directly.** As framework substrate, D4's "design features
  reachable through a GUI" does not apply to Provident-Cordis directly
  (integration matrix §5 D4 scope note). Provident-Cordis has no user-facing
  GUI or MCP surface of its own.
- **Exposure through consumers.** Provident-Cordis's features (idempotent
  apply, reversible state) are exposed through the consuming application's GUI +
  MCP surfaces. An app that uses Cordis compliance exposes that capability
  through its own surfaces.
- **No standalone D4 check.** A standalone D4 parity check on the substrate
  itself is out of scope. D4 parity is verified at the consuming-application
  level, in each app's own contract.
- **No MCP surface enumerated here.** Because Provident-Cordis is framework
  substrate, this contract does NOT enumerate an MCP tool set for it. The MCP
  surface per consuming application is that app's own contract (`docs/pending.md`
  #2).

---

## 5. Integration contract

Each of Provident-Cordis's directed edges from the integration matrix (§3.2).
Mechanism legend: `FRAMEWORK` = framework substrate (DSL/Cordis/SSR).

### 5.1 Edge #11 — Provident-Cordis → Provident-SSR (framework)

- **Direction:** Provident-Cordis → Provident-SSR (framework substrate).
- **Mechanism:** `FRAMEWORK`.
- **Integration status:** PLANNED.
- **Value:** makes the framework Cordis-meta-framework compliant (idempotency,
  modifiability) (integration matrix §3.2 #11).
- **Contract:** Provident-Cordis makes the Provident-SSR graph model's mutating
  operations idempotent and reversible (§4.2, §4.3). The graph model is the
  state that governed mutations change (§4.4). This is the mechanism by which
  the whole framework becomes Cordis-compliant.

### 5.2 Edge #10 — Provident-DSL → Provident-SSR (framework, upstream dependency)

- **Direction:** Provident-DSL → Provident-SSR (framework substrate).
- **Mechanism:** `FRAMEWORK`.
- **Integration status:** PLANNED.
- **Value:** DSL support for handler guardrailing as a package extension of
  Provident-SSR (integration matrix §3.2 #10).
- **Contract:** Provident-Cordis builds on Provident-DSL (§4.4). DSL-guardrailed
  handler execution is one of the governed mutating operations (§4.2.1).
  Provident-Cordis depends on Provident-DSL; it does not re-implement the DSL
  guardrailing.

### 5.3 The EMERALD-CORDIS-GATE

- **Decision:** EMERALD-CORDIS-GATE (2026-08-31) — Cordis is a **hard gate**
  before Emerald's "customize/build plugins for an existing Auspicion app,
  including itself" feature (decision EMERALD-CORDIS-GATE; integration matrix
  §3.2 #16).
- **Contract:** Emerald's self-customization feature (edge #16, Emerald → Auspicion
  apps) is **blocked** until Provident-Cordis lands. Provident-Cordis is a
  mandatory prerequisite for that feature. No part of Emerald's self-customization
  may be implemented or shipped before Provident-Cordis is Cordis-compliant.
- **Ordering:** Provident-Cordis must land before Emerald's self-customization.
  This is an ordering constraint, not a feasibility risk (§3 item 5).

### 5.4 Graph push format (Cordis-relevant)

- **Relevance:** the Provident graph push format between Astrographer/Astral/
  Emerald is pinned with **idempotency guarantees** — relevant to Cordis
  (decision GRAPH-PUSH-FORMAT; architecture overview §8.4).
- **Contract:** the graph push format's idempotency guarantees are a
  Cordis-relevant concern. Provident-Cordis provides the idempotency model
  (§4.2) that the graph push format must honor. The concrete format is the
  Astrographer/Astral/Emerald concern, not Provident-Cordis's; Provident-Cordis
  supplies the compliance model the format builds on.

---

## 6. Fail-states

Every documented fail-state. Each is a state a TestWriter can derive a test
from. Cross-references to the relevant contract sections.

| ID | Fail-state | Trigger | Contract behavior | Section |
| --- | --- | --- | --- | --- |
| **FS-1** | Partial application | A governed mutating operation fails partway through, leaving the framework in a half-applied state | This must never occur. A governed mutation either applies fully or not at all (G3). A state that is half-applied is a Cordis-compliance violation. | §4.2.2, §4.2.3 |
| **FS-2** | Non-idempotent operation | `apply` is called with an operation that is not governed/idempotent (e.g. an operation that mutates state non-deterministically) | `apply` throws. The operation is not applied. | §4.2.1, §4.2.3 |
| **FS-3** | Missing/empty idempotency key | `apply` is called with a missing or empty `key` | `apply` throws. The operation is not applied. | §4.2.1, §4.2.3 |
| **FS-4** | Non-Cordis-compliant state | `apply`/`revert`/`changes` is called with a state that is not Cordis-compliant (e.g. a state that violates G1–G8) | The method throws. The operation is not applied. | §4.2.3, §4.3.3 |
| **FS-5** | Unknown operation type | `isIdempotent` is called with an operation type that is not known to the framework | `isIdempotent` throws. | §4.2.3 |
| **FS-6** | Non-idempotent reversal | A reversal is applied more than once and yields a different state than applying it once | This must never occur. Reversal is idempotent (G6). A non-idempotent reversal is a Cordis-compliance violation. | §4.3.2, §4.3.3 |
| **FS-7** | Irreversible mutation | A governed mutation cannot be reversed (no prior state recorded, no inverse operation) | This must never occur. Every governed mutation is reversible (G5, G8). An irreversible mutation is a Cordis-compliance violation. | §4.3.1, §4.3.2 |
| **FS-8** | Unknown changeId | `revert` is called with a `changeId` that is not in the change log | `revert` throws. | §4.3.3 |
| **FS-9** | Cordis-spec violation (unmapped) | A framework behavior contradicts a Cordis meta-framework specification rule | The behavior is a Cordis-compliance violation. The concrete rule set is a prerequisite (§7.1); until captured, this fail-state is a placeholder for the unmapped Cordis-spec rules. | §7.1 |

---

## 7. Gaps + costs-benefits

The open questions that block finalization, and the cost/benefit of resolving
them. These are the Provident-Cordis-specific instances of the top-level open
items in `docs/pending.md` (#2 MCP surface per tool) plus
Provident-Cordis-specific gaps.

### 7.1 The Cordis meta-framework specification capture (PREREQUISITE)

- **Gap:** the Cordis meta-framework specification itself is **not yet
  captured** in this repo. The concrete idempotency and modifiability axioms
  (what "maximal" means, the exact order-independence rules, the exact governed
  operation set) are undefined. This is the **dominant blocker** to finalizing
  this contract.
- **Cost of resolving:** capturing the Cordis spec and mapping its rules onto
  the Provident graph model. This is a substantive design effort and is a
  prerequisite for the package's implementation.
- **Benefit of resolving:** unblocks the entire Provident-Cordis contract and
  the EMERALD-CORDIS-GATE (decision EMERALD-CORDIS-GATE). Without it, the
  compliance guarantees (§4.2.2, §4.3.2) cannot be verified against the actual
  Cordis spec.
- **Recommendation:** capture the Cordis meta-framework specification before
  finalizing this contract. Until then, this contract pins the *shape* of the
  compliance model (§4) and records the spec capture as the blocking
  prerequisite.

### 7.2 The compliance test surface

- **Gap:** the concrete test surface for Cordis compliance is unspecified. How
  a TestWriter verifies idempotency (G1–G4) and modifiability (G5–G8) against
  the actual Cordis spec is undefined until the spec is captured (§7.1).
- **Cost of resolving:** a design decision on the compliance test surface,
  dependent on the Cordis spec capture.
- **Benefit of resolving:** a deterministic, testable compliance verification
  that a TestWriter can derive states from.
- **Recommendation:** resolve after the Cordis spec capture (§7.1). The model in
  §4 provides the interim testable shape.

### 7.3 The governed operation set

- **Gap:** the exact set of framework operations that Provident-Cordis governs
  (must be idempotent and reversible) is pinned at minimum (graph node/edge
  insert/update/delete, DSL-guardrailed handler execution, §4.2.1) but not
  exhaustively. The full set depends on the Cordis spec (§7.1).
- **Cost of resolving:** a design decision on the governed operation set, mapped
  from the Cordis spec onto the Provident graph model.
- **Benefit of resolving:** a complete, exhaustive idempotency/modifiability
  surface.
- **Recommendation:** resolve after the Cordis spec capture (§7.1).

### 7.4 Graph push format idempotency (Cordis-relevant) — RESOLVED (decision
GRAPH-PUSH-FORMAT)

- **Status:** the Provident graph push format between Astrographer/Astral/Emerald
  is pinned with idempotency guarantees — relevant to Cordis (decision
  GRAPH-PUSH-FORMAT; architecture overview §8.4). The concrete format is the
  Astrographer/Astral/Emerald concern, but its idempotency guarantees build
  on Provident-Cordis's model (§5.4). This resolves `docs/pending.md` #9.
- **Remaining work:** confirm the canonical serialization in the
  Astrographer/Astral/Emerald contracts is consistent with the idempotency
  model (§4.2).
- **Benefit of resolving:** a Cordis-compliant graph push format across the
  suite, consistent with the idempotency model (§4.2).

### 7.5 D4 carve-out scope (framework-substrate note) — RESOLVED (decision
D4-CARVEOUT-SCOPE)

- **Status:** the top-level D4 security-configuration carve-out scope is the
  minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
  per-tool additions (decision D4-CARVEOUT-SCOPE). For Provident-Cordis
  specifically, the D4 scope note (framework substrate) means D4 does not apply
  directly (§4.5); there is no Provident-Cordis-specific carve-out to enumerate.
  This resolves `docs/pending.md` #10.
- **Remaining work:** confirm the framework-substrate D4 scope note (§4.5) is
  consistent with the suite-wide enumeration.
- **Benefit of resolving:** consistent D4 enforcement across the suite.

---

## 8. Cross-references

- `docs/architecture-overview.md` — component registry §4.3 (Provident-Cordis
  PLANNED), layering §5.1 (Layer 1, Provident foundation), cross-cutting
  principles §6, open questions §8 (graph push format §8.4).
- `docs/integration-matrix.md` — directed edges §3.2 (#10/#11/#16), MCP-GUI
  parity §5 (incl. the D4 scope note for framework substrate), flows §6.
- `docs/decisions.md` — D1–D4, EMERALD-CORDIS-GATE, TOP-LEVEL-ARCH,
  GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE.
- `docs/pending.md` — open item #2 (MCP surface per tool); UPSTREAM
  (Provident-SSR AGPL-3.0, ESM-only, zero runtime deps).
