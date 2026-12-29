# Astrographer documentation fix — landed record (2026-12-27)

Seventh and last batch of the docs cleanup. Closes **GAP-30** on the
documentation side. The cleanup queue is now empty.

## What changed — documentation only, in `Astrographer` (commit `c5a88cf`, 2 files)

Only two files were staged: `docs/decisions.md` and
`docs/specs/module-feature-list.md`. **A concurrent workstream was writing in
this repository during the pass** — `strata/{brief,decisions,next-steps,pending,platform}.md`,
`package.json`, `package-lock.json`,
`tests/integration/shell-chrome/deps-adopt-engine-provider.test.ts`, and two new
`strata/records/*.md` (mtimes 12:42–12:44 today) — so those **10 paths were left
uncommitted and untouched**. They are not mine and must not be swept into this
commit.

**The unrecorded product switch is now recorded.**
- `docs/decisions.md` gains an ACTIVE row **`DECIDED: MODULAR-SPLIT-IS-THE-PRODUCT`**:
  the `app/` Gen-2 modular product is Astrographer — nine modules gated by
  `npm run check` from `app/`, composing the published `provident-electron ^0.7.0`
  and `provident-storeroom ^2.2.1` with no vendoring; the root `src/` tree froze
  2026-11-19; the Gen-2 contracts are `app/SPEC-{modular-split,impact-cascade,batched-commit,markdown-live-syntax}.md`
  and the Gen-1 `docs/specs/` corpus is therefore not the product contract. The
  switch was made on 2026-12-14 in `app/SPEC-modular-split.md` and this file
  matched `modular` **zero** times before today.
- `docs/decisions.md` SUPERSEDED gains **the strata B-program and the Gen-1
  `docs/specs/` target**: the `strata/` corpus (its own decision register stops
  2026-11-19, `B-7`'s source reverted, `U-2…U-4` outstanding) is kept as
  provenance but carries no forward work; the 229-file Gen-1 spec corpus stays the
  delivered-when-filed record for the frozen tree, not the contract for the shipped
  product.

**The reading hazard is bannered.** `docs/specs/module-feature-list.md` opens with
a **GENERATION BANNER**: two products share the repository; a citation into
`src/{main,renderer,shared}/` describes Gen-1 and not the shipped app; and an
undischarged declared integration id is **unscheduled, not green**.

## Still open — Astrographer's own gate cycle

The **scheduling row** for the Gen-2 verification gap. The 2026-12-27 review
counted ~57 declared integration rows against ~39 id-bearing `check()` calls in
5 verify families; a fresh count on this pass gives **62 declared `*-IT-*` ids**
in `docs/L2/*/integration-cases.md` and **7** ids appearing in `app/scripts/*.mjs`
(21 `verify*.mjs` files exist). The two figures use different definitions, so the
ratio is indicative rather than exact — the honest statement is the one the
catalogues themselves make: *PUBLISHED, not implemented*.

## Cleanup queue — complete

| batch | project | GAP | commit |
| --- | --- | --- | --- |
| suite registry | Auspicion Suite | 17 | (workspace, uncommitted) |
| 1 | Provident-Node | 20 + 18 | `9184ea9` |
| 2 | Astral | 21 + 22 | `960325c` |
| 3 | Firmament | 23 | `0304e44` |
| D12 | Firmament corpus | 23 | `068837b` |
| 4 | Zodiac | 24 + 25 | `7af1c18` |
| 5 | Gnosis | 26 | `e926901` |
| 6 | Augur | 27 | `0205ba9` |
| 7 | Emerald | 28 | `a76a305` |
| 8 | Runestone | 29 | `5498d67` |
| 9 | Astrographer | 30 | `c5a88cf` |

**Parked for the architect (all recorded with revisit conditions):**
`docs/pending.md` **D13** (Zodiac `contracts.json` `P1.status` flip + regenerate),
**D14** (Gnosis citation-sweep policy + property-register anchors), **D15**
(Augur D-16 Tokio vs `std::thread`), **D16** (Emerald `^0.6.0` pin bump has no
decision row), **D17** (Runestone harness-relocation row).

**What is left is implementation, not documentation:** the Astral convergence
units, Firmament's register/greens, Emerald's `docs/` shell, Runestone's e2e spec
and live-leg verdict, Astrographer's Gen-2 scheduling row, and the
Provident-Node/Gnosis source-level items (GAP-31/GAP-32 and the `src/server.rs`
comment).
