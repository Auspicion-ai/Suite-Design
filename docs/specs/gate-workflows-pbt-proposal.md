# Extending the Gate-Workflows Preset with Property-Based Testing — Design Plan

- **Status:** **RESHAPED BY REVIEW (2026-09-09) + PRESET ENACTED (2026-09-09).**
  The proposal-review gate returned **PROCEED-WITH-RESHAPES**
  (`docs/specs/gate-workflows-pbt-review.md`). On the user's go-ahead
  ("update AGENTS.md preset only, defer the Astral pilot") the **preset portion
  was enacted** as decision **GW-PBT-PRESET**: `AGENTS.md` gates 1–4 + gate 8 and
  the Roles table now carry the folded Property register (SpecWriter authors it in
  §6; TestWriter adds the property layer + remand; Adversarial reviewer explicitly
  attempts to violate every register row). The **Phase-2 pilots (Astral/Emerald),
  Phase-3 mandatory, and back-migration remain DEFERRED** (`docs/pending.md` D11).
  The **binding change set R1–R14 is authoritative and supersedes the conflicting
  sections below**: R2 folds the standalone `## Property & state catalog` into the
  existing §6 fail-state register (delete the standalone catalog + `<unit>-properties.md`;
  collapse `PC` into `IM`); R1 moves catalog emission to gate-2 with gate-1 = intent
  statement only; R7 restrains "promote" to verbatim + provenance (no in-pass veto); R8
  re-sequences rollout to Phase 1 (shared harness GAP-10/12/13/16) → Phase 2 (register
  optional-per-unit pilots, Astral first) → Phase 3 (mandatory + owned back-migration),
  replacing "every unit spec"; R5/R6 rework §4.3 adversarial duty to distinct negative
  generators + a budgeted violation register + broken-property triage; R9 defers TP to the
  harness; R13 caps per-unit property cost; R14 gates Phase 3 on quantified pilot exit
  criteria. Read the review file for the complete R1–R14 before using this proposal.
  **PAUSED for user go-ahead.**
- **Applies to:** the **gate-workflows preset** — the gate topology and role
  responsibilities defined in `AGENTS.md` ("Process gates" §1–4, "Roles" table,
  "The gate topology") and enforced by the orchestrator's rules. This plan is a
  **process/configuration** change to that preset, not a change to any component's
  behavior contract.
- **Companion docs:** the property-based-testing research `docs/research/2026-09-09-bombadil-pbt-research-notes.md` (Pass 15) is the evidence base; the four constraints D1–D4 (`docs/decisions.md`) remain the review lens; the existing gate topology is the substrate this plan extends.
- **Deliverable of this pass:** this design plan (proposal) + the review-gate outputs (validity ∥ critique → architecture review → change-analysis) recorded as `docs/specs/gate-workflows-pbt-review.md`. **No preset change is enacted by this pass.**

---

## 1. Current state of the preset (grounded)

The gate-workflows preset sequences the delegations and assigns each role a fixed
scope. Current, as of 2026-09-09 (`AGENTS.md`):

| Gate / role | Current responsibility |
| --- | --- |
| Proposal review (`role_validity` ∥ `role_critique`) | Review a user/design proposal for validity and critique |
| `role_architecture_review` | Architecture review informed by both |
| `role_change_analysis` | Verdict / go decisions |
| `role_spec_writer` | Writes `docs/specs/*.md` contracts from a passed proposal; never implements alongside |
| `role_test_writer` (red) | Writes tests FIRST (red) from the spec ONLY; reports the failing red set |
| `role_implementer` (green) | Least code to green; re-runs the trio |
| `role_adversarial_reviewer` | **Read-only. Hunts edge cases / unauthorized access / malformed inputs AFTER each unit's green; records findings in the spec; host findings fixed here, package findings → defects.md/HANDOFF.md.** |
| `role_blind_test_writer` | Produces + runs the `*-greens.md` set from docs ONLY (no implementation read) |
| `role_live_scenario_runner` | Follows `*-greens.md` against the LIVE app (MCP/UI tools) |
| `role_proofreader` / `role_documentation_reviewer` | Audit docs/specs/trackers vs actual build; fix staleness |
| Validation trio | `npm test`, `npm run typecheck`, `npm run build` (+ demo:smoke) |
| Trackers | Update `docs/defects.md`, `docs/decisions.md`, `docs/pending.md`, `docs/next-steps.md` |

