# Gate-Workflows PBT Extension — Proposal Review

- **Status:** REVIEW COMPLETE — verdict **PROCEED-WITH-RESHAPES** (2026-09-09).
  The proposal (`docs/specs/gate-workflows-pbt-proposal.md`) is **not** enacted as
  written; it must be reshaped with the binding change set (R1–R14) below before
  enactment. **PAUSED for user go-ahead** (gate 1 of the topology requires it).
- **Applies to:** the gate-workflows preset (gate topology + roles in `AGENTS.md`).
- **Grounding:** Pass 15 research (`docs/research/2026-09-09-bombadil-pbt-research-notes.md` §2, §4, §5), D1–D4 (`docs/decisions.md`), the existing gate topology (`AGENTS.md`).

---

## 1. Verdict

**PROCEED-WITH-RESHAPES.** The plan's intent and value — *capture a unit's always-true
invariants and legal state model at design time as first-class, enumerable contract
elements; have the TestWriter validate them and the Adversarial pass actively try to
break them* — are sound, feasible, and grounded in Pass 15. The proposal does **not**
work as written (three independent reviewers converged on the same faults):

- **Blocking:** gate-1 mandates a catalog that only gate-2 (spec_writer) can produce;
  the §7 "derive-able" bloat guard had no arbiter (SpecWriter self-approval is
  circular); a standalone catalog is a second enumerable structure beside `FS-n` with
  no alias → guaranteed drift.
- **Structural:** the adversarial property duty as written was ~80% redundant with the
  TestWriter's generators; "rollout to every unit spec" overstated incrementality
  against ~10 non-conformant specs with no back-migration owner; breaking a documented
  invariant had no adjudicator, so a wrong invariant would mis-route host/package fixes.
- **Taxonomy:** `PC` was a 4th class not in Pass 15's IM/SM/TP taxonomy.

**Resolution adopted:** the architecture review's **Pattern B** (fold the property
catalog INTO the existing §6 fail-state register as tagged rows) + **Pattern C**
(gate split: gate-1 = intent statement only, gate-2 = checkable register). All ten
architecture reshapes (R1–R10) adopted — four with corrections — plus four new
(R11–R14). None rejected.

---

## 2. Review inputs

| Review | Verdict | Headline findings |
| --- | --- | --- |
| `role_validity` | VALID-WITH-CONDITIONS | 1 blocking (gate-1 mandates gate-2 artifact), 4 SHOULD-FIX, 4 NIT |
| `role_critique` | PROCEED-WITH-RESHAPES | 3 blocking (gate-sequence, bloat-guard arbiter, FS-n/catalog dual authority), 5 SHOULD-FIX, 1 NIT |
| `role_architecture_review` | PROCEED-WITH-RESHAPES | Pattern B + C decision; 10-item reshape set R1–R10 |
| `role_change_analysis` | PROCEED-WITH-RESHAPES | Binding change set **R1–R14** |

---

## 3. Binding change set (edit into the proposal before enactment)

**R1 — Split the catalog across the gates.** Gate 1 (proposal review) captures only an
**intent statement** (candidate invariant/state/temporal/precondition claims as a
lightweight checklist). Gate 2 (spec gate) carries the **checkable register**.

**R2 — Fold the catalog into the existing §6 fail-state register.** Delete the
standalone `## Property & state catalog` and the optional `<unit>-properties.md`.
Tag existing `FS-n` rows (or add IM/SM/TP rows in the same §6 table) with a property
class + violation-attempt hint; **never duplicate** an existing row. Collapse
preconditions into the 3-class taxonomy as an **IM with a `precondition` tag**. Gate 8
(doc-review) checks the one-to-one register↔spec↔test mapping.

**R3 — Deterministic derivation rule + real arbiter (TestWriter-remand).** An entry is
checkable iff it converts to (a) an assertion over generated inputs/states, (b) an
assertion over an extractable observable, or (c) a model/state-machine transition rule.
**The arbiter is the TestWriter, not the SpecWriter:** the TestWriter may **remand** a
row it cannot turn into a test, recording row ID + reason in the red property set; a
remanded row is re-scoped at the spec gate (decision record) or parked — never dropped.

**R4 — Regression guard rolls into the trio's `npm test`.** Every checkable row becomes
an assertion run by `npm test`; the trio command list is unchanged. Property assertions
must be **deterministic (pinned seed)** so trio runs reproduce.

**R5 — Adversarial duty = distinct negative-generator work, budgeted.** The adversarial
reviewer does NOT re-run the TestWriter's lawful generators; it authors hostile
generators (illegal inputs, out-of-table transitions, unreachable-state construction,
guard bypass). Per-row budget: **≤100 generation attempts, ≤3 distinct strategies**;
marginal-value rule: stop after **5 consecutive strategies** yield no new counterexample.
The violation register records outcome `held`/`broken` **+ strategy id**.

**R6 — Violation register is a sub-table of §6; broken properties are adjudicated.** A
"broken" result is **triaged**, never auto-routed as a defect: wrong impl → existing
host-fix or `defects.md`+`HANDOFF.md` routing; over-strong/wrong property → **spec
amendment via a decision record** (change-analysis classifies), not a forced impl change
and not a silent drop. Same triage for a successfully-executed "illegal" transition.

**R7 — Promotion is verbatim + provenance, no in-pass veto.** Promoting an existing
inline invariant/state machine transcribes the spec prose **verbatim** with a section
ref; no semantic re-scoping in-pass. A completeness gap on a landed unit is **filed to
`defects.md`**, not an in-pass veto; a changed contract re-opens via a **new proposal
gate**.

