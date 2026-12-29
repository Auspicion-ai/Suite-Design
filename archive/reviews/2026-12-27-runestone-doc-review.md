# Runestone — Documentation-vs-Implementation Reconciliation Review

> **Provenance note:** the requested path was
> `/media/ryanr/Shared Files/Projects/Runestone/archive/reviews/2026-12-27-doc-review.md`.
> The file sandbox (workspace-write, workspace = `Auspicion Suite`) **denied** that write; approval prompts are
> disabled in this session, so this copy is stored in the writable workspace instead. Same content.
> Target reviewed: `/media/ryanr/Shared Files/Projects/Runestone`.

- **Date:** 2026-12-27
- **Scope:** READ-ONLY. No Runestone source, spec, or tracker file was modified. This record is the only file written.
- **Method:** static reading only. No build, typecheck, test run, install, or network. No shell was available in this
  session, so `git log`/`git status` could not be executed; git evidence below comes from plain-text `.git/` files.
- **Hard evidence** = file contents read in this session; **inference** = labelled reasoning from those contents.
- **Caveat:** several docs carry >2000-char single lines (`README.md:5`, `strata/README.md:18`,
  `strata/L2/graph-studio-ui/interface.md:34`) and were returned truncated; claims resting on the truncated tail are
  marked *unverified*.

---

## 1. Doc coverage map

| Artifact | What it claims to be |
|---|---|
| `README.md` (20 lines) | Product pitch + command list + `src/**` layout map. Line 5 asserts "FROZEN design corpus — approved 2026-12-22 (D-01…D-41 recorded…)" (line >2000 chars, *unverified tail*). |
| `IMPLEMENTATION.md` (119 lines) | Implementation status: component→path→tests table, sections 0.5.0/D-29…D-41, verification counts, 3 adversarial implementation reviews (IR1–IR3). |
| `HANDOFF.md` (60 lines) | Session handoff dated 2026-12-25: D-41 completion, gate results, integration notes, "Known residual / next steps". |
| `AGENTS.md` (316 lines) | Process skill for L1/L2/L3 design phases, per-component subagents, adversarial review, freeze rules. Not a contract. |
| `src/test-harness/README.md` (20 lines) | Out-of-corpus note: the TH contract names `tests/harness/**`, implementation lives at `src/test-harness/**`; lists the 9 verify CLIs and exit codes 0/2/3. |
| `strata/README.md` (28 lines) | Design-corpus index: canonical/tools/L1/L2 layout, 11 subdivisions, FROZEN status, gate commands. |
| `strata/L1/*.md` (6) | `implementation-plan.md` (plan + freeze-gate statement, line 118), `module-map.md` (11 subdivisions + 8 dependency waves), `e2e-test-plan.md`, `attack-surface-analysis.md`, `verification-and-exceptions.md` (§3 two D-24 exception rows, §4 host-parity register), `L3-authoring-guide.md`. |
| `strata/L1/feature-requests/FR-FOUNDATION-02-…md` | External upstream fail-closed dependency (tool transport context). |
| `strata/L1/reviews/` (42 files) | `architectural-decisions.md` (D-01…D-41), `freeze-record.md` (freeze + post-freeze pass 5–19 log), `delegation-map.md`, `pass1-review-summary.md`, `passN-delta.md`/`passN-dispositions.md` for N=1…19, `README.md`. |
| `strata/L2/<sub>/` (11 × 6 = 66 files) | Per-subdivision contract: `interface.md`, `detailed-plan.md`, `integration-cases.md`, `L3/{design,unit-tests,attack-surface}.md`. Subdivisions: shared-contracts, ecosystem-graph, ecosystem-store, model-provider, tool-registry, run-state, a2a-gateway, agent-runtime, graph-studio-ui, mcp-contract, test-harness. |
| `strata/canonical/*.json` (7) + `generated/*.md` (7) | Single-source refusals/limits/contracts/layout/faults/tokens/attack-vectors + generated views ("never hand-edit"). |
| `strata/tools/*.mjs` (3) | `codegen-canonical.mjs`, `docs-generate.mjs` (writes 7 views + injects the canonical block into every L1/L2 md), `docs-lint.mjs` (draft vs `--freeze` gate). |
| **Absent** | any `docs/` tree (`docs/specs/`, `next-steps.md`, `decisions.md`, `pending.md`, `defects.md`, `HANDOFF.md`), no `archive/`, no property/invariant register, no `*-greens.md`. |

