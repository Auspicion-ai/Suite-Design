# Proofreader + Documentation Review — CAT-M3 (`@auspicion/provident-model-catalog`) (2026-12-29)

- **Status:** **PASS-WITH-FIXES** — the code, the build and the artifact are verified and match every behavioural claim; thirteen **text/gitignore** items (DR-25..DR-37) were found and fixed in the same pass. No BLOCKER, no STRUCTURAL.
- **Reviewer:** role_l2_examiner (read-only; nothing written). Record persisted by the supervisor.
- **Independent runs:** `npm test` **367/367, 16 files** (1.55 s); `npm run typecheck` exit 0; build → **28 files byte-identical to `dist/`**; `npm pack --dry-run` **30 paths** (74.9 kB); the runtime export counts read off the built modules (approval 13, store 12).

## 1. Docs ↔ code reconciliation — all ok

367 tests / 16 files (approval 34, store 73, approval.property 10, approval.adversarial 14, store.adversarial 14 + the M1/M2 files); 28 `dist/` files; 30 pack paths; approval 13 names (8 constants + 5 functions), store 12 (5 + 7); five `exports` subpaths (`.` + `./manifest|./digest|./alias|./build|./document`; `./approval`/`./store` not exported — F-16); the constants exact and frozen (`APPROVAL_STATES` 4 with `imported` first, `TERMINAL_APPROVAL_STATES` 3, `APPROVAL_ACTIONS` `approve/refuse/supersede` — no `retry`, `APPROVAL_ORIGINS`, `APPROVAL_SURFACES`, `APPROVAL_RING_CAP = 20`, `APPROVAL_REFUSAL_CODES` 5, `STORE_REFUSAL_CODES` 7, `CATALOG_STORAGE_ROOT = 'catalog'`, the two document names, `CATALOG_STORE_DOCUMENTS`, the internal `STORE_MAX_ITEMS = 65_536` and `STORE_WALK_READ_BUDGET = 2 × STORE_MAX_ITEMS`, `RING_PINNED_KEYS` 9, `REVIEW_AUDIT_MEMBERS` 6 typed rows); the shapes (`catalog.json` with the opaque `endpoints`, `approval.json` `{schemaVersion, pending, ring, reviewSeq}`, the pending carrying `allowed` + `endpoints`, the ring metadata-only 11 keys, the `dangling` record `{tool, catalogId, removedByApproval, reason:'no-provider-configured'}`); the error vocabulary and the `{error, code, field, message}` shape; the guard order **action → actor → state → digest → [F-27 audit] → at** (probed: an `mcp` principal on a terminal answers `not-authorized`); the 4×3 table; all the L0 rulings (supersede on the pending; the synchronous port; no expiry; the pending content; `endpoints` opaque; commit-then-audit; the F-20 in-force refusal; the F-28 accepted residual; the F-24 absent-vs-unreadable sentinel; the F-25 total-work bound); `readApproval` refuses a ring wider than 20.

## 2. Register mapping & status column

Rows CAT-M3 claims (code-cited): UDR-48, 49, 50, 47, 51, 64, 38, 39; test-cited: + UDR-44, + UDR-46 (the reason enum only — its `home` does not name the package). Candidates: M-09, M-10, M-11 half, M-01/M-02 half; M-18 cited-not-claimed. **No row whose `home` is the host or the app is claimed by the package.** Status: every catalog row `intent/parked`; the tallies re-counted **52 / 3 part-parked (14, 16, 54) / 9 deterministic-checkable = 64** — matches the guide §6.4. **DR-37**: `UDR-31..UDR-37`'s `home` is still `per-app presentation unit` although the §4.7 clarification makes the presentation-layer interface the Medium module → a register note added.

## 3. Test-count / stale-sentence sweep

The count chain reconciled **312 → 333 → 355 (measured) → 367**; the "354" at Passes 60–62 was a **Pass-60 mis-record** (one test short), not a lost test. Fixed: the guide §6.4 note (**367 green**, the fourteen-rows wording — DR-25), the README row (367 — DR-26), the pending S3 tail (Pass 63/64 + this review — DR-27), the next-steps OPEN row (367/16/28/30 — DR-28), the **CAT-M3 DONE row** + a Pass-65 record (DR-29). No test header states a count; `decisions.md` carries no stale count; GAP-41, D18/D19, the `MEDIUM-MODULE` set and the CR-26 note are present and consistent.

