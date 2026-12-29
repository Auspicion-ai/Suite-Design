# Firmament documentation fix — landed record (2026-12-27)

Handoff 3 of 3 in the approved order (Provident-Node → Astral → **Firmament**).
Closes **GAP-23 (documentation half)**; parks the frozen-boundary half.

## What changed — documentation only, in `Firmament` (commit `0304e44`, 9 files)

No file under `src/`, `tests/`, `strata/L1/**`, `strata/L2/**`,
`strata/canonical/**`, `strata/tools/**` or any manifest. The frozen boundary is
untouched.

**The designated contract now tells the truth — without a behaviour claim
changing.**
- `docs/specs/firmament.md`: status `DRAFT` → **ACTIVE — IMPLEMENTED** (Waves
  1–6; `src/**` 169 files, `tests/**` 359 static test cases); "documentation
  deliverable only — no code, no tests", "it does not assert that any
  implementation exists", and the §1 status caveat's pre-code wording are
  replaced; the one authority note was added in §1 — **`strata/L2/**` is the
  authority for internals; `strata/canonical/` is the machine-readable census
  source**; the contract keeps its role for the bridge model (§4), fail-states
  (§6) and edges (§5).
- Registry grade corrected at three sites: `PLANNED` → `IN DEVELOPMENT`, and
  **§4.3 → §4.2** (the section had moved; the suite re-graded Firmament in the
  GAP-17 pass the same day).
- §7 gap relabelling with the decision IDs: **7.3 RESOLVED**
  (D-03/D-04/D-11/D-19/D-28, rotation ordering and ALPN per D-21 — the repo's own
  closed registries name this set; the reviewer's D-04/11/19/21 was corrected
  against them), **7.4 RESOLVED** (D-06/D-13/D-18/D-20), **7.1 IMPLEMENTED,
  provisional** (D-07/D-22/D-28) while the suite-level surface stays open, and
  both "resolve before implementation" recommendations marked historical.
- Citations repaired: `../Auspicion Suite/docs/{architecture-overview,integration-matrix,specs/astral,specs/astral-mvp-design,specs/solomon}.md`
  and the in-repo handoff copies that actually exist; pending numbering
  `#2/#10` → `#6/#4/#9`; §2.2's `docs/specs/solomon.md` re-pointed.

**Trackers.** `docs/next-steps.md` workstream heading (frozen + implemented) and
the stale OPEN #6; **`npm test` 357 → 359** — a genuinely stale figure, not a
runtime count, because Firmament has no loop-registered tests (static ==
runtime); `docs/HANDOVER.md` "all nine implementation waves" → **six** (Waves
1–6) and its status grade; the handoff README's §7.3/§7.4 "remains open" claims
marked resolved and its "the repo is fresh" step marked DONE; `docs/HANDOFF.md`'s
dangling "AGENTS.md item 5" citation reworded to name the real rule sites.
`docs/decisions.md:6` path corrected (`../Suite-Design/` → `../Auspicion Suite/`),
with the same sweep over `docs/*.md` and the root README. `strata/README.md` and
`README.md` now say the corpus is the contract, not a plan.

**Verification.** Corpus lint run on a space-free copy (the repo's lint shares
GAP-32's bug): `74 files, cases=255, errors=0, warnings=0` — identical to the
recorded census, so the edit is gate-neutral and no digest moved.

## Suite-side in the same pass

- `docs/integration-matrix.md` edges **#3 (Astral → Firmament), #17 (Firmament →
  Astral), #18 (Firmament → Astrographer)** re-graded `PLANNED` → `IN DEV`.
- **GAP-32 second instance filed:** Firmament's `strata/tools/docs-lint.mjs`
  fails identically under a path with a space
  (`ENOENT …/Shared%20Files/…/refusals.json`). Same one-line fix
  (`fileURLToPath`); any project in the family with that tool should be assumed
  to share it.
- GAP-23's file census corrected: `oracle-harness/` is **33** files (not 30);
  per-module split recorded (shared 14, control-store 12, bridge-gateway 22,
  e2e-session 17, public-endpoint 19, mcp-surface 14, operator-console 19,
  service-runtime 19, oracle-harness 33 = 169).

## PARKED — needs your ruling (recorded as `docs/pending.md` D12)

The **16 frozen-boundary corpus edits** were NOT applied:
`strata/L1/module-map.md:7` still reads `PLAN ONLY`, and the nine
`strata/L2/*/interface.md` status lines still read `drafted plan contract …
no implementation code`, over 169 shipped source files. `strata/L1/freeze-record.md:28-30`
says the frozen boundary changes "require the owning contract gate or a new
recorded ruling". The replacement text is
`IMPLEMENTED (design corpus FROZEN 2026-12-23; implementation Waves 1–6)` plus
six `(design only, no implementation code)` phrases at `interface.md:10`.
The reviewer established the edits are **lint-neutral** (the digest covers only
`strata/canonical/*.json`; the generator rewrites only the line-3 marker block;
no new ≥900-char duplicate and no refusal/limit-like token), so a re-freeze is a
**process** decision, not a tooling one. One ruling from you unblocks it.

## Still owned by Firmament's own gate cycle (not doc edits)

1. The property/invariant register (review P4: zero rows repo-wide).
2. The nine missing `*-greens.md` blind-test artifacts (gate 5 unevidenced).
3. A document for the undocumented `oracle-harness/**` release gate (33 files,
   zero `docs/` coverage).
4. The 7 documented module paths and 2 component module maps that do not exist.

Suite-side follow-ups, likewise not doc edits: reconcile the suite repo's own
older divergent twin `docs/specs/firmament.md` (2026-08-31 DRAFT, still
"mirroring mode" — a spec-writer job), and restore the `D-AST-01…10` rows to the
live suite `docs/decisions.md` (they survive only in Firmament's handoff copy).

## End of the ordered queue

All three handoffs in the approved order are landed (Provident-Node `9184ea9`,
Astral `960325c`, Firmament `0304e44`), plus the GAP-17 suite-registry fix. The next work is implementation, not documentation: the Astral convergence
units (GAP-22 code, pretest hook, published-package adoption, the 129th pin key),
Firmament's register/greens, and the remaining GAP-24..GAP-30 project handoffs
(Zodiac, Gnosis, Augur, Emerald, Runestone, Astrographer).
