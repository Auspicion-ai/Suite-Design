# Auspicion Suite → Tool-Project Issue Handoff

This is the issue-handoff document (AGENTS.md item 3): the finished catalogue
of requirement gaps / defects discovered while planning the suite or consuming
a tool's source. Each row is an issue candidate for the ORIGINAL project (the
tool's own adjacent folder). This repo does NOT fix a tool's source — the fix
shapes below are owned by the tool's project.

Full catalogue: `docs/defects.md` (this file is the handoff assembly; defects.md
is the living tracker). Where relevant, "consumer workaround" = what the suite
does today so the gap is not blocking.

---

## Round 1 — (no gaps yet)

The initial top-level architecture scaffold pass (2026-08-31) surfaced no tool
defects. The first handoff round will open when a tool's source is consumed
against its `docs/specs/*.md` contract.

## Round 2 — Incanter RAG-surface handoffs (2026-09-07, from Astrographer RAG research)

Two Incanter-repo change candidates surfaced during the Astrographer Advanced-RAG
research pass (Pass 8). Full catalogue: `docs/defects.md` GAP-1 and GAP-2.

| Gap | Owning project | Proposed fix shape | Source |
| --- | --- | --- | --- |
| **GAP-1 — Multi-Query Retrieval inside Incanter** | `../Incanter` | Add a multi-query mode to Incanter's `POST /v1/query` (variant count + region/node-kind scoping params, merged/deduped result) so Astrographer's `ragQuery` stays a single call. | `docs/research/multi-query-retrieval-research-notes.md` |
| **GAP-2 — Incanter three-way lexical fusion** | `../Incanter` | Add a BM25 lexical leg to Incanter's query fusion (graph-tension + vector → + lexical) for exact-match on `factKey`/`title`/`tags`; RRF or weighted three-way. | `docs/research/hybrid-search-research-notes.md` |

**Consumer workaround:** Astrographer's planned local BM25 `local` leg (over
`factKey`/`title`/`tags`) partially mitigates GAP-2 while Incanter's three-way
fusion is pending; GAP-1 has no in-place workaround and is a SHALL-not-block
until the Astrographer RAG pipeline spec pins its disposition.

## Round 3 — Solomon "assistant memory" surface handoff (2026-09-07, from agent-memory research)

| Gap | Owning project | Proposed fix shape | Source |
| --- | --- | --- | --- |
| **GAP-3 — Solomon `instanceTypes` "assistant memory" surface** | `../Solomon-Protocol` | Add `familiar` to Solomon's `instanceTypes` enum; pin the searchable surface as the facts table (primary) + profile summary (derived). | `docs/research/agent-memory-research-notes.md` |

**Note:** no Incanter/Astrographer change is required by this research —
Familiar's memory store stays distinct from the document store (MUST-2), so
vector search over memory is a local embedding store inside Familiar, not a
delegation to Astrographer/Incanter.

## Round 4 — Docs-as-product agent-facing reachability handoffs (2026-09-08, from docs-as-product research)

Three tool-repo change candidates surfaced during the docs-as-product research
pass (Pass 12). Full catalogue: `docs/defects.md` GAP-4, GAP-5, GAP-6.

