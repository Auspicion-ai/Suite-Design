# Zodiac — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31; **amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U6)**.
- **Tool lifecycle:** IN DEVELOPMENT (see `docs/architecture-overview.md` §4.3, `docs/integration-matrix.md` §3.1) — P1 `in-design`, P3 deferred (`Zodiac/strata/canonical/contracts.json`).
- **Contract scope (P3):** this file is the **P3 crawl/mine RAG-engine draft** (GAP-24, `docs/defects.md`; `docs/pending.md` D13). Zodiac's **shipped P1 contract is its own `strata/L2/**` corpus** (`strata/L2/**` is the authority for internals; `strata/canonical/` the machine census source). Where this draft and `strata/L2/**` disagree on an internal, `strata/L2/**` governs; every internal cited below is cited, not restated.
- **Companion docs:** `docs/architecture-overview.md` (component registry §4, layering §5, cross-cutting principles §6, integration summary §7, open questions §8); `docs/integration-matrix.md` (directed edges §3.2, interconnection design §4, MCP-GUI parity §5, flow examples §6, open questions §7); `docs/decisions.md` (ACTIVE decisions, esp. D2-CLARIFICATION, MANAGED-SERVICE-PHASING, D4, D4-CARVEOUT-SCOPE, `UNIFIED-DESIGN-GUIDE-001`, `MODEL-CATALOG-001`); `docs/pending.md` (open question #2); `docs/specs/unified-design-guide.md` (`UNIFIED-DESIGN-GUIDE-001` — the suite-level AI capability level / document-flow criterion / model-tier contract; **this contract is its deferred unit U6**, guide §1.3 + §5); `docs/specs/centralized-model-catalog-review.md` + `docs/specs/centralized-model-catalog-proposal.md` (`MODEL-CATALOG-001` — the shared model catalog and the per-host provider-credential vault; Zodiac **MAY** read the catalog and absence degrades); `docs/research/2026-12-28-unified-design-guide-prior-art.md` (`:472` — no LLM/provider config in Zodiac `src/`), `docs/research/2026-12-28-centralized-model-provider-lookup.md` (`:86`).
- **Format:** compile-horizon-review (status / what the proposal asks / feasibility verdict / behavior contract / integration contract / fail-states / gaps + costs-benefits). This is a documentation deliverable only — no code, no tests.

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31; amended 2026-12-29 (unit U6).**

Zodiac is an **IN DEVELOPMENT** tool (`docs/architecture-overview.md` §4.3; P1
`in-design`, P3 `deferred` — `Zodiac/strata/canonical/contracts.json`). **This file
pins the P3 behavior** Zodiac's own repo must honor when the crawl/mine surface
lands; its **shipped P1 contract is its own `strata/L2/**` corpus** (GAP-24,
`docs/defects.md`). It is derived from the top-level architecture
(`docs/architecture-overview.md`), the directed integration edges
(`docs/integration-matrix.md` §3.2), and the ACTIVE decisions
(`docs/decisions.md`). One item that would finalize this contract remains OPEN
and is flagged inline (§4.5, §7): the exact MCP surface (`docs/pending.md` #2).
The D4 security-configuration carve-out scope (`docs/pending.md` #10) is
RESOLVED (decision D4-CARVEOUT-SCOPE). Until the MCP surface resolves, the
provisional MCP pins in this contract govern and are marked **PROVISIONAL**.

**Amendment (2026-12-29 — `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001`, unit
U6).** The suite-level behavior contract `UNIFIED-DESIGN-GUIDE-001` amends this
contract as its deferred unit **U6** (guide §1.3, §5 matrix), and `MODEL-CATALOG-001`
amends it with the catalog-read clause. What this amendment adds — prose only, no
code, no tests, **no existing FS row changed**:

| Added / changed | Where |
| --- | --- |
| The **document-flow declaration** (the UD-12 ruling: Zodiac's product vs. its derived pre-graph) | §4.2.1.1 |
| The **AI capability level gate** on `zodiac_enrich` (`minLevel: support-only`) and the model-tier declaration; the **D2 cost budget unchanged** | §4.2.2 |
| `zodiac_enrich` **present-and-refused**; the AI-tooling carve-out additions | §4.5 |
| The **operator settings home**, the level / `approvalRequired` / `tierCeiling` / mapping / per-tool default override, the **catalog read**, and the refusal family | §4.6 (new) |
| **P-1..P-3**, the **middleman** (UDG-C9..C12) and the **no-AI-only-surface** rule | §4.7 (new) |
| Fail-state rows `AiLevelDenied`, `ModelTierUnavailable`, `ModelPricingOutOfBand` and the guide's Zodiac-homed register rows | §6.17–§6.19 + the register cross-reference |
| What is left for a Zodiac code unit + the unverified items | §7.5 |

**This amendment does not change Zodiac's P1 scope.** Zodiac's own corpus keeps
crawl/mine/enrichment out of P1 (**`EX-07`**, `../Zodiac/strata/L1/oracle-and-exceptions.md:92-101`;
P3 `deferred`, `../Zodiac/strata/canonical/contracts.json:24-28`), and
`service-api` already carves settings mutation and any future
crawler/embedding/security-policy configuration out of MCP
(`../Zodiac/strata/L2/service-api/interface.md:1856-1868`). Zodiac has **no LLM and
no provider/model configuration in `src/` today** — the local-LLM enrichment is
spec-level only (`docs/research/2026-12-28-centralized-model-provider-lookup.md:86`;
`docs/research/2026-12-28-unified-design-guide-prior-art.md:472`). Every level, tier
and settings obligation this amendment states is therefore a **contract obligation
for the P3 surface** and takes effect at P3 activation, with one exception that
binds now: the **carve-out** (§4.5, §4.6.2) — no MCP path resolves into the AI
settings record.

---

## 2. What the proposal asks

**Purpose.** Zodiac is a **backend/remote companion to Astrographer** — a
**graphical RAG engine integrated with web crawlers** that replies to queries
from Astrographer with **pre-graphed and vector-embedded data**
(`docs/architecture-overview.md` §4.3). It supplies the **non-local
information** (dependency packages, current web data) that a purely local
Astrographer cannot (`docs/architecture-overview.md` §7). It is a
**substantive data-producing service (a remote RAG engine), not a pure
connector** (`docs/architecture-overview.md` §5.3).

**Scope.**
- Crawl the web for non-local information (dependency packages, current web
  data) and **pre-graph** + **vector-embed** the crawled data into a queryable
  RAG store.
- Reply to queries from Astrographer with the pre-graphed, vector-embedded
  data (edge #1, mechanism `MCP` / `AUGUR`).
- Participate in Solomon cross-instance search (edge #7, mechanism `SOLOMON`).
- Operate as a **remote/backend** service. Per MANAGED-SERVICE-PHASING, Zodiac
  is a **Phase-1 managed-service component** (remote/backend)
  (`docs/decisions.md`). Per D2-CLARIFICATION, remote-only features are
  acceptable here because the design case requires them for maximal utility —
  Zodiac's entire value is supplying data that cannot be local
  (`docs/decisions.md`).

**Design goals.**
- **Remote RAG (D2-CLARIFICATION).** Zodiac is remote/backend by design. Its
  value is the non-local data a purely local Astrographer cannot obtain. This
  is the design case that justifies remote-only features under
  D2-CLARIFICATION (`docs/decisions.md`). Zodiac is **additive**: it is never
  required for Astrographer's core local function (D2, `docs/architecture-overview.md` §5.3).
- **Interconnection (D3).** Zodiac both gains (receives queries, is
  cross-instance searchable) and provides (non-local RAG data) utility when
  combined with other tools (`docs/decisions.md` D3).
- **MCP-GUI parity (D4).** every non-security design feature is reachable
  through both the GUI and optionally exposable MCP endpoints — for Zodiac, which has
  **no GUI of its own**, the surface pair is its HTTP JSON surface ↔ its MCP surface
  (§4.5; amended 2026-12-29, unit U6) — and security configuration (crawler auth) is
  **operator-surface-only / never MCP** (`docs/decisions.md` D4,
  `docs/integration-matrix.md` §5).
- **Managed-service Phase-1.** Zodiac is a Phase-1 managed-service component
  (remote/backend) per MANAGED-SERVICE-PHASING (`docs/decisions.md`). The
  managed service is the "pay for maximum utility" option for users who do not
  want to self-host the full stack (`docs/integration-matrix.md` §4.1).

**What this contract does NOT cover.** Zodiac's own source, tests, or
implementation. Astrographer's query-side behavior is owned by Astrographer's
contract; this contract pins Zodiac's reply-side contract. The Solomon peer
network's internal design is owned by the Solomon contract
(`docs/specs/solomon.md`); this contract pins Zodiac's searchable-side
contract.

---

## 3. Feasibility verdict

**Verdict: FEASIBLE — the P3 draft of an IN DEVELOPMENT tool, with one OPEN item
that must resolve before the contract is final.**

Zodiac is architecturally well-scoped and consistent with the ACTIVE decisions.
The remote RAG model is justified by D2-CLARIFICATION: Zodiac's entire value is
supplying non-local data (dependency packages, current web data) that a purely
local Astrographer cannot obtain, so remote-only features are acceptable here
(`docs/decisions.md`). The managed-service placement is pinned by
MANAGED-SERVICE-PHASING: Zodiac is a Phase-1 remote/backend managed-service
component (`docs/decisions.md`). The interconnection edges are all PLANNED and
their mechanisms are already pinned in the matrix (`docs/integration-matrix.md`
§3.2): query-reply (#1, `MCP`/`AUGUR`) and Solomon cross-instance search (#7,
`SOLOMON`).

**Feasibility risks / conditions:**
1. **MCP surface is OPEN** (`docs/pending.md` #2). D4 requires parity, but the
   exact MCP tool set is not enumerated. This contract enumerates a
   **PROVISIONAL** MCP surface (§4.5) to be reconciled when #2 resolves.
2. **D4 carve-out scope is RESOLVED** (decision D4-CARVEOUT-SCOPE, **amended
   2026-12-28 by `UNIFIED-DESIGN-GUIDE-001` and the same day by `MODEL-CATALOG-001`**).
   The precise set of "security configuration features" blocked from MCP is the
   minimum set (Firmament auth, Augur broker creds, TLS/secret management) + per-tool
   additions. This contract pins the minimum set for Zodiac (§4.5) per the
   matrix §5 minimum (crawler auth config) — **plus the AI-tooling carve-out additions
   of §4.5** (the guide §4.2.8 UDG-L17 three groups: AI tooling configuration,
   review-action authority, model-provider credentials and endpoints).
3. **The RAG engine is a substantive build.** Zodiac is a graphical RAG engine
   (pre-graphing + vector-embedding) plus web crawlers — a data-producing
   service, not a thin connector (`docs/architecture-overview.md` §5.3). The
   pre-graphing and vector-embedding pipeline (§4.2) is the dominant
   implementation risk; it is feasible but must be pinned before a TestWriter
   can derive embedding-failure states (§6).
4. **Remote availability is a first-class concern.** Because Zodiac is remote,
   its availability (and the availability of the crawlers it depends on) is a
   contract-level concern, not an edge case. The fail-states in §6 (crawler
   blocked, remote unavailable, vector-embedding failure) are first-class
   contract states.

**Conclusion.** Zodiac is feasible as specified. The one OPEN item (MCP surface)
is a documentation/contract-resolution task, not an architectural blocker; the
PROVISIONAL MCP pins in this contract keep the TestWriter unblocked. The RAG
pipeline and remote-availability semantics are the substantive design work and
are pinned here (§4.2, §6).

---

## 4. Behavior contract

This is the concrete contract a TestWriter can derive states and fail-states
from. Section numbering is referenced throughout the rest of this document.

### 4.1 The web-crawler model

Zodiac integrates **web crawlers** that fetch non-local information (dependency
packages, current web data) (`docs/architecture-overview.md` §4.3). A **crawl**
is a unit of web-fetching work that produces raw source material for the RAG
pipeline (§4.2).

**Crawl identity.** Each crawl has a stable **crawl id** (a string, unique
within a Zodiac instance) and a **target** (the URL or package identifier being
crawled). The crawl id is the idempotency key for crawl operations (§4.1.2).

**Crawl states.** A crawl is in exactly one of:
- **PENDING** — queued, not yet started.
- **RUNNING** — fetching is in progress.
- **SUCCEEDED** — fetching completed; raw material was produced and handed to
  the RAG pipeline (§4.2).
- **FAILED** — fetching failed (see §6, FS-1 crawler blocked, FS-2 remote
  unavailable).
- **CANCELLED** — aborted before completion; no raw material produced.

**Crawl metadata.** Each crawl carries: crawl id, target, source type
(`dependency` | `web`), trigger (`manual` | `scheduled` | `query-driven`),
started-at, finished-at, current state, and a result summary (item count,
embedding count) when SUCCEEDED.

**Crawl authorization.** Crawler authentication/authorization configuration is a
**security-configuration feature** and is **GUI-only** in the D4 carve-out — which, for
an app with **no GUI of its own** (guide §4.1.3), reads **operator-surface-only**: it
lives on the operator-origin admin panel of §4.6.2 (amended 2026-12-29, unit U6;
`docs/integration-matrix.md` §5). It is NOT exposed through MCP (§4.5, §6.7).

#### 4.1.1 Crawl trigger

- **Manual:** a user triggers a crawl through Zodiac's **HTTP JSON** surface or its
  **MCP** surface (§4.5) — Zodiac has **no GUI of its own** (guide §4.1.3; amended
  2026-12-29, unit U6).
- **Scheduled:** a crawl runs on a configured schedule (a security/ops
  configuration concern; schedule configuration is **operator-surface-only** — the
  §4.6.2 operator-origin admin panel, §4.5).
- **Query-driven:** a query that finds no pre-graphed data for its target may
  trigger a crawl to fetch it (see §4.3.2, FS-3).

#### 4.1.2 Crawl idempotency

A crawl is **idempotent per crawl id**: re-triggering the same crawl id while a
crawl for that id is PENDING or RUNNING is a no-op that returns the existing
crawl without starting a second fetch. A crawl id that already SUCCEEDED may
be re-triggered to **refresh** the data (a new fetch replaces the stored
pre-graphed/embedded data for that target, §4.2). A FAILED or CANCELLED crawl
id may be re-triggered to retry.

### 4.2 The RAG engine (pre-graphing + vector-embedding)

Zodiac is a **graphical RAG engine** that **pre-graphs** and **vector-embeds**
crawled data so it can reply to queries with pre-graphed, vector-embedded data
(`docs/architecture-overview.md` §4.3). The pipeline runs on SUCCEEDED crawl
raw material.

**Pre-graphing.** The raw material is parsed into a **graph** (nodes and
edges) representing the crawled information — e.g. a dependency package's
metadata, its dependencies, and their relationships. Edges are **typed** by
relationship type (e.g. `depends_on`, `dev_depends_on`); the graph is a
**directed graph** over which deterministic transitive traversal is defined
(§4.3.1). The graph is the "pre-graphed" form that makes the data queryable as
a graph.

**Vector-embedding.** The raw material (and/or the graph nodes) is embedded
into a **vector store** for similarity search. Each embedded item carries a
stable **embedding id** and a reference to its source crawl id.

**RAG store states.** The RAG store for a target is in exactly one of:
- **EMPTY** — no pre-graphed/embedded data for the target (query returns no
  results, §4.3.2, FS-3).
- **READY** — pre-graphed and vector-embedded data is available for the target.
- **STALE** — the data is present but older than the configured freshness
  threshold (a query may still return it, flagged as stale, §4.3.2).
- **REFRESHING** — a refresh crawl is in progress; the previous data remains
  queryable until the refresh completes.

**Embedding failure.** If vector-embedding fails for a SUCCEEDED crawl's raw
material, the crawl is marked FAILED and the RAG store for that target is not
updated (see §6, FS-4 vector-embedding failure).

#### 4.2.1 Parent-child retrievers (crawl → raw-material → embedded-chunks)

The RAG pipeline has a **three-level parent-child hierarchy**: a **crawl**
(parent) → its **raw material** (intermediate) → the **embedded chunks**
(children). Each embedded item (child) carries a pointer to its parent
raw-material/document and to its source crawl id (§4.2). This is the
parent-child retriever pattern (`parent-child-retrievers` report): retrieve at
the child (embedded-chunk) granularity for precision, and return the parent
graph/document for context.

**Parent expansion.** `expand: 'parent'` (§4.3.1) returns the parent
graph/document for a matched embedded item. The returned parent carries the
`stale` flag of the child (§4.3.2, §6.11): a child retrieved from a STALE RAG
store expands to a parent marked `stale: true`, so the generator does not trust
stale content.

##### 4.2.1.1 The document-flow declaration (UDG-L7 — the UD-12 ruling)

*Amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` (unit U6): guide §4.2.1.1 (the
user's ruling — the document-flow criterion), §4.2.2 (UDG-L7 — per-app
declarations; the Zodiac row), guide §6.2 **UDR-20** / **UDR-02** / **UDR-03** /
**UDR-08**; the user's ruling (guide §4.2.1.1;
`docs/specs/unified-design-guide-review.md` §7.7 and §5.1 A.6) and user decision
**UD-12** (guide §2.4).*

###### 4.2.1.1.1 The declaration (this app's sentence, UDG-L7)

**Zodiac authors no editorial document flow.** Its product is **its catalog
membership, its crawl records and its private/public tier assignment** (§4.1, §4.2 — Zodiac's own
`catalog` component and its two visibility tiers, `../Zodiac/strata/L2/catalog/interface.md:24,42,113-118`
`D-10`; note this is the *publication* catalog, **not** the suite's `model-catalog`,
§4.6.4), written by **operator-invoked ingest, not by generative AI**. The
**pre-graph, the embeddings and the enrichments are derived and rebuildable** — a
re-crawl reproduces them (§4.1.2) — and they are **outside the document flow**.
Therefore **`zodiac_enrich` is a `support-only` function, never `full`** (UDG-L3;
guide §4.2.2 Zodiac row).

###### 4.2.1.1.2 Per write (the boundary this app is judged by)

| What is written | Written by | Document flow | Required level |
| --- | --- | --- | --- |
| catalog membership, private/public tier assignment (Zodiac's `catalog` component, `D-10`) | operator-invoked ingest / publication — **not** a generative LLM | the app's **product**; no generative tool writes it | **no level gate** (no AI-backed tool writes it) |
| a crawl record + its states (§4.1) | the crawler; operator-triggered | product; no generative tool writes it | **no level gate** |
| the **pre-graph** (nodes / typed edges, §4.2) | the ingest pipeline; the **enrichment** pass merges entities into it (§4.2.2) | **out** — derived, rebuildable | `support-only` **for the enrichment's merge**; the deterministic ingest write itself is no level gate (an embedding leg, if any, is `non-generative-only` — §4.2.2.1 caveat) |
| the **embeddings** / vector store (§4.2) | the ingest pipeline (an embedding call is a **non-generative** AI call — guide §4.2.1) | **out** — derived, rebuildable | `support-only` ceiling; an embedding leg itself is `non-generative-only` (§4.2.2.1 caveat) |
| the **enrichments** — entity resolution / dedup (§4.2.2) | **`zodiac_enrich`** — the app's one generative AI-backed tool | **out** — derived, rebuildable | **`support-only`** |
| the deterministic transitive graph walk (`traversal: 'transitive'`, §4.3.1) | deterministic code — **not LLM-generated** | not a write | **no level gate** |

###### 4.2.1.1.3 The ruling, stated plainly

A `content` node, a structural edge, or a
document metadata edit is the only thing that would require `full` (guide §4.2.1.1),
and **Zodiac writes none of them**: it is not a document-authoring app, so its
`support-only` classification is not a narrowing of a document-flow write but the
absence of one. A per-tool `minLevel` may be **stricter** than this floor and that is
legal, not a finding (guide §4.2.1.1 UDG-L5).

###### 4.2.1.1.4 The AI-backed tool classification (UDG-L16, §4.2.1)

Of Zodiac's tool
catalog (§4.5), **`zodiac_enrich` is the only generative AI-backed tool**. The other
four tools make **no LLM, embedding or decision-model call of their own** and are
therefore **not AI-backed** as Zodiac ships and as this contract states them
(`zodiac_query`: the graph walk is explicitly not LLM-generated, §4.3.1, and the
embeddings are stored **data**; `zodiac_crawl` / `zodiac_crawl_status` /
`zodiac_rag_status`: no model call — Zodiac's catalog takes an `embedding` as
caller-supplied item data, `../Zodiac/src/catalog/index/item-validator.ts:32`). They
therefore stay reachable on **both** surfaces at **every** level, including
`ai-disabled` (D4 narrowed for AI and never for the rest, guide §4.2.7 UDG-L16;
UDR-03).

**The one classification caveat, stated so it is not resolved silently.** The guide's
definition is broad — "an **AI-backed tool** is a tool that makes **any** LLM,
embedding, or decision-model call" (guide §4.2.1) — and §4.2.2.1 records that it is
**unverified** whether the P3 ingest-time embedding leg resolves to an *embedding
model*. **If** it does, then `zodiac_crawl` (and a query-driven crawl, §4.1.1) becomes
an **embedding-backed, non-generative** AI-backed tool: it then carries
**`minLevel: non-generative-only`**, stays reachable at `non-generative-only` and
above on both surfaces, and at `ai-disabled` it **refuses `AiLevelDenied`** like any
AI-backed tool — the guide admits **no** AI-backed tool at `ai-disabled` (guide §4.2.1,
§4.2.7 UDG-L16; UDR-03), so there is no "un-embedded crawl" at that level. A
query-driven crawl trigger (§4.1.1) at `ai-disabled` refuses the same way and the query
returns its empty result set (FS-3, a valid state). The rest of this section is
unchanged by that outcome: `zodiac_enrich`'s floor is `support-only` either way, and
no Zodiac tool ever needs `full`.

**Refusal:** `AiLevelDenied` (§6.17). **Checkable:** per-tool classification against
the declaration above — a `support-only`-declared tool writes no `content` node, no
structural edge and no document metadata (for Zodiac: it writes none at all); a
re-crawl reproduces the pre-graph, the embeddings and the enrichments from the crawl
records alone; a `zodiac_query` / `zodiac_crawl_status` / `zodiac_rag_status` sweep
passes at `ai-disabled` on both surfaces, and a `zodiac_crawl` sweep passes there only
where the ingest leg is a deterministic embedder (otherwise it refuses `AiLevelDenied`
at `ai-disabled`, §4.2.2.1 caveat).

#### 4.2.2 Graph enrichments (entity resolution/dedup, D2 cost budget)

An **ingestion-time** pass that **merges duplicate entities across crawled
sources** (e.g. the same package referenced under different names or versions)
so the pre-graph does not fragment a single concept across many nodes. This is
scoped to **entity resolution/dedup** only (the highest-value enrichment for
Zodiac's graph-construction surface, per the `graph-enrichments` report).

**D2 cost budget.** The enrichment pass runs on a **local LLM** with a **D2
cost budget** — a bounded token/latency allowance per enrichment pass. If the
budget is exceeded, the pass fails with `EnrichmentBudgetExceeded` (§6.15) and
the pre-graph is left un-enriched (the crawl's raw material is still queryable
in its un-enriched form).

##### 4.2.2.1 The AI capability level gate on `zodiac_enrich` (amended 2026-12-29)

*Amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` (unit U6): guide §4.2.1/§4.2.1.1
(UDG-L1, L3, L5), §4.2.4 (UDG-L4), §4.2.7 (UDG-L16), §4.3.1–§4.3.6
(UDG-M1, M2, M4, M5, M6, M10, M12), §4.5 (the level-change transition table,
UDG-X3); register rows **UDR-04**, **UDR-08**, **UDR-14**, **UDR-20**, **UDR-28**;
the guide §5 matrix row for Zodiac.*

**The gate.** `zodiac_enrich` declares **`minLevel: support-only`** (§4.2.1.1;
§4.6.1). It is the app's one generative AI-backed tool and its writes are outside
the document flow, so the floor is the support floor and **never `full`** (UDG-L3).

- **At `ai-disabled` and at `non-generative-only` the enrichment does not run.**
  The pre-graph is then built **without** it; the deterministic graph walk is
  unaffected (it is not AI-backed, §4.2.1.1.4) and **no AI-only surface** exists (guide
  §4.4 UDG-C12; §4.7). The **crawl** is unaffected **today** — Zodiac's shipped surface
  makes no model call of its own (§4.2.1.1.4) — with the §4.2.1.1.4 caveat stated once
  and not repeated here: if the P3 ingest leg resolves to an embedding model,
  `zodiac_crawl` carries `minLevel: non-generative-only` and refuses `AiLevelDenied` at
  `ai-disabled`. A queued enrichment entry
  at a level lowering is **`dropped`, reason `AiLevelDenied`, retained as a record**
  — never silently deleted, never resumed, never resurrected by a later raise
  (guide §4.5 UDG-X3; UDR-08).
- **`AiLevelDenied` is the one refusal** (§6.17): one name, suite-wide, checked
  **before `args`** (principal/auth → level check → approval gating → argument
  validation → provider/store/egress), identical on GUI and MCP, a **structured error
  result** on MCP and never a throw; the tool stays **listed in `tools/list`**
  (present-and-refused; §4.5). At a denial there is **zero provider call, zero store
  read, zero egress** (guide §4.2.4 UDG-L4).
- **The D2 cost budget is UNCHANGED, and it is a cost control, not a level.** The
  budget (§4.2.2, above) and its refusal `EnrichmentBudgetExceeded` (§6.15, P3
  deferred, owner `service-api` — `../Zodiac/strata/canonical/refusals.json:344-352`)
  are a **bounded token/latency allowance**, orthogonal to the AI level: the level
  says *whether* the pass may run, the budget bounds *how much* it may spend when it
  may run. Exceeding the budget leaves the pre-graph un-enriched exactly as before.

**The model tier (UDG-M1, M2, M4, M6; `MODEL-CATALOG-001`).** `zodiac_enrich` declares
**`tierDefault: fast`** and `tierFloor: fast` (the default) — routine entity
resolution/dedup is the guide's own "don't burn Fable tokens on routine entity
extraction" case (guide §2.2). Bounds and precedence are §4.6.3; the catalog read is
§4.6.4. A tier changes **which** model is called and **never** what the pass writes
or refuses — the refusal set is **tier-invariant** (UDG-M6). `ultra` is reached only
by a **recorded per-call promotion** (UDG-M10) and **no tool may default to `ultra`**
(UDG-M12). There is **never a silent cross-tier fallback** (UDG-M5): an unconfigured
or unavailable tier or model refuses the one caller-visible
`ModelTierUnavailable {reason: 'no-provider-configured'}` (§6.18; §4.6.5).

**Unverified (recorded, not assumed).** Whether Zodiac's **ingest-time embedding leg**
makes an *embedding-model* call — as opposed to a deterministic embedder — and where
its **model identity** is pinned (launch-time or per-crawl) is **not established by
the P1 corpus**: `EX-07` keeps crawl/mine/embedding features out of P1
(`../Zodiac/strata/L1/oracle-and-exceptions.md:92-101`), and the guide's matrix row
for Zodiac records embeddings as **data**, not as tooling. The general rule therefore
governs and the realization is owed to the P3 enrichment code unit: an embedding or
decision-model call is **non-generative** (permitted at `non-generative-only`,
absent at `ai-disabled`, guide §4.2.1), a generative pass requires `support-only`, and
an identity change that alters the provider/model identity invalidates the derived
caches and forces a rebuild rather than a silent reuse (guide §4.3.8 UDG-M8). See §7.5.

**Distinct from D4 GraphER query-time reranking (PARKED).** This enrichment
pass is **explicitly distinct** from D4 GraphER-style **query-time reranking**
(graph-based enrichment + reranking at query time). Query-time reranking is
**PARKED** — it is NOT part of this contract. Only the ingestion-time entity
resolution/dedup pass is pinned here.

### 4.3 The query-reply surface (to Astrographer)

Zodiac replies to queries from Astrographer with pre-graphed, vector-embedded
data (edge #1, mechanism `MCP` / `AUGUR`) (`docs/integration-matrix.md` §3.2
#1). This is Zodiac's primary outbound surface.

#### 4.3.1 Query shape

A query carries: `query` (string), `target` (optional, the specific dependency
package or web target), `mode` (`graph` | `vector` | `hybrid`), `limit`
(optional, result cap), `timeout` (optional, response deadline), `traversal`
(optional, `'none'` | `'transitive'`, default `'none'`), `relationshipTypes`
(optional, array of relationship-type strings, e.g. `['depends_on']`),
`maxHops` (optional, positive integer hop cap), `expand` (optional, `'none'` |
`'parent'`, default `'none'`).

**Transitive traversal (`traversal: 'transitive'`).** When set, the query
returns the **deterministic transitive closure** over the pre-graphed
dependency graph (§4.2) along the specified `relationshipTypes` (default: all
relationship types), up to `maxHops` hops. This is a **deterministic local
walk** over the pre-graphed graph — it is **NOT LLM-generated** and requires no
graph database or query language (D2). It returns the reachable subgraph from
the matched target(s). Fail-states: `HopLimitExceeded` (§6.13) when `maxHops`
is exceeded; `CycleDetected` (§6.14) when a cycle is encountered during the
walk.

**Parent expansion (`expand: 'parent'`).** When set, each matched embedded item
is expanded to its parent graph/document (§4.2.1), carrying the `stale` flag.

#### 4.3.2 Query result

- **Graph mode:** returns the pre-graphed subgraph for the target (nodes and
  edges). When `traversal: 'transitive'` (§4.3.1), returns the reachable
  subgraph along the specified `relationshipTypes` up to `maxHops`.
- **Vector mode:** returns the top-`limit` vector-embedded items by similarity
  to the query.
- **Hybrid mode:** returns a merged result combining graph and vector matches
  via **RRF-style rank fusion** — the pinned merge rule (§4.3.2.1).

**Result shape:** `results` (array of `{ type: "graph" | "vector", itemId,
snippet, sourceCrawlId, stale: boolean, citations, trace }`), `query` (echo of
the input query), `target` (echo of the input target, if any).

- **`citations`** — the **grounding set**: `[{ itemId, sourceCrawlId }]`. The
  set of items the result is grounded on.
- **`trace`** — the **retrieval path**:
  - **graph/hybrid mode:** `[{ from: itemId, to: itemId, edge: <relationship
    type>, sourceCrawlId }]` — the edges walked to reach the result.
  - **vector mode:** `{ mode: 'vector', sourceCrawlId }`.

#### 4.3.2.1 Hybrid merge — RRF-style rank fusion (pinned)

The hybrid merge combines graph and vector matches by **Reciprocal Rank Fusion
(RRF)**. Each candidate item `d` receives a score

    RRF(d) = Σ_{r ∈ R} 1 / (k + rank_r(d))

where `R` is the set of ranked lists (the graph list and the vector list),
`rank_r(d)` is the 1-based rank of item `d` in list `r`, and `k` is a fixed
constant (default `k = 60`). The final result set is the top-`limit` items by
descending RRF score; ties are broken deterministically by `itemId` ascending.
This is the **exact merge rule** — a TestWriter can derive the merged ordering
from the two input lists.

#### 4.3.2.2 Trace availability

Every **graph/hybrid** result MUST carry a `trace`. A graph/hybrid result
without a `trace` is a fail-state (`TraceUnavailable`, §6.12). Vector results
carry the vector-mode trace object `{ mode: 'vector', sourceCrawlId }`.

**Empty result set.** A query with no matching pre-graphed/embedded data
returns an empty `results` array. This is a **valid state, not an error** (see
§6, FS-3). If the query is query-driven (§4.1.1), an empty result may trigger a
crawl to fetch the target; the reply then reports the crawl as pending rather
than returning an empty set.

**Stale data.** A query that returns data from a STALE RAG store (§4.2) marks
each returned item `stale: true`. Stale results are a valid state, not an
error.

#### 4.3.3 Augur reply event (`zodiac.query.reply`)

When the reply to an Astrographer query travels over Augur (edge #1, mechanism
`AUGUR`), Zodiac publishes a **`zodiac.query.reply`** event. **Provisional
shape:** payload `{ query, target?, results: [{ type: "graph"|"vector", itemId,
snippet, sourceCrawlId, stale, citations, trace }], correlationId }` —
`query`/`target` echo the input query, `results` is the query result set
(§4.3.2) including the `citations` and `trace` fields, and `correlationId`
links the reply to the originating query. Astrographer subscribes to this event
(§5.8 of the Astrographer contract). The exact event schema is owned by the
Augur contract (FLAG F2, §7.1).

### 4.4 Remote/backend deployment (D2-CLARIFICATION)

Zodiac is a **remote/backend** service in Layer 3 (the interconnection layer)
(`docs/architecture-overview.md` §5.3). It is a **substantive data-producing
service (a remote RAG engine), not a pure connector** — its contract is that of
a remote application, not a transport (`docs/architecture-overview.md` §5.3).

**Remote-only justification (D2-CLARIFICATION).** "If it can be local, it
should be local" does not preclude optional remote/cloud/as-a-service features;
remote-only features are acceptable when the design case requires them for
maximal utility (`docs/decisions.md`). Zodiac's entire value is supplying
non-local data (dependency packages, current web data) that a purely local
Astrographer cannot obtain — so Zodiac is remote/backend by design, and this is
the design case that justifies remote-only features.

**Additive (D2).** Zodiac is **additive**: it is never required for
Astrographer's core local function. A local Astrographer works standalone and
gains utility when connected to Zodiac (`docs/architecture-overview.md` §5.3).
Zodiac's unavailability must not break Astrographer's core local function (see
§6, FS-2 remote unavailable).

**Managed-service Phase-1.** Per MANAGED-SERVICE-PHASING, Zodiac is a
**Phase-1 managed-service component** (remote/backend) (`docs/decisions.md`).
The managed service is the "pay for maximum utility" option for users who do
not want to self-host the full stack (`docs/integration-matrix.md` §4.1).

### 4.5 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security feature. The exact MCP surface
is OPEN (`docs/pending.md` #2). **PROVISIONAL MCP surface** (to be reconciled
when #2 resolves):

| MCP tool | Signature (provisional) | Maps to | Carve-out |
| --- | --- | --- | --- |
| `zodiac_query` | `(query: string, target?: string, mode?: "graph"\|"vector"\|"hybrid", limit?: number, timeout?: number, traversal?: "none"\|"transitive", relationshipTypes?: string[], maxHops?: number, expand?: "none"\|"parent") → QueryResult` | Query-reply (§4.3) | — |
| `zodiac_crawl` | `(target: string, source_type: "dependency"\|"web", trigger?: "manual"\|"query-driven") → Crawl` | Crawl trigger (§4.1.1) | — |
| `zodiac_crawl_status` | `(crawl_id: string) → Crawl` | Crawl status (§4.1) | — |
| `zodiac_rag_status` | `(target: string) → RagStoreStatus` | RAG store status (§4.2) | — |
| `zodiac_enrich` (PROVISIONAL) | `(target: string) → EnrichmentResult` | Graph enrichment (§4.2.2) | — |

**PROVISIONAL extension (MCP-SURFACE-DEFERRED).** The `zodiac_query` params
`traversal`, `relationshipTypes`, `maxHops`, and `expand`, and the optional
`zodiac_enrich` tool, are **PROVISIONAL** per decision MCP-SURFACE-DEFERRED
(`docs/decisions.md`). They are reconciled when `docs/pending.md` #2 resolves.

**`zodiac_enrich` — present-and-refused (amended 2026-12-29, unit U6).** The tool
carries **`minLevel: support-only`** (§4.2.1.1, §4.2.2.1) and **`tierDefault: fast`**
(§4.2.2.1). Below the operator's level it **refuses `AiLevelDenied`** (§6.17) — one
name, before `args`, identical on GUI and MCP, returned on MCP as a **structured
error result, not a throw**; and it **stays in `tools/list`** (present-and-refused,
never delisted — making discovery a function of a runtime-mutable security setting
would leak the level over MCP, guide §4.2.4 UDG-L4). Zodiac's tool catalog declares
per-tool `minLevel` values in §4.6.1; a `minLevel` on a tool absent from that catalog
and a `minLevel` above `full` are refused at the settings write (guide §4.2.1
UDG-L2(d),(e)).

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE).**
The following are **GUI-only** in the D4 carve-out — which for an app with **no GUI of
its own** reads **operator-surface-only**: the **operator surface**, i.e. the
operator-origin admin panel of §4.6.2 (this is the reading the parity rule below fixes
for the carve-out items; the parity rule also fixes the non-carve-out feature pair as
HTTP JSON ↔ MCP) — and have **no MCP tool**: crawler authentication/authorization
configuration, crawler credentials, and schedule configuration. This is the
minimum carve-out set for Zodiac per `docs/integration-matrix.md` §5 (crawler
auth config) + per-tool additions.

**AI-tooling carve-out additions (amended 2026-12-29, unit U6 — guide §4.2.8
UDG-L17; decision D4-CARVEOUT-SCOPE as amended).** The carve-out gains, for Zodiac,
exactly the guide's three groups as they apply here — **(1) AI tooling
configuration**: the AI capability level, `approvalRequired`, the operator per-tool
`tierCeiling`, the tier→provider/model mapping **including the per-tool default
override**, the operator audit view of level changes, and the debug view of the
conversation log / primary model output / reasoning (UDG-C8 — operator-gated, off by
default, audited); **(2) review-action authority**: the approve / revise / reject
decision and its bulk forms on a staged AI/MCP change, and the agent-execution
authorization those decisions guard (the review queue's **state** stays MCP-readable,
the **decision** does not); **(3) model-provider credentials and endpoints**: provider
API keys, the credential alias map and each alias's seal state, the provider-credential
vault's configuration, the operator-approved endpoint/origin allowlists and
local-provider base URLs, the catalog bundle, and the per-tool default override and its
audit view. **Not in this carve-out:** the catalog's **allowed** content — provider
ids, kinds, labels, model ids, labels, model tiers, catalog credential-alias **names**
and the `tierDefaults` mapping — which is **MCP-readable (read-only) and never
MCP-settable**. Everything else in §4.1–§4.7 stays MCP-exposed: the carve-out narrows
D4 **for AI features and never for the rest** (guide §4.2.7 UDG-L16). Zodiac's own
corpus already carries the shape of two of these — **no MCP form for any policy or
settings mutation**, and none for "any future crawler/embedding/security-policy
configuration" (`../Zodiac/strata/L2/service-api/interface.md:1856-1868`;
`../Zodiac/strata/canonical/contracts.json:270-280`).

**Parity rule.** Every non-security feature in §4.1–§4.7 has a GUI form and an MCP
form, **except where the AI carve-out above removes the MCP form** (the guide's
level-refusal parity note; `docs/integration-matrix.md` §5). A feature reachable
through only one surface is a D4 violation and a review finding
(`docs/integration-matrix.md` §5) — unless the missing surface is a recorded
carve-out. **What "GUI" reads as for Zodiac (recorded, because Zodiac has no GUI of
its own — guide §4.1.3 registry: headless-engine, "operator surface = a host-registered
admin panel"):** Zodiac's surface pair is its **HTTP JSON surface ↔ its MCP surface**,
which is D4 parity as Zodiac's own corpus resolves it — `httpJson` is the canonical
backend surface, `mcp` is the non-security subset, and HTTP parity is `P1-PARITY` for
every P1 feature (`../Zodiac/strata/L2/service-api/interface.md:1856-1877`;
`../Zodiac/strata/canonical/contracts.json:270-280`). The §4.6.2 operator-origin admin
panel is the **operator-settings** surface only — the AI settings record of §4.6
(the level, `approvalRequired`, the ceiling, the mapping, the override, the audit
view, the review decision) **plus Zodiac's other operator-origin configuration** (the
crawler authentication/authorization, crawler credentials, schedule and peer-auth
settings of §4.1 and §5.2, §7.2) — and does **not** carry the query/crawl/result-review
surfaces. `docs/integration-matrix.md` §5's
Zodiac row still names a non-existent Zodiac GUI ("Query builder, crawl triggers,
result review", `:217`) and is **owed a correction** in a suite-docs pass; this
contract does not read that row as an obligation to build a Zodiac GUI.

### 4.6 The AI capability level, the operator settings home, and the model tiers

*Amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U6):
guide §4.1.4 (UDG-A8), §4.2.1/§4.2.1.1 (UDG-L1, L2, L3, L5, L11),
§4.2.3 (UDG-L8, L9, L10, L12, L13, L18), §4.2.4 (UDG-L4), §4.2.5 (UDG-L14), §4.2.6 (UDG-L15),
§4.2.7 (UDG-L16), §4.3.1–§4.3.8 (UDG-M1..M8, M10..M14), §4.5 (the transition table);
the register rows this section rests on are mapped in §6's register
cross-reference; review `docs/specs/centralized-model-catalog-review.md`
§5.1.5/§5.1.7/§5.1.13.*

#### 4.6.1 The two axes, the Zodiac tool catalog, and the gated-tool set (UDG-L1, L2, L10, L12, L14)

Zodiac exposes **two independent settings** — **axis 1**, the
ordered AI capability level (`ai-disabled` < `non-generative-only` < `support-only` <
`full`), and **axis 2**, the boolean `approvalRequired`, legal at every rung; the
user's five dictated names are the **preset menu** over that grid (guide §4.2.1 — the
grid and the preset table are cited, not restated). **Precedence is an order** (UDG-L10):
the operator's level (**the ceiling**) > the per-tool `minLevel` (**narrows only,
never widens**) > the per-call model tier (never a level).

**The Zodiac tool catalog (the declared `minLevel` values, §4.5).**

| Tool | AI-backed? | `minLevel` | `tierDefault` / `tierFloor` |
| --- | --- | --- | --- |
| `zodiac_query` | no — deterministic retrieval, no model call at query time (§4.2.1.1.4) | — (reachable at **every** level) | — |
| `zodiac_crawl` | no model call of its own today; **if** the P3 ingest leg resolves to an embedding model it becomes embedding-backed and non-generative (§4.2.1.1.4, §4.2.2.1) | — (reachable at every level) today; **`non-generative-only`** if that leg is an embedding model — and it then refuses `AiLevelDenied` at `ai-disabled` | — |
| `zodiac_crawl_status` | no | — | — |
| `zodiac_rag_status` | no | — | — |
| `zodiac_enrich` (PROVISIONAL) | **yes — generative** (the local-LLM entity-resolution pass, §4.2.2) | **`support-only`** | **`tierDefault: fast`** / `tierFloor: fast` |

**The gated-tool set and the review queue (the declaration UDG-L2(c) owes).**
**Gated-tool set = {`zodiac_enrich`}** — the app's only generative tool. Zodiac
**declares a review queue** for it: under `approvalRequired: true` an enrichment pass
stages and its writes do not become queryable until a human approves, conforming to
the approval family's **shared minimum** (guide §4.2.5 UDG-L14 — the closed
`pending → approved | rejected | stale` machine, the `approve | revise | reject` action
set, no self-approval, no authority mutation before approve, expiry and a bounded
queue, audit, metadata-only rendering; cited, not restated). The **decision** is
GUI-only — operator-origin, admin-gated, re-auth + audit, on the §4.6.2 operator
surface; an **MCP-origin gated call answers** `StagedAwaitingApproval {reviewId,
expiresAt, queueDepth}` and the review **state** is MCP-readable per `reviewId` while
the decision is not (guide §4.2.6 UDG-L15). **This declaration discharges the
UDG-L2(c) trigger:** the guide's fail-closed on `approvalRequired: true` is conditioned
on the *contract* declaring no review queue ("until that declaration lands", guide
§4.2.1, §3.2) — with the gated-tool set and the review queue declared here, **all
eight grid cells are legal for Zodiac** and the settings record MUST be able to
express them. The queue's **implementation** — its staging store, the decision act on
the operator surface, the `StagedAwaitingApproval` answer — is owed to the P3
enrichment code unit (§7.5); until it ships, no enrichment pass can run at all (there
is no P3 enrichment to gate), and nothing is a silently inert flag: the operator
setting is a contract requirement with a named owner.

**Fresh install (UDG-L12).** A fresh install has **no AI settings record** — absent /
`unconfigured` — and the **effective default** is `ai-disabled` +
`approvalRequired: false` until the fresh-install setup flow (guide §4.6) populates
it. Consequence: on a Zodiac instance with no operator act, `zodiac_enrich` refuses
`AiLevelDenied` (§6.17) before any setup decision, while the whole non-AI surface
(§4.7.4) works. The setup flow is operator-owned, audited and GUI-only, and it lands
on the §4.6.2 operator surface.

#### 4.6.2 The operator settings home (UDG-L8, L9, L13; UDG-A8)

**Ownership (UDG-L8).** The level, `approvalRequired`, the per-tool `tierCeiling`, the
tier→model mapping and the **per-tool default override** are **operator-owned,
admin-gated, audited, per-app** settings — one value per Zodiac instance per profile;
not per-user, not per-deployment, not suite-wide. The tier→model mapping gains a
suite default read from the model catalog (§4.6.4) with Zodiac's own operator record
as the **override**; both are operator-owned, admin-gated, audited and per-app.
**Precedence is an order, not a merge:** `per-app operator override › catalog
tierDefaults › ModelTierUnavailable`, and the `host opt-in ∧ tierFloor ≤ t ≤
tierCeiling` gate applies to **both** sources (guide §4.3.2 UDG-M12). **No per-user
override exists** and none may be added without a new decision.

**Home (UDG-L9, the Provident-Node arm).** **Zodiac is a Node service, not an
Electron app** — `../Zodiac/package.json` (`"type": "module"`, `node --test`, the sole
runtime dependency `pg`; no Electron, no `provident-webhost` dependency) — so it has
**no `capabilities.settings[]`** contribution, which is the Provident-Electron module
shape (guide §4.2.3 UDG-L9). The home is **Zodiac's own operator surface, registered
as an operator-origin admin panel on the Node host's `AdminRoutePanelPort` /
`AdminPanelRegistration` registry**, rendered in the distinct-origin operator
container (the admin console definition, guide §4.1.4 UDG-A8(b); guide §5 matrix
Zodiac row: "its own operator surface via `provident-webhost`'s operator admin panel
registry"; `../Provident-Node/strata/L2/security-auth/interface.md:154`;
`../Provident-Node/strata/L2/browser-shell-ui/interface.md:44`). Where the panel rides
the host's shipped `settings` capability (`provident-webhost@0.1.2`, `D-11` — GAP-36
closed) the frame / pinned region / status-line ids are the host's derivation
(`../Provident-Node/docs/guides/settings.md:22`) and the host **keeps no value store
for it** (`settings.md:7`) — the record itself is **Zodiac's own store**. Refusals on
that surface: the `admin-*` family, plus — for a `settings` section — the host's
settings refusals (`settings-frame-invalid`, `settings-handler-unknown`,
`settings-handler-ambiguous`, `capabilities-malformed`) and `channel-caller-forbidden`
for any agent/MCP origin addressing the seat (`settings.md:44`); no tool, public alias
or resource publishes a settings seat (`settings.md:57`).

**The record and its audit (UDG-L9, L13).** The AI settings record lives in a
**no-MCP-path operator storeroom** — its own store instance, its own lifetime, no MCP
path resolving into it; the level is **not a foundation feature** (no foundation
package reads, stores or exposes an AI level). Every level change, every
`approvalRequired` toggle and every review decision appends one redacted audit record,
and the ring also carries the `ultra` promotion record and the `tier-default-override`
record (guide §4.2.3 UDG-L13 — record shapes cited, not restated). **The audit view is
GUI-only** under the same carve-out (§4.5).

**Not the wiki-scoped settings pass-through.** Zodiac's `service-api` already exposes
an opaque, **per-wiki** settings pass-through to Gnosis (`composeReadSettings`,
`composeReplaceSetting`, `composeRetireSetting`;
`../Zodiac/strata/L2/service-api/interface.md:1932-1934`; every settings mutation is
already carved out of MCP, `:1866`). That record is **wiki-scoped app data and is not
the AI settings record**: the AI settings record is app-scoped, operator-owned and has
no MCP path. The two MUST NOT be merged, and a per-wiki setting MUST NEVER be read as
a level.

**Unverified (recorded, not assumed).** Zodiac's repo declares **no
`provident-webhost` dependency today**, no admin-panel registration and no settings
capability declaration; the operator surface of this section is therefore a
**destination, not a shipped surface** — Zodiac's adoption of the Node host is owed to
a Zodiac code unit (§7.5). Until it exists the record is absent / `unconfigured` and
the effective default governs (fail-closed, §4.6.1).

**Reading (recorded): the guide's headless-engine clause does not describe Zodiac.**
UDG-A7's gloss is that a headless engine has "no GUI and **no MCP surface of its own**;
its AI level is **hosted and enforced by its shell**, and the shell — not the engine —
owns the refusal" (guide §4.1.3). Zodiac has **no GUI**, but it **does** have an MCP
surface of its own (its P1 `service-api`: `../Zodiac/strata/L2/service-api/interface.md`
§5.6–§5.7) and it has **no AI-bearing shell** to host a level — "the foundation gains
no AI concept", and the level is not a foundation feature (UDG-M7, UDG-L9). **Zodiac
therefore owns its own level gate and its own `AiLevelDenied`** (§6.17), at its own
tool boundary — the reading this contract states. **UDG-A7's headless-engine gloss**
(guide §4.1.3, `:463-465`) is what is **owed a correction in a guide unit**; this
contract records the reading in force and does not edit the guide.

#### 4.6.3 The tier bounds, the mapping, and the per-tool default override (UDG-M1, M2, M4, M12, M13)

The model-tier vocabulary is **`fast` < `mid` < `heavy` < `ultra`**
and nothing else; `ultra` is a **special promotion tier** (UDG-M10, cited). Per-tool
bounds: `tierDefault` (required — `zodiac_enrich`: `fast`), `tierFloor` (optional,
default `fast`), and the operator's `tierCeiling` (**absent = `ultra`**; the operator
may cap it lower — e.g. `heavy` — to forbid promotion). A **custom model** is an
explicit `{providerId, modelId}`. The user's manual shift is **per call**, bounded by
`[tierFloor, tierCeiling]` **and** by the operator's approved catalog. Out-of-order
bounds refuse `ValidationError {field: 'tierCeiling'}`; a per-call request outside the
bounds refuses `ModelTierUnavailable {reason: 'tier-not-permitted'}`.

**The per-tool default override (UDG-M13).** Zodiac's operator may pin
`zodiac_enrich`'s tier→model mapping as a field of **Zodiac's own per-tool operator
settings record** (the record of §4.6.2 — not the catalog module's store). It names a
**catalog id** (`providerId/modelId`) — never a raw endpoint, never a credential — is
bounds-checked at the write (in the approved catalog's allowed set; inside
`[tierFloor, tierCeiling]`; `ultra` only with a recorded promotion; `minLevel` and
`approvalRequired` untouched in the same write), appends one `tier-default-override`
audit record, and fires the pricing warning (§6.19). It is **operator-owned, per-app,
admin-gated, audited, operator-surface-only — neither settable nor readable over
MCP**. Every call record names the effective mapping's **source** (`'override' |
'catalog-default' | 'tool-spec'`) **plus the catalog revision and digest**, and the
override **never changes authority** (UDG-M6). A removed catalog id fails closed: the
next call refuses `no-provider-configured` and the operator surface reads `dangling` —
**never a silent re-tier**.

**Local default (UDG-M4).** Embedding/decision (non-generative) AI is local by
default; for **generative** tiers a local default holds **where the deployment's
hardware supports it** — `zodiac_enrich`'s declared default is `fast`, the tier a
self-hosted deployment can serve locally — and **above `fast` the operator MUST
explicitly opt in to a hosted provider**. **No tier default resolves to a hosted
provider without a recorded opt-in**, and that includes a catalog default.

#### 4.6.4 The catalog read (`MODEL-CATALOG-001`; UDG-M12, UDG-L18, UDG-M7)

Zodiac
**MAY** read the shared, non-secret **model catalog** (`@auspicion/provident-model-catalog`);
it is **not** a hard dependency. **No `requires.modules` edge on `model-catalog`** (a
hard edge would make a disabled catalog `dependency-unsatisfied` and take Zodiac's
non-AI function with it — UDG-L18), and Zodiac **never reads the catalog module's
`ctx.storage('catalog')`** (it holds exactly `catalog.json` + `approval.json`, per app,
and no sibling reads it).

- **The read door:** the module bus projection **`module:model-catalog.projection`**,
  payload `{schemaVersion, revision, digest, allowed}` (`CatalogAllowed`),
  `quiet: true`; a Node module declares it in `eventSubscriptions`. Zodiac never reads
  a sibling's store; the catalog sits **beside** Zodiac's own mapping and never
  replaces it.
- **What it supplies:** the `tierDefaults` mapping (`fast`, `mid`, `heavy`, `ultra`) —
  Zodiac's `tierDefault: fast` may resolve from `tierDefaults.fast`, **gated by the
  host's recorded opt-in like any other reader**. The `tierDefaults` table is **config,
  not contract** (UDG-M3) and never widens what Zodiac may do. `CatalogEndpoints` stays
  in Zodiac's own operator record and is **never** in the shared document.
- **Absence degrades, never breaks (UDG-L18).** With the catalog module absent or
  disabled, Zodiac boots (its P1 service has no catalog dependency at all), the
  pre-catalog behaviour applies — Zodiac's own per-app operator mapping — and a tier
  with no per-app mapping refuses `ModelTierUnavailable {reason:
  'no-provider-configured'}`. **Absence is not a refusal.** A fresh install with no
  catalog import runs at `ai-disabled` + `approvalRequired: false`.
- **Generative entries only:** the catalog carries no `role:'embedding'` or
  `role:'decision'` entry (such an entry refuses at import) — so Zodiac's ingest-time
  embedding leg (§4.2.2.1, unverified) is **out** of the catalog in v1.
- **The catalog's own writes are not Zodiac's:** the import/approval decision, the
  catalog bundle and the vault seal/clear are operator-origin acts on the catalog
  module's / host's own surfaces (§4.5 carve-out). **Unverified:** today's Zodiac has
  no Node host and therefore no `eventSubscriptions` home for the subscription —
  owed with the §4.6.2 code unit (§7.5).
- **Refusal:** the `admin-*` family; **none** for absence.

#### 4.6.5 The refusal family (UDG-M5, M6, M14)

**One caller-visible refusal** covers
an unconfigured or unavailable tier or model: `ModelTierUnavailable {tier, providerId?,
modelId?, reason: 'no-provider-configured' | 'provider-unreachable' | 'model-not-found' |
'tier-not-permitted'}` (§6.18), **identical on both surfaces**. **The whole
credential/vault family collapses to the same object**: an absent, invalid, locked or
unavailable credential or vault all answer
`ModelTierUnavailable {…, reason: 'no-provider-configured'}`. The internal causes —
**`CredentialMissing`, `CredentialInvalid`, `vault-locked`, `vault-unavailable`** — are
**never caller-visible**: they appear in the host audit and Zodiac's own logs only,
because anything finer is a vault-existence oracle over MCP and leaks a carved-out
datum (guide §4.3.5 UDG-M5; review §5.1.7). **The reason enum gains no store-outage
reason** (guide §6.3, a recorded dismissal-with-rationale).

- **The resolving side is the host.** Zodiac holds **no provider credential** and
  never calls the provider-credential vault directly: the credential is resolved only
  by the host process, only at **egress**, only after the operator's approved-endpoint
  check, and injected into the request as a host-set header; **no value returns to
  Zodiac**, to a renderer or to an MCP caller. Zodiac's credential alias names an entry
  in the per-host **provider-credential vault** — the **convergent alias spelling
  `host:operator/<alias>` on both hosts** (UDG-M14; GAP-40 closed by
  `provident-webhost@0.1.2`, `D-12`), grammar `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`,
  length 3..48, no `constructor` / `prototype` / `__` — refused at **import / approval
  / seal** time and **never** at call time.
- **No silent fallback:** never a downgrade, never an upgrade, never a substitution to
  another tier or model (§4.2.2.1).
- **Tier-invariance:** the refusal set is **tier-invariant** (UDG-M6) — a tier changes
  *which* model is called and never a refusal, a citation, a validation or a gate.

### 4.7 The presentation and interaction rules (P-1..P-3, the middleman, no AI-only surface)

*Amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` (unit U6): guide §4.4 (UDG-C1..C3),
§4.4.1 (UDG-C4), §4.7 (UDG-C8..C12); register rows **UDR-17**, **UDR-31**..**UDR-35**;
guide §4.1.3 (Zodiac = headless-engine).*

#### 4.7.1 Deliverable form (P-3, UDG-C3)

**Zodiac's deliverable form is the query
reply** — the grounded result set of §4.3.2 (`results`, each carrying `citations` and
`trace`, plus `sourceCrawlId` and the `stale` flag) returned to Astrographer, and the
`zodiac.query.reply` event it publishes over `AUGUR` (§4.3.3). Zodiac is a service and
authors no user-facing deliverable document; the guide's working declaration records
"Zodiac = query replies" (guide §4.4 UDG-C3).

#### 4.7.2 P-1 and P-2 (UDG-C1, C2) — no primary AI interaction surface today

Zodiac exposes **no GUI and no primary AI interaction surface of its own** (guide
§4.1.3 registry; its own canonical census declares no panes, zones or layout —
`../Zodiac/strata/canonical/contracts.json`), so P-1's predicate and P-2's render rule
have **no authored forest to bind**. They bind the moment a user-facing Zodiac surface
exists (a P3 UI unit, or an operator panel that first accepts an AI request):

- **P-1 (MUST, when such a surface exists):** every user AI input attaches to a
  **contextual action with an identified object** — a target, a crawl, a query result,
  a review item — and no free-text input whose submission carries no named target may
  appear as that surface's landing control. **Open reading (recorded, not decided
  here):** `zodiac_query`'s `query` string is an **addressed query-reply call** (a
  targeted query carries `target`; the reply carries `correlationId`), not a landing
  input — whether its request shape must carry a **required non-empty `target`** under
  P-1's request-shape predicate is flagged for the P3 code unit (§7.5), because
  P-1's predicate is stated over a GUI surface and its authored forest.
- **P-2 (MUST, when such a surface exists):** AI output and AI requests for user
  information render as **pane/stage output** into a node the app's layout declares,
  never as an appended mutation. Refusal: `pane-zone-undeclared`,
  `template-stage-not-a-page` (reused foundation names).

#### 4.7.3 The middleman (UDG-C9..C11) and the debug view (UDG-C8)

Zodiac is an
**AI-bearing app** (`zodiac_enrich`), so the **middleman** is its declared
presentation layer. Zodiac ships **no presentation layer in P1** (no GUI, no panes);
the obligation binds the surface, not the service: where a user-facing Zodiac surface
is added, the standard UI is the middleman's **running summary** — current state ·
assumptions · open questions · goals/TODOs, **interactable by the user** — together
with its **per-session mini-wiki**, and **never a chat log**. The middleman works at
**`support-only` or higher** (the floor of the tool it presents — no extra level
requirement of its own), defaults to the **`fast`** model tier, is a **catalog reader**
gated by the host's recorded opt-in and degrades per UDG-C12, changes no authority
(UDG-M6), and its writes are session/derived state — a `support-only` function, never
`full`. Its refusals are `AiLevelDenied` and `ModelTierUnavailable` (§6.17, §6.18) —
the same refusals that deny the tool it presents. The **debug view** exposing the
conversation log, the primary model output or reasoning exists only as an
operator-gated, operator-surface-only, **audited** affordance, **off by default**,
never settable over MCP and never on by default in any distribution (UDG-C8; §4.5
carve-out).

#### 4.7.4 No AI-only surface (UDG-C12)

When **no AI-backed tool is running** — any
level below `support-only`, `ai-disabled`, or no provider configured — Zodiac **stays
fully usable**: the crawl and crawl status (§4.1 — the crawl at every level today, or
at `non-generative-only` and above where the §4.2.2.1 caveat lands as an embedding
model), the RAG store status (§4.2), the query-reply surface (§4.3) and the
deterministic transitive graph walk (§4.3.1) all work, the pre-graph is built without
the enrichment pass, and the operator surface stays reachable. **No Zodiac screen,
pane or panel may be blank because AI is off**, and the query-reply surface never
depends on the enrichment pass or the middleman. The caveat's one consequence is
stated here so it is not misread as a no-AI-only-surface violation: **if** the P3
ingest leg does resolve to an embedding model, then `zodiac_crawl` carries `minLevel:
non-generative-only` and at `ai-disabled` it **refuses `AiLevelDenied`** like any
AI-backed tool (§4.2.1.1.4) — and the surface that remains is the non-AI one: the
query-reply surface over already-ingested data (§4.3), the RAG store status (§4.2) and
the operator surface (§4.6.2).

**Refusal:** `ValidationError {field: 'anchor'}` where a P-1 carve-out applies (none
is recorded for Zodiac); `pane-zone-undeclared` / `template-stage-not-a-page`;
otherwise the app's own non-AI refusals (the middleman does not run below
`support-only`). **Checkable:** each app's contract carries a deliverable-form
sentence (this section); at `ai-disabled`, `non-generative-only` and with the provider
removed, the non-AI surfaces work on both the HTTP and the MCP surface.

