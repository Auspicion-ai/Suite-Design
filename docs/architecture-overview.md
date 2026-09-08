# Auspicion Suite — Top-Level Architecture Overview

- **Status:** DRAFT — initial top-level architecture capture, 2026-08-31. This is
  the first capture of the suite's top-level architecture; it is the canonical
  reference for the component registry, the layering, and the cross-cutting
  principles. It is a documentation deliverable only — no code, no tests.
- **Companion docs:** the full cross-tool integration matrix lives in
  `docs/integration-matrix.md`; open top-level questions feed `docs/pending.md`;
  the four design constraints are recorded as ACTIVE decisions in
  `docs/decisions.md` (D1–D4). Per-concern behavior contracts live in
  `docs/specs/*.md` (compile-horizon-review format: status / what the proposal
  asks / feasibility verdict / gaps + costs-benefits).

---

## 1. Status

**DRAFT — initial top-level architecture capture, 2026-08-31.**

This document is the first pass at the suite's top-level architecture. It
captures the constitution (the four design constraints), the component
registry (every tool with its folder, status, description, and planned
integrations), the architectural layering, the cross-cutting principles, the
key integration flows, and the open top-level questions. It is expected to be
revised as the suite evolves; each revision updates this Status block.

---

## 2. Purpose & scope

**What this repo IS:** the top-level architectural plans for the Auspicion
Suite — a collective, interoperable business service aimed primarily at
small-to-medium businesses and independent developers, especially those with
data residency/control requirements or concerns. This repo maintains the
shared design constraints, the component registry, the cross-tool integration
matrix, the interconnection design, and the per-concern behavior contracts
(`docs/specs/*.md`) that each tool's own repo must honor.

**What this repo is NOT:** it does NOT hold the source of any individual tool.
Each tool lives in its own adjacent folder under
`/media/ryanr/Shared Files1/Projects/` (see §4 Component Registry for the
folder map). This repo is the coordination point — the place where the
interoperability contract between the tools is defined and reviewed — not the
implementation home of any single tool.

---

## 3. The four design constraints (the project's constitution)

These are the non-negotiable architectural constraints that every tool in the
suite must satisfy. They are recorded as ACTIVE decisions in
`docs/decisions.md` (D1–D4) and are the lens through which every proposal is
reviewed.

### D1 — Open-source first (AGPL-3.0)

**Constraint:** tools are provided freely under an open-source license
(currently bound to AGPL-3.0). The business product is a managed service for
integration of tools outside the user's self-hosting capabilities, and/or
support contracts for internal deployments.

**Rationale:** the suite's value is in the *interoperability*, not in the
individual tools. Open-sourcing the tools builds trust, lowers the barrier to
adoption, and lets the business product be the managed integration/support
layer rather than a license gate.

### D2 — "If it can be local, it should be local"

**Constraint:** distrust of cloud services is at an all-time high and many
businesses outright cannot rely on cloud services due to strict data privacy
concerns (e.g. HIPAA). Designing for local-first and/or intranet-internal
deployment addresses these needs.

**Rationale:** local-first/intranet deployment is a first-class deployment
target, not an afterthought. Every tool must be able to run without a cloud
dependency, so that data-residency-sensitive users (e.g. HIPAA-bound
businesses) can use the suite fully self-hosted.

**Clarification (D2-CLARIFICATION, 2026-08-31):** "If it can be local, it
should be local" does NOT preclude optional remote/cloud/as-a-service features.
It is a statement that user choice between cloud and local should be provided
wherever possible, and remote-only features should only be present if the
design case requires them for maximal utility — not SaaSed for the sake of
SaaSing.

### D3 — Interconnection as the selling point

**Constraint:** each tool should both gain and provide additional utility when
combined with at least one and preferably multiple other tools, ultimately
requiring the user to either set up all components personally (time-consuming;
requires infrastructure like a VPS) or pay for the managed service for maximum
utility. **Integrations**, not an arbitrary paywall — connections should be a
natural part of feature crossover.

**Rationale:** the suite's moat is the *network effect* of its integrations.
The managed service is the "pay for maximum utility" option for users who do
not want to self-host the full stack; the integrations are the natural reason
to want it, not a paywalled feature.

### D4 — MCP-GUI feature parity

**Constraint:** outside of security configuration features (blocked from MCP
access), all design features should have access through both the human-facing
user interface and optionally exposable MCP endpoints. This supports the
maximum number of users without making judgements of anyone's experience or
preference for AI use.

**Rationale:** the suite must serve both GUI-first and AI/MCP-first users
equally. The only carve-out is security configuration, which is deliberately
blocked from MCP access (see §6).

---

## 4. Component registry

