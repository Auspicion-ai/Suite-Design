# Emerald documentation fix — landed record (2026-12-27)

Fifth batch of the docs cleanup. Closes **GAP-28** on the documentation side;
parks the pin-bump ruling.

## What changed — documentation only, in `Emerald` (commit `a76a305`, 10 files)

No `src/`, `tests/`, `scripts/`, `package.json`. **No new documents** — the `docs/`
governance shell is an authored-artifact job and is reported, not created.

**The entry points are no longer 4 waves stale.**
- `README.md`: status now reads *FROZEN design corpus — rulings through D-31
  recorded; implementation landed against `provident-electron` `^0.6.0`*; the
  three `0.5.0` references corrected; the "implementation unit 1 in progress" line
  replaced with the shipped evidence (118 `src/**` files, 38 unit test files /
  356 `it(` cases) plus the outstanding D-31 harness helper; and `strata/L2/**`
  named as the authority for internals with `strata/canonical/generated/` as the
  gated view.
- `strata/README.md`: L2 named as the authority; `git-management` (D-31) added to
  the subdivision list; status `DRAFT` → **FROZEN for implementation — rulings
  through D-31**; the review record updated to passes 1–4 plus the D-30/D-31 waves
  with final delta confirmation PASS.
- `strata/L1/implementation-plan.md`: the pass-4 confirmation and the
  ruling-application wave marked applied, with the record paths.
- `strata/L1/reviews/delegation-map.md`: `docs-generate --check` count 70 → **91**
  docs; the "pass-4 NOT CONFIRMED … pass-5 required" sentence superseded by
  `pass4-dispositions.md` and the two PASS confirmations.
- `strata/L1/reviews/README.md`: register range **D-01…D-18 → D-01…D-32** and the
  **five unlisted review files** indexed (`pass-D30-review`, `pass-D31-review`,
  `pass-D31-unit{1,2,3}-implementation-review`) — each verified present.
- **Duplicate D-29 resolved:** the 2026-12-23 "Foundation 0.5.0 adoption" ruling
  is renumbered **D-32** with a dated note; `D-29` stays on the manifest request
  member shape. Register title and status de-drafted.
- `strata/L1/component-breakdown.md`: bridge routes 20 → **23** POST. `module-map.md`
  and `e2e-test-plan.md` statuses de-drafted. `strata/L2/oracle-harness/L3/unit-tests.md`
  gains a verified gap note: `tests/harness/git.ts` and `tests/harness/fence.ts` are
  declared but absent; only `tests/harness/git-fakes.ts` exists.

## Verification

`strata/tools/docs-lint.mjs` on a space-free copy: **0 errors, 0 warnings**. All
five indexed review files and the referenced `pass4-dispositions.md` exist.

## Two of GAP-28's observations needed correcting (noted in `docs/defects.md`)

1. `strata/L2/git-management/` **exists** (added by D-31) — the corpus has 10
   subdivisions, not the 9 the row implies.
2. The fixture/helper gap is narrower than stated: `tests/harness/git-fakes.ts`
   exists; only `git.ts` and `fence.ts` are missing.

## PARKED — needs your ruling (`docs/pending.md` D16)

- The `^0.5.0` → `^0.6.0` pin bump has **no decision row** while ~50 frozen L2/L3/FR
  contract lines still say `^0.5.0` (the entry points were corrected; the contract
  text is the owner's wave). Next free id **D-33**.
- `strata/canonical/contracts.json:4` still reads "rulings through D-31" — canonical
  JSON needs a status word plus a `docs-generate` run.
- `strata/L1/module-map.md:62` cites `^0.6.0`/`D-29` in a sentence that had combined
  both former D-29s — ambiguous, left as written.

## Owner-repo work (not doc edits)

- Create the `docs/` governance shell (7 mandated artifacts) and move root
  `HANDOFF.md` into `docs/` — authored artifacts.
- Author `tests/harness/git.ts` + `tests/harness/fence.ts`, or narrow the
  oracle-harness contract to `git-fakes.ts`.

Root `HANDOFF.md` needed no edit: its counts verify (38 files / 356 `it(` + 15
Playwright `test(` = 371; 91 marked docs; 7 generated views; `git-fakes.ts`
present) and it carries no pass-4 record.

## Cleanup queue

Applied: GAP-17, GAP-20 (Provident-Node), GAP-21/22 (Astral), GAP-23 + D12 (Firmament),
GAP-24/25 (Zodiac), GAP-26 (Gnosis), GAP-27 (Augur), **GAP-28 (Emerald)**.
Remaining: **GAP-29 Runestone**, **GAP-30 Astrographer**.
