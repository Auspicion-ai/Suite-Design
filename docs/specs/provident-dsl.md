# Provident-DSL — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31.
- **Tool:** Provident-DSL (`(planned)`, PLANNED) — a package extension of
  Provident-SSR that adds DSL support for handler guardrailing.
- **Scope:** this is the top-level architecture contract for Provident-DSL. It
  pins the DSL grammar (handler guardrailing constructs), how the package
  extends Provident-SSR's handler model (the modern `(ctx, value)` convention,
  handler bodies, hooks), the guardrailing semantics (what a guardrail enforces
  and the fail-states when a guardrail rejects), the D4 scope note (framework
  substrate), and the Provident-Cordis dependency. It is a documentation
  deliverable only — no code, no tests.
- **Authoritative inputs:** `docs/architecture-overview.md` (component registry
  §4.3, layering §5.1, cross-cutting principles §6, open questions §8);
  `docs/integration-matrix.md` (directed edge #10, MCP-GUI parity §5 incl. the
  D4 scope note for framework substrate); `docs/decisions.md` (D1–D4,
  TOP-LEVEL-ARCH, D4-CARVEOUT-SCOPE); `docs/pending.md` (open item #2, UPSTREAM
  Provident-SSR constraints); `docs/specs/provident-cordis.md` (the downstream
  consumer, §4.4 build-on-Provident-DSL/SSR, §5.2 edge #10).

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Provident-DSL is **PLANNED** (component registry §4.3; integration matrix §3.1).
This contract is the compile-horizon-review deliverable for the Provident-DSL
concern. It is derived from the reviewed proposal and the ACTIVE decisions
D1–D4 and TOP-LEVEL-ARCH (2026-08-31). It pins the **DSL grammar** (§4.2), the
**handler-model extension** (§4.3), the **guardrailing semantics** (§4.4), the
**D4 scope note** (§4.5), the **integration contract** (§5), enumerates the
**fail-states** (§6), and records the **gaps + costs-benefits** (§7) that block
finalization.

**Prerequisite flag:** the concrete DSL grammar syntax (the exact token/lexer
surface) is **not yet captured** in this repo (see §3.1 and §7.1). This contract
therefore pins the *shape* of the grammar — the guardrail constructs, their
semantics, and the runtime API — but the exact surface syntax is a prerequisite
that must be captured before the contract can be finalized. A TestWriter may
derive states from the model in §4 but must NOT derive states from any grammar
syntax that is not yet captured.

---

## 2. What the proposal asks

### 2.1 Purpose

Provident-DSL is a **package extension of Provident-SSR** that adds **DSL
support for handler guardrailing** (component registry §4.3; integration matrix
§3.1). It is a **framework-substrate package** in Layer 1 (the Provident
foundation, architecture-overview §5.1), built on Provident-SSR. It is the
mechanism by which a Provident-SSR handler can be wrapped in declarative
guardrails — conditions that constrain when and how a handler runs — expressed
in a small domain-specific language. Provident-Cordis is built on top of it
(architecture-overview §5.1; integration matrix §3.2 #11).

### 2.2 Scope

- **In scope:** the DSL grammar for handler guardrailing (the guardrail
  constructs), how the DSL extends Provident-SSR's handler model (the modern
  `(ctx, value)` convention, handler bodies, hooks), the guardrailing semantics
  (what a guardrail enforces, the fail-states when a guardrail rejects), the D4
  scope note (framework substrate), and the Provident-Cordis dependency.
- **Out of scope:** the Cordis meta-framework compliance model (that is
  Provident-Cordis's concern, `docs/specs/provident-cordis.md` — though
  DSL-guardrailed handler execution is one of its governed mutating operations,
  §5.3); the concrete Provident graph push format between
  Astrographer/Astral/Emerald (that is the Astrographer/Astral/Emerald concern,
  decision GRAPH-PUSH-FORMAT); the exact MCP surface per consuming application (that
  is each app's own contract, `docs/pending.md` #2).

### 2.3 Design goals

1. **DSL support for handler guardrailing.** The package must add a DSL that
   lets a developer declare guardrails on Provident-SSR handlers — conditions
   that constrain when and how a handler runs (component registry §4.3).
2. **Extend, not replace, the handler model.** The DSL must extend
   Provident-SSR's existing handler model — the modern `(ctx, value)` convention,
   handler bodies, and hooks — rather than introduce a parallel handler
   mechanism. A guarded handler must still be a handler in the Provident-SSR
   sense (§4.3).
3. **Declarative guardrailing.** Guardrails are declared in the DSL, not
   hand-woven into handler bodies. The guardrail runtime enforces them
   uniformly (§4.4).
4. **Framework substrate (D4 scope note).** As framework substrate, D4's "design
   features reachable through a GUI" does not apply to Provident-DSL directly.
   Its features are exposed through the consuming application's GUI + MCP
   surfaces (integration matrix §5 D4 scope note). This is out of scope for a
   standalone D4 check on the substrate itself.
5. **Foundation for Provident-Cordis.** Provident-Cordis is built on top of
   Provident-DSL. DSL-guardrailed handler execution is one of Provident-Cordis's
   governed mutating operations (architecture-overview §5.1; integration matrix
   §3.2 #10/#11; `docs/specs/provident-cordis.md` §4.2.1, §4.4).

---

## 3. Feasibility verdict

**Verdict: FEASIBLE in shape, but NOT finalizable until the concrete DSL
grammar syntax is captured.**

Reasoning:

1. **The package is PLANNED and the grammar is the open surface.** Provident-DSL
   is PLANNED (component registry §4.3). Its purpose — DSL support for handler
   guardrailing — is well-defined in intent, but the concrete grammar syntax
   (the exact token/lexer surface) is **not yet captured** in this repo (§7.1).
   The feasibility of the package therefore cannot be fully assessed until that
   syntax is captured and mapped onto the Provident-SSR handler model.
2. **The guardrailing model is tractable to pin in shape.** The guardrail
   constructs — precondition, postcondition, input constraint, output
   constraint, and hook — are well-defined enough to pin a concrete, testable
   model (§4.2, §4.4) even before the exact syntax is captured. This contract
   pins the *shape* of the grammar and records the syntax capture as the blocking
   prerequisite (§7.1).
3. **The handler-model extension is clear and feasible.** The DSL extends
   Provident-SSR's existing handler model — the modern `(ctx, value)` convention,
   handler bodies, and hooks — rather than replacing it (§4.3). This is the
   correct, feasible approach: a guarded handler remains a handler in the
   Provident-SSR sense, so the DSL composes with the existing graph model and
   with Provident-Cordis's compliance layer.
4. **The D4 scope note removes a false constraint.** As framework substrate,
   Provident-DSL is not subject to a standalone D4 GUI-parity check (integration
   matrix §5 D4 scope note). This keeps the contract tractable: the substrate's
   features are exposed through consuming applications, not through its own
   GUI/MCP surfaces.
5. **The Provident-Cordis dependency is a downstream consumer, not a risk.**
   Provident-Cordis builds on Provident-DSL and treats DSL-guardrailed handler
   execution as one of its governed mutating operations
   (`docs/specs/provident-cordis.md` §4.2.1, §4.4). This is a dependency
   direction that is already pinned (architecture-overview §5.1); it does not
   make Provident-DSL infeasible.
6. **Status caveat.** Provident-DSL is PLANNED and has no folder in this top-level
   repo (decision TOP-LEVEL-ARCH). This contract is the top-level contract the
   tool's own repo must honor; it does not assert that the tool's implementation
   exists.

**Net:** the guardrailing model is feasible to pin in shape now, but the
contract cannot be finalized until the concrete DSL grammar syntax is captured
and mapped onto the Provident-SSR handler model (§7.1). The guardrail
evaluation-order semantics (§7.2) is the second blocker.

---

## 4. Behavior contract

This section is the concrete contract a TestWriter can derive states from. It
pins the **DSL grammar** (handler guardrailing constructs), the **handler-model
extension**, the **guardrailing semantics**, and the **D4 scope note**. Every
method/API, its signature, return shape, and throw patterns are enumerated.
Section numbers are cross-referenced.

> **Caveat for TestWriter:** the concrete DSL grammar syntax is not yet captured
> (§7.1). A TestWriter may derive states from the model in this section, but
> must NOT derive states from any grammar syntax that is not captured here. The
> concrete syntax is a prerequisite.

### 4.1 The Provident-SSR handler model (base)

Provident-DSL extends Provident-SSR's existing handler model. The base model is
pinned here so the extension (§4.3) is unambiguous.

#### 4.1.1 The modern `(ctx, value)` convention

- **Handler signature:** a Provident-SSR handler is a function
  `(ctx, value) → result`, where:
  - `ctx` is the **execution context** — the framework-provided context in which
    the handler runs (graph state, render context, etc.).
  - `value` is the **input value** — the value the handler is invoked with.
  - `result` is the **return value** — the value the handler produces.
- **Convention:** the modern convention is that a handler takes exactly two
  positional arguments, `ctx` and `value`, and returns a `result`. This is the
  convention the DSL extends (§4.3).

#### 4.1.2 Handler bodies

- **Handler body:** the executable body of a handler — the code that runs when
  the handler is invoked. The body reads `ctx` and `value` and produces
  `result`.
- **Body contract:** a handler body may read `ctx` and `value`, may mutate
  framework state (a mutating handler), and must return a `result`. A handler
  body that throws propagates the error to the caller.

#### 4.1.3 Hooks

- **Hook:** a lifecycle point around handler execution. Provident-SSR exposes
  hooks at which framework code runs before and/or after a handler body. Hooks
  are the mechanism the DSL uses to attach guardrails (§4.3.2).

### 4.2 The DSL grammar (handler guardrailing constructs)

The DSL is a small declarative language for declaring guardrails on handlers.
The **shape** of the grammar is pinned here; the exact surface syntax is a
prerequisite (§7.1).

#### 4.2.1 Guardrail constructs

A **guardrail** is a named, declarative condition attached to a handler. The DSL
defines five guardrail constructs:

| Construct | Kind | What it enforces | Evaluated |
| --- | --- | --- | --- |
| **Precondition** | condition | A condition that must hold **before** the handler body runs. If it does not hold, the handler is rejected and the body does NOT run. | before body |
| **Postcondition** | condition | A condition that must hold **after** the handler body runs. If it does not hold, the handler's result is rejected. | after body |
| **Input constraint** | constraint | A constraint on the `value` argument. If the `value` does not satisfy the constraint, the handler is rejected and the body does NOT run. | before body |
| **Output constraint** | constraint | A constraint on the `result` return value. If the `result` does not satisfy the constraint, the handler's result is rejected. | after body |
| **Hook** | lifecycle | A lifecycle callback that runs at a named point around the handler body (before, after, or on-reject). Hooks may observe but must not change the guardrail decision. | before/after/on-reject |

- **Precondition vs input constraint:** a precondition is a general condition on
  the execution state (which may read `ctx` and `value`); an input constraint is
  specifically a constraint on the `value` argument. Both are evaluated before
  the body and both reject the handler if they fail.
- **Postcondition vs output constraint:** a postcondition is a general condition
  on the post-execution state (which may read `ctx`, `value`, and `result`); an
  output constraint is specifically a constraint on the `result`. Both are
  evaluated after the body and both reject the result if they fail.

#### 4.2.2 Guardrail declaration

- **Named guardrail:** each guardrail has a **name** (an opaque, stable
  identifier) and a **spec** (the declarative condition). A named guardrail can
  be attached to multiple handlers.
- **Guardrail spec:** the declarative condition of a guardrail. The exact spec
  syntax is a prerequisite (§7.1); the shape is: a guardrail declares its kind
  (precondition / postcondition / input constraint / output constraint / hook),
  its condition (for conditions/constraints) or its callback (for hooks), and
  its rejection behavior (see §4.4.2).
- **Attachment:** a guardrail is attached to a handler by name. A handler may
  have zero or more guardrails attached. The set of guardrails attached to a
  handler is the handler's **guardrail set**.

#### 4.2.3 DSL source

- **DSL source:** a guardrail declaration may be expressed as **DSL source** — a
  string in the DSL grammar — and parsed into a guardrail spec. The exact source
  syntax is a prerequisite (§7.1).
- **Parse result:** parsing DSL source yields a guardrail spec (or a set of
  guardrail specs). A malformed DSL source is a fail-state (see §6, fail-state
  FS-1).

### 4.3 How the DSL extends the handler model

#### 4.3.1 Guarded handler

- **Guarded handler:** a handler with a guardrail set attached. A guarded
  handler is still a handler in the Provident-SSR sense: it has the modern
  `(ctx, value) → result` signature (§4.1.1). The DSL wraps the handler body
  with the guardrail runtime rather than replacing the handler mechanism.
- **Invocation:** invoking a guarded handler runs the guardrail runtime, which
  evaluates the guardrail set around the handler body (§4.4), then runs the body
  (if not rejected) and returns the result (if not rejected).

#### 4.3.2 Guardrail runtime and hooks

- **Runtime wrapping:** the guardrail runtime wraps the handler body using the
  hook mechanism (§4.1.3). Preconditions and input constraints run on the
  before-body hook; postconditions and output constraints run on the after-body
  hook; hooks run at their named point.
- **Handler-body preservation:** the handler body itself is unchanged by the
  DSL. The DSL adds guardrail evaluation around it; it does not modify the body.

#### 4.3.3 Composition with the graph model

- **Graph-model reuse:** the DSL operates on the Provident-SSR handler model and
  graph model. A guarded handler is invoked in the same contexts as an unguarded
  handler (render, parse-back, event handling). The DSL does not introduce a
  parallel graph or handler mechanism.

### 4.4 Guardrailing semantics

#### 4.4.1 What a guardrail enforces

- **Precondition / input constraint (before body):** evaluated before the handler
  body runs. If any precondition or input constraint fails, the handler is
  **rejected**: the body does NOT run, and the invocation returns a rejection
  (see §4.4.2).
- **Postcondition / output constraint (after body):** evaluated after the handler
  body runs. If any postcondition or output constraint fails, the handler's
  result is **rejected**: the result is not returned as a normal result (see
  §4.4.2).
- **Hook:** runs at its named point (before, after, or on-reject). A hook may
  observe the execution but must not change the guardrail decision.

#### 4.4.2 Rejection behavior

- **Rejection:** when a guardrail rejects, the guarded handler invocation does not
  return a normal `result`. The rejection is surfaced as a **guardrail
  rejection** — a distinct outcome carrying the name of the failing guardrail and
  the reason for the rejection.
- **Rejection vs throw:** a guardrail rejection is NOT a thrown error from the
  handler body. It is a distinct, catchable outcome of the guardrail runtime. A
  handler body that throws is a separate fail-state (see §6, fail-state FS-6).
- **Rejection result shape:** a rejection carries `guardrail` (the name of the
  failing guardrail), `kind` (precondition / postcondition / input constraint /
  output constraint), and `reason` (a human-readable reason). The exact shape is
  pinned in the runtime API (§4.6).

#### 4.4.3 Guardrail evaluation order

- **Order within a phase:** within the before-body phase, preconditions and input
  constraints are evaluated; within the after-body phase, postconditions and
  output constraints are evaluated. The exact ordering of multiple guardrails
  within a phase is a gap (§7.2).
- **Short-circuit:** if a before-body guardrail fails, the body does NOT run and
  the after-body guardrails are NOT evaluated. The invocation returns the
  rejection immediately.

### 4.5 D4 scope note (framework substrate)

- **D4 does not apply directly.** As framework substrate, D4's "design features
  reachable through a GUI" does not apply to Provident-DSL directly (integration
  matrix §5 D4 scope note). Provident-DSL has no user-facing GUI or MCP surface
  of its own.
- **Exposure through consumers.** Provident-DSL's features (declaring and
  enforcing handler guardrails) are exposed through the consuming application's
  GUI + MCP surfaces. An app that uses DSL guardrailing exposes that capability
  through its own surfaces.
- **No standalone D4 check.** A standalone D4 parity check on the substrate
  itself is out of scope. D4 parity is verified at the consuming-application
  level, in each app's own contract.
- **No MCP surface enumerated here.** Because Provident-DSL is framework
  substrate, this contract does NOT enumerate an MCP tool set for it. The MCP
  surface per consuming application is that app's own contract (`docs/pending.md`
  #2).

### 4.6 Runtime API

The DSL runtime API. Every method, its signature, return shape, and throw
patterns are enumerated. A TestWriter can derive states from these.

| Method | Signature | Return shape | Throw patterns |
| --- | --- | --- | --- |
| `defineGuardrail` | `(name: string, spec: GuardrailSpec) → Guardrail` | `Guardrail = { name, kind, condition?, callback? }` | Throws on: a missing/empty `name` (FS-2); an invalid `spec` (FS-3); a duplicate `name` (FS-4). |
| `guard` | `(handler: Handler, guardrails: (string \| Guardrail)[]) → GuardedHandler` | `GuardedHandler = (ctx, value) → GuardedResult` — a handler with the modern `(ctx, value)` signature (§4.1.1) | Throws on: a non-handler `handler` (FS-5); an unknown guardrail name (FS-7). |
| `runGuarded` | `(guarded: GuardedHandler, ctx, value) → GuardedResult` | `GuardedResult = { ok: true, result } \| { ok: false, rejection: { guardrail, kind, reason } }` | Throws on: a handler body that throws (FS-6). Does NOT throw on a guardrail rejection — a rejection returns `ok: false` with the rejection object (§4.4.2). |
| `validateGuardrail` | `(spec: GuardrailSpec) → boolean` | `boolean` — `true` if the spec is a valid guardrail spec, `false` otherwise | Throws on: a `spec` that is not a guardrail spec at all (FS-8). |
| `parseDSL` | `(source: string) → GuardrailSpec[]` | `GuardrailSpec[]` — the guardrail specs parsed from the DSL source | Throws on: malformed DSL source (FS-1). |

- **`GuardrailSpec` shape:** `{ kind: "precondition" \| "postcondition" \| "input" \| "output" \| "hook", condition?: (ctx, value, result?) → boolean, callback?: (ctx, value, result?) → void }`. A condition is required for condition/constraint kinds; a callback is required for the hook kind.
- **`GuardedResult` shape:** `{ ok: true, result }` on success, or `{ ok: false, rejection: { guardrail, kind, reason } }` on a guardrail rejection (§4.4.2).

---

## 5. Integration contract

Each of Provident-DSL's directed edges from the integration matrix (§3.2).
Mechanism legend: `FRAMEWORK` = framework substrate (DSL/Cordis/SSR).

### 5.1 Edge #10 — Provident-DSL → Provident-SSR (framework)

- **Direction:** Provident-DSL → Provident-SSR (framework substrate).
- **Mechanism:** `FRAMEWORK`.
- **Integration status:** PLANNED.
- **Value:** DSL support for handler guardrailing as a package extension of
  Provident-SSR (integration matrix §3.2 #10).
- **Contract:** Provident-DSL extends Provident-SSR's handler model (§4.1) with
  the DSL guardrailing layer (§4.2–§4.4). A guarded handler is still a handler
  in the Provident-SSR sense (§4.3.1). Provident-DSL must NOT re-implement the
  graph model or the handler mechanism; it layers guardrailing on top of them.

### 5.2 The Provident-Cordis dependency (downstream)

- **Dependency chain:** Provident-Cordis extends Provident-DSL, which extends
  Provident-SSR (architecture-overview §5.1; integration matrix §3.2 #10/#11).
  Provident-Cordis is built on top of Provident-DSL.
- **Contract:** DSL-guardrailed handler execution (Provident-DSL) is one of
  Provident-Cordis's governed mutating operations
  (`docs/specs/provident-cordis.md` §4.2.1, §4.4). Provident-Cordis makes the
  guardrailed handler execution idempotent and reversible; it does not
  re-implement the guardrailing. Provident-DSL must expose the guardrailed
  handler execution as a well-defined operation that Provident-Cordis can govern.
- **Inherited constraints:** Provident-SSR is AGPL-3.0, ESM-only, zero runtime
  deps (`docs/pending.md` UPSTREAM). Provident-DSL, as a Layer-1 foundation
  package, inherits these constraints.

---

## 6. Fail-states

Every documented fail-state. Each is a state a TestWriter can derive a test
from. Cross-references to the relevant contract sections.

| ID | Fail-state | Trigger | Contract behavior | Section |
| --- | --- | --- | --- | --- |
| **FS-1** | Malformed DSL source | `parseDSL` is called with DSL source that does not parse (syntax error, unknown construct) | `parseDSL` throws. No guardrail spec is produced. | §4.2.3, §4.6 |
| **FS-2** | Missing/empty guardrail name | `defineGuardrail` is called with a missing or empty `name` | `defineGuardrail` throws. No guardrail is defined. | §4.6 |
| **FS-3** | Invalid guardrail spec | `defineGuardrail` is called with a `spec` that is not a valid guardrail spec (e.g. a condition kind with no condition, a hook kind with no callback) | `defineGuardrail` throws. No guardrail is defined. | §4.6 |
| **FS-4** | Duplicate guardrail name | `defineGuardrail` is called with a `name` that is already defined | `defineGuardrail` throws. The existing guardrail is unchanged. | §4.6 |
| **FS-5** | Non-handler argument | `guard` is called with a `handler` that is not a handler in the Provident-SSR sense (not a `(ctx, value)` function) | `guard` throws. No guarded handler is produced. | §4.3.1, §4.6 |
| **FS-6** | Handler body throws | A guarded handler's body throws during execution | `runGuarded` throws (the body error propagates). This is distinct from a guardrail rejection (§4.4.2). | §4.1.2, §4.4.2, §4.6 |
| **FS-7** | Unknown guardrail name | `guard` is called with a guardrail name that is not defined | `guard` throws. No guarded handler is produced. | §4.2.2, §4.6 |
| **FS-8** | Non-spec argument | `validateGuardrail` is called with a `spec` that is not a guardrail spec at all (e.g. a non-object, a string) | `validateGuardrail` throws. | §4.6 |
| **FS-9** | Guardrail rejection (precondition / input constraint) | A before-body guardrail fails — a precondition does not hold or an input constraint is not satisfied | The handler body does NOT run. `runGuarded` returns `{ ok: false, rejection: { guardrail, kind, reason } }`. This is a valid outcome, NOT a thrown error. | §4.4.1, §4.4.2, §4.6 |
| **FS-10** | Guardrail rejection (postcondition / output constraint) | An after-body guardrail fails — a postcondition does not hold or an output constraint is not satisfied | The handler's result is rejected. `runGuarded` returns `{ ok: false, rejection: { guardrail, kind, reason } }`. This is a valid outcome, NOT a thrown error. | §4.4.1, §4.4.2, §4.6 |
| **FS-11** | Short-circuit on before-body rejection | A before-body guardrail fails while after-body guardrails are attached | The body does NOT run and the after-body guardrails are NOT evaluated. The invocation returns the before-body rejection immediately. | §4.4.3 |

---

## 7. Gaps + costs-benefits

The open questions that block finalization, and the cost/benefit of resolving
them. These are the Provident-DSL-specific instances of the top-level open items
in `docs/pending.md` (#2 MCP surface per tool) plus
Provident-DSL-specific gaps.

### 7.1 The concrete DSL grammar syntax (PREREQUISITE)

- **Gap:** the concrete DSL grammar syntax — the exact token/lexer surface, the
  exact source syntax for declaring guardrails, the exact spec syntax — is **not
  yet captured** in this repo. This is the **dominant blocker** to finalizing
  this contract.
- **Cost of resolving:** designing and capturing the DSL grammar and mapping it
  onto the Provident-SSR handler model. This is a substantive design effort and
  is a prerequisite for the package's implementation.
- **Benefit of resolving:** unblocks the entire Provident-DSL contract and the
  Provident-Cordis dependency (§5.2). Without it, the guardrail constructs
  (§4.2) cannot be expressed in a concrete, testable syntax.
- **Recommendation:** capture the concrete DSL grammar syntax before finalizing
  this contract. Until then, this contract pins the *shape* of the grammar (§4.2)
  and records the syntax capture as the blocking prerequisite.

### 7.2 Guardrail evaluation order

- **Gap:** the exact ordering of multiple guardrails within a phase (before-body:
  preconditions vs input constraints; after-body: postconditions vs output
  constraints) is unspecified (§4.4.3).
- **Cost of resolving:** a design decision on the evaluation order and whether it
  is deterministic and documented.
- **Benefit of resolving:** deterministic, testable guardrail evaluation when a
  handler has multiple guardrails of the same phase.
- **Recommendation:** resolve before finalization if deterministic ordering is
  required; otherwise keep the minimal contract and record the ordering as an
  open item.

### 7.3 The guardrail rejection surface

- **Gap:** the exact shape and propagation of a guardrail rejection (§4.4.2) is
  pinned in shape (`{ ok: false, rejection: { guardrail, kind, reason } }`) but
  the consuming-application surface (how a rejection is surfaced to a user or an
  MCP caller) is unspecified. This is the consuming app's concern
  (`docs/pending.md` #2), not Provident-DSL's.
- **Cost of resolving:** a design decision in each consuming app's contract on
  how rejections are surfaced.
- **Benefit of resolving:** consistent, testable rejection handling across
  consuming applications.
- **Recommendation:** defer to the consuming applications' contracts. This
  contract pins the runtime rejection shape (§4.6); the app-level surface is a
  separate concern.

### 7.4 D4 carve-out scope (framework-substrate note) — RESOLVED (decision
D4-CARVEOUT-SCOPE)

- **Status:** the top-level D4 security-configuration carve-out scope is the
  minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
  per-tool additions (decision D4-CARVEOUT-SCOPE). For Provident-DSL
  specifically, the D4 scope note (framework substrate) means D4 does not apply
  directly (§4.5); there is no Provident-DSL-specific carve-out to enumerate.
  This resolves `docs/pending.md` #10.
- **Remaining work:** confirm the framework-substrate D4 scope note (§4.5) is
  consistent with the suite-wide enumeration.
- **Benefit of resolving:** consistent D4 enforcement across the suite.

---

## 8. Cross-references

- `docs/architecture-overview.md` — component registry §4.3 (Provident-DSL
  PLANNED), layering §5.1 (Layer 1, Provident foundation), cross-cutting
  principles §6, open questions §8.
- `docs/integration-matrix.md` — directed edges §3.2 (#10/#11), MCP-GUI parity
  §5 (incl. the D4 scope note for framework substrate).
- `docs/decisions.md` — D1–D4, TOP-LEVEL-ARCH, D4-CARVEOUT-SCOPE.
- `docs/pending.md` — open item #2 (MCP surface per tool); UPSTREAM
  (Provident-SSR AGPL-3.0, ESM-only, zero runtime deps).
- `docs/specs/provident-cordis.md` — the downstream consumer: §4.2.1 (governed
  mutating operations incl. DSL-guardrailed handler execution), §4.4
  (build-on-Provident-DSL/SSR), §5.2 (edge #10, upstream dependency).
