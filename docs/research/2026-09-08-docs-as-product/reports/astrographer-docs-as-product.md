# Astrographer: Docs-as-Product Is Its Core

## Angle

Astrographer is the Auspicion Suite's documentation/wiki app — a Graphical RAG
engine plus document store/wiki whose defining feature is cross-link/data-embed
consistency and a single source of truth for facts. The "docs as a product"
principles from the source notes (docs owner, sole source of truth, agent-first
reachability, feedback loop) are not an optional add-on for Astrographer: they
are the product's own contract. This report grounds those principles in current
web practice and maps each one onto Astrographer's behavior contract
(`docs/specs/astrographer.md`) and its RAG surface.

## Findings

### F1 — Docs-as-product is a recognized discipline, and it centers on ownership

The source notes argue that documentation has shifted from technical writers to
product managers and engineers, and that docs must be treated as a product with
an owner. This is now a mainstream position. Industry guidance frames
documentation as a core feature that needs a named owner, product-level
priorities, and a maintenance roadmap rather than an afterthought. A recurring
theme is the split of responsibility: a **doc product owner** owns the
infrastructure, the authoring tooling, and the discovery/useability systems,
while **feature PMs and engineers** own the accuracy of the content and run
initial drafts. This two-tier ownership model maps directly onto Astrographer's
architecture: the tool is the *infrastructure* layer, and the suite's engineers
are the *content-accuracy* owners.

### F2 — AI/agent traffic now rivals or exceeds human traffic, so docs must be agent-first

The source notes cite that AI traffic is now greater than human traffic (human
traffic ~47%; Gitbook ~48.2% human). Gitbook's own published data confirms this
trend: a large share of documentation traffic now comes from AI agents reading
docs, and Gitbook has shipped "LLM-ready docs" tooling and analytics to serve
that audience. The implication is direct for Astrographer: its documents are
read by both humans and agents, and agents lack the outside context a human
brings, so they depend entirely on what the docs say. Bad docs become bad
actions. Astrographer's RAG surface (consuming Incanter, and later Zodiac) is
precisely the mechanism by which agents retrieve and act on documentation, so
the quality of the graph and the consistency of facts directly determines the
quality of agent actions.

### F3 — Agent-first reachability has concrete standards: llms.txt and MCP

The source notes call for making docs reachable via `llms.txt`, MCP, and
pages that can be copied as markdown. These are now real, documented standards:

- **llms.txt** is a proposed convention (a `llms.txt` file at a site root that
  points agents to the markdown files they should read, with a `llms-full.txt`
  variant for the full corpus). It is exactly the "sole source of truth with
  access paths llms.txt / llms-full.txt" the notes describe.
- **MCP (Model Context Protocol)** is the open standard for exposing tool
  surfaces to agents. The suite's D4 constraint (MCP-GUI feature parity) is
  already aligned with the industry direction of making every feature reachable
  through an agent-facing protocol.

For Astrographer, this means its published wiki (via the Astral push, edge #2)
should expose an `llms.txt`/`llms-full.txt` surface, and its MCP tool set
(§4.5.1) is the agent-facing reachability layer.

### F4 — Single source of truth is the core of docs-as-product, and it is Astrographer's defining feature

The notes' "Sole Source of Truth" section (canonical documentation, access
paths) is the conceptual heart of docs-as-product. Astrographer's entire design
goal is to enforce this: a `fact` node's canonical `value` is the single source
of truth, and every `embed` snapshot and `link` must stay consistent with it
(§4.2.3). The publish gate (`UnresolvedReference` on `BROKEN`/`STALE`) is the
enforcement point that guarantees published documentation is consistent. This is
not a coincidence — Astrographer is the suite's implementation of the
docs-as-product "sole source of truth" principle, made mechanical.

### F5 — Feedback loops are a documented practice, and Astrographer's consistency report is a feedback surface

