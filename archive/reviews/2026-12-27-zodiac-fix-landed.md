# Zodiac documentation fix — landed record (2026-12-27)

Second batch of the docs cleanup (after the ordered three: Provident-Node,
Astral, Firmament, and the Firmament D12 corpus re-stamp). Closes **GAP-24** and
**GAP-25** on the documentation side; parks one owner decision.

## What changed — documentation only, in `Zodiac` (commit `7af1c18`, 3 files)

No `src/`, `tests/`, `strata/` or canonical JSON change.

**GAP-24 — the designated spec was about a different product.**
- `docs/specs/zodiac.md` is retitled
  "Per-Component Behavior Contract (**P3 crawl/mine RAG-engine DRAFT — not the
  shipped P1 contract**)", and its claim that the sibling corpus is "not created
  yet" now names this repo's own `strata/` corpus with `strata/L2/**` as the
  authority for internals. Its contract content was **not** rewritten.
- `README.md`: the P1 status block now says **implemented** (`src/**` 278 files,
  `tests/**` component suites, against the frozen corpus) instead of "is in
  design", and names the Gnosis seams as landed (§14.13/§14.14/§14.15).
- `README.md` gains **"The contract corpus"**: `strata/` is the contract corpus,
  `strata/L2/**` the authority for internals, `strata/canonical/generated/` the
  generated view gated by `docs-lint`; `src/shared/` is cross-component runtime
  code **outside** the corpus; and the **packaging invariant** —
  `src/shared/canonical.ts:52` reads `strata/canonical/<name>.json` at runtime,
  so an installed layout must ship `strata/canonical/*.json` beside `src/**`.

**GAP-25 — the Gnosis required contract was pinned to a superseded surface.**
`docs/gnosis-required-contract.md` now matches Gnosis: per-wiki export
(§14.14, row 45), settings (§14.13, rows 42–44) and import (§14.15, row 46)
marked **LANDED**; the retired store-global ontology assumption replaced by
**this wiki's** ontology block plus its `ontology_version` second token as the
pin; a new **§2.4** documenting `POST /wikis/:id/import` with its closed outcome
set; "**No import**" replaced by the true **no-merge-on-import** claim; two
closed gap rows marked CLOSED.

**Verification.** Design lint on a space-free copy: `docs-lint: 0 errors`.

## Three of GAP-25's own observations were wrong (corrected in `docs/defects.md`)

1. The §14.x appendices live in Gnosis's `docs/engine-wire-contract.md`, not in
   `docs/specs/gnosis.md`.
2. `export_too_large` is **deliberately absent** from the export outcome set
   (§14.14 clause 9 — the bound is item count, not bytes). The real omission was
   the import route's `413 payload_too_large`, now documented.
3. **No Gnosis-side outbound row was owed** — the consumer notices already exist
   in Gnosis's `docs/HANDOFF.md` (settings, per-wiki ontology stages 1–3, import,
   export).

## PARKED — needs your decision (`docs/pending.md` D13)

`strata/canonical/contracts.json` still carries `P1.status = "in-design"` while
P1 ships, and `strata/tools/canonical.mjs` stamps that word into the generated
block of **34** L1/L2 documents (`docs-lint` errors on a stale block). The fix is
an edit **plus** `node strata/tools/docs-generate.mjs` and a re-lint — and the
ruling owed is the status word itself. Zodiac has no freeze-record file (grep: 0
matches) but does record the corpus as frozen with a post-freeze delta-only rule,
so this is an owner decision, not a mechanical edit.

## Owned by Zodiac's own gate cycle (not doc edits)

`src/shared/` (5 modules: `canonical`, `clock`, `outcome`, `validation`,
`logging`) still has no `strata/L2/` subdivision and no `registry.json` row —
an L2 authoring unit. Also unverified this pass: §8's dangling cross-reference
targets.

## Cleanup queue

Applied: GAP-17 (suite registry), GAP-20 (Provident-Node), GAP-21/22 (Astral),
GAP-23 + D12 (Firmament), GAP-24/25 (Zodiac).
Remaining: **GAP-26 Gnosis**, **GAP-27 Augur**, **GAP-28 Emerald**, **GAP-29
Runestone**, **GAP-30 Astrographer**.
