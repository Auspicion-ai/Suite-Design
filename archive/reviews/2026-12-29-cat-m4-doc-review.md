# Proofreader + Documentation Review — CAT-M4 (`@auspicion/provident-model-catalog`) (2026-12-29)

- **Status:** **PASS-WITH-FIXES** — no BLOCKER, no code finding. Twelve doc/tracker items (DR-38..DR-49) were fixed in the same pass. The build is exactly what Passes 66–75 record.
- **Reviewer:** role_l2_examiner (read-only; nothing written). Record persisted by the supervisor.
- **Independent reproduction:** `npm test` **458/458, 21 files, 0 skips**; `npm run typecheck` clean; `rm -rf dist && npm run build` → **40 files, `diff -r` vs the shipped `dist/` empty** (byte-identical); `npm pack --dry-run --json` **42 paths** (40 `dist/*` + `LICENSE` + `package.json`); plain-Node import of all ten `dist/<module>.js` 10/10. Per-file counts sum 458 (store 78, document.adversarial 49, document 48, projection 26, settings 23, manifest.electron 20, manifest.node 18, module 18, approval 34, build-artifact 35, catalog-entry 14, approval.adversarial 14, store.adversarial 14, alias 12, canonical 11, approval.property 11, package 10, document.property 9, dist 6, sweeps 5, module.property 3).

## 1. Docs ↔ code reconciliation

Verified exact: 40 `dist/` files, 42 pack paths, the **eleven exports keys** (`.` + `./manifest|./digest|./alias|./build|./document|./approval|./store|./projection|./settings|./module`), the runtime export counts (manifest 6 incl. the `CATALOG_PROJECTION_EVENT` re-export, document 17, approval 13, store 12, projection 4, settings 7, module 1), the `ELECTRON_ENTRY` invariants (registers `read`; reads `catalog.json` only, root `catalog`; 16 secret shapes in lockstep with `SECRET_VALUE_PATTERNS`; the narrowed endpoint words identical to the document module's 8; the `-{5}BEGIN … PRIVATE KEY-{5}` PEM regex with **zero** `-----BEGIN` literals in `src`/`dist`; the guarded registration; the shared safe-integer revision rule; the stored digest), the 14-member settings section, the typed forged-answer refusals (`isApprovalDocument`/`isCommittedCatalog`), the own-member `callable`, the identity-keyed emit rule (revision+digest, per-instance, `activate` unconditional), the stronger FIND-3 guard (`catalog.revision`, the in-force catalog **and** any `approved` ring record, after the pending's own `transitionApproval` and before any write), the fs-free runtime **import** graph (only `node:crypto` in `digest.js`), the five L0 rulings, the register tallies **52 / 3 / 9 = 64** exact, the review §5.5 M4 row scope, the §5.1.8 "same revision + different digest ⇒ `ConflictError`" clause, the errata, `MEDIUM-MODULE`/S4/the Medium clone (`7932147`, LICENSE + README only), GAP-41/GAP-42 present.

