# Auspicion Suite — Cross-Tool Integration Matrix & Interconnection Design

## 1. Status

**DRAFT — initial integration capture, 2026-08-31.**

This is the first capture of the cross-tool integration surface. It is a
living document: every integration row is a contract that the owning tool's
repo must honor, and it is the reference the per-concern behavior contracts
(`docs/specs/*.md`) are derived from. Statuses (EXISTING / IN DEVELOPMENT /
PLANNED) reflect the tool's lifecycle, not the maturity of the integration
itself; each row carries its own integration status.

## 2. Purpose

The integration matrix is the map of how **interconnection-as-upsell
(constraint D3)** is realized. It is the single reference for every tool's
integration contract: which directed data/event flows exist, over which
mechanism, and what value each connection adds.

It exists to answer, for any tool in the suite:

- **What does this tool give to the rest of the suite?** (outbound flows)
- **What does this tool gain from the rest of the suite?** (inbound flows)
- **Over what mechanism does each flow travel?** (MCP endpoint, Augur event,
  Provident graph push, Firmament bridge, Solomon search)
- **Is the flow exposed through both the GUI and MCP?** (constraint D4)

The matrix is deliberately **directed**: a connection from A→B is a distinct
contract from B→A, with its own mechanism and value. Symmetric connections
(Solomon↔Zodiac) are recorded as two directed rows.

## 3. The integration matrix

### 3.1 Tool registry (lifecycle status)

| Tool | Repo / id | Lifecycle | Role in the suite |
| --- | --- | --- | --- |
| Provident-SSR | `Preempt-Providence` | EXISTING | Zero-dependency, graph-based JS rendering engine; server-side HTML and markdown (agent-use) adapters. Framework substrate. |
| Provident-Editable | `Provident-Editable` | EXISTING | Extension: parses HTML back into a Provident graph, primarily for `contentEditable` elements. |
| Provident-Electron | `Provident-Electron` | EXISTING | Foundation template for Electron apps using a Provident UI. Base for all below apps. |
| Provident-Node | `Provident-Node` | EXISTING | Node-only web host runtime for the Provident framework (`provident-webhost`); runs the foundation as a web-hosted process without Electron. |
| Astrographer | `Astrographer` | IN DEVELOPMENT | Graphical RAG engine + document store/wiki app. Cross-links/share data embeds between documents. |
| Gnosis | `Gnosis` | IN DEVELOPMENT | Production graph/vector engine; owns the document store, knowledge graph, fact/citation tracking, consistency enforcement and the RAG/agent-memory retrieval stack. Replaces Incanter. |
| Incanter | `Incanter` | ARCHIVED | Prototype Graph RAG engine for Astrographer — superseded by Gnosis (decision GNOSIS-ENGINE, 2026-09-08); spec archived, not deleted. |
| Solomon Protocol | `Solomon-Protocol` | IN DEVELOPMENT | Decentralized peer network building + search algorithm; links/searches across Zodiac, Astral, Astrographer instances. |
| Astral | `Astral` | IN DEVELOPMENT | Locally-runnable webhost for internal network use. Receives page/app pushes. |
| Augur | `Augur` | IN DEVELOPMENT | Lightweight, configurable event broker; event backbone + translation layer for outside services. |
| Emerald | `Emerald` | IN DEVELOPMENT | Web development app for building pages/apps in the Provident framework. |
| Firmament | `Firmament` | IN DEVELOPMENT | Backend/remote tool; secure bridge to local instances (Astral, Astrographer). |
| Zodiac | `Zodiac` | IN DEVELOPMENT | Backend/remote companion to Astrographer; graphical RAG engine + web crawlers. |
| Runestone | `Runestone` | IN DEVELOPMENT | Studio application for creating, configuring, running, and monitoring agent ecosystems — general-purpose and with optional tooling for the Auspicion Suite. |
| Provident-DSL | — | PLANNED | Package extension of Provident-SSR adding DSL support for handler guardrailing. |
| Provident-Cordis | — | PLANNED | Extension making the framework compliant with the Cordis meta-framework spec (idempotency, modifiability). |
| Alchemist | — | PLANNED | Searchable repository backend for Provident-Cordis plugins; used in other apps and Astral-hosted web apps. |
| Mystery | — | PLANNED | Message board application that crosslinks information references from other apps by post topic. |
| Horoscope | — | PLANNED | Configurable dashboard app collating information from other apps and services for central management. |
| Familiar | — | PLANNED | "Smart assistant" agent harness for organization, knowledge, communication, and research tasks. Standalone assistant core (conversation, task state, memory) + orchestration of the suite's tools via MCP/events. |