**R8 — Re-sequenced rollout, three phases.** **Phase 1:** land shared harness
infrastructure (**GAP-10, GAP-12, GAP-13, GAP-16**) in the owning tool repos,
independent of catalog shape (separate tool-repo passes). **Phase 2:** apply the register
**optionally per-unit** to declared-invariant specs as pilots (Astral hosted-unit state
machine + `provident-graph/1` idempotency; Emerald project state machine + preview↔export
agreement). **Phase 3:** only after pilots meet R14, mandatory **for new specs** with an
**owned back-migration** for existing specs.

**R9 — Temporal deferred to the harness layer.** A TP row enters the register only if it
is a concrete time window + bounded async-wait predicate deterministic under seeded runs.
All other temporal claims are **INTENT/PARKED**, not cataloged; blind-greens and the
live-scenario pass do NOT promise temporal within-window verification.

**R10 — Folded-model alignment + decision record.** Update AGENTS.md (Roles table, gate
topology, process-gate notes) to the folded register model; delete standalone-catalog
artifacts; record the PBT-preset decision in `docs/decisions.md` (on enactment); park the
rollout phases in `docs/pending.md`.

**R11 (new) — Exact §6 register row schema.** Each row: stable ID (`FS-n` rows keep
`FS-n` + class tag; new rows `<unit>-<CLASS>-<n>`, e.g. `astral-SM-3`), class (IM/SM/TP),
property text (verbatim), owning spec §ref, violation-attempt hint, checkable-status
(`deterministic-checkable | intent/parked`), and after adversarial: outcome + strategy id
+ remanded-flag. All rows live in (or tag) the §6 table → exactly **one enumerable
authority**.

**R12 (new) — Record the intent statement so gate-2 honors it.** Gate-1's property-review
finding writes a **"candidate properties" block** into `<proposal>-review.md` (candidate
ID, claim, net-new/promotion/out-of-scope). At the spec gate, `role_spec_writer` maps
every gate-1 candidate to a §6 row (R11) **or an explicit dismissal-with-rationale**;
an unmapped candidate is a spec-gate finding.

**R13 (new) — Hard cap on per-unit property context/effort (50%/75% budget).** Cap
register rows (**≤6 rows per class** for property-heavy units, **≤12 total**; ≤6 total
otherwise); cap adversarial work per R5; **delegate property design/test work per unit**
(RCA-5), never inline. If a pilot unit's property + example layer exceeds the 50%
task-delegation threshold, drop lowest-marginal-value rows with a decision record and
split/delegate the remainder.

**R14 (new) — Pilot success/exit criteria (quantified, gating Phase 3).** A pilot passes
— and Phase 3 may start — only when **all** hold on **≥2 pilot units**: (a) each
applicable class has ≥1 row; (b) every row is `deterministic-checkable` with an assertion
in `npm test`, green across **3 seeded reruns**; (c) adversarial attempted every row
within budget and registered outcome + strategy; (d) zero remanded rows unresolved; (e)
gate-8 doc-review found zero register↔spec↔test drift; (f) per-unit property cost below
R13's cap. On failure: reshape the row schema and re-pilot.

---

## 4. Minimum viable first step (enact on go-ahead)

1. **This gate** (done): proposal reshaped with R1–R14 → this review. **PAUSE for user
   go-ahead** (gate 1).
2. **On go-ahead — preset-application pass:** update AGENTS.md to the folded register
   model (R1/R2/R3/R6/R7/R11/R12), then launch **ONE Phase-2 pilot — Astral** (PLANNED,
   Pass 15's purest PBT target, cost-free bake-in: hosted-unit state machine + serving +
   slug-uniqueness + `provident-graph/1` idempotency) through the normal spec→red→green→
   adversarial→blind→live→doc-review→trio→tracker gates, collecting R14 telemetry.
3. **In parallel:** shared-harness handoffs **GAP-10/12/13/16** run as separate tool-repo
   passes (R8 Phase 1, independent of catalog shape).
4. **After ≥2 pilots meet R14:** a further go-ahead enables **Phase 3** (mandatory for new
   specs + owned back-migration).

## 5. Out of scope / deferred

Bombadil adoption (WATCH/PENDING). The D4 live-browser parity harness as part of this
preset change (GAP-13 → owned repos). Back-migrating the full existing spec set (Phase 3).
Model-level PBT for Zodiac/Solomon/Augur/Gnosis (PARKED). Emerald plugin-customization PBT
(PARKED behind EMERALD-CORDIS-GATE; the non-gated Emerald core stays in Phase 2). Temporal
within-window verification in blind/live passes (R9). **No change to D1–D4**, reviewer
read-only nature, host-vs-package routing, TDD red→green ordering, or the trio gate.

## 6. Cost-benefit

**Benefit:** converts Pass-15's highest-leverage MUST findings (D4 parity, `provident-graph/1`
idempotency, invariant/state-machine capture) into a first-class preset concern; removes the
second-authority drift risk (R2); makes the bloat guard enforceable (R3); cost-controls the
adversarial + context layers (R5/R13); de-risks rollout via sequencing + quantified exit
criteria (R8/R14); preserves D1–D4 throughout.

**Cost:** orchestration machinery (R3/R5/R11/R13); per-unit effort for test_writer /
adversarial / implementer (bounded + delegated); deliberate delay of mandatory adoption
until pilots pass; TP value largely deferred (R9); per-break triage (R6) and per-candidate
gate-2 disposition (R12).