Every tool in the suite, grouped by status. Folder paths are relative to
`/media/ryanr/Shared Files1/Projects/`.

### 4.1 EXISTING

| Name | Folder | Status | One-line description | Key planned integrations |
| --- | --- | --- | --- | --- |
| **Provident-SSR** | `Preempt-Providence` | EXISTING | Zero-dependency, graph-based JS rendering engine with server-side html and markdown (for agent use) adapters. | Foundation for every Provident-based tool; the graph model that Provident-Editable, Provident-Electron, Provident-DSL, and Provident-Cordis build on. |
| **Provident-Editable** | `Provident-Editable` | EXISTING | Extension to Provident-SSR supporting html parse back into a Provident graph, primarily for supporting `contentEditable` elements. | Feeds the editing write-back path of Astrographer (rich-text HTML → Provident tree → structural diff). |
| **Provident-Electron** | `Provident-Electron` | EXISTING | Foundation template for Electron apps using a Provident UI. | All below projects are currently planned to use this template as base. |

### 4.2 IN DEVELOPMENT

| Name | Folder | Status | One-line description | Key planned integrations |
| --- | --- | --- | --- | --- |
| **Astrographer** | `Astrographer` | IN DEVELOPMENT | Graphical RAG engine integrated with a document store/wiki app; cross-links or shares data embeds directly between documents so overall documentation consistency can be enforced. | Zodiac feeds in documentation about dependency packages or similar related non-local-available information; Astral receives documentation as Provident graphs for simple and automatic wiki hosting and publishing. |
| **Incanter** | `Incanter` | IN DEVELOPMENT | Prototype Graph-RAG + keywording engine (Rust, spring-tension dynamic chunking) that Astrographer consumes over its HTTP/REST + SSE API — likely not the final version. | Astrographer (the production engine it prototypes for; consumed over HTTP, not a Provident graph push). |
| **Solomon Protocol** | `Solomon-Protocol` | IN DEVELOPMENT | Decentralized peer network building and search algorithm that can link and search across Zodiac, Astral, and Astrographer instances. | Cross-instance search across Zodiac, Astral, and Astrographer. |

### 4.3 PLANNED

| Name | Folder | Status | One-line description | Key planned integrations |
| --- | --- | --- | --- | --- |
| **Provident-DSL** | (planned) | PLANNED | Package extension of Provident-SSR that adds DSL support for handler guardrailing. | Provident-SSR (base); Provident-Cordis (built on top of it). |
| **Provident-Cordis** | (planned) | PLANNED | Extension built on Provident-DSL that makes the overall framework compliant with the Cordis meta-framework specifications for maximal idempotency and modifiability. | Provident-DSL (base); mandatory prerequisite for Emerald's self-customization feature. |
| **Astral** | (planned) | PLANNED | A locally-runnable webhost for internal network use. | Other suite apps push updates or new pages to the webhost; Emerald is its design studio; connects to a Firmament remote to gain a static web address linking to the running host. |
| **Augur** | (planned) | PLANNED | Lightweight, configurable event broker for data transmission and coordination between services; out-of-the-box compatible with the suite for automatic event propagation, and a translation layer for outside services to provide/receive events. | The event backbone of the suite; translation layer for external brokers (e.g. kafka) and outside services. |
| **Emerald** | (planned) | PLANNED | A web development app for building webpages and apps in the Provident framework. | Connects to an existing Astral instance to export/manage pages; customizes or builds plugins for an existing Auspicion app, including itself (Cordis implementation is mandatory before that last feature). |
| **Firmament** | (planned) | PLANNED | Primarily backend/remote tool used to create a secure bridge to local instances of other services such as Astral and Astrographer. | Secure bridge to local Astral and Astrographer instances; gives Astral a static web address. |
| **Zodiac** | (planned) | PLANNED | Backend/remote companion to Astrographer; a graphical RAG engine integrated with web crawlers that replies to queries from Astrographer with pre-graphed and vector-embedded data. | Astrographer (query replies); Solomon (cross-instance search). |
| **Alchemist** | (planned) | PLANNED | A searchable repository backend for Provident-Cordis plugins, for use in other applications and Astral-hosted web apps. | Provident-Cordis (plugin registry); Emerald (publish built plugins); Astral (plugins for Astral-hosted web apps); Solomon (cross-repository search). |
| **Mystery** | (planned) | PLANNED | A message board application that can crosslink information references from other apps based on post topic (e.g. linking the relevant web-app documentation during a debug thread). | Astrographer (crosslink documentation by topic); Astral (crosslink web pages); Augur (message-board events); Solomon (cross-instance message search). |
| **Horoscope** | (planned) | PLANNED | A configurable dashboard app collating information from other apps and services for central management. | Augur (collates events from all tools); Astral, Astrographer, and other suite tools (collated data sources); MCP (dashboard queries). |
| **Familiar** | (planned) | PLANNED | A "smart assistant" agent harness for organization, knowledge, communication, and research tasks. Standalone assistant core (conversation, task state, memory) + orchestration of the suite's tools via MCP/events. | Astrographer (knowledge retrieval + document creation); Horoscope (task management via Augur-event-driven TODO detection); Zodiac (research, routed through Astrographer); Augur (event backbone); Solomon (cross-instance search, contract change). Deferred: Mystery (F3), Firmament (F8). Dropped: Alchemist (F9). |

