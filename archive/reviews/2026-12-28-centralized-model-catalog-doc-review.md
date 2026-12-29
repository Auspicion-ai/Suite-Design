# Documentation Review — U-CAT-1 / MODEL-CATALOG-001 (gate 8, 2026-12-28)

- **Status:** **PASS-WITH-FIXES** — the gate-2 landing set is complete against the review's own §6.1/§6.4 set, all five G2C fixes landed, and the Property register's catalog half is exact (64 rows, 65 candidate ids, 2 dismissals + 1 dismissal-with-rationale, counts recomputed and honest). Eight MINOR findings remained — all gate-1-record hygiene or locator accuracy, none touching the contract's substance; **all eight were fixed in the same follow-up pass** (§7).
- **Reviewer:** role_l2_examiner (documentation reviewer, read-only). Record persisted by the supervisor.
- **Scope:** `docs/specs/centralized-model-catalog-review.md` (in full), `docs/specs/unified-design-guide.md` (header, §1.1–§1.3, §4.2.3–§4.2.8, §4.3.1–§4.3.7, §4.4, §5, §6 in full, §7 in full, §8), `centralized-model-catalog-proposal.md`, `docs/decisions.md`, `docs/pending.md`, `docs/defects.md`, `docs/HANDOFF.md` (Round 10), `docs/next-steps.md` (head + Pass 19u), `docs/architecture-overview.md` §4.3/§6.5–§6.6, `docs/integration-matrix.md` §5, the two corrected research notes; plus read-only spot-checks in `../Provident-Electron`, `../Provident-Node`, `../Astrographer`, `../Runestone`.
- **Procedure note:** `strata/examiner.md` / `strata/envelope.md` do not exist in this repo (no `strata/` dir); the review followed the task's verification list + the AGENTS.md gate-8 role (reconcile spec + trackers against the actual repo; verify the register↔spec↔test mapping, GW-PBT-R2/R7).

---

## 1. Landing completeness — OK

Every item of the review's §6.1/§6.4 landing set exists in the actual files: the guide's **17 edits** (header `:22-32`, status `:6`, §1.1 six vocabulary rows, UDG-L8/L9/L13/L18, UDG-L4, UDG-L14, §4.2.8, UDG-M2/M12/M13/M4/M5/M7/M14, UDG-C9 clause, §5 note, §6.1 six rows, **§6.2 UDR-38..UDR-64**, §6.3.1, §6.4, §7.2, §7.3, §7.4, §8); `docs/decisions.md` `MODEL-CATALOG-001` (ACTIVE `:50`), the `D4-CARVEOUT-SCOPE` item-3 rewrite (`:28`), the SPECULATIVE listing retired; `docs/pending.md` **S3 → LANDED** + **D18/D19** parked (D19 carries the Node-side parity-break clause); `docs/defects.md` **GAP-37/38** (with **GAP-39/40** already there); `docs/HANDOFF.md` **Round 10** (five owners); `docs/architecture-overview.md` §4.3 registry row + **§6.6** pointer; `docs/integration-matrix.md` §5 shared-module note; the two research-note dated corrections; the proposal's `RESHAPED by review §5` note; `docs/next-steps.md` **Pass 19u**; the review's status + closing line (G2C-2). No item landed twice; no promised item missing.

## 2. The five G2C fixes — verified in place

| # | Verified |
| --- | --- |
| G2C-1 | UDG-M13's write-time bounds check now scopes the parenthetical: (i)/(ii) refuse `ValidationError {field:'tierDefaultOverride'}`, (iii) `ModelTierUnavailable {reason:'tier-not-permitted'}`, (iv) `UnknownField`. |
| G2C-2 | Review status line reads **GATE 2 LANDED (2026-12-28)** with the closing line annotated. |
| G2C-3 | Guide §7.2 calls F4 "a generic host-level shared **catalog** record" (the §1.1 banned noun "shared config" survives only in the banned cell). |
| G2C-4 | Guide §7.3 sequencing uses `CAT-M1..M4`, `CAT-F-E1a/CAT-F-E1b/CAT-F-N1`. |
| G2C-5 | Guide §5 note reads "above in the matrix". |

