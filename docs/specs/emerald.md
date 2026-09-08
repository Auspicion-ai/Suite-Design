# Emerald — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31.
- **Tool lifecycle:** PLANNED (see `docs/architecture-overview.md` §4.3, `docs/integration-matrix.md` §3.1).
- **Companion docs:** `docs/architecture-overview.md` (component registry §4, layering §5, cross-cutting principles §6, integration summary §7, open questions §8); `docs/integration-matrix.md` (directed edges §3.2, interconnection design §4, MCP-GUI parity §5, flow examples §6, open questions §7); `docs/decisions.md` (ACTIVE decisions, esp. EMERALD-CORDIS-GATE, D2-CLARIFICATION, D4, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE); `docs/pending.md` (open question #2).
- **Format:** compile-horizon-review (status / what the proposal asks / feasibility verdict / behavior contract / integration contract / fail-states / gaps + costs-benefits). This is a documentation deliverable only — no code, no tests.

---

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

Emerald is a **PLANNED** tool. This contract pins the behavior Emerald's own repo
must honor once it is built. It is derived from the top-level architecture
(`docs/architecture-overview.md`), the directed integration edges
(`docs/integration-matrix.md` §3.2), and the ACTIVE decisions
(`docs/decisions.md`). The single most consequential pin is the **Cordis gate**
(decision EMERALD-CORDIS-GATE, 2026-08-31): Emerald's "customize/build plugins
for an existing Auspicion app, including itself" feature is **blocked** until
Provident-Cordis lands. This contract pins that gate (§4.3) and flags the
gated feature as **BLOCKED** throughout. Two items that would finalize this
contract remain OPEN and are flagged inline (§4.5, §7): the exact MCP surface
(`docs/pending.md` #2) and the Cordis gate itself (a dependency, not a
top-level open question). The Provident graph-push format (`docs/pending.md`
#9) and the D4 security-configuration carve-out scope (`docs/pending.md` #10)
are RESOLVED (decisions GRAPH-PUSH-FORMAT and D4-CARVEOUT-SCOPE). Until the MCP
surface resolves, the provisional MCP pins in this contract govern and are
marked **PROVISIONAL**.

---

## 2. What the proposal asks

**Purpose.** Emerald is a **web development app for building webpages and apps
in the Provident framework** (`docs/architecture-overview.md` §4.3). It is the
suite's design/authoring studio: it builds Provident pages and apps, connects
to an existing Astral instance to export new pages or manage existing ones, and
is planned to customize or build plugins for an existing Auspicion app —
including itself (the self-customization feature is gated on Cordis,
`docs/architecture-overview.md` §4.3, `docs/decisions.md` EMERALD-CORDIS-GATE).

**Scope.**
- Build webpages and apps in the Provident framework (the page/app-building
  model, §4.1).
- Connect to an existing Astral instance to **export new pages or manage
  existing ones** — Emerald is Astral's design studio
  (`docs/architecture-overview.md` §4.3, §7; `docs/integration-matrix.md` §3.2
  #4).
- Edit/build on Astrographer documentation graphs (edges #15, #21,
  `docs/integration-matrix.md` §3.2).
- Customize or build plugins for an existing Auspicion app, including itself —
  **BLOCKED until Provident-Cordis lands** (decision EMERALD-CORDIS-GATE; §4.3).
- Provide a management surface reachable through both the GUI and MCP (D4).

**Design goals.**
- **Local-first (D2):** Emerald must run fully self-hosted with no cloud
  dependency for its core authoring function. The Astral/Astrographer
  connections are additive, opt-in utilities, never required for core function
  (`docs/decisions.md` D2, D2-CLARIFICATION).
- **Interconnection (D3):** Emerald both gains (edits Astrographer graphs,
  manages Astral pages) and provides (exports pages, builds plugins) utility
  when combined with other tools (`docs/decisions.md` D3).
- **MCP-GUI parity (D4):** every non-security design feature is reachable
  through both the GUI and optionally exposable MCP endpoints; security
  configuration is GUI-only (`docs/decisions.md` D4, `docs/integration-matrix.md`
  §5).
- **Foundation:** Emerald is planned to use the **Provident-Electron** base
  template (`docs/architecture-overview.md` §4.1, `docs/pending.md` UPSTREAM),
  and is built on the Provident graph model (Layer 1)
  (`docs/architecture-overview.md` §5.1–5.2).

**What this contract does NOT cover.** Emerald's own source, tests, or
implementation. Astral's and Astrographer's receive-side behavior is owned by
their own contracts; this contract pins Emerald's build-side and push-side
contract. Provident-Cordis's internal design (owned by the Provident-DSL/Cordis
concern) is referenced only at Emerald's gate boundary (§4.3).

---

## 3. Feasibility verdict

**Verdict: FEASIBLE for the core authoring + Astral/Astrographer edges;
CONDITIONAL on the Cordis gate for the plugin-customization feature.**

Emerald's core is architecturally well-scoped and consistent with the ACTIVE
decisions. The local-first authoring core (D2) is a Provident-Electron app that
builds Provident graphs and renders them for preview. The interconnection edges
are all PLANNED and their mechanisms are already pinned in the matrix
(`docs/integration-matrix.md` §3.2): graph push to Astral (#4), graph
edit/build with Astrographer (#15, #21), and plugin customization of Auspicion
apps (#16). The Cordis gate (EMERALD-CORDIS-GATE) is a **hard, explicit
dependency**: the plugin-customization feature cannot be built until
Provident-Cordis lands, and this contract pins that gate rather than
speculating on the gated behavior.

**Feasibility risks / conditions:**
1. **Cordis gate (EMERALD-CORDIS-GATE, 2026-08-31).** Emerald's
   "customize/build plugins for an existing Auspicion app, including itself"
   feature is **blocked** until Provident-Cordis lands (`docs/decisions.md`).
   This is the dominant feasibility condition. The gated feature is pinned as
   **BLOCKED** (§4.3) and its behavior is **not** specified beyond the gate
   boundary; a TestWriter must NOT derive gated-feature states from this
   contract until the gate lifts.
2. **Graph-push format is RESOLVED** (decision GRAPH-PUSH-FORMAT). Emerald's
   push-side contract to Astral (#4) and its graph edit/build with Astrographer
   (#15, #21) use the canonical `provident-graph/1` schema version + idempotency
   requirement (§4.2).
3. **MCP surface is OPEN** (`docs/pending.md` #2). D4 requires parity, but the
   exact MCP tool set is not enumerated. This contract enumerates a
   **PROVISIONAL** MCP surface (§4.5) to be reconciled when #2 resolves.
4. **D4 carve-out scope is RESOLVED** (decision D4-CARVEOUT-SCOPE). The precise
   set of "security configuration features" blocked from MCP is the minimum set
   (Firmament auth, Augur broker creds, TLS/secret management) + per-tool
   additions. This contract pins the minimum set for Emerald (§4.5) per the
   matrix §5 minimum (TLS/secret management; Emerald has no Firmament/Augur
   credentials of its own, so its carve-out is narrower than Astral's).
5. **Dependency on Provident-Electron / Provident-SSR / Provident-DSL /
   Provident-Cordis.** Emerald's feasibility rests on the Provident foundation
   (Layer 1). Provident-SSR and Provident-Electron are EXISTING
   (`docs/architecture-overview.md` §4.1); Provident-DSL and Provident-Cordis
   are PLANNED (§4.3). The core authoring feature needs only the EXISTING
   foundation; the plugin-customization feature needs the PLANNED Cordis
   extension, which is exactly why the gate exists.

**Conclusion.** Emerald is feasible as specified for its core authoring and its
Astral/Astrographer edges. The plugin-customization feature is **conditionally
feasible** — it is blocked on the Cordis gate and must not be built or tested
until the gate lifts. The one OPEN item (#2, MCP surface) is a
documentation/contract-resolution task, not an architectural blocker; the
PROVISIONAL MCP pins in this contract keep the TestWriter unblocked for the
non-gated features.

---

## 4. Behavior contract

This is the concrete contract a TestWriter can derive states and fail-states
from. Section numbering is referenced throughout the rest of this document.

### 4.1 The page/app-building model (Provident framework)

Emerald is an **authoring tool** for Provident pages and apps. A **project** is
the unit of authoring: a Provident graph (rendered by Provident-SSR) plus its
metadata and its target (where it will be exported). Emerald's core function is
to create, edit, preview, and export these projects.

**Project identity.** Each project has a stable **project id** (a string,
unique within an Emerald instance) and a **name** (human-readable). The project
id is the idempotency key for exports (§4.2). A project is authored against the
Provident graph model (Layer 1) and rendered for preview by Provident-SSR.

**Project states.** A project is in exactly one of:
- **DRAFT** — being authored; not yet exported anywhere.
- **EXPORTED** — successfully exported to a target (an Astral instance, §4.2);
  the project is the source of truth and can be re-exported.
- **ARCHIVED** — removed from the active authoring surface; retained, not
  re-exportable through the normal surface.

**Authoring operations (each with a GUI and MCP form, §4.5):**
- **Create project** — create a new DRAFT project with a Provident graph.
- **Edit project** — modify a project's Provident graph (add/remove/change
  nodes and edges).
- **Preview project** — render the project's graph via Provident-SSR for
  preview (local, no target required; D2).
- **Rename project** — change a project's name.
- **Archive project** — transition a DRAFT or EXPORTED project to ARCHIVED.
- **Delete project** — remove a project from the store (not recoverable
  through the normal surface).

**State-transition validity.** The valid transitions are exactly:
DRAFT→EXPORTED, DRAFT→ARCHIVED, EXPORTED→DRAFT (re-open for editing),
EXPORTED→ARCHIVED. Any other transition (e.g. ARCHIVED→EXPORTED, ARCHIVED→DRAFT)
is invalid and rejected (§6.5).

**Preview is local-first.** Preview requires no Astral or Astrographer
connection (D2). A project can be authored and previewed entirely standalone.

### 4.2 Astral connection — export/manage pages

Emerald connects to an existing Astral instance to **export new pages or manage
existing ones** (`docs/integration-matrix.md` §3.2 #4). Emerald is Astral's
design studio. The push format is **RESOLVED** (decision GRAPH-PUSH-FORMAT):
the export payload is a Provident graph serialized as JSON, versioned by a
**schema version** field. **Canonical schema version: `provident-graph/1`**,
with mandatory idempotency `(unitId, revision, contentHash)` and an honored
`state` field.

**Export request contract (push-side).** An export is a request carrying:
- the **schema version** (must equal the supported version, else §6.1);
- the **unit id** (the Astral-side idempotency key; §4.1 of the Astral
  contract);
- the **Provident graph** payload;
- optional **slug** and **title**;
- the **source tool** identifier (Emerald).

**Idempotency requirement (canonical, decision GRAPH-PUSH-FORMAT).** An export is
**idempotent per unit id**: re-exporting the same unit id with the same content
hash is a no-op that returns success without changing state or timestamps; an
export with a different content hash **updates** the existing unit. This is the
mandatory idempotency guarantee of the graph-push format and is relevant
to Cordis (`docs/architecture-overview.md` §8 #4, `docs/pending.md` #9). The
conflict semantics are pinned as: **an export with a lower last-modified
timestamp than the stored unit is rejected** (§6.3).

**Export state transitions (project side).**
- New project id → project transitions DRAFT→EXPORTED on success.
- Existing project id, same content hash → no-op success (idempotent); project
  stays in its current state.
- Existing project id, different content hash → project re-exported (graph
  replaced, last-modified bumped); state unchanged (an EXPORTED project stays
  EXPORTED).
- Existing project id, stale timestamp → rejected (§6.3).

**Manage existing pages.** Beyond exporting new pages, Emerald can **manage
existing Astral-hosted pages** through the Astral management surface (§4.3 of
the Astral contract): list, get, publish, unpublish, delete, update metadata.
These operations are reachable through both the GUI and MCP (§4.5) and are
subject to Astral's own fail-states (duplicate slug, invalid transition, etc. —
see the Astral contract §6).

**Export authorization.** An export must be authenticated as coming from a known
suite tool. The exact credential mechanism is OPEN (see §4.5 carve-out); the
minimum requirement is that an unauthenticated export is rejected (§6.2).

### 4.3 Plugin-customization model — GATED on Cordis

Emerald is planned to **customize or build plugins for an existing Auspicion
app, including itself** (`docs/architecture-overview.md` §4.3,
`docs/integration-matrix.md` §3.2 #16). This feature is **BLOCKED** by decision
**EMERALD-CORDIS-GATE (2026-08-31)**: it cannot be started until **Provident-
Cordis lands** (`docs/decisions.md`).

**The gate (pinned).** The gate is a **hard, binary dependency**: the
plugin-customization feature is **not buildable, not testable, and not
specified** until Provident-Cordis is available. Provident-Cordis is a PLANNED
extension built on Provident-DSL that makes the framework compliant with the
Cordis meta-framework specifications for maximal idempotency and modifiability
(`docs/architecture-overview.md` §4.3, §5.1). The gate exists because
customizing/building plugins for an existing app — especially Emerald itself —
requires the idempotency and modifiability guarantees that only Cordis provides.

**Gated behavior (NOT specified).** The concrete plugin-customization contract
(plugin model, plugin API, self-customization mechanics, idempotency semantics)
is **out of scope** for this contract. A TestWriter must NOT derive
plugin-customization states from this document. The gated feature is flagged as
**BLOCKED** in every relevant section (§2, §3, §4.3, §5.3, §6.6, §7.4).

**Gate states.** The gate is in exactly one of:
- **CLOSED** — Provident-Cordis has not landed; the plugin-customization
  feature is unavailable. This is the current state (2026-08-31).
- **OPEN** — Provident-Cordis has landed; the plugin-customization feature may
  be designed, built, and tested. This contract must be revised to pin the
  gated behavior before any implementation.

**Gate invariant.** While the gate is CLOSED, no plugin-customization operation
may be exposed through the GUI or MCP, and no plugin-customization state may be
reachable. Attempting a plugin-customization operation while the gate is CLOSED
is a fail-state (§6.6).

### 4.4 Astrographer graph edit/build

Emerald can **edit or build on Astrographer documentation graphs** (edges #15,
#21, `docs/integration-matrix.md` §3.2). Astrographer documentation graphs are
editable/built on in Emerald (#15, inbound to Emerald); Emerald edits/builds on
Astrographer documentation graphs (#21, outbound from Emerald). Both directions
travel as Provident graphs (`GRAPH`) or through the MCP surface (`MCP`).

**Graph edit/build model.** A project in Emerald can be **opened from** an
Astrographer graph (inbound, #15) or **pushed to** Astrographer as an updated
graph (outbound, #21). The graph-push format is the same canonical format as
§4.2 (decision GRAPH-PUSH-FORMAT); the schema version `provident-graph/1`
governs.

**Edit/build operations.**
- **Open from Astrographer** — load an Astrographer documentation graph into an
  Emerald project for editing (inbound, #15).
- **Push to Astrographer** — export an edited Emerald project back to
  Astrographer as an updated documentation graph (outbound, #21).

**Idempotency.** The same idempotency requirement as §4.2 applies: pushes are
idempotent per unit id, and a stale push is rejected (§6.3).

### 4.5 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security feature. The exact MCP surface
is OPEN (`docs/pending.md` #2). **PROVISIONAL MCP surface** (to be reconciled
when #2 resolves):

| MCP tool | Signature (provisional) | Maps to (§4.1–§4.4) | Carve-out |
| --- | --- | --- | --- |
| `emerald_create_project` | `(name: string, graph: Graph) → Project` | Create project (§4.1) | — |
| `emerald_edit_project` | `(project_id: string, graph: Graph) → Project` | Edit project (§4.1) | — |
| `emerald_preview_project` | `(project_id: string) → RenderedPreview` | Preview project (§4.1) | — |
| `emerald_rename_project` | `(project_id: string, name: string) → Project` | Rename project (§4.1) | — |
| `emerald_archive_project` | `(project_id: string) → Project` | Archive project (§4.1) | — |
| `emerald_delete_project` | `(project_id: string) → Project` | Delete project (§4.1) | — |
| `emerald_export_page` | `(project_id: string, schema_version, unit_id, slug?, title?) → ExportResult` | Export to Astral (§4.2) | — |
| `emerald_list_astral_units` | `() → Unit[]` | Manage existing Astral pages (§4.2) | — |
| `emerald_get_astral_unit` | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald_publish_astral_unit` | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald_unpublish_astral_unit` | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald_delete_astral_unit` | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald_open_from_astrographer` | `(graph_id: string) → Project` | Open from Astrographer (§4.4) | — |
| `emerald_push_to_astrographer` | `(project_id: string, schema_version, graph_id) → PushResult` | Push to Astrographer (§4.4) | — |

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE).**
The following are **GUI-only** and have **no MCP tool**: connection credentials for the Astral
and Astrographer targets, and any TLS/secret management. This is the minimum
carve-out set for Emerald per `docs/integration-matrix.md` §5 (Firmament auth,
Augur broker creds, TLS/secret management) + per-tool additions. Emerald has no
Firmament or Augur credentials of its own, so its carve-out is narrower than
Astral's.

**Gated-feature exclusion.** While the Cordis gate is CLOSED (§4.3), there is
**no** plugin-customization MCP tool. The gated feature is not MCP-exposed
(§6.6).

**Parity rule.** Every non-security feature in §4.1–§4.4 has a GUI form and an
MCP form. A feature reachable through only one surface is a D4 violation and a
review finding (`docs/integration-matrix.md` §5).

---

## 5. Integration contract

Each of Emerald's directed edges from `docs/integration-matrix.md` §3.2, with
mechanism and value. Direction is as recorded in the matrix.

### 5.1 #4 — Emerald → Astral (data, `GRAPH` / `MCP`, PLANNED)

**Mechanism.** Emerald connects to an existing Astral instance to export new
pages or manage existing ones. Emerald is Astral's design studio
(`docs/architecture-overview.md` §4.3, §7). Emerald's push-side is §4.2 (export)
and its manage-side is §4.2 (manage existing pages). The push may travel as a
graph push (`GRAPH`) or through the MCP surface (`MCP`).

**Value.** Emerald provides a design studio for Astral-hosted pages/apps; Astral
gains a rich authoring path. Emerald gains a hosting/publishing target.

**Parity.** Page export/manage UI on the GUI; export/manage MCP tools on the
MCP surface. No carve-out on this edge (`docs/integration-matrix.md` §5).

### 5.2 #15 — Astrographer → Emerald (data, `GRAPH` / `MCP`, PLANNED)

**Mechanism.** Astrographer documentation graphs are editable/built on in
Emerald (`docs/integration-matrix.md` §3.2 #15). Emerald's inbound side is §4.4
(open from Astrographer). The graph travels as a graph push (`GRAPH`) or through
the MCP surface (`MCP`).

**Value.** Astrographer's documentation becomes editable in Emerald's authoring
studio; Emerald gains a source of existing graphs to build on; Astrographer gains
a rich editing path for its documentation.

**Parity.** Graph edit/build UI on the GUI; open-from-Astrographer MCP tool on
the MCP surface. No carve-out on this edge.

### 5.3 #16 — Emerald → (Auspicion apps) (data, `GRAPH` / `MCP`, PLANNED) — GATED

**Mechanism.** Emerald customizes/builds plugins for an existing Auspicion app,
including itself (`docs/integration-matrix.md` §3.2 #16). This is the
plugin-customization feature, **BLOCKED** by decision EMERALD-CORDIS-GATE
(§4.3). The mechanism is `GRAPH` / `MCP`, but the concrete contract is **not
specified** while the gate is CLOSED.

**Value.** Emerald becomes the plugin-customization studio for the suite — the
tool that lets users extend any Auspicion app, including Emerald itself. This is
the flagship D3 interconnection value for Emerald.

**Gate.** This edge is **BLOCKED** until Provident-Cordis lands (§4.3). While
the gate is CLOSED, no plugin-customization operation is exposed through either
surface (§6.6). This contract must be revised to pin the gated behavior when the
gate opens.

**Parity.** Not applicable while the gate is CLOSED (no feature exists to
expose). When the gate opens, the plugin-customization feature must be reachable
through both surfaces per D4, subject to the security carve-out.

### 5.4 #21 — Emerald → Astrographer (data, `GRAPH` / `MCP`, PLANNED)

**Mechanism.** Emerald edits/builds on Astrographer documentation graphs
(`docs/integration-matrix.md` §3.2 #21) — the reverse of #15. Emerald's outbound
side is §4.4 (push to Astrographer). The graph travels as a graph push (`GRAPH`)
or through the MCP surface (`MCP`).

**Value.** Emerald's edits flow back into Astrographer's documentation store,
keeping documentation consistent and editable from the authoring studio.

**Parity.** Graph edit/build UI on the GUI; push-to-Astrographer MCP tool on the
MCP surface. No carve-out on this edge.

### 5.5 Edge summary

| Edge | Direction | Mechanism | Emerald's side | Carve-out | Gate |
| --- | --- | --- | --- | --- | --- |
| #4 | Emerald→Astral | `GRAPH`/`MCP` | §4.2 export/manage | — | — |
| #15 | Astrographer→Emerald | `GRAPH`/`MCP` | §4.4 open from Astrographer | — | — |
| #16 | Emerald→(Auspicion apps) | `GRAPH`/`MCP` | §4.3 plugin-customization | — | **BLOCKED (Cordis)** |
| #21 | Emerald→Astrographer | `GRAPH`/`MCP` | §4.4 push to Astrographer | — | — |

### 5.6 Augur fan-out (edges #5/#6)

Emerald publishes and consumes events through Augur (the event backbone) for
automatic propagation. The per-tool publish/subscribe edges are enumerated here
per `docs/integration-matrix.md` §3.3 note. **Provisional:** Emerald publishes
`emerald.document.edited` (defined below) and `emerald.project.exported` events;
it subscribes to `astrographer.document.published`/`astrographer.document.updated`
(Astrographer documentation graphs it edits, edges #15/#21) and `astral.unit.*`
(Astral-hosted pages it manages, edge #4). The exact event schema is owned by
the Augur contract (FLAG F2, §7.2).

**`emerald.document.edited` event shape (provisional).** Published when Emerald
edits/builds on an Astrographer documentation graph (edges #15/#21). Payload:
`{ projectId, documentId, revision, editedAt }` — `projectId` is the Emerald
project id, `documentId` the Astrographer document id, `revision` the
Astrographer document revision after the edit, `editedAt` the ISO-8601 UTC
timestamp. Astrographer subscribes to this event to re-sync its consistency
invariant (§4.2 of the Astrographer contract).

---

## 6. Fail-states

Every documented fail-state, with the condition and the resulting behavior. A
TestWriter can derive a test per row.

### 6.1 Unsupported schema version
**Condition:** an export/push carries a schema version other than the supported
`provident-graph/1` (§4.2, §4.4).
**Result:** export/push rejected; no project state change; error returned to the
caller.

### 6.2 Unauthenticated / unauthorized export
**Condition:** an export to Astral is not authenticated as coming from a known
suite tool (§4.2).
**Result:** export rejected; no project state change; error returned.

### 6.3 Stale export/push
**Condition:** an export/push carries a last-modified timestamp lower than the
stored unit's (§4.2, §4.4, PROVISIONAL).
**Result:** export/push rejected; stored unit unchanged; error returned.

### 6.4 Invalid project state transition
**Condition:** an operation requests a transition outside the valid set
DRAFT→EXPORTED, DRAFT→ARCHIVED, EXPORTED→DRAFT, EXPORTED→ARCHIVED (§4.1).
**Result:** operation rejected; no state change; error returned.

### 6.5 Unknown project id
**Condition:** an edit/preview/rename/archive/delete/export operation targets a
project id that does not exist (§4.1).
**Result:** operation rejected; error returned; no state change.

### 6.6 Plugin-customization attempted while the Cordis gate is CLOSED
**Condition:** a plugin-customization operation is attempted while the gate is
CLOSED (§4.3).
**Result:** the operation is unavailable; no plugin-customization MCP tool
exists; the GUI exposes no plugin-customization surface; the call fails with a
"feature blocked pending Provident-Cordis" error. This is the EMERALD-CORDIS-GATE
enforcement, not a defect.

### 6.7 MCP access to security configuration
**Condition:** an MCP call attempts to reach a security-configuration feature
(connection credentials for Astral/Astrographer targets, TLS/secret management)
(§4.5).
**Result:** the MCP tool does not exist / is not exposed; the call fails with a
"not available via MCP" error. This is the D4 carve-out, not a defect.

### 6.8 Astral unreachable
**Condition:** the configured Astral instance is unreachable during an export or
manage operation (§4.2).
**Result:** the operation fails; no project state change; error returned. Emerald
continues to author and preview locally (D2 preserved).

### 6.9 Astral rejects the export
**Condition:** Astral rejects an export for any of its own fail-states (e.g.
duplicate slug, invalid transition, unsupported schema version — see the Astral
contract §6).
**Result:** the export fails; the project does NOT transition to EXPORTED; error
returned. The project remains in its prior state (DRAFT or EXPORTED).

### 6.10 Astrographer unreachable
**Condition:** the configured Astrographer instance is unreachable during an
open-from or push-to operation (§4.4).
**Result:** the operation fails; no project state change; error returned.
Emerald continues to author and preview locally (D2 preserved).

### 6.11 Malformed graph payload
**Condition:** an export/push carries a Provident graph that fails schema
validation (§4.2, §4.4).
**Result:** export/push rejected; no project state change; error returned.

### 6.12 Export to a DELETED Astral unit id
**Condition:** an export targets an Astral unit id that is in DELETED state
(see the Astral contract §6.10).
**Result:** behavior is pinned as: the export is rejected with an error; the
DELETED unit is not resurrected. This is a provisional per-contract pin to be
finalized in the Emerald contract.

---

## 7. Gaps + costs-benefits

The open questions that block finalization of this contract, and the
cost/benefit of resolving each.

### 7.1 Graph-push format — RESOLVED (decision GRAPH-PUSH-FORMAT)
**Status.** The Provident graph push format between Astrographer/Astral/Emerald
is pinned: `provident-graph/1` is the canonical contract with mandatory
idempotency `(unitId, revision, contentHash)` and an honored `state` field
(§4.2, §4.4). This resolves `docs/pending.md` #9.
**Remaining work.** Finalize the DELETED-unit export semantics (§6.12) in the
Emerald contract; coordinate the canonical serialization across the
Astrographer, Astral, and Emerald contracts.
**Benefit.** Finalizes §4.2 and §4.4 and §6.3/§6.12; unblocks the push-side
contracts of Emerald (#4, #21) and the receive-side contracts of Astral and
Astrographer; enables Cordis compliance verification.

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
per-tool additions. This contract pins the minimum set for Emerald
(connection credentials for Astral/Astrographer targets, TLS/secret management)
(§4.5). This resolves `docs/pending.md` #10.
**Remaining work.** Confirm the Emerald-specific set is consistent with the
matrix §5 minimum.
**Benefit.** Removes ambiguity about which features are legitimately GUI-only
(§6.7); prevents false D4-violation findings; finalizes the connection
configuration boundary (§4.2, §4.4).

### 7.4 The Cordis gate (EMERALD-CORDIS-GATE)
**Gap.** The plugin-customization feature (§4.3, edge #16) is blocked until
Provident-Cordis lands. The gated behavior is not specified, and this contract
cannot be finalized for that feature until the gate opens.
**Cost of resolving.** Provident-Cordis must be designed, built, and verified
(owned by the Provident-DSL/Cordis concern, `docs/architecture-overview.md`
§4.3, §5.1); then this contract must be revised to pin the plugin-customization
model, plugin API, and self-customization mechanics.
**Benefit.** Unblocks the flagship D3 interconnection value for Emerald — the
plugin-customization studio for the whole suite, including self-customization.
**Recommendation.** Do NOT pin the gated behavior while the gate is CLOSED. The
gate is a hard dependency, not a top-level open question; it is recorded as a
RESOLVED decision (EMERALD-CORDIS-GATE) and tracked as a dependency, not a
speculative item.

### 7.5 Other deferred items (not blocking this contract)
- **Enterprise-broker mapping** — **RESOLVED** (decision BROKER-MAPPING:
  topic-per-channel mapping, Augur is the translation boundary). It is owned by
  the Augur contract and does not affect Emerald's core contract.

---

## 8. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (Emerald), §4.1 (Provident-Electron), §4.3 (Provident-DSL, Provident-Cordis).
- Layering: `docs/architecture-overview.md` §5.1–5.2 (Emerald in Layer 2, on Layer 1).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Integration summary: `docs/architecture-overview.md` §7 (Emerald→Astral).
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md` §7; `docs/pending.md` #2.
- Directed edges: `docs/integration-matrix.md` §3.2 #4/#15/#16/#21.
- Interconnection design: `docs/integration-matrix.md` §4.2.
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Flow examples: `docs/integration-matrix.md` §6.1 (dependency-package wiki — Emerald edits the published page).
- Decisions: `docs/decisions.md` EMERALD-CORDIS-GATE, D2-CLARIFICATION, D4, TOP-LEVEL-ARCH, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE.
