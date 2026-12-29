# Gnosis documentation fix — landed record (2026-12-27)

Third batch of the docs cleanup. Closes **GAP-26** on the documentation side;
parks the citation-sweep policy.

## What changed — documentation only, in `Gnosis` (commit `e926901`, 6 files)

No Rust source, no `Cargo.toml`, no test file.

**`docs/specs/gnosis.md`** — the "single source of truth" was still a 2026-09-08
`DRAFT` asserting "no code, no tests" over a shipped engine:
- status line → `ACTIVE — implemented (production engine)`, with the old DRAFT
  wording kept as a dated supersession note;
- tool lifecycle `PLANNED (production engine)` → **IN DEVELOPMENT (production
  engine; code landed)** at five sites (the header, §1 "Component lifecycle", the
  §2 statement, the §7 "not-yet-feasible" sentence, and the §9 registry cite);
- a new **Authority/index** line names where the eight shipped families the
  contract omits are actually specified — §14.x appendices in
  `docs/specs/engine-wire-contract.md`; ontology O1–O4 + wiki scoping
  (`ontology-wiki-scoped-review`, `ontology-should-have-review`,
  `ontology-property-register`); wiki settings / export / import reviews; batch
  (`commit-batched-writes-review`, `consumer-batch-guide`); `/changes` + paged
  reads (`u4-cursor-paged-reads`); `§AUTH` (`engine-transport-auth-spec`); relate
  store/durability + `/engine/maintenance` (`relate-cutover-spec`,
  `durable-store-spec`); routing (`p2-gnosis-server`). Every path was verified
  present before being named.

**Retired artifacts marked, not deleted.** The **three** blind-greens reports for
the deleted targets (`u5-boot-vector-index-greens.md`,
`u6-vector-index-freshness-greens.md`, `u5-install-seam-greens.md`) gained a
dated banner: *SUPERSEDED — the test target this report documents was deleted
2026-12-08 by `RELATE-CUTOVER-D-3-LANDED`; kept as the dated record.* The two
`cargo test` commands in `u5-index-availability-live-report.md` that no longer
run carry a NOTE naming the deletion.

**`docs/next-steps.md` route census 47 rows → 41 rows** — verified against the
tree: `src/bin/gnosis_server.rs` has 41 `.route(` rows (40 paths, 41
registrations, matching the rest of the census line).

## Two of GAP-26's own figures were wrong (corrected in `docs/defects.md`)

1. The retired `*-greens.md` artifacts are **3**, not 4 —
   `u5-index-availability-greens.md` does not exist (its own spec says so).
2. The dangling citations to the deleted targets are **246 matches across 25
   files**, not ≥15 — and all of them sit inside dated amendment-record prose
   that the house rule keeps verbatim.
3. The `4-5:79` `DerivedIndexes`/`swap_snapshot` prescription is in
   `docs/specs/4-5-retrieval-property-register.md:79` (not a greens artifact).

## PARKED — needs an author decision (`docs/pending.md` D14)

- The **citation-sweep policy** for those 246 sites: one banner/marker rule per
  document, or a per-site sweep? (A per-site rewrite of amendment-record prose
  would destroy the dated record.)
- The banner **anchors** for the five property registers that carry retired rows
  *inside* live contracts (`p2-gnosis-server.md` §9.5.5/§9.5.6,
  `u5-install-seam-epoch.md`, `u5-index-availability.md`, `durable-store-spec.md`,
  `provider-capability-spec.md`).
- `docs/specs/4-5-retrieval-property-register.md:79` needs the author's current
  corpus-seeding shape to replace the deleted prescription.

## Owner-repo work (not doc edits — doc-only passes do not touch `src/` or `tests/`)

- `src/server.rs:2` still says "the 14-row routing table" over 41 rows.
- `tests/` references to the deleted targets: `props_a2.rs:707,712,713,3449,3450`,
  `blind_sse_response_surface_greens.rs:40`, `props_sse_response_surface.rs:76`.
- The 1,692-pass claim cannot be checked statically (1,712 `#[test]`-attribute
  hits; 4 `#[ignore]`); left unedited rather than guessed at.

## Cleanup queue

Applied: GAP-17, GAP-20 (Provident-Node), GAP-21/22 (Astral), GAP-23 + D12
(Firmament), GAP-24/25 (Zodiac), **GAP-26 (Gnosis)**.
Remaining: **GAP-27 Augur**, **GAP-28 Emerald**, **GAP-29 Runestone**, **GAP-30
Astrographer**.
