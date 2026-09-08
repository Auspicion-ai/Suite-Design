# Augur — Per-Component Behavior Contract

- **Document ID**: `AUGUR-SPEC-001`
- **Component**: Augur (PLANNED) — lightweight, configurable event broker
- **Status**: DRAFT — per-component contract, 2026-08-31
- **Related docs**: `docs/architecture-overview.md` (§4.3 registry, §5.3 Layer 3,
  §6 cross-cutting, §7 integration summary, §8 open questions);
  `docs/integration-matrix.md` (§3.2 edges #5/#6/#19/#20, §4.2 interconnection
  layers, §5 MCP-GUI parity, §6.4 outside-service flow, §7 open questions);
  `docs/decisions.md` (D1–D4, AUGUR-SOLOMON-BOUNDARY, BROKER-MAPPING,
  D4-CARVEOUT-SCOPE);
  `docs/pending.md` (open item #2).

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Augur is a **PLANNED** component (registry §4.3; matrix §3.1). This contract is
the top-level behavior contract that the Augur project's own repo must honor.
It is a documentation deliverable only — no code, no tests. It pins the event
model, the suite-native event format, the translation layer, the local-first
deployment, and the MCP surface, and it enumerates every documented fail-state
so a TestWriter can derive all states and fail-states from it.

One item remains OPEN and blocks finalization; this contract pins a **provisional
shape** for it and flags it (see §7): the exact MCP surface (pending #2). The
enterprise-broker mapping (pending #7) and the D4 security carve-out scope
(pending #10) are RESOLVED (decisions BROKER-MAPPING and D4-CARVEOUT-SCOPE).

---

## 2. What the proposal asks

Augur is a **lightweight, configurable event broker** used for data transmission
and coordination between different services. Its design goals, per the registry
(§4.3) and the integration summary (architecture-overview §7):

1. **Out-of-the-box suite compatibility.** Augur is the default coordination
   fabric of the suite: every suite tool publishes and consumes events through
   Augur for automatic event propagation (matrix §4.2). It must work with the
   rest of the suite with zero bespoke per-tool configuration.
2. **Translation layer for outside services.** Augur acts as a translation layer
   so outside services (e.g. an existing Kafka-based system) can provide and
   receive events into the system **without adopting suite-native formats**
   (matrix §4.2, §6.4). Large organizations may already run an enterprise-scale
   broker (e.g. Kafka); Augur must be **configurable to work with such brokers**.
3. **Lightweight and configurable.** It is a lightweight broker, not an
   enterprise-scale system; it is configurable to bridge to enterprise brokers
   rather than replacing them.
4. **Local-first (D2).** Augur is primarily LOCAL (decision
   AUGUR-SOLOMON-BOUNDARY): it integrates outside apps into the ecosystem and
   pushes events from one app to another. It must run fully self-hosted with no
   cloud dependency.
5. **MCP-GUI parity (D4).** All non-security design features must be reachable
   through both the GUI and optionally exposable MCP endpoints. Broker
   credentials are a security-configuration carve-out and are GUI-only.

**Scope boundary (decision AUGUR-SOLOMON-BOUNDARY, 2026-08-31):** Augur is
local event transport; Solomon is strictly remote-facing discovery/search. They
are **independent** — neither requires the other — and Augur is a **possible
interface point** for Solomon (matrix §3.2 #20). Augur does NOT implement
cross-instance peer discovery or search; that is Solomon's contract.

---

## 3. Feasibility verdict

**FEASIBLE — with one open item that must be resolved before finalization.**

Given the current state (PLANNED, no source), the broker's core contract is
feasible and low-risk:

- **Event model + suite-native format (§4.1–§4.2):** a lightweight
  publish/subscribe broker with a versioned JSON event envelope is a
  well-understood, low-risk design. No feasibility blocker.
- **Local-first (D2, §4.4):** a self-hosted broker with no cloud dependency is
  straightforward and consistent with the suite's local-first constitution.
- **Translation layer (§4.3):** the *concept* is feasible, and the **exact
  enterprise-broker mapping is RESOLVED (decision BROKER-MAPPING)** — topic-per-
  channel mapping, with Augur as the configurable translation boundary. The
  mapping shape is pinned in §4.3.2.
- **MCP surface (§4.5):** feasible, but the **exact MCP tool set is an OPEN
  question (pending #2)**. A provisional set is enumerated here (§4.5) and
  flagged; D4 parity cannot be verified until it is pinned.
- **D4 security carve-out (§4.5.3):** the **precise carve-out scope is RESOLVED
  (decision D4-CARVEOUT-SCOPE)** — the minimum set (broker credentials) is
  pinned here.

**Verdict:** the contract is **provisionally finalizable** — a TestWriter can
derive states and fail-states from the pinned shapes — but the flagged MCP item
(§7) must be resolved before the contract is marked final. No feasibility
blocker prevents Augur from being built; the open item is a design-completion
gap, not a feasibility failure.

---

## 4. Behavior contract

### 4.1 Event model

Augur is a **publish/subscribe** broker. The unit of transmission is an
**event**. The model has four concepts:

- **Event** — a single immutable message published to a channel.
- **Channel** (a.k.a. topic) — a named, ordered stream of events. Channels are
  the unit of subscription.
- **Publisher** — any authenticated client that emits events to a channel.
- **Subscriber** — any authenticated client that receives events from a channel.

**Channel naming.** Channels are hierarchical, dot-separated namespaces, e.g.
`astrographer.document.updated`. The first segment is the **source tool id**
(see §4.2.1). Channel names MUST match `^[a-z0-9]+(\.[a-z0-9]+)*$` (lowercase
alphanumeric segments separated by single dots). A channel name that violates
this pattern is a **malformed-channel** fail-state (§6.3).

**Delivery semantics.** Augur provides **at-least-once** delivery per
subscriber: an event is delivered to each subscriber at least once. A subscriber
that acknowledges receipt advances the channel's per-subscriber cursor; a
subscriber that does not acknowledge within the delivery window is retried
(§6.2). Augur does NOT provide exactly-once delivery; consumers MUST be
idempotent (see §4.2.4).

**Ordering.** Within a single channel, events are ordered by publish sequence
number. A subscriber that reads sequentially observes events in publish order.
Cross-channel ordering is NOT guaranteed.

**Retention.** Events are retained on the channel for a configurable retention
window (default: 7 days) and are replayable by a new subscriber from the
channel's retained head. Events older than the retention window are purged and
are NOT replayable (a **retention-expired** fail-state, §6.2).

### 4.2 Suite-native event format

Every event published by a suite tool (or translated into the suite by the
translation layer, §4.3) MUST conform to the suite-native envelope. This is the
canonical format that all suite tools emit and consume.

#### 4.2.1 Envelope fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `spec_version` | string | yes | Suite-native event schema version. Current: `"1.0"`. |
| `event_id` | string (UUIDv4) | yes | Globally unique event identifier. Used for idempotency (§4.2.4). |
| `source` | string | yes | Source tool id (see below). |
| `channel` | string | yes | The channel the event was published to (must match the publish target). |
| `type` | string | yes | Event type within the source's namespace, e.g. `document.updated`. |
| `timestamp` | string (ISO-8601 UTC) | yes | Publish time. |
| `correlation_id` | string (UUIDv4) | no | Links related events across channels/tools (e.g. a request/response pair). |
| `payload` | object | yes | The tool-specific event body. Schema is per `type`; see §4.2.3. |
| `schema_version` | string | no | Version of the `payload` schema for the given `type`. Defaults to `"1"`. |

**Source tool id.** The `source` field MUST be one of the suite's registered
tool ids: `provident-ssr`, `provident-editable`, `provident-electron`,
`astrographer`, `incanter`, `solomon`, `provident-dsl`, `provident-cordis`,
`astral`, `augur`, `emerald`, `firmament`, `zodiac`. An event with an
unregistered `source` is a **malformed-event** fail-state (§6.3).

#### 4.2.2 Envelope example

```json
{
  "spec_version": "1.0",
  "event_id": "3f2a1c9e-8b4d-4f6a-9c1e-2d3b4a5c6d7e",
  "source": "astrographer",
  "channel": "astrographer.document.updated",
  "type": "document.updated",
  "timestamp": "2026-08-31T12:00:00Z",
  "correlation_id": "7a1b2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d",
  "payload": { "doc_id": "doc_001", "revision": 3 },
  "schema_version": "1"
}
```

#### 4.2.3 Payload schema

The `payload` object's schema is owned by the **source tool** and is versioned
per `type` via `schema_version`. Augur does NOT validate payload contents beyond
requiring `payload` to be a JSON object (a non-object `payload` is a
**malformed-event** fail-state, §6.3). Payload schema conformance is the source
tool's contract, not Augur's. Each tool's own `docs/specs/*.md` pins its payload
schemas.

#### 4.2.4 Idempotency

Because delivery is at-least-once (§4.1), consumers MUST be idempotent with
respect to `event_id`: processing the same `event_id` twice MUST produce the
same observable result as processing it once. Augur itself deduplicates
**retained** events by `event_id` (a duplicate publish of an identical
`event_id` within the retention window is a no-op, not a new event). A publisher
that reuses an `event_id` for a **different** event is a **malformed-event**
fail-state (§6.3).

### 4.3 Translation layer

The translation layer maps events between the suite-native format (§4.2) and
outside brokers/services. It is the mechanism for edge #19 (Outside service ↔
Augur). It has two directions:

- **Inbound (outside → suite):** an outside broker's event is mapped to a
  suite-native event and published to a suite channel.
- **Outbound (suite → outside):** a suite-native event is mapped to the outside
  broker's format and emitted to the outside broker.

#### 4.3.1 Translation configuration

Each translation mapping is a **connector** — a named, configured mapping
between an outside broker endpoint and a suite channel. A connector has:

- `connector_id` — unique connector name.
- `direction` — `inbound` | `outbound` | `bidirectional`.
- `broker_type` — the outside broker protocol (e.g. `kafka`).
- `broker_endpoint` — the outside broker address.
- `channel` — the suite channel bound to this connector.
- `mapping` — the field-level mapping between the outside event and the
  suite-native envelope (see §4.3.2).
- `credentials_ref` — a reference to stored broker credentials (see §4.5.3).

Connector configuration is a **security-adjacent** operation: it references
broker credentials. Creating/editing a connector is available in the GUI; the
credential fields are GUI-only (D4 carve-out, §4.5.3).

#### 4.3.2 Mapping shape (RESOLVED — decision BROKER-MAPPING)

The enterprise-broker mapping is **RESOLVED (decision BROKER-MAPPING)**: Augur
maps each suite-native channel to a broker topic (or partition set) on outside
brokers (e.g. Kafka), and Augur is the configurable translation boundary —
outside services provide/receive suite-native events without adopting suite
formats. The mapping shape:

- **Channel ↔ topic:** a suite channel maps to an outside broker topic of the
  same name (for brokers with topics, e.g. Kafka). For brokers without topics,
  the channel name is carried in the event envelope.
- **Envelope field mapping:** the suite-native envelope fields (§4.2.1) map to
  the outside broker's event fields by name where the broker supports arbitrary
  fields; where it does not, the entire suite-native envelope is carried as the
  broker event's payload and the broker's native routing field (e.g. Kafka
  `key`) is set to the suite `channel`.
- **Partitioning (Kafka):** the suite `correlation_id` (or, if absent,
  `source`) is the Kafka partition key. Partition count and replication are
  outside Augur's control (owned by the outside broker).
- **Delivery semantics:** the outside broker's native delivery semantics are
  preserved at the boundary; Augur does not upgrade an outside broker's
  at-most-once delivery to at-least-once. A translated event that fails to map
  (§6.4) is not delivered.

### 4.4 Local-first deployment (D2)

Augur MUST run fully self-hosted (local and/or intranet) with **no cloud
dependency** for its core function. This is a first-class deployment target, not
an afterthought (D2, architecture-overview §6.1).

- **Standalone operation:** Augur's core broker function (publish/subscribe,
  retention, translation) MUST work with no external service. A cloud dependency
  for core function is a review finding (D2).
- **Optional remote features:** per D2-CLARIFICATION, optional remote/cloud
  features are permitted only where the design case requires them for maximal
  utility. Augur's remote-facing role is limited to the translation layer
  (§4.3) and the optional Solomon interface point (§5.4); neither is required
  for core local function.
- **Intranet-internal:** Augur binds to a local/intranet address by default and
  MUST NOT require a public address. Exposing Augur to a public network is an
  explicit, GUI-only configuration choice (security-adjacent, §4.5.3).

### 4.5 MCP surface (D4)

D4 requires MCP-GUI feature parity: every non-security design feature MUST be
reachable through both the GUI and optionally exposable MCP endpoints. The
**exact MCP tool set is an OPEN question (pending #2)**; the following is the
**provisional** set this contract pins until #2 is resolved. It is flagged and
MUST be revisited when #2 lands.

#### 4.5.1 Provisional MCP tools (FLAGGED — pending #2)

| MCP tool | Signature (inputs → outputs) | GUI equivalent |
| --- | --- | --- |
| `augur_publish` | `(channel: string, type: string, payload: object, correlation_id?: string) → { event_id: string, channel: string, published: boolean }` | Event bus dashboard — publish |
| `augur_subscribe` | `(channel: string, filter?: { type?: string, source?: string }) → { subscription_id: string, channel: string, active: boolean }` | Event bus dashboard — subscribe |
| `augur_unsubscribe` | `(subscription_id: string) → { subscription_id: string, active: boolean }` | Event bus dashboard — unsubscribe |
| `augur_list_channels` | `() → { channels: Array<{ channel: string, event_count: number, last_event_at?: string }> }` | Event bus dashboard — channel list |
| `augur_get_event` | `(event_id: string) → { event: SuiteNativeEvent }` | Event bus dashboard — event detail |
| `augur_replay` | `(channel: string, since?: string) → { replayed: number, channel: string }` | Event bus dashboard — replay |

**Throw patterns (MCP):** each tool returns a structured error result (not a
throw) on fail-state, with an `error` field carrying the fail-state code from
§6. The MCP tool MUST NOT expose broker credentials or connector credential
fields (D4 carve-out, §4.5.3).

#### 4.5.2 GUI surface

The GUI provides an **event bus dashboard** with: channel list, event detail,
publish, subscribe/unsubscribe, replay, and **broker/connector configuration**
(including credentials). The dashboard is the GUI counterpart of every MCP tool
in §4.5.1.

#### 4.5.3 D4 security-configuration carve-out (RESOLVED — decision
D4-CARVEOUT-SCOPE)

The **precise carve-out scope is RESOLVED (decision D4-CARVEOUT-SCOPE)** — the
minimum set, per matrix §5 and architecture-overview §8, is pinned here:

- **Augur broker credentials** (the credentials used to connect to an outside
  broker via a connector, §4.3.1) are **GUI-only** and MUST NOT be exposed
  through MCP.
- **Connector credential fields** (`credentials_ref` resolution) are GUI-only.
- **Public-network exposure** of Augur (§4.4) is GUI-only.

Any feature in the carve-out that becomes MCP-exposed is a D4 violation and a
review finding.

---

## 5. Integration contract

Each of Augur's directed edges from the matrix (§3.2). Mechanism legend per
matrix §3.2: `AUGUR` = event on Augur; `SOLOMON` = Solomon peer search.

### 5.1 Edge #5 — Augur → (all tools) — event backbone

- **Direction:** Augur → all suite tools (fan-out/hub row).
- **Mechanism:** `AUGUR`.
- **Contract:** Augur delivers events on subscribed channels to every suite tool
  that subscribes. This is the automatic event propagation backbone.
- **Value:** automatic event propagation across the suite; a tool reacts to
  another tool's events without bespoke point-to-point wiring.
- **Per-tool edges:** the per-tool publish/subscribe edges are enumerated in
  each tool's own `docs/specs/*.md` (matrix §3.3 note). Augur's contract is the
  transport; the channel/type contract per tool is the tool's.

### 5.2 Edge #6 — (all tools) → Augur — event backbone

- **Direction:** all suite tools → Augur (fan-out/hub row).
- **Mechanism:** `AUGUR`.
- **Contract:** every suite tool publishes events through Augur for
  coordination. A tool publishes to its own source-namespaced channels
  (§4.1, §4.2.1).
- **Value:** coordination; a tool's state changes become events other tools can
  react to.

### 5.3 Edge #19 — Outside service ↔ Augur — translation layer

- **Direction:** bidirectional (outside service ↔ Augur).
- **Mechanism:** `AUGUR` (translation layer, §4.3).
- **Contract:** an outside service (e.g. an existing Kafka-based system) provides
  and receives suite-native events through Augur's translation layer **without
  adopting suite-native formats** (matrix §4.2, §6.4). The mapping is per-connector
  (§4.3.1) using the mapping shape (§4.3.2, decision BROKER-MAPPING).
- **Value:** lets outside systems participate in the suite's event fabric without
  rewriting them; the suite gains external event sources/sinks.

### 5.4 Edge #20 — Augur ↔ Solomon — boundary

- **Direction:** bidirectional (Augur ↔ Solomon), optional.
- **Mechanism:** `AUGUR` / `SOLOMON`.
- **Contract (decision AUGUR-SOLOMON-BOUNDARY):** Augur is local event transport;
  Solomon is remote-facing discovery/search. They are **independent** — neither
  requires the other. Augur is a **possible interface point** for Solomon: a
  Solomon peer may use Augur to receive local events that trigger cross-instance
  search, or to publish cross-instance results back into the local event fabric.
  This is optional and MUST NOT create a dependency of Augur on Solomon or of
  Solomon on Augur.
- **Value:** lets local events drive remote discovery without coupling the two
  systems.

---

## 6. Fail-states

Every documented fail-state. Each has a code, trigger, and observable behavior.
A TestWriter can derive a test per row.

### 6.1 Broker down

- **Code:** `BROKER_UNAVAILABLE`
- **Trigger:** Augur is not running, or a client cannot reach the broker
  (network/address failure).
- **Behavior:** publish and subscribe operations fail with `BROKER_UNAVAILABLE`.
  A publisher's event is NOT accepted (no buffering at the client). A subscriber
  does not receive events. The GUI dashboard shows the broker as down. MCP tools
  return an `error` with code `BROKER_UNAVAILABLE`.

### 6.2 Event delivery failure

- **Code:** `DELIVERY_FAILED`
- **Trigger:** a subscriber does not acknowledge an event within the delivery
  window (§4.1).
- **Behavior:** Augur retries delivery per its retry policy (configurable retry
  count, default 3, with backoff). After the retry budget is exhausted, the
  event is marked undelivered for that subscriber and the delivery is recorded as
  failed. The event remains retained (§4.1) and is replayable.
- **Code:** `RETENTION_EXPIRED`
- **Trigger:** a subscriber requests an event older than the retention window
  (§4.1).
- **Behavior:** the event is not available; replay from before the retained head
  fails with `RETENTION_EXPIRED`.

### 6.3 Malformed event / channel

- **Code:** `MALFORMED_EVENT`
- **Trigger:** an event violates the suite-native envelope (§4.2): missing
  required field, non-object `payload`, unregistered `source`, reused `event_id`
  for a different event, or `channel` not matching the publish target.
- **Behavior:** the event is rejected; it is NOT published. The publisher
  receives `MALFORMED_EVENT`.
- **Code:** `MALFORMED_CHANNEL`
- **Trigger:** a channel name violates the naming pattern (§4.1).
- **Behavior:** publish/subscribe to the malformed channel fails with
  `MALFORMED_CHANNEL`.

### 6.4 Translation failure

- **Code:** `TRANSLATION_FAILED`
- **Trigger:** a connector (§4.3.1) cannot map an outside event to the
  suite-native envelope (inbound), or a suite event to the outside broker's
  format (outbound), or the outside broker is unreachable.
- **Behavior:** the event is NOT delivered across the boundary. The failure is
  recorded on the connector. The GUI shows the connector as failed. MCP tools
  return `error` code `TRANSLATION_FAILED`. A translated event that fails to map
  is not delivered (§4.3.2).

### 6.5 Unauthorized publish/subscribe

- **Code:** `UNAUTHORIZED`
- **Trigger:** a client attempts to publish to, or subscribe to, a channel it is
  not authorized for.
- **Behavior:** the operation fails with `UNAUTHORIZED`. The event is NOT
  published; the subscription is NOT created. The attempt is logged (audit).

### 6.6 Unknown resource

- **Code:** `NOT_FOUND`
- **Trigger:** a client references a nonexistent `event_id`, `channel`,
  `subscription_id`, or `connector_id`.
- **Behavior:** the operation fails with `NOT_FOUND`.

### 6.7 Invalid input

- **Code:** `INVALID_ARGUMENT`
- **Trigger:** a client passes a malformed argument (e.g. a non-UUID `event_id`,
  an invalid `since` timestamp for replay, a non-object `payload`).
- **Behavior:** the operation fails with `INVALID_ARGUMENT`.

---

## 7. Gaps + costs-benefits

Three open questions block finalization. Each is flagged in the relevant section
above; this section records the cost/benefit of resolving each.

### 7.1 Enterprise-broker mapping — RESOLVED (decision BROKER-MAPPING)

- **Status:** the mapping between Augur events and outside brokers (Kafka
  topics/partitions, key selection, field mapping, delivery-semantics
  reconciliation) is pinned as **topic-per-channel mapping, with Augur as the
  configurable translation boundary** (§4.3.2). This resolves `docs/pending.md`
  #7.
- **Remaining work:** confirm the §4.3.2 shape against the outside-broker
  ecosystem (Kafka semantics are the reference).
- **Benefit of resolving:** the translation layer (§4.3) is final; edge #19
  (§5.3) is a stable contract; outside services can be integrated with
  confidence.

### 7.2 MCP surface (pending #2)

- **Gap:** the exact MCP tool set per tool is not enumerated. A provisional set
  is pinned in §4.5.1 and flagged.
- **Cost of resolving:** enumerating the final MCP tool signatures and their
  GUI equivalents. Low.
- **Benefit of resolving:** D4 parity becomes verifiable; the MCP tools in
  §4.5.1 become final rather than provisional.
- **Cost of NOT resolving:** D4 parity cannot be verified; the provisional MCP
  set may drift from the GUI surface.

### 7.3 D4 security-configuration carve-out scope — RESOLVED (decision
D4-CARVEOUT-SCOPE)

- **Status:** the precise set of "security configuration features" blocked from MCP
  is the minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
  per-tool additions. The Augur-specific set (broker credentials, connector
  credential fields, public-network exposure) is pinned in §4.5.3. This resolves
  `docs/pending.md` #10.
- **Remaining work:** confirm the Augur-specific set is consistent with the
  suite-wide minimum.
- **Benefit of resolving:** the carve-out boundary is explicit; a feature that
  must be GUI-only is not accidentally MCP-exposed (a D4 violation).

---

## 8. Cross-references

- Component registry: `docs/architecture-overview.md` §4.3 (Augur row), §5.3
  (Layer 3), §7 (event backbone), §8 (open questions #1–#4).
- Integration matrix: `docs/integration-matrix.md` §3.2 (edges #5/#6/#19/#20),
  §3.3 (required coverage), §4.2 (interconnection layers), §5 (MCP-GUI parity,
  Augur row + carve-out), §6.4 (outside-service flow), §7 (open questions #1,
  #2, #4).
- Decisions: `docs/decisions.md` D1–D4, AUGUR-SOLOMON-BOUNDARY,
  D2-CLARIFICATION, BROKER-MAPPING, D4-CARVEOUT-SCOPE.
- Pending: `docs/pending.md` open item #2 (MCP surface).