**Observation driving this plan:** the preset is *example-based* by default. The
spec → test (red) → green pipeline validates a designed, enumerated set of
states and fail-states (`FS-n`), and the adversarial pass hunts a fixed bug
class (edge cases / unauthorized access / malformed inputs). It never explicitly
captures the unit's **always-true invariants and legal state model as first-class
contract elements**, and it never asks the adversarial pass to **try to break
them**. The Pass 15 research (`docs/research/2026-09-09-bombadil-pbt-research-notes.md` §2, §4) concludes this is exactly the gap property-based testing (PBT)
closes, and that the suite already declares invariants/state-machines/temporal
properties inside many specs (e.g. Astrographer §4.2.3 consistency invariant,
Astral/Emerald project state machines, Firmament no-store/mirroring invariants).

---

## 2. Goal

Make property-based reasoning a **first-class paradigm across the preset's design
and testing passes** without replacing the existing example-based discipline:

1. **Design passes identify property invariants, states, and temporal bounds** and
   pin them as a **mandatory, enumerable contract element** (a Property & state
   catalog) in every unit's spec — the basis a TestWriter and an Adversarial
   reviewer can both derive work from.
2. **Testing passes validate those properties**, not just the enumerated examples:
   the TestWriter authors property tests (invariants over generated state,
   model/state-machine legality) alongside state-based tests, and reports the red
   **property** set (not only red examples).
3. **The Adversarial pass explicitly attempts to violate every captured invariant
   and every state-machine legal transition** — in addition to its current
   edge-case / unauthorized-access / malformed-input responsibilities — and
   reports a violation attempt result per property.

Scope boundary: this extends **how the preset asks for, derives, and attacks
properties**. It does **not** change D1–D4, the read-only nature of reviewers,
the host-vs-package finding routing, the TDD red→green ordering, or the trio gate.

---

## 3. Property taxonomy & vocabulary (grounded in Pass 15)

The plan commits the preset to the PBT vocabulary already researched at
`docs/research/2026-09-09-bombadil-pbt-research-notes.md` §2:

- **Invariant (IM-*)** — an assertion that is *always true* for every valid input,
  state, or generated action sequence (e.g. "a `PUBLISHED` document contains no
  unresolved/stale reference"; "subtotal always equals the sum of line items"; "a
  fact's canonical value is the single source of truth").
- **State-machine (SM-*)** — the legal state set + the legal transitions (e.g.
  Emerald DRAFT/EXPORTED/ARCHIVED with only the legal transition table); a
  transition outside the table (or an unreachable/illegal next state) is a
  violation.
- **Temporal (TP-*)** — a property with a time bound (e.g. "a notification
  disappears within five seconds"; "a spinner always precedes a timeout";
  "`ragStream` settles within a bounded window"). Uses `always` / `eventually` /
  `within-window` semantics.
- **Precondition (PC-*)** — a guard that must hold for an operation; a call that
  bypasses a precondition is a violation.

Each catalog entry carries a stable ID, the property text, its class (IM/SM/TP/PC),
the affected spec section, and a **violation attempt hint** (the generator/model/
attack that would most cheaply break it). This is the shared contract that the
TestWriter (assert it) and the Adversarial reviewer (break it) both consume.

---

## 4. The extension — per-pass deltas

### 4.1 Design passes — Property & state capture (NEW first-class artifact)

Every unit spec gains a **`## Property & state catalog`** section (or a dedicated
`docs/specs/<unit>-properties.md`) enumerating IM-*, SM-*, TP-*, PC-* entries as
defined in §3. Concretely:

- **`role_spec_writer`**: must emit the catalog in the same pass as the behavior
  contract. Each catalog entry links to the spec section/state it pins. The catalog
  is the TestWriter and Adversarial reviewer's primary derivation source (mirrors
  how `FS-n` fail-states already feed the TestWriter).
- **Proposal review (`role_validity` ∥ `role_critique` → `role_architecture_review` →
  `role_change_analysis`)**: each review pass adds a mandatory question — *"what
  always-true invariants, legal states/transitions, and temporal bounds does this
  proposal declare, and are they complete and non-contradictory?"* A proposal that
  changes behavior but declares no property catalog is a **review finding** (its
  invariants are implicit "unknown knowns" — the exact epistemic risk Pass 15 §2
  identifies).