## 3. Register mapping check — exact

- **64 rows UDR-01..UDR-64**, contiguous, 9 columns each; the catalog slice **UDR-38..UDR-64 (27 rows)** carries **65 distinct candidate ids** (68 mentions: CMC-02 and CMC-14 appear once per documented half; the M-01/M-02/M-14/M-15 split labels are named), with the recorded splits/merges (CMC-02 → M-01/M-02; CMC-14 → M-14/M-15; CMC-06 retagged IM + merged with CMC-08 → UDR-40; CMC-12 collapsed → UDR-46, M-05).
- **Coverage:** CMC-01..26 present, **CMC-27 absent → §6.3.1 dismissal → GAP-39**; CPC-01..21 present, **CPC-22 absent → §6.3.1 dismissal**; **M-01..M-18 all present**; plus the store-outage-reason dismissal-with-rationale (anti-oracle); the DNS-pin clause **not** dismissed (decision 12 → the pin is funded in `CAT-F-E1a`). **No candidate unmapped, none double-counted.**
- **Status counts recomputed from the §6.2 status column:** **52 `intent/parked` · 3 part-parked (UDR-14, UDR-16, UDR-54) · 9 deterministic-checkable (UDR-01, 02, 03, 04, 06, 07, 15, 19, 22)** — matching §6.4 exactly; "37 → 64"; "26 of the 27 catalog rows"; the nine/three/fifty-two enumerations agree across §4 intro, §6 intro, §6.2 heading and §6.4.
- **`FS-n` hygiene / honest note / vacuity:** no register row redefines an `FS-n` (reused refusals cited via §6.1); §6.4 states "none of these has an owning test anywhere in the suite today", each row names its `home` (`@auspicion/provident-model-catalog` for the catalog rows), and gate-8's register↔spec↔test mapping check is vacuous for the 27 catalog rows until `CAT-M1..M4` and the host units land. No trio claimed.

## 4. Cross-document consistency — OK

`MODEL-CATALOG-001` ↔ the guide's §4.2.3/§4.2.8/§4.3.2/§4.3.4/§4.3.5/§4.3.7 agree on every datum (the four `tierDefaults` keys incl. `ultra`; "no tool's `tierDefault` may be `ultra`"; the four internal causes; the alias grammar + both host spellings; `>=0.7.0`/`^0.1.1`; `CAT-` units); `D4-CARVEOUT-SCOPE` ≡ §4.2.8 item 3 + the "Also carved out" clause; GAP-37..40 in the guide §7.4 ≡ `docs/defects.md` ≡ Round 10; overview §4.3 ≡ the decision row's new-package claim; S3's LANDED text names every landed artifact and every deferred unit; both note corrections dated and accurate (`Provident-Node/docs/guides/settings.md:44` verbatim); Pass 19u checks out; spot-checked adjacent-repo lines true.

**One un-annotated supersession class (fixed, F2):** the gate-1 drafts (§5.4.1/§5.4.2) and several claims (§5.1.6, §5.6 M-04, §6.2, §7.4) still carried the pre-§7.7 wording (16 changes; three `tierDefaults` keys; "4 dismissals").

## 5. Tracker-gate / archival-loop compliance

- The guide spec, proposal and review live in git-visible `docs/specs/`; the research notes in `docs/research/`. **No citation points at a moved/renamed file.**
- Trackers updated in the same pass: `decisions.md`, `pending.md`, `defects.md`, `HANDOFF.md`, `next-steps.md`, plus `architecture-overview.md`, `integration-matrix.md` and the two research notes.
- **Uncommitted:** the entire catalog pass sits in the working tree (`git status`: modified AGENTS.md + six trackers + two spec files; untracked the catalog proposal/review, the guide trio, the research notes, 17 archive reviews). **The contract of record (`docs/specs/unified-design-guide.md`) is untracked.** Per AGENTS.md ("Artifacts commit in the repo") the pass should be committed before the next pass — left to the architect.
- **Pre-existing, unchanged:** the repo has no `.gitignore`; `archive/reviews/**` is not ignored and 4 archive files are tracked, while AGENTS.md calls `archive/` gitignored (the same divergence the guide doc review flagged); `docs/defects.md` `## RESOLVED` still reads "(none yet.)" although GAP-36 is resolved inline.

