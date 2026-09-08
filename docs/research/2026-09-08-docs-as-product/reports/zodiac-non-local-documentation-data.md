# Zodiac: Non-Local Documentation Data as a Product

## Angle

Zodiac is the Auspicion Suite's backend/remote RAG companion to Astrographer — a
graphical RAG engine integrated with web crawlers that fetches **non-local
information** (dependency packages, current web data), pre-graphs and
vector-embeds it, and replies to Astrographer queries with that data
(`docs/specs/zodiac.md` §2, §4.2). The "docs as a product" principles from the
source notes (docs owner, sole source of truth, agent-first reachability,
feedback loop) apply to Zodiac in **two directions**: (1) the **crawled data
itself becomes a documentation product** — web-crawled docs, dependency-package
docs, and RAG over external docs must be treated as a product with freshness,
accuracy, and agent reachability; and (2) **Zodiac's own docs must be
agent-reachable** (llms.txt, MCP) so agents can discover and use the service.
This report grounds those principles in current web practice and maps each one
onto Zodiac's behavior contract (`docs/specs/zodiac.md`).

## Findings

### F1 — Docs-as-product centers on ownership, and for Zodiac the "doc" is the crawled RAG store

The source notes argue that documentation has shifted from technical writers to
product managers and engineers, and that docs must be treated as a product with
an owner. For Zodiac this principle is inverted and amplified: Zodiac does not
author documentation — it **crawls and re-publishes other people's
documentation** (dependency-package docs, current web data) as a queryable RAG
store. The "doc product owner" role therefore splits into two: (a) the **crawl
pipeline owner** who owns the infrastructure, the crawler auth, the freshness
schedule, and the discovery/useability of the RAG store; and (b) the **data
accuracy owner** who owns whether the crawled data is current, correctly
pre-graphed, and correctly vector-embedded. The source notes' "bad docs become
bad actions" warning is the core risk: because agents (Astrographer) lack
outside context, they act entirely on what Zodiac returns — so a stale or
mis-graphed crawl becomes a bad action downstream.

### F2 — AI/agent traffic now rivals or exceeds human traffic, so Zodiac's crawled data must be agent-first

The source notes cite that AI traffic is now greater than human traffic (human
traffic ~47%; Gitbook ~48.2% human). Gitbook's published data confirms this
trend and Gitbook has shipped "LLM-ready docs" tooling to serve the agent
audience. For Zodiac this is existential: **Zodiac's entire consumer is an
agent** (Astrographer, and via Solomon, other instances). There is no human
reading loop to catch a bad crawl. The RAG store is read by agents only, so the
quality of the pre-graph and the freshness of the embeddings directly determine
the quality of agent actions. This is the strongest possible form of the
"agents lack outside context" argument — Zodiac has no human fallback at all.

### F3 — Agent-first reachability has concrete standards: llms.txt and MCP

The source notes call for making docs reachable via `llms.txt`, MCP, and pages
that can be copied as markdown. These are now real, documented standards:

- **llms.txt** is a proposed convention (a `llms.txt` file at a site root that
  points agents to the markdown files they should read, with a `llms-full.txt`
  variant for the full corpus). It is exactly the "sole source of truth with
  access paths llms.txt / llms-full.txt" the notes describe.
- **MCP (Model Context Protocol)** is the open standard for exposing tool
  surfaces to agents. The suite's D4 constraint (MCP-GUI feature parity) is
  already aligned with the industry direction of making every feature reachable
  through an agent-facing protocol.