Total markdown: 128 files (4 top-level + 1 harness README + 123 under `strata/`).

## 2. Implementation surface

- **`src/`: 224 `.ts` files.** `ecosystem-graph` 11, `ecosystem-store` 11 (+manifest), `mcp` 11 + `testing/` 7,
  `modules/runestone-a2a` 21, `runestone-models` 11 (+2 adapters), `runestone-runtime` 19, `runestone-state` 12,
  `runestone-studio` 19, `runestone-tools` 21, `shared/runestone` 23 (incl. `canonical.generated.ts`),
  `test-harness` 51 (barrels, `checks/` 11, `deps/`, `fakes/` 13, `drivers/` 8, `fixtures/` 2, `live/` 3,
  `release/` 5, `seams/` 2, `composition/` 1). Each `src/modules/<m>` and `src/ecosystem-store` ship a `manifest.json`.
- **`tests/`: 68 `.ts`** = **59 `*.test.ts`** (exactly the documented figure), 7 `helpers.ts`, `th/fakes-entry.ts`,
  2 golden source fixtures (`tests/fixtures/runestone/golden/source/{cycle-bounded,user-chat}.ts`), + 185 `.json`
  fixtures.
- **Static test-case count:** 590 `it(`/`test(` call sites (`^\s*(it|test)(…)?\(` over `*.test.ts`).
  `it.each(['timeout','shutdown'])` (`tests/tr/refresh-cancel.test.ts:65`) and one loop-bodied `it(...)`
  (`tests/work-history-runtime.test.ts:325`) expand at runtime ⇒ the documented "600 tests" is **plausible but not
  statically confirmed**.
- **Per-file counts matching their documented figures exactly:** checklist 11, convergence 9, delivery-cycle 12,
  assemblies 10, code-fence 9, work-item-detail 11, repository-grid 8, supervisor 4, role-supervisor 1,
  state-delivery 3, visual-indicators 7, work-history-contracts 16, work-history-run-state 4, work-history-fakes 5,
  work-history-ui 10.
- **`scripts/`: 11** = 9 `verify-*.mjs` CLIs + `launch-node-demo.mjs` + `gnosis-mirror-bridge.mjs`.
- **`demo/provident-node-app/`: 5 files** — `runestone-studio.client.js`, `runestone-studio.css`,
  `emerald-demo.client.js`, `emerald-demo.css`, `tiles.json`.
- **`package.json`:** `runestone` **0.1.0**, private, AGPL-3.0-only, node >=22.12.0, 16 scripts, devDeps only
  (`@types/node`, `typescript ^5.9.3`, `vitest ^5.0.1`) — **no runtime dependencies at all**; `tsconfig.json` and
  `vitest.config.ts` both present at root, so the documented trio commands are runnable.
- **`strata/`:** 7 canonical JSON + 7 generated views + 3 tools + 123 md. Verified: the documented
  "7 canonical views and 115 documents" is **correct** — `docs-generate.mjs:280-299` counts md under `L1`+`L2` only:
  49 L1 + 66 L2 = 115.
- **Canonical census** (`freeze-record.md:57`): 85 refusals, 92 limits, 21 vectors, 34 fault points, 8 panes,
  44 catalog tools — the tool union counted in `canonical.generated.ts` = 44, matches.

## 3. Drift findings

### 3a. Shipped capabilities with no contract-level documentation — **5**