The notes call for tracking usage and outcomes: what is searched, what is
found, what is *not* found, then capturing feedback and shipping it. This is a
documented practice in the docs tooling space (search analytics, feedback
management, "internal search queries reveal documentation gaps"). Astrographer
has a native analog: `getConsistencyReport(wikiId)` (§4.2.3) surfaces every
`BROKEN`/`STALE` reference — i.e., the places where documentation has drifted
from its source of truth. That is a machine-readable "what is not consistent"
signal that can drive the maintenance roadmap the notes demand.

### F6 — Docs-as-code and CI validation are the tooling layer docs-as-product needs

The notes call for CI tooling for doc publish: tone linting, accuracy
verification for API contracts and code-representation accuracy, and validation
tools (linting). This is the "docs-as-code" discipline — keeping documentation
in sync with the codebase through the same review/CI pipeline as code. For
Astrographer, the consistency invariant (§4.2.3) and the publish gate are the
CI-style validation that prevents stale facts from shipping, and the
`provident-graph/1` push contract (§4.4) with `contentHash` idempotency is the
integrity check that keeps the published wiki in sync with the source of truth.

## Suite Application

Astrographer is not merely *informed by* docs-as-product — it is the suite's
concrete implementation of it. The mapping is direct:

| Docs-as-product principle (source notes) | Astrographer mechanism (spec) |
| --- | --- |
| Documentation must have an owner (doc product owner + feature PMs/engineers) | Astrographer is the authoring infrastructure; suite engineers own content accuracy. The tool provides the agenting tooling and discovery systems. |
| Sole source of truth (canonical docs, llms.txt/llms-full.txt access paths) | `fact` nodes are the canonical single source of truth; `embed`/`link` consistency enforced (§4.2.3); publish gate blocks `BROKEN`/`STALE` (§4.1.3). |
| Agent-first reachability (llms.txt, MCP, markdown-copyable pages) | MCP tool set (§4.5.1) is the agent surface; the Astral-published wiki (edge #2) should expose `llms.txt`/`llms-full.txt`; Provident graphs render as markdown-copyable content. |
| Feedback loop (what's searched/found/not found; ship feedback) | `getConsistencyReport` (§4.2.3) surfaces `BROKEN`/`STALE` drift; search/RAG analytics can reveal what agents fail to find. |
| CI tooling for doc publish (linting, accuracy verification) | Consistency invariant + publish gate (§4.2.3) are the CI-style validation; `provident-graph/1` + `contentHash` idempotency (§4.4) is the integrity check. |
| Bad docs become bad actions (agents lack outside context) | RAG surface (§4.3) is how agents retrieve docs; graph quality and fact consistency directly determine agent action quality. |

**RAG surface implication.** The RAG surface (§4.3) is the agent-facing read
path. Because agents lack outside context, the graph must be self-describing:
facts must be canonical, references must resolve, and the consistency report
must be the feedback signal that keeps the graph trustworthy. The `source`
union (`local`/`incanter`/`zodiac`) means agent queries can pull from multiple
stores; the single-source-of-truth invariant must hold across all of them so an
agent never receives a stale or contradictory fact.

**MCP-GUI parity (D4).** The suite's D4 constraint already implements the
"make it reachable" principle: every non-security feature is reachable through
both GUI and MCP. Astrographer's MCP tool set (§4.5.1) is the agent-facing
reachability layer, and the security-configuration carve-out (§4.5.4) correctly
keeps credentials out of the agent surface.

## Recommendation

**Tier: MUST** — docs-as-product is not a recommendation for Astrographer; it
is the product's core contract, and the spec already encodes most of it. The
recommendations below are the concrete gaps to close so the principle is fully
realized.

1. **MUST — Treat the consistency invariant as the docs-as-product "sole source
   of truth" enforcement, and keep it non-negotiable.** The publish gate
   (§4.2.3) is the mechanical guarantee that published documentation is
   consistent. Do not weaken it. It is the single most important docs-as-product
   behavior in the suite.

2. **MUST — Expose an agent-first reachability surface on the published wiki.**
   The Astral-published wiki (edge #2) should expose `llms.txt` and
   `llms-full.txt` so agents can discover and read the full corpus. This is the
   "sole source of truth with access paths" the notes demand, and it is a
   concrete, low-cost addition to the Astral hosting contract.

3. **MUST — Keep the MCP tool set (§4.5.1) as the agent-facing surface and
   reconcile it suite-wide (F2).** D4 parity is the suite's implementation of
   agent-first reachability. Resolving the open F2 flag (suite-wide MCP surface)
   is required to make the agent surface complete and verifiable.

4. **SHOULD — Make the consistency report a feedback-loop driver.** Wire
   `getConsistencyReport` output into a maintenance roadmap: `BROKEN`/`STALE`
   references are the "what is not consistent" signal that should trigger
   re-sync and doc updates, mirroring the notes' "capture feedback and ship it"
   loop.

5. **SHOULD — Add search/RAG analytics to reveal what agents fail to find.**
   Track what is searched, what is found, and what is not found across the RAG
   surface (§4.3) and the published wiki, and feed that into the doc maintenance
   roadmap. This is the "what is not being found" feedback the notes call for.

6. **SHOULD — Document the docs-as-product contract in Astrographer's own
   spec.** Add a section to `docs/specs/astrographer.md` that names the
   docs-as-product principles (owner, sole source of truth, agent-first
   reachability, feedback loop) and maps each to the mechanism that implements
   it, so the contract is self-documenting and a TestWriter can derive the
   consistency states from it.

7. **NICE — Provide markdown-copyable rendering of Provident graphs.** The notes
   call for "pages that can copy as markdown." Ensure the GUI can export any
   document as clean markdown (with resolved embeds/links) so both humans and
   agents can consume it outside the app.

8. **PARKED — Full docs-as-code CI pipeline (tone linting, API-contract
   accuracy verification).** The consistency invariant already provides the
   accuracy gate. Tone linting and API-contract verification are valuable but
   belong to the broader suite tooling effort and can be parked until the core
   consistency and reachability work lands.

## Sources

- [Documentation as a Product: Treating Help Content Like a Core Feature — HelpDocs](https://blog.helpdocs.io/documentation-as-a-product/)
- [Splitting Documentation Responsibilities Between Engineering and Product Teams — Doc Holiday](https://doc.holiday/blog/splitting-documentation-responsibilities-engineering-product)
- [The /llms.txt file, v2 — llmstxt.org](https://llmstxt.org/)
- [llms.txt format: complete spec reference — llmtxt.info](https://llmtxt.info/llms-txt-format/)
- [AnswerDotAI/llms-txt — GitHub](https://github.com/AnswerDotAI/llms-txt)
- [Add llms.txt — Vercel Academy](https://vercel.com/academy/agent-friendly-apis/add-llms-txt)
- [Model Context Protocol specification — modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2026-07-28/basic/index)
- [MCP architecture — modelcontextprotocol.io](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)
- [Contract First — Agents First](https://agentsfirst.dev/principles/contract-first/)
- [The 9 Implementation Principles — Agents First](https://agentsfirst.dev/principles/)
- [AI docs data 2025 — Gitbook](https://www.gitbook.com/blog/ai-docs-data-2025)
- [LLM-ready docs — Gitbook](https://gitbook.com/docs/getting-started/llm-ready-docs)
- [Gitbook analytics — Gitbook](https://gitbook.com/docs/analytics)
- [Internal search queries reveal what your documentation is missing — Moonpool](https://moonpool.ai/resources/blog/knowledge-management/internal-search-queries-reveal-documentation-gaps)
- [Feedback management — Document360](https://docs.document360.com/docs/feedback-management)
- [Documentation as Code: A Practical Guide for Dev Teams — Sourcegraph](https://sourcegraph.com/blog/documentation-as-code)
