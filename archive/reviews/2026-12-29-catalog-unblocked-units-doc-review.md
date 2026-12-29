# Documentation Review — U9 / U2 / U3 + GAP-40 closure (gate 8, 2026-12-29)

- **Status:** **PASS-WITH-FIXES** — the three landed units and the GAP-40 / 0.1.2 convergence are present, complete and mutually consistent at the gate-8 level; **16 findings (F-1..F-16), all MINOR/LOW/tracker**; the supervisor's fixes are recorded in §7.
- **Reviewer:** role_l2_examiner (read-only; nothing written). Record persisted by the supervisor.
- **Scope:** `docs/specs/{runestone,astrographer,gnosis,incanter,emerald,horoscope}.md`, `docs/specs/unified-design-guide.md`, `docs/decisions.md`, `docs/pending.md`, `docs/defects.md`, `docs/HANDOFF.md`, `docs/next-steps.md`, `docs/specs/centralized-model-catalog-review.md`, the research notes; read-only spot checks in the adjacent repos.

---

## 1. The eight G2U fixes — verified

| Finding | Result |
| --- | --- |
| G2U-9-1 (runestone §4.4.9 bounds-check wording) | landed but the sentence was garbled / the refusal span broken → **F-1** (fixed) |
| G2U-9-2 (Pass-21 count) | verified — §7.3 carries exactly 8 items |
| G2U-9-3 (guide/review staleness rows: CAT-A-R1a row, §5 Astrographer, §7.3 U9, §7.5 incanter, §8 astrographer, review §6.1 runestone) | verified 6/6 (a dangling tail → **F-4**, fixed) |
| G2U-2-1 (astrographer §4.3.2 pipes) | verified; a new U5 row at `:1576` still had pipes → **F-3** (held for the U5 landing) |
| G2U-3-1 (gnosis `:924-925`) | the 3 gnosis sites + guide §8 correct; 3 guide §6.2 register rows still carried pre-amendment locators → **F-5** (fixed) |
| G2U-3-2 (gnosis header flags) | verified — F3→§7.4, F4/F5→§4.5.5 + §7.5/§7.6 |
| G2U-3-3 (gnosis `getTriples` pipes) | verified; the sibling §4.6.1 rows were missed → **F-2** (fixed) |
| G2U-3-4 (guide gnosis block / UDR-16 provenance / §5 Gnosis row) | verified; the UDR-16 provenance had a mismatched code span → **F-6** (fixed) |

## 2. GAP-40 closure / 0.1.2 convergence — consistent

`decisions.md:48` `PROVIDENT-WEBHOST-0.1.2-PUBLICATION` (immediately after the 0.1.1 row; the D4 row untouched; the 0.1.1 row retained); `defects.md:882` GAP-40 **RESOLVED 2026-12-29** (GAP-36's block untouched); `HANDOFF.md` Round 10 note; `guide.md` §7.4 GAP-40 row RESOLVED; **UDG-M14** + **UDR-52** amended (`host:operator/<alias>` on both hosts; `credential-alias:<alias>` withdrawn; injective map identity on the convergent grammar); `runestone.md` host-spelling table + its GAP-40 paragraph; **no live `credential-alias:` spelling survives** in the guide or runestone (every remaining hit is historical/withdrawn); **`^0.1.2` pins in runestone** (2 sites), no `^0.1.1` in any spec; `pending.md` S3 note; `next-steps.md` Pass 22. **Loose ends → F-7, F-9, F-10, F-12, F-13, F-14** (fixed).

## 3. Register / cross-doc — OK

`RSC-01..11` (11 unique), `UDR-01..64` (64 unique), gnosis `FS-1..FS-27` (FS-27 once), astrographer's own §6 numbering (FS-1..26 + FS-27 cited as the shell's); every cited id resolves (0 dangling); the disambiguation of the two FS numberings is explicit; the guide's rows the units cite (UDR-16, 46, 52 + the Runestone binding map) read consistently. Nuance recorded: UDR-16's claim column vs its provenance (→ **F-6(b)**, fixed).

## 4. Tracker-gate / archival loop