---

## 5. Integration contract

Each of Zodiac's directed edges from `docs/integration-matrix.md` §3.2, with
mechanism and value. Direction is as recorded in the matrix.

### 5.1 #1 — Zodiac → Astrographer (data, `MCP` / `AUGUR`, PLANNED)

**Mechanism.** Zodiac answers Astrographer queries with pre-graphed,
vector-embedded data crawled from the web (dependency packages, non-local
information) (`docs/integration-matrix.md` §3.2 #1). The reply travels over the
MCP surface (`MCP`) or as an event on Augur (`AUGUR`). Zodiac's reply-side
contract is §4.3 (the query-reply surface).

**Value.** Enriches Astrographer's RAG with external, current data that a
purely local Astrographer cannot obtain (`docs/integration-matrix.md` §3.2 #1;
`docs/architecture-overview.md` §7). This is the flagship Zodiac flow
(`docs/integration-matrix.md` §6.1: Zodiac crawls a dependency package,
pre-graphs + vector-embeds it, and replies to an Astrographer query).

**Parity (amended 2026-12-29, unit U6 — §4.5).** The query and crawl surfaces are
reachable on Zodiac's **HTTP JSON** surface **and** its **MCP** surface — D4 parity as
Zodiac's own corpus resolves it (HTTP parity is `P1-PARITY` for every P1 feature,
`../Zodiac/strata/L2/service-api/interface.md:1875-1877`). Zodiac has **no GUI of its
own** (guide §4.1.3), so `docs/integration-matrix.md` §5's "Query builder, crawl
triggers, result review" GUI partner (`:217`) is **owed a correction** and is not an
obligation to build a Zodiac GUI. **Carve-out:** crawler authentication/authorization
configuration, crawler credentials and schedule configuration are
**operator-surface-only** (never MCP) — the **operator-origin** admin panel of §4.6.2,
which is where Zodiac's operator-settings surfaces live (`docs/integration-matrix.md`
§5, §4.5).

