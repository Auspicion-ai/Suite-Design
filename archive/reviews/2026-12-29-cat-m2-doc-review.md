# Proofreader + Documentation Review — CAT-M2 (`@auspicion/provident-model-catalog`) (2026-12-29)

- **Status:** **PASS-WITH-FIXES** — no BLOCKER, no STRUCTURAL. 6 MINOR doc↔code/register-tracker items + 4 LOW; the code and its tests are sound.
- **Reviewer:** role_l2_examiner (read-only; nothing written). Record persisted by the supervisor.
- **Independent runs:** `npm test` → **222/222, 11 files**; `npm run typecheck` clean; `tsc -p tsconfig.build.json` to a scratch outDir → 20 files, `dist/*.js` + `dist/*.d.ts` byte-identical to a fresh build; `npm pack --dry-run --json` → **22 paths**; plain-Node `import()` of `dist/document.js` → 17 runtime names (both error classes), `dist/digest.js` → 4; ~60 live probes of the built module.

## 1. Docs ↔ code reconciliation — all ok

222 tests / 11 files (per-file: document 48, document.adversarial 49, document.property 9, build-artifact 35, package 10, dist 5, alias 12, canonical 11, sweeps 5, manifest.node 18, manifest.electron 20); 20 `dist/` files; 22 pack paths; 17 exports incl. `CanonicalJsonError`/`CatalogDigestError` (`instanceof`, exact names, in `.d.ts`); the constants exact (`CATALOG_SCHEMA_VERSION = 1`, `PROVIDER_KINDS` 4, `MODEL_TIERS` 3, `TIER_DEFAULT_KEYS` 4 incl. `ultra`, `REQUIRED_TIER_DEFAULT_KEYS` 3, `NON_GENERATIVE_ROLES` 2, `CATALOG_ID_SEGMENT_PATTERN = ^[a-z0-9][a-z0-9._:-]{0,63}$`, `LABEL_MAX_LENGTH = 120`, `SWEEP_MAX_DEPTH = 65_536`, `SWEEP_MAX_ITEMS = 65_536`, `MAX_CANONICAL_DEPTH = 256` — the last three module-private, the tests pin behaviour + value); the refusal inventory (`UnknownField` at the four unknown-key sites; `ValidationError` for every value; root/provider/model `role` → `ValidationError` naming the value; `credentialAliasName` refusal names `credentialAliasId`); the five-name build vocabulary; **16 patterns / 18 named secret shapes** (19/19 probe values caught, controls clean); the URL clause `//`-scoped + protocol-relative with the `llama3.2:latest`/`data:`/`mailto:` trade-off recorded; the digest scope `{schemaVersion, providers, tierDefaults}`; the N-08 path shape (`$.apiKey` attributed to the array); the N-12(b) three cause messages (`cycle` / `deeper … depth bound` / `could not be read … unreadable`, none relaying the hostile text); N-09 `catalogIdOf` secret refusal; N-10 the snapshot answer; N-03 the key-list trim; N-01 the guarded `isArrayValue`; R-10/R-11 contract pins; the two errata (§5.1.2 `read`; §5.1.3 convergent `host:operator/<alias>`).

## 2. Register mapping & status column

