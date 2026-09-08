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

- **GAP-1 — Multi-Query Retrieval belongs inside Incanter (engine boundary).**
  Astrographer's `rag_query`/`rag_stream` (spec §4.3.2) should stay a single
  call; fanning out N query variants is an Incanter-side (Rust) query-time
  behavior, not an Astrographer HTTP loop.
  - **Observed:** Astrographer's RAG research (Pass 8) recommends Multi-Query
    Retrieval as SHOULD HAVE, with region/node-kind-scoped variants and exact
    merge by stable node/document id.
  - **Reproduction / requirement:** the Astrographer client should issue one
    `ragQuery`, not an N× HTTP loop; Incanter should expose the variant
    fan-out as an engine-side capability.
  - **Suspected root cause:** Incanter's `POST /v1/query` has no multi-query
    mode.
  - **Proposed fix shape (owned by Incanter):** add a multi-query mode to
    Incanter's query endpoint (variant count + scoping params), returning the
    merged/deduped result. Astrographer's `ragQuery` then passes the params
    through unchanged.
  - **Consumer workaround:** none in place yet — the Astrographer RAG pipeline
    spec (next unit) will pin the handoff; until Incanter lands it, this stays a
    SHALL-not-block gap.
  - **Source:** `docs/research/multi-query-retrieval-research-notes.md`.

- **GAP-2 — Incanter three-way lexical fusion (BM25 + vector + graph-tension).**
  Incanter's `POST /v1/query` already fuses graph-tension + vector (the
  HybridRAG axis, `vector_weight`/`graph_weight`); the lexical (BM25) leg is
  missing, so exact-match on `factKey`/`title`/`tags` is not available through
  Incanter.
  - **Observed:** Pass 8 research identifies exact-match fact-key retrieval as
    a narrow MUST HAVE for the single-source-of-truth model.
  - **Reproduction / requirement:** a query for a specific `factKey` should
    surface that fact node exactly, not only by embedding similarity.
  - **Suspected root cause:** Incanter's hybrid is graph-tension + vector only.
  - **Proposed fix shape (owned by Incanter):** add a lexical (BM25) leg to
    Incanter's query fusion (RRF or weighted three-way). Astrographer's local
    BM25 `local` leg is the fallback that works when Incanter is unavailable
    (D2).
  - **Consumer workaround (in place / planned):** Astrographer-side local BM25
    index over `factKey`/`title`/`tags` (SHOULD HAVE, `local` source) —
    partially mitigates while Incanter's three-way fusion is pending.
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

## RESOLVED

_(none yet.)_

## SUPERSEDED / ARCHIVED

_(none.)_
