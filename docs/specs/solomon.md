# Solomon Protocol — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31.
- **Tool:** Solomon Protocol (`Solomon-Protocol`, IN DEVELOPMENT) — decentralized
  peer network building and search algorithm that links and searches across
  Zodiac, Astral, and Astrographer instances.
- **Scope:** this is the top-level architecture contract for Solomon. It pins the
  Phase-1 behavior (suite-internal identity + intranet-only/single-instance
  mode) and flags the Phase-2 behavior (public-key decentralized trust) as a
  future contract. It is a documentation deliverable only — no code, no tests.
- **Authoritative inputs:** `docs/architecture-overview.md` (component registry
  §4, layering §5, cross-cutting principles §6, open questions §8);
  `docs/integration-matrix.md` (directed edges #7/#8/#9/#20, interconnection
  design §4, MCP-GUI parity §5, flows §6); `docs/decisions.md` (D1–D4,
  AUGUR-SOLOMON-BOUNDARY, SOLOMON-TRUST-PHASING, MANAGED-SERVICE-PHASING,
  D4-CARVEOUT-SCOPE);
  `docs/pending.md` (open item #2).

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Solomon Protocol is **IN DEVELOPMENT** (component registry §4.2). This contract
is the compile-horizon-review deliverable for the Solomon concern. It is
derived from the reviewed proposal and the ACTIVE decisions
AUGUR-SOLOMON-BOUNDARY and SOLOMON-TRUST-PHASING (both 2026-08-31). It pins
the **Phase-1** behavior contract (§4) and the **integration contract** (§5),
enumerates the **fail-states** (§6), and records the **gaps + costs-benefits**
(§7) that block finalization. Phase-2 (public-key decentralized trust) is
explicitly **out of contract scope** here and is flagged as a future contract
(§4.4.2).

---

## 2. What the proposal asks

### 2.1 Purpose

Solomon Protocol is a **decentralized peer network building and search
algorithm** that can link and search across Zodiac, Astral, and Astrographer
instances (component registry §4.2; integration matrix §3.2 edges #7/#8/#9).
It is the interconnection-layer mechanism that makes "many instances" a
searchable whole (integration matrix §4.2). No single local tool can provide
cross-instance discovery alone; Solomon is the layer that provides it.

### 2.2 Scope

- **In scope:** peer-network building (peer identity, join/leave, discovery),
  cross-instance search (query fan-out, result aggregation), the
  intranet-only/single-instance mode (D2), the phased trust model, and the MCP
  surface (D4).
- **Out of scope:** local event transport (that is Augur — see §5.4 and
  decision AUGUR-SOLOMON-BOUNDARY); the Provident graph push format (that is
  the Astrographer/Astral/Emerald concern, decision GRAPH-PUSH-FORMAT); the
  enterprise-broker mapping (that is the Augur concern, decision
  BROKER-MAPPING).

### 2.3 Design goals

1. **Cross-instance search (D3).** Solomon must let a user search from one
   instance and receive results aggregated across all linked instances of
   Zodiac, Astral, and Astrographer (integration matrix §6.3).
2. **Local-first (D2).** Solomon must run fully self-hosted with no cloud
   dependency. The intranet-only/single-instance mode is a first-class
   deployment target (decision SOLOMON-TRUST-PHASING).
3. **MCP-GUI parity (D4).** Every non-security design feature must be reachable
   through both the GUI and optionally exposable MCP endpoints. Peer
   authentication is the security-configuration carve-out and is GUI-only
   (integration matrix §5).
4. **Phased trust.** Peer authentication starts with a suite-internal identity
   per deployment + intranet-only/single-instance mode; the eventual goal is
   public-key decentralized trust (decision SOLOMON-TRUST-PHASING).
5. **Independence from Augur.** Solomon is strictly remote-facing; it neither
   requires Augur nor is required by it. Augur is a possible interface point,
   not a dependency (decision AUGUR-SOLOMON-BOUNDARY).

---

## 3. Feasibility verdict

**Verdict: FEASIBLE for Phase-1; Phase-2 is a design risk that must be
deferred.**

Reasoning:

1. **Phase-1 is feasible and D2-compliant.** The suite-internal identity +
   intranet-only/single-instance mode (decision SOLOMON-TRUST-PHASING) removes
   the hardest problem — decentralized trust — from the first contract. A
   suite-internal identity per deployment is a shared-secret/allowlist model
   that can be implemented and verified locally, satisfying D2 (local-first) and
   D4 (peer auth is GUI-only). This is the correct first contract to pin.
2. **The trust model is the dominant risk.** Public-key decentralized trust
   (Phase-2) is a substantive cryptographic design problem (key distribution,
   revocation, Sybil resistance, identity binding to instances). It is not
   solvable in this contract pass and is explicitly deferred (§4.4.2). Any
   attempt to pin Phase-2 behavior now would be speculative and would block the
   Phase-1 contract.
3. **The search algorithm is feasible but underspecified.** The proposal
   describes "link and search across instances" without pinning the query
   fan-out, result aggregation, or ranking semantics. This contract pins a
   minimal, testable contract (§4.2) and records the open questions (§7).
4. **The Augur interface point is a boundary, not a dependency.** Decision
   AUGUR-SOLOMON-BOUNDARY makes Solomon independent of Augur. This keeps the
   Phase-1 contract tractable: Solomon's core (peer network + search) does not
   depend on Augur's event semantics. The Augur interface point is a possible
   future integration, not a Phase-1 requirement (§5.4).
5. **Status caveat.** Solomon is IN DEVELOPMENT and the `Solomon-Protocol`
   folder is not part of this top-level repo (decision TOP-LEVEL-ARCH). This
   contract is the top-level contract the tool's own repo must honor; it does
   not assert that the tool's implementation is complete.

**Net:** Phase-1 is feasible and should be pinned now. Phase-2 is a future
contract. The search semantics and the local→remote reach mechanism are the
two gaps that must be resolved before the Phase-1 contract can be finalized
(§7).

---

## 4. Behavior contract

This section is the concrete contract a TestWriter can derive states from. It
pins the **Phase-1** behavior. Every method/API, its signature, return shape,
and throw patterns are enumerated. Section numbers are cross-referenced.

### 4.1 Peer-network model

#### 4.1.1 Peer identity

- **Phase-1 identity:** each deployment has a **suite-internal identity** — a
  per-deployment identifier issued by the suite-internal identity mechanism
  (decision SOLOMON-TRUST-PHASING). The identity is bound to a deployment
  (one identity per deployment), not to an individual user.
- **Identity fields (Phase-1):** `peerId` (unique per deployment, opaque
  string), `deploymentName` (human-readable, for display), `instanceTypes`
  (the set of linked instance types: `zodiac` | `astral` | `astrographer`),
  `mode` (`intranet` | `single`), `joinedAt` (timestamp).
- **Identity issuance is a security-configuration feature** and is **GUI-only**
  (D4 carve-out, integration matrix §5). It is NOT exposed through MCP.
- **Phase-2 identity:** public-key identity (see §4.4.2). Out of contract
  scope.

#### 4.1.2 Join

- **Join (intranet mode):** a peer joins the network by presenting its
  suite-internal identity to the network. The join is authorized by the
  intranet's peer-auth policy (see §4.4.1). A successful join registers the
  peer in the network's peer registry and makes its linked instances
  searchable.
- **Join (single mode):** a single-instance deployment has exactly one peer
  (itself). There is no external join; the peer is self-registered at startup
  (§4.3).
- **Join result:** on success, the peer is added to the registry and the
  network returns the current peer roster. On failure, the join is rejected
  (see §6, fail-state FS-1).

#### 4.1.3 Leave

- **Leave:** a peer leaves the network (graceful shutdown or explicit
  disconnect). The peer is removed from the registry and its linked instances
  are no longer searchable.
- **Leave result:** on success, the peer is removed and the network returns the
  updated roster. A peer that leaves is not searchable until it rejoins.
- **Unreachable peer:** a peer that fails to respond to a liveness check is
  treated as left (see §6, fail-state FS-2).

#### 4.1.4 Discovery

- **Discovery:** a peer discovers the current roster of reachable peers and
  their linked instance types. Discovery is the mechanism by which a search
  query is fanned out (§4.2).
- **Discovery result:** the roster of reachable peers, each with its
  `peerId`, `deploymentName`, `instanceTypes`, and reachability status.

### 4.2 Search algorithm

#### 4.2.1 Query across instances

- **Search:** a user issues a search query from one instance. Solomon fans the
  query out to all reachable peers in the network (per the discovery roster,
  §4.1.4) and to the local instance's own linked instances.
- **Query shape:** `query` (string), `instanceTypes` (optional filter:
  `zodiac` | `astral` | `astrographer`), `limit` (optional, per-instance result
  cap), `timeout` (optional, per-peer response deadline).
- **Query result:** an aggregated result set (see §4.2.2). An empty result set
  is a valid state, not an error (see §6, fail-state FS-3).

#### 4.2.2 Result aggregation

- **Aggregation:** results from all responding peers are merged into a single
  result set. Each result carries its source peer (`peerId`) and source
  instance type.
- **Aggregation semantics (Phase-1 minimal contract):** results are grouped by
  source peer; within a peer, results are ordered by the peer's own relevance
  ranking. Cross-peer ordering is not pinned in Phase-1 (open question §7.1).
- **Partial results:** if some peers time out or are unreachable, the search
  returns the results from the peers that did respond, plus a
  `partial: true` flag and the list of non-responding peers. A partial result
  is a valid state, not an error (see §6, fail-state FS-2). `partial` is `true`
  whenever **any** peer is unreachable (even if others responded); it is `false`
  only when there are **no peers at all** to fan out to (see §6, FS-10).
- **Result shape:** `results` (array of `{ peerId, instanceType, itemId,
  snippet }`), `partial` (boolean), `unreachablePeers` (array of `peerId`),
  `query` (echo of the input query).

### 4.3 Intranet-only / single-instance mode (D2)

- **Intranet-only mode:** the peer network is confined to the intranet. No
  peer may be reached across the intranet boundary. This preserves the D2
  local-first guarantee (decision SOLOMON-TRUST-PHASING).
- **Single-instance mode:** a deployment with exactly one peer. The peer is
  self-registered at startup; there is no external join, no discovery fan-out,
  and search is local-only. This is the minimal D2-compliant deployment.
- **Mode is a security-configuration feature** and is **GUI-only** (D4
  carve-out). It is NOT exposed through MCP.
- **Mode invariant:** a peer in `single` mode must never attempt an external
  join or discovery fan-out. A peer in `intranet` mode must never reach across
  the intranet boundary. Violating either invariant is a fail-state (see §6,
  fail-state FS-4).

### 4.4 Trust model (phased)

#### 4.4.1 Phase-1 (pinned): suite-internal identity + intranet-only

- **Authentication:** a peer authenticates to the network with its
  suite-internal identity (§4.1.1). The intranet's peer-auth policy authorizes
  the join (§4.1.2).
- **Authorization:** only peers with a valid suite-internal identity may join
  and be searched. An unauthorized peer is rejected (see §6, fail-state FS-1).
- **Scope:** Phase-1 trust is valid only within the intranet-only/single-instance
  mode. It does not extend across the intranet boundary.
- **D4 carve-out:** peer authentication/authorization configuration is a
  security-configuration feature and is **GUI-only** (integration matrix §5).

#### 4.4.2 Phase-2 (future contract, NOT pinned): public-key decentralized trust

- **Goal:** the eventual trust model is public-key decentralized trust
  (decision SOLOMON-TRUST-PHASING). This would allow peers to authenticate
  across the intranet boundary without a shared suite-internal identity.
- **Status:** this is a **future contract**. No Phase-2 behavior is pinned in
  this document. A TestWriter must NOT derive Phase-2 states from this
  contract. Phase-2 is blocked on the open questions in §7.1 (peer-identity/
  trust model) and §7.2 (local→remote reach).

### 4.5 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security design feature. Solomon's
MCP surface is enumerated below. **Peer authentication/authorization and mode
configuration are security-configuration features and are GUI-only** (D4
carve-out, integration matrix §5). They are NOT MCP-exposed.

#### 4.5.1 MCP tools (enumerated)

| Tool | Signature | Return shape | Throw patterns |
| --- | --- | --- | --- |
| `solomon_search` | `(query: string, instanceTypes?: ("zodiac"\|"astral"\|"astrographer")[], limit?: number, timeout?: number) → SearchResult` | `SearchResult = { results: { peerId, instanceType, itemId, snippet }[], partial: boolean, unreachablePeers: string[], query: string }` | Throws on: empty/whitespace `query` (FS-5); invalid `instanceTypes` value (FS-6); `limit` ≤ 0 (FS-7); `timeout` ≤ 0 (FS-7). Does NOT throw on empty result set (FS-3) or partial results (FS-2) — those are valid states. |
| `solomon_peers` | `() → PeerRoster` | `PeerRoster = { peers: { peerId, deploymentName, instanceTypes, mode, reachable }[] }` | Throws on: network unreachable in a way that prevents roster retrieval (FS-8). |
| `solomon_join` | `(peerId: string) → JoinResult` | `JoinResult = { peerId, joined: boolean, roster: PeerRoster }` | Throws on: unauthorized peer (FS-1); invalid/unknown `peerId` (FS-9); join attempted in `single` mode (FS-4). |
| `solomon_leave` | `(peerId: string) → LeaveResult` | `LeaveResult = { peerId, left: boolean, roster: PeerRoster }` | Throws on: invalid/unknown `peerId` (FS-9); leave attempted in `single` mode (FS-4). |

#### 4.5.2 GUI surface (parity)

The GUI exposes the same non-security features as the MCP tools: a search UI
(equivalent to `solomon_search`), a peer-network UI (equivalent to
`solomon_peers`), and join/leave controls (equivalent to `solomon_join` /
`solomon_leave`). The GUI additionally exposes the security-configuration
features that are MCP-blocked: peer authentication/authorization and mode
configuration (intranet-only/single-instance).

#### 4.5.3 D4 parity rule

Any non-security feature reachable through only one surface (GUI or MCP) is a
D4 violation and a review finding (integration matrix §5). The security
carve-out for Solomon is: **peer auth/authorization and mode configuration**.

---

## 5. Integration contract

Each of Solomon's directed edges from the integration matrix (§3.2). Mechanism
legend: `SOLOMON` = Solomon peer search; `AUGUR` = event on Augur.

### 5.1 Edge #7 — Solomon ↔ Zodiac (search)

- **Direction:** symmetric (recorded as two directed rows in the matrix).
- **Mechanism:** `SOLOMON`.
- **Integration status:** PLANNED.
- **Value:** Solomon links and searches across Zodiac instances, giving
  cross-instance access to Zodiac's web-crawled, pre-graphed, vector-embedded
  data (integration matrix §3.2 #7).
- **Contract:** a Zodiac instance linked to a Solomon peer is searchable via
  `solomon_search` with `instanceTypes` including `zodiac`. Zodiac's own
  query-reply contract (edge #1) is unchanged; Solomon is an additional
  cross-instance search surface.

### 5.2 Edge #8 — Solomon ↔ Astral (search)

- **Direction:** symmetric.
- **Mechanism:** `SOLOMON`.
- **Integration status:** PLANNED.
- **Value:** Solomon links and searches across Astral instances, making
  Astral-hosted wiki pages cross-instance searchable (integration matrix §3.2
  #8).
- **Contract:** an Astral instance linked to a Solomon peer is searchable via
  `solomon_search` with `instanceTypes` including `astral`.

### 5.3 Edge #9 — Solomon ↔ Astrographer (search)

- **Direction:** symmetric.
- **Mechanism:** `SOLOMON`.
- **Integration status:** IN DEV (the only Solomon edge currently IN DEV).
- **Value:** Solomon links and searches across Astrographer instances,
  enabling cross-instance RAG/document search (integration matrix §3.2 #9;
  flow §6.3).
- **Contract:** an Astrographer instance linked to a Solomon peer is searchable
  via `solomon_search` with `instanceTypes` including `astrographer`. This is
  the flagship Solomon flow (integration matrix §6.3: two Astrographer
  instances + one Astral instance join the network; a search from one instance
  returns results across all three).

### 5.4 Edge #20 — Augur ↔ Solomon (boundary)

- **Direction:** symmetric (boundary, not a data flow).
- **Mechanism:** `AUGUR` / `SOLOMON`.
- **Integration status:** PLANNED.
- **Value:** the boundary between event transport (Augur) and cross-instance
  discovery (Solomon). **RESOLVED (2026-08-31):** Augur is local event
  transport; Solomon is remote-facing discovery; they are independent, with
  Augur as a possible interface point (decision AUGUR-SOLOMON-BOUNDARY;
  integration matrix §3.2 #20).
- **Contract:** Solomon does NOT depend on Augur for its core function (peer
  network + search). Augur is a possible interface point — a future integration
  where Solomon could publish/receive events through Augur — but it is not a
  Phase-1 requirement. Neither tool requires the other.

**Augur surface (out of scope).** Solomon has **no enumerated Augur surface** in
this contract. It is remote-facing discovery/search, independent of Augur
(decision AUGUR-SOLOMON-BOUNDARY); it neither publishes nor subscribes to suite
events (edges #5/#6). The possible future Solomon↔Augur interface point is
deferred (§7.3) and is not a Phase-1 requirement.

---

## 6. Fail-states

Every documented fail-state. Each is a state a TestWriter can derive a test
from. Cross-references to the relevant contract sections.

| ID | Fail-state | Trigger | Contract behavior | Section |
| --- | --- | --- | --- | --- |
| **FS-1** | Unauthorized peer join | A peer presents an identity not authorized by the intranet's peer-auth policy | Join is rejected; the peer is NOT added to the registry and is NOT searchable. `solomon_join` throws. | §4.1.2, §4.4.1, §4.5.1 |
| **FS-2** | Peer unreachable | A peer fails to respond to a liveness check or a search query within the timeout | The peer is treated as left (liveness) or reported in `unreachablePeers` with `partial: true` (search). Partial results are a valid state, not an error. | §4.1.3, §4.2.2, §4.5.1 |
| **FS-3** | Empty result set | A search returns no matches from any reachable peer | The search returns an empty `results` array. This is a valid state, NOT an error; `solomon_search` does NOT throw. | §4.2.1, §4.2.2, §4.5.1 |
| **FS-4** | Mode invariant violation | A `single`-mode peer attempts an external join/leave/discovery fan-out, or an `intranet`-mode peer reaches across the intranet boundary | The operation is rejected. `solomon_join`/`solomon_leave` throw in `single` mode. | §4.3, §4.5.1 |
| **FS-5** | Empty/whitespace query | `solomon_search` called with an empty or whitespace-only `query` | `solomon_search` throws. | §4.5.1 |
| **FS-6** | Invalid instance type | `solomon_search` called with an `instanceTypes` value outside `zodiac`/`astral`/`astrographer` | `solomon_search` throws. | §4.5.1 |
| **FS-7** | Invalid limit/timeout | `solomon_search` called with `limit` ≤ 0 or `timeout` ≤ 0 | `solomon_search` throws. | §4.5.1 |
| **FS-8** | Roster retrieval failure | The network is unreachable in a way that prevents roster retrieval | `solomon_peers` throws. | §4.5.1 |
| **FS-9** | Invalid/unknown peerId | `solomon_join`/`solomon_leave` called with a `peerId` that is not a known peer | The tool throws. | §4.5.1 |
| **FS-10** | No peers at all | An `intranet`-mode deployment has **no peers at all** (the network has zero peers — none joined, none registered) | Search returns an empty result set with `partial: false` (there is nothing to fan out to) and an empty `unreachablePeers`. This is a valid state, NOT an error. This is distinct from FS-2, where peers exist but are unreachable and `partial` is `true`. | §4.2, §4.3 |

---

## 7. Gaps + costs-benefits

The open questions that block finalization, and the cost/benefit of resolving
them. These are the Solomon-specific instances of the top-level open items in
`docs/pending.md` (#2 MCP surface per tool) plus
Solomon-specific gaps.

### 7.1 Peer-identity / trust model (Phase-2)

- **Gap:** the Phase-2 public-key decentralized trust model is unspecified
  (key distribution, revocation, Sybil resistance, identity binding to
  instances). This is the dominant open question.
- **Cost of resolving:** a substantive cryptographic design effort; cannot be
  done in this contract pass.
- **Benefit of resolving:** enables cross-intranet peer search, which is the
  full realization of Solomon's "decentralized" goal and the managed-service
  Phase-1 target (decision MANAGED-SERVICE-PHASING lists Solomon peers as a
  managed-service component).
- **Recommendation:** keep Phase-2 deferred (§4.4.2). Do not pin Phase-2
  behavior until the Phase-1 contract is implemented and verified.

### 7.2 How a local instance reaches remote peers

- **Gap:** the mechanism by which a local, intranet-only instance (D2) reaches
  remote peers is unspecified. The intranet-only mode (§4.3) confines the
  network to the intranet; the cross-intranet reach mechanism (Firmament
  bridge? a Solomon-specific relay? the managed service?) is not pinned.
- **Cost of resolving:** a design decision on the reach mechanism and its
  interaction with Firmament (edge #3/#17/#18) and the managed service.
- **Benefit of resolving:** unblocks the "many instances as a searchable whole"
  goal across intranets and clarifies the managed-service boundary for Solomon
  peers.
- **Recommendation:** resolve before Phase-1 finalization, since it affects
  whether the intranet-only mode is the only Phase-1 reach path.

### 7.3 The Augur interface point

- **Gap:** decision AUGUR-SOLOMON-BOUNDARY names Augur as a "possible interface
  point" for Solomon, but the concrete interface (which events, in which
  direction) is unspecified.
- **Cost of resolving:** a design decision on the Solomon↔Augur event surface;
  depends on the Augur contract (which is itself resolved for the broker
  mapping, decision BROKER-MAPPING).
- **Benefit of resolving:** lets Solomon publish/receive events through Augur
  for coordination, and clarifies edge #20.
- **Recommendation:** defer until the Augur contract exists. It is not a
  Phase-1 requirement (§5.4).

### 7.4 Search semantics (aggregation/ranking)

- **Gap:** the Phase-1 aggregation contract (§4.2.2) pins grouping by source
  peer but leaves cross-peer ordering unspecified.
- **Cost of resolving:** a design decision on cross-peer ranking/merging.
- **Benefit of resolving:** deterministic, testable cross-instance result
  ordering.
- **Recommendation:** resolve before Phase-1 finalization if deterministic
  ordering is required; otherwise keep the minimal contract and record the
  ordering as an open item.

### 7.5 D4 carve-out scope (Solomon-specific) — RESOLVED (decision
D4-CARVEOUT-SCOPE)

- **Status:** the precise set of Solomon "security configuration features" blocked
  from MCP is pinned here as peer auth/authorization + mode configuration
  (§4.5.3), within the suite-wide minimum set (Firmament auth, Augur broker
  creds, TLS/secret management) + per-tool additions. This resolves
  `docs/pending.md` #10.
- **Remaining work:** confirm the Solomon-specific carve-out is consistent with
  the suite-wide enumeration.
- **Benefit of resolving:** consistent D4 enforcement across the suite.

---

## 8. Cross-references

- `docs/architecture-overview.md` — component registry §4.2 (Solomon IN
  DEVELOPMENT), layering §5.3 (interconnection layer), cross-cutting principles
  §6, open questions §8.
- `docs/integration-matrix.md` — directed edges §3.2 (#7/#8/#9/#20),
  interconnection design §4.2 (Solomon), MCP-GUI parity §5, flows §6.3
  (cross-instance search).
- `docs/decisions.md` — D1–D4, AUGUR-SOLOMON-BOUNDARY, SOLOMON-TRUST-PHASING,
  MANAGED-SERVICE-PHASING, TOP-LEVEL-ARCH, D4-CARVEOUT-SCOPE.
- `docs/pending.md` — open item #2 (MCP surface per tool).
