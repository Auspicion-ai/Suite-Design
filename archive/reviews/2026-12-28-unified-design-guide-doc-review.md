# Documentation Review — UNIFIED-DESIGN-GUIDE-001 (gate 8, 2026-12-28)

- **Status:** **PASS-WITH-FIXES** — the landing set is complete, the Property register ↔ candidate-property mapping is one-to-one with no drift, and the contract/trackers agree on every rule, name and refusal. Eight MINOR doc-hygiene items remained; **all eight were fixed in the same pass** (§7). None touched the contract's substance and none needed a gate re-run.
- **Reviewer:** role_l2_examiner (documentation reviewer, read-only). Record persisted by the supervisor.
- **Scope:** read in full or in relevant part — `docs/specs/unified-design-guide.md` (1519 lines), `unified-design-guide-proposal.md`, `unified-design-guide-review.md`, `docs/research/2026-12-28-unified-design-guide-prior-art.md`, `docs/decisions.md`, `docs/pending.md`, `docs/next-steps.md`, `docs/defects.md`, `docs/HANDOFF.md`, `docs/integration-matrix.md`, `docs/architecture-overview.md`, `AGENTS.md`; plus read-only spot-checks of `docs/specs/{gnosis,emerald,astrographer,horoscope,astral-mvp-design}.md` and the adjacent repos (`Provident-Electron`, `Provident-Node`, `Emerald`, `Augur`, `Runestone`) for the cited greps/paths. No build, test or network action.
- **Procedure note:** `strata/examiner.md` / `strata/envelope.md` do not exist in this repo (no `strata/` dir); the review followed the task's verification list + the AGENTS.md gate-8 role (reconcile spec + trackers against the actual repo, verify the register↔spec↔test mapping, GW-PBT-R2/R7).

---

## 1. Landing completeness

| Item (spec §1.2 / review §6.4) | Expected | Actual | OK |
| --- | --- | --- | --- |
| This contract | `docs/specs/unified-design-guide.md` | 1519 lines, compile-horizon-review format, `Status: ACTIVE — gate-2 spec, 2026-12-28` | OK |
| ACTIVE row `UNIFIED-DESIGN-GUIDE-001` | `docs/decisions.md` | row `:48`, identical to review §5.4.1 FINAL apart from the table framing | OK (stray trailing cell fixed, §2) |
| Retire the SPECULATIVE / IN GATE listing | `docs/decisions.md` | `:54-56` — "(none — the Unified Design Guide landed 2026-12-28 as `UNIFIED-DESIGN-GUIDE-001`…)" | OK |
| `D4-CARVEOUT-SCOPE` amendment (exact §4.2.8 list) | `docs/decisions.md` | row `:28`, "amended 2026-12-28 by `UNIFIED-DESIGN-GUIDE-001`", identical to review §5.4.2 | OK (stray trailing cell fixed, §2) |
| Parity note (level-refusal parity; qualify §5 absolute rule) | `docs/integration-matrix.md` §5 | `:237` AI-tooling parity note; the §5 Rule left intact and qualified | OK |
| Pointer subsection | `docs/architecture-overview.md` §6 | `§6.5` `:303-316`, "Pointer only — the contract lives there, not here." | OK |
| `S2` tracker retirement | `docs/pending.md` | `:45` — "**LANDED (2026-12-28)**" | OK |
| Handoff rows GAP-33 / GAP-34 | `docs/defects.md` | `:821-834`, §OPEN, with observed / reproduction / root cause / fix shape / MUST-vs-SHOULD | OK |
| HANDOFF Round 7 | `docs/HANDOFF.md` | `:132-155` | OK |
| `next-steps.md` pass record | `docs/next-steps.md` | `:12` Pass 19 record | OK |
| Augur path-prefix fix | `docs/next-steps.md` | the two `../Augur/...` paths are prefixed on the `Augur — GAP-27` bullet | **FLAG** (line locator rot — fixed, §2) |

No item landed twice; no citation points at a moved/renamed file (16 spot-checked adjacent-repo paths exist).

---

## 2. Stale entries found (all fixed in this pass — see §7)

