# Auspicion Suite — Agent Configuration

Context management and process guidelines for agents working in this
repository. This is the **top-level architecture** project for a family of
interrelated, interoperable business services aimed primarily at small-to-
medium businesses and independent developers, especially those with data
residency/control requirements or concerns.

This repo does NOT hold the source of any individual tool. Each tool lives in
its own adjacent folder (see `docs/architecture-overview.md` §Component
Registry for the folder map). This repo maintains the **top-level
architectural plans**: the shared design constraints, the component registry,
the cross-tool integration matrix, the interconnection design, and the
per-concern behavior contracts (`docs/specs/*.md`) that each tool's own repo
must honor.

## The four design constraints (the project's constitution)

These are the non-negotiable architectural constraints that every tool in the
suite must satisfy. They are recorded as ACTIVE decisions in
`docs/decisions.md` (D1–D4) and are the lens through which every proposal is
reviewed.

1. **Open-source first (AGPL-3.0).** Tools are provided freely under an
   open-source license (currently bound to AGPL-3.0). The business product is
   a managed service for integration of tools outside the user's self-hosting
   capabilities, and/or support contracts for internal deployments.
2. **"If it can be local, it should be local."** Distrust of cloud services is
   at an all-time high and many businesses outright cannot rely on cloud
   services due to strict data privacy concerns (e.g. HIPAA). Designing for
   local-first and/or intranet-internal deployment addresses these needs.
3. **Interconnection as the selling point.** Each tool should both gain and
   provide additional utility when combined with at least one and preferably
   multiple other tools, ultimately requiring the user to either set up all
   components personally (time-consuming; requires infrastructure like a VPS)
   or pay for the managed service for maximum utility. **Integrations**, not an
   arbitrary paywall — connections should be a natural part of feature
   crossover.
4. **MCP-GUI feature parity.** Outside of security configuration features
   (blocked from MCP access), all design features should have access through
   both the human-facing user interface and optionally exposable MCP
   endpoints. This supports the maximum number of users without making
   judgements of anyone's experience or preference for AI use.

## Context budget rules (imported from the sibling projects)

1. **75% threshold**: past 75% of available context, stop starting new work
   and switch to preparing handover documents so a fresh sub-agent can
   continue.
2. **50% task threshold**: a task estimated to take >50% of context is
   delegated to sub-agents, never done inline.
   **RCA-5**: a multi-unit deliverable must be delegated PER UNIT, not inlined
   as one pass. Treat "delegate this multi-unit deliverable" as a hard gate:
   if the deliverable spans 2+ spec'd units, split it before starting.
3. **Handover must include a documentation-staleness review**: before any
   handover is reported complete, reconcile the active trackers
   (`docs/next-steps.md`, `docs/pending.md`, `docs/defects.md`,
   `docs/decisions.md`, `docs/HANDOFF.md`) and the relevant
   `docs/specs/*.md` against the ACTUAL repo/build state. Fix stale entries in
   the same pass. A handover that repeats an out-of-date DONE/OPEN status or a
   wrong method name is a review finding.

## Process requirements

1. **Specs + decision records**: behavior contracts live in `docs/specs/*.md`
   (one file per concern, in the compile-horizon-review format: status / what
   the proposal asks / feasibility verdict / gaps + costs-benefits). Design
   decisions are recorded in `docs/decisions.md` as `DECIDED:` / `ACTIVE` /
   `SUPERSEDED` rows. Keep both in sync with the implementation.
2. **Document-archival loop (imported)**: the git-visible `docs/` tree is for
   ACTIVE development work + the CURRENT contract/spec state. After EACH
   significant change, run a cleanup pass: (a) merge the new/changed
   information into the core docs — `docs/architecture-overview.md`,
   `docs/integration-matrix.md`, `docs/defects.md`, `docs/decisions.md`,
   `docs/pending.md`, `docs/next-steps.md`; (b) archive obsolete documentation
   and historical review records into the GITIGNORED `archive/` dir
   (`archive/<topic>/<date>-<name>.md`); (c) repoint or remove every reference
   to an archived file — never leave a citation pointing at a moved file. The
   `archive/` dir is excluded from builds and tests. **Active trackers
   (maintained every pass):** `docs/defects.md`, `docs/decisions.md`,
   `docs/pending.md`, `docs/next-steps.md` — a change that fixes a defect,
   lands a decision, parks an item, or launches a speculative proposal MUST
   update these trackers in the same pass.