## 6. Other findings

1. **F1** — the review's §5 sub-numbering (`### 1.`…`### 7.`) duplicated the document's own §1–§7; 4 citations of a nonexistent `§5.1.14`; 19 citations of `§6 M-nn` (the M-table is §5.6); `docs/decisions.md:50`'s source cell cited "§4.1/§4.2" for the drafts (they are §5.4.1/§5.4.2); ~12 bare `§1.x` self-references inside §5.
2. **F2** — the pre-§7.7 drafts/claims carried no supersession marker (16 vs 17 changes; three vs four `tierDefaults` keys; 4 vs 2+1 dismissals).
3. **F3** — review §7.1's `⏸ PAUSED` row had no "→ GO-AHEAD GIVEN (§7.7)" annotation.
4. **F4** — a stray `[status: completed]` tool artifact inside §5.
5. **F5** — the gate-2 reviewer loop's five findings (G2C-1..5) had no record.
6. **F6** — wrong path in two landed rows: `src/main/service-lifecycle.ts:600-680` → `src/main/modules/service-lifecycle.ts:600-680` (defects GAP-37; HANDOFF Round 10; the guide §7.4 basename).
7. **F7** — two residual `:26` locators in the guide (`:142`, `:1762`) despite the prior pass's `Augur — GAP-27` bullet anchor.
8. **F8** — §6.3.1's intro said "Three dismissals" while §6.4/decisions/S3 say "2 dismissals + 1 dismissal-with-rationale".

## 7. Disposition

**PASS-WITH-FIXES.** Nothing in this review is a contract change and no gate re-run is needed. **All eight F-items were fixed in the same follow-up pass by the supervisor:**

- **F1** — the review's §5 sub-headings renumbered `### 5.1.`…`### 5.7.` and `#### 5.1.1`…`#### 5.1.13` / `#### 5.4.1` / `#### 5.4.2`; the guide's 4 `§5.1.14` → `§5.1.4` and 19 `§6 M-` → `§5.6 M-`; `docs/decisions.md:50`'s source cell → "§5.4.1 decision row, §5.4.2 carve-out text".
- **F2** — supersession notes added under §5.4.1 and §5.4.2, the M-04 row restated, notes at §6.2 and §7.4.
- **F3** — the PAUSED row annotated "→ GO-AHEAD GIVEN (§7.7, 2026-12-28)".
- **F4** — the stray status line deleted.
- **F5** — review **§7.8** records the gate-2 loop pass 1 (the five G2C findings + fixes) and the gate-8 disposition.
- **F6** — `src/main/modules/service-lifecycle.ts:600-680` in defects GAP-37, HANDOFF Round 10 and the guide §7.4.
- **F7** — both `:26` locators replaced with the `Augur — GAP-27` bullet anchor.
- **F8** — §6.3.1's intro aligned to "Two dismissals … plus one dismissal-with-rationale".

**Open for the architect (not doc-hygiene):** commit the pass (the contract of record is untracked); the `archive/` ignore rule (pre-existing); empty the `docs/defects.md` `## RESOLVED` "(none yet.)" now that GAP-36 is closed.

**Deferred units (unchanged; guide §1.3/§7.3, pending S3, review §6.5):** `CAT-M1..M4` (new repo `@auspicion/provident-model-catalog`), `CAT-F-E1a`/`CAT-F-E1b` (`../Provident-Electron`, GAP-37 — incl. the DNS pin), `CAT-F-N1` (`../Provident-Node`, GAP-38), `CAT-A-R1a`/`CAT-A-R1b` (`../Runestone`, gated on U9), `CAT-A-E1` (`../Emerald`, blocked on E2 + U4 + GAP-28 + a `>=0.7.0` bump), GAP-39 (`../Astrographer` rename + userData migration), U9 (`docs/specs/runestone.md`), and unfunded `CAT-F4`/`CAT-ALT` (D18/D19). The gate-8 register↔spec↔test check stays vacuous for the 27 catalog rows until those units land.
