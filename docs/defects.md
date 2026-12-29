# Auspicion Suite — Active Defect / Requirement-Gap List

Maintained by the document-archival loop (AGENTS.md item 2). This is the
implementation-test catalogue: defects and requirement gaps discovered while
planning the suite or consuming a tool's source. Open gaps on top; RESOLVED
rows (with their dispositions) below. THIS PROJECT DOES NOT FIX A TOOL'S
SOURCE — every row is a handoff candidate to the owning project (see
`docs/HANDOFF.md`).

Naming: `GAP-<n>` — a requirement gap, documentation gap, or missing
convenience for an integration. Observed symptom → reproduction → suspected
root cause → proposed fix shape (owned by the tool's own repo).

## OPEN

- **GAP-1 — Multi-Query Retrieval belongs inside the engine (Gnosis).**
  Astrographer's `rag_query`/`rag_stream` (spec §4.3.2) should stay a single
  call; fanning out N query variants is an engine-side query-time behavior, not
  an Astrographer HTTP loop. **RE-POINTED 2026-09-08 to Gnosis** (the production
  engine; Incanter is ARCHIVED as a prototype — decision GNOSIS-ENGINE).
  - **Observed:** Astrographer's RAG research (Pass 8) recommends Multi-Query
    Retrieval as SHOULD HAVE, with region/node-kind-scoped variants and exact
    merge by stable node/document id.
  - **Reproduction / requirement:** the Astrographer client should issue one
    `ragQuery`, not an N× HTTP loop; Gnosis should expose the variant fan-out as
    an engine-side capability.
  - **Suspected root cause:** the engine's query surface has no multi-query mode.
  - **Proposed fix shape (owned by Gnosis):** add a multi-query mode to Gnosis's
    query surface (variant count + scoping params), returning the merged/deduped
    result. Astrographer's `ragQuery` then passes the params through unchanged.
    Pinned in `docs/specs/gnosis.md` §4.5 (the multi-query merge).
  - **Consumer workaround:** none in place yet — the Astrographer RAG pipeline
    spec (next unit) will pin the handoff; until Gnosis lands it, this stays a
    SHALL-not-block gap.
  - **Source:** `docs/research/multi-query-retrieval-research-notes.md`.

- **GAP-2 — Three-way lexical fusion (BM25 + vector + graph).**
  The engine's query surface fuses graph + vector; the lexical (BM25) leg is
  missing, so exact-match on `factKey`/`title`/`tags` is not available through
  the engine. **RE-POINTED 2026-09-08 to Gnosis** (the production engine; the
  Incanter-repo framing is MOOT — Incanter is ARCHIVED as a prototype, decision
  GNOSIS-ENGINE).
  - **Observed:** Pass 8 research identifies exact-match fact-key retrieval as
    a narrow MUST HAVE for the single-source-of-truth model.
  - **Reproduction / requirement:** a query for a specific `factKey` should
    surface that fact node exactly, not only by embedding similarity.
  - **Suspected root cause:** the engine's hybrid is graph + vector only.
  - **Proposed fix shape (owned by Gnosis):** add a lexical (BM25) leg to Gnosis's
    `hybrid` query mode (RRF three-way fusion). Pinned in `docs/specs/gnosis.md`
    §4.5 (the lexical leg + RRF fusion).
  - **Consumer workaround (in place / planned):** Astrographer-side local BM25
    index over `factKey`/`title`/`tags` (SHOULD HAVE, `local` source) —
    partially mitigates while Gnosis's three-way fusion is pending.
  - **Source:** `docs/research/hybrid-search-research-notes.md`.

- **GAP-3 — Solomon `instanceTypes` "assistant memory" surface (F7) needs pinning.**
  F7 pins "assistant memory" as a searchable instance type (MUST-5, decision
  FAMILIAR-SOLOMON-CONTRACT-CHANGE), but the searchable surface is unspecified.
  The agent-memory research (Pass 10) clarifies it: the facts table (primary) +
  the profile summary (derived).
  - **Observed:** `solomon_search` with `instanceTypes: ['familiar']` must return
    discrete facts (and the derived profile summary) as result items.
  - **Reproduction / requirement:** Solomon's `instanceTypes` enum is
    `zodiac|astral|astrographer` (`solomon.md` §4.2/§4.5.1/FS-6); `familiar` is
    not yet added, and the searchable surface is unpinned.
  - **Suspected root cause:** the F7 contract change is pinned, but the
    searchable surface of "assistant memory" is not.
  - **Proposed fix shape (owned by Solomon):** add `familiar` to the
    `instanceTypes` enum; pin the searchable surface as the facts table
    (primary) + profile summary (derived).
  - **Consumer workaround:** none in place yet — the F7 contract change is
    already pinned in `docs/decisions.md` (FAMILIAR-SOLOMON-CONTRACT-CHANGE) and
    `docs/pending.md` S1; this GAP pins the searchable surface.
  - **Source:** `docs/research/agent-memory-research-notes.md` §3.6.

- **GAP-4 — Astrographer has no agent-facing reachability surface (llms.txt/llms-full.txt + MCP resources).**
  The docs-as-product research (Pass 12) recommends that the Astral-published
  wiki (edge #2) expose `llms.txt`/`llms-full.txt` and markdown-copyable pages,
  and that the MCP surface include a *resources* (read-docs) half alongside the
  *tools* (act) half, so the agent loop (find → read → act) is complete.
  - **Observed:** `docs/specs/astrographer.md` §4.5.1 pins an MCP *tool* set but
    no MCP *resources* surface; the Astral-published wiki has no `llms.txt`/
    `llms-full.txt` contract.
  - **Reproduction / requirement:** an agent should be able to find (llms.txt),
    read (markdown-copyable pages / MCP resources), and act (MCP tools) on
    Astrographer's published documentation.
  - **Suspected root cause:** the docs-as-product reachability principle is not
    yet encoded in the Astrographer contract.
  - **Proposed fix shape (owned by Astrographer):** add a docs-as-product
    contract section to `docs/specs/astrographer.md` pinning the agent-facing
    reachability surface (llms.txt/llms-full.txt on the Astral-published wiki,
    markdown-copyable rendering, MCP resources surface).
  - **Consumer workaround:** none in place yet — the tool is PLANNED/IN DEV; the
    reachability surface is a proposed spec change (Pass 12).
  - **Source:** `docs/research/docs-as-product-research-notes.md` §3.1.

- **GAP-5 — Astral has no llms.txt/llms-full.txt + markdown-copyable pages in its serving contract.**
  The docs-as-product research (Pass 12) recommends that Astral serve
  `GET /llms.txt` + `GET /llms-full.txt` and markdown-copyable pages
  (`GET /<slug>.md`) via the existing Provident-SSR markdown-for-agents adapter,
  and that the MCP surface return hosted content in agent-consumable form.
  - **Observed:** `docs/specs/astral.md` §4.1 pins serving at `GET /<slug>` but
    no markdown/llms.txt surface; the minimal serving contract
    (`astral-mvp-design.md` §5.4) defers SEO but does not cover agent reachability.
  - **Reproduction / requirement:** an agent should be able to discover and read
    Astral's PUBLISHED units as clean markdown (llms.txt index + markdown pages).
  - **Suspected root cause:** the docs-as-product reachability principle is not
    yet encoded in the Astral serving contract.
  - **Proposed fix shape (owned by Astral):** add `GET /llms.txt` +
    `GET /llms-full.txt` + `GET /<slug>.md` to the serving contract, derived from
    PUBLISHED units; ensure the MCP surface returns hosted content in
    agent-consumable form.
  - **Consumer workaround:** none in place yet — the tool is PLANNED; the
    reachability surface is a proposed spec change (Pass 12).
  - **Source:** `docs/research/docs-as-product-research-notes.md` §3.2.

- **GAP-6 — Zodiac has no agent-facing reachability surface on its own docs, and no markdown-copyable crawled data.**
  The docs-as-product research (Pass 12) recommends that Zodiac's own docs
  (API, MCP surface, RAG store schema) expose `llms.txt`/`llms-full.txt`, and
  that the RAG store return crawled data as clean markdown so an agent can act
  on it directly.
  - **Observed:** `docs/specs/zodiac.md` §4.5 pins a PROVISIONAL MCP *tool* set
    but no MCP *resources* surface; the RAG store returns `snippet` results, not
    markdown documents.
  - **Reproduction / requirement:** an agent should be able to discover Zodiac's
    service (llms.txt) and act on a clean, self-contained markdown document
    rather than a raw crawl.
  - **Suspected root cause:** the docs-as-product reachability principle is not
    yet encoded in the Zodiac contract.
  - **Proposed fix shape (owned by Zodiac):** add a docs-as-product contract
    section to `docs/specs/zodiac.md` pinning the agent-facing reachability
    surface (llms.txt/llms-full.txt on Zodiac's own docs, markdown-copyable
    crawled data, MCP resources surface).
  - **Consumer workaround:** none in place yet — the tool is PLANNED; the
    reachability surface is a proposed spec change (Pass 12).
  - **Source:** `docs/research/docs-as-product-research-notes.md` §3.3.

- **GAP-7 — Astrographer RAG surface has no multi-hop / dynamic graph query mode.**
  The Graph RAG research (Pass 13) identifies the talk's "multi-hop questions"
  and "dynamic graph query generation" as unrepresented in `ragQuery`/
  `ragStream` (`astrographer.md` §4.3.2), which return flat top-K results. The
  Provident graph (nodes + edges) is stored but the RAG surface does not
  traverse edges.
  - **Observed:** `ragQuery`/`ragStream` (§4.3.2) return `{documentId, nodeId,
    score, snippet}` flat results; no edge-traversal or multi-hop path mode.
  - **Reproduction / requirement:** a multi-hop question (e.g. "which documents
    reference fact X, and what do they say about it") should traverse the
    `reference`→`fact` graph, not just return top-K by similarity.
  - **Suspected root cause:** the RAG surface is a flat top-K client contract;
    graph traversal is not a retrieval capability.
  - **Proposed fix shape (owned by Astrographer — corrected 2026-09-08 by the
    proposal-review gate):** add a multi-hop/traversal mode to Astrographer's
    `ragQuery`/`ragStream` (§4.3.2) that deterministically walks the
    `reference`→`fact` graph (hop-limited, `maxHops` 1–5, default 3), resolving
    through `FRESH`/`RESOLVED` and surfacing `BROKEN`/`STALE` (§4.2.3). **NOT an
    Incanter change** — Incanter's graph is a token-transition multigraph
    (`incanter.md` §4.4), not the semantic `reference`→`fact` graph; the
    semantic relationship layer lives in Astrographer/Zodiac. **Spec change**
    to `astrographer.md` §4.3.2 (landed as Unit A, slice A2).
  - **Consumer workaround:** none in place yet — the traversal mode is a spec
    change (Pass 13, Unit A2).
  - **Source:** `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5.

- **GAP-8 — Zodiac `mode: graph` is a static subgraph dump, not dynamic graph query generation.**
  The Graph RAG research (Pass 13) identifies the talk's "dynamic graph query
  generation" as unrepresented; `mode: graph` (`zodiac.md` §4.3.2) returns the
  pre-graphed subgraph for the target, with no query-generated traversal or
  multi-hop path over the crawled graph.
  - **Observed:** `mode: graph` returns a static target subgraph; no query-driven
    traversal mode.
  - **Reproduction / requirement:** a query should be able to generate a subgraph
    path from the query, not just dump the target's pre-graphed subgraph.
  - **Suspected root cause:** the query-reply surface (§4.3) has no
    query-generated traversal mode.
  - **Proposed fix shape (owned by Zodiac):** add a query-driven graph traversal
    mode that generates a subgraph path from the query. **Spec change** to
    `zodiac.md` §4.3.
  - **Consumer workaround:** none in place yet — the tool is PLANNED; the
    traversal mode is a proposed spec change (Pass 13).
  - **Source:** `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5.

- **GAP-9 — No community-summary / wiki-level aggregation surface.**
  The Graph RAG research (Pass 13) identifies the talk's "community summaries"
  as having no contract element in Astrographer or Astral. `getConsistencyReport`
  (`astrographer.md` §4.2.3) is per-reference; there is no wiki-level or
  document-cluster summary.
  - **Observed:** no global/theme query mode in `ragQuery`/`ragStream` (§4.3.2);
    no wiki-level summary surface on Astral.
  - **Reproduction / requirement:** a global/theme question (e.g. "summarize the
    main themes of this wiki") should be answerable without a full vector scan.
  - **Suspected root cause:** community summarization is not a contract element.
  - **Proposed fix shape (owned by Astrographer/Astral):** add a scoped, lazy,
    local community-summary-style aggregation surface (e.g. a wiki-level summary
    derived from the Provident graph, or a summary of PUBLISHED units on Astral).
    The full hierarchical GraphRAG pipeline stays PARKED for D2 cost/latency.
  - **Consumer workaround:** none in place yet — **PARKED**, gated on the
    reachability core (GAP-4/5/6) and tool implementation.
  - **Source:** `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5.

_Below: PBT/test-infrastructure handoff candidates (Pass 15, 2026-09-09). These are
distinct from the RAG/reachability GAP-1..GAP-9 — they are property-based-testing
gaps surfaced by the property-based-testing/Bombadil research. Source:
`docs/research/2026-09-09-bombadil-pbt-research-notes.md` §5. This planning-only
repo patches no tool source; each row is a handoff to the owning project._

- **GAP-10 — No live-browser PBT harness in the Provident-Electron Layer-1 base.**
  The shared Playwright `electron.launch` + fast-check harness (the
  `launchApp(seed)` fixture, `mainProcess.evaluate` extractor, renderer
  invariants, the D4 parity command set) is **not present** in the Layer-1
  template (which every below Electron app inherits).
  - **Observed:** no `launchApp(seed)`, no `mainProcess.evaluate` extractor, no
    renderer-invariant checks in the Provident-Electron base.
  - **Proposed fix shape (owned by Provident-Electron):** embed the shared
    harness into the Layer-1 base once so Astrographer and every future shell
    inherit it. **MUST** (highest-leverage retrofit in the suite). Research:
    `04-electron-testing`, `06-suite-application`.

- **GAP-11 — Astrographer has no property suite over its own invariants/temporal surfaces.**
  The consistency invariant (§4.2.3), publish gate, delete integrity, reference
  resolution (FRESH/STALE/RESOLVED/BROKEN), `ragStream` settle, engine-connection
  state machine, and multi-hop termination have **no PBT expression**. As IN
  DEVELOPMENT this is the earliest bake-in window of the MUST set.
  - **Proposed fix shape (owned by Astrographer):** an invariant + temporal
    property suite over the §4.2/§4.3 contract elements. **MUST.** Research:
    `06-suite-application`.

- **GAP-12 — No shared `provident-graph/1` idempotency property suite.**
  The `(unitId, revision, contentHash)` contract (decision GRAPH-PUSH-FORMAT)
  spans Astrographer push (§4.4.2), Astral ingest (§4.2), and Emerald export
  (§4.2), but no single PBT suite validates it across producers/consumers.
  - **Proposed fix shape (owned jointly — Astrographer/Astral/Emerald, Astral as
    the purest target):** one idempotency property suite (no-op on repeat,
    update on new hash, reject-on-stale, content-hash integrity, schema
    mismatch) validated once; every future producer inherits it (D3). **MUST.**

- **GAP-13 — No D4 MCP-GUI parity property harness.**
  The D4 non-negotiable (GUI + MCP feature parity, security carve-out GUI-only)
  has no continuously-checkable PBT expression on any GUI-bearing tool.
  - **Proposed fix shape (owned across Astrographer/Astral/Emerald; designed once
    at Provident-Electron):** model the reference state once, drive the live GUI
    and the live MCP endpoint from the same model, assert state agreement with
    no uncaught errors; assert the D4-CARVEOUT-SCOPE security set negatively.
    **MUST** — the single highest-value application of the live-browser harness.

- **GAP-14 — Astral has no hosted-unit state machine + serving + slug-uniqueness property suite.**
  PLANNED → bake in at first implementation. The unit state machine (§4.3),
  serving invariant (§4.1), and slug uniqueness (§4.3/§6.4) have no PBT
  encoding; Astral is the **purest PBT target** in the suite.
  - **Proposed fix shape (owned by Astral):** a model-based suite over the
    hosted-unit state machine + serving + slug uniqueness, plus the shared
    idempotency suite. **MUST.**

- **GAP-15 — Emerald has no project state machine + preview↔export agreement + graph-push idempotency suite.**
  PLANNED → bake in. "What you preview is what you export" is a universal
  invariant; project transition legality (§4.1) is a state-machine property;
  export idempotency ties to the shared suite. The Cordis gate (§4.3) is a
  negative invariant while CLOSED.
  - **Proposed fix shape (owned by Emerald):** the project state-machine +
    preview/export agreement + export-idempotency suite; plugin-customization
    portion **PARKED** behind EMERALD-CORDIS-GATE. **MUST (core) / PARKED (plugin).**

- **GAP-16 — No shared design-invariant layer over the Provident UI base; Bombadil license unpinned.**
  The suite has no cross-app design-invariant layer (token contrast/schema,
  component a11y, state legality, temporal timing) over the shared Provident UI —
  only the standalone `docs/specs/linkedin-banner.md` pilot. Bombadil's license
  is ambiguous across sources (earlier AGPL references vs current MIT metadata).
  - **Proposed fix shape (owned by the Provident design system / decision gate):**
    a shared design-invariant layer (fast-check + axe-core over generated states
    + contrast-matrix/Loki/Style Dictionary/stylelint; prefer Loki over Percy for
    D2); pin the Bombadil license in `docs/decisions.md` if Bombadil is adopted.
    **SHOULD.**

### GAP-17..GAP-30 — cross-project documentation-vs-implementation drift (filed 2026-12-27)

Filed from a nine-project read-only reconciliation review run after a full
remote pull. Synthesis: `archive/reviews/2026-12-27-cross-project-doc-drift.md`.
All counts below are STATIC counts taken by reviewers who were barred from
running any suite; no "green" claim in this block has been executed.

- **GAP-17 — The suite registry is blind to Provident-Node and stale on 11 rows.**
  - **Observed:** `docs/architecture-overview.md` §4 and `docs/integration-matrix.md`
    contain **zero** mentions of `Provident-Node` — the foundation project (464–722
    source files, published 0.1.0) that Astral, Firmament, Zodiac and Augur all
    consume — while 11 registry rows still read `PLANNED` for projects that now
    ship source and tests (Astral, Augur, Emerald, Firmament, Zodiac, Gnosis). Both
    files also carry the literal path typo `/media/ryanr/Shared Files1/Projects/`.
  - **Reproduction:** grep the two registry files for `Provident-Node`; compare each
    `PLANNED` row against that project's `src/` + `tests/`.
  - **Suspected root cause:** the registry was last reconciled in the 2026-09 planning
    passes; the 2026-10..12 implementation wave in the tool repos never fed back here.
  - **Proposed fix shape (owned by this repo):** add the Provident-Node row, re-grade
    every `PLANNED` row against shipped evidence, fix the path typo. **MUST.**
  - **RESOLVED 2026-12-27** (architect go-ahead; this repo, doc-only): added the
    **Provident-Node** (EXISTING) and **Runestone** (IN DEVELOPMENT) rows to §4 and to
    the integration matrix's §3.1, plus the missing **Gnosis** row there; re-graded
    Astral/Emerald/Firmament/Zodiac/Augur on static evidence and re-filed them into
    §4.2; set Incanter to ARCHIVED in the matrix; fixed the `Shared Files1` typo at
    `architecture-overview.md:41,117`; brought §5 layering into agreement (§5.1
    Provident-Node, §5.2 Runestone + Gnosis, no "(planned)" on the five shipped apps);
    appended `docs/HANDOFF.md` Round 6 with the ordered handoff queue. `relate` was
    checked and declined as not a suite project. Evidence: the static counts are
    recorded in `docs/next-steps.md` Pass 17.

- **GAP-18 — "Plan-only" status layers survive implementation, and the trackers sit
  outside every deterministic gate.**
  - **Observed:** the same failure recurs in six projects — Provident-Node (67
    `PLAN ONLY` headers over 464 source files), Firmament (`strata` `PLAN ONLY` over
    169; `docs/specs/firmament.md` "no code, no tests"), Zodiac
    (`contracts.json` `P1.status="in-design"` over 278), Augur (33 corpus status
    headers describing a pre-code broker), Gnosis (`gnosis.md` `DRAFT … 2026-09-08 …
    no code, no tests`), Astral (`README` 298 tests / units A–D against 752 cases /
    units A–N). Each project's lint passes because it scans only the corpus it
    generated (`docs-lint.mjs` covers `strata/L1|L2` only; Zodiac's generator stamps
    the stale status and then lints it clean).
  - **Reproduction:** read any project's designated contract for its status line, then
    count `src/` files.
  - **Suspected root cause:** status is authored inside the frozen corpus and never
    re-issued at implementation time; nothing checks the entry points against code.
  - **Proposed fix shape (owned by each tool repo; suite-level rule here):** a
    doc-only→implemented transition row in the decision record, a status-line
    amendment at the top of the designated contract, and one gate leg that fails when
    a contract's status block contradicts the presence of `src/`. **MUST.**
  - **PARTIALLY RESOLVED 2026-12-27 — Provident-Node only.** 101 status headers across
    `strata/L1+…L2/**` re-stamped `IMPLEMENTED (published provident-webhost@0.1.0,
    2026-12-26)`, the 6 layer-field `plan only` phrases stripped, the corpus index
    header (`strata/README.md:3`) and the public entry point (`README.md`) given the
    authority sentence (`strata/L2/**` is the authority for internals), and the
    `PROVIDENT-WEBHOST-0.1.0-PUBLICATION` decision row landed in `docs/decisions.md`.
    A/B-verified gate-neutral: the corpus lint reports `errors=0, warnings=268,
    cases=1026` before and after. **11 section-scoped `PLAN ONLY` prose sentences were
    deliberately NOT flipped** (`strata/L2/packaging/detailed-plan.md:143,219`,
    `packaging/integration-cases.md:69`, `packaging/L3/{design,attack-surface,unit-tests}.md`,
    `host-runtime/detailed-plan.md:225`, `content-store/interface.md:86`,
    `security-auth/detailed-plan.md:406`, `implementation-plan.md:89`) — rewriting a
    scope claim is a decision, not a token swap, so they are handed back. Still open in
    **Zodiac, Augur, Gnosis, Emerald and Runestone** — the gate-leg half of the fix is
    unbuilt everywhere. Firmament's corpus was re-stamped in the same pass family
    (commit `068837b`, 60 headers, recorded as `docs/pending.md` D12 → RESOLVED).

- **GAP-19 — No property/invariant register and no `*-greens.md` for most shipped code.**
  - **Observed:** zero IM/SM/TP register in Zodiac, Firmament, Astral and Augur; no
    `*-greens.md` for Firmament's nine units, for Augur, or for Astral A–N. Under the
    suite's own AGENTS.md gates 1, 2, 5 and 11, every "unit matches contract" claim in
    those projects is self-attested.
  - **Reproduction:** glob `**/*greens*.md` and grep for `IM-`/`SM-`/`TP-` register rows
    in each repo.
  - **Suspected root cause:** the tool repos adopted specs but not the gate topology;
    their AGENTS.md is design-phase-only (Firmament, Emerald) and has no
    implementation gate.
  - **Proposed fix shape (owned by each tool repo):** one register and one greens
    artifact per shipped unit, folded into the existing §6 fail-state table rather than
    a new document. **MUST.**

- **GAP-20 — Provident-Node's pinned packaging contradicts the published artifact.**
  - **Observed:** the corpus documents dependencies
    `@auspicion/provident-storeroom-js-wasm` + `@modelcontextprotocol/sdk` and
    toolchain `typescript ^5.5.0` / `@types/node ^26.6.2` / `AGPL-3.0`; the actual
    `package.json` has `provident-ssr` + `provident-storeroom`, `typescript ^7.1.2`,
    `AGPL-3.0-only`. Four consumers build against these pins.
  - **Reproduction:** diff the pinned dependency block in `strata/` against
    `package.json:82-91` and the `LICENSE` header.
  - **Suspected root cause:** packaging changed during the release; the corpus was
    never re-issued because the pin block is treated as design, not as a released
    manifest.
  - **Proposed fix shape (owned by Provident-Node):** re-issue the pin block from the
    published manifest and add a lint leg that fails when a pinned dependency, version
    or licence string disagrees with `package.json` / `LICENSE`. **MUST.**
  - **RESOLVED 2026-12-27** (doc-only pass, 13 edits across the four
    `strata/L2/packaging/**` files): licence `AGPL-3.0` → `AGPL-3.0-only` (5 sites);
    the two phantom dependencies removed from the dependency lists; dev pins corrected to
    `typescript ^7.1.2`, `@types/node ^24.0.0`, `playwright ^1.66.1`, `vitest ^5.1.2`
    (and `esbuild ^0.28.2` dropped from the devDeps list — it is an optional peer
    `>=0.28.0`); the dependency summary line re-worded to
    `provident-ssr+provident-storeroom`. Suites-level record:
    `docs/decisions.md` `PROVIDENT-WEBHOST-0.1.0-PUBLICATION`. The **lint leg** half is
    NOT done (see GAP-32, which blocks the lint from running at all here).

- **GAP-21 — Astral's adoption layer cannot load on a clean checkout, and its
  foundation pin is stale.**
  - **Observed:** `src/adoption/index.ts` imports the sibling package and `tsconfig`
    typechecks it, but `node_modules/provident-node` is absent in-tree, so HANDOVER's
    "781/781 clean trio" is unreachable as checked out. The pin is partial: 128/129
    numeric limits match and all 18 adopted exports exist, but `contentStore.quotaPolicy`
    is missing, the package is `provident-webhost@0.1.0` not `provident-node`, the pin
    names commit `decd1f5` against actual `main 9e4ef63`, imports target `dist/*.js`
    against a `*.mjs` release layout, and `provident-ssr` is pinned `^0.2.1` against
    actual `^0.8.1`.
  - **Reproduction:** fresh clone, `npm test`; then diff the pin against
    `../Provident-Node/strata` and `package.json`.
  - **Suspected root cause:** Unit N adopted a local implementation "behind Astral
    adapters" and the sync script is a manual step, so the recorded baseline and the
    clean-checkout baseline diverged silently.
  - **Proposed fix shape (owned by Astral):** restate the baseline as "green only after
    `npm run sync:provident-node`", re-record the consumed commit/name/layout/ssr-skew in
    `docs/foundation-requests/PROVIDENT-NODE-DISPOSITION.md`, and make the sync step a
    pretest hook. **MUST.**
  - **RESOLVED 2026-12-27 (documentation half; 50 files, Astral commit `960325c`).**
    Baseline restated in `docs/HANDOVER.md`, `docs/next-steps.md`, `README.md`,
    `docs/specs/unit-{k,l,m,n}*` and `docs/design/L3/README.md` — the trio is green only
    after `npm run sync:provident-node`, and the static count is 752 `it()/test()`
    call sites over 42 files (781 is the runtime count with loop-generated cases, so the
    recorded number was NOT "corrected", only its precondition). Pin re-recorded in
    `docs/specs/unit-n-foundation-adoption.md`, `docs/HANDOVER.md`, `docs/pending.md`,
    `docs/decisions.md`, `docs/HANDOFF.md` and `PROVIDENT-NODE-DISPOSITION.md`: consumed
    foundation is the published `provident-webhost@0.1.0` (2026-12-26, release commit
    `8986ab7`), the sibling local `main` is `9184ea9` (`origin/main` `9e4ef63`), the old
    pin `decd1f5` was an intermediate commit, and the adoption layer imports the sync
    build's `dist/**/*.js` rather than the release's `dist/**/*.mjs`. The FR-ASTRAL-11..19
    and GAP-11..19 dispositions flip from "production implementation pending" to
    "implemented and published — Astral adoption of the published package pending".
    Stale `../Suite-Design/` citations corrected to `../Auspicion Suite/`.
    **REMAINING (code/config — Astral's own unit, deliberately not done here):**
    (a) a `pretest` hook or `pretest:provident-node` so `npm test` cannot run unsynced;
    (b) adopt the published package itself — `package.json` `provident-ssr ^0.2.1` →
    `^0.8.1`, a real `provident-webhost@0.1.0` dependency and `dist/**/*.mjs` imports;
    (c) add the non-numeric `contentStore.quotaPolicy` to the code-level pin, which needs
    `FOUNDATION_LIMITS: Record<string, number>` widened in
    `src/reference/foundation-contracts.ts` (128/129 today);
    (d) refresh the vendored corpus snapshot
    (`docs/handoff/2026-12-23-astral-firmament/provident-node/strata/`, 441 → 474 limit
    entries).

- **GAP-22 — `resolvePublicHostConfig` exists in three incompatible shapes with no
  authoritative ruling.**
  - **Observed:** Astral `src/server/hosts.ts:64-132` throws; Provident-Node
    `public-host.ts:168-217` returns an Outcome; Astral's own
    `docs/design/L3/public-host-config/design.md:31-36` describes a third shape.
  - **Reproduction:** compare the three signatures; the failure modes differ (throw vs
    typed refusal) so a consumer cannot code to both.
  - **Suspected root cause:** the L3 design pass landed before the Node implementation and
    neither side re-opened the ruling.
  - **Proposed fix shape (owned by Astral + Provident-Node, joint):** one decision row
    naming the authoritative shape, and the losing side converges. **MUST.**
  - **RULED 2026-12-27:** the architect named **Provident-Node's Outcome-returning shape
    authoritative** (recorded as `docs/decisions.md` `RESOLVE-PUBLIC-HOST-CONFIG-SHAPE`).
    The ruling has been carried into Astral's docs (authority note in
    `docs/design/L3/public-host-config/design.md`, `docs/specs/unit-m-pinned-contract-alignment.md`
    and Astral's `docs/defects.md`). **Still OPEN as implementation work (Astral):**
    converge `src/server/hosts.ts` + callers and reconcile the two tests that currently
    pin the two incompatible shapes (`tests/unit-m-pinned-contract-alignment.test.ts:146-174`
    pins the throwing shape, `tests/unit-n-foundation-adoption.test.ts:357-398` pins the
    Outcome shape) — a red→green unit, deliberately not done in this doc-only pass.

- **GAP-23 — Firmament's designated contract is a stale DRAFT, and its largest harness
  is undocumented.**
  - **Observed:** `docs/specs/firmament.md` says "documentation deliverable only — no
    code, no tests" over 169 source files / 359 static test cases; §7.3 and §7.4 are
    listed as open gaps but are implemented (D-04/11/19/21, D-06/13/18/20); the
    `oracle-harness/` release gate appears in no `docs/` document — **census CORRECTED
    2026-12-27: `oracle-harness/` is 33 files, not 30** (src split: shared 14,
    control-store 12, bridge-gateway 22, e2e-session 17, public-endpoint 19,
    mcp-surface 14, operator-console 19, service-runtime 19, oracle-harness 33; total
    169); 7 documented module paths and 2 component module maps do not exist; `docs/`
    is outside `docs-lint`.
  - **Reproduction:** read the status and §7 blocks of `firmament.md` against `src/`.
  - **Suspected root cause:** two normative contracts (stale `docs/specs`, current
    `strata`) with no authority sentence, plus a freeze that predates implementation.
  - **Proposed fix shape (owned by Firmament):** header-only amendment (status, one
    authority sentence pointing at `strata/L2/**`, §7 gaps relabelled RESOLVED with
    decision IDs), then the register + greens. **MUST.**
  - **RESOLVED 2026-12-27 (documentation half; 9 files, Firmament commit `0304e44`).**
    `docs/specs/firmament.md` is now **ACTIVE — IMPLEMENTED** (Waves 1–6; `src/**` 169
    files, `tests/**` 359 static test cases), the "documentation deliverable only — no
    code, no tests" / forward-contract / "does not assert that any implementation
    exists" claims are replaced, and the authority note names `strata/L2/**` as the
    authority for internals with `strata/canonical/` the census source. The component
    registry grade flipped PLANNED → IN DEVELOPMENT at three sites (§4.3 → §4.2).
    §7: 7.3 RESOLVED (D-03/D-04/D-11/D-19/D-28; rotation ordering/ALPN per D-21 —
    the repo's own closed registries name D-03/D-04/D-11/D-19/D-28 rather than the
    review's D-04/11/19/21), 7.4 RESOLVED (D-06/D-13/D-18/D-20), 7.1 marked
    IMPLEMENTED/provisional (D-07/D-22/D-28) while the suite-level surface stays open.
    §8 + §2.2 citations repaired to the real siblings (`../Auspicion Suite/…`) and the
    in-repo handoff copies; the pending numbering corrected (#6/#4/#9, not #2/#10).
    Trackers: the workstream heading, the stale OPEN #6, **357 → 359** (a genuine
    stale count — no loop registration exists in Firmament, so static == runtime),
    HANDOVER's "nine implementation waves" → **six** (Waves 1–6) and its status grade,
    the handoff README's resolved items, and `docs/HANDOFF.md`'s dangling "AGENTS.md
    item 5" citation. `strata/README.md` and `README.md` now state the corpus is the
    contract, not a plan. Corpus lint on a clean copy: 74 files, 255 cases, errors=0,
    warnings=0 — unchanged. Suite-side: integration-matrix edges #3/#17/#18 re-graded
    PLANNED → IN DEV.
    **STILL OPEN — (a) the frozen-boundary half is now DONE (2026-12-27, Firmament
    commit `068837b`):** the architect's go-ahead was recorded as the ruling the freeze
    record requires (`docs/pending.md` D12 → RESOLVED), 60 `**Status:**` headers across
    60 corpus files re-stamped `IMPLEMENTED`, six `design only, no implementation code`
    phrases re-pointed at `src/<module>/**`, and `strata/L1/freeze-record.md` gained a
    dated amendment. Status-only, verified on a copied tree: lint 74 files / 255 cases
    / errors=0 / warnings=0, `docs-generate --check` up to date, canonical digest
    `00d6c5ab8ca33f63` unchanged. Phase-scoped prose was deliberately left as written.
    **Still open (b) the owning repo's own gate cycle:** the missing property/invariant
    register (review P4 = zero rows), the nine missing `*-greens.md` blind-test
    artifacts, a document for the undocumented `oracle-harness/**` release gate, and the
    7 phantom module paths + 2 wrong component module maps.

- **GAP-24 — Zodiac's only `docs/specs/` contract specifies an unimplemented product;
  the shipped 9th component is outside the frozen corpus.**
  - **Observed:** `docs/specs/zodiac.md` describes a P3 RAG engine that is 0 %
    implemented and never mentions `strata/`, which holds the real contract; the
    `src/shared/` modules (5) have no L2/L3 and no `registry.json` row while being
    consumed by all others; `src/shared/canonical.ts:52` reads
    `strata/canonical/*.json` at runtime, an undocumented packaging invariant;
    `zodiac.md` §8 has 6 dangling cross-reference targets.
  - **Reproduction:** read `docs/specs/zodiac.md`; grep `shared` in `registry.json` and
    `module-map.md`.
  - **Suspected root cause:** the contract location moved to `strata/L2/**` with no
    decision row, and the stale `docs/specs` file was never retitled.
  - **Proposed fix shape (owned by Zodiac):** retitle `zodiac.md` as the P3 draft, add a
    README pointer to `strata/`, give `shared` an L2/L3 + registry row, and state the
    runtime-read packaging invariant. **MUST.**
  - **RESOLVED 2026-12-27 (documentation half; 3 files, Zodiac commit `7af1c18`).**
    `docs/specs/zodiac.md` is retitled "P3 crawl/mine RAG-engine DRAFT — not the
    shipped P1 contract" and its "sibling corpus not created yet" claim now names this
    repo's own `strata/` corpus (`strata/L2/**` is the authority for internals). The
    README's P1 status block now says **implemented** (`src/**` 278 files, `tests/**`,
    against the frozen corpus) and a new "The contract corpus" section names `strata/`
    as the corpus, states that `src/shared/` sits **outside** it, and records the
    packaging invariant (`src/shared/canonical.ts:52` reads `strata/canonical/*.json`
    at runtime, so an installed layout must ship it). Design lint on a copy: 0 errors.
    **Still open — (a) owner decision + generator run:** `strata/canonical/contracts.json`
    still carries `P1.status = "in-design"` and `strata/tools/canonical.mjs` stamps that
    word into 34 generated L1/L2 documents while `docs-lint` errors on a stale block, so
    the flip is an edit-plus-regenerate, parked as **`docs/pending.md` D13**; **(b)
    Zodiac's own gate cycle:** `src/shared/` (5 modules) still has no L2/L3 and no
    `registry.json` row — an authoring unit, not a doc edit; **and (c)** `zodiac.md`
    §8's dangling cross-reference targets were not re-verified this pass.

- **GAP-25 — Zodiac's Gnosis required-contract diverges from Gnosis in four places.**
  - **Observed:** `Zodiac/docs/gnosis-required-contract.md` calls the export/settings
    routes "not implemented" and import "NOT PROPOSED" (all landed, rows 42–46); keeps
    the retired store-global ontology assumption and the external watermark; says "No
    import"; and omits `export_too_large` / `413 payload_too_large` from its error set.
  - **Reproduction:** diff that file against `Gnosis/docs/specs/gnosis.md` §14.5,
    §14.13–§14.16 and `decisions.md:180`.
  - **Suspected root cause:** the consumer pinned the producer's intended surface before
    the producer shipped, and the producer never pushed an adoption notice outward.
  - **Proposed fix shape (owned by Zodiac, answered by Gnosis):** one outbound row in
    Gnosis `docs/HANDOFF.md` ("ADOPT §14.5 + §14.13–§14.16") and a re-pin pass in Zodiac.
    **MUST.**
  - **RESOLVED 2026-12-27 (Zodiac commit `7af1c18`).** `docs/gnosis-required-contract.md`
    re-pinned: export (§14.14, row 45), settings (§14.13, rows 42–44) and import
    (§14.15, row 46) marked LANDED; the store-scoped ontology assumption replaced by
    the per-wiki ontology block plus its `ontology_version` second token as the pin;
    a new §2.4 documents `POST /wikis/:id/import` and its closed outcome set;
    "**No import**" replaced by the true **no-merge-on-import** claim; two closed gap
    rows marked CLOSED. **Three of this row's own observations were wrong and are
    corrected here:** (i) the §14.x appendices live in Gnosis's
    `docs/engine-wire-contract.md` (not `docs/specs/gnosis.md`); (ii) `export_too_large`
    is **deliberately absent** from the export outcome set (§14.14 clause 9 — the bound
    is item count, not bytes), so the real omission was the import route's
    `413 payload_too_large` (now documented); (iii) **no Gnosis-side outbound row was
    owed** — the consumer notices already exist in Gnosis's `docs/HANDOFF.md`
    (settings, per-wiki ontology stages 1–3, import, export).

- **GAP-26 — Gnosis's canonical contract omits eight shipped families and cites deleted
  conformance targets.**
  - **Observed:** `docs/specs/gnosis.md` is still `DRAFT … 2026-09-08 … no code, no
    tests` while the code ships ontology O1–O4 + wiki scoping, wiki settings, wiki
    export, wiki import, batch, `/changes` + paged reads, `§AUTH`, and the relate
    store/durability surface — all documented only in §14 review documents. Deleted
    conformance tests (U4/U5/U6 and the install seam) were retired *deliberately*
    (RELATE-CUTOVER-D-3-LANDED, 2026-12-08) with per-file dispositions, but ≥15 live
    citations still point at the deleted files, and `4-5:79` still prescribes the
    deleted `DerivedIndexes`/`swap_snapshot`.
  - **Reproduction:** read the status line of `gnosis.md`; grep the deleted test names
    across `docs/` and `Cargo.toml`.
  - **Suspected root cause:** the contract is treated as the 2026-09 planning artifact
    while the review corpus became the real specification; no re-issue or citation
    sweep followed the capability deletion.
  - **Proposed fix shape (owned by Gnosis):** status line + a pointer index of the 8
    families, a dated SUPERSEDED banner on the 5 stale register/4 retired greens
    artifacts, and one comment edit per dangling citation site. **MUST.**
  - **RESOLVED 2026-12-27 (documentation half; 6 files, Gnosis commit `e926901`).**
    `docs/specs/gnosis.md`: status `DRAFT (2026-09-08)` → **ACTIVE/implemented**, tool
    lifecycle `PLANNED` → **IN DEVELOPMENT (production engine; code landed)** at five
    sites, and a new **Authority/index** line points at the documents that already
    specify the eight omitted families (verified to exist: ontology wiki-scoped /
    should-have / property-register, wiki settings / export / import reviews, batch +
    consumer-batch-guide, `u4-cursor-paged-reads`, `engine-transport-auth-spec`,
    relate-cutover-spec, durable-store-spec, `p2-gnosis-server`, `engine-wire-contract`).
    The **three** retired blind-greens reports (`u5-boot-vector-index-greens`,
    `u6-vector-index-freshness-greens`, `u5-install-seam-greens`) carry a dated
    **SUPERSEDED** banner naming the 2026-12-08 `RELATE-CUTOVER-D-3-LANDED` deletion
    (kept as dated records, not archived), and the two no-longer-running `cargo test`
    commands in `u5-index-availability-live-report.md` carry a NOTE. `docs/next-steps.md`
    route census corrected **47 rows → 41 rows** (verified: 41 `.route(` rows in
    `src/bin/gnosis_server.rs`).
    **Two of this row's own figures corrected:** the retired greens are **3**, not 4
    (`u5-index-availability-greens.md` never existed — its own spec says so), and the
    dangling-citation count is **246 matches across 25 files**, not ≥15 (all inside dated
    amendment-record prose the house rule keeps verbatim). The `4-5:79`
    `DerivedIndexes`/`swap_snapshot` prescription lives in
    `docs/specs/4-5-retrieval-property-register.md:79`.
    **STILL OPEN — (a) needs an owner decision (`docs/pending.md` D14):** the
    citation-sweep policy for those 246 sites and the banner anchors for the five
    property registers that carry retired rows *inside* live contracts; **(b) owner-repo
    work:** `src/server.rs:2` still says "the 14-row routing table" over 41 rows (a
    source comment — doc-only passes do not edit `src/`), the `tests/` references to the
    deleted targets (`props_a2.rs:707,712,713,3449,3450`, `blind_sse_response_surface_greens.rs:40`,
    `props_sse_response_surface.rs:76`), and the 1,692-vs-static pass count (not
    statically knowable — 1,712 `#[test]`-attribute hits, 4 `#[ignore]`).

- **GAP-27 — Augur's shipped binary has no operating contract, and a standing decision
  is contradicted by the code.**
  - **Observed:** the HTTP `/v1/admin/<op>` transport, 18 `AUGUR_*` env keys, signal
    shutdown, checkpoint policy, vault naming/digest/lock protocol, principal claim keys
    and the cursor wire formats exist only in code; D-16 rules Tokio while the shipped
    scheduler is std-thread; GAP-10/GAP-11 remain OPEN in `defects.md` while the sibling
    implementations landed; the "gated" live-broker test passes vacuously without
    `AUGUR_KAFKA_BROKERS`.
  - **Reproduction:** read `docs/specs/*` for any of those surfaces; run the kafka test
    with the env var unset and observe a pass.
  - **Suspected root cause:** implementation proceeded inside the 60-day window (48 src
    commits / 4 doc commits) without a per-unit gate.
  - **Proposed fix shape (owned by Augur):** one operating-contract doc for the shipped
    binary, a D-16 supersession row (or a code change back to Tokio), a tracker pass
    flipping GAP-10/11, and a skip-don't-pass rule for the env-gated test. **MUST.**
  - **RESOLVED 2026-12-27 (documentation half; 38 files, Augur commit `0205ba9`).**
    24 `strata/L2/**` status lines plus the two L1 status headers and `strata/README.md`
    re-stamped **IMPLEMENTED** (with `strata/L2/**` named as the authority for internals
    in READMEs both in and out of the corpus); `docs/specs/augur.md` is **ACTIVE —
    IMPLEMENTED** (Rev 4) with the evidence recorded — `src/**` 6 files, `modules/**` 5
    packages, 89 default / **94** `--features kafka` static tests, 47 Node tests —
    component grade PLANNED → IN DEVELOPMENT at three sites; `docs/specs/augur-console.md`
    is ACTIVE — IN DEVELOPMENT with its "no code, no tests" line replaced by the shipped
    artifacts. The imported suite snapshot under `docs/context/suite-design/` was
    reconciled: Augur/Augur Console re-graded, the next-step marked **DONE**, GAP-10 and
    GAP-11 marked **RESOLVED** with their evidence (FR-PROVIDENT-NODE-01 landed in
    `../Provident-Node`, published `provident-webhost@0.1.0`; FR-PROVIDENT-MCP-01 landed
    in `../Provident-Electron`), `docs/HANDOFF.md` unblocked. Provably stale counts
    corrected: 93 → **94** with `--features kafka` (3 sites), supervisor 12 → **13**,
    Kafka feature tests 4 → **5**, live host harness 8 → **9**. `docs-lint` on a copied
    tree: 0 errors, 0 warnings.
    **Two GAP-27 observations corrected:** the `AUGUR_*` env keys number **19**, not 18,
    and the "10 MCP tools" census exists nowhere live (the census is **12**;
    `strata/canonical/mcp-tools.json` = 5 read + 7 augur) — the only 10-tool text is a
    dated adversarial-review record.
    **STILL OPEN — (a) needs an owner ruling (`docs/pending.md` D15):** the D-16
    Tokio contradiction — `strata/L1/decisions.md` rules in-process Tokio tasks while
    the code is `std::thread` and `Cargo.toml` has no tokio dependency; supersede or
    migrate is the owner's call, and `strata/L1/wave-4-translation-plan.md` repeats
    D-16 so it must wait for the ruling; **(b) owner-repo work:** the operating
    contract for the 19 env keys + the HTTP admin transport is an **authored document**
    (not an edit), and `tests/kafka_tdd.rs` still passes vacuously without
    `AUGUR_KAFKA_BROKERS` (skip-don't-pass is a source change).

- **GAP-28 — Emerald has no `docs/` governance tree.**
  - **Observed:** 0 of the 7 mandated artifacts; 118 source files and 371 static test
    cases with no contract home; `strata/` is the de-facto corpus but the entry points
    (README status block, `strata/README`, `implementation-plan` §6, delegation-map) are
    4 waves stale; dependency bumped `^0.5.0`→`^0.6.0` with no decision row; OH Git
    fixture set declared applied but absent.
  - **Reproduction:** list `docs/`; diff the status blocks against `src/`.
  - **Suspected root cause:** the design-phase AGENTS.md has no implementation gate, so
    the governance shell was never created when code started.
  - **Proposed fix shape (owned by Emerald):** create the seven artifacts, one contract
    per shipped unit, move root `HANDOFF.md` into `docs/`, and land the missing
    dependency decision row. **MUST.**
  - **PARTIALLY RESOLVED 2026-12-27 (documentation half; 10 files, Emerald commit
    `a76a305`).** The status layer is no longer 4 waves stale: `README.md` says
    implementation landed against `provident-electron ^0.6.0` (118 src files, 38 unit test
    files / 356 `it(` cases) and names `strata/L2/**` as the authority for internals;
    `strata/README.md` is `FROZEN for implementation — rulings through D-31` with
    `git-management` (D-31) in the subdivision list and the review record updated to
    passes 1–4 + the D-30/D-31 waves; `implementation-plan.md` marks the pass-4
    confirmation and the ruling-application wave applied (with the record paths);
    `reviews/delegation-map.md` docs count 70 → 91 and the NOT-CONFIRMED sentence
    superseded by `pass4-dispositions.md` + the two PASS confirmations;
    `reviews/README.md` register range D-01…D-18 → D-01…**D-32** with the five unlisted
    review files indexed (all verified present). **Duplicate D-29 resolved:** the
    2026-12-23 Foundation 0.5.0 adoption ruling is renumbered **D-32**; register title
    and status de-drafted. Bridge routes 20 → **23** POST. `docs-lint` on a copy:
    0 errors, 0 warnings.
    **Two GAP-28 figures corrected:** the `git-management` subdivision **exists**
    (`strata/L2/git-management/`, added by D-31) so the corpus has **10** subdivisions,
    not the 9 the row implies; and the OH Git fixture/helper gap is narrower than
    stated — `tests/harness/git-fakes.ts` exists, while `tests/harness/git.ts` and
    `tests/harness/fence.ts` are declared but absent (recorded in the oracle-harness L3
    note).
    **STILL OPEN — (a) owned by Emerald's own gate cycle:** the `docs/` governance shell
    (7 mandated artifacts) + moving root `HANDOFF.md` into `docs/` (authored artifacts);
    the two missing test-harness helpers (or narrowing the contract to `git-fakes.ts`);
    **(b) needs an owner ruling (`docs/pending.md` D16):** the `^0.6.0` pin bump has no
    decision row while 50 frozen contract lines still say `^0.5.0`, and
    `strata/canonical/contracts.json` still reads "rulings through D-31" (canonical JSON
    needs a status word + a `docs-generate` run).

- **GAP-29 — Runestone has no `docs/` tree, and its release gate can report green on
  absent live checks.**
  - **Observed:** the governance shell (`docs/`, greens artifacts, registers) is absent
    while the `strata/` corpus is current; the test harness lives at
    `src/test-harness/**` against `module-map.md:20` and `test-harness/interface.md`;
    6 contracted harness helper files are absent; `release-gate.ts:112-142` can report
    host parity green although `live/{cdp,mcp-client,node-parity}.ts` and
    `checks/{config,mutation}.ts` do not exist; 8 self-reported "external Playwright"
    greens have no committed test.
  - **Reproduction:** list `docs/`; list the `live/` and `checks/` paths the gate
    imports; grep for any committed Playwright spec.
  - **Suspected root cause:** the gate treats an absent live leg as "not applicable"
    instead of "unverified".
  - **Proposed fix shape (owned by Runestone):** one committed e2e smoke spec, an
    explicit `unverified` verdict for absent live legs, a decision row reconciling the
    harness relocation, and the missing helper files or their removal from the contract.
    **MUST.**
  - **PARTIALLY RESOLVED 2026-12-27 (documentation half; 5 files, Runestone commit
    `5498d67`).** `README.md` now reads **IMPLEMENTED** under the frozen design corpus
    and names `strata/L2/**` as the authority for component internals (11 subdivisions),
    recording the state (224 `src/**` `.ts` files, 59 test files / 590 static
    `it(`/`test(` cases, 600 executed) and that the repo has **no `docs/` tree**;
    `IMPLEMENTATION.md` fixes a copy-paste count (2 → **3**) and now **states the
    release-gate fact** — `runReleaseGate` takes `electronParityStatus`/`nodeParityStatus`
    from its caller and imports no live check, so `host-parity` can report `pass` while
    `live/{cdp,mcp-client,node-parity}.ts` do not exist; `strata/L2/graph-studio-ui/L3/attack-surface.md`
    marks `MAX_VISUAL_WORK_ITEMS=20` as a module-private const rather than a canonical
    limit; `HANDOFF.md` marks the `730790e`/`af21ba9` hashes as recorded-but-unverifiable
    in this clone and corrects the `tests/work-history.test.ts` citation to the real
    `tests/work-history-*.test.ts` files; `strata/README.md` review record now says
    pass-1…pass-19; `strata/L1/reviews/freeze-record.md`'s out-of-order pass entries
    (16, 15, 14) reordered to **14, 15, 16**. `docs-lint` on a copy: 0 errors,
    0 warnings.
    **Three GAP-29 observations corrected:** (i) the harness relocation **is**
    documented (`src/test-harness/README.md`, `README.md`, `IMPLEMENTATION.md`) and 15
    `scripts/verify-*.mjs` + all `tests/th/**` import it, so no corpus edit was made —
    it needs a D-xx row; (ii) `module-map.md:20` does **not** put the harness at
    `tests/harness/**` (it owns `tests/**`); that path is named only in
    `test-harness/interface.md:27-35` and the L3 design; (iii) the contracted-but-absent
    helper files are **7**, not 6 (`fixtures/manifest.ts`, `checks/{config,mirror,mutation}.ts`,
    `live/{cdp,mcp-client,node-parity}.ts`).
    **STILL OPEN — (a) needs an owner decision (`docs/pending.md` D17):** the D-xx row
    amending `strata/L1/module-map.md:20` and `strata/L2/test-harness/interface.md` §2.1
    for the relocation, which must also cover §2.1's unused planned dirs
    (`tests/{unit,integration,envelope,soak,live}/**` — the 59 test files live in
    `tests/{ag,ar,eg,es,gu,mc,mp,rs,th,tr}/**` plus root `tests/*.test.ts`);
    **(b) owner-repo work:** the `docs/` governance shell + greens artifacts (authored),
    one committed e2e/Playwright smoke spec (all six "no committed Playwright test"
    lines in `IMPLEMENTATION.md` are accurate disclosures), the 7 missing harness files
    (or a narrowed contract), and making an absent live leg report `unverified` instead
    of caller-asserted `pass` in `release-gate.ts`.

- **GAP-30 — Astrographer carries two products in one documentation tree, and the switch
  between them is unrecorded.**
  - **Observed:** Gen-1 `src/` (frozen 2026-11-19) and Gen-2 `app/` (9 modules, active to
    2026-12-25) coexist; `docs/specs/` makes 3,822 citations into `src/**` against 14
    into `app/**`, and the Gen-2 product's contracts live in `app/SPEC-*.md`, outside
    the process-mandated home; `docs/decisions.md` has zero matches for `modular`, and
    `strata/` (the B-program) reads actionably with `B-7` reverted and `U-2…U-4`
    outstanding, with no retirement row; 52 of 57 declared Gen-2 integration rows have
    no executing artefact, while `app/scripts` ships 5 families (39 checks).
  - **Reproduction:** grep `modular` in `docs/decisions.md`; count `src/**` vs `app/**`
    citations under `docs/specs/`; diff the 57 declared ids against the 39 shipped
    `check()` ids.
  - **Suspected root cause:** a product switch made inside a single SPEC file
    (`app/SPEC-modular-split.md`) without a decision row, banner, or corpus order.
  - **Proposed fix shape (owned by Astrographer):** two decision rows
    (`MODULAR-SPLIT-IS-THE-PRODUCT`; `SUPERSEDED: THE B-PROGRAM AND THE STRATA CORPUS`),
    a two-line generation banner in `docs/specs/module-feature-list.md`, and one
    "declared 57 / shipped 39 / unscheduled" line. **MUST.**
  - **RESOLVED 2026-12-27 (documentation half; 2 files, Astrographer commit `c5a88cf`).**
    `docs/decisions.md` gained an ACTIVE row **`DECIDED: MODULAR-SPLIT-IS-THE-PRODUCT`**
    (the `app/` Gen-2 modular product is Astrographer; root `src/` froze 2026-11-19; the
    Gen-2 contracts are `app/SPEC-{modular-split,impact-cascade,batched-commit,markdown-live-syntax}.md`) —
    the switch made on 2026-12-14 in `app/SPEC-modular-split.md` had **no decision row**
    before (this file matched `modular` **0** times) — and a **SUPERSEDED** row for the
    strata B-program (`B-7` reverted, `U-2…U-4` outstanding, corpus kept as provenance)
    and the Gen-1 `docs/specs/` target. `docs/specs/module-feature-list.md` opens with a
    **GENERATION BANNER**: two products share the repo, a citation into
    `src/{main,renderer,shared}/` describes Gen-1 and not the shipped app, and an
    undischarged integration id is **unscheduled, not green**.
    **STILL OPEN — (a) owned by Astrographer's gate cycle:** the scheduling row for the
    declared-but-unexecuted Gen-2 integration rows (the review counted ~57 declared
    against ~39 id-bearing `check()` calls in 5 verify families; re-counted 2026-12-27 as
    **62 declared `*-IT-*` ids** in `docs/L2/*/integration-cases.md` vs **7** ids appearing
    in `app/scripts/*.mjs`, with 21 `verify*.mjs` files — the two counts use different
    definitions, so the ratio is indicative, not exact); **(b) a concurrent workstream was
    writing in this repo during the pass** (`strata/**`, `package.json`/`package-lock.json`,
    `tests/integration/shell-chrome/deps-adopt-engine-provider.test.ts`, and two new
    `strata/records/*.md`), so only the two doc files were committed and those 10 paths
    were left untouched.
- **GAP-31 — Provident-Node mandates `src/shared/__contract__/*.fixture.json` and ships none.**
  - **Observed:** `file-access-event.fixture.json` and `browser-asset-manifest.fixture.json`
    are mandated by 22 rows across `strata/L2/{profile-store,host-runtime,shared-contracts,packaging,module-dialogues}`;
    `src/shared/__contract__/` does not exist anywhere in the tree, and
    `tsconfig.build.json:11` excludes `src/**/__contract__/**` pre-emptively.
  - **Reproduction:** glob `**/__contract__/**` → 0 files; grep `__contract__` in
    `src/` `tests/` `scripts/` → 0 consumers. Nothing fails because nothing reads them.
  - **Suspected root cause:** the shared canonical fixtures were contracted during the
    design phase and never transcribed; with no consumer and no census test, no gate can
    notice the absence.
  - **Proposed fix shape (owned by Provident-Node):** transcribe both fixtures from
    `strata/canonical/contracts.json` and add the census test the L3 documents already
    specify. **MUST.**

- **GAP-32 — Provident-Node's own corpus lint cannot run from its repo path.**
  - **Observed:** `strata/tools/docs-lint.mjs:7` derives its root as
    `path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..')`. Under a
    path containing a space the URL is percent-encoded, so every canonical read dies:
    `ENOENT … /media/ryanr/Shared%20Files/Projects/Provident-Node/strata/canonical/refusals.json`.
    The same failure reproduces when the tool is invoked through a space-free symlink,
    because Node resolves the real path for `import.meta.url`. The repo's whole
    determinism gate (`docs:lint`, `docs:freeze`) is therefore inert at its checked-out
    location, and `strata/canonical/lint-report.md` carries a report no one can
    regenerate.
  - **Reproduction:** `node strata/tools/docs-lint.mjs` in the repo → ENOENT.
    Workaround used to verify the 2026-12-27 fix: copy the tree to a space-free temp
    dir and run it there (that run is what produced the `errors=0, warnings=268` A/B).
  - **Suspected root cause:** `new URL(...).pathname` instead of `fileURLToPath()`;
    the tool was authored under a space-free path and never exercised here.
  - **Proposed fix shape (owned by Provident-Node):** import `fileURLToPath` from
    `node:url` and use it for the root and every derived path; add a regression test
    that runs the lint against a directory whose name contains a space. **MUST** —
    every consumer's pin verification depends on this gate being able to run.
  - **Note:** both `fileURLToPath` sites are tooling, not shipped source; the fix is
    outside the 2026-12-27 doc-only pass and was deliberately not made.
  - **SECOND INSTANCE, 2026-12-27 — Firmament has the same bug.** `node
    strata/tools/docs-lint.mjs` in the Firmament repo dies identically:
    `ENOENT … /media/ryanr/Shared%20Files/Projects/Firmament/strata/canonical/refusals.json`.
    Verified by copying the tree to a space-free temp dir, where it runs clean
    (74 files, 255 cases, errors=0, warnings=0). Any project in this family with a
    `strata/tools/docs-lint.mjs` should be assumed to share the defect; the fix is the
    same one-liner in each repo's own tool.

### GAP-33..GAP-34 — Unified Design Guide handoffs (filed 2026-12-28, from gate-2 `UNIFIED-DESIGN-GUIDE-001`)

- **GAP-33 — The Provident foundation constructs no selection-anchored context-input primitive (no `contextmenu` gesture).**
  - **Observed:** the Unified Design Guide's no-context-chatbox rule (§4.4) constrains the *request shape* (every user AI input carries a named target), not a gesture; the guide's own worked example ("select text → right-click → input change request for the selected section") has no foundation support: `contextmenu` occurs **0** times in `Provident-Electron/src/` and **2** times in `Provident-Electron/tests/` (both comments asserting the absence). A `rightClick(gestureId)` wiring member exists but is documented as an alias of `cancel`.
  - **Reproduction:** grep `Provident-Electron/src` and `Provident-Electron/tests` for `contextmenu`; attempt to author a right-click handler in a module manifest — no declared gesture exists.
  - **Suspected root cause:** the foundation's gesture vocabulary predates any selection-anchor requirement; no module has needed a right-click to date.
  - **Proposed fix shape (owned by `../Provident-Electron`, twin `../Provident-Node`):** declare a selection-anchor binding (a gesture that captures the selection target) plus a declared prompt-in-place pane/stage node, with a manifest capability and a refusal for an undeclared anchor target. **SHOULD** — the suite rule does not depend on it (the existing precedent is Emerald's per-row review controls + comment input, and Runestone's `applySenderWorkInput`).
  - **Note:** this is a foundation handoff, not a suite amendment; the guide mandates only the request shape (review §7.8 UD-11).
- **GAP-34 — Emerald exposes no MCP-readable review-state tool.**
  - **Observed:** under `approvalRequired` the suite contract requires the review **state** to be readable over MCP per `reviewId` (the decision staying GUI-only), and an MCP-origin gated call to answer `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`. Emerald's MCP catalog exposes only the four review **actions** (`emerald.review.approve|revise|reject|bulk`, `mcpExposed:false`, `allowedTransports:['window']`, `selfApprovalDenied:true`); review state lives in the GUI pane `pane-emerald-review`. An agent that staged a change has no read path to its state.
  - **Reproduction:** list Emerald's catalog tools — review entries are the four actions only; attempt to read a pending review by `reviewId` over MCP — no tool exists.
  - **Suspected root cause:** the staging feature was built GUI-first; the read surface was never added because the action carve-out (Emerald D-20) was pinned for the actions only.
  - **Proposed fix shape (owned by `../Emerald`, unit E3):** add an MCP-readable review-state read keyed by `reviewId` (status, `expiresAt`, `queueDepth`; metadata-only rendering), and reshape the MCP-origin staging answer to `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}` (Emerald's current `{status:'review-required', reviewId, highlights, targets}` is the pre-E3 shape). **MUST** — the suite contract (UDG-L15, UDR-12) requires the readable state; the decision stays `mcpExposed:false`.
  - **Note:** the review-action **carve-out** itself is suite-approved (UD-3, `D4-CARVEOUT-SCOPE` amendment); this row is the missing read half only.

- **GAP-35 — Gnosis exposes no per-wiki (or total) storage-size read.** *(Feature request, filed 2026-12-28 from the `UNIFIED-DESIGN-GUIDE-001` archival-guardrail check, UDG-C14.)*
  - **Observed:** the RAG-engine-status contract `getEngineStatus` (`HealthReport`: `schema_version`, `id_format`, `state`, `version`, `subsystems`, `last_error`, `durability`, `ontology` — `Gnosis/src/wire/status.rs:21-41`) carries **no size field**; the only per-wiki size-adjacent read is `ExportCounts {documents, facts, instances}` (`Gnosis/src/relate/export.rs:124-134`, "the wiki's size (not the page's): documents, facts and the annotation instances") — **counts, not bytes**. `GET /engine/status` is the only status route (`Gnosis/src/bin/gnosis_server.rs:2562`); no `/stats`, `/storage`, or size route exists in the route table (`:2560-2732`). The storage is a shared durable store — the `relate` fork's `Database` + a `tantivy` lexical index, with `wiki_id` as a logical scope (`DURABLE-STORE-LANDED`; no per-wiki directory or file was found) — so a wiki's disk footprint is **not** a file stat.
  - **Reproduction:** call `GET /engine/status` and inspect `HealthReport` — no byte/size member; call `GET /wikis/:id/export` and measure the artifact — that is a serialised export size, not the stored disk size (and is expensive); grep the Gnosis source for `disk` / `footprint` / `total_size` / `fs::metadata` — **no size read** (the only `disk` hit is a comment about the on-disk index, `src/relate/lexical.rs:53`).
  - **Suspected root cause:** storage accounting was never a product requirement; the store is shared and per-wiki scoping is logical, so per-wiki bytes need row/payload accounting (or per-wiki index stats) rather than a path lookup.
  - **Proposed fix shape (owned by `../Gnosis`, feature request):** expose a **cheap, local** read — e.g. `getWikiStorageStats(wikiId) → {bytes, documents, facts, instances, vectors}` or `storage: {totalBytes, wikis: [{wikiId, bytes}]}` on the existing status read — computed from the store's own accounting (or table/index statistics), never a per-query scan. An **whole-store** on-disk size (dir size over the store path + index dirs) is measurable by the host/shell from the filesystem and does not need the engine. **SHOULD** — the archival guardrail (UDG-C14) does **not** block on it: the mini-wiki is an app-local session store the app itself can measure; per-wiki Gnosis bytes matter where archived content (or the app's own facts) is Gnosis-backed.
  - **Note:** suite contract touched — `docs/specs/gnosis.md` §4.6.1 (`getEngineStatus` shape) if the read is folded into it; recorded in the spec's §7.4 handoff table and `docs/HANDOFF.md` Round 8.

- **GAP-36 — Parity violation: Provident-Node has no `settings` capability key and no settings door, so a module has no operator-origin settings surface on the Node host.** *(Parity violation filed 2026-12-28 from the model-catalog-as-a-shared-module research; the Node host declares `contract-parity with provident-electron@0.7.0`.)*
  - **Observed:** Provident-Electron manifests carry **`capabilities.settings[]`** (`{id, label}`) — one framed section on the operator settings surface, filled by the module's own authored nodes, its bodyless named handler resolved in the **operator graph** against the contributing module's action table, "**the agent still cannot dispatch the operator graph**"; fill region `settings-<module>-<id>`, frame `settings-section-<module>-<id>`, status `settings-status-<module>-<id>` (`Provident-Electron/docs/guides/modules.md:163, 415-431`). Provident-Node is published as **"contract-parity with provident-electron@0.7.0"** (`Provident-Node/package.json:4`), yet: `CAPABILITY_KEYS` is a closed 15-key set with **no `settings`** (`Provident-Node/src/host/modules/manifest.ts:128-144`), manifest admission runs `exactKeys(raw, CAPABILITY_KEYS)` and fails closed (`manifest.ts:349`), and the `MainHalfCtx` has **no settings door** (11 keys: `store,node,declare,tool,service,storage,dialogue,events,auth,log,content`; `Provident-Node/strata/L2/module-system/interface.md:63`). The three `settings-*` refusal names exist under `Provident-Node/strata/**` (13–15 files) and the **renderer** settings surface exists (`src/browser/runtime/surfaces/settings.ts`; `tests/realm-runtime/ui.test.ts:41-112`), but **nothing feeds it** and there is no module-side capability — Provident-Node's own review already records **F-24** (settings frame/fill/bodyless named handler has no L2 owner or tests; `strata/L1/reviews/cross-doc-harness.md:274-282`). **Consequence:** a generic module (e.g. the model-catalog module) cannot present an operator-origin settings section on the Node host; its only UI capability there is app-origin `panes`/`templates`/`tiles` — **non-conformant for endpoint/credential configuration** (`D4-CARVEOUT-SCOPE`; `docs/specs/unified-design-guide.md` §4.2.8).
  - **Reproduction:** author a module manifest with `"capabilities": {"settings": [{"id": "providers", "label": "…"}]}` and admit it on Provident-Node → refused at manifest admission (`exactKeys`); `grep -n settings` over `CAPABILITY_KEYS` → absent; inspect `MainHalfCtx` → no settings door; grep `Provident-Node/strata/L2` for `bodyless` / `settings frame` → no L2 owner (F-24).
  - **Suspected root cause:** the settings frame/fill feature landed on the Electron host only; its L2 owner/contract/tests were never assigned on Node (F-24), and the capability-key census was closed without `settings`.
  - **Proposed fix shape (owned by `../Provident-Node`):** add `settings` to `CAPABILITY_KEYS` with the Electron manifest shape (`{id, label}`); declare the settings frame/fill region + bodyless named-handler resolution (`settings-<module>-<id>` / `settings-section-<module>-<id>` / `settings-status-<module>-<id>`) in `module-system`/`realm-runtime`/`shared-contracts` (closing F-24's second half); add a settings door (or an equivalent host-composed operator surface producer) on the module ctx, wired to the existing renderer settings surface; add parity cases (`SL-01`/`SL-10`, per F-24's recommendation). **MUST** — a parity violation against the published `contract-parity with provident-electron@0.7.0` claim; it blocks any generic module's operator-origin surface on Node (the model-catalog module — `docs/research/2026-12-28-model-catalog-as-a-shared-module.md` §4/§6) and any future Node-hosted AI-bearing app's operator settings.
  - **Note:** does not change any rule of `UNIFIED-DESIGN-GUIDE-001` today (its settings home was written for the apps that exist; Astral/Augur/Firmament/Zodiac have no AI settings). Recorded in the guide spec's §7.4 handoff table, its §7.2 unverified-items note, and `docs/HANDOFF.md` Round 9.
  - **RESOLVED 2026-12-28 — repaired by `../Provident-Node` (decision `D-11`, unit `gap-36-settings-capability`).** The Node host now implements the settings capability: `CAPABILITY_KEYS` includes `settings` (`Provident-Node/src/host/modules/manifest.ts:152`; the closed list grew 15 → 16), admission/normalization handle the `capabilities.settings` slot (`manifest.ts:487-494, 2383-2411`), the host-composed **settings section producer** lives at `src/browser/runtime/surfaces/settings-section.ts` (`SettingsSectionProducer`, unit `gap-36-settings-capability`), the shared grammar/types are `src/shared/grammar/settings.ts` + `src/shared/types/settings.ts`, the agent is kept out by the closed-out gate `src/host/mcp/backend/closed-out.ts`, and a shipped consumer guide exists at `docs/guides/settings.md` (frames/fills, bodyless named-handler resolution, the five refusals, the agent-stays-out rule). Batteries: `tests/{module-system,realm-runtime,e2e,shared-contracts}/settings-capability.test.ts`; `strata/L1/e2e-test-plan.md` §7 is the settings-capability battery; the exit walkthrough record (`strata/records/gap-36-settings-capability-walkthrough.md`) reads **run 7 PASS**; `strata/L1/module-map.md` §Unit map and `strata/L1/module-system/L3/design.md` §19 carry the contract. **Design note:** Node chose the "equivalent host-composed operator surface producer" path — **no settings door and no new ctx key** (`MainHalfCtx` stays 11 keys, `ClientHalfCtx` 12, `D-11`); a module fills its pinned region through the existing render door and keeps its own store. The parity violation is **closed**; the model-catalog module is unblocked on the Node host.

### GAP-37 — Provident-Electron has no generic model-provider credential door, no shared vault root, no lock on `seal`, and no service-door DNS pin (filed 2026-12-28 from gate-2 `U-CAT-1`, `MODEL-CATALOG-001`)

- **Observed:** four gaps in the Electron auth/service stack block the per-host provider-credential vault (`docs/specs/unified-design-guide.md` §4.3.7 UDG-M14). **(a) No generic credential door:** `setProviderSecret` is scoped to OIDC/OAuth2 sign-in providers (`src/main/auth/service.ts:198-223, 461-491`) — the only model-shaped path is a service override `auth.secretRef` whose value **no panel accepts** (`docs/guides/services.md:81`; `src/main/modules/service-config.ts:31, 170, 378`). **(b) No shared vault root:** the vault is per app-profile — the vault file is per packaged app-name `userData` (`app.getPath('userData')`), so two apps on one OS account share only the OS keychain (macOS per-app-name; Linux libsecret with `basic_text` refused; Windows DPAPI per OS user), and the passphrase arm is the only app-independent arm. **(c) `seal` has no lock and no generation:** `seal`/`remove` are read-all→mutate→rewrite with **no lock and no CAS** (`src/main/auth/vault.ts:175-190, 204-219`) — a lost update across app processes is possible. **(d) No service-door DNS pin:** the service door checks origin equality only (`src/main/modules/service-lifecycle.ts:600-680`; `node:dns` → 0 hits in `Provident-Electron/src`), while Provident-Node **does** pin (`src/host/modules/service-door.ts:536-599, 646-693`) — so the invariant "a credential is resolved only after the endpoint is operator-approved **and** DNS-pinned" is unmeetable on Electron under host-injected headers.
- **Reproduction:** (a) try to seal an arbitrary provider key from an operator panel — no door exists; configure `provident-services.json` `auth: {header, scheme, secretRef}` — no UI accepts the value. (b) inspect `<appData>/<package-name>/auth/vault-*.json` across two forks — two separate vault files. (c) run two `seal` writers concurrently from two app processes — the second silently overwrites the first. (d) configure a service endpoint whose DNS resolves to a different host and observe the credential header is still attached (origin-equal only); grep `Provident-Electron/src` for `dns` → 0.
- **Suspected root cause:** `setProviderSecret` was designed for the sign-in-provider flow, not as a general credential namespace; the vault was designed as a per-app-profile file store; the service door's origin check was treated as sufficient; no consumer needed a host-wide credential before the catalog.
- **Proposed fix shape (owned by `../Provident-Electron`; two units):** **`CAT-F-E1a`** — add `sealCredential(key, value)` / `clearCredential(key)` / `credentialSealed(): [{key, sealed}]` beside `setProviderSecret` with the same admin gate and audit (audit act kinds `credential.seal` / `credential.clear` in the host auth audit), value ≤ 4096, key grammar `credential-alias:<alias>` / `credential-store:<id>`, a new `credential-alias-invalid` refusal, an isolated operator panel section, the operator-owned credential alias map file written by the same act, **and the DNS pin in the service door (user decision 12 — C-2)**. **`CAT-F-E1b`** — `--provident-shared-root=<dir>` / `PROVIDENT_SHARED_ROOT` (deliberately **not** `--provident-user-data`), force the passphrase arm for the shared vault, an **exclusive advisory lock file + a monotonic generation counter** with a `vault-conflict` refusal on a stale write, and the opt-in boot-env passphrase (`--provident-shared-vault-env=NAME`, never read by default). **MUST** — a suite-level credential naming depends on it; the v1 design keeps the vault second in sequence (the catalog lands without it).
- **Note:** filed 2026-12-28 by the gate-2 prose unit `U-CAT-1` from `docs/specs/centralized-model-catalog-review.md` §5.1.2, §5.1.4, §6.1, §6.2, §6.3. Recorded in the guide's §7.4 handoff table and `docs/HANDOFF.md` Round 10. Also the Electron half of **GAP-40** (the vault key/ref addressing grammar, filed the same day). No tool source was touched by this pass.

### GAP-38 — Provident-Node has no vault-backed `secretResolver` composition, no ownership rule for a module-originated `host:operator/*` resolve, and no lock/generation on the passphrase-file adapter (filed 2026-12-28 from gate-2 `U-CAT-1`, `MODEL-CATALOG-001`)

- **Observed:** three gaps on the Node host block the same vault. **(a) No `secretResolver` composition:** the module-services door resolves host-side and writes `secretHeaders` (`src/host/modules/service-door.ts:755-828`), but the **vault-backed `secretResolver` is wired in tests only** — `compose.ts` composes no vault-backed resolver. **(b) No ownership rule for a module-originated resolve:** `callerOwnsRef` (`src/host/auth/vault/index.ts:81-101, 282-287`) keys on a `principal`/`ownerAuthorityId`, so a **principal-less module caller is refused** — there is no admitted rule under which a module-originated, host-injected `host:operator/*` resolve may proceed. **(c) No lock or generation on the passphrase-file adapter:** the adapter is read-all→mutate→rewrite (`src/host/auth/vault/passphrase.ts:116-122`) with no lock and no generation counter. Also unspecified on this host: the shared vault root (one process = one profile = its own vault keyed by `auth/server.key`) and the passphrase source, and the "OS keyring" wording (Node has **no** OS vault).
- **Reproduction:** (a) `grep -n secretResolver Provident-Node/src --include=compose.ts` → no composition (tests only); call the resolve path from a module half → no resolver. (b) attempt a `host:operator/<alias>` resolve with `callerClass:'module'` and no principal → refused by `callerOwnsRef`. (c) run two `PassphraseFileAdapter` writers concurrently → last-writer-wins, no refusal. (d) inspect a profile's vault root → per profile, not host-level.
- **Suspected root cause:** the module-services `secretResolver` was built for principal-bearing app callers; the vault is per profile/deployment; the file adapter was written without concurrency control; no module has needed a host-resolved credential before the catalog.
- **Proposed fix shape (owned by `../Provident-Node`, unit `CAT-F-N1`):** compose the vault-backed `secretResolver` in `compose.ts`; add the **bounded ownership rule** — an operator-approved `host:operator/*` ref may resolve **only** for a module-originated host-injected service call (caller class `module`, no principal, namespace `host` **and** owner `operator`, the ref named by the operator's service policy for **that module and that service**, and the resolution records the module name as the requesting subject); nothing else about caller-scoping (R-5 bounded, `callerOwnsRef` kept) changes; add the host-level shared root `<hostRoot>/provider-credentials/` (0700, **outside** every per-profile root) plus the key file (`vault.key`, 0600, 32 random bytes) or an operator-typed passphrase per boot; add the **lock + monotonic generation + `vault-conflict`**; add the operator-origin panel section through the shipped `settings` capability (`D-11`/`gap-36-settings-capability`, GAP-36 closed); confirm the "OS keyring" wording. **MUST** — the vault's second half depends on it; the catalog lands without it (vault second in sequence).
- **Note:** filed 2026-12-28 by `U-CAT-1` from `docs/specs/centralized-model-catalog-review.md` §5.1.4, §6.1, §6.2, §6.3. Recorded in the guide's §7.4 handoff table and `docs/HANDOFF.md` Round 10. Also the Node half of **GAP-40**. **GAP-36** (the settings-capability parity violation) is closed and is **not** reopened by this row — the shared root, the ownership rule and the lock are new scope, not a regression.

### GAP-39 — Astrographer's packaged name is `provident-electron` (userData collision hazard; a migration, not just a rename)

- **Observed:** `Astrographer/package.json:2` is `"name": "provident-electron"` — the foundation's own package name. Electron derives `app.getPath('userData')` from the app's package name, so **Astrographer's userData directory is the foundation's default app name**; two suite apps carrying `provident-electron` on one machine **collide in the same `userData`** — vault files (`auth/vault-*.json`), the operator record (`provident-operator-settings.json`), the service policy (`provident-services.json`), the profile and the content store. Sibling forks carry distinct names (`Runestone` = `runestone`, `Emerald` = `emerald`), and the per-host credential vault design (`MODEL-CATALOG-001`, review §5) assumes **distinct packaged names per fork**.
- **Reproduction:** read `Astrographer/package.json` `name`; boot two forks named `provident-electron` under the same OS user and inspect `<appData>/provident-electron/`.
- **Suspected root cause:** Astrographer was forked from the foundation and its package name was never changed.
- **Proposed fix shape (owned by `../Astrographer`):** rename the package (e.g. `astrographer`), set the packaging identity (AUMID / `.desktop` / bundle id), and ship a **`userData` migration** (move/copy `auth/`, `provident-operator-settings.json`, `provident-services.json`, the profile and the content store on first boot under the new name; log the action; never delete the old directory). **MUST** — a live collision hazard; also a precondition for Astrographer's catalog units (U2 → U5 → A1).
- **Note:** filed 2026-12-28 from the model-catalog change analysis (`docs/specs/centralized-model-catalog-review.md` §6.1/§6.3). Independent of the catalog's go-ahead. Also recorded in `docs/HANDOFF.md` Round 10 on landing.

### GAP-40 — Parity violation: the vault key/ref addressing grammar differs between Provident-Node and Provident-Electron

- **Observed:** the two hosts' credential vaults do **not** address keys the same way, although Node's `security-auth` contract states it **"Preserve[s] the Electron auth channel contract: roles/groups/tool groups, shared token, guest/allowGuest tier, per-agent scoped/expiring tokens, env seed/prune, audit trail, provider secrets and vault"** (`Provident-Node/strata/L2/security-auth/interface.md:44`). **Provident-Electron** accepts **free-form key strings** used with colons: `provider:<providerId>:secret` (`src/main/auth/service.ts:432, 483`), `refresh:<providerId>` (`:444`), `control:<kid>` (`src/main/main.ts:1427`), `service:<x>` (`docs/guides/services.md:91`) — `seal(key)/open(key)/remove(key)/keys()` take arbitrary strings (`src/main/auth/vault.ts:23-26`). **Provident-Node** enforces a **ns-namespaced grammar**: `^(module|provider|host):([a-z][a-z0-9-]{0,63})/([A-Za-z0-9._-]{1,128})$` plus a **prototype-segment refusal** (`__proto__`/`constructor`/`prototype` as a substring → refused; `Provident-Node/src/host/auth/vault/index.ts:30-31, 32, 55-63`); anything else is `secret-ref-invalid`. So an Electron-style key (`provider:openai:secret`, `service:db`, `refresh:x`) is **not a legal Node ref**, and a Runestone-style alias (`vault:mp-anthropic`, `Runestone/tests/mp/helpers.ts:364, 395`) is legal on neither host.
- **Reproduction:** write `provider:openai:secret` in Electron (legal, `service.ts:483`) and resolve it on Node → `secret-ref-invalid`; write `host:operator/model-a` on Node (legal) and open it on Electron as a key → legal only because Electron accepts any string — the mapping is not symmetric.
- **Consequence for `MODEL-CATALOG-001`:** a suite credential alias **cannot have one spelling on both hosts**; the catalog design carries an **alias grammar** (`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, 3–48, reserved-segment rule) plus a **per-host key spelling** (`credential-alias:<alias>` on Electron; `host:operator/<alias>` on Node) and an operator-owned alias map — a workaround, not parity. The map becomes a no-op if the hosts converge.
- **Proposed fix shape (owner `../Provident-Node`, twin `../Provident-Electron`):** either (a) **adopt one shared vault-ref grammar** on both hosts (Node's namespaced grammar, with an Electron-side migration/alias for its existing `provider:<id>:secret` / `refresh:` / `control:` / `service:` keys — a documented one-time mapping), or (b) record an **explicit, dated parity exception** with a migration table and cross-host naming cases. Add a parity battery: the same ref string is admitted (or refused) identically on both hosts. **MUST** — a suite-level credential naming (the model catalog) depends on it; the per-host alias map is the interim.
- **Note:** filed 2026-12-28 on the user's direction (decision 6) from the gate-1 review (`docs/specs/centralized-model-catalog-review.md` §7.6/§7.7); also recorded in `docs/HANDOFF.md` Round 10 on landing. Not a blocker for the catalog's gate 2 — the alias map covers the interim.
  - **RESOLVED 2026-12-29 — repaired by `../Provident-Node` (decision `D-12`, unit `gap-40-vault-ref-grammar`), published as `provident-webhost@0.1.2` (registry published 2026-12-29T17:32:44.954Z, `latest`, 996 files; `Provident-Node/strata/records/0.1.2-publication.md` — "the settings capability (`D-11`) and the vault-ref grammar (`D-12`)").** One shared vault-ref grammar, one source, two doors, one refusal (`src/shared/grammar/vault-ref.ts`, `src/shared/types/vault-ref.ts`, `strata/L1/module-map.md` §Unit map, `strata/L1/e2e-test-plan.md` §8): `^(module|provider|host):([a-z][a-z0-9-]{0,63})/([A-Za-z0-9._-]{1,128})$` (1..256, control chars and prototype segments refused → `secret-ref-invalid`). The unit also **published the Electron twin's migration table** (D-12): `provider:<id>:secret` → `provider:<id>/secret`; `refresh:<id>` → `provider:<id>/refresh`; `control:<kid>` → `host:control/<kid>`; `service:<x>` → `host:service/<x>`; other free-form keys map under the constraint that every mapped key satisfies the grammar and no two legacy keys map to one; **`vault:<alias>` / colon forms are refused on both hosts once the grammar is enforced**. **The Electron twin's migration mechanism/atomicity/durability is `../Provident-Electron`'s half (GAP-37, D-12).** Suite consequence: the catalog's per-host alias spelling is withdrawn — the convergent spelling `host:operator/<alias>` works on both hosts (UDG-M14/UDR-52 updated 2026-12-29; the alias map is identity on the convergent grammar).

### GAP-41 — Host-grammar gaps found by the `CAT-M1` red set: Node `exports` admits only `{addresses, storageRoots}`; Electron `ModuleCapabilities` has no `events` member

- **Observed (read-only, `Provident Modules/provident-model-catalog` red set, 2026-12-29):** the catalog module's manifest wants (a) a **read-only allowed-scope export** (`{allowed, digest}` — the projectable half of `CatalogAllowed` minus endpoints) and (b) a **declared projection event** `module:model-catalog.projection` for the bus read. The hosts' grammars do not admit either as written: **Provident-Node** `validateExports` (`src/host/modules/manifest.ts:561`) admits **only** `{addresses, storageRoots}` — a manifest carrying `exports: {allowed, digest}` would be refused `manifest-malformed`; **Provident-Electron** `ModuleCapabilities` (`src/shared/types.ts:549`) has **no `events` member** (the bus is a `ctx` member on both halves), so an Electron manifest cannot declare `capabilities.events` (an extra key is runtime-harmless but invalid against `provident-electron/types`; no closed capability-key validator was found on Electron).
- **Reproduction:** emit the catalog module's Node manifest with `exports: {allowed, digest}` and admit it on `provident-webhost@0.1.2` → `manifest-malformed`; the same on Electron with `capabilities.events` → an unknown capability key against the published types.
- **Suspected root cause:** the read-door design (review §5.1.2) assumed the module's allowed-scope could ride the host `exports`/`events` capability declarations; the Node exports grammar and the Electron capability set were not extended for a read-only *data* export or an event declaration.
- **Resolution (L0 ruling, 2026-12-29 — the design adapts, the hosts do not change in v1):** the Node manifest carries **no `exports` datum** for the allowed scope (`eventSubscriptions: ['module:model-catalog.projection']` is the declared read channel, plus the runtime read-only `publicTools` alias); the Electron manifest carries **no `capabilities.events`** member (the projection is emitted at runtime — unit M4). The `model-catalog` tests assert both negatives. **Optional host follow-up (recorded, not owed):** if the hosts later want a typed read-only data export or an event-declaration capability, that is a Provident-Node/Provident-Electron extension — no catalog contract change is needed for v1.
- **Note:** filed 2026-12-29 from the `CAT-M1` TestWriter's deviations; recorded in `docs/pending.md` S3 and `docs/next-steps.md` Pass 26. Not a blocker — the design routes the read over the bus.

### GAP-42 — Provident-Electron: `modules.md` §4 documents `ctx.action(name, fn)` for a settings control's bodyless handler, but `MainHalfCtx` at 0.7.0 has no `action` member

- **Observed (2026-12-29, the `CAT-M4` red set):** `Provident-Electron/docs/guides/modules.md` §4 (D-505/D-507) says a settings control's control-body handler is registered via `ctx.action(name, fn)`; `MainHalfCtx` (`src/shared/module-contract.ts:346`) has **eleven keys and no `action`** at this head. A module authoring a settings section with bodyless named controls has no documented way to register the handlers.
- **Reproduction:** compile a module entry that calls `ctx.action('catalog.import', fn)` against the published `MainHalfCtx` type → a type error; at runtime the member is `undefined`.
- **Suspected root cause:** the settings-section control contract (bodyless named handlers, `settings-*` frames/regions/status ids, the `ctx.graph` fill) was documented ahead of the ctx surface, or the handler resolves by another mechanism (a registry keyed by the control name).
- **Proposed fix shape (owned by `../Provident-Electron`):** add the `action` member to `MainHalfCtx` (or document the actual handler-resolution path), and pin it with a host test. Not a blocker for the catalog module: `CAT-M4` pins the section **content** (the four bodyless named controls, the `settings-*` ids) and leaves the host plumbing to the host; the catalog's `invokeSettingsAction(module, action, request)` is the module-side seam the host calls.
- **Note:** filed 2026-12-29 from the `CAT-M4` TestWriter's flag; recorded in `docs/pending.md` S3 and `docs/next-steps.md` Pass 67.

## RESOLVED

_(Resolved rows are marked inline in the OPEN block: **GAP-36** (Node `D-11`/`gap-36-settings-capability`, 2026-12-28) and **GAP-40** (Node `D-12`/`gap-40-vault-ref-grammar`, 2026-12-29), plus the inline-RESOLVED rows inside the GAP-17..GAP-30 block.)_

## SUPERSEDED / ARCHIVED

_(none.)_