3. **Defect-catalogue + handoff rule**: ANY defect or requirement gap
   discovered in a tool's source (a behavior that contradicts its
   `docs/specs/*.md`, a missing convenience an integration needs, a
   documentation gap) is recorded in `docs/defects.md` with: the observed
   symptom, the reproduction, the suspected root cause, and a proposed fix
   shape (owned by the tool's own repo). The finished catalogue is written to
   `docs/HANDOFF.md` before a pass is reported complete. DO NOT fix a tool's
   source from this repo — every row is a handoff candidate to the owning
   project.

## Process gates for sub-agents (imported, adapted)

1. **Proposal review — three-agent gate (imported)**: a user/design proposal
   that changes a tool's contract or the top-level architecture goes through
   three sequential read-only reviews first (validity → critique →
   change-analysis), then lands as `docs/specs/<proposal>-review.md` before
   any code. Steps 1 and 2 are independent; step 3 requires both outputs.
   **Property intent (GW-PBT-R1/R12):** each review pass asks *"what always-true
   invariants, legal states/transitions, and temporal bounds does this proposal
   intend — and are any left implicit (unknown knowns)?"* The review records a
   **"candidate properties"** block (candidate ID, one-line claim, net-new /
   promotion / out-of-scope) in `<proposal>-review.md`. This is an **intent
   statement only** — the proposal is NOT required to carry an enumerable catalog
   here; the SpecWriter produces the checkable **Property register** at the spec
   gate, mapping every candidate to a register row or an explicit
   dismissal-with-rationale (an unmapped candidate is a spec-gate finding).
2. **Delegation gate (imported)**: a code unit is only delegable once (a) its
   `docs/specs/*.md` contract exists, (b) a TestWriter unit has run and
   reported the red set. Reviewer sub-agents are read-only.
3. **Blind-test → subagent review loop (imported)**: after a feature/behavior
   change ships, its documentation + test claims are verified by agents who
   did NOT write them. A **writer** produces the green-scenario artifact from
   the DOCUMENTATION ONLY and runs it against the live modules/host. A
   **proofreader** audits the docs against code+specs and fixes doc
   inconsistencies. A **documentation reviewer** reconciles the unit's docs
   against the ACTUAL repo/build state immediately after the greens ship.
4. **TDD, always (imported)**: every source-code task is red → green → verify,
   in order. A change that adds no test is itself a review finding. Delegation
   prompts must never be "implement X and add tests".

## Roles (imported, adapted)

| Role | Tool set | Guardrails |
| --- | --- | --- |
| Architect (me / user) | read/edit | owns decisions; makes design calls |
| Reviewer | explore/general, read-only | never edits; returns findings; a code change with no test is a finding |
| SpecWriter | write/bash | writes `docs/specs/*.md` contracts from a passed proposal; never implements alongside. Also authors the **Property register** — folded into the spec's §6 fail-state table, one row per invariant/state-machine/temporal bound, tagged `IM`/`SM`/`TP` with the always-true prose, a violation-attempt hint, provenance (§ref, verbatim), and a checkable-status (`deterministic-checkable | intent/parked`); never duplicates an existing `FS-n` row (decision GW-PBT-R2). |
| TestWriter | write/bash | writes tests FIRST (red) from specs; never implements alongside. Author(s) the **example layer and the property layer** (invariant-over-generated-state assertions, model-based state-transition legality). May **remand** any Property-register row it cannot turn into a test in one pass — recording the row ID + reason in the red property set — after which the row must be re-scoped at the spec gate (decision record) or parked; no role self-approves a checkable row (GW-PBT-R3). |
| Implementer | read/edit/bash | runs only after TestWriter reports red (red **example** set + red **property** set); least code to go green; re-runs trio. The property layer lives under the trio's `npm test` (deterministic, pinned-seed) and is re-run every pass (GW-PBT-R4). |
| Adversarial reviewer | explore/general, read-only | hunts edge cases / unauthorized access / malformed inputs AFTER each unit's green; records findings in the spec; host findings fixed here, package findings → defects.md/HANDOFF.md. **Additionally attempts to VIOLATE every tagged Property-register row** (IM/SM/TP) with budgeted **distinct negative generators** (≤100 attempts/row, ≤3 strategies, stop after 5 consecutive empty strategies), recording `held`/`broken` + strategy id in a §6 register sub-table; a broken documented invariant or a successfully executed illegal transition is an explicit finding (GW-PBT-R5/R6). |
| Blind-test writer | write/bash | produces the green-scenario artifact from `docs/specs/*.md` + `*-greens.md` ONLY (no implementation read); runs scenarios against the live module/host |
| Proofreader | read/general, read-only | audits docs against code+specs; fixes doc/spec/version/test-count staleness |
| Documentation reviewer | explore/general, read-only | AFTER the greens: reconciles the unit's spec + `*-greens.md` + active trackers against the actual build; fixes stale entries in the SAME pass; record to `archive/reviews/<date>-<unit>-doc-review.md` |

Inputs always read from `docs/specs/*.md` + the owning tool's docs unless
stated. Artifacts commit in the repo.

## The gate topology (enforce in this order)

proposal ─▶ [role_validity ∥ role_critique] (+ property intent) ─▶
role_architecture_review ─▶ role_change_analysis ─▶
role_spec_writer (+ Property register in §6) ─▶ role_test_writer (red) ─▶
role_implementer (green) ─▶ role_adversarial_reviewer (+ property-violation
attempts) ─▶ role_blind_test_writer ─▶ role_live_scenario_runner ─▶
role_proofreader ─▶ role_documentation_reviewer ─▶ validation trio ─▶
update trackers ─▶ DONE

Gates:
1. **Proposal-review gate** — run role_validity and role_critique in parallel,
   then role_architecture_review (informed by both), then role_change_analysis
   for the verdict. Only a passing review PLUS the user's go-ahead may proceed.
   PAUSE and get the user's go-ahead. Each review also asks the **property-intent
   question** and writes the "candidate properties" block (see Process gates §1,
   GW-PBT-R1/R12).
2. **Spec gate** — a code task is delegable only once its `docs/specs/*.md`
   contract exists AND the reviewer loop returned an empty list (or parked the
   remainder with a decision record). Otherwise delegate role_spec_writer.
   The spec carries the **Property register** folded into its §6 fail-state table
   (IM/SM/TP-tagged rows, violation-attempt hints, provenance, checkable-status),
   never duplicating an `FS-n` row; every candidate property from gate-1 maps to a
   row or an explicit dismissal-with-rationale (GW-PBT-R2/R11/R12).
3. **TDD gate (red → green)** — NEVER delegate "implement X and add tests".
   First role_test_writer (writes tests from the spec ONLY, reports the **red
   example set AND the red property set**; may remand a register row it cannot
   turn into a test), then role_implementer (least code to green). Record both red
   sets in the unit's DONE row (GW-PBT-R3).
4. **Adversarial gate** — after each unit's green, run role_adversarial_reviewer
   (read-only). Host findings fixed here + regression-tested; package findings
   go to defects.md + HANDOFF.md (never patch the package). The reviewer
   additionally **attempts to violate every Property-register row** (IM/SM/TP)
   with budgeted distinct negative generators, records `held`/`broken` + strategy
   id in a §6 register sub-table, and reports any broken documented invariant /
   executed illegal transition as an explicit finding (GW-PBT-R5/R6).
5. **Blind-greens gate** — role_blind_test_writer produces AND runs the
   `*-greens.md` set from the docs ONLY (no implementation read). A
   self-verified greens set is a review finding.
6. **Live-scenario gate** — role_live_scenario_runner attempts to follow the
   `*-greens.md` scenarios against the LIVE application (its MCP/UI tools),
   exercising full MCP/UI feature parity. If the required MCP tools are
   currently available, it executes the scenarios live and reports pass/fail.
   If the required MCP tools are still a PENDING item, it writes a pending
   scenario battery (`docs/specs/<unit>-live-pending-battery.md`) for a later
   iteration of itself — parked scenarios are NOT a failure.
7. **Proofreader gate** — role_proofreader audits docs against code+specs and
   fixes doc inconsistencies (spec refs, section numbers, claims vs behavior,
   version/test-count staleness).
8. **Documentation-review gate** — after the greens, role_documentation_reviewer
   reconciles the unit's spec + `*-greens.md` + the active trackers against the
   ACTUAL build; fix stale entries in the same pass; record to
   `archive/reviews/<date>-<unit>-doc-review.md`. Also verifies the **Property
   register↔spec↔test mapping** of the folded §6 register is one-to-one with no
   drift (GW-PBT-R2/R7).
9. **Trio gate** — the validation trio must be green before reporting complete
   (npm test, npm run typecheck, npm run build; + demo:smoke where present).
10. **Tracker gate** — a change that fixes a defect, lands a decision, parks an
    item, or launches a speculative proposal MUST update the active trackers in
    the same pass. Run the archival loop.

## Reporting

When a pass is complete, report: which gates passed, the red/green counts per
unit, the adversarial findings, the blind-greens result, the doc-review pass,
and the trio result. Flag any regression before reporting completion.
