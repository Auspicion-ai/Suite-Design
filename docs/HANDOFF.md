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

## Handoff mechanics

- The owning project receives these as issues (symptom / reproduction / root
  cause / proposed fix shape above). File them against the tool's own tracker.
- None of these require a behavior change in THIS repo to unblock; the consumer
  workarounds are in place.
- Environment-only findings and top-level architecture questions are NOT tool
  defects — they are recorded in `docs/decisions.md` / `docs/pending.md` for
  this repo's own maintenance.