| # | Module / path | What it does | Doc that should own it | State |
|---|---|---|---|---|
| U1 | `demo/provident-node-app/**` (4 code/CSS files + `tiles.json`) | Full Provident-Node Studio demo app: panes, placement grid, assemblies, privilege panel, work history, visual indicators. | `strata/L1/module-map.md` owner row + an L2 boundary | **No row, no boundary.** `module-map.md` lists 11 subdivisions and no `demo` row (grep "demo" → 0 matches); covered only by prose in `IMPLEMENTATION.md:108` and per-delta notes. |
| U2 | `demo/provident-node-app/emerald-demo.{client.js,css}` | Second provident-node module: simulated Emerald editor consuming `runestone.work.file-open-requested`, validating `app==='emerald'` + source, reusing its tab. | An L2 boundary or canonical demo/`suiteApps` contract | **No boundary.** Only `pass19-delta.md:18,21,22`, `HANDOFF.md:23,54`, `IMPLEMENTATION.md:98`; D-38 explicitly keeps demo authoring out of the canonical GU surface. |
| U3 | `scripts/launch-node-demo.mjs` | Boots the real provident-node host and writes the two legacy module artifacts. | `module-map.md` / an owned-script row | **No owner row** (the sibling `scripts/gnosis-mirror-bridge.mjs` *does* have one: `ecosystem-store/interface.md`). |
| U4 | `src/test-harness/checks/snapshot.ts` | Snapshot / no-mutation / no-throw comparator helpers. | `strata/L2/test-harness/L3/design.md` file table (lines 13–63) | **Undocumented**: the table names `checks/mutation.ts`, which does not exist; `snapshot.ts` is unlisted. |
| U5 | `src/test-harness/checks/router-eval.ts` | Gate-router evaluation comparator. | same table | **Undocumented** (table names `checks/router.ts` and `checks/config.ts`; `router-eval.ts` unlisted, `config.ts` absent). |

Also unresolved (not counted): `tests/gu/gu-schemas.test.ts:115` asserts "all 23 canonical closed descriptors" while
`strata/L2/graph-studio-ui/interface.md:6` and `tests/gu/gu-mc-integration.test.ts:61` say 24 GU tools.
*Inference:* one GU tool (likely `runestone.graph.nodes.paste`, added in D-32) sits outside the static descriptor set.

### 3b. Documented claims the repo contradicts — **8**