| file | Stale text | Correction applied |
| --- | --- | --- |
| `unified-design-guide-proposal.md` status header + §1 | "PROPOSAL — in the proposal-review gate" | Re-stamped: GATE 1 CLOSED — go-ahead given 2026-12-28; LANDED as `UNIFIED-DESIGN-GUIDE-001`. |
| `unified-design-guide-review.md` status line | "GATE 2 OPENED (spec unit in progress)" | Updated to GATE 2 LANDED (spec ACTIVE; reviewer loop EMPTY pass 3; trackers updated). |
| `unified-design-guide-review.md` §7.1 row | "⏸ PAUSED" | Annotated "→ GO-AHEAD GIVEN (§7.8, 2026-12-28)". (Dated §6.5 diagram + Pass 18 snapshot left as history.) |
| `unified-design-guide-review.md` §7.8 open item | "Astra an above-heavy / reserved rung" | Aligned to the contract of record: Astra is an open attribution/slot question with **no tier home** (spec §4.3.3/§7.1). |
| `docs/next-steps.md` Pass 18 record | "`next-steps.md:24`" locator | Replaced with the bullet anchor (`Augur — GAP-27` bullet). |
| spec + review (15 + 14 sites) | "`docs/next-steps.md:26`" line locator for the path-prefix fix | Replaced with the bullet anchor — a line number cannot hold in a file that prepends a pass record every pass (the fix moved `:26` → `:28` when Pass 19 landed). |
| spec §6.4 + closing line; review §4 CP note + §6.6 | "first suite-repo Property register — no existing `docs/specs/*.md` carries one" | **False against the tree**: `docs/specs/astral-mvp-design.md` §5.10 carries `P-IM-001..005`, `P-SM-001..002`, `P-TP-001` under `D-GP-PBT-1` (2026-09-09). Reworded to "first Property register in a suite-level behavior contract" with that precedent. |
| `unified-design-guide-review.md` | "**35** Incanter mentions" | **38** occurrences over 33 lines (matches spec §7.4). |
| `unified-design-guide-review.md` | "7 code-bearing units across three tool repos" | **four repos** (Emerald, Astrographer, Runestone, Provident-Electron). |
| `docs/decisions.md:28`, `:48` | stray trailing empty cell `| |` | Dropped (4-column table). |
| spec §2.1 paraphrase | unquoted banned terms "mid-grade", "an event broker" | Reworded to `fast` / `mid` / `heavy` and the two-bus phrasing. |

Verified **not** stale: S2 ("LANDED"); the decisions SPECULATIVE section (retired); no `next-steps` item calls the guide deferred; no pre-amendment D4 wording survives; no `:24` locator remains except the Pass 18 historical record.

---

## 3. Property register mapping check

- **Counts.** §6.2 carries **28 rows, UDR-01..UDR-28**, one per candidate, in order, matching ACP-01..ACP-28 (review §5.6 + §7.8); ACP-O1 is the §6.3 dismissal block (4 dispositions). **One-to-one, no missing, no duplicate, no invented number.** Tags match row-for-row (IM ×18, SM ×3, SM/IM ×2, IM/TP ×2, TP ×2, TP(process) ×1). No register row carries or duplicates an `FS-n`; reused names cite §6.1.
- **ACP-14 split (no drift):** the review's ACP-14 bundled the local default with `ModelTierUnavailable`; the spec splits UDR-14 (`ModelTierUnavailable`/no-fallback) and UDR-28 (local-default rule, ACP-28 — the review itself records ACP-28 as superseding ACP-14's pre-ruling wording). Documented in UDR-14's prose.
- **Status inventory vs §6.4:** 17 rows `intent/parked` (UDR-05, 08, 09, 10, 11, 12, 13, 17, 18, 20, 21, 23, 24, 25, 26, 27, 28) — exactly the 17 §6.4 names; 2 part-parked (UDR-14, 16); 9 deterministic-checkable (01, 02, 03, 04, 06, 07, 15, 19, 22). §6.4's "any row not named here is deterministic-checkable" holds.
- **`FS-n` spot-check:** `gnosis.md` §4.2.1 node kinds, §4.2.2 edge kinds, §4.3.2a, `:725`, `:872-873`, FS-13/16/18/19/26 (`:1037-1050`; catalogue FS-1..FS-26) — all resolve; no register row redefines an FS.
- **Honest note:** present at §6.4 ("None of these has an owning test anywhere in the suite today"; each row names its `home`; the status column is the authority). Consistent with `docs/pending.md` D11, `GW-PBT-PRESET`, and the gate-8 vacuity note.
- **Test half:** vacuous as stated — this repo holds no source/tests (`npm test` errors by design); no trio was claimed by the pass record.

---

## 4. Cross-document consistency

- FINAL decision row (review §5.4.1) vs `docs/decisions.md`: line-for-line identical (apart from the table framing now fixed).
- D4 amendment (§5.4.2) vs `decisions.md:28`: identical, including the "amended 2026-12-28" cell and all three new groups; the narrowing sentence = spec §4.2.7's wording.
- §4.2.8 three-group list vs the decisions row: same three items, same order, same membership.
- Refusal names (`AiLevelDenied`, `ModelTierUnavailable`, `StagedAwaitingApproval`, `SetupProviderRequired`, `SetupAlreadyConfigured`): identical across spec §4.2.4/§4.3.5/§4.2.6/§4.6/§6.1, the decisions row, GAP-34, HANDOFF Round 7, the matrix note.
- Vocabulary discipline: no banned term used as suite vocabulary; `aiTier`/`minAiTier` only as the grandfathered Emerald aliases or in the ban list.
- **Note:** the decisions row keeps UDG-L1's "legal at every rung" without UDG-L2(c)'s fail-closed scoping; the row's "contract of record" pointer covers it. If G2-3 is ever propagated, one clause belongs in the row.
- **Optional:** `docs/architecture-overview.md` §6.2 still states the D4 absolute unqualified; §6.5 in the same file points at the contract (no contradiction).

---

