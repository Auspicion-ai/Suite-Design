# Provident-Node documentation fix — landed record (2026-12-27)

Handoff 1 of 3 in the approved order (Provident-Node → Astral → Firmament),
following the nine-project doc-drift review of the same date
(`2026-12-27-cross-project-doc-drift.md`). Closes **GAP-18 (Provident-Node
part)** and **GAP-20**.

## What was authorised

Architect: "Proceed with decisions in recommended order" — the suite-registry
fix (GAP-17, landed in this repo) plus the ordered project handoffs starting
with Provident-Node.

## What changed — documentation only, in `Provident-Node`

123 replacements across 102 files. No file under `src/`, `tests/`,
`scripts/`, no manifest, no lockfile, no git state.

**GAP-18 — status layer (110 edits).** The corpus presented itself as a plan
over 464 shipped source files. Re-stamped to
`IMPLEMENTED (published \`provident-webhost@0.1.0\`, 2026-12-26)`:
- 101 header status strings across `strata/L1` + `strata/L2/**`
  (`PLAN ONLY` ×53, `drafted plan contract`/`plan contract` ×18,
  `planning*`/`planned*` ×30), preserving each line's trailing layer/component
  text by splicing rather than overwriting the line.
- 6 `**Layer:** … (plan only)` phrases stripped
  (`foundation-modules`, `realm-channel` ×3 each).
- 2 tail disclaimers removed (`realm-store-records/L3/design.md:10`,
  `realm-runtime/L3/design.md:10`).
- `strata/README.md:3` rewritten as the corpus index header with the authority
  sentence; a new paragraph in the root `README.md` names `strata/L2/**` as the
  authority for internals and `strata/canonical/` as the machine census source.

**GAP-20 — pinned packaging (13 edits, all in `strata/L2/packaging/**`).**
Verified against `package.json` and `LICENSE`:
- licence `AGPL-3.0` → `AGPL-3.0-only` (5 sites);
- `@auspicion/provident-storeroom-js-wasm` and `@modelcontextprotocol/sdk`
  removed from the dependency lists (they are not dependencies);
- dev pins corrected to `typescript ^7.1.2`, `@types/node ^24.0.0`,
  `playwright ^1.66.1`, `vitest ^5.1.2`; `esbuild ^0.28.2` dropped from the
  devDeps list (it is an optional peer `>=0.28.0`);
- the dependency-summary line re-worded to
  `provident-ssr+provident-storeroom`.

**Suite-side record.** `docs/decisions.md` gained
`PROVIDENT-WEBHOST-0.1.0-PUBLICATION` — it records the architect's existing
2026-12-26 publication direction (evidence: `strata/records/0.1.0-publication.md`,
`package.json`) and the doc-only→implemented transition; it does not invent a
policy.

## Verification

- `grep '\*\*Status:\*\* PLAN ONLY' strata` → 0 remaining.
- Bare `PLAN ONLY` survives in exactly 7 files, all of them the prose cases
  that were deliberately left alone.
- **A/B corpus lint** (`strata/tools/docs-lint.mjs`, run on a copy because of
  GAP-32): HEAD `errors=0, warnings=268, cases=1026`; edited tree
  `errors=0, warnings=268, cases=1026`. Identical — the edit is gate-neutral.

## Deliberately NOT changed — handed back

1. **11 section-scoped `PLAN ONLY` prose sentences** and 2 body clauses
   (`implementation-plan.md:89`, `security-auth/detailed-plan.md:406`):
   rewriting a *scope claim* is a decision, not a token swap.
2. **20 L3 docs that carry no `**Status:**` line at all** — an addition, not a
   replacement; needs an architect call.
3. **4 items needing author input:** the missing FR-30
   `docs/guides/capability-bridge.md` (cited at `docs/guides/oracle-baseline.md:30`
   and `docs/guides/services.md:42`); `src/host/journal/extension-validation.ts`
   (`event-journal/L3/design.md:22`, no compensating module exists);
   `src/host/store/journal.ts` + `ScopedJournal`
   (`profile-store/L3/design.md:37`, symbol absent repo-wide); and the
   out-of-repo `/home/rarasey/Projects/Suite-Design/…` paths at
   `strata/L1/astral-firmament-extensions.md:8`.
4. **`scripts/lib/metadata.mjs:155-172`** — two vestigial optional-dependency
   checks for the phantom pins. Code, so out of a doc-only pass; filed for the
   owning repo.

## Filed from this pass

- **GAP-31** — `src/shared/__contract__/*.fixture.json` is mandated by 22 rows
  and ships nowhere, with zero consumers and a pre-emptive
  `tsconfig.build.json:11` exclusion.
- **GAP-32** — `docs-lint.mjs:7` uses `new URL(import.meta.url).pathname`, so
  the corpus gate cannot run from the repo's real path
  (`ENOENT …/Shared%20Files/…/refusals.json`), and also fails through a
  space-free symlink. Every consumer's pin verification depends on this gate
  running; the fix is `fileURLToPath`.

## Review-record discrepancy corrected

The 2026-12-27 review record reported that `src/host/journal/` and
`src/host/store/` were absent. They are not: 17 files and 23 files
respectively, with the two named files the only phantoms. The review record
stands as written (it is a snapshot); the file-level truth is recorded here.

## Next in the order

**Astral** — GAP-21 (adoption-layer baseline + stale pin) and GAP-22 (the
`resolvePublicHostConfig` ruling). Note GAP-22 needs an architect ruling, not a
mechanical edit.
