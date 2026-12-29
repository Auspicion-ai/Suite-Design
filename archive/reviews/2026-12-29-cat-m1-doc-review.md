# Proofreader + Documentation Review — CAT-M1 (`@auspicion/provident-model-catalog`) (2026-12-29)

- **Status:** **PASS-WITH-FIXES** — 4 MINOR doc↔code · 6 tracker · 4 LOW; no BLOCKER, no STRUCTURAL. The code is sound.
- **Reviewer:** role_l2_examiner (read-only; nothing written). Record persisted by the supervisor.
- **Runs executed by the reviewer:** `npm test` → **113/113, 8 files**; `npm run typecheck` → clean; `npm pack --dry-run` (cache-local) → **18 paths**; `tsc -p tsconfig.build.json` to a scratch outDir → 16 files, `.js`/`.d.ts` byte-identical to `dist/`.

## 1. Docs ↔ code reconciliation — all ok

Every recorded claim matched the package: 113 tests / 8 files; 16 `dist/` files; 18 pack paths (`LICENSE` + 16 `dist/*` + `package.json`; no `src/`/`test/`/lockfile); the five-name reason vocabulary (`module-dir-outside-app-root`, `module-dir-not-a-directory`, `module-dir-not-writable`, `module-dir-write-failed`, `unknown-module-host` — only these five ever constructed); `MODULE_NAME = 'model-catalog'`; `CATALOG_PROJECTION_EVENT = 'module:model-catalog.projection'`; `ELECTRON_APP_RANGE = '>=0.7.0'`; `NODE_APP_RANGE = '>=0.1.2'`; the Electron manifest = 7 members, **no `capabilities.events`**, `publicTools: [{tool:'read', name:'read'}]` (the host leaf), `tools: ['read']`, `storage: [{name:'catalog'}]`, `settings: [{id:'catalog', label:'Model catalog'}]`; the Node manifest = schemaVersion 1, contractVersion `'1'` (guarded against `SUPPORTED_CONTRACT_VERSIONS = ['1','0.4.2']`), `requires: [{name:'app', range: '>=0.1.2'}]`, `eventSubscriptions`, `storage: [{name:'catalog', modes:['read','write']}]`, `exports: {addresses: [], storageRoots: []}`, `settings`; the alias grammar + `aliasKey` → `host:operator/<alias>` matching UDG-M14 verbatim and the Node host's real grammar; the two deliberate deviations (the range guard follows the host's real comparison-only grammar with the no-leading-zero `SEGMENT`; `tsconfig.json` keeps `Bundler` while `tsconfig.build.json` is `NodeNext` and `src/**` carries `.js` specifiers).

## 2. Register mapping & status column

CAT-M1 claims M-01, M-02, M-06, M-07, M-09, M-11, M-12, M-18 and register rows **UDR-38, 39, 44, 47, 50, 52, 53, 54, 58, 64**. The guide's §6.4 note said the rows were "vacuous until CAT-M1..M4 land" — the ten rows now have owning tests in the package; the **status column stays `intent/parked`** until the unit is committed to the repo of record and M2..M4 land (note added to the guide §6.4, DR-06).

## 3. Package metadata / README / licence

`license: AGPL-3.0-only` ✓ (D1); `repository` and `publishConfig` were **absent** (DR-12 — added); no README (not required by the tests; a convention question, left); `files: ["dist"]` + `.npmignore` ship `LICENSE` (auto-included); `package-lock.json` new/untracked (dev-only) — fine.

## 4. Repo & tracker state

- Package repo: `src/`, `test/`, `package.json`, `package-lock.json`, tsconfigs, `vitest.config.ts`, `.gitignore`, `.npmignore` all **untracked** (only `LICENSE` committed at `8929dac`).
- Suite repo: `Provident Modules/` untracked; **three stray probe dirs at the suite root** (`bogus/`, `dist/`, `x/`, each `dist/modules/model-catalog.json`) — removed (DR-13).
- Stale tracker sentences: the `Provident Modules/README.md` first-occupant row ("LICENSE only; the package is owed") — updated to "CAT-M1 landed 2026-12-29 … M2..M4 owed"; the pending S3 tail and Pass 39 — written.

## 5. Gate status for CAT-M1

Gate 2 spec ✓ (the review + the guide) → red → green → **adversarial passes 1, 2, 3** (13 + 8 + 4 findings, all closed: F-01..F-13, R-01..R-08, R-10..R-14) → **proofreader/doc-review** ✓ (this record) → **trio** ✓ (113/113, typecheck, build 16 files, pack 18 paths). Blind-greens/live **parked** (no consumer until `CAT-A-R1a`; the built-dist import and the real Electron/Node host doors were exercised in the adversarial passes) → gate 10 closes with the fixes above + the commit.

## 6. Findings and dispositions

| ID | Sev | Finding | Disposition |
| --- | --- | --- | --- |
| DR-01..DR-03 | MINOR | doc↔code nits (the `capabilities.events` gate, the range-guard rationale, a tracker sentence) | verified/annotated |
| **DR-04** | MINOR | the R-02 prose correction reached the tests but not `src/manifest.ts` (the doc comment still claimed both hosts refuse `*`/`x`/`||`) | **fixed**: the comment now says Electron's `satisfies` refuses those spellings, Node's own `isValidRange` would accept some — the catalog refuses them on both hosts anyway; `dist/` rebuilt |
| DR-06 | tracker | the guide §6.4 "vacuous until CAT-M1..M4 land" | **fixed**: a note added — the ten rows now have owning tests; the status stays `intent/parked` until the commit |
| DR-07..DR-10 | tracker | the OPEN row's "owed (not started)", the missing DONE row, S3's tail, the `Provident Modules/README.md` row | **fixed** (the pending S3 tail + the README row + Pass 39) |
| **DR-11** | — | **commit CAT-M1** — the unit is invisible to the repo of record | **owed** (the owner's commit; the package repo's `src/`/`test/`/configs + the suite's `Provident Modules/` are untracked) |
| DR-12 | LOW | `package.json` lacks `repository`/`publishConfig` | **fixed** (`repository` + `publishConfig: {access:'public'}`) |
| DR-13 | LOW | three stray root artifact trees (`bogus/`, `dist/`, `x/`) | **fixed** (removed) |
| DR-14 | LOW | the R-09 gap (a plain `npm test` without a cache env) | **named** — the package's pack test owns its cache (`CAT_M1_TEST_NPM_CACHE ?? '/tmp/cat-m1-npm-cache'`); re-verified 113/113 |

## 7. Disposition

**CAT-M1 CLOSED** (pending the commit, DR-11). **Next unit: CAT-M2** — the catalog document: schema/validation, the canonical-JSON digest binding, the `CatalogAllowed`/`CatalogEndpoints` sweeps, the no-secret/no-endpoint document checks, the embedding-role refusal.
