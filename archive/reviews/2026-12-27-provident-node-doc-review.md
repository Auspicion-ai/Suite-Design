# Provident-Node — documentation-vs-implementation reconciliation (2026-12-27)

Read-only review. Method: file-tool static analysis only (no shell, no `git`, no
build/typecheck/test run, no network). Where an item rests on reading document
dates, operational records or counts instead of commit history it is marked
**[inference]**. Everything else is a path:line citation read in this pass.

Intended destination per assignment: `Provident-Node/archive/reviews/2026-12-27-doc-review.md`.
That write was **denied by the sandbox** (workspace-write scope = `Auspicion Suite`
only; approval prompts disabled), so the record is stored here and must be copied
into the Provident-Node repo by an agent with write access there.

## 1. Doc coverage map

| Doc | Claims | Kind | Matches code? |
|---|---|---|---|
| `README.md` | `provident-webhost@0.1.0`, parity target Electron 0.7.0 (`dfb74898`), 5 subpath exports, 4 bins, Node `>=22.12`, known boundaries | shipped contract (public) | **Yes** — `package.json:3,32-61` agree; verification list (`README.md:66-74`) matches the real script set and `tests/self/*.test.mjs` exists (17 files) |
| `docs/guides/` (14 files incl. index) | operator/integrator guides: security, admin-origin, network, trust, dialogue, services, platform, mcp-streams, public-hosting, suite-services, astral-foundation-extensions, release-notes, oracle-baseline | shipped contract (public) | **Mostly yes**; one broken citation (§3 D4); not covered by any census lint (§3 D6) |
| `docs/guides/mcp-streams.md` | `provident.stream`, `GET /mcp/stream`, 8/8/256/512 KiB/64 KiB bounds, 12 refusals | contract | **Yes** — bounds equal `strata/canonical/limits.json:560-584`; 6 of its refusal names verified present in the 417 census; `src/host/mcp/stream-hub.ts` implements it |
| `strata/README.md` | "planning corpus (docs only; **no implementation yet**)", 2026-12-24 | index/status | **No** — 464 src files, published 0.1.0 (§3 D1) |
| `strata/L1/*.md` (7) | plan, module map (19 subdivisions), e2e plan, oracle + exception register, attack surface (AV-01..48), L3 authoring guide, Astral extension scoping | draft/plan, header "PLAN ONLY · 2026-12-21" | **Partly** — content largely current (0.7.0 oracle, D-33…D-44); headers stale; `astral-firmament-extensions.md:7` contradicts `:11` |
| `strata/L1/reviews/*.md` (83) | pass-1…pass-11 adversarial reviews, D-01…D-32 rulings, dispositions, freeze/delta reports | historical record kept in-tree | n/a — never archived (§5) |
| `strata/L2/<19>/{interface,detailed-plan,integration-cases}.md` (57) | per-subdivision boundary contracts, file→symbol maps, 1,026 integration cases | contract, all "PLAN ONLY" | **Mostly yes** — 19/19 subdivisions have contract+plan+cases+3 L3 docs. Spot-verified: 32 tools/6 groups (`L1/module-map.md:23` vs 32 `name:` rows in `src/host/mcp/registry/catalog.ts`); 6-cookie census (`generated/contracts.md:10-15`) vs `provident_*` cookies in code |
| `strata/L2/*/L3/{design,unit-tests,attack-surface}.md` (57) | file maps, signatures, `UT-nn` cases, `AV-xx` mapping | implementation-facing contract | **Mostly yes**; individual stale path citations (§3 D5) |
| `strata/canonical/{refusals,limits,contracts}.json` | machine source of truth: 417 refusals + 7 non-refusal ids, 474 LIMITS keys, cookies/scopes/record sets/ports/ProfileLayout/fault points/retired tokens | machine contract | **Yes** — generator outputs and code transcriptions agree (§2 checks) |
| `strata/canonical/generated/{contracts,changelog}.md`, `lint-report.md` | generated census view; digest `91c31cfbd15c651a`; 0 errors / 268 of 270 duplicate-long-line warnings; 1,026 cases; 121 files scanned | generated | **Yes** — digest identical at `generated/contracts.md:4` and `lint-report.md:4`; warning count matches the handoff record |
| `strata/records/{0.1.0-publication,session-handoff-2026-12-26}.md` | npm provenance, tag/commit, 1067 tests/153 files, distDigest, carry-forward boundaries | operational record | **Yes** — version/date/parity target consistent with `package.json`; "153 files" matches the static tree exactly |

