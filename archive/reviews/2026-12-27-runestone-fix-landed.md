# Runestone documentation fix — landed record (2026-12-27)

Sixth batch of the docs cleanup. Closes **GAP-29** on the documentation side;
parks the harness-relocation decision row.

## What changed — documentation only, in `Runestone` (commit `5498d67`, 5 files)

No `src/`, `tests/`, `scripts/`, `demo/`, `package.json`. No new documents.

- `README.md`: status now reads **IMPLEMENTED** under the frozen design corpus,
  names `strata/L2/**` as the authority for component internals (11 subdivision
  contracts + L3 designs, `strata/canonical/generated/**` the 7-view generated
  view), records the implementation state — **224** `src/**` `.ts` files, **59**
  test files / **590** static `it(`/`test(` cases (600 executed) — and states that
  the repo has **no `docs/` tree**.
- `IMPLEMENTATION.md`: a copy-paste count fixed (2 → **3**), and the release-gate
  paragraph now **states the fact the review found**: `runReleaseGate`
  (`src/test-harness/release/release-gate.ts`) takes `electronParityStatus` /
  `nodeParityStatus` from its caller and imports no live check, so the
  `host-parity` gate can report `pass` while `live/{cdp,mcp-client,node-parity}.ts`
  do not exist — parity is caller-asserted, not observed.
- `strata/L2/graph-studio-ui/L3/attack-surface.md`: `MAX_VISUAL_WORK_ITEMS=20` is
  now described as a module-private const in
  `src/modules/runestone-studio/lib/visual-indicators.ts`, not a canonical limit.
- `HANDOFF.md`: the `730790e` and `af21ba9` hashes are marked as recorded at
  handoff but **not verifiable in this clone** (`refs/heads/main` is `dc158bf`;
  `.git/logs/HEAD` holds only a clone entry); the `tests/work-history.test.ts`
  citation corrected to the real `tests/work-history-{contracts,runtime,run-state,fakes,ui}.test.ts`
  files (the cited name is the demo seed path in
  `demo/provident-node-app/runestone-studio.client.js`).
- `strata/README.md`: the review-pass record now says pass-1 through **pass-19**.
- `strata/L1/reviews/freeze-record.md`: the out-of-order pass entries — Pass 16,
  then 15, then 14 — reordered to **14, 15, 16**.

## Verification

`strata/tools/docs-lint.mjs` on a space-free copy: **0 errors, 0 warnings**.

## Three of GAP-29's observations corrected (in `docs/defects.md`)

1. The harness relocation **is** documented (`src/test-harness/README.md`,
   `README.md`, `IMPLEMENTATION.md`), and 15 `scripts/verify-*.mjs` plus all
   `tests/th/**` import it — so no corpus edit was made; what is owed is a
   decision row, not a path rewrite.
2. `strata/L1/module-map.md:20` does **not** put the harness at `tests/harness/**`
   — it owns `tests/**`; that path appears only in
   `strata/L2/test-harness/interface.md:27-35` and `L3/design.md`.
3. The contracted-but-absent helper files are **7**, not 6 —
   `fixtures/manifest.ts`, `checks/{config,mirror,mutation}.ts`,
   `live/{cdp,mcp-client,node-parity}.ts`.

Also confirmed non-stale and left alone: "59 files, 600 tests" (590 static +
a 10-case loop in `tests/work-history-runtime.test.ts:324` + one `it.each` in
`tr/refresh-cancel.test.ts:65` = 600).

## PARKED — needs your decision (`docs/pending.md` D17)

A D-xx row amending `strata/L1/module-map.md:20` and
`strata/L2/test-harness/interface.md` §2.1 for the relocation — which must also
cover §2.1's unused planned dirs (`tests/{unit,integration,envelope,soak,live}/**`;
the 59 test files live under `tests/{ag,ar,eg,es,gu,mc,mp,rs,th,tr}/**` plus root
`tests/*.test.ts`) — and a ruling on authoring the 7 absent helper files or
narrowing the contract.

## Owner-repo work (not doc edits)

- The `docs/` governance shell + greens artifacts (authored; verified that no
  entry point falsely claims one exists — 0 `docs/` paths among the 128 markdown
  files).
- One committed e2e/Playwright smoke spec: none exists — the six
  "no committed Playwright test in repo" lines in `IMPLEMENTATION.md` are accurate
  disclosures, not hidden claims.
- Make an absent live leg report `unverified` rather than a caller-asserted
  `pass` (`release-gate.ts`, `scripts/verify-release.mjs`); the doc now states the
  fact.

## Cleanup queue

Applied: GAP-17, GAP-20 (Provident-Node), GAP-21/22 (Astral), GAP-23 + D12
(Firmament), GAP-24/25 (Zodiac), GAP-26 (Gnosis), GAP-27 (Augur), GAP-28 (Emerald),
**GAP-29 (Runestone)**.
Remaining: **GAP-30 Astrographer** — the last one.