The 12:08 pass updated all five trackers in the same pass. **Not yet met for the mid-review U5 landing** (astrographer.md rewritten 12:14:28 during the review; the trackers still read U5 owed) → **F-11**, to be closed with the U5 landing's own tracker pass (guide U5 row, §5 Astrographer row, pending S3, Pass 23). **Uncommitted:** 15 tracked files modified + 32 untracked paths (incl. `docs/specs/gnosis.md`, `docs/specs/runestone.md`, the guide spec and both reviews are untracked) — the commit is the architect's.

## 5. Findings (all MINOR/LOW) and §7 fixes

| ID | Finding | Fix applied |
| --- | --- | --- |
| F-1 | runestone §4.4.9 garbled bounds sentence + broken code span | re-ordered, spans joined |
| F-2 | gnosis `:924-925` (§4.6.1 `ragQuery`/`ragStream`) unescaped in-cell pipes | escaped |
| F-3 | astrographer `:1576` FS-3 row pipes (U5-added) | **held for the U5 landing** |
| F-4 | guide §8 astrographer citation dangling "— R17)." tail | tail removed |
| F-5 | guide UDR-05/14/20 pre-amendment gnosis locators (`:872-873`, `:163,724/725`, `:523-550`) | repointed to the post-U3 lines/sections |
| F-6 | guide UDR-16 provenance backtick mismatch + claim vs `RELATE-CUTOVER-D-3-LANDED` nuance | span fixed; claim qualified |
| F-7 | the guide's own `0.1.1` pin statements (header, §7.5, §8, `MODEL-CATALOG-001` version window) and 3 stale `0.1.1-PUBLICATION` ids in runestone | bumped to `0.1.2` / the 0.1.2 row |
| F-8 | gnosis `:1601` cites `../Gnosis/docs/decisions.md:103` (should be `:126`) | fixed |
| F-9 | `MODEL-CATALOG-001` (`decisions.md:51`) and `HANDOFF.md` Round 10 GAP-37 still carry `credential-alias:<alias>` as the Electron spelling | both annotated/updated to the convergent `host:operator/<alias>` (migration is GAP-37's half) |
| F-10 | `defects.md:882` says "UDG-M14/UDR-52 updated 2026-12-28" | 2026-12-29 |
| F-11 | U5 landing mid-review; trackers lag (guide U5 row, §5 Astrographer, pending S3, Pass 23) | **closed with the U5 landing's tracker pass** |
| F-12 | HANDOFF Round 10 Runestone row "gated on the owed U9"; U9 in the deferred list | marked landed / `CAT-A-R1a` unblocked |
| F-13 | "1158 lines" for runestone.md (actual 1160) in next-steps and pending | 1160 |
| F-14 | runestone Electron host row's refusal name vs UDG-M14/UDR-52 | both names + the GAP-37 state stated |
| F-15 | `docs/defects.md` `## RESOLVED` "(none yet.)" although GAP-36/40 are resolved inline | replaced with a pointer to the inline RESOLVED blocks (the gnosis §7 duplicate "F3" label is pre-existing, left) |
| F-16 | gate-1 record cites pre-amendment gnosis lines (`guide-review.md:492,627`) and the 0.1.2 source cell omits runestone §4.2.2 | left as gate-record history (defensible with the "(pre-amendment numbering)" tag) |

## 6. Disposition

**PASS-WITH-FIXES** — nothing blocks the units from being reported landed. **F-1, F-2, F-4..F-10, F-12..F-15 were fixed by the supervisor in the same follow-up pass.** **F-3** and **F-11** close with the U5 landing (its own tracker pass adds Pass 23 and marks the U5 rows landed, U4/U6/U8 + U5 in the pass record). **F-16** is left as gate-record history.

**Deferred (unchanged):** `CAT-M1..M4`, `CAT-F-E1a/b` (now incl. the Electron vault-key migration per `D-12`/GAP-37), `CAT-F-N1`, `CAT-A-R1a` (**unblocked** by U9) / `CAT-A-R1b`, `CAT-A-E1` (blocked on E2 + U4 + GAP-28 + the bump), the Emerald units E1–E4, GAP-39 (Astrographer rename), GAP-28, and the unfunded `CAT-F4`/`CAT-ALT` (D18/D19).