---

## 5. Architectural layering

The tools stack in three layers. Dependency direction is strictly downward:
each layer may depend on the layers below it, and tools within a layer may
depend on each other, but no tool depends on a tool in a higher layer.

### 5.1 Layer 1 — The Provident foundation

The rendering/graph foundation that every UI-bearing tool is built on.

- **Provident-SSR** — the graph-based rendering engine (the base of the
  foundation).
- **Provident-Editable** — html-parse-back extension (for `contentEditable`).
- **Provident-Electron** — the Electron app template (the base for all
  below projects).
- **Provident-DSL** (planned) — DSL support for handler guardrailing.
- **Provident-Cordis** (planned) — Cordis meta-framework compliance for
  maximal idempotency and modifiability.

**Dependency direction:** Provident-DSL extends Provident-SSR; Provident-Cordis
extends Provident-DSL. Provident-Editable and Provident-Electron extend
Provident-SSR. Everything in the application layer (Layer 2) is built on this
foundation.

### 5.2 Layer 2 — The local-first application layer

The user-facing, locally-runnable applications.

- **Astrographer** — the graphical RAG engine + document store/wiki app.
- **Incanter** — the prototype Rust Graph-RAG engine (HTTP/REST + SSE API) that
  Astrographer consumes; likely not the final engine.
- **Astral** (planned) — the locally-runnable webhost for internal networks.
- **Emerald** (planned) — the web development app for building Provident
  pages/apps.
- **Mystery** (planned) — the message board application that crosslinks
  information references from other apps by post topic.
- **Horoscope** (planned) — the configurable dashboard app collating
  information from other apps and services for central management. Horoscope is
  an application whose value is realized through the interconnection layer (it
  collates via Augur), but its core is a user-facing dashboard (D2 local-first).