| Gap | Owning project | Proposed fix shape | Source |
| --- | --- | --- | --- |
| **GAP-4 — Astrographer agent-facing reachability surface** | `../Astrographer` | Add a docs-as-product contract section to `docs/specs/astrographer.md` pinning the agent-facing reachability surface: `llms.txt`/`llms-full.txt` on the Astral-published wiki (edge #2), markdown-copyable rendering, and an MCP *resources* (read-docs) surface alongside the MCP *tools* (act) surface. | `docs/research/docs-as-product-research-notes.md` §3.1 |
| **GAP-5 — Astral llms.txt + markdown-copyable pages** | `../Astral` | Add `GET /llms.txt` + `GET /llms-full.txt` + `GET /<slug>.md` to the serving contract, derived from PUBLISHED units (via the existing Provident-SSR markdown-for-agents adapter); ensure the MCP surface returns hosted content in agent-consumable form. | `docs/research/docs-as-product-research-notes.md` §3.2 |
| **GAP-6 — Zodiac agent-facing reachability surface** | `../Zodiac` | Add a docs-as-product contract section to `docs/specs/zodiac.md` pinning the agent-facing reachability surface: `llms.txt`/`llms-full.txt` on Zodiac's own docs, markdown-copyable crawled data, and an MCP *resources* surface. | `docs/research/docs-as-product-research-notes.md` §3.3 |

**Note:** these are requirement gaps for PLANNED/IN-DEV tools — the reachability
surfaces are proposed spec changes, not source defects. The general-dev-process
refinements (doc-publish/CI gate, canonical `llms.txt`/`llms-full.txt` access
path, named docs-as-product owner, seeded doc feedback loop) are process
additions owned by THIS repo, not tool handoffs.

## Round 5 — Graph RAG traversal/summary handoffs (2026-09-08, from Graph RAG research)

Three graph-RAG-specific change candidates surfaced during the Graph RAG research
pass (Pass 13, "When Vectors aren't enough"). Full catalogue: `docs/defects.md`
GAP-7, GAP-8, GAP-9.

| Gap | Owning project | Proposed fix shape | Source |
| --- | --- | --- | --- |
| **GAP-7 — Astrographer RAG surface has no multi-hop / dynamic graph query mode** | `../Astrographer` (corrected 2026-09-08 by the proposal-review gate — was `../Incanter` + `../Astrographer`) | Add a multi-hop/traversal mode to Astrographer's `ragQuery`/`ragStream` (`astrographer.md` §4.3.2) that deterministically walks the `reference`→`fact` graph (hop-limited, `maxHops` 1–5, default 3), resolving through `FRESH`/`RESOLVED` and surfacing `BROKEN`/`STALE` (§4.2.3). **NOT an Incanter change** — Incanter's token-transition multigraph (`incanter.md` §4.4) does not hold the semantic `reference`→`fact` graph. Spec change to `astrographer.md` §4.3.2 (Unit A, slice A2). **HANDOFF EXECUTED (2026-09-08):** the Astrographer-relevant change docs were passed to the Astrographer project as `../Astrographer/docs/specs/unit-x-rag-provenance-traversal.md` (Unit X — RAG-surface provenance + multi-hop traversal, incl. the A1 result-level provenance + query audit log and the A2 multi-hop traversal + relationship filtering + parent-context) + an OPEN entry in `../Astrographer/docs/next-steps.md` (ready to delegate). | `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5 |
| **GAP-8 — Zodiac `mode: graph` is a static subgraph dump, not dynamic graph query generation** | `../Zodiac` | Add a query-driven graph traversal mode that generates a subgraph path from the query, not just a static target subgraph. Spec change to `zodiac.md` §4.3. | `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5 |
| **GAP-9 — No community-summary / wiki-level aggregation surface** | `../Astrographer` / `../Astral` | Add a scoped, lazy, local community-summary-style aggregation surface (wiki-level summary derived from the Provident graph, or a summary of PUBLISHED units on Astral). **PARKED** — gated on the reachability core (GAP-4/5/6) and tool implementation; the full hierarchical GraphRAG pipeline stays PARKED for D2 cost/latency. | `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5 |

**Note:** GAP-7 and GAP-8 are **spec changes** (they extend existing RAG
surfaces); GAP-9 is a **parked item** (a new surface, gated on implementation).
None duplicate GAP-1..GAP-6: GAP-1 is multi-query fan-out, GAP-2 is lexical
fusion, GAP-3 is Solomon assistant-memory, GAP-4/5/6 are docs-as-product
reachability — all distinct from the graph-RAG traversal/summary gaps above.

## Round 6 — Cross-project doc-drift handoffs (2026-12-27, from the nine-project doc review)

Nine read-only reviewers reconciled each project's documentation against its own
source tree after a full remote pull of the Auspicion-ai org repos and the
Provident/Preempt families. Synthesis:
`archive/reviews/2026-12-27-cross-project-doc-drift.md`. Full rows:
`docs/defects.md` GAP-17..GAP-30. GAP-17 (the suite registry itself — the
Provident-Node row, the 11 `PLANNED` re-grades, the path typo) has NO tool-repo
owner and landed in THIS repo on 2026-12-27. The queue below is the per-project
remainder, in the order the architect approved.

1. **Provident-Node** — GAP-20 (re-issue the pinned packaging block from the
   published manifest) then GAP-18 (the status/provenance layer over 464 source
   files). Sequenced first because four consumers build against these pins.
2. **Astral** — GAP-21 (restate the baseline as "green only after
   `npm run sync:provident-node`" and re-record the stale foundation pin) then
   GAP-22 (the joint `resolvePublicHostConfig` authority ruling with
   Provident-Node).
3. **Firmament** — GAP-23 (header-only amendment of the designated contract:
   status, the authority sentence pointing at `strata/L2/**`, §7 gaps relabelled
   RESOLVED with decision IDs, then the missing register and `*-greens.md`).
4. **Zodiac** — GAP-24 (retitle `docs/specs/zodiac.md` as the P3 draft, README
   pointer to `strata/`, an L2/L3 + registry row for the shipped 9th component).
5. **Zodiac**, answered by **Gnosis** — GAP-25 (the four one-directional
   divergences in `docs/gnosis-required-contract.md`; Gnosis owes one outbound
   "ADOPT §14.5 + §14.13–§14.16" row, Zodiac owes the re-pin pass).
6. **Gnosis** — GAP-26 (status line, a pointer index for the eight shipped
   families the canonical contract omits, and one comment edit per dangling
   citation site).
7. **Augur** — GAP-27 (an operating contract for the shipped binary, a D-16
   Tokio supersession row or a code change back, a GAP-10/11 tracker pass, and a
   skip-don't-pass rule for the env-gated Kafka test).
8. **Emerald** — GAP-28 (create the `docs/` governance shell, one contract per
   shipped unit, move root `HANDOFF.md` to `docs/`, land the missing dependency
   decision row).
9. **Runestone** — GAP-29 (commit the e2e/greens artifact the docs admit is
   missing, an explicit `unverified` verdict for absent live legs, the harness
   relocation decision row).
10. **Astrographer** — GAP-30 (two decision rows marking the modular split as
    the product and superseding the B-program/`strata` corpus, the generation
    banner in `docs/specs/module-feature-list.md`, the "declared 57 / shipped
    39" line).

**Note:** GAP-19 (a property/invariant register + `*-greens.md` per shipped unit)
is deliberately unsequenced — it recurs in Zodiac, Firmament, Astral, and Augur
and needs an architect ruling on whether it lands per project or as one
suite-wide gate leg. GAP-18's status-layer legs likewise repeat across the repos;
only the Provident-Node instance is sequenced above. Every count in this round is
a STATIC count from a read-only reviewer — no suite, build, or typecheck was run.

## Round 7 — Unified Design Guide handoffs (2026-12-28, from gate-2 `UNIFIED-DESIGN-GUIDE-001`)

Two handoff rows filed by the gate-2 spec unit `docs/specs/unified-design-guide.md`
(`UNIFIED-DESIGN-GUIDE-001`); both are recorded in `docs/defects.md` with observed /
reproduction / root cause / fix shape.

- **`../Provident-Electron` (+ twin `../Provident-Node`) — GAP-33 (SHOULD):** the
  foundation constructs no selection-anchored context-input primitive (`contextmenu`
  0 in `src/`, 2 comment-only hits in `tests/`). The guide's worked example ("select
  text → right-click → input change request") has no foundation support; the suite
  rule constrains the request shape, not a gesture, so nothing blocks on this.
  Fix shape: a declared selection-anchor binding + a prompt-in-place pane/stage node.
- **`../Emerald` — GAP-34 (MUST, unit E3):** Emerald exposes no MCP-readable
  review-state tool (the review entries are the four actions only; state lives in
  `pane-emerald-review`), while the suite contract (UDG-L15, UDR-12) requires the
  state readable per `reviewId` with `StagedAwaitingApproval {reviewId, expiresAt,
  queueDepth}` as the MCP-origin staging answer (Emerald's current
  `{status:'review-required', reviewId, highlights, targets}` is the pre-E3 shape).
  The decision stays GUI-only (`mcpExposed:false`); the read half is the gap.

**Note:** the gate-2 spec also records the deferred per-app units (U2–U9 suite-side
spec amendments, E1–E4 Emerald, A1 Astrographer, R1 Runestone conditional, F1/F2
foundation) in its §1.3/§7 and in `docs/pending.md` S2 — those are this repo's own
follow-on spec work, not handoffs. No tool source was touched by this pass.

## Round 8 — Gnosis per-wiki storage-size handoff (2026-12-28, from the `UNIFIED-DESIGN-GUIDE-001` archival-guardrail check)

- **`../Gnosis` — GAP-35 (SHOULD, feature request):** Gnosis exposes **no per-wiki (or total)
  storage-size read** — `getEngineStatus`'s `HealthReport` has no size field and the only
  size-adjacent per-wiki read is `ExportCounts {documents, facts, instances}` (counts, not bytes);
  the storage is a shared durable store (`relate` `Database` + `tantivy` lexical index) with
  `wiki_id` as a logical scope, so a wiki's disk footprint is not a file stat. Fix shape: a cheap
  local `getWikiStorageStats(wikiId)` (bytes + item counts) or a `storage: {totalBytes, wikis}`
  member on the status read, computed from the store's own accounting; the whole-store on-disk
  size is measurable by the host from the filesystem. The archival guardrail (UDG-C14) does not
  block on it — the mini-wiki is an app-local store the app can measure itself; per-wiki Gnosis
  bytes matter where archived content (or the app's facts) is Gnosis-backed. Full row:
  `docs/defects.md` GAP-35.

## Round 9 — Provident-Node settings-capability parity violation (2026-12-28, from the model-catalog-as-a-shared-module research)

- **`../Provident-Node` — GAP-36 (MUST, parity violation):** the Node host declares *contract-parity
  with provident-electron@0.7.0* but has **no `settings` capability key** (closed `CAPABILITY_KEYS`,
  `manifest.ts:128-144`; `exactKeys` fails closed at `:349`), **no settings door** on the
  `MainHalfCtx` (11 keys, `strata/L2/module-system/interface.md:63`), and **no L2 owner** for the
  settings frame/fill + bodyless named-handler behaviour (its own **F-24**,
  `strata/L1/reviews/cross-doc-harness.md:274-282` — the renderer settings surface exists but
  nothing feeds it). Provident-Electron's `capabilities.settings[]` section
  (`docs/guides/modules.md:163, 415-431`) is therefore unreachable on Node, so a **generic module
  has no operator-origin settings home there** and its only UI is app-origin panes — non-conformant
  for endpoint/credential config. Fix shape in `docs/defects.md` GAP-36 (add the `settings`
  capability key; declare frame/fill + bodyless handler resolution and the settings door; wire the
  existing renderer surface; add `SL-01`/`SL-10` parity cases).
  - **RESOLVED 2026-12-28 — repaired by `../Provident-Node` (decision `D-11`, unit
    `gap-36-settings-capability`, six subdivisions closed, batteries green, exit walkthrough run 7
    PASS):** `settings` is now in the closed `CAPABILITY_KEYS` (15 → 16); the host-composed
    `SettingsSectionProducer` (`src/browser/runtime/surfaces/settings-section.ts`) renders the
    frames, fills the pinned region through the existing render door, resolves bodyless named
    handlers and keeps the agent out (`src/host/mcp/backend/closed-out.ts`); `docs/guides/settings.md`
    ships the consumer contract. No ctx key was added (`MainHalfCtx` 11 / `ClientHalfCtx` 12,
    `D-11`) and there is no value store — the module keeps its own store.

## Round 10 — Centralized Model/Provider Catalog handoffs (2026-12-28, from gate-2 `U-CAT-1` / `MODEL-CATALOG-001`)

Five handoff rows filed by the gate-2 prose unit `docs/specs/unified-design-guide.md`
(`UNIFIED-DESIGN-GUIDE-001`, amended by `MODEL-CATALOG-001`); every row is recorded in
`docs/defects.md` with observed / reproduction / suspected root cause / proposed fix shape.

- **`../Provident-Electron` — GAP-37 (MUST; units `CAT-F-E1a`, `CAT-F-E1b`):** no **generic
  model-provider credential door** (`setProviderSecret` is OIDC/OAuth2-only,
  `src/main/auth/service.ts:198-223, 461-491`; the only model-shaped path is a service
  `auth.secretRef` whose value no panel accepts), no **shared vault root** (the vault file is
  per packaged app-name `userData`; the passphrase arm is the only app-independent arm), `seal`
  has **no lock and no generation** (`src/main/auth/vault.ts:175-190, 204-219` — lost updates
  across app processes), and the service door has **no DNS pin**
  (`src/main/modules/service-lifecycle.ts:600-680` — origin-equality only; Provident-Node does pin).
  Fix shape: `sealCredential`/`clearCredential`/`credentialSealed` beside `setProviderSecret`
  (same admin gate + audit, act kinds `credential.seal`/`credential.clear`, value ≤ 4096, key
  grammar — the **convergent** refs `host:operator/<alias>` / `host:store/<storeId>` (GAP-40 closed 2026-12-29; the Electron key migration is this unit's half) — and `credential-alias-invalid` until then
  refusal, the isolated panel section, the alias-map file) and **the DNS pin** (user decision
  12); `--provident-shared-root` / `PROVIDENT_SHARED_ROOT` (not `--provident-user-data`), the
  passphrase arm forced for the shared vault, an advisory lock + monotonic generation +
  `vault-conflict`, and the opt-in boot-env passphrase.
- **`../Provident-Node` — GAP-38 (MUST; unit `CAT-F-N1`):** no vault-backed **`secretResolver`
  composition** in `compose.ts` (wired in tests only), no **ownership rule** for a
  module-originated `host:operator/*` resolve (`callerOwnsRef` refuses a principal-less module
  caller, `src/host/auth/vault/index.ts:81-101`), and the **passphrase-file adapter has no lock
  or generation** (`passphrase.ts:116-122`). Fix shape: compose the vault-backed resolver; the
  bounded ownership rule (an operator-approved `host:operator/*` ref resolves only for a
  module-originated host-injected service call, the module name recorded as the requesting
  subject; the rest of `callerOwnsRef` unchanged); the host-level shared root
  `<hostRoot>/provider-credentials/` (0700, outside every per-profile root) + `vault.key` (0600)
  or an operator-typed per-boot passphrase; the lock + generation + `vault-conflict`; the
  operator-origin panel section via the shipped `settings` capability; confirm the "OS keyring"
  wording. **GAP-36 is closed and is not reopened by this row.**
- **`../Astrographer` — GAP-39 (MUST; a migration, not just a rename):** `Astrographer/package.json:2`
  is still `"name": "provident-electron"` — Electron derives `userData` from the package name, so
  two suite apps on one OS account would collide in one `userData` (vault files, operator record,
  `provident-services.json`, profile, content store), and the per-host credential vault assumes
  distinct packaged names per fork. Fix shape: rename the package + the packaging identity
  (AUMID / `.desktop` / bundle id) and ship a `userData` migration (move/copy on first boot,
  log it, never delete the old directory). A **precondition** for Astrographer's catalog units
  (`U2 → U5 → A1`), not a v1 blocker; filed 2026-12-28 (independent of the catalog's go-ahead).
- **`../Provident-Node` + twin `../Provident-Electron` — GAP-40 (MUST; parity violation):** the
  **vault key/ref addressing grammar differs between the hosts** — Electron accepts free-form
  colon keys (`provider:<id>:secret`, `refresh:<id>`, `control:<kid>`, `service:<x>`), Node
  enforces `^(module|provider|host):([a-z][a-z0-9-]{0,63})/([A-Za-z0-9._-]{1,128})$` plus a
  prototype-segment refusal (`src/host/auth/vault/index.ts:30-31, 32, 55-63`), so an Electron key
  is not a legal Node ref and a Runestone alias (`vault:mp-anthropic`) is legal on neither. The
  catalog carries **one alias grammar** plus a **per-host key spelling** and an operator-owned
  alias map — a workaround, not parity. Fix shape: one shared vault-ref grammar (with a documented
  one-time migration for Electron's existing keys) **or** a dated parity exception with a
  migration table; add a cross-host naming parity battery. Not a blocker for the catalog's gate 2.
  - **RESOLVED 2026-12-29 — `../Provident-Node` (`D-12`, unit `gap-40-vault-ref-grammar`), published as
    `provident-webhost@0.1.2`:** one shared vault-ref grammar (`shared/grammar/vault-ref.ts`; one
    source, two doors, one refusal) + the **Electron twin migration table** published (the Electron
    migration mechanism/atomicity/durability is GAP-37's half). The catalog's convergent alias
    spelling is `host:operator/<alias>` on both hosts.
- **`../Runestone` — alias→key mapping + `CredentialMissing` propagation (units `CAT-A-R1a`,
  `CAT-A-R1b`; **U9 landed 2026-12-28 — `CAT-A-R1a` unblocked**):** the app keeps its own alias spelling in
  its registry (`vault:mp-anthropic`, `tests/mp/helpers.ts:364`) and **maps it to a catalog
  alias** — the catalog alias grammar admits neither `:` nor `_`; `CredentialMissing` /
  `CredentialInvalid` (`strata/L2/model-provider/interface.md:404-405`) stay **internal** and
  propagate as the one caller-visible refusal
  `ModelTierUnavailable {reason:'no-provider-configured'}`; the MP main half's secret-returning
  credential door is **replaced by the host-injected-header seam** (the adapter holds no secret;
  the app's own endpoint-approval + DNS-pin check runs before it calls); bump
  `foundation.hostRange` (`^0.5.0` → `>=0.7.0`, 118 files) and bundle the corpus delta.

**Note:** the catalog package itself (`@auspicion/provident-model-catalog`, units `CAT-M1..M4`) is a
**new repo**, not a handoff — a new §4 component-registry row. The remaining deferred units
(`CAT-A-E1` Emerald — blocked on E2 + U4 + GAP-28 + a `>=0.7.0` bump; **U9 landed** `docs/specs/runestone.md`;
unfunded `CAT-F4` and `CAT-ALT`) are this repo's own follow-on work or parked decisions
(`docs/pending.md` D18/D19), not handoffs. No tool source was touched by this pass.

## Round 11 — the catalog landing: GAP-41 and GAP-42 (2026-12-29)

- **`../Provident-Electron` — GAP-42 (MUST; owned by the host): the settings control's bodyless handler resolution.**
  `docs/guides/modules.md` §4 (D-505/D-507) documents `ctx.action(name, fn)` for a settings control's bodyless
  handler, but `MainHalfCtx` (`src/shared/module-contract.ts`) at **0.7.0** has **no `action` member**. A module
  authoring a settings section with bodyless named controls has no documented way to register the handlers.
  Fix shape: add the `action` member to `MainHalfCtx` (or document the actual handler-resolution path) and pin it
  with a host test. The catalog module pins the section **content** only (the four bodyless controls, the
  `settings-*` ids) and leaves the plumbing to the host; the module-side seam is `invokeSettingsAction`.
  Not a blocker (the read alias and the operator actions work through the store).

- **`../Provident-Node` + twin `../Provident-Electron` — GAP-41 (the host-grammar gaps the package adapted around).**
  The Node host's `validateExports` admits only `{addresses, storageRoots}` (so no `exports: {allowed, digest}`)
  and the Electron `ModuleCapabilities` has no `events` member (so no `capabilities.events`). The catalog module
  carries **no `exports` datum** on Node (the read rides `eventSubscriptions: ['module:model-catalog.projection']`)
  and **no `capabilities.events`** on Electron (the projection is emitted at runtime). Optional host follow-up
  (recorded, not owed): a typed read-only data export / an event-declaration capability.


## Handoff mechanics

- The owning project receives these as issues (symptom / reproduction / root
  cause / proposed fix shape above). File them against the tool's own tracker.
- None of these require a behavior change in THIS repo to unblock; the consumer
  workarounds are in place.
- Environment-only findings and top-level architecture questions are NOT tool
  defects — they are recorded in `docs/decisions.md` / `docs/pending.md` for
  this repo's own maintenance.
