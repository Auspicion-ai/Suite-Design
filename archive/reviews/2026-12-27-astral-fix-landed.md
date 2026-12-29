# Astral documentation fix — landed record (2026-12-27)

Handoff 2 of 3 in the approved order (Provident-Node → **Astral** → Firmament).
Closes **GAP-21 (documentation half)** and carries the architect's **GAP-22**
ruling.

## What changed — documentation only, in `Astral` (commit `960325c`, 50 files)

No file under `src/`, `tests/`, `scripts/`, no manifest. `main` at `3f489fb`;
the parked `wip/pbt-inflight-2026-12-27` branch was not touched.

**GAP-21 — adoption baseline.** The recorded trio ("781/781 clean") is
unreachable on a clean checkout: `src/adoption/index.ts` imports
`provident-node/dist/**/*.js`, `node_modules/provident-node` is gitignored and
only the sync script creates it, and `package.json` does not depend on the
package, so `npm install` never makes it. Every place that claimed a green
baseline now states the precondition: `docs/HANDOVER.md` (baseline table gained
a `npm run sync:provident-node` prerequisite row), `docs/next-steps.md` (E3,
E4 and the "Unit K" 781→754 attribution), `README.md` (status block + a
Development-block line marking the sync as REQUIRED), `docs/specs/unit-n-…`,
`unit-m-…`, `unit-k-greens.md`, `unit-l-seo-greens.md`, `docs/design/L3/README.md`.

The static count is **752** `it()`/`test()` sites across 42 files; 781 is a
runtime figure with loop-registered cases (`tests/unit-j-carveout.test.ts:122`,
`tests/unit-j-tool-exposure.test.ts:121`), so the number was left alone and only
its precondition was recorded. Two genuine mis-attributions were corrected: the
Unit-K artifact carried the post-Unit-L figure (764 → 754) and `next-steps`
attributed 781 to "Unit K complete".

**GAP-21 — pin re-record.** The consumed foundation is the published
`provident-webhost@0.1.0` (registry `2026-12-26T03:35:25.635Z`, release commit
`8986ab7`, tag `v0.1.0`, licence `AGPL-3.0-only`, deps `provident-ssr ^0.8.1`
+ `provident-storeroom ^2.2.1`). Astral still consumes the **local sibling**
copy: local `main` `9184ea9` (2026-12-27), `origin/main` `9e4ef63`. The old pin
`decd1f5` is an intermediate implementation commit ("Add ACME DNS-01, vault
persistence and renewal for live TLS") — superseded by the release. The import
layout is the sync build's per-file `dist/**/*.js` (tsc, NodeNext), **not** the
release's `dist/**/*.mjs`. Recorded in `docs/specs/unit-n-foundation-adoption.md`,
`docs/HANDOVER.md`, `docs/pending.md`, `docs/decisions.md` (`LOCAL-FOUNDATION-ADOPTION`,
amended), `docs/HANDOFF.md`, and `docs/foundation-requests/PROVIDENT-NODE-DISPOSITION.md`
(pin added, FR statuses flipped: 9 FR files + the FR index table + Astral's
`docs/defects.md` GAP-11..GAP-19 rows).

**GAP-22 — the ruling carried into the docs.** Architect ruled
**Provident-Node's Outcome-returning `resolvePublicHostConfig` authoritative**
(`Outcome<ResolvedPublicHostConfig>`; refusals as `{status:'refused', reason, …}`;
never throws). Recorded suite-side as
`docs/decisions.md` **RESOLVE-PUBLIC-HOST-CONFIG-SHAPE**, and carried into
Astral as an authority note in `docs/design/L3/public-host-config/design.md`,
`docs/specs/unit-m-pinned-contract-alignment.md` and `docs/defects.md`.

**Mechanical staleness.** `../Suite-Design/` → `../Auspicion Suite/` (15 in
`docs/decisions.md`, 3 in `docs/pending.md` with the inverted "(historically …)"
clauses removed); the units table in `docs/next-steps.md` gained the missing
8-column header for rows E–N; `docs/HANDOVER.md`'s handoff hash now records
`main` moving to `3f489fb` after the pull (`cf0f38a` verified to exist).

## Deliberately NOT done — Astral implementation units (red→green)

1. Converge `src/server/hosts.ts` on the Outcome shape. **Two tests pass today
   against two incompatible shapes**: `tests/unit-m-pinned-contract-alignment.test.ts:146-174`
   pins the throwing shape, `tests/unit-n-foundation-adoption.test.ts:357-398`
   pins the Outcome shape. Changing one without the other breaks a green test, so
   this is a unit, not an edit.
2. A `pretest` / `pretest:provident-node` hook so `npm test` cannot run unsynced.
3. Adopt the published package: `package.json` `provident-ssr ^0.2.1` → `^0.8.1`,
   a real `provident-webhost@0.1.0` dependency, `dist/**/*.mjs` imports.
4. The 129th pin key `contentStore.quotaPolicy` — present in the canonical JSON,
   absent from the code-level `FOUNDATION_LIMITS: Record<string, number>`
   (`src/reference/foundation-contracts.ts`, 128 entries); fixing it widens a type.
5. Refresh the vendored corpus snapshot
   (`docs/handoff/2026-12-23-astral-firmament/provident-node/strata/`: 441 → 474
   limit entries, 33 stale).

## Not applied from the reviewer's list

`E26` (the nine `L3/*/unit-tests.md` "Missing until foundation lands" blocks) was
left alone: those blocks describe the standalone seam harness, which is still
accurate, and the wording change is a judgement call rather than a stale claim.
`E12` (appending the sync precondition to the seven E–J greens files) was
optional and skipped. The remaining `Suite-Design` strings are historical labels
or the frozen vendored snapshot, and were left intact.

## Next in the order

**Firmament** — GAP-23: the designated contract (`docs/specs/firmament.md`) is a
stale DRAFT over 169 source files, §7.1/7.3/7.4 gaps are implemented but still
listed open, and the `oracle-harness` release gate appears in no `docs/` file.