| # | Claim (file:line) | Reality |
|---|---|---|
| C1 | `IMPLEMENTATION.md:53` — "`tests/copy-paste.test.ts` (2)" | File has **3** `it(` cases (lines 14, 78, 125); `IMPLEMENTATION.md:59` in the same document says **3** ⇒ self-contradicting doc. |
| C2 | TH owns `tests/**` — `strata/L1/module-map.md:20` ("`tests/**`, `scripts/verify-*.mjs` (planned)"); `test-harness/interface.md:27-35,52` ("must stay under the owned `tests/**` … and must be named/described in this interface before implementation"); `detailed-plan.md:233,302`; `L3/design.md:13-63` | No `tests/harness/` exists. Implementation is `src/test-harness/**` (51 files). Admitted only in `src/test-harness/README.md:3-4`, which the corpus lint never reads. Ownership-path **and** "describe-before-implement" rules are both broken. |
| C3 | Contract names `tests/harness/live/cdp.ts`, `live/mcp-client.ts`, `live/node-parity.ts`, `checks/config.ts`, `checks/mutation.ts`, `checks/mirror.ts` (`L3/design.md:42,54,56,58`) | None exist. `src/test-harness/live/` = `{electron,preflight,fresh-profile}`; `checks/` = 11 files, none of the three. `cdp` survives only as a `cdpPort` number (`types.ts:691`); "node parity" only as a status string (`types.ts:497`, `release-gate.ts:112-142`) — **no live Node-parity leg exists**, yet the release gate can emit `host-parity: green`. |
| C4 | `strata/L2/graph-studio-ui/L3/attack-surface.md:92` — "GU projection is bounded (`MAX_VISUAL_WORK_ITEMS=20` …)", against the corpus rule "canonical facts have one source" (`strata/README.md` / `AGENTS.md` §1 rule 5) | `MAX_VISUAL_WORK_ITEMS = 20` is a **private module constant**: `src/modules/runestone-studio/lib/visual-indicators.ts:9`; absent from `strata/canonical/limits.json` and `canonical.generated.ts`. A contract-presented bound with no canonical source. |
| C5 | `HANDOFF.md:33` — demo opened `tests/work-history.test.ts` / `doc-tests` | No `tests/work-history.test.ts`; actual files are `work-history-{contracts,runtime,run-state,fakes,ui}.test.ts`. |
| C6 | `HANDOFF.md:5-6` — "Latest code commit `730790e`", baseline `af21ba9` | Delivered checkout is `dc158bfa…` (`.git/refs/heads/main` == `.git/packed-refs` origin/main). `.git/logs/HEAD` holds exactly one record: `clone: from https://github.com/Auspicion-ai/Runestone.git`, epoch 1798387207 = **2026-12-27**. *Inference:* `730790e` may be an ancestor of upstream HEAD, but the provenance claim cannot be confirmed and does not describe the delivered tree. |
| C7 | Internal ordering/index drift | `freeze-record.md` lists Pass 16 (line 44) → Pass 15 (45) → Pass 14 (46) out of chronological order; `strata/README.md:18` status narrative stops at pass 7 while the register reaches pass 19; `docs-lint.mjs:255` hard-codes pass1…pass19 artifact names, so a pass-20 artifact would fail the freeze gate until the linter is edited. |
| C8 | `IMPLEMENTATION.md:47,59,66,74,81,87,93,99` — "external Playwright verification … (no committed Playwright test in repo)" (8 occurrences) | Confirmed: **no committed end-to-end/demo test exists** (all 59 test files are vitest unit/integration). Every demo/UI green claim is unreproducible from the repo. |

### 3c. Claims checked and found sound (not drift)

59 test files; per-unit test counts (§2); the 11 subdivision paths in `IMPLEMENTATION.md:7-19`; canonical tool census
44; "7 canonical views and 115 documents"; the five D-41 history layout nodes in `layout.json:351-355` +
`nodeOwnership:481-485`; every D-29…D-41 tool/event name asserted in docs exists in code
(`runestone.work.{actions,restart,cycleDecision,delegate}`, `runestone.graph.nodes.paste`,
`runestone.stagnation.detected`, `runestone.work.file-open-requested` addressed
`module:runestone-studio.…`); `tsconfig.json` + `vitest.config.ts` present.

## 4. Scope-change trace

**Git cannot answer this question in this session.** No shell was available, and the repo carries no local history to
read as text: `.git/logs/HEAD` has a single `clone` record dated 2026-12-27 and `refs/heads/main` equals
`origin/main` ⇒ **zero local commits**. Commit-level reconstruction (`git log --oneline --all`, `--name-status`,
authoring dates) is unavailable; objects are compressed binaries. Doc chronology is the substitute.

- **Originally declared scope (2026-12-22):** a studio app that authors, validates, persists and runs an
  agent-ecosystem graph (`README.md:3`); 11 subdivisions; 28 decisions D-01…D-28; frozen by user approval
  (`freeze-record.md:3-12`, `implementation-plan.md:118`).
- **Delivered scope (2026-12-24/25):** same 11 subdivisions **plus 13 post-freeze contract decisions** D-29…D-41, each
  with an independent adversarial pass (pass 9–19) and new canonical policies: D-29 role input tags → D-30 repository
  nodes + placement grid → D-31 exit checklists → D-32/33 copy-paste + stagnation supervisors → D-34/35 cycle-cap
  interception + delegation/join delivery → D-36 loop-convergence detection → D-37 visual-indicator language →
  D-38 Gnosis assemblies + node-creation privilege → D-39 role-scoped Emerald code fences → D-40 work-item
  detail/crosslinks → D-41 work history + cross-app file opening. Cumulative deltas logged with censuses
  85→93→95→97→99→101→103→105→107→109→111→113→115 in `freeze-record.md:34-50`.
