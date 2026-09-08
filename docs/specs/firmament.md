# Firmament — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31.
- **Tool:** Firmament (PLANNED) — primarily backend/remote tool used to create a
  secure bridge to local instances of other services such as Astral and
  Astrographer (component registry §4.3).
- **Scope:** this is the top-level architecture contract for Firmament. It pins
  the bridge model (tunnel/address-proxy with optional offline caching), the
  mTLS authentication, the optional end-to-end mirroring mode, the
  static-address provisioning, and the MCP surface (D4). It is a documentation
  deliverable only — no code, no tests.
- **Authoritative inputs:** `docs/architecture-overview.md` (component registry
  §4, layering §5, cross-cutting principles §6, open questions §8);
  `docs/integration-matrix.md` (directed edges #3/#17/#18, interconnection
  design §4.2, MCP-GUI parity §5, flows §6.2); `docs/decisions.md` (D1–D4,
  FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW, D2-CLARIFICATION, MANAGED-SERVICE-PHASING,
  TOP-LEVEL-ARCH, D4-CARVEOUT-SCOPE); `docs/pending.md` (open item #2).

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Firmament is **PLANNED** (component registry §4.3). This contract is the
compile-horizon-review deliverable for the Firmament concern. It is derived
from the reviewed proposal and the ACTIVE decisions FIRMAMENT-AUTH and
FIRMAMENT-DATAFLOW (both 2026-08-31), refined by D2-CLARIFICATION and
MANAGED-SERVICE-PHASING. It pins the **bridge model** (§4.1), the **mTLS
authentication** (§4.2), the **optional end-to-end mirroring mode** (§4.3), the
**static-address provisioning** (§4.4), and the **MCP surface** (§4.5),
enumerates the **integration contract** (§5), the **fail-states** (§6), and the
**gaps + costs-benefits** (§7) that block finalization. Because Firmament is
PLANNED, this contract is a forward contract the tool's own repo must honor
once implemented; it does not assert that any implementation exists.

---

## 2. What the proposal asks

### 2.1 Purpose

Firmament is a **primarily backend/remote tool** used to create a **secure
bridge to local instances** of other services such as Astral and Astrographer
(component registry §4.3). It is the interconnection-layer mechanism by which a
local, intranet-internal host (D2) gains a reachable remote presence — most
notably giving **Astral a static web address** that links to the running local
host (integration matrix §3.2 #3, §4.2). It is a **remote/backend** component
in Layer 3 (interconnection), additive and never required for a tool's core
local function (D2, D3).

### 2.2 Scope

- **In scope:** the bridge model (tunnel/address-proxy, optional offline
  caching), the mTLS authentication, the optional end-to-end mirroring mode
  (client keypair → public key to the portaled host), the static-address
  provisioning, the MCP surface (D4), and the security-configuration carve-out
  (bridge credentials/auth are GUI-only).
- **Out of scope:** local event transport (that is Augur — decision
  AUGUR-SOLOMON-BOUNDARY); cross-instance peer search (that is Solomon — see
  `docs/specs/solomon.md`); the Provident graph push format (that is the
  Astrographer/Astral/Emerald concern, decision GRAPH-PUSH-FORMAT); the
  enterprise-broker mapping (that is the Augur concern, decision
  BROKER-MAPPING).

### 2.3 Design goals

1. **Secure remote bridge (D3).** Firmament must let a local instance (Astral,
   Astrographer) be reached from the outside world over a secure bridge, giving
   Astral a static web address (integration matrix §6.2).
2. **Local-first preserved (D2).** The bridge must be a **tunnel/address-proxy**
   that forwards connections to the local host **without storing or relaying
   the data** (decision FIRMAMENT-DATAFLOW). This preserves the D2 local-first
   guarantee: the local instance remains the source of truth and the data does
   not transit through Firmament's storage.
3. **Mutual authentication (FIRMAMENT-AUTH).** The bridge authenticates with
   **mutual TLS (mTLS)** — both the Firmament host and the local instance
   present certificates.
4. **Optional end-to-end mirroring (FIRMAMENT-AUTH).** An optional mode where
   the Firmament host can **NEVER view unencrypted web-app data** for a session:
   the client generates a key-pair on initial access and passes the public key
   to the Astral portaled host, which sends the data encrypted so only the
   client can read it.
5. **MCP-GUI parity (D4).** Every non-security design feature must be reachable
   through both the GUI and optionally exposable MCP endpoints. **Bridge
   credentials/authentication are the security-configuration carve-out and are
   GUI-only** (integration matrix §5).
6. **Managed-service Phase-1 component (MANAGED-SERVICE-PHASING).** Firmament is
   a Phase-1 managed-service component (remote/backend), per decision
   MANAGED-SERVICE-PHASING.

---

## 3. Feasibility verdict

**Verdict: FEASIBLE in principle, but the security complexity (reverse-tunnel /
NAT-traversal) is the dominant risk and must be pinned before implementation.**

Reasoning:

1. **The data-flow decision makes the core tractable.** Decision
   FIRMAMENT-DATAFLOW pins the bridge as a **tunnel/address-proxy** that
   forwards connections without storing/relaying data. This is a well-understood
   pattern (reverse tunnel / NAT-traversal) and preserves D2. The core bridge
   contract (§4.1) is implementable and testable.
2. **mTLS is a mature, implementable mechanism.** Mutual TLS is a standard,
   well-specified authentication mechanism. The mTLS contract (§4.2) is
   implementable with existing TLS tooling. The main risk is certificate
   lifecycle (issuance, rotation, revocation), which this contract pins as
   fail-states (§6).
3. **The end-to-end mirroring mode is the highest-risk feature.** The optional
   mirroring mode (client keypair → public key to the portaled host, encrypted
   data only the client can read) is a substantive cryptographic design problem:
   key generation, key distribution to the portaled host, per-session key
   binding, and the guarantee that the Firmament host never holds the private
   key or plaintext. It is feasible but must be pinned precisely (§4.3) and is
   the primary source of fail-states (§6).
4. **Reverse-tunnel / NAT-traversal is the operational risk.** The bridge must
   work when the local instance is behind NAT (the common case for a local
   intranet host). The outbound-connection model (the local instance dials out
   to the Firmament host, which then forwards inbound connections) is the
   standard solution and is assumed here (§4.1.2), but the NAT-traversal
   specifics (keepalive, reconnection, address stability) are not fully pinned
   and are recorded as a gap (§7.3).
5. **Status caveat.** Firmament is PLANNED and has no folder in this top-level
   repo (decision TOP-LEVEL-ARCH). This contract is the top-level contract the
   tool's own repo must honor; it does not assert that any implementation
   exists.

**Net:** the core bridge (tunnel/address-proxy + mTLS) is feasible and should
be pinned now. The end-to-end mirroring mode is feasible but is the dominant
security risk and must be pinned precisely. The NAT-traversal specifics and the
MCP surface are the two gaps that must be resolved before the contract can be
finalized (§7).

---

## 4. Behavior contract

This section is the concrete contract a TestWriter can derive states from. It
pins the Firmament behavior. Every method/API, its signature, return shape, and
throw patterns are enumerated. Section numbers are cross-referenced.

### 4.1 Bridge model

#### 4.1.1 Tunnel / address-proxy (FIRMAMENT-DATAFLOW)

- **Model:** the Firmament bridge is a **tunnel/address-proxy**. The remote
  endpoint (Firmament host) forwards connections to the local host **without
  storing or relaying the data** (decision FIRMAMENT-DATAFLOW). The local
  instance remains the source of truth; Firmament is a transport, not a store.
- **Data-flow invariant:** Firmament must never persist the payload of a bridged
  connection. It may forward bytes in transit, but it must not store them.
  Violating this invariant is a fail-state (see §6, fail-state FS-6).
- **D2 preservation:** because the bridge is a tunnel/address-proxy (not a
  relay that stores data), the D2 local-first guarantee is preserved: the local
  instance's data does not transit through Firmament's storage (integration
  matrix §4.2, §6.2).

#### 4.1.2 Connection model

- **Outbound dial:** the local instance (Astral/Astrographer) dials **out** to
  the Firmament host to establish the bridge. This is the standard
  NAT-traversal approach: the local host initiates the connection, so no
  inbound port is required on the local network.
- **Inbound forwarding:** once the bridge is established, the Firmament host
  forwards inbound connections (from remote users) to the local host over the
  established tunnel.
- **Bridge lifecycle:** a bridge is established (dial + mTLS handshake),
  remains open while the local instance is reachable, and is torn down on
  disconnect or failure. See §4.1.3 for the state model.

#### 4.1.3 Bridge state model

- **States:** `disconnected` (no bridge), `connecting` (dial in progress),
  `connected` (bridge established, forwarding), `offline-caching` (local
  instance unreachable; optional cache serving), `failed` (bridge could not be
  established or was torn down by an error).
- **State transitions:** `disconnected → connecting → connected` on a
  successful dial + mTLS handshake; `connected → disconnected` on graceful
  teardown; `connected → offline-caching` when the local instance becomes
  unreachable and offline caching is enabled; `connected → failed` on an
  unrecoverable error (see §6).
- **Bridge status is a non-security feature** and is exposed through both the GUI
  and MCP (integration matrix §5: "Bridge status MCP tool").

#### 4.1.4 Optional offline caching

- **Offline caching:** when the local instance is unreachable, Firmament may
  serve cached responses from a prior session, if offline caching is enabled.
  This is **optional** (decision FIRMAMENT-DATAFLOW).
- **Cache semantics:** the cache holds responses from prior bridged sessions.
  When the local instance is offline and caching is enabled, the bridge serves
  cached responses and reports the state as `offline-caching`. When caching is
  disabled, an unreachable local instance is a fail-state (see §6, fail-state
  FS-2).
- **Cache is a data-flow concern:** the cache is the one place Firmament stores
  data (cached responses). This is an explicit, documented exception to the
  no-store invariant (§4.1.1) and is **optional** — it must be disabled by
  default or clearly opt-in, and its contents are subject to the mirroring-mode
  encryption rules (§4.3) when mirroring is active.

### 4.2 mTLS authentication (FIRMAMENT-AUTH)

- **Mechanism:** the bridge authenticates with **mutual TLS (mTLS)** — both the
  Firmament host and the local instance present certificates during the TLS
  handshake (decision FIRMAMENT-AUTH).
- **Certificate requirements:** each side must present a valid certificate
  signed by a trusted CA (or a mutually-trusted CA chain). The handshake
  succeeds only if both sides present valid, trusted certificates.
- **Handshake result:** on success, the bridge is established and the state
  transitions to `connected` (§4.1.3). On failure, the handshake fails and the
  bridge is not established (see §6, fail-state FS-1).
- **Certificate lifecycle:** certificate issuance, rotation, and revocation are
  **security-configuration features** and are **GUI-only** (D4 carve-out,
  integration matrix §5). They are NOT exposed through MCP.
- **D4 carve-out:** bridge authentication/authorization configuration is the
  primary D4 security-configuration carve-out (decision FIRMAMENT-AUTH;
  integration matrix §5).

### 4.3 Optional end-to-end mirroring mode (FIRMAMENT-AUTH)

- **Purpose:** an optional mode where the Firmament host can **NEVER view
  unencrypted web-app data** for a session (decision FIRMAMENT-AUTH).
- **Key-pair generation:** the **client** generates a key-pair on **initial
  access** to the bridged service.
- **Public-key handoff:** the client passes the **public key** to the **Astral
  portaled host** (the local instance being bridged).
- **Encrypted data flow:** the portaled host sends the data **encrypted** so
  that **only the client** can read it (the client holds the private key; the
  Firmament host never holds the private key or the plaintext).
- **Mirroring invariant:** when mirroring mode is active for a session, the
  Firmament host must never be able to decrypt the session's web-app data. It
  may forward the encrypted bytes, but it must not hold the private key or the
  plaintext. Violating this invariant is a fail-state (see §6, fail-state FS-5).
- **Mirroring is optional:** mirroring mode is not the default; it is enabled
  per-session or per-bridge by configuration. When not enabled, the bridge
  operates in the standard mTLS-authenticated tunnel mode (§4.2).
- **Mirroring configuration is a security-configuration feature** and is
  **GUI-only** (D4 carve-out). It is NOT exposed through MCP.

### 4.4 Static-address provisioning

- **Purpose:** Firmament gives Astral a **static web address** that links to the
  running local host (integration matrix §3.2 #3, §6.2).
- **Provisioning:** when Astral connects to a Firmament remote (§4.1.2), the
  Firmament host provisions a static address for the bridged local host. The
  address is stable across reconnections (the local host's address does not
  change when the tunnel re-establishes).
- **Address result:** on success, the bridge is reachable at the static address.
  On failure, the address is not provisioned (see §6, fail-state FS-3).
- **Static-address management is a non-security feature** and is exposed through
  both the GUI and MCP (integration matrix §5: "static-address management" GUI
  surface, "Bridge status MCP tool" MCP surface). **Bridge credentials** (the
  auth material for the bridge) are the carve-out and are GUI-only.

### 4.5 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security design feature. Firmament's
MCP surface is enumerated below. **Bridge credentials/authentication,
certificate lifecycle, and mirroring-mode configuration are security-
configuration features and are GUI-only** (D4 carve-out, integration matrix
§5). They are NOT MCP-exposed.

#### 4.5.1 MCP tools (enumerated)

| Tool | Signature | Return shape | Throw patterns |
| --- | --- | --- | --- |
| `firmament_bridge_status` | `() → BridgeStatus` | `BridgeStatus = { bridgeId, state: ("disconnected"\|"connecting"\|"connected"\|"offline-caching"\|"failed"), localInstance: ("astral"\|"astrographer"), staticAddress?: string, mirroring: boolean }` | Throws on: no bridge configured for the queried instance (FS-7). Does NOT throw on `disconnected`/`offline-caching`/`failed` states — those are valid states, not errors. |
| `firmament_connect` | `(localInstance: ("astral"\|"astrographer")) → BridgeStatus` | `BridgeStatus` (as above) | Throws on: mTLS handshake failure (FS-1); invalid/unknown `localInstance` (FS-8); bridge already connected (FS-9). |
| `firmament_disconnect` | `(bridgeId: string) → BridgeStatus` | `BridgeStatus` (as above) | Throws on: invalid/unknown `bridgeId` (FS-10); bridge not connected (FS-11). |
| `firmament_static_address` | `(bridgeId: string) → StaticAddressResult` | `StaticAddressResult = { bridgeId, staticAddress: string, provisioned: boolean }` | Throws on: invalid/unknown `bridgeId` (FS-10); static address unavailable (FS-3); bridge not connected (FS-11). |
| `firmament_offline_cache` | `(bridgeId: string, enabled: boolean) → CacheResult` | `CacheResult = { bridgeId, offlineCaching: boolean }` | Throws on: invalid/unknown `bridgeId` (FS-10); offline caching not supported for the bridge (FS-12). |

#### 4.5.2 GUI surface (parity)

The GUI exposes the same non-security features as the MCP tools: a bridge-status
UI (equivalent to `firmament_bridge_status`), connect/disconnect controls
(equivalent to `firmament_connect` / `firmament_disconnect`), static-address
management (equivalent to `firmament_static_address`), and offline-cache
controls (equivalent to `firmament_offline_cache`). The GUI additionally
exposes the security-configuration features that are MCP-blocked: bridge
credentials/authentication, certificate lifecycle (issuance/rotation/
revocation), and mirroring-mode configuration.

#### 4.5.3 D4 parity rule

Any non-security feature reachable through only one surface (GUI or MCP) is a
D4 violation and a review finding (integration matrix §5). The security carve-out
for Firmament is: **bridge credentials/authentication, certificate lifecycle,
and mirroring-mode configuration** (integration matrix §5; decision
FIRMAMENT-AUTH).

---

## 5. Integration contract

Each of Firmament's directed edges from the integration matrix (§3.2). Mechanism
legend: `BRIDGE` = Firmament bridge.

### 5.1 Edge #3 — Astral → Firmament (data)

- **Direction:** Astral → Firmament.
- **Mechanism:** `BRIDGE`.
- **Integration status:** PLANNED.
- **Value:** Astral connects to a Firmament remote to gain a **static web
  address** linking to the running local host (integration matrix §3.2 #3, §6.2).
- **Contract:** Astral dials out to the Firmament host (§4.1.2), authenticates
  via mTLS (§4.2), and receives a static address (§4.4). Remote users reach the
  local wiki through the Firmament-provided address. The bridge is
  authenticated via GUI-only security configuration (D4 carve-out, integration
  matrix §6.2 step 3). This is the flagship Firmament flow (integration matrix
  §6.2: local wiki gains a public address).

### 5.2 Edge #17 — Firmament → Astral (data)

- **Direction:** Firmament → Astral.
- **Mechanism:** `BRIDGE`.
- **Integration status:** PLANNED.
- **Value:** secure bridge to the local Astral instance (integration matrix §3.2
  #17).
- **Contract:** Firmament forwards inbound connections to the local Astral
  instance over the established tunnel (§4.1.2). This is the reverse direction
  of edge #3: Astral dials out (#3), Firmament forwards inbound traffic to
  Astral (#17). The two edges form the bidirectional bridge.

### 5.3 Edge #18 — Firmament → Astrographer (data)

- **Direction:** Firmament → Astrographer.
- **Mechanism:** `BRIDGE`.
- **Integration status:** PLANNED.
- **Value:** secure bridge to the local Astrographer instance (integration matrix
  §3.2 #18).
- **Contract:** Firmament forwards inbound connections to the local Astrographer
  instance over the established tunnel (§4.1.2). The bridge model, mTLS
  authentication, and optional mirroring mode apply identically to Astrographer
  as to Astral (§4.1–§4.3). The mirroring-mode public-key handoff (§4.3) is
  specified against the "Astral portaled host" in decision FIRMAMENT-AUTH; for
  edge #18 the portaled host is the Astrographer instance, and the same
  handoff/encryption contract applies.

**Augur surface (out of scope).** Firmament has **no Augur surface**. It is a
bridge/transport tool, not a local event producer or consumer; it neither
publishes nor subscribes to suite events (edges #5/#6). Local event transport is
Augur's concern (decision AUGUR-SOLOMON-BOUNDARY), and Firmament's bridge
activity is not surfaced as events in this contract.

---

## 6. Fail-states

Every documented fail-state. Each is a state a TestWriter can derive a test
from. Cross-references to the relevant contract sections.

| ID | Fail-state | Trigger | Contract behavior | Section |
| --- | --- | --- | --- | --- |
| **FS-1** | mTLS handshake failure | Either side presents a missing, invalid, expired, or untrusted certificate during the TLS handshake | The handshake fails; the bridge is NOT established; state stays `disconnected` or transitions to `failed`. `firmament_connect` throws. | §4.1.3, §4.2, §4.5.1 |
| **FS-2** | Bridge offline (local instance unreachable) | The local instance becomes unreachable after the bridge was established | If offline caching is enabled, the bridge serves cached responses and reports `offline-caching` (a valid state). If caching is disabled, the bridge reports `failed`/`disconnected`; `firmament_bridge_status` does NOT throw (it reports the state). | §4.1.3, §4.1.4, §4.5.1 |
| **FS-3** | Static address unavailable | The Firmament host cannot provision a static address for the bridged local host (e.g. address pool exhausted, provisioning service down) | The address is not provisioned; `firmament_static_address` throws. The bridge itself may still be connected. | §4.4, §4.5.1 |
| **FS-4** | Mirroring-mode key mismatch | The client's public key does not match the private key used to decrypt, or the portaled host encrypts with a key the client cannot decrypt | The client cannot decrypt the session data; the session is unusable. This is a fail-state of the mirroring session. | §4.3 |
| **FS-5** | Mirroring invariant violation | The Firmament host holds the private key or plaintext for a mirroring-mode session | This violates the mirroring invariant (Firmament host can never view unencrypted data). It is a fail-state and a security finding. | §4.3 |
| **FS-6** | No-store invariant violation | Firmament persists the payload of a bridged connection outside the optional offline cache | This violates the tunnel/address-proxy no-store invariant. It is a fail-state and a security finding. | §4.1.1, §4.1.4 |
| **FS-7** | No bridge configured | `firmament_bridge_status` called for an instance with no bridge configured | `firmament_bridge_status` throws. | §4.5.1 |
| **FS-8** | Invalid/unknown localInstance | `firmament_connect` called with a `localInstance` outside `astral`/`astrographer` | `firmament_connect` throws. | §4.5.1 |
| **FS-9** | Bridge already connected | `firmament_connect` called while the bridge is already `connected` | `firmament_connect` throws. | §4.5.1 |
| **FS-10** | Invalid/unknown bridgeId | `firmament_disconnect`/`firmament_static_address`/`firmament_offline_cache` called with a `bridgeId` that is not a known bridge | The tool throws. | §4.5.1 |
| **FS-11** | Bridge not connected | `firmament_disconnect`/`firmament_static_address` called while the bridge is not `connected` | The tool throws. | §4.5.1 |
| **FS-12** | Offline caching not supported | `firmament_offline_cache` called for a bridge that does not support offline caching | `firmament_offline_cache` throws. | §4.5.1 |

---

## 7. Gaps + costs-benefits

The open questions that block finalization, and the cost/benefit of resolving
them. These are the Firmament-specific instances of the top-level open items in
`docs/pending.md` (#2 MCP surface per tool) plus
Firmament-specific gaps.

### 7.1 MCP surface (top-level open item #2)

- **Gap:** the exact MCP surface per tool is not yet enumerated at the top level
  (`docs/pending.md` #2). This contract pins a proposed Firmament MCP surface
  (§4.5.1), but it is a proposal, not a ratified top-level enumeration.
- **Cost of resolving:** a top-level enumeration of each tool's MCP tools and
  their signatures, so D4 parity can be verified across the suite.
- **Benefit of resolving:** consistent, verifiable D4 parity; lets a TestWriter
  derive the full MCP state set for Firmament.
- **Recommendation:** ratify the §4.5.1 surface as part of the top-level MCP
  enumeration.

### 7.2 D4 security-configuration carve-out scope — RESOLVED (decision
D4-CARVEOUT-SCOPE)

- **Status:** the precise set of "security configuration features" blocked from MCP
  is the minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
  per-tool additions. This contract pins the Firmament-specific carve-out as
  bridge credentials/authentication, certificate lifecycle, and mirroring-mode
  configuration (§4.5.3). This resolves `docs/pending.md` #10.
- **Remaining work:** confirm the Firmament-specific carve-out is consistent
  with the suite-wide enumeration.
- **Benefit of resolving:** consistent D4 enforcement across the suite.

### 7.3 NAT-traversal / reverse-tunnel specifics

- **Gap:** the bridge assumes an outbound-dial model (§4.1.2) but the
  NAT-traversal specifics are not fully pinned: keepalive interval, reconnection
  policy, address stability across reconnects, and the behavior when the local
  network's NAT changes.
- **Cost of resolving:** a design decision on the tunnel keepalive/reconnect
  semantics and their interaction with the static-address guarantee (§4.4).
- **Benefit of resolving:** deterministic, testable bridge lifecycle behavior
  behind NAT, which is the common case for a local intranet host.
- **Recommendation:** resolve before implementation, since it affects the
  bridge state model (§4.1.3) and the static-address guarantee (§4.4).

### 7.4 Mirroring-mode key lifecycle

- **Gap:** the end-to-end mirroring mode (§4.3) pins the key-pair generation and
  public-key handoff, but the key lifecycle is not fully specified: key
  rotation, key revocation, per-session vs per-bridge key binding, and the
  behavior when the client's private key is lost.
- **Cost of resolving:** a cryptographic design decision on the mirroring key
  lifecycle.
- **Benefit of resolving:** a complete, testable mirroring contract and a
  defined recovery path for lost keys.
- **Recommendation:** resolve before implementation; the mirroring mode is the
  highest-risk feature (§3) and its key lifecycle is a fail-state source (§6,
  FS-4/FS-5).

### 7.5 Offline-cache interaction with mirroring

- **Gap:** the optional offline cache (§4.1.4) stores cached responses, but its
  interaction with the mirroring mode (§4.3) is not fully pinned: whether cached
  responses are encrypted under the mirroring key, and whether the cache can
  serve data the Firmament host could otherwise not view.
- **Cost of resolving:** a design decision on cache encryption and the
  mirroring-mode cache boundary.
- **Benefit of resolving:** preserves the mirroring invariant (§4.3) even when
  the cache is active.
- **Recommendation:** resolve before implementation; the cache is the one
  documented exception to the no-store invariant (§4.1.4) and must not leak
  mirroring-mode plaintext.

---

## 8. Cross-references

- `docs/architecture-overview.md` — component registry §4.3 (Firmament
  PLANNED), layering §5.3 (interconnection layer), cross-cutting principles §6,
  open questions §8.
- `docs/integration-matrix.md` — directed edges §3.2 (#3/#17/#18),
  interconnection design §4.2 (Firmament), MCP-GUI parity §5, flows §6.2 (local
  wiki gains a public address).
- `docs/decisions.md` — D1–D4, FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW,
  D2-CLARIFICATION, MANAGED-SERVICE-PHASING, TOP-LEVEL-ARCH, D4-CARVEOUT-SCOPE.
- `docs/pending.md` — open item #2 (MCP surface per tool).
- `docs/specs/solomon.md` — the sibling interconnection-layer contract; §7.2
  (how a local instance reaches remote peers) references the Firmament bridge as
  a possible reach mechanism.