Candidates claimed: M-02, M-01, M-06, M-07, **M-09 digest half**, M-12, M-16, M-18 + M-04 restated. Rows claimed: UDR-38, 39, 44, 41, 50, 52, 53, 54, 58, 64 (all named by a test; UDR-47 via the Node manifest's `storage`). Status `intent/parked` is **correct** (uncommitted; CAT-M3/M4 + the host units owed). **DR-19**: the guide §6.4 note overstated ownership — UDR-52/53's `home` is the host vault (+ alias map), UDR-54's is the foundation + package (`part-parked`), 39/44/58/64 are package + app/audit ring → the note now says the **catalog-side halves** are exercised.

## 3. Test-count / stale-sentence sweep

Test headers carry **no** per-file counts (so nothing stale inside the package); the pass-record arithmetic reconciles exactly (40: 163 = 113+41+9 · 43: 188 = 163+25 · 46: 202 = 188+14 · 49: 222 = 202+20; files 8 → 10 → 11). Stale sentences found and **fixed**: `Provident Modules/README.md` (CAT-M1 snapshot → 222/11/20/five exports, M3..M4 owed); the pending S3 tail (ended at Pass 48 → Pass 49/50 + this review); the next-steps OPEN row ("owed (not started)" + "gated on the owed U9" → CAT-M1 + CAT-M2 landed, U9 landed/unblocked); the DONE table (stuck at Pass 13 → two DONE rows added: Pass 39 CAT-M1, Pass 50 CAT-M2); `decisions.md` `PROVIDENT-MODULES-HOME` (→ the landed clause, uncommitted — DR-11).

## 4. Package metadata

`description`/`license: AGPL-3.0-only`/`repository`/`publishConfig` intact; `engines.node >=22.12`; `files: ["dist"]`; `.npmignore` does not exclude `dist`; no runtime deps; no foundation import; exports `.` + `./manifest|./digest|./alias|./build|./document`; `package-lock.json` dev-only and absent from the pack. CAT-M2's only metadata change is the `./document` subpath. **DR-11 remains owed** (the package repo holds only `8929dac` LICENSE; the suite shows `?? Provident Modules/`).

## 5. Gate status for CAT-M2

Gate 2 spec ✓ → **four** red rounds (50 → 16 → 6 → 12 → 0) → adversarial pass 1 (1 STRUCTURAL / 3 MEDIUM / 9 MINOR — F-01..F-14), re-run 1 (0/2/7/4 — R-01..R-12), re-run 2 (0/2/6/4 — N-01..N-12), **all closed** with owning tests → proofreader/doc-review ✓ → trio ✓ → tracker ✓ (this pass). Blind-greens / live parked (no consumer until `CAT-A-R1a`). Note for the supervisor: the N-fix green was not followed by a fourth adversarial pass (its closure rests on the new tests + the reviewer's independent probes).

## 6. Findings and dispositions

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| DR-15 | MINOR | the guide §6.4 note said 202 green and "CAT-M2..M4" | **fixed** → 222 green, 11 files, CAT-M3..M4; alias-grammar line added; §7.3 marked |
| DR-16 | MINOR | the next-steps OPEN row still "owed (not started)" and "gated on U9" | **fixed** |
| DR-17 | MINOR | the README first-occupant row was a CAT-M1 snapshot | **fixed** |
| DR-18 | MINOR | the pending S3 tail ended at Pass 48 | **fixed** (Pass 49/50 + this review) |
| DR-19 | MINOR | the §6.4 note overstated the rows' `home` ownership | **fixed** (catalog-side halves) |
| DR-20 | MINOR | review §5.1.6 "`ultra` leaves the schema" superseded, no erratum | **fixed** — §5.1.6 erratum added |
| DR-21 | LOW | the label message says "characters" while the count is UTF-16 code units | **fixed** (message + docstring; behaviour unchanged) |
| DR-22 | LOW | the `src/document.ts` header says "returned untouched" while N-10 returns a snapshot | **fixed** |
| DR-23 | LOW | the DONE table stuck at Pass 13 | **fixed** (two DONE rows) |
| DR-24 | LOW | `PROVIDENT-MODULES-HOME` still "the package is owed" | **fixed** (landed clause) |
| **DR-11** | — | **the commit** (both repos untracked) | **owed** |

## 7. Disposition

**CAT-M2 CLOSED** (PASS-WITH-FIXES; DR-15..DR-24 fixed; re-verified 222/222, typecheck clean, build 20 files), pending **DR-11** (the commit). **Next unit: CAT-M3** — the `ctx.storage('catalog')` layout (`catalog.json` + `approval.json`), the import-approval state machine (`imported → approved|refused|superseded`), whole-document replacement, the digest binding, the bounded ring, the removed-id → `dangling` marking.