- **Direction:** from a *graph-authoring + single-run* studio to a *multi-agent runtime with supervisory control
  planes* (restart caps, supervisor cycle decisions, delegation, join collectors, convergence extensions, and
  cross-app write authority into Emerald via code fences). That is scope expansion, not polish — which is why 13 of 41
  decisions post-date "FROZEN".
- **Recorded vs unrecorded:**
  - **Recorded:** every D-29…D-41 behavioural change (decision register + pass delta/dispositions + canonical JSON +
    regenerated views + L2/L3 case rows).
  - **UNRECORDED — TH relocation:** contract `tests/harness/**` vs code `src/test-harness/**`; no decision row, no spec
    edit, no tracker row — only an out-of-corpus README note (C2/C3).
  - **UNRECORDED — demo application surface:** `demo/**` + `scripts/launch-node-demo.mjs` became a first-class product
    surface (and `emerald-demo` a second provident-node module) with no module-map owner row and no L2 boundary;
    described in prose only (U1–U3).
  - **UNRECORDED — non-canonical bound:** `MAX_VISUAL_WORK_ITEMS` (C4).
  - **UNRECORDED — freeze-gate semantics:** `implementation-plan.md:118` and `strata/README.md:18` still assert the
    corpus is FROZEN at 2026-12-22 while 13 contract-changing decisions were accepted afterwards; no decision record
    redefines the gate to allow contract additions without a new freeze. *Inference:* "delta-only post-freeze" is real
    practice but was never ruled.

## 5. Missing governance artifacts

| Expected artifact | Exists? | Consequence |
|---|---|---|
| `docs/specs/*.md` contracts | **No** (`docs/` absent) | Not a content gap — the equivalent is `strata/L2/<sub>/{interface,detailed-plan,integration-cases}.md` + `L3/{design,unit-tests,attack-surface}.md` (66 files, current through D-41). The gap is **convention**: any suite-level gate/tool that looks for `docs/specs` will report zero contracts. |
| `docs/decisions.md` | **No**; equivalent current: `strata/L1/reviews/architectural-decisions.md` (D-01…D-41) | Low. Decision provenance is the strongest artifact in the repo. |
| `docs/next-steps.md` | **No** | No checkable next-action list; forward work lives in `HANDOFF.md:56-60` prose and per-delta dispositions, so a stale handoff silently becomes the plan. |
| `docs/pending.md` | **No** | Parked/deferred work is invisible: FR-FOUNDATION-02 partial fields (`IMPLEMENTATION.md:24`), live Electron/CDP legs that "park when no display" (`IMPLEMENTATION.md:109`), the accepted residual `D34-R05` (`pass13-dispositions.md`). Nothing enumerates them; a pass can report DONE while they stand. |
| `docs/defects.md` | **No** | 19 passes' findings exist only as `passN-delta.md`/`passN-dispositions.md` tables marked FIXED. No open-defect register, no owner/recheck-trigger roll-up ⇒ regressions cannot be tracked across passes. |
| `docs/HANDOFF.md` | **No**; top-level `HANDOFF.md` exists | It is a 2026-12-25 session narrative, now 2 days stale, with an unverifiable commit hash (C6) and a reference to a nonexistent test file (C5). |
| `docs/specs/<unit>-greens.md` | **No** — zero greens artifacts anywhere | Blind-greens gate unsatisfiable; all UI/demo greens are self-reported external Playwright (C8, 8 occurrences). Largest verification-provenance gap. |
| Property / invariant register | **No** (grep "property register"/"GW-PBT" in `strata/` → 0 hits; no IM/SM/TP table, no violation-attempt sub-table) | Spec §6 fail-state tables exist per subdivision, but no one-to-one register↔spec↔test map and no adversarial held/broken record per invariant. |
| Freeze/lint tooling | **Yes** — `strata/tools/docs-lint.mjs` (`--freeze`) and `docs-generate.mjs --check` | Current and enforcing, but its required-artifact list is hard-coded to pass1…pass19 (`docs-lint.mjs:255`), so it rejects the next delta artifact until edited. |