- **Familiar** (planned) — the "smart assistant" agent harness for organization,
  knowledge, communication, and research tasks. Familiar is an application
  whose value is realized through the interconnection layer (it orchestrates
  the suite's tools via MCP/events), but its core is a standalone assistant
  (conversation, task state, memory) that works local-first (D2). Familiar
  never executes tasks itself — agent-execution is delegated to Horoscope
  (decision FAMILIAR-AGENT-EXECUTION-OWNERSHIP).

**Dependency direction:** these applications are built on the Provident
foundation (Layer 1). They are local-first by default (D2). They use the
interconnection layer (Layer 3) to talk to each other and to remote services.

### 5.3 Layer 3 — The interconnection layer

The cross-cutting services that connect applications to each other and to the
outside world, plus the remote/backend services that extend a local instance's
reach. This layer is a mix of **connectors** (Augur, Firmament, Solomon) and
**remote/backend services** (Zodiac) — the common trait is that they are
additive utilities, never required for a tool's core local function (D2).

- **Augur** (planned) — the event broker / translation layer (the event
  backbone).
- **Solomon Protocol** — the decentralized peer-network search algorithm
  (cross-instance search).
- **Firmament** (planned) — the secure bridge to local instances (remote
  access).
- **Zodiac** (planned) — the backend/remote RAG companion to Astrographer
  (web-crawled, pre-graphed, vector-embedded data). Zodiac is a substantive
  data-producing service (a remote RAG engine), not a pure connector; it sits
  in this layer because it is remote/backend and additive, but its contract is
  that of a remote application, not a transport.
- **Alchemist** (planned) — the searchable repository backend for
  Provident-Cordis plugins. It is a shared backend service (a plugin registry)
  that applications and Astral-hosted web apps consume; it sits in this layer
  because it is a shared, additive backend, not a user-facing application.

**Dependency direction:** the interconnection layer depends on the application
layer's data models (it connects applications), but applications do NOT depend
on the interconnection layer for their core local function — interconnection is
an additive utility (D3). This keeps the local-first guarantee (D2) intact: a
tool works standalone and gains utility when connected.

### 5.4 Dependency-direction summary

```
Layer 3  Interconnection   Augur · Solomon · Firmament · Zodiac · Alchemist
Layer 2  Applications      Astrographer · Incanter · Astral · Emerald · Mystery · Horoscope
Layer 1  Foundation        Provident-SSR · -Editable · -Electron · -DSL · -Cordis
```

Dependencies flow downward only. Layer 1 has no dependencies on Layers 2–3.
Layer 2 depends on Layer 1. Layer 3 depends on Layer 2's data models. This
ordering preserves the local-first guarantee and keeps interconnection an
additive, opt-in utility.

---

## 6. Cross-cutting principles

These principles apply to every tool in the suite, regardless of layer.

### 6.1 Local-first (D2)

Every tool must be able to run fully self-hosted (local and/or intranet) with
no cloud dependency. This is a first-class deployment target, not an
afterthought. The interconnection layer is additive — a tool works standalone
and gains utility when connected.

### 6.2 MCP-GUI feature parity (D4)

Every design feature must be reachable through BOTH the human-facing GUI and
optionally exposable MCP endpoints. The single carve-out: **security
configuration features are blocked from MCP access.** Security configuration
is deliberately GUI-only; everything else is exposed through both surfaces.
This supports the maximum number of users without judging anyone's experience
or preference for AI use.

### 6.3 Open-source first (D1)

Tools are AGPL-3.0. The business product is the managed service (integration of
tools outside the user's self-hosting capabilities) and/or support contracts
for internal deployments.

### 6.4 Interconnection-as-upsell (D3)

Integrations, not an arbitrary paywall. Each tool gains and provides utility
when combined with other tools. The managed service is the "pay for maximum
utility" option for users who do not want to self-host the full stack; the
integrations are the natural reason to want it.

---

## 7. Integration summary

The key integration flows that make the suite more than the sum of its parts.
This summary is **non-exhaustive** — it highlights the flagship flows; the
complete directed edge list (including Incanter→Astrographer, Editable↔SSR,
DSL/Cordis, Firmament→Astrographer, and the outside-service↔Augur translation
surface) is in `docs/integration-matrix.md`.

- **Zodiac → Astrographer:** Zodiac (backend/remote, web-crawled, pre-graphed,
  vector-embedded data) replies to queries from Astrographer with data about
  dependency packages or similar related non-local-available information. This
  gives Astrographer access to information that cannot be local, without
  compromising its local-first core.
- **Astrographer → Astral:** Astral receives documentation as Provident graphs
  for simple and automatic wiki hosting and publishing. Astrographer's
  documents become Astral-hosted pages.
- **Emerald → Astral:** Emerald connects to an existing Astral instance to
  export new pages or manage existing ones. Emerald is Astral's design studio.
- **Astral → Firmament:** Astral connects to a Firmament remote to gain a static
  web address that can link to the running (local) host — a secure bridge from
  the outside world to a local instance.
- **Augur as the event backbone:** Augur is the lightweight, configurable event
  broker for data transmission and coordination between services. It is
  out-of-the-box compatible with the suite for automatic event propagation, and
  acts as a translation layer for outside services (and enterprise brokers such
  as kafka) to provide and receive events into the system.
- **Solomon as the cross-instance search:** Solomon Protocol is the
  decentralized peer-network building and search algorithm that can link and
  search across Zodiac, Astral, and Astrographer instances — cross-instance
  search across the suite.

---

## 8. Open questions / gaps

Top-level architecture questions that need resolution. **The canonical,
single-source-of-truth list lives in `docs/pending.md`** (reconciled across
this overview and `docs/integration-matrix.md`). The 2026-08-31 Q&A resolved
the Augur↔Solomon boundary, Firmament auth/data-flow, the managed-service
boundary, Incanter's disposition, the Emerald/Cordis gate, and Solomon trust
(recorded as ACTIVE decisions in `docs/decisions.md`). The remaining headline
items:

1. **The exact MCP surface per tool.** D4 requires MCP-GUI parity (minus
   security configuration) for every tool, but the specific MCP endpoint set
   per tool is not yet enumerated. Each tool's `docs/specs/*.md` must pin its
   MCP surface.
2. **The security-configuration carve-out scope.** D4 blocks security
   configuration from MCP access, but the precise set of "security
   configuration features" is not yet enumerated per tool (the matrix §5 gives
   a minimum set: Firmament auth, Augur broker creds, TLS/secret management).
3. **The enterprise-broker mapping.** The exact mapping between Augur events
   and outside brokers (Kafka topics/partitions, etc.) is unspecified.
4. **The graph-push format.** The Provident graph push format between
   Astrographer/Astral/Emerald must be pinned (schema version, idempotency
   guarantees — relevant to Cordis).

See `docs/pending.md` for the full reconciled list.