## 5. Tracker-gate / archival-loop compliance

- Git-visible `docs/`: the spec, proposal, review and research note are in `docs/specs/` / `docs/research/`. **They are UNCOMMITTED** — `git status` shows the new files as untracked and the five trackers + `AGENTS.md` + `astral-mvp-design.md` + `familiar.md` as modified. Per AGENTS.md item 2 ("Artifacts commit in the repo") the pass should be committed before the next pass — **left to the architect** (the working tree already carried uncommitted prior-pass changes).
- Trackers updated in the same pass: yes — `decisions.md`, `pending.md`, `next-steps.md`, `defects.md`, `HANDOFF.md`; `integration-matrix.md` §5 and `architecture-overview.md` §6.5 in the same set.
- Gate records in place: proposal, review (gate-1 full topology + §7.7–§7.9), research note (12 `GAP-UDG-n` + risks R1–R9).
- **`archive/` ignore rule — PRE-EXISTING divergence (not caused by this unit):** the repo has no `.gitignore`; `git check-ignore -v archive/reviews/2026-12-27-augur-doc-review.md` reports *not ignored*, and 4 archive files are tracked. AGENTS.md calls `archive/` "the GITIGNORED `archive/` dir". **Flag for the architect:** add a `.gitignore` with `/archive/` + `git rm --cached` the 4 tracked files, or reword AGENTS.md.
- No citation points at a moved/renamed file.

---

## 6. Other findings (locators, counts, dates, claims)

- Line locators spot-checked true: `horoscope.md` `:306-309` + `:464` (and `:172` = the unrelated layout-configuration sentence); `gnosis.md` `:163`, `:523`, `:725`, `:872-873`; `Provident-Electron/src/shared/refusal.ts:122` = `settings-malformed`; `contextmenu` = 0 in `Provident-Electron/src`, 2 in `tests/`; the three `settings-*` names 13/15/15 files under `Provident-Node/strata/**`, 0 in Electron `src`; `emerald_*` = 14 sites in `docs/specs/emerald.md`, 0 AI-tooling terms (B-3 confirmed); `gnosis.md` FS-1..FS-26.
- Counts: 17/2/9 statuses ✓; 7 AMEND / 1 DEFERRED / 6 EXEMPT + substrate ✓; 8 suite-side prose units U2–U9 ✓; reviewer loop pass 1 = 11 findings (1 + 3 + 7), pass 2 = 3, pass 3 EMPTY ✓.
- Dangling IDs: none.
- Dates: every landed row carries 2026-12-28.
- Gate claims: "reviewer loop empty (pass 3)" is supported by the Pass 19 record; no gate is claimed without a record.
- **Pre-existing, out of this unit's scope:** `docs/specs/gnosis.md` is `DRAFT (2026-09-08)` while the new spec cites it as the authority for the document-flow vocabulary (U2/U3 will trip on it); `next-steps.md`'s Pass 14 record still says gnosis is "886 lines / FS-1..FS-24" while the file is now ~1170 lines / FS-1..FS-26.

---

## 7. Disposition

**Fixed in this pass (doc-hygiene; no gate re-run, no contract change):**
1. Proposal status header/§1 and review status line re-stamped; the §7.1 PAUSED row annotated.
2. Astra open item aligned with spec §4.3.3/§7.1 (no tier home; not an above-heavy/overflow rung).
3. `next-steps` line locators replaced with the `Augur — GAP-27` bullet anchor (the fix had shifted `:26` → `:28` once Pass 18/19 were prepended); the Pass 18 record's own locator fixed.
4. "First suite-repo Property register" claim corrected against the tree: precedent `docs/specs/astral-mvp-design.md` §5.10 (`P-IM/P-SM/P-TP`, `D-GP-PBT-1`, 2026-09-09); this is the first in a suite-level behavior contract.
5. Counts corrected (38 Incanter occurrences over 33 lines; four repos); stray trailing cells dropped in `docs/decisions.md:28`, `:48`.
6. §2.1 paraphrase reworded to drop the two banned terms used unquoted.

**Open for the architect (not doc-hygiene):**
- **Commit** the pass (spec + proposal + review + research + trackers + matrix/overview/AGENTS edits) — the tree had pre-existing uncommitted prior-pass changes too.
- **`archive/` ignore rule** — add `.gitignore` (`/archive/`) + `git rm --cached` the 4 tracked archive files, or reword AGENTS.md's "GITIGNORED `archive/`" claim.

**Deferred per-app (unchanged; spec §1.3/§7.3, pending S2):** U2–U9 suite-side spec amendments (`astrographer` resync R17 → U5, `gnosis`, `emerald` incl. the `emerald_*`→`emerald.*` drift, `zodiac`, `familiar`, `horoscope` UD-4 reversal, new `docs/specs/runestone.md`), Emerald E1–E4 (incl. GAP-34's MCP-readable review state), Astrographer A1, Runestone R1 (conditional), foundation F1 (GAP-33) / F2 (conditional on the no-MCP-path record home). The gate-8 register↔spec↔test mapping check stays vacuous until those units land — as the spec itself states.