For Zodiac this applies in two ways. First, **Zodiac's own docs** (its API, its
MCP surface, its RAG store schema) should expose an `llms.txt`/`llms-full.txt`
surface so agents can discover and use the service. Second, **the crawled data
Zodiac returns** should be consumable as markdown (the notes' "pages that can
copy as markdown") so an agent can act on a clean, self-contained document
rather than a raw crawl.

### F4 — Crawling is governed by the Robots Exclusion Protocol, and Zodiac's crawler must honor it

Zodiac's web crawlers fetch non-local information (§4.1). The Robots Exclusion
Protocol is now an IETF standard (RFC 9309), and Google publishes a detailed
interpretation of the robots.txt specification. This is a first-class contract
concern for Zodiac: the spec already pins a fail-state for a blocked crawler
(§6.1, FS-1 — robots denial, HTTP 403/429, network-level block → crawl FAILED).
The docs-as-product lens adds a nuance: **the crawled documentation is only as
good as the crawler's compliance and coverage**. Honoring robots.txt is both a
legal/ethical obligation and a reliability concern — a crawler that ignores
robots.txt risks being blocked, which is exactly the FS-1 fail-state. The
crawler auth configuration is correctly a GUI-only security carve-out (§4.5),
keeping credentials out of the agent surface.

### F5 — Dependency-package docs are structured, registry-served data, not arbitrary web pages

Zodiac's primary non-local source is dependency packages (§2, §4.1). Package
registries expose this as structured, machine-readable data: the npm registry
API documents package metadata and READMEs as JSON responses. This is a
significant finding for Zodiac's pre-graphing pipeline (§4.2): a dependency
package's metadata, its dependencies, and their relationships are **already
semi-structured** before Zodiac crawls them. The pre-graphing step (§4.2) is
therefore not parsing arbitrary HTML — it is normalizing structured registry
data into the graph. This makes the "docs as a product" accuracy bar more
achievable for the dependency-package source type than for the general web
source type, and it suggests Zodiac should prefer registry APIs over HTML
scraping where available.

### F6 — RAG over web data goes stale; freshness is a first-class product concern

The source notes call for tracking usage and outcomes and acting on feedback.
For a web-crawled RAG store, the dominant feedback signal is **staleness**:
web data changes, and a RAG index that is not refreshed feeds agents stale
facts. Industry guidance on RAG pipelines emphasizes keeping indexes fresh via
web monitoring and live-data refresh. Zodiac's spec already encodes this
directly: the RAG store has `STALE` and `REFRESHING` states (§4.2), stale
results are returned flagged `stale: true` (§4.3.2, §6.11), and a crawl id that
already SUCCEEDED may be re-triggered to **refresh** the data (§4.1.2). This is
the docs-as-product "feedback loop" made mechanical: the `STALE` flag is the
"what is not fresh" signal that drives the refresh schedule. The docs-as-product
lens says this freshness mechanism is not an edge case — it is the core product
quality bar for a web-crawled documentation store.

### F7 — Zodiac's own docs must be agent-reachable, and the MCP surface is the reachability layer

The source notes' "make it reachable" (llms.txt, MCP, markdown-copyable pages)
applies to Zodiac's own documentation and its service surface. Zodiac's
PROVISIONAL MCP surface (§4.5) — `zodiac_query`, `zodiac_crawl`,
`zodiac_crawl_status`, `zodiac_rag_status` — is the agent-facing reachability
layer. The docs-as-product lens adds two requirements: (1) Zodiac's own docs
should expose `llms.txt`/`llms-full.txt` so agents can discover the service and
its MCP tools; and (2) the MCP surface itself is the "documentation" an agent
reads to act — so the tool signatures and the RAG store schema must be
self-describing and accurate, because an agent has no other context. The D4
parity rule (§4.5) already implements "make it reachable"; the security
carve-out (crawler auth, credentials, schedule config) correctly keeps
credentials out of the agent surface.

## Suite Application

Zodiac is the suite's **non-local documentation engine** — the component that
turns web-crawled and dependency-package documentation into a queryable,
agent-reachable RAG product. The mapping of docs-as-product principles onto
Zodiac is direct:

| Docs-as-product principle (source notes) | Zodiac mechanism (spec) |
| --- | --- |
| Documentation must have an owner (doc product owner + feature PMs/engineers) | Crawl-pipeline owner owns infrastructure/crawler auth/freshness schedule; data-accuracy owner owns pre-graph + embedding correctness. The RAG store is the "doc" being owned. |
| Sole source of truth (canonical docs, llms.txt/llms-full.txt access paths) | The RAG store for a target is the canonical non-local source; `STALE`/`REFRESHING` states (§4.2) keep it truthful; Zodiac's own docs should expose `llms.txt`/`llms-full.txt`. |
| Agent-first reachability (llms.txt, MCP, markdown-copyable pages) | PROVISIONAL MCP surface (§4.5) is the agent-facing layer; crawled data should be consumable as markdown; Zodiac's own docs should expose `llms.txt`/`llms-full.txt`. |
| Feedback loop (what's searched/found/not found; ship feedback) | `STALE` flag (§4.3.2, §6.11) is the "what is not fresh" signal; refresh re-trigger (§4.1.2) is the "ship it" action; query-driven crawl (§4.1.1) is the "what is not found" trigger. |
| CI tooling for doc publish (linting, accuracy verification) | Crawl idempotency (§4.1.2) + RAG store state machine (§4.2) are the integrity checks; embedding-failure → crawl FAILED (§6.4) is the accuracy gate. |
| Bad docs become bad actions (agents lack outside context) | Zodiac's only consumer is an agent (Astrographer, Solomon); no human reading loop. Stale/mis-graphed data becomes a bad agent action. |

**RAG surface implication.** The query-reply surface (§4.3) is the agent-facing
read path. Because Zodiac's consumer is an agent with no outside context, the
returned data must be self-describing: each result carries `type`, `itemId`,
`snippet`, `sourceCrawlId`, and `stale` (§4.3.2). The `stale` flag is the
critical docs-as-product signal — it tells the agent (and Astrographer) that the
data is present but not current, so the agent can decide whether to act on it or
trigger a refresh. This is the "bad docs become bad actions" mitigation made
mechanical.

**MCP-GUI parity (D4).** The suite's D4 constraint already implements the
"make it reachable" principle: every non-security feature is reachable through
both GUI and MCP. Zodiac's PROVISIONAL MCP surface (§4.5) is the agent-facing
reachability layer, and the security-configuration carve-out (crawler auth,
credentials, schedule config) correctly keeps credentials out of the agent
surface (§4.5, §6.7). The open MCP-surface item (`docs/pending.md` #2) is the
one gap that must resolve to make the agent surface complete and verifiable.

**Freshness as a product contract.** The single most important docs-as-product
insight for Zodiac is that **freshness is the product**. A web-crawled RAG store
that returns stale data is a documentation product that has gone bad. The spec
already encodes this (§4.2 `STALE`/`REFRESHING`, §4.1.2 refresh re-trigger,
§6.11 stale flag), and the docs-as-product lens says this must be treated as a
first-class, owned, measured contract — not an edge case.

## Recommendation

**Tier: MUST** — docs-as-product is not a recommendation for Zodiac; it is the
product's core contract. Zodiac's entire value is supplying non-local data that
a purely local Astrographer cannot obtain, and its only consumer is an agent. The
recommendations below are the concrete gaps to close so the principle is fully
realized.

1. **MUST — Treat freshness as the core product contract, and keep the
   `STALE`/`REFRESHING` state machine non-negotiable.** The RAG store states
   (§4.2), the refresh re-trigger (§4.1.2), and the `stale: true` flag (§4.3.2,
   §6.11) are the mechanical guarantee that Zodiac never silently feeds an agent
   stale data. Do not weaken them. This is the single most important
   docs-as-product behavior in Zodiac.

2. **MUST — Expose an agent-first reachability surface on Zodiac's own docs.**
   Zodiac's own documentation (its API, its MCP surface, its RAG store schema)
   should expose `llms.txt` and `llms-full.txt` so agents can discover and use
   the service. This is the "sole source of truth with access paths" the notes
   demand, and it is a concrete, low-cost addition to Zodiac's hosting contract.

3. **MUST — Keep the MCP surface (§4.5) as the agent-facing layer and reconcile
   it suite-wide (F2).** D4 parity is the suite's implementation of agent-first
   reachability. Resolving the open MCP-surface item (`docs/pending.md` #2) is
   required to make the agent surface complete and verifiable.

4. **MUST — Honor the Robots Exclusion Protocol (RFC 9309) in the crawler, and
   treat crawler compliance as a reliability contract.** The spec already pins
   the blocked-crawler fail-state (§6.1, FS-1). Docs-as-product adds that
   compliance is also a data-quality concern: a crawler that ignores robots.txt
   risks being blocked, which degrades the RAG store's coverage. Keep crawler
   auth GUI-only (§4.5) and document the compliance policy.

5. **SHOULD — Prefer registry APIs over HTML scraping for dependency-package
   docs.** Package registries (e.g. the npm registry API) expose package
   metadata and READMEs as structured JSON. The pre-graphing step (§4.2) should
   normalize this structured data rather than parse arbitrary HTML, which raises
   the accuracy bar for the dependency-package source type.

6. **SHOULD — Make crawled data consumable as markdown.** The notes call for
   "pages that can copy as markdown." Ensure the RAG store can return a clean,
   self-contained markdown document (with resolved graph/vector context) so an
   agent can act on it directly, rather than on a raw crawl.

7. **SHOULD — Add freshness/usage analytics to reveal what agents fail to find.**
   Track what is queried, what is found, what is returned stale, and what is not
   found across the query-reply surface (§4.3), and feed that into the refresh
   schedule and crawl priorities. This is the "what is not being found" feedback
   the notes call for, and it directly drives the query-driven crawl trigger
   (§4.1.1).

8. **SHOULD — Document the docs-as-product contract in Zodiac's own spec.** Add
   a section to `docs/specs/zodiac.md` that names the docs-as-product principles
   (owner, sole source of truth, agent-first reachability, feedback loop) and
   maps each to the mechanism that implements it, so the contract is
   self-documenting and a TestWriter can derive the freshness states from it.

9. **NICE — Provide a markdown-copyable export of Zodiac's own docs and of
   crawled results.** The notes call for "pages that can copy as markdown."
   Ensure both Zodiac's own documentation and the RAG store's returned data can
   be exported as clean markdown for both humans and agents.

10. **PARKED — Full docs-as-code CI pipeline (tone linting, API-contract
    accuracy verification).** The RAG store state machine and the
    embedding-failure gate (§6.4) already provide the accuracy gate. Tone
    linting and API-contract verification are valuable but belong to the broader
    suite tooling effort and can be parked until the core freshness and
    reachability work lands.

## Sources

- [The /llms.txt file, v2 — llmstxt.org](https://llmstxt.org/)
- [llms.txt format: complete spec reference — llmtxt.info](https://llmtxt.info/llms-txt-format/)
- [AnswerDotAI/llms-txt — GitHub](https://github.com/AnswerDotAI/llms-txt)
- [Add llms.txt — Vercel Academy](https://vercel.com/academy/agent-friendly-apis/add-llms-txt)
- [Model Context Protocol specification — modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-11-25/index)
- [MCP getting started — modelcontextprotocol.io](https://modelcontextprotocol.io/docs/2025-11-25/getting-started/intro)
- [LLM-ready docs — Gitbook](https://gitbook.com/docs/getting-started/llm-ready-docs)
- [AI-Ready Documentation with MCP and llms.txt — documentation.ai](https://documentation.ai/solutions/ai-ready-documentation)
- [RFC 9309: Robots Exclusion Protocol — IETF](https://www.rfc-editor.org/rfc/rfc9309.html)
- [How Google Interprets the robots.txt Specification — Google for Developers](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)
- [Scraping Web Data for AI, RAG, and LLM Pipelines — Apify](https://use-apify.com/docs/apify-use-cases/data-for-ai-rag)
- [npm registry API — GitHub](https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md)
- [npm package metadata response — GitHub](https://github.com/npm/registry/blob/main/docs/responses/package-metadata.md)
- [Documentation in the Age of AI: Why Docs Are a Product — Commit Your Code](https://www.commityourcode.com/sessions/documentation-in-the-age-of-ai-why-docs-are-a-product-kuteeiof80z1ega2nt)
- [How to Keep RAG Pipelines Fresh with Web Monitoring — PageCrawl](https://pagecrawl.io/blog/keep-rag-pipelines-fresh-web-monitoring)
- [Building a RAG Pipeline on Live Web Data — Massive](https://www.joinmassive.com/blog/building-a-rag-pipeline-on-live-web-data-without-stale-indexes)