### 5.2 #7 — Solomon ↔ Zodiac (search, `SOLOMON`, PLANNED)

**Mechanism.** Solomon links and searches across Zodiac instances
(`docs/integration-matrix.md` §3.2 #7). A Zodiac instance linked to a Solomon
peer is searchable via `solomon_search` with `instanceTypes` including
`zodiac` (`docs/specs/solomon.md` §5.1). Peer auth starts with a suite-internal
identity + intranet-only/single-instance mode (SOLOMON-TRUST-PHASING,
`docs/decisions.md`).

**Value.** Cross-instance access to Zodiac's web-crawled, pre-graphed,
vector-embedded data — Zodiac's data becomes part of a searchable whole across
instances (`docs/integration-matrix.md` §4.2 Solomon). Zodiac's own query-reply
contract (edge #1) is unchanged; Solomon is an additional cross-instance search
surface (`docs/specs/solomon.md` §5.1).

**Parity (amended 2026-12-29, unit U6 — §4.5).** The searchable side is reachable on
Zodiac's **HTTP JSON** surface **and** its **MCP** surface (Zodiac has no GUI of its
own, guide §4.1.3); the Solomon peer-network/search UI belongs to the Solomon contract.
**Carve-out:** peer authentication is **operator-surface-only** (never MCP) — the
operator-origin admin panel of §4.6.2 (`docs/integration-matrix.md` §5).

### 5.3 Edge summary

| Edge | Direction | Mechanism | Zodiac's side | Carve-out |
| --- | --- | --- | --- | --- |
| #1 | Zodiac→Astrographer | `MCP`/`AUGUR` | §4.3 query-reply | crawler auth operator-surface-only |
| #7 | Solomon↔Zodiac | `SOLOMON` | searchable via `solomon_search` | peer auth operator-surface-only |

**Augur surface (limited).** Zodiac does not enumerate a per-tool Augur
fan-out (publish/subscribe set) like the local apps (Astral, Emerald) do. Its
only Augur surface is the `zodiac.query.reply` event it publishes to answer an
Astrographer query over the `AUGUR` mechanism (edge #1, §4.3.3); it subscribes
to no suite events. The exact event schema is owned by the Augur contract
(FLAG F2, §7.1).

---

## 6. Fail-states

Every documented fail-state, with the condition and the resulting behavior. A
TestWriter can derive a test per row.

**Rows 6.1–6.16 are unchanged.** Rows **6.17–6.19** were added 2026-12-29 by
`UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U6) and carry the reused
canonical suite names (`AiLevelDenied`, `ModelTierUnavailable`) plus one warning
(`ModelPricingOutOfBand`); a name reused from the guide's §6.1 is **cited, not
redefined**, and no existing `FS-n` row is duplicated. Rows **6.5, 6.6, 6.8–6.10** and
**6.16** (`zodiac_query` / `zodiac_crawl` / `zodiac_crawl_status` argument refusals)
and **6.17** (`AiLevelDenied`) are deliberately **not** interchangeable: a call that is
both level-denied and argument-invalid refuses `AiLevelDenied`. Row **6.7** (MCP access
to security configuration) is the carve-out row and is **unchanged**; it reads with
§4.5's amended carve-out set (the crawler items plus the AI-tooling additions), not
with the three-item wording of its own text.

### 6.1 Crawler blocked
**Condition:** a web crawler is blocked from fetching its target (e.g. robots
denial, HTTP 403/429, network-level block) (§4.1).
**Result:** the crawl transitions to FAILED; no raw material is produced; the
RAG store for the target is not updated. `zodiac_crawl_status` reports FAILED.

### 6.2 Remote unavailable
**Condition:** Zodiac (the remote RAG service) is unreachable from Astrographer,
or the crawlers Zodiac depends on are unreachable (§4.4).
**Result:** a query from Astrographer **degrades to local-only results** — it
returns Astrographer's local results, not an error (see the Astrographer
contract §5.7). A **direct Zodiac client** (not Astrographer's query path) fails
with a remote-unavailable error. Astrographer's core local function is
unaffected (Zodiac is additive, D2). A crawl whose fetch depends on an
unreachable remote transitions to FAILED.

### 6.3 Query with no results
**Condition:** a query has no matching pre-graphed/vector-embedded data (RAG
store EMPTY) (§4.3.2).
**Result:** the query returns an empty `results` array. This is a **valid state,
not an error**; `zodiac_query` does NOT throw. If the query is query-driven
(§4.1.1), it may trigger a crawl and report the crawl as pending instead of
returning an empty set.

### 6.4 Vector-embedding failure
**Condition:** vector-embedding fails for a SUCCEEDED crawl's raw material
(§4.2).
**Result:** the crawl is marked FAILED; the RAG store for the target is not
updated; the pre-graph (if produced) is not made queryable without its
embeddings. `zodiac_crawl_status` reports FAILED.

### 6.5 Empty/whitespace query
**Condition:** `zodiac_query` called with an empty or whitespace-only `query`
(§4.5).
**Result:** `zodiac_query` throws.

### 6.6 Invalid mode
**Condition:** `zodiac_query` called with a `mode` outside
`graph`/`vector`/`hybrid` (§4.5).
**Result:** `zodiac_query` throws.

### 6.7 MCP access to security configuration
**Condition:** an MCP call attempts to reach a security-configuration feature
(crawler auth/authorization config, crawler credentials, schedule config)
(§4.5).
**Result:** the MCP tool does not exist / is not exposed; the call fails with a
"not available via MCP" error. This is the D4 carve-out, not a defect.

### 6.8 Invalid limit/timeout
**Condition:** `zodiac_query` called with `limit` ≤ 0 or `timeout` ≤ 0 (§4.5).
**Result:** `zodiac_query` throws.

### 6.9 Unknown crawl id
**Condition:** `zodiac_crawl_status` called with a `crawl_id` that does not
exist (§4.5).
**Result:** the tool throws.

### 6.10 Invalid crawl target
**Condition:** `zodiac_crawl` called with an empty/whitespace `target` or an
invalid `source_type` (§4.5).
**Result:** `zodiac_crawl` throws.

### 6.11 Stale data returned
**Condition:** a query returns data from a STALE RAG store (§4.2).
**Result:** the returned items are marked `stale: true`. This is a **valid
state, not an error**; `zodiac_query` does NOT throw.

### 6.12 TraceUnavailable
**Condition:** a graph/hybrid query result is produced without a `trace`
(§4.3.2.2).
**Result:** the query fails with `TraceUnavailable`; `zodiac_query` throws. A
graph/hybrid result without a trace is a contract violation, not a valid state.

### 6.13 HopLimitExceeded
**Condition:** a `traversal: 'transitive'` query (§4.3.1) exceeds `maxHops`
during the deterministic walk.
**Result:** the query fails with `HopLimitExceeded`; `zodiac_query` throws. The
reachable subgraph is not returned.

### 6.14 CycleDetected
**Condition:** a `traversal: 'transitive'` query (§4.3.1) encounters a cycle in
the pre-graphed dependency graph during the walk.
**Result:** the query fails with `CycleDetected`; `zodiac_query` throws. The
walk does not loop indefinitely.

### 6.15 EnrichmentBudgetExceeded
**Condition:** the ingestion-time graph-enrichment pass (§4.2.2) exceeds its D2
cost budget (bounded token/latency).
**Result:** the enrichment pass fails with `EnrichmentBudgetExceeded`; the
pre-graph is left un-enriched (the crawl's raw material remains queryable in
its un-enriched form). `zodiac_enrich` (if exposed) reports the failure.

### 6.16 Invalid traversal/expand/relationshipTypes/maxHops (extended ValidationError)
**Condition:** `zodiac_query` called with a `traversal` outside
`'none'`/`'transitive'`, an `expand` outside `'none'`/`'parent'`, a
`relationshipTypes` entry that is not a non-empty string, or a `maxHops` that
is not a positive integer (§4.5).
**Result:** `zodiac_query` throws (extended `ValidationError`).

### 6.17 AiLevelDenied
*Added 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` (unit U6): guide §4.2.4 UDG-L4,
§4.2.1.1 UDG-L3/L5, §4.2.7 UDG-L16, §4.5 UDG-X3; register rows **UDR-04**,
**UDR-20**, **UDR-02**, **UDR-03**, **UDR-08**. Reused canonical suite name — cited,
not redefined; no existing FS row is changed.*
**Condition:** an AI-backed Zodiac tool is called while the operator's level is below
its declared `minLevel` — today the one case is `zodiac_enrich` (`minLevel:
support-only`, §4.6.1) at `ai-disabled`, `non-generative-only`, or an `unconfigured`
fresh install's effective default (§4.6.1), on either surface.
**Result:** the call refuses **`AiLevelDenied`** — one name, suite-wide; fields
`{code, tool, required, configured, surface, message}` (guide §4.2.4). The check
precedes **argument validation** ("before `args`": principal/auth → level check →
approval gating → argument validation → provider/store/egress), so a call that is both
level-denied and argument-invalid refuses `AiLevelDenied`, not `ValidationError`. The
refusal is **identical on GUI (here: the §4.6.2 operator surface) and MCP**; on MCP it
is a **structured error result, not a throw**. At a denial there is **zero provider
call, zero store read, zero egress**, and the tool **stays in `tools/list`**
(present-and-refused, §4.5). A queued enrichment entry is `dropped` with reason
`AiLevelDenied`, retained as a record, never resumed, never resurrected by a later
raise (guide §4.5 UDG-X3). The non-AI surface is unaffected (§4.7.4).

### 6.18 ModelTierUnavailable
*Added 2026-12-29 by `MODEL-CATALOG-001` + `UNIFIED-DESIGN-GUIDE-001` (unit U6): guide
§4.3.5 UDG-M5, §4.3.6 UDG-M6, §4.3.2 UDG-M12, §4.3.7 UDG-M14, §4.3.4 UDG-M4; register
rows **UDR-14**, **UDR-28**, **UDR-40**, **UDR-41**, **UDR-45**, **UDR-46**,
**UDR-51**. Reused canonical suite name — cited, not redefined.*
**Condition:** `zodiac_enrich` resolves a model tier or model and the tier cannot be
resolved — no provider configured for it, the provider unreachable, the model unknown,
the request outside `[tierFloor, tierCeiling]`, no recorded opt-in for a hosted
provider above `fast` (UDG-M4), a removed catalog id, or **any** credential/vault
cause (alias absent, material invalid, vault locked, vault unavailable).
**Result:** the call refuses **`ModelTierUnavailable {tier, providerId?, modelId?,
reason: 'no-provider-configured' | 'provider-unreachable' | 'model-not-found' |
'tier-not-permitted'}`** — the **one** caller-visible object for the whole
credential/vault family (§4.6.5), identical on both surfaces, naming **no** internal
cause; `CredentialMissing`, `CredentialInvalid`, `vault-locked` and `vault-unavailable`
appear in the host audit and Zodiac's own logs only. There is **never a silent
cross-tier fallback** — no downgrade, no upgrade, no substitution to another model.
The refusal set is **tier-invariant** (UDG-M6): the same failing call set at every tier
yields identical refusal codes. A removed catalog id fails closed and is surfaced to
the operator as `dangling` in the settings surface (UDG-M12). `ultra` refused for
non-permission is `reason: 'tier-not-permitted'`; `ultra` is otherwise reached only by
a recorded per-call promotion (UDG-M10).

### 6.19 ModelPricingOutOfBand (warning — not a refusal)
*Added 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` (unit U6): guide §4.3.3 UDG-M11;
register row **UDR-30**.*
**Condition:** at **model selection** on Zodiac's operator settings surface (the
§4.6.2 record, or a per-tool default override write, §4.6.3) the operator selects a
model whose provider-quoted API price exceeds its tier's expected band (fast < $0.50 ·
mid < $2.00 · heavy < $5.00 · ultra N/A — input rate per 1M tokens).
**Result:** a **non-blocking warning** `ModelPricingOutOfBand {tier, model,
pricePerMillion, band}` is surfaced and **the selection still succeeds** — nothing
blocks and no tier or ceiling changes. The check is **best-effort**: no network, no
quote or an unparseable quote ⇒ no warning; a local provider (Ollama) is never warned;
the operator may disable it; it is telemetry-free. A promotion to `ultra` is never
band-warned (`ultra N/A`). Zodiac has **no in-app model picker** (no GUI — §4.5,
§4.7.2), so this warning exists on the operator settings surface only.

**Register cross-reference (added 2026-12-29 — not a fail-state row).** The guide's
§6.2 Property register rows whose `home` column names Zodiac or "each app unit" and
which bind this contract: **UDR-01** (level settings only from operator-maintained
settings), **UDR-02** (lockout monotone; `minLevel` narrows only), **UDR-03** (no
AI-backed tool reachable at `ai-disabled`; non-AI features reachable on both
surfaces), **UDR-04** (`AiLevelDenied` before `args`; present-and-refused),
**UDR-06/UDR-07/UDR-12** (the approval family — Zodiac's declared review queue,
§4.6.1), **UDR-08** (the level write is the barrier — **home column: "Zodiac queue
when it lands"** — the `dropped` enrichment entry), **UDR-10** (the level, flag,
ceiling, mapping and audit view are operator-surface-only), **UDR-13** (tier-invariance
of the refusal set), **UDR-14** (fail-closed, no fallback, the one caller-visible
refusal), **UDR-16** (a provider/model identity change forces a rebuild), **UDR-17**
(P-1..P-3), **UDR-20** (the document-flow criterion — §4.2.1.1), **UDR-21**
(fresh-install absent record), **UDR-28** (local default; hosted opt-in),
**UDR-29** (the `ultra` promotion), **UDR-30** (the pricing warning), **UDR-31..UDR-35**
(the debug view, the middleman, the mini-wiki, the running summary, no AI-only
surface), **UDR-36/UDR-37** (the mini-wiki's session-wrap persistence modes and the
archival guardrails — owed if a Zodiac presentation layer is added, §4.7.3),
**UDR-19** (the module-bus / Augur boundary — §4.6.4's catalog read rides the
module bus, and Zodiac's inter-app surface is Augur, §4.3.3), **UDR-40** (precedence is
an order; the gate on both sources), **UDR-41**
(no tool defaults to `ultra`), **UDR-42/UDR-43** (the per-tool default override is
operator-owned and operator-surface-only), **UDR-44** (the call record names the
mapping's source + catalog revision and digest), **UDR-46** (one caller-visible
refusal), **UDR-51** (a removed catalog id fails closed), **UDR-64** (a missing or
disabled catalog degrades and never breaks). **The pre-catalog rows UDR-01, UDR-02,
UDR-03, UDR-04, UDR-06 and UDR-07 are already `deterministic-checkable` in the guide's
status column, and UDR-14 and UDR-16 are part-parked there** (their deterministic
halves are checkable today — guide §6.4's tally), **and UDR-19's "no Augur required"
half is `deterministic-checkable` by inspection**; the remaining rows listed above stay
`intent/parked` there until the Zodiac code unit lands (§7.5). §6.1–§6.16 above stay
unchanged and are not duplicated by these rows.

---

## 7. Gaps + costs-benefits

The two OPEN top-level questions that block finalization of this contract, and
the cost/benefit of resolving each.

### 7.1 MCP surface (`docs/pending.md` #2)
**Gap.** The exact MCP tool set per tool is not enumerated. This contract pins a
PROVISIONAL MCP surface (§4.5) for D4 parity.
**Cost of resolving.** Enumerating the final MCP tool set and signatures across
all tools; reconciling the provisional names in §4.5.
**Benefit.** Makes D4 parity verifiable; lets a TestWriter derive the MCP
fail-states (§6.5–§6.10) and the parity rule (§4.5) against a stable surface.

### 7.2 D4 security-configuration carve-out scope — RESOLVED (decision
D4-CARVEOUT-SCOPE; amended 2026-12-28 and 2026-12-29)
**Status.** The precise set of "security configuration features" blocked from MCP
is the minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
per-tool additions. This contract pins the minimum set for Zodiac
(crawler auth/authorization config, crawler credentials, schedule config)
(§4.5) **and, since 2026-12-29 (unit U6), the guide §4.2.8 UDG-L17 AI-tooling
additions** — AI tooling configuration (the level, `approvalRequired`, `tierCeiling`,
the tier→model mapping incl. the per-tool default override, the audit view, the debug
view), review-action authority, and model-provider credentials and endpoints — with
the catalog's **allowed** content the one part left MCP-readable (read-only, never
settable). This resolves `docs/pending.md` #10.
**Remaining work.** Confirm the Zodiac-specific set is consistent with the
matrix §5 minimum; the amended set itself is pinned in §4.5 and is not restated here.
**Surface (amended 2026-12-29, unit U6).** The Zodiac-specific carve-out items —
crawler authentication/authorization config, crawler credentials, schedule config, peer
auth — are **operator-surface-only (never MCP)** and live on the operator-origin admin
panel of §4.6.2, beside the AI settings record; the D4 carve-out's "GUI-only" wording
reads **operator-surface-only** wherever a tool has no GUI (guide §4.1.3). **The guide
§4.2.8 group-3 credential, vault and catalog acts are NOT on Zodiac's panel and not in
Zodiac's store**: the vault seal/clear, the credential alias map, each alias's seal
state and the vault configuration are the **host's** own operator-origin acts (§4.6.5),
and the catalog bundle with the catalog import/approval decision is the **catalog
module's** own act (§4.6.4) — Zodiac holds no credential and never reaches the vault or
a sibling's store.
**Benefit.** Removes ambiguity about which features are legitimately
operator-surface-only / never MCP (§6.7); prevents false D4-violation findings;
finalizes the crawler configuration boundary (§4.1).

### 7.3 Other deferred items (not blocking this contract)
- **Enterprise-broker mapping** — **RESOLVED** (decision BROKER-MAPPING:
  topic-per-channel mapping, Augur is the translation boundary). It is owned by
  the Augur contract; it affects edge #1's `AUGUR` mechanism only when the Augur
  contract exists, and does not block Zodiac's core RAG contract.
- **Graph-push format** — **RESOLVED** (decision GRAPH-PUSH-FORMAT). It is
  owned by the Astrographer/Astral/Emerald contracts; Zodiac's reply to
  Astrographer is pre-graphed/vector-embedded data, not a Provident graph push,
  so it does not affect Zodiac's core contract.

### 7.4 Query-driven graph traversal (GAP-8) — RESOLVED
**Status.** The research note's GAP-8
(`docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5) —
"Zodiac `mode: graph` is a static subgraph dump, not dynamic graph query
generation" — is **RESOLVED** by this change. §4.3.1 adds `traversal:
'transitive'` (deterministic transitive closure over the pre-graphed dependency
graph, NOT LLM-generated), `relationshipTypes`, and `maxHops`; §4.3.2 returns
the reachable subgraph. The parent-child retrievers (§4.2.1) and graph
enrichments (§4.2.2) are also pinned here.
**Remaining work.** None for the traversal itself. The D4 GraphER query-time
reranking remains PARKED (§4.2.2).

### 7.5 Amendment ledger — what is left for a Zodiac code unit (2026-12-29, unit U6)
**Status.** The amendment (§4.2.1.1, §4.2.2.1, §4.5, §4.6, §4.7, §6.17–§6.19) is
**prose only**. It creates **no P1 obligation** (§1 amendment note): Zodiac's own
corpus keeps crawl/mine/enrichment out of P1 (`EX-07`) and already carves settings
mutation and any future crawler/embedding/security-policy configuration out of MCP
(`../Zodiac/strata/L2/service-api/interface.md:1856-1868`). **One clause binds now:**
the **carve-out** — no MCP path may resolve into the AI settings record (§4.5,
§4.6.2).

**Owed to a Zodiac code unit (P3 enrichment unit, when `EX-07` is lifted):**
1. **Adopt the Node host's operator surface.** `Zodiac/package.json` declares no
   `provident-webhost` dependency today; the §4.6.2 home (an operator-origin admin
   panel on `AdminRoutePanelPort` / `AdminPanelRegistration`, or a `settings` section
   over the shipped `provident-webhost@0.1.2` capability) needs the host adoption
   first.
2. **The AI settings record**, in a no-MCP-path operator storeroom, with the two axes,
   the five presets, the legal grid, the fresh-install `unconfigured` default, the
   `admin-*` gating and the audit ring (UDG-L8/L9/L12/L13).
3. **The level gate in Zodiac's own tool boundary** — the level check before `args`,
   the identical `AiLevelDenied` on both surfaces, present-and-refused in `tools/list`,
   the `dropped` queue entry on a lowering (UDG-L4, UDG-X3). Zodiac owns its own
   refusal: it has an MCP surface of its own and no AI-bearing shell to host a level
   (§4.6.2's recorded reading). **UDG-A7's headless-engine gloss (guide §4.1.3) is
   owed a correction in a guide unit** — out of this contract's write scope.
4. **The declared review queue** for `zodiac_enrich` under `approvalRequired: true`
   (the shared minimum; the decision on the operator surface; `StagedAwaitingApproval
   {reviewId, expiresAt, queueDepth}` on MCP; the state MCP-readable per `reviewId`).
   The **declaration** is landed by this amendment and discharges the guide's
   UDG-L2(c) trigger (§4.6.1); the **implementation** is owed here. No enrichment pass
   can run before it, so nothing is silently inert.
5. **The catalog read** — the `module:model-catalog.projection` bus subscription, the
   `tierDefaults` gate, the `no-provider-configured` degradation, and the per-tool
   default override with its bounds checks and audit record (UDG-M12/M13/L18).
6. **The credential seam** — Zodiac holds no credential; the host resolves at egress
   and injects a host-set header; the alias spelling is `host:operator/<alias>`
   (UDG-M14, GAP-40 closed).
7. **The middleman** — only if a user-facing Zodiac surface is added (§4.7.3).

**Unverified items (stated, not assumed):**
- Whether Zodiac's **ingest-time embedding leg** makes an embedding-model call and
  where its model identity is pinned (§4.2.2.1) — not established by the P1 corpus
  (`EX-07`); the general rule (non-generative → `non-generative-only`; an identity
  change forces a rebuild, UDG-M8) governs until the P3 unit pins it. **Its
  classification consequence is stated, not assumed** (§4.2.1.1.4, §4.7.4): if that
  leg *is* an embedding-model call, `zodiac_crawl` carries `minLevel:
  non-generative-only` and refuses `AiLevelDenied` at `ai-disabled` — the §4.6.1
  catalog table's caveat row is where the pinned value lands.
- The **guide-side and research-side corrections this amendment makes stale**
  (outside this file's write scope — owed to the suite-docs pass): the guide §4.2.1
  sentence "Astrographer, **Zodiac** and Familiar declare no review queue today"
  (Zodiac now declares one, §4.6.1); **UDG-A7's headless-engine gloss** in guide
  §4.1.3 (`:463-465`, "no MCP surface of its own" — Zodiac has one, §4.6.2);
  `docs/integration-matrix.md` §5's Zodiac GUI-surface row (`:217`, §4.5); and the
  line-number citations into `docs/specs/zodiac.md` that this amendment's insertions
  moved — guide §6.2 UDR-08's provenance `:539-544`, `docs/specs/unified-design-guide-review.md`'s
  §5.1 A.6 locators (`:222-236`, `:262`) and its §6.1 locator (`:372`), and the two
  research notes' `:230`.
- Whether `zodiac_query`'s request shape must carry a **required non-empty `target`**
  under P-1's request-shape predicate (§4.7.2) — P-1 is stated over a GUI surface and
  its authored forest; a Zodiac record and a query-reply call are not one.
- Whether Zodiac adopts `provident-webhost` at all (§4.6.2) — no host dependency is
  declared in `Zodiac/package.json` today, so the operator surface is a destination.
- Zodiac's own gate cycle for `src/shared/` and the P1 status flip are **Zodiac-repo**
  items (GAP-24; `docs/pending.md` D13), not this contract's.

**Cost of this amendment:** prose only (this file). **Cost deferred:** the seven code
items above, in the Zodiac repo, none blocking any P1 unit.

---

## 8. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (Zodiac), §4.2 (Astrographer, Solomon).
- Layering: `docs/architecture-overview.md` §5.3 (Zodiac in Layer 3, a remote/backend service, not a pure connector).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Integration summary: `docs/architecture-overview.md` §7 (Zodiac → Astrographer, Solomon cross-instance search).
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md` §7; `docs/pending.md` #2.
- Directed edges: `docs/integration-matrix.md` §3.2 #1/#7.
- Interconnection design: `docs/integration-matrix.md` §4.2 (Zodiac — remote RAG companion).
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Flow examples: `docs/integration-matrix.md` §6.1 (dependency-package wiki flow).
- Decisions: `docs/decisions.md` D2-CLARIFICATION, MANAGED-SERVICE-PHASING, D4, SOLOMON-TRUST-PHASING, D4-CARVEOUT-SCOPE, `UNIFIED-DESIGN-GUIDE-001`, `MODEL-CATALOG-001`, `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`.
- Sibling contract: `docs/specs/solomon.md` §5.1 (edge #7 Solomon↔Zodiac).
- Suite behavior contract: `docs/specs/unified-design-guide.md` (`UNIFIED-DESIGN-GUIDE-001`) — §4.2.1/§4.2.1.1 (the AI capability level, the two axes, the document-flow criterion), §4.2.2 (the per-app document-flow declarations — the Zodiac row), §4.2.3 (UDG-L8/L9/L13/L18 — ownership, the operator settings home, the audit ring, catalog availability), §4.2.4 (`AiLevelDenied`), §4.2.5 (the approval family), §4.2.8 (the carve-out additions, UDG-L17), §4.3.1–§4.3.8 (the model tiers, the catalog, the override, the vault, the rebuild bound), §4.4 (P-1..P-3), §4.5 (the level-change transition table), §4.6 (the fresh-install setup flow), §4.7 (the middleman); the Zodiac amendment is its deferred **unit U6** (guide §1.3, §5).
- Model catalog: `docs/specs/centralized-model-catalog-review.md` (§5.1.5 the override, §5.1.7 the one caller-visible refusal, §5.1.13 governance, §7.7 the user's answers) + `docs/specs/centralized-model-catalog-proposal.md`; the catalog module `@auspicion/provident-model-catalog` (PROPOSED, `CAT-M1..M4`).
- Zodiac's own corpus (the authority for internals): `../Zodiac/strata/L2/**` — `service-api/interface.md` §5.6 (the MCP carve-out) and §5.7 (the enumerated surface), `catalog/interface.md` (the private/public visibility tiers, `D-10`), `strata/L1/oracle-and-exceptions.md` `EX-07` (crawl/mine out of P1); `strata/canonical/refusals.json` (`TraceUnavailable`, `HopLimitExceeded`, `CycleDetected`, `EnrichmentBudgetExceeded` — all P3 deferred); `strata/canonical/contracts.json` (P1 `in-design`, P3 `deferred`, the security carve-out list).
- Defects / handoff: GAP-24 (`docs/defects.md` — this file is the P3 draft; `strata/L2/**` is the authority), GAP-8 (§7.4); **GAP-36** (the Node `settings` capability, `D-11`) and **GAP-40** (the one vault-ref grammar, `D-12`) **closed** by `provident-webhost@0.1.2` (`docs/decisions.md`, `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`); **GAP-37** (the Electron provider-credential door + the DNS pin, unit `CAT-F-E1a`) and **GAP-38** (the Node vault-backed `secretResolver` + the `host:operator/*` ownership rule, unit `CAT-F-N1`) remain **OPEN** (`docs/defects.md:851,859`; guide §1.3, §7.4).
