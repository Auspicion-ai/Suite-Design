# Augur documentation fix — landed record (2026-12-27)

Fourth batch of the docs cleanup. Closes **GAP-27** on the documentation side;
parks the D-16 Tokio ruling.

## What changed — documentation only, in `Augur` (commit `0205ba9`, 38 files)

No Rust source, no test, no `Cargo.toml`/`Cargo.lock`, no Node module.

**Status layer.** 24 `strata/L2/{augur-service,augur-bridge,augur-console,augur-translation}/**`
status lines re-stamped `IMPLEMENTED (design corpus FROZEN CANDIDATE 2026-12-23;
implementation Waves 1–4 landed in src/ and modules/)`; `strata/L1/module-map.md` and
`strata/L1/implementation-plan.md` re-stamped; `strata/README.md` and the root
`README.md` both name `strata/L2/**` as the authority for component internals and
`strata/canonical/*.json` as the machine census source. Augur has no freeze-record
file (only a "frozen candidate" corpus), so no ruling was needed for the re-stamp.

**The two designated specs.**
- `docs/specs/augur.md`: component `PLANNED` → **IN DEVELOPMENT** (three sites),
  `DRAFT — Rev 4` → **ACTIVE — IMPLEMENTED (Rev 4)**, with the evidence recorded —
  `src/**` (lib, mapping, adapters, transport, kafka_adapter, main), **89 default /
  94 `--features kafka`** `#[test]` cases, 47 Node tests across
  `modules/{augur-bridge,augur-translation,augur-console,host-harness,host-packages}`,
  and the note that the live external Kafka run stays gated by `AUGUR_KAFKA_BROKERS`.
  Both foundation handoffs it named are recorded **landed** (FR-PROVIDENT-NODE-01 in
  `../Provident-Node`, FR-PROVIDENT-MCP-01 in `../Provident-Electron`).
- `docs/specs/augur-console.md`: `PLANNED` → **IN DEVELOPMENT**, `DRAFT` → **ACTIVE —
  IN DEVELOPMENT**, and its "contract only; no code, no tests" line replaced by the
  shipped artifacts (reference core + generated host packages, not yet installed in a
  live app profile).

**Imported suite snapshot reconciled** (`docs/context/suite-design/`): Augur `PLANNED`
→ `IN DEVELOPMENT` and Augur Console likewise in `architecture-overview.md`; both to
`IN DEV` in `integration-matrix.md`; the next-step line marked **DONE** with the
evidence; the snapshot's `GAP-10` and `GAP-11` marked **RESOLVED (2026-12-27)** and
their `RESOLVED (none yet.)` slot filled; `docs/HANDOFF.md`'s two "until … lands"
sentences unblocked.

**Provably stale counts** (verified against the tree, not guessed): 93 → **94** with
`--features kafka` (3 sites), runtime supervisor 12 → **13**, Kafka feature tests
4 → **5**, live host harness 8 → **9**.

**Verification.** `strata/tools/docs-lint.mjs` on a space-free copy: **0 errors,
0 warnings**. (The repo's own lint has the same space-path bug as GAP-32.)

## Two of GAP-27's own figures were wrong (corrected in `docs/defects.md`)

1. The `AUGUR_*` env keys are **19**, not 18.
2. The "10 MCP tools" census exists nowhere live — the census is **12**
   (`strata/canonical/mcp-tools.json`: 5 read + 7 augur); the only 10-tool text is a
   dated adversarial-review record stating the pre-fix state.

Also noted: of the eight L1 status headers only two asserted no-implementation (the
other six read only "FROZEN CANDIDATE (2026-12-23)."); the recorded runtime "**93
passed**" in the session handoff is a recorded run, not a claim, so it was left.

## PARKED — needs your ruling (`docs/pending.md` D15)

`strata/L1/decisions.md` **D-16** rules "in-process Tokio tasks", but the shipped code
is `std::thread` and `Cargo.toml` has no tokio dependency. Next free id is D-18
(D-01…D-17). The ruling is **supersede D-16** (record the std-thread scheduler as the
decision of record) or **migrate the code to Tokio** — the `strata/L1/wave-4-translation-plan.md`
line repeats D-16 and therefore had to wait for it. Recorded rather than invented.

## Owner-repo work (not doc edits)

- **An authored document**, not an edit: an operating contract for the 19 `AUGUR_*`
  env keys and the HTTP `/v1/admin/<op>` transport (neither is documented anywhere).
- `tests/kafka_tdd.rs` still returns `Ok` when `AUGUR_KAFKA_BROKERS` is unset — the
  gated test passes vacuously; skip-don't-pass is a source change.

## Cleanup queue

Applied: GAP-17, GAP-20 (Provident-Node), GAP-21/22 (Astral), GAP-23 + D12 (Firmament),
GAP-24/25 (Zodiac), GAP-26 (Gnosis), **GAP-27 (Augur)**.
Remaining: **GAP-28 Emerald**, **GAP-29 Runestone**, **GAP-30 Astrographer**.