**Stale at review time (all fixed):** the guide §6.4 note (443 → **458**; the 5-subpath exports list → **ten**; the M3-only module list → CAT-M4 = `src/{projection,module,settings}.ts` + the entry; the "CAT-M3 commit owed" contradiction → the CAT-M4 commit owed) and its **"fourteen rows / fifteen cited"** arithmetic (16 cited: 12 of the 14 + UDR-42/46/52/53; **UDR-40 and UDR-45 uncited by row id** — exercised through M-03 and the settings section) — DR-38/DR-47; the README row (443, head "M1+M2+M3") — DR-39; the pending S3 tail (ended at Pass 73 → Passes 74/75) — DR-40; the next-steps OPEN row (367/16/28/30, "M1+M2+M3 done") — DR-41; the missing **CAT-M4 DONE row** — DR-42; `PROVIDENT-MODULES-HOME`'s landed clause (113+222, uncommitted) — DR-43; the **§4 registry row** still "(planned — new repo) / PROPOSED / PLANNED / Deferred CAT-M1..M4" — DR-44; **GAP-41/GAP-42 absent from `docs/HANDOFF.md`** — DR-45; **UDR-50's recovery unrecorded** (the last statement was Pass 73's "broken") — DR-46; §7.3's "(new repo …)" — DR-48; the "zero `node:fs`" wording (two docstrings carry the literal) — DR-49.

## 2. Register mapping & status

Rows CAT-M4 claims: UDR-38/39/42/44/47/48/49/50/51/54/64; candidates M-01/02/07/09/10/11/17/18 (+ M-03→UDR-40 and CPC-04→UDR-45 riding the settings/§4.7 surface). **UDR-50 is satisfied** — `store.test.ts:919` (the same-revision/different-digest refusal `ConflictError`/`transition-refused`/`catalog.revision`, zero mutation, prior in force, pending stays `imported`), `:996` (the ring arm), `approval.property.test.ts` P9 + the UDR-50 clause in `assertStoreInvariants` (the P2/P8 walks) — **recovery note added (DR-46)**. The status column stays `intent/parked` (DR-19: the whole-row claims await the host/app units — UDR-52/53's host halves, UDR-54's foundation grep, the app/audit halves of 39/44/58/64).

## 3–4. Package metadata

`package.json` intact (name/version, ESM, AGPL-3.0-only, `main`/`types`, **eleven exports keys**, `files: ["dist"]`, `engines.node >=22.12`, `repository`, `publishConfig: {access: "public"}`, the trio scripts); the lockfile matches; the clean rebuild is byte-identical to the shipped `dist/`. No finding.

## 5. Repo & tracker state

The package (ahead of `8929dac`): the CAT-M4 tree (16 paths) → **committed `abde375`**. The suite: 6 modified files + the DR fixes → committed. `.gitignore` covers both `Provident Modules/provident-model-catalog/` and `Provident Modules/Medium/` (the Medium files verified ignored, untracked). Neither repo is pushed.

## 6. Gate status for CAT-M4

Gate 2 spec ✓ → the red→green chain **11 → 12 → 11 → 0** (427 tests at Pass 67 → 443 at Pass 71 → **458** at Pass 75; 367 → 458 = +91 across the unit) → adversarial pass 1 (Pass 70: 1 MEDIUM / 6 LOW / 3 OBS) → re-run (Pass 73: 1 MEDIUM / 2 LOW / 1 doc / 3 OBS): **F-01..F-11, FIND-1..FIND-3, OBS-2/OBS-3 closed with owning tests**, OBS-1 kept, F-28 and the CAT-M3 rows unchanged (the FIND-3 guard is additive); 23 hostile inputs × 11 entry points → 0 bare throws → proofreader/doc-review ✓ (this record) → trio ✓ (458/458, typecheck, build 40 byte-identical, pack 42, the eleven specifiers import) → tracker ✓ (this pass). Blind-greens / live parked (no consumer until `CAT-A-R1a`/`CAT-A-E1`).

## 7. Findings and dispositions

| ID | Sev | Disposition |
| --- | --- | --- |
| DR-38 | MEDIUM | **fixed** — the guide §6.4 note rewritten (458, the ten subpaths, the CAT-M4 clause, the commit hash) |
| DR-39 | MEDIUM | **fixed** — the README row → 458, CAT-M1..M4 landed |
| DR-40 | MEDIUM | **fixed** — the pending S3 tail → Passes 74/75/76 |
| DR-41 | MEDIUM | **fixed** — the next-steps OPEN row → 458/21/40/42, M1+M2+M3 committed, CAT-M4 landed/committed |
| DR-42 | MEDIUM | **fixed** — the CAT-M4 DONE row + Pass 76 |
| DR-43 | LOW | **fixed** — the `PROVIDENT-MODULES-HOME` clause → the commits + 458/21/40/42 |
| DR-44 | MEDIUM | **fixed** — the §4 registry row → **LANDED** in `Provident Modules/provident-model-catalog` |
| DR-45 | MEDIUM | **fixed** — **HANDOFF Round 11** with GAP-41 + GAP-42 |
| DR-46 | MEDIUM | **fixed** — the UDR-50 recovery note in §6.4 |
| DR-47 | LOW | **fixed** — the sixteen-cited-rows wording (UDR-40/UDR-45 via M-03/the settings section) |
| DR-48 | LOW | **fixed** — §7.3 → the `Provident Modules/` subfolder |
| DR-49 | NIT | **fixed** — "imports no `node:fs`" (two docstring mentions aside) |

## 8. Disposition

**CAT-M4 CLOSED** (PASS-WITH-FIXES; DR-38..DR-49 fixed; the package committed `abde375`, the suite committed). **The catalog is complete: CAT-M1..M4 landed** (458 tests / 21 files / 40 `dist/` / 42 pack; three commits `7635fab`, `6041d11`, `abde375`). **Next:** the `Medium` module's proposal (pending S4 — the middleman interface; its AI-level floor is `support-only`, its `tierDefault: fast` from the catalog's `tierDefaults.fast`).