## 2. Implementation surface

- **src/**: 464 files — 458 `.ts`, 3 `.css`, 2 `.html`, 1 `.js`. Approx. split: `src/host/**` 260, `src/browser/**` 137, `src/shared/**` 37, `src/modules/**` 23. No directory is named after an L2 subdivision, so the L3 file tables are the only contract→code bridge.
- **Exported surface**: 3,851 lines matching `^export ` in `src/**/*.ts`. The package exposes exactly 6 entries (`package.json:32-61`).
- **tests/**: 193 files — 153 vitest `.test.ts`, 17 `tests/self/*.test.mjs` (`node --test`), 1 `tests/scenarios/live-parity.test.mjs`, 22 helpers/fixtures. Static case count **1,065 `it('…')` + ~2 `test(…)** = consistent with the recorded "1067/1067 passed (153 files)" (`strata/records/0.1.0-publication.md:38`).
- **package.json**: `provident-webhost@0.1.0`, `AGPL-3.0-only`, engines `>=22.12`; deps `provident-ssr ^0.8.1`, `provident-storeroom ^2.2.1`; optional peer `esbuild >=0.28.0`; dev `@types/node ^24.0.0`, `playwright ^1.66.1`, `typescript ^7.1.2`, `vitest ^5.1.2`; scripts `build`, `build:foundation`, `typecheck`, `test` (`vitest run`), `test:watch`, `test:packaging`, `release:check`, `prepack`.
- **scripts/**: 26 `.mjs` (13 under `scripts/lib/`): build, compose-runtime, emit-bin/types, preflight, reset, battery, release-check, check-published-types.
- **strata/**: 211 markdown + 3 canonical JSON + 2 tools (`strata/tools/docs-{generate,lint}.mjs`).
- **Pinned-census checks executed**: LIMITS `474 == 474` keys in identical order (`limits.json` vs `src/shared/constants/limits.ts`) with identical values/units/overflow text over the first ~200 keys; refusals `424 == 424` quoted entries (417 canonical + 7 non-refusal) in identical order; MCP tools `32`; cookies `6`; scoped suite scopes `1` (`astral:push`).

## 3. Drift findings

**D1 — The stratum index declares the project unimplemented.** `strata/README.md:3` "planning corpus (docs only; no implementation yet)"; `L1/implementation-plan.md:7`, `L1/module-map.md:7`, `L1/oracle-and-exceptions.md:7` "Status: PLAN ONLY · 2026-12-21". **67** occurrences of `PLAN ONLY` / `planning corpus` / `no implementation yet` across `strata/` markdown, almost all as live status headers, against 464 src files and a published package. Severity: highest — this corpus is what downstream projects cite.

**D2 — One L1 file contradicts itself.** `strata/L1/astral-firmament-extensions.md:7` "PLAN ONLY (design-phase scoping; no code; D-33…D-44 … 2026-12-23)" vs `:11` "Provident-Webhost 0.1.0 **implements** D-33…D-44".

**D3 — Pinned package surface disagrees with the shipped `package.json` (PINNED CONTRACT).** `strata/L2/packaging/interface.md:62`, `packaging/detailed-plan.md:17`, `packaging/integration-cases.md:78`, `packaging/L3/design.md`: dependencies listed include `@auspicion/provident-storeroom-js-wasm ^2.2.1` and `@modelcontextprotocol/sdk ^1.30.0` — actual deps are only `provident-ssr` + `provident-storeroom` (`package.json:88-91`); dev toolchain documented as `typescript ^5.5.0`, `esbuild ^0.28.2`, `@types/node ^26.6.2` — actual `typescript ^7.1.2`, `@types/node ^24.0.0`, no esbuild dev dep (`:82-87`); `license: "AGPL-3.0"` — actual `AGPL-3.0-only` (`:6`). Exports/bins/files/engines/sideEffects/prepack match exactly.

**D4 — A shipped guide cites a guide that does not exist.** `docs/guides/oracle-baseline.md:30` and `docs/guides/services.md:42` cite `docs/guides/capability-bridge.md` (the FR-30 bridge contract). `docs/guides/` holds 14 files; that path exists nowhere in the repo.

**D5 — L3 designs cite source paths that do not exist, and a mandated fixture class is unbuilt.** `strata/L2/event-journal/L3/design.md:22` cites `src/host/journal/extension-validation.ts`; `strata/L2/profile-store/L3/design.md:37` cites `src/host/store/journal.ts`; neither exists (only `src/host/runtime/adapters/journal.ts`). Both L2 docs also mandate the single shared fixture `src/shared/__contract__/file-access-event.fixture.json` (plus `browser-asset-manifest.fixture.json`) — **no `__contract__/` directory exists anywhere**.

**D6 — The census lint cannot see the shipped documents.** `lint-report.md:13` limits the scan to `strata/L1/*.md` and `strata/L2/*/*.md` (121 files) and excludes `strata/canonical/**`; `docs/guides/**`, `README.md`, `strata/records/**` are outside every census check — yet `package.json:64` ships `docs/guides` inside the npm tarball. Observable symptom: `docs/guides/mcp-streams.md:77` and `src/host/mcp/stream-hub.ts:151-186` both use `channel-closed`, which is **not** among the 417 census refusals, and nothing fails.

**D7 — Count claims held (recorded to prevent re-litigation).** "268 warnings" == `lint-report.md:8`; "1067 tests / 153 files" == static tree. No drift found; pass/fail totals are unverifiable without a run.

**D8 — `npm test` omits the self-battery.** `package.json:76` runs `vitest run` only; the 17 `tests/self/*.test.mjs` (recorded 60 cases) run only via the manual `node --test` line in `README.md:70`, so the default gate leaves 60 recorded cases out.

**D9 — Whole governance classes are absent** (§5): no `docs/specs/`, no `*-greens.md`, no property register, no active trackers, no `archive/`.

## 4. Scope-change trace

Declared scope (2026-12-21 plan + 2026-12-23 Astral delta): 19 subdivisions, Electron 0.7.0 parity union incl. FR-27/28, FR-30 bridge, 0.6.0 stream hints, Astral–Firmament Stages A–G (D-33…D-44). Delivered: 464 src files, 1,067 cases, 0.1.0 published 2026-12-26T03:35Z (`strata/records/0.1.0-publication.md:3`).

Recorded scope changes: **all 44 numbered decisions exist as ruled rows** — D-01…D-14 in `L1/reviews/architectural-decisions.md:5`, D-15…D-32 in the pass2/3/4/5 decision files, D-33…D-44 in `astral-firmament-rulings.md:19-42` with ACCEPTED dates. The Astral delta is mirrored into every affected L2/L3 file. On this evidence the decision discipline is stronger than the status headers suggest.

Unrecorded scope changes (no decision row, no spec delta, no tracker row):
- **U1. Rename + first public npm publication (0.1.0).** Recorded only operationally (`strata/records/0.1.0-publication.md`, `session-handoff-2026-12-26.md:41-62`). No decision row covers publishing a suite foundation publicly; no `strata/L2/packaging` status change follows.
- **U2. Final TLS/ACME/SNI + OIDC transport completion.** Described as session work (`session-handoff-2026-12-26.md:43-57`); the contracts exist (D-34/D-43 plus `profile-store`/`event-journal`/`host-runtime` TLS & OIDC clauses) but nothing records that this surface moved from design to shipped.
- **U3. Corpus freeze predates the release.** Every lint-scanned doc is dated ≤ 2026-12-24; the release that renamed the package and added `docs/guides` is 2026-12-26. The corpus was never re-stamped — the root cause of D1/D2/D3. **[inference — from dated headers + recorded release timestamps, not commits.]**
- **Commit-level trace unavailable**: this sandbox exposes read/glob/grep/write only, so `git log --oneline --name-status` could not be run; the architect's 48-vs-4 commit split is accepted as given and not re-derived. "Landed in the window" statements rest on document dates + the two operational records.

Capabilities landed in the src-heavy window and whether a spec preceded them: **[inference]** TLS/ACME/SNI, OIDC connector, public hosting/projection, content store, scoped suite credentials + ingestion route, signed bundles, admin panel registry, MCP stream hub — each has a dated contract (D-33…D-44, 2026-12-23) predating the 2026-12-26 implementation session. **No shipped capability area was found with no covering contract**; the drift is status, provenance and field-level pins, not unspecced features.

## 5. Missing governance artifacts

| Expected artifact | State | Consequence |
|---|---|---|
| `docs/specs/<unit>/contract.md` | **absent** (`docs/` holds exactly 14 files, all `docs/guides/`) | Spec gate has no path to cite; the real substitute (`strata/L2/*`) is indexed as plan-only (D1) |
| `docs/next-steps.md`, `docs/pending.md`, `docs/decisions.md`, `docs/defects.md`, `docs/HANDOFF.md` | **absent** (0 matches repo-wide) | No active tracker: open items live in prose and historical reviews. `L1/reviews/dispositions.md:9` parks every non-`CORE-01` finding as "**Open** for triage in the next review pass", with no tracker row and no next pass on record |
| decision register | **exists-stale in form** — D-01…D-44 scattered over `architectural-decisions.md` + 5 `passN-architectural-decisions.md` + `astral-firmament-rulings.md` + `astral-gap-decisions.md` | No single DECIDED/ACTIVE/SUPERSEDED table; supersession only implicit in later pass files |
| `<unit>-greens.md` | **absent** (0 files match `*-greens.md`) | Blind-greens gate unmeetable; test claims cannot be traced to doc-only scenarios |
| property/invariant register (`IM/SM/TP`, §6 fail-state table) | **absent** (0 matches for `IM-`/`SM-`/`TP-`/`Property register`) | Invariants exist only as prose clauses; nothing enumerable for violation attempts |
| `archive/` + archival rule | **absent**; `.gitignore` (157 lines) has no `archive/` entry | 83 historical review docs committed as active docs; suite archival loop unconfigured |
| e2e/attack register | **exists-current** — `L1/attack-surface-analysis.md` (AV-01..48), `L1/e2e-test-plan.md`, `tests/e2e/attack-battery.test.ts` | Sound |

## 6. Top 5 risks

**R1 — The contract corpus advertises itself as unimplemented (critical).** Evidence: `strata/README.md:3`; 67 `PLAN ONLY` occurrences; `L1/astral-firmament-extensions.md:7` vs `:11`. *Contaminates:* Astral, Zodiac, Augur, Firmament. *Smallest fix:* one status pass over `strata/README.md` + the 121 lint-scanned headers to "IMPLEMENTED (0.1.0)", and add `Status` to the lint's required-marker set.

**R2 — Pinned packaging fields are wrong for the released artifact (high).** Evidence: D3 vs `package.json:6,82-91`. A consumer mirroring the documented pins installs a package whose real metadata differs. *Contaminates:* Astral, Firmament (build), Augur, Zodiac (install/provenance). *Smallest fix:* re-render the `packaging` interface/plan/case rows from `package.json`; add a lint rule diffing the documented dependency/toolchain tuple against `package.json`.

**R3 — A shipped guide points at a nonexistent FR-30 contract (high).** Evidence: `docs/guides/oracle-baseline.md:30`, `docs/guides/services.md:42` → `docs/guides/capability-bridge.md` (absent, not in the guides index). *Contaminates:* Astral, Firmament (FR-30 / bridge-port integrations). *Smallest fix:* restore `capability-bridge.md` from the Electron 0.5.1 FR-30 text, or delete both citations and re-point at the L2 `host-runtime`/`mcp-surface` clauses in one pass.

**R4 — The census lint is blind exactly where consumers read (high).** Evidence: `lint-report.md:13` scope vs `package.json:64`; the `channel-closed` case (D6); the unbuilt `src/shared/__contract__/*.fixture.json` class (D5). *Contaminates:* all four consumers — the guides are the only artifact they receive. *Smallest fix:* extend `strata/tools/docs-lint.mjs` to scan `docs/guides/**` + `README.md` with the refusal/LIMITS/cookie census and to fail on cited-path non-existence (mechanically catches D4/D5 too).

**R5 — No tracker, greens, register or archive (medium-high).** Evidence: §5 rows; `dispositions.md:9`; 83 unarchived review docs; `npm test` omits 60 self cases (D8). *Contaminates:* the suite's audit trail — a foundation whose DONE cannot be reconstructed independently. *Smallest fix:* create `docs/defects.md` + `docs/next-steps.md` + `docs/decisions.md` (index of D-01…D-44 with status), migrate the `dispositions.md` open row and this review's D1–D6 into them, add `archive/` to `.gitignore`, add `test:self` to `package.json`.

*Review record only. No source, spec or tracker file was modified in this pass.*