### 3.2 Directed integration edges

Legend — **Mechanism**: `MCP` = MCP endpoint; `AUGUR` = event on Augur;
`GRAPH` = Provident graph push; `BRIDGE` = Firmament bridge; `SOLOMON` =
Solomon peer search; `HTTP` = HTTP/REST + SSE API (e.g. the Incanter engine);
`FRAMEWORK` = framework substrate (DSL/Cordis/SSR).

**Integration status**: `EXISTING` / `IN DEV` / `PLANNED`.

| # | Source → Target | Direction | Mechanism | Integration status | Value added |
| --- | --- | --- | --- | --- | --- |
| 1 | Zodiac → Astrographer | data | `MCP` / `AUGUR` | PLANNED | Zodiac answers Astrographer queries with pre-graphed, vector-embedded data crawled from the web (dependency packages, non-local info). Enriches Astrographer's RAG with external, current data. |
| 2 | Astrographer → Astral | data | `GRAPH` | PLANNED | Astrographer pushes documentation as Provident graphs to Astral for automatic wiki hosting and publishing. |
| 3 | Astral → Firmament | data | `BRIDGE` | IN DEV | Astral connects to a Firmament remote to gain a static web address linking to the running local host. |
| 4 | Emerald → Astral | data | `GRAPH` / `MCP` | PLANNED | Emerald connects to an existing Astral instance to export new pages or manage existing ones. |
| 5 | Augur → (all tools) | event | `AUGUR` | PLANNED | Event backbone: automatic event propagation across the suite; translation layer for outside services to provide/receive events. |
| 6 | (all tools) → Augur | event | `AUGUR` | PLANNED | Every tool publishes/receives events through Augur for coordination. |
| 7 | Solomon ↔ Zodiac | search | `SOLOMON` | PLANNED | Solomon links and searches across Zodiac instances. |
| 8 | Solomon ↔ Astral | search | `SOLOMON` | PLANNED | Solomon links and searches across Astral instances. |
| 9 | Solomon ↔ Astrographer | search | `SOLOMON` | IN DEV | Solomon links and searches across Astrographer instances. |
| 10 | Provident-DSL → Provident-SSR | framework | `FRAMEWORK` | PLANNED | DSL support for handler guardrailing as a package extension of Provident-SSR. |
| 11 | Provident-Cordis → Provident-SSR | framework | `FRAMEWORK` | PLANNED | Makes the framework Cordis-meta-framework compliant (idempotency, modifiability). |
| 12 | Provident-Editable ↔ Provident-SSR | data | `GRAPH` | EXISTING | Editable parses HTML back into a Provident graph (SSR's native form); SSR renders graphs to HTML/markdown. Round-trip. |
| 13 | Provident-Electron → (all apps) | framework | `FRAMEWORK` | EXISTING | Foundation template; all below apps use it as base. |
| 14 | Gnosis → Astrographer | data | `HTTP` / `IPC` | PLANNED | The production graph/vector engine (faster/multithread-capable language) consumed by Astrographer over the `RagStore` + query/stream/engine-status API. **Supersedes Incanter (edge #14, ARCHIVED 2026-09-08 as a prototype lexical system — decision GNOSIS-ENGINE).** Canonical contract: `docs/specs/gnosis.md`. |
| 15 | Astrographer → Emerald | data | `GRAPH` / `MCP` | PLANNED | Astrographer documentation graphs are editable/built on in Emerald. |
| 16 | Emerald → (Auspicion apps) | data | `GRAPH` / `MCP` | PLANNED | Emerald customizes/builds plugins for an existing Auspicion app, including itself (requires Cordis first). |
| 17 | Firmament → Astral | data | `BRIDGE` | IN DEV | Secure bridge to local Astral instance. |
| 18 | Firmament → Astrographer | data | `BRIDGE` | IN DEV | Secure bridge to local Astrographer instance. |
| 19 | Outside service ↔ Augur | event | `AUGUR` | PLANNED | Augur's translation layer: outside services (e.g. an existing Kafka-based system) provide and receive suite-native events without adopting suite formats. |
| 20 | Augur ↔ Solomon | event | `AUGUR` / `SOLOMON` | PLANNED | The boundary between event transport (Augur) and cross-instance discovery (Solomon). **RESOLVED (2026-08-31):** Augur is local event transport; Solomon is remote-facing discovery; independent, with Augur as a possible interface point (decision AUGUR-SOLOMON-BOUNDARY). |
| 21 | Emerald → Astrographer | data | `GRAPH` / `MCP` | PLANNED | Emerald edits/builds on Astrographer documentation graphs (reverse of #15). |
| 22 | Provident-Cordis → Alchemist | data | `FRAMEWORK` / `HTTP` | PLANNED | Cordis plugins are registered/published to the Alchemist repository for distribution. |
| 23 | Alchemist → {Emerald, Astral, apps} | data | `HTTP` / `MCP` | PLANNED | Applications and Astral-hosted web apps search for and install Cordis plugins from Alchemist. |
| 24 | Emerald → Alchemist | data | `HTTP` / `MCP` | PLANNED | Emerald publishes built plugins to the Alchemist repository. |
| 25 | Astral ↔ Alchemist | data | `HTTP` / `MCP` | PLANNED | Astral-hosted web apps use the Alchemist plugin repository; Astral surfaces a plugin-management path. |
| 26 | Mystery ↔ Astrographer | data | `GRAPH` / `MCP` | PLANNED | Mystery crosslinks information references (e.g. documentation) from Astrographer based on post topic — a debug thread links the relevant web-app documentation. |
| 27 | Mystery ↔ Astral | data | `GRAPH` / `MCP` | PLANNED | Mystery crosslinks Astral-hosted web pages / documentation by post topic. |
| 28 | Mystery → Augur | event | `AUGUR` | PLANNED | Mystery publishes message-board events (new thread, reply, crosslink) for propagation. |
| 29 | Solomon ↔ Mystery | search | `SOLOMON` | PLANNED | Solomon links and searches across Mystery message-board instances. |
| 30 | Augur → Horoscope | event | `AUGUR` | PLANNED | Horoscope collates events from all tools for central management. |
| 31 | Horoscope ← {Astral, Astrographer, ...} | data | `MCP` / `HTTP` | PLANNED | Horoscope collates information from other apps and services (via MCP/HTTP data sources + Augur events) for a central-management dashboard. |
| 32 | Horoscope ↔ Alchemist | data | `MCP` / `HTTP` | PLANNED | Horoscope can surface plugin-repository status (installed/available plugins) for central management. |
| 33 | Familiar → Astrographer | data | `MCP` / `AUGUR` | PLANNED | Familiar queries Astrographer's RAG/document store for knowledge retrieval; creates/updates documents (respecting optimistic concurrency + publish gate). |
| 34 | Familiar → Horoscope | data | `AUGUR` | PLANNED | Familiar manages tasks via Horoscope's Augur-event-driven TODO detection (Familiar publishes an event matching Horoscope's `TODO:` rule; no Horoscope contract change). |
| 35 | Familiar → Zodiac | data | `MCP` / `AUGUR` | PLANNED | Familiar queries Zodiac's web-crawled RAG for research tasks. **Routing decision:** research may route through Astrographer's RAG surface instead of a direct edge (see `docs/specs/familiar.md` §4.3). |
| 36 | Familiar → Augur | event | `AUGUR` | PLANNED | Familiar subscribes to and publishes suite events for coordination (event schema provisional, owned by the Augur contract). |
| 37 | Familiar → Solomon | search | `SOLOMON` | PLANNED | Familiar publishes assistant memory for cross-instance search. **Contract change:** adds `familiar` to Solomon's `instanceTypes` (decision FAMILIAR-SOLOMON-CONTRACT-CHANGE). |
| 38 | Solomon → Familiar | search | `SOLOMON` | PLANNED | Solomon links and searches across Familiar instances (cross-instance assistant memory/search). |
| 39 | Familiar → Mystery | data | `MCP` / `AUGUR` | DEFERRED | Familiar drafts/reads message-board posts for communication tasks. **DEFERRED** until `docs/specs/mystery.md` exists (decision FAMILIAR-DEFERRED-EDGES). |
| 40 | Firmament → Familiar | data | `BRIDGE` | DEFERRED | Firmament bridges to a local Familiar instance for remote access. **DEFERRED** (consistent with ASTRAL-MVP-DEPLOYMENT; also a remote-access-to-execution security surface). |
| 41 | Familiar → Alchemist | data | `MCP` / `HTTP` | DROPPED | Familiar manages Cordis plugins. **DROPPED** — a fifth domain not authorized by the four-domain scope, gated on Provident-Cordis (decision FAMILIAR-DEFERRED-EDGES). |
| 42 | Familiar → Astrographer (memory store) | data | `MCP` / `AUGUR` | PLANNED | Familiar can **OPTIONALLY** use Astrographer's document store (backed by **Gnosis**) as its memory store, in addition to the default local facts table. When enabled, Familiar's facts table maps to Gnosis's `fact` nodes, the profile summary to Gnosis's derived profile summary, the candidate-fact pipeline to Gnosis's candidate-fact + deterministic validation, and vector search over memory to Gnosis's RAG `vector` mode. **Opt-in** — the local memory store remains the default (decision FAMILIAR-MEMORY-STORE-INTEGRATION; supersedes the MUST-2 "not delegated" clause). |

### 3.3 Required coverage (from the brief)

The following directed integrations are **mandatory** and must appear in any
implementation of this matrix (all present above):

- Zodiac→Astrographer (#1)
- Astrographer→Astral (#2)
- Astral→Firmament (#3)
- Emerald→Astral (#4)
- Augur as the event backbone for all tools (#5, #6)
- Solomon↔{Zodiac, Astral, Astrographer} (#7, #8, #9)
- Provident-DSL / Provident-Cordis as the framework substrate (#10, #11)
- Provident-Editable↔Provident-SSR (#12)
- Incanter→Astrographer over HTTP (#14)
- Outside-service↔Augur translation (#19)

Note: #5/#6 (Augur hub) and #13/#16 (Electron→apps, Emerald→apps) are
**fan-out/hub rows**, not single directed contracts — their per-tool
publish/subscribe edges are enumerated in each tool's `docs/specs/*.md`.

## 4. The interconnection design

### 4.1 The upsell tradeoff

Constraint D3 is realized as a **capability gradient**, not a paywall. Every
tool is fully functional standalone and open-source (AGPL-3.0, D1). The
selling point is that each tool **gains and provides additional utility** when
combined with at least one, and preferably multiple, other tools. The
combination is what forces a choice:

- **Self-host everything.** The user sets up all components personally. This
  is time-consuming and requires infrastructure (e.g. a VPS) to run the
  remote/backend components (Zodiac, Firmament, and the Solomon peer network).
- **Pay for the managed service.** The business product integrates the tools
  that fall outside the user's self-hosting capabilities, and/or provides
  support contracts for internal deployments. **RESOLVED (2026-08-31):**
  Phase 1 of the business plan focuses on the primarily remote/backend
  components (Zodiac, Firmament, Solomon peers) as the managed service, plus
  automatic backups/sync of local apps; the eventual goal is a full-suite
  managed service (decision MANAGED-SERVICE-PHASING).

The tradeoff is **natural feature crossover**: a connection is not a locked
feature but a genuine capability that only exists when two tools are wired
together. The more tools a user combines, the more utility each one yields —
and the more infrastructure burden the user must either absorb or offload to
the managed service.

### 4.2 Interconnection layers

Each layer is a distinct mechanism with a distinct role. They compose: a
single end-to-end flow may traverse several layers (see §6).

**Augur — event backbone + translation layer.**
The default coordination fabric. Every suite tool publishes and consumes
events through Augur for automatic propagation. Large organizations may already
run an enterprise-scale broker (e.g. Kafka); Augur is configurable to work
with such brokers, and acts as a **translation layer** so outside services can
provide and receive events into the system without adopting suite-native
formats. Augur is out-of-the-box compatible with the suite.

**Solomon — cross-instance peer search.**
A decentralized peer network building and search algorithm. It links and
searches across Zodiac, Astral, and Astrographer instances, enabling
cross-instance discovery that no single local tool can provide alone. This is
the layer that makes "many instances" a searchable whole. **RESOLVED
(2026-08-31):** peer auth starts with a suite-internal identity + an
intranet-only/single-instance mode (D2); the eventual goal is public-key
decentralized trust (decision SOLOMON-TRUST-PHASING).

**Firmament — secure remote bridge to local instances.**
A primarily backend/remote tool that creates a secure bridge to local
instances of other services (Astral, Astrographer). It is the mechanism by
which a local, intranet-internal host (D2) gains a reachable remote presence
(e.g. Astral gaining a static web address). **RESOLVED (2026-08-31):** the
bridge is a tunnel/address-proxy (preserves D2) with optional offline caching;
auth is mTLS + an optional end-to-end mirroring mode where the Firmament host
can never view unencrypted data (decisions FIRMAMENT-DATAFLOW, FIRMAMENT-AUTH).

**Zodiac — remote RAG companion.**
A backend/remote companion to Astrographer. It is a graphical RAG engine
integrated with web crawlers that can reply to Astrographer queries with
pre-graphed and vector-embedded data. It supplies the non-local information
(dependency packages, current web data) that a purely local Astrographer
cannot. Zodiac is a substantive data-producing service (a remote RAG engine),
not a pure connector; it is additive and remote, so it sits in this layer, but
its contract is that of a remote application.

## 5. MCP-GUI parity across integrations

Constraint D4 applies to **every integration**, not just single-tool features.
For each directed edge in §3.2, both the human-facing GUI and the optionally
exposable MCP endpoint must expose the same design features.

**The security-configuration carve-out.** Security configuration features are
**blocked from MCP access** and are GUI-only. This carve-out applies to, at
minimum: Firmament bridge authentication/authorization, Augur broker
credentials, and any TLS/secret management. These are the one class of feature
that is deliberately not MCP-exposed.

**Per-integration parity expectations:**

| Integration | GUI surface | MCP surface | Carve-out |
| --- | --- | --- | --- |
| Zodiac→Astrographer | Query builder, crawl triggers, result review | Query/crawl MCP tools (present-and-refused when the AI level denies: `AiLevelDenied`) | Crawler auth config (GUI-only); **AI tooling config** — the level, `approvalRequired`, `tierCeiling`, the tier→model mapping, the per-tool override and the audit view (operator-only, `UDG-L17`; 2026-12-29) |
| Astrographer→Astral | Publish/push UI, wiki page management | Publish MCP tool | — |
| Astral→Firmament | Bridge status, static-address management | Bridge status MCP tool | Bridge credentials (GUI-only) |
| Emerald→Astral | Page export/manage UI | Export/manage MCP tools | — |
| Augur (all) | Event bus dashboard, broker config | Publish/subscribe MCP tools | Broker credentials (GUI-only) |
| Solomon↔{Zodiac,Astral,Astrographer} | Peer network UI, search UI | Search MCP tool | Peer auth (GUI-only) |
| Provident-DSL/Cordis | Framework config | — (framework substrate, not user-facing) | — |
| Provident-Editable↔SSR | contentEditable round-trip | Graph parse/render MCP tools | — |

**D4 scope note for framework-substrate features:** Provident-DSL/Cordis are
framework substrate, not user-facing applications, so D4's "design features
reachable through a GUI" does not apply to them directly. Their features are
exposed through the consuming application's GUI + MCP surfaces (e.g. an app
that uses DSL guardrailing exposes that capability through its own surfaces).
This is out of scope for a standalone D4 check on the substrate itself.

**Rule:** any integration feature that is not a security-configuration feature
MUST be reachable through both surfaces. A feature reachable only through the
GUI, or only through MCP, is a D4 violation and a review finding.

**AI-tooling parity note (from `UNIFIED-DESIGN-GUIDE-001`, 2026-12-28).** The rule above is qualified for AI features by `docs/specs/unified-design-guide.md` §4.2.7 and the amended `D4-CARVEOUT-SCOPE`: an app's **AI capability level** (`ai-disabled < non-generative-only < support-only < full`), its `approvalRequired` flag, the tier ceiling, the tier→model mapping and the operator audit view are **GUI-only** (not settable — and not readable — over MCP); the **review decision** (approve / revise / reject) is GUI-only while the review **state** is MCP-readable per `reviewId`; model-provider credentials and endpoints are GUI-only. Because of that, at `ai-disabled` no AI-backed tool is reachable on either surface, and at `non-generative-only` no **generative** AI-backed tool is reachable while embedding/decision tooling stays reachable on both — a **narrowing of D4 for AI features only** and never for the rest: every non-AI feature remains reachable through both surfaces. A tool below its `minLevel` refuses **`AiLevelDenied`** identically on both surfaces (present-and-refused, never delisted from `tools/list`). Per-integration expectations in the table above are unchanged otherwise.

**Shared-module note (from `MODEL-CATALOG-001`, 2026-12-28).** This matrix is **per app**; **a module is not an app**. `@auspicion/provident-model-catalog` (PROPOSED — a generic Provident module, provisioned at build time into a consuming app's `modulesDir`) therefore has **no row above**, and is neither AMEND, EXEMPT nor DEFERRED: it is a dependency the apps that choose to read **MAY** adopt. **The D4 carve-out scope is not re-enumerated here — cite `D4-CARVEOUT-SCOPE` as amended and `docs/specs/unified-design-guide.md` §4.2.8 (`UDG-L17`)**, which now carries the catalog bundle, the credential alias map, each alias's seal state, the vault store configuration and the per-tool default override **in** the carve-out and the catalog's allowed content **out** of it (MCP-readable read-only, never MCP-settable). The parity rule above is qualified for AI features by the AI-tooling parity note (unchanged); the catalog adds no new parity exception. A missing or disabled catalog **degrades** to `ModelTierUnavailable` and is never a boot failure (`UDG-L18`), so no app is required to adopt it — **Runestone is the first consumer**, Emerald second. Parity expectations in the table above are unchanged.

## 6. Event/data flow examples

### 6.1 Dependency-package wiki flow (full cross-layer)

1. **Zodiac** crawls a dependency package (non-local info) and pre-graphs +
   vector-embeds the data.
2. Zodiac replies to an **Astrographer** query with the graphed/embedded data
   (mechanism: MCP/AUGUR).
3. **Astrographer** pushes the resulting documentation as a Provident graph to
   **Astral** for automatic wiki hosting and publishing (mechanism: GRAPH).
4. **Emerald** connects to the Astral instance and edits the published page
   (mechanism: GRAPH/MCP).
5. **Augur** propagates the change event to all subscribed tools (mechanism:
   AUGUR).
6. **Solomon** indexes the updated page for cross-instance search (mechanism:
   SOLOMON).

### 6.2 Local wiki gains a public address

1. **Astral** runs locally on the intranet (D2).
2. **Astral** connects to a **Firmament** remote to gain a static web address
   linking to the running local host (mechanism: BRIDGE).
3. The bridge is authenticated via GUI-only security configuration (D4
   carve-out).
4. Remote users reach the local wiki through the Firmament-provided address.
   The tunnel/address-proxy model preserves the D2 local-first guarantee
   (resolved, decision FIRMAMENT-DATAFLOW).

### 6.3 Cross-instance search

1. Two **Astrographer** instances and one **Astral** instance join the
   **Solomon** peer network.
2. A user searches from one instance; **Solomon** links and searches across all
   three (mechanism: SOLOMON).
3. Results are returned to the originating instance's GUI and MCP surfaces.

### 6.4 Outside-service event integration

1. An outside service (e.g. an existing Kafka-based system) wants to emit
   events into the suite.
2. **Augur** is configured as the translation layer, mapping the outside
   broker's events into suite-native events (mechanism: AUGUR).
3. Subscribed suite tools react automatically; the outside service can also
   receive suite events through the same translation.

## 7. Open questions / gaps

**The canonical, single-source-of-truth list lives in `docs/pending.md`**
(reconciled across this matrix and `docs/architecture-overview.md` §8). The
2026-08-31 Q&A resolved items #1, #3, #4, #5, #6, #8 and the second Q&A
resolved the enterprise-broker mapping (BROKER-MAPPING), the graph-push format
(GRAPH-PUSH-FORMAT), and the D4 carve-out scope (D4-CARVEOUT-SCOPE). The
remaining open items (see `docs/pending.md` for details):

1. **Exact MCP surface per tool.** The per-integration MCP tool set is not yet
   enumerated (decision MCP-SURFACE-DEFERRED). Each tool needs a spec listing
   its MCP tools and their signatures before D4 parity can be verified.
2. **Alchemist plugin-format contract.** The exact format of a Cordis plugin
   stored in the Alchemist repository (manifest schema, versioning, dependency
   resolution) is unspecified; it must be compatible with Provident-Cordis and
   installable by apps + Astral-hosted web apps.
3. **Mystery crosslink resolution.** How Mystery maps a post topic to an
   information reference (Astrographer documentation, Astral pages) — the topic
   → reference resolution and the reference embed format — is unspecified.
4. **Horoscope data-source model.** How Horoscope configures and collates data
   from other apps/services (which sources, what query/event surface, the
   dashboard widget model) is unspecified.
