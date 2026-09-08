# Astral — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31.
- **Tool lifecycle:** PLANNED (see `docs/architecture-overview.md` §4.3, `docs/integration-matrix.md` §3.1).
- **Companion docs:** `docs/architecture-overview.md` (component registry §4, layering §5, cross-cutting principles §6, integration summary §7, open questions §8); `docs/integration-matrix.md` (directed edges §3.2, interconnection design §4, MCP-GUI parity §5, flow examples §6, open questions §7); `docs/decisions.md` (ACTIVE decisions, esp. FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW, D2-CLARIFICATION, D4, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE); `docs/pending.md` (open question #2).
- **Format:** compile-horizon-review (status / what the proposal asks / feasibility verdict / behavior contract / integration contract / fail-states / gaps + costs-benefits). This is a documentation deliverable only — no code, no tests.

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Astral is a **PLANNED** tool. This contract pins the behavior Astral's own repo
must honor once it is built. It is derived from the top-level architecture
(`docs/architecture-overview.md`), the directed integration edges
(`docs/integration-matrix.md` §3.2), and the ACTIVE decisions
(`docs/decisions.md`). One item that would finalize this contract remains OPEN
and is flagged inline (§4.5, §7): the exact MCP surface (`docs/pending.md` #2).
The Provident graph-push format (`docs/pending.md` #9) and the D4
security-configuration carve-out scope (`docs/pending.md` #10) are RESOLVED
(decisions GRAPH-PUSH-FORMAT and D4-CARVEOUT-SCOPE). Until the MCP surface
resolves, the provisional MCP pins in this contract govern and are marked
**PROVISIONAL**.

---

## 2. What the proposal asks

**Purpose.** Astral is a **locally-runnable webhost for internal network use**
(`docs/architecture-overview.md` §4.3). It hosts pages and apps pushed to it by
other suite tools and serves them to an internal network. It is the suite's
"wiki/publishing host": documentation pushed as Provident graphs becomes
Astral-hosted pages (`docs/architecture-overview.md` §7).

**Scope.**
- Receive page/app pushes from other suite applications (Astrographer,
  Emerald) and serve the hosted content to the internal network.
- Provide a page/app management surface (list, inspect, publish/unpublish,
  delete) reachable through both the GUI and MCP (D4).
- Connect to a Firmament remote to gain a **static web address** that links to
  the running local host (a secure bridge from the outside world to a local
  instance) (`docs/architecture-overview.md` §7, `docs/integration-matrix.md`
  §4.2 Firmament).
- Participate in Solomon cross-instance search (`docs/integration-matrix.md`
  §3.2 #8).

**Design goals.**
- **Local-first (D2):** Astral must run fully self-hosted on an intranet with
  no cloud dependency for its core hosting function. The Firmament bridge is an
  optional, additive utility, never required for core function
  (`docs/decisions.md` D2, D2-CLARIFICATION).
- **Interconnection (D3):** Astral both gains (receives pushes, gains a public
  address) and provides (hosts pages, is searchable) utility when combined with
  other tools (`docs/decisions.md` D3).
- **MCP-GUI parity (D4):** every non-security design feature is reachable
  through both the GUI and optionally exposable MCP endpoints; security
  configuration (bridge credentials) is GUI-only (`docs/decisions.md` D4,
  `docs/integration-matrix.md` §5).
- **Foundation:** Astral is planned to use the **Provident-Electron** base
  template (`docs/architecture-overview.md` §4.1, `docs/pending.md` UPSTREAM),
  and is built on the Provident graph model (Layer 1) (`docs/architecture-overview.md` §5.1–5.2).

**What this contract does NOT cover.** Astral's own source, tests, or
implementation. The Firmament bridge's internal design (owned by Firmament's
contract) is referenced only at Astral's boundary. Emerald's and
Astrographer's push-side behavior is owned by their own contracts; this
contract pins Astral's receive-side contract.

---

## 3. Feasibility verdict

**Verdict: FEASIBLE — PLANNED, with one OPEN item that must resolve before
the contract is final.**

Astral is architecturally well-scoped and consistent with the ACTIVE decisions.
The local-first core (D2) is straightforward: a Provident-Electron app that
hosts Provident graphs and serves them over HTTP to an intranet. The
interconnection edges are all PLANNED and their mechanisms are already pinned in
the matrix (`docs/integration-matrix.md` §3.2): graph push (#2, #4), Firmament
bridge (#3, #17), Solomon search (#8). The Firmament data-flow and auth models
are RESOLVED (FIRMAMENT-DATAFLOW: tunnel/address-proxy preserving D2 with
optional offline caching; FIRMAMENT-AUTH: mTLS + optional end-to-end mirroring
mode) (`docs/decisions.md`), which removes the largest architectural risk.

**Feasibility risks / conditions:**
1. **Graph-push format is RESOLVED** (decision GRAPH-PUSH-FORMAT). The Provident
   graph push schema version and idempotency guarantees are pinned:
   `provident-graph/1` is the canonical contract with mandatory idempotency
   `(unitId, revision, contentHash)` and an honored `state` field (§4.2).
2. **MCP surface is OPEN** (`docs/pending.md` #2). D4 requires parity, but the
   exact MCP tool set is not enumerated. This contract enumerates a
   **PROVISIONAL** MCP surface (§4.5) to be reconciled when #2 resolves.
3. **D4 carve-out scope is RESOLVED** (decision D4-CARVEOUT-SCOPE). The precise
   set of "security configuration features" blocked from MCP is the minimum set
   (Firmament auth, Augur broker creds, TLS/secret management) + per-tool
   additions. This contract pins the minimum set for Astral (§4.5) per the
   matrix §5 minimum (Firmament bridge auth/credentials, TLS/secret management).
4. **Dependency on Provident-Electron / Provident-SSR.** Astral's feasibility
   rests on the Provident foundation (Layer 1) being able to render and serve
   pushed graphs. Provident-SSR is EXISTING; Provident-Electron is EXISTING
   (`docs/architecture-overview.md` §4.1). No blocker, but the push format must
   be compatible with the Provident graph model.

**Conclusion.** Astral is feasible as specified. The one OPEN item (MCP surface)
is a documentation/contract-resolution task, not an architectural blocker; the
PROVISIONAL MCP pins in this contract keep the TestWriter unblocked.

---

## 4. Behavior contract

This is the concrete contract a TestWriter can derive states and fail-states
from. Section numbering is referenced throughout the rest of this document.

### 4.1 The webhost model

Astral is a **host** of pages/apps. A **hosted unit** is a Provident graph
(rendered by Provident-SSR) plus its metadata. Astral's core function is to
receive, store, serve, and manage these units.

**Hosted-unit identity.** Each hosted unit has a stable **unit id** (a
string, unique within an Astral instance) and a **slug** (the URL path segment
under which it is served). The unit id is assigned by the pushing tool and is
the idempotency key for pushes (§4.2). The slug is either supplied by the
pushing tool or derived from the unit id.

**Hosted-unit states.** A hosted unit is in exactly one of:
- **DRAFT** — received but not yet published; not served to the network.
- **PUBLISHED** — served to the internal network at its slug.
- **UNPUBLISHED** — previously published, now withdrawn; not served, but
  retained (re-publishable).
- **DELETED** — removed from the store; not recoverable through the normal
  surface.

**Serving.** A PUBLISHED unit is served over HTTP at `GET /<slug>`. A unit in
any other state returns a **page-not-found** response (§6.6). Serving is
local-first: it requires no Firmament connection (D2).

**Hosted-unit metadata.** Each unit carries: unit id, slug, title, source tool
(which tool pushed it), push timestamp, last-modified timestamp, current state,
and a content hash (for change detection and idempotency, §4.2).

### 4.2 Provident-graph push ingestion

Astral receives page/app pushes as **Provident graphs** from Astrographer (#2)
and Emerald (#4) (`docs/integration-matrix.md` §3.2). The graph-push format is
**RESOLVED** (decision GRAPH-PUSH-FORMAT): the push payload is a Provident
graph serialized as JSON, versioned by a **schema version** field. **Canonical
schema version: `provident-graph/1`**, with mandatory idempotency `(unitId,
revision, contentHash)` and an honored `state` field.

**Push request contract (receive-side).** A push is a request carrying:
- the **schema version** (must equal the supported version, else §6.1);
- the **unit id** (idempotency key);
- the **Provident graph** payload;
- the **state** (the pushed state — `PUBLISHED` or `DRAFT`; honored on create,
  §4.2);
- the **content hash** (SHA-256 of the canonical serialized graph; used for
  idempotency and change detection);
- optional **slug** and **title**;
- the **source tool** identifier.

**Idempotency requirement (canonical, decision GRAPH-PUSH-FORMAT).** A push is
**idempotent per unit id + content hash** (idempotency key `(unitId, revision,
contentHash)`): re-pushing the same unit id with the same content hash is a
no-op that returns success without changing state or timestamps; a push with a
different content hash **updates** the existing unit (replaces the graph, bumps
last-modified). This is the mandatory idempotency guarantee of the graph-push
format and is relevant to Cordis
(`docs/architecture-overview.md` §8 #4, `docs/pending.md` #9). The conflict
semantics are pinned as: **a push with a lower last-modified timestamp than the
stored unit is rejected** (§6.3).

**Push state transitions.**
- New unit id → unit created with the pushed **`state`** (a pushed `PUBLISHED`
  unit is created `PUBLISHED` — auto-publish; a pushed `DRAFT` unit is created
  `DRAFT`).
- Existing unit id, same content hash → no-op success (idempotent).
- Existing unit id, different content hash → unit updated (graph replaced,
  last-modified bumped); state unchanged (a DRAFT stays DRAFT, a PUBLISHED
  stays PUBLISHED).
- Existing unit id, stale timestamp → rejected (§6.3).

**Push authorization.** A push must be authenticated as coming from a known
suite tool. The exact credential mechanism is OPEN (see §4.5 carve-out); the
minimum requirement is that an unauthenticated push is rejected (§6.2).

### 4.3 Page/app management surface

The management surface lists, inspects, and mutates hosted units. It is
reachable through both the GUI and MCP (D4) — see §4.5 for the MCP mapping.

**Operations (each with a GUI and MCP form):**
- **List units** — return all hosted units with their metadata and state.
- **Get unit** — return a single unit's metadata and graph by unit id.
- **Publish unit** — transition a DRAFT or UNPUBLISHED unit to PUBLISHED
  (served at its slug). Publishing a PUBLISHED unit is a no-op success.
- **Unpublish unit** — transition a PUBLISHED unit to UNPUBLISHED (withdrawn
  from serving). Unpublishing a non-PUBLISHED unit is a no-op success.
- **Delete unit** — transition any unit to DELETED (removed from store).
  Deleting a DELETED unit is a no-op success.
- **Update metadata** — change a unit's slug/title (subject to slug-uniqueness,
  §6.4).

**State-transition validity.** The valid transitions are exactly:
DRAFT→PUBLISHED, DRAFT→DELETED, PUBLISHED→UNPUBLISHED, PUBLISHED→DELETED,
UNPUBLISHED→PUBLISHED, UNPUBLISHED→DELETED. Any other transition (e.g.
PUBLISHED→DRAFT) is invalid and rejected (§6.5).

**Slug uniqueness.** No two non-DELETED units may share a slug. A publish or
metadata update that would create a duplicate slug is rejected (§6.4).

### 4.4 The Firmament bridge

Astral connects to a Firmament remote to gain a **static web address** linking
to the running local host (`docs/integration-matrix.md` §3.2 #3, #17). The
bridge is governed by two ACTIVE decisions:

- **FIRMAMENT-DATAFLOW (2026-08-31):** the bridge is a **tunnel/address-proxy**
  that preserves the D2 local-first guarantee — the remote endpoint forwards
  connections to the local host without storing or relaying the data — with
  **optional offline caching** for when the local instance is offline
  (`docs/decisions.md`).
- **FIRMAMENT-AUTH (2026-08-31):** the bridge authenticates with **mutual TLS
  (mTLS)**; an optional **end-to-end mirroring mode** lets the Firmament host
  never view unencrypted web-app data (client generates a key-pair on initial
  access, passes the public key to the Astral portaled host, which sends data
  encrypted so only the client can read it) (`docs/decisions.md`).

**Bridge states.** The bridge is in exactly one of:
- **DISCONNECTED** — no Firmament connection; Astral serves locally only.
- **CONNECTING** — a connection attempt is in progress.
- **CONNECTED** — the bridge is up; Astral has a static web address.
- **OFFLINE-CACHED** — the local instance is offline but the Firmament remote
  serves cached content (optional offline caching).
- **FAILED** — the bridge could not be established or was torn down by an error
  (matches the Firmament bridge state model, `firmament.md` §4.1.3).

**BridgeStatus shape.** The bridge status is pinned to match the Firmament
contract (`firmament.md` §4.1.3, §4.5.1):
`BridgeStatus = { bridgeId, state: ("disconnected"|"connecting"|"connected"|
"offline-caching"|"failed"), localInstance: ("astral"|"astrographer"),
staticAddress?: string, mirroring: boolean }`.

**Bridge operations.**
- **Connect** — establish the mTLS-authenticated bridge to a configured
  Firmament remote; on success, Astral gains a static web address.
- **Disconnect** — tear down the bridge; Astral returns to local-only serving.
- **Status** — report the current bridge state and, when CONNECTED, the static
  web address.
- **Static address** — report the current static web address (when CONNECTED).
  Provisioning is Firmament-side (`firmament.md` §4.4); Astral surfaces it
  read-only.
- **Offline cache** — report whether offline caching is enabled and mark cached
  content as potentially stale. Cache configuration is Firmament-side
  (`firmament.md` §4.1.4); Astral surfaces it read-only.

**Bridge configuration is a security-configuration feature** and is **GUI-only**
(D4 carve-out, `docs/integration-matrix.md` §5): bridge credentials, mTLS
certificates, and the optional mirroring-mode key handling are **not** exposed
through MCP (§4.5, §6.7).

**Offline caching.** When enabled, the Firmament remote may serve cached
content while the local instance is offline. The cache is populated from
PUBLISHED units. Cache invalidation and staleness semantics are OPEN (owned by
the Firmament contract); Astral's obligation is to expose whether offline
caching is enabled and to mark cached content as potentially stale.

### 4.5 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security feature. The exact MCP surface
is OPEN (`docs/pending.md` #2). **PROVISIONAL MCP surface** (to be reconciled
when #2 resolves):

| MCP tool | Signature (provisional) | Maps to (§4.3) | Carve-out |
| --- | --- | --- | --- |
| `astral_list_units` | `() → Unit[]` | List units | — |
| `astral_get_unit` | `(unit_id: string) → Unit` | Get unit | — |
| `astral_publish_unit` | `(unit_id: string) → Unit` | Publish unit | — |
| `astral_unpublish_unit` | `(unit_id: string) → Unit` | Unpublish unit | — |
| `astral_delete_unit` | `(unit_id: string) → Unit` | Delete unit | — |
| `astral_update_metadata` | `(unit_id: string, slug?: string, title?: string) → Unit` | Update metadata | — |
| `astral_bridge_status` | `() → BridgeStatus` | Bridge status (§4.4) | — |
| `astral_push_graph` | `(schema_version, unit_id, graph, slug?, title?, source_tool) → Unit` | Push ingestion (§4.2) | — |

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE).**
The following are **GUI-only** and have **no MCP tool**: bridge connect/disconnect
configuration, bridge credentials, mTLS certificate management, and
mirroring-mode key handling. This is the minimum carve-out set for Astral per
`docs/integration-matrix.md` §5 (Firmament auth, Augur broker creds, TLS/secret
management) + per-tool additions.

**Parity rule.** Every non-security feature in §4.1–§4.4 has a GUI form and an
MCP form. A feature reachable through only one surface is a D4 violation and a
review finding (`docs/integration-matrix.md` §5).

---

## 5. Integration contract

Each of Astral's directed edges from `docs/integration-matrix.md` §3.2, with
mechanism and value. Direction is as recorded in the matrix.

### 5.1 #2 — Astrographer → Astral (data, `GRAPH`, PLANNED)

**Mechanism.** Astrographer pushes documentation as Provident graphs to Astral
for automatic wiki hosting and publishing. Astral's receive-side contract is
§4.2 (push ingestion). The push format is the canonical `provident-graph/1`
contract (decision GRAPH-PUSH-FORMAT, §4.2).

**Value.** Astrographer's documents become Astral-hosted pages
(`docs/architecture-overview.md` §7). Astral gains content; Astrographer gains
automatic wiki hosting/publishing.

**Parity.** Publish/push UI on the GUI; publish MCP tool on the MCP surface
(`docs/integration-matrix.md` §5). No carve-out on this edge.

### 5.2 #3 — Astral → Firmament (data, `BRIDGE`, PLANNED)

**Mechanism.** Astral connects to a Firmament remote to gain a static web
address linking to the running local host. Astral's side is §4.4 (the Firmament
bridge). Governed by FIRMAMENT-DATAFLOW (tunnel/address-proxy, optional offline
caching) and FIRMAMENT-AUTH (mTLS, optional end-to-end mirroring mode)
(`docs/decisions.md`).

**Value.** A local, intranet-internal host (D2) gains a reachable remote
presence — a static web address — without storing/relaying data through the
remote (`docs/integration-matrix.md` §4.2 Firmament).

**Parity.** Bridge status + static-address management on the GUI; bridge status
MCP tool on the MCP surface. **Carve-out:** bridge credentials are GUI-only
(`docs/integration-matrix.md` §5, §4.5).

### 5.3 #4 — Emerald → Astral (data, `GRAPH` / `MCP`, PLANNED)

**Mechanism.** Emerald connects to an existing Astral instance to export new
pages or manage existing ones. Emerald is Astral's design studio
(`docs/architecture-overview.md` §4.3, §7). Astral's receive-side is §4.2 (push
ingestion) and §4.3 (management surface). The push may travel as a graph push
(`GRAPH`) or through the MCP surface (`MCP`).

**Value.** Emerald provides a design studio for Astral-hosted pages/apps; Astral
gains a rich authoring path. Emerald gains a hosting/publishing target.

**Parity.** Page export/manage UI on the GUI; export/manage MCP tools on the
MCP surface. No carve-out on this edge (`docs/integration-matrix.md` §5).

### 5.4 #8 — Solomon ↔ Astral (search, `SOLOMON`, PLANNED)

**Mechanism.** Solomon links and searches across Astral instances
(`docs/integration-matrix.md` §3.2 #8). Astral's PUBLISHED units are indexed
for cross-instance search. Peer auth starts with a suite-internal identity +
intranet-only/single-instance mode (SOLOMON-TRUST-PHASING,
`docs/decisions.md`).

**Value.** Astral's hosted content becomes part of a searchable whole across
instances — cross-instance discovery no single local tool can provide alone
(`docs/integration-matrix.md` §4.2 Solomon).

**Parity.** Peer-network/search UI on the GUI; search MCP tool on the MCP
surface. **Carve-out:** peer auth is GUI-only (`docs/integration-matrix.md`
§5).

### 5.5 #17 — Firmament → Astral (data, `BRIDGE`, PLANNED)

**Mechanism.** The secure bridge to the local Astral instance
(`docs/integration-matrix.md` §3.2 #17). This is the reverse direction of #3:
Firmament forwards connections to the local Astral host. Governed by the same
decisions as §5.2 (FIRMAMENT-DATAFLOW, FIRMAMENT-AUTH).

**Value.** Remote users reach the local wiki through the Firmament-provided
address (`docs/integration-matrix.md` §6.2). The tunnel/address-proxy model
preserves the D2 local-first guarantee.

**Parity.** Same as §5.2: bridge status on both surfaces; bridge credentials
GUI-only.

### 5.6 Edge summary

| Edge | Direction | Mechanism | Astral's side | Carve-out |
| --- | --- | --- | --- | --- |
| #2 | Astrographer→Astral | `GRAPH` | §4.2 push ingestion | — |
| #3 | Astral→Firmament | `BRIDGE` | §4.4 bridge | bridge creds GUI-only |
| #4 | Emerald→Astral | `GRAPH`/`MCP` | §4.2, §4.3 | — |
| #8 | Solomon↔Astral | `SOLOMON` | PUBLISHED units indexed | peer auth GUI-only |
| #17 | Firmament→Astral | `BRIDGE` | §4.4 bridge | bridge creds GUI-only |

### 5.7 Augur fan-out (edges #5/#6)

Astral publishes and consumes events through Augur (the event backbone) for
automatic propagation. The per-tool publish/subscribe edges are enumerated here
per `docs/integration-matrix.md` §3.3 note. **Provisional:** Astral publishes
`astral.unit.published`, `astral.unit.updated`, `astral.unit.unpublished`, and
`astral.unit.deleted` events; it subscribes to `emerald.document.edited`
(Emerald edits Astral-hosted pages, edge #4) and `astrographer.document.published`
(Astrographer pushes documentation, edge #2). The exact event schema is owned by
the Augur contract (FLAG F2, §7.2).

---

## 6. Fail-states

Every documented fail-state, with the condition and the resulting behavior. A
TestWriter can derive a test per row.

### 6.1 Unsupported schema version
**Condition:** a push carries a schema version other than the supported
`provident-graph/1` (§4.2).
**Result:** push rejected; no unit created or modified; error returned to the
pusher.

### 6.2 Unauthenticated / unauthorized push
**Condition:** a push is not authenticated as coming from a known suite tool
(§4.2).
**Result:** push rejected; no unit created or modified; error returned.

### 6.3 Stale push
**Condition:** a push carries a last-modified timestamp lower than the stored
unit's (§4.2, PROVISIONAL).
**Result:** push rejected; stored unit unchanged; error returned.

### 6.4 Duplicate slug
**Condition:** a publish or metadata update would give a non-DELETED unit a slug
already held by another non-DELETED unit (§4.3).
**Result:** operation rejected; no state change; error returned.

### 6.5 Invalid state transition
**Condition:** an operation requests a transition outside the valid set
DRAFT→PUBLISHED, DRAFT→DELETED, PUBLISHED→UNPUBLISHED, PUBLISHED→DELETED,
UNPUBLISHED→PUBLISHED, UNPUBLISHED→DELETED (§4.3).
**Result:** operation rejected; no state change; error returned.

### 6.6 Page not found
**Condition:** a `GET /<slug>` request targets a slug with no PUBLISHED unit
(unit is DRAFT, UNPUBLISHED, DELETED, or absent) (§4.1).
**Result:** HTTP 404 (page-not-found) response.

### 6.7 MCP access to security configuration
**Condition:** an MCP call attempts to reach a security-configuration feature
(bridge connect/disconnect config, bridge credentials, mTLS certs, mirroring
key handling) (§4.5).
**Result:** the MCP tool does not exist / is not exposed; the call fails with a
"not available via MCP" error. This is the D4 carve-out, not a defect.

### 6.8 Bridge offline / static address unavailable
**Condition:** the Firmament bridge is DISCONNECTED or CONNECTING (§4.4), or the
Firmament remote is unreachable.
**Result:** no static web address is available; Astral continues to serve
locally (D2 preserved). Bridge status reports the non-CONNECTED state. If
offline caching is enabled, the remote may serve cached content marked
potentially stale (§4.4).

### 6.9 Bridge authentication failure
**Condition:** the mTLS handshake with the Firmament remote fails (§4.4,
FIRMAMENT-AUTH).
**Result:** bridge does not reach CONNECTED; status reports the failure; no
static web address is granted; local serving unaffected.

### 6.10 Push to a DELETED unit id
**Condition:** a push targets a unit id that is in DELETED state (§4.1).
**Result:** behavior is pinned as: the push is rejected with an error; the
DELETED unit is not resurrected. This is a provisional per-contract pin to be
finalized in the Astral contract.

### 6.11 Malformed graph payload
**Condition:** a push carries a Provident graph that fails schema validation
(§4.2).
**Result:** push rejected; no unit created or modified; error returned.

### 6.12 Unknown unit id on management operation
**Condition:** a get/publish/unpublish/delete/update-metadata operation targets
a unit id that does not exist (§4.3).
**Result:** operation rejected; error returned; no state change.

---

## 7. Gaps + costs-benefits

The three OPEN top-level questions that block finalization of this contract,
and the cost/benefit of resolving each.

### 7.1 Graph-push format — RESOLVED (decision GRAPH-PUSH-FORMAT)
**Status.** The Provident graph push format between Astrographer/Astral/Emerald
is pinned: `provident-graph/1` is the canonical contract with mandatory
idempotency `(unitId, revision, contentHash)` and an honored `state` field
(§4.2). This resolves `docs/pending.md` #9.
**Remaining work.** Finalize the DELETED-unit push semantics (§6.10) in the
Astral contract; coordinate the canonical serialization across the
Astrographer, Astral, and Emerald contracts.
**Benefit.** Finalizes §4.2 and §6.3; unblocks the push-side contracts of
Astrographer (#2) and Emerald (#4); enables Cordis compliance verification.

### 7.2 MCP surface (`docs/pending.md` #2)
**Gap.** The exact MCP tool set per tool is not enumerated. This contract pins a
PROVISIONAL MCP surface (§4.5) for D4 parity.
**Cost of resolving.** Enumerating the final MCP tool set and signatures across
all tools; reconciling the provisional names in §4.5.
**Benefit.** Makes D4 parity verifiable; lets a TestWriter derive the MCP
fail-states (§6.7) and the parity rule (§4.5) against a stable surface.

### 7.3 D4 security-configuration carve-out scope — RESOLVED (decision
D4-CARVEOUT-SCOPE)
**Status.** The precise set of "security configuration features" blocked from MCP
is the minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
per-tool additions. This contract pins the minimum set for Astral
(bridge connect/disconnect config, bridge credentials, mTLS certs, mirroring
key handling) (§4.5). This resolves `docs/pending.md` #10.
**Remaining work.** Confirm the Astral-specific set is consistent with the
matrix §5 minimum.
**Benefit.** Removes ambiguity about which features are legitimately GUI-only
(§6.7); prevents false D4-violation findings; finalizes the bridge
configuration boundary (§4.4).

### 7.4 Other deferred items (not blocking this contract)
- **Enterprise-broker mapping** — **RESOLVED** (decision BROKER-MAPPING:
  topic-per-channel mapping, Augur is the translation boundary). It is owned by
  the Augur contract and does not affect Astral's core contract.
- **Offline-cache staleness semantics** (§4.4) are owned by the Firmament
  contract; Astral's obligation is limited to exposing the enabled state and
  marking cached content potentially stale.

---

## 8. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (Astral), §4.1 (Provident-Electron).
- Layering: `docs/architecture-overview.md` §5.1–5.2 (Astral in Layer 2, on Layer 1).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Integration summary: `docs/architecture-overview.md` §7 (Astrographer→Astral, Emerald→Astral, Astral→Firmament).
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md` §7; `docs/pending.md` #2.
- Directed edges: `docs/integration-matrix.md` §3.2 #2/#3/#4/#8/#17.
- Interconnection design: `docs/integration-matrix.md` §4.2 (Firmament, Solomon).
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Flow examples: `docs/integration-matrix.md` §6.1 (dependency-package wiki), §6.2 (local wiki gains a public address), §6.3 (cross-instance search).
- Decisions: `docs/decisions.md` FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW, D2-CLARIFICATION, D4, SOLOMON-TRUST-PHASING, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE.