- **Reuse over re-spec**: where a spec already declares an invariant or state
  machine inline (Astrographer §4.2.3, Astral §4.3, Emerald §4.1, Firmament
  §4.1.1/§4.3), the catalog **promotes** those existing declarations into the
  enumerable form rather than adding net-new behavior.

### 4.2 Testing passes — property-based red/green (PARADIGM, alongside example-based)

- **`role_test_writer` (red)**: authors **two layers** from the spec + catalog ONLY:
  (1) the existing example/state-based tests; (2) **property tests** — for each IM
  a generated-state invariant assertion, for each SM a model-based
  legal-transition checker (fast-check/Proptest model-based for the JS/Rust roots),
  for each TP a temporal/liveness assertion, for each PC a bypass attempt. The red
  report **must enumerate the red property set** (which IM/SM/TP/PC tests failed on
  unimplemented behavior), not just red examples.
- **`role_implementer` (green)**: greening includes making the property tests pass
  (least code). The property set becomes a permanent regression guard (re-run in
  every subsequent pass's trio-adjacent verification). The unit's DONE row records
  the red **property** set alongside the red example set.

### 4.3 Adversarial pass extension — explicit invariant/state violation (the ask)

In **addition to** its current responsibilities (edge cases / unauthorized access /
malformed inputs), **`role_adversarial_reviewer`**:

- Reads the unit's **Property & state catalog** (design-only intent) and treats each
  entry as an attack target.
- **Attempts to violate** each IM (adversarial generators/inputs/action sequences
  that would make the always-true assertion false), each SM (attempt every
  illegal/out-of-table transition and every unreachable-state construction), each
  TP (break the time bound / hang / not-settle), and each PC (bypass the guard).
- Reports a **violation register** — per catalog entry: *held* (impl resisted the
  violation) or *broken* (impl violated the property). A **broken documented
  invariant or a successfully executed illegal transition is an explicit review
  finding**, on equal footing with the existing edge-case/unauthorized/malformed
  findings.
- Keeps its existing routing: host-repo findings fixed + regression-tested here;
  package/tool findings → `docs/defects.md` + `docs/HANDOFF.md`. Remains **read-only**
  (it records, it never fixes).

### 4.4 Blind-greens & live-scenario — property-exercise

- **`role_blind_test_writer`**: the `*-greens.md` set is written from the spec +
  catalog ONLY and must include a **property-exercise scenario** — drive the feature
  such that each IM is exercised, each legal state is reached, and each temporal
  bound is observed. Property claims in the spec are green claims.
- **`role_live_scenario_runner`**: executes those property scenarios against the
  LIVE app with full MCP/UI parity; a live contradiction of a cataloged property is
  a finding (live-scenario gate §6 unchanged — pending MCP still yields a parked
  battery, not a failure).

---

## 5. Gate topology — before / after

**Before (current):**
```
proposal ─▶ [validity ∥ critique] ─▶ arch_review ─▶ change_analysis ─▶
spec_writer ─▶ test_writer (red: examples) ─▶ implementer (green) ─▶
adversarial (edge/unauth/malformed) ─▶ blind_test_writer ─▶ live_scenario ─▶
proofreader ─▶ doc_review ─▶ trio ─▶ trackers ─▶ DONE
```

**After (extended):**
```
proposal ─▶ [validity ∥ critique] (+ property-review question) ─▶ arch_review ─▶
change_analysis ─▶
spec_writer (+ Property & state catalog IM/SM/TP/PC) ─▶
test_writer (red: examples + property tests) ─▶ implementer (green) ─▶
adversarial (edge/unauth/malformed + explicit invariant/state violation) ─▶
blind_test_writer (+ property-exercise greens) ─▶ live_scenario ─▶
proofreader ─▶ doc_review ─▶ trio ─▶ trackers ─▶ DONE
```

Gate mapping (existing gate numbers, from the topology): gate 1 (proposal review)
gains the property-review question; gate 2 (spec) gains the catalog (mandatory);
gate 3 (TDD) gains the property red/green layer; gate 4 (adversarial) gains
invariant/state violation attempts; gate 5 (blind-greens) gains property-exercise;
gates 6–10 unchanged in structure.

---

## 6. Artifacts (new / updated)

| Artifact | Type | Change |
| --- | --- | --- |
| `docs/specs/<unit>.md` (each) | spec | Add `## Property & state catalog` (IM/SM/TP/PC), promote existing inline invariants/state-machines |
| `docs/specs/<unit>-properties.md` | new (optional) | Standalone catalog for property-heavy units; shared cross-cutting property vocabulary per Pass 15 GAP-16 (temporal operators) |
| `<unit>-greens.md` | test artifact | + property-exercise scenarios |
| Adversarial **violation register** | new (per green) | per-catalog-entry held/broken result, recorded in the spec (a `## Property violation register`) |
| `AGENTS.md` | process | "Roles" table — SpecWriter (emit catalog), TestWriter (property layer), Adversarial reviewer (violation attempts); "The gate topology" diagram; "Process gates" notes |
| `docs/specs/gate-workflows-pbt-review.md` | new | This proposal's review-gate verdict |

---

## 7. Guardrails & scope boundaries

- **Reviewers stay read-only.** The Adversarial reviewer reports held/broken per
  property; it never edits production code or tests.
- **TDD ordering is unchanged.** Property tests are written red before the
  implementer greens them; nothing is implemented first.
- **Example-based is not removed.** Property testing is an *additional* layer; the
  existing state/fail-state tests, trio, and doc-review gates remain.
- **Host vs package routing unchanged.** A broken host property is fixed +
  regression-tested in the host pass; a broken package/tool property goes to
  `docs/defects.md` + `docs/HANDOFF.md` (this repo never patches tool source).
- **D1–D4 unchanged.** Tooling recommended for the property layer is
  open-source/self-hostable (D1/D2), JS/TS-native for the Layer-1 roots, and the
  property harness doubles as the D4 MCP-GUI parity check (Pass 15 §3.7).
- **Property bloat guard.** A catalog must be enumerable and derive-able, not an
  unbounded essay: a TestWriter must be able to turn every entry into a test and an
  Adversarial reviewer into a violation attempt. Entries that cannot be made
  checkable (e.g. un-measurable "should feel good" claims) stay out of the catalog.

---

## 8. Feasibility & risks

**Feasibility:** HIGH. The preset already treats `FS-n` fail-states as an enumerable
contract that feeds the TestWriter; the catalog is the same mechanism applied to
invariants/states/temporal/preconditions. Several specs already declare these
invariants inline (astrographer §4.2.3, astral §4.3, emerald §4.1, firmament
§4.1.1/§4.3) — the catalog promotes them, it does not invent them. The PBT tooling
(fast-check, Proptest, axe-core, XState) is mature, open-source, and self-hosted
(Pass 15 §4).

**Risks:**
1. **Spec/process bloat** — mitigated by the enumerable-and-derive-able guard (§7);
   the catalog replaces/adopts existing invariant prose rather than adding on top.
2. **Context/effort increase per unit** — property tests + a violation register add
   work to test_writer/adversarial; offset by the shared cross-unit property
   vocabulary (Pass 15 GAP-16) and by the fact that the catalog is written once and
   consumed by two later passes.
3. **Adversarial scope creep** — mitigated by pinning the added duty to
   *violating documented catalog entries* only; it does not become unbounded fuzzing.
4. **False confidence when properties are weak** — mitigated by the blind-greens
   property-exercise and the adversarial held/broken register, which surface
   catalog gaps (a property the adversarial cannot even attempt is itself a finding).
5. **Temporal determinism in tests** — mitigated by the Pass 15 recommendation:
   pinned seeds + bounded async-wait predicates; temporal tests stay the riskiest
   layer and are scoped to where the spec declares a TP-* entry.

---

## 9. Rollout

This plan is a **process/preset** change, so enactment is itself a
proposal-review→apply cycle:

1. **This pass:** draft the plan (done) + run the proposal-review gate
   (validity ∥ critique → architecture review → change-analysis) →
   `docs/specs/gate-workflows-pbt-review.md`. **PAUSE for user go-ahead.**
2. **On go-ahead:** apply the preset — update `AGENTS.md` (Roles table, gate
   topology diagram, process-gate notes) and the orchestrator gate rules so (a)
   every new/edited unit spec is reviewed for and carries a Property & state
   catalog, (b) the TestWriter emits the red property set, (c) the Adversarial
   reviewer emits a violation register, (d) blind-greens include property-exercise.
3. **Pilot:** apply the extended preset to the next spec-gate unit (natural pilots:
   Astral state-machine + `provident-graph/1` idempotency, GAP-12; Emerald project
   state machine, GAP-15) to validate the catalog shape before it becomes a
   blanket requirement.
4. **Trackers:** record this process change as a decision (when enacted) and park
   the rollout itself in `docs/pending.md`.