## 6. Top 5 risks (severity-ranked)

**R1 — High — No reproducible verification artifact for any UI/demo claim.**
Evidence: `IMPLEMENTATION.md:47,59,66,74,81,87,93,99` (8× "no committed Playwright test in repo"); no `*-greens.md`
anywhere; 59/59 committed test files are vitest-only. Every D-37…D-41 demo behaviour (indicators, assemblies,
privilege, work-history open, Emerald tab reuse) is asserted green only in prose.
*Smallest corrective action:* commit one Playwright smoke spec (the `emerald-demo` open/reuse path is cheapest) and
cite it from `IMPLEMENTATION.md` in place of the "external verification" sentences.

**R2 — High — TH was implemented outside its contracted ownership path, and nothing detects it.**
Evidence: `strata/L1/module-map.md:20`; `strata/L2/test-harness/interface.md:27-35,52`; `detailed-plan.md:233,302`;
reality `src/test-harness/**` (51 files); admitted only in `src/test-harness/README.md:3-4`.
Consequences: conformance/envelope checks keyed to `tests/**` cannot see TH; the "production build excludes
`tests/**`" claim does not cover `src/test-harness/**`; a reviewer working from the contract looks in an empty dir.
*Smallest corrective action:* one L1 decision row recording the relocation, plus mechanical path edits in the six TH
doc tables.

**R3 — Medium-High — Documented TH live/parity legs do not exist, yet the release gate can still report green.**
Evidence: contract names `live/cdp.ts`, `live/mcp-client.ts`, `live/node-parity.ts`, `checks/config.ts`,
`checks/mutation.ts` (`L3/design.md:42,54,56,58`); none present; `nodeParityStatus` is a plain status field
(`types.ts:497`) consumed by `release-gate.ts:112-142`; `cdpPort` is just a number (`types.ts:691`).
*Inference:* Node-parity "green" is currently the caller's assertion, not an observation.
*Smallest corrective action:* either delete the node-parity/CDP rows from the TH contract and make the gate refuse
`not-run`, or add the three helpers plus a TH test that fails when a gate input is unobserved.

**R4 — Medium — No open-item registers: parked and residual work is invisible.**
Evidence: absence of `defects.md`/`pending.md`/`next-steps.md`; accepted residual `D34-R05` lives only inside
`pass13-dispositions.md`; FR-FOUNDATION-02 partial closure only in `IMPLEMENTATION.md:24`/`pass8-dispositions.md`;
live legs "park safely" (`IMPLEMENTATION.md:109`).
*Smallest corrective action:* add `strata/L1/open-items.md` (or `docs/pending.md` + `docs/defects.md`) with one row per
parked/residual item (id, owner, trigger) and add it to the `docs-lint --freeze` required-artifact list.

**R5 — Medium — A contract-presented bound has no canonical source.**
Evidence: `strata/L2/graph-studio-ui/L3/attack-surface.md:92` presents `MAX_VISUAL_WORK_ITEMS=20` as the guard;
`src/modules/runestone-studio/lib/visual-indicators.ts:9` defines it privately; no entry in
`strata/canonical/limits.json` or the generated views.
Consequence: changing the bound in code silently invalidates the attack-surface claim; docs-lint cannot see it.
*Smallest corrective action:* add `MAX_VISUAL_WORK_ITEMS` to `limits.json`, run `generate:canonical` →
`docs:generate` → `docs:freeze`, and import the generated constant in `visual-indicators.ts`.

**Residual (Low, below the top 5):** C1 copy-paste count 2-vs-3; C5 nonexistent `tests/work-history.test.ts`;
C6 unverifiable commit hash; C7 pass-ordering/index drift and the pass1…pass19 hard-coded lint list.

---

**REVIEW ONLY — no Runestone source, spec, or tracker file was changed.**