## 4. Package metadata

`package.json` intact (`@auspicion/provident-model-catalog` @ 0.1.0, ESM, AGPL-3.0-only, the five subpaths, `files: ["dist"]`, `engines.node >=22.12`, no runtime deps, `repository`, `publishConfig`); the lockfile consistent; `.npmignore` present so `files` wins over the `.gitignore`'s `dist/`; **a clean rebuild is byte-identical to the shipped `dist/`** (only `.map` source paths differ by outDir).

## 5. Repo & tracker state

The package: `src/approval.ts`, `src/store.ts`, the five test files, the F-13 citation edits, the `dist.test.ts`/`package.test.ts` MODULES→7 edits were **untracked** at review time → committed at `6041d11`. The suite: the Pass 59–64 edits + `Provident Modules/Medium/` untracked → the **`.gitignore` gained `Provident Modules/Medium/`** (DR-30 — a nested clone would otherwise embed as a gitlink), then committed at `9d62167`. Neither repo is pushed (the package ahead of `8929dac`, the suite ahead of `985a7d0`).

## 6. Gate status for CAT-M3

Gate 2 spec ✓ → four red→green rounds (**90 → 15 → 22 → 12 → 0**) → adversarial pass 1 (0S / 3M / 5LM / 4 OBS) → re-run 1 (0 / 1M / 3LM / 3L) → re-run 2 (0 / 2LM / 4L): **F-01..F-28 closed with owning tests**, F-28 the accepted residual, F-14/F-15/F-16 OBS open (F-16 for CAT-M4); the register **M-10/UDR-51 recovered** (DR-31: recorded); proofreader/doc-review ✓ (this record); trio ✓ (367/367, typecheck, build 28, pack 30); tracker ✓ (this pass). Blind-greens / live parked (no consumer until `CAT-A-R1a`).

## 7. Findings and dispositions

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| DR-25 | MEDIUM | guide §6.4 note "354 green" / "ten catalog rows" | **fixed** → 367, the fourteen rows |
| DR-26 | MEDIUM | README catalog row 354 | **fixed** → 367 |
| DR-27 | MEDIUM | pending S3 tail ended at Pass 62 | **fixed** |
| DR-28 | MEDIUM | next-steps OPEN row (222 / 11 / 20 / 22; "M1+M2 done") | **fixed** → 367/16/28/30, M1+M2+M3 |
| DR-29 | MEDIUM | DONE table had no CAT-M3 row | **fixed** (the row + Pass 65) |
| DR-30 | MEDIUM | `Provident Modules/Medium/` not in the suite `.gitignore` (gitlink hazard) | **fixed** |
| DR-31 | LOW-MED | the last recorded register state was "M-10/UDR-51 broken-narrow" | **fixed** (the closing note: the sentinel + six tests settle it) |
| DR-32 | LOW | `test/approval.test.ts` header put `ApprovalDocument` under approval (it is store-side, with `reviewSeq`) | **fixed** |
| DR-33 | LOW | the same header's guard order listed four steps | **fixed** (five + the F-27 audit step) |
| DR-34 | LOW | `src/approval.ts` comment "seven … members" for a six-row table | **fixed** |
| DR-35 | LOW | the guide said no owning tests exist anywhere (UDR-54's catalog-side clause now has them) | **fixed** |
| DR-36 | LOW | guide §7.3 "CAT-M1 + CAT-M2 landed; CAT-M3..M4 owed" | **fixed** → CAT-M1+M2+M3 landed; CAT-M4 owed |
| DR-37 | LOW | `UDR-31..UDR-37`'s `home` vs the Medium clarification | **fixed** (a register note) |

## 8. Disposition

**CAT-M3 CLOSED** (PASS-WITH-FIXES; DR-25..DR-37 fixed; re-verified 367/367, typecheck clean, build 28 files). Commits: the package `6041d11`; the suite `9d62167`. **Next unit: CAT-M4** — the bus projection `module:model-catalog.projection` (`quiet: true`), the read-only `publicTools` alias, the two host-shaped settings sections, the F-16 `./approval`/`./store` exports decision — **no middleman surface** (the `Medium` module owns that, `MEDIUM-MODULE`; its proposal/gate is unopened).
