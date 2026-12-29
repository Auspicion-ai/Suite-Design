# Emerald — Per-Component Behavior Contract

- **Status:** DRAFT — per-component contract, 2026-08-31; **amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U4)** — the AI-tooling + review contract (§4.6), the `emerald.*` naming fix (§4.5), the fail-state / Property-register rows (§6.13–§6.19), and the owed-unit record (§7.6).
- **Tool lifecycle:** PLANNED (see `docs/architecture-overview.md` §4.3, `docs/integration-matrix.md` §3.1).
- **Companion docs:** `docs/architecture-overview.md` (component registry §4, layering §5, cross-cutting principles §6, integration summary §7, open questions §8); `docs/integration-matrix.md` (directed edges §3.2, interconnection design §4, MCP-GUI parity §5, flow examples §6, open questions §7); `docs/decisions.md` (ACTIVE decisions, esp. EMERALD-CORDIS-GATE, D2-CLARIFICATION, D4, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE, **`UNIFIED-DESIGN-GUIDE-001`**, **`MODEL-CATALOG-001`**, `MCP-SURFACE-DEFERRED`, **`PROVIDENT-WEBHOST-0.1.2-PUBLICATION`**); `docs/pending.md` (open question #2; **D16**); **`docs/specs/unified-design-guide.md`** (`UNIFIED-DESIGN-GUIDE-001` — the suite contract of record: §1.1 vocabulary, §4.2 the two axes + five presets + `AiLevelDenied` + the approval family, §4.2.1.1 the document-flow criterion, §4.2.2 the per-app document-flow declaration, §4.2.3 UDG-L8/L9/L13/L18, §4.2.7/§4.2.8 UDG-L16/L17, §4.3 UDG-M1..M14, §4.4 P-1..P-3 and UDG-C1..C5, §4.7 the middleman UDG-C8..C14, §6 the Property register, §7.3/§7.4); **`docs/specs/centralized-model-catalog-review.md`** (`CENTRALIZED-MODEL-CATALOG-REVIEW-001` — §5 architecture review, §5.1.5 the per-tool override, §5.1.7 one caller-visible refusal, §5.1.12 availability, §6 change analysis, §7.7 answers); **`docs/specs/centralized-model-catalog-proposal.md`** (RESHAPED by review §5); `docs/defects.md` (**GAP-28**, **GAP-34**, GAP-37, GAP-40); `docs/HANDOFF.md` Round 10; **Emerald's own record (read-only, cited — `Emerald/strata/L2/**` is the authority for internals)**: `Emerald/strata/L2/ai-tooling/interface.md`, `Emerald/strata/L1/reviews/architectural-decisions.md` (D-09, D-19, D-20, D-24, D-30, D-31), `Emerald/strata/canonical/contracts.json` (`aiTiers`, `reviewPolicy`, `toolCatalog`), `Emerald/src/shared/emerald/ai-tier.ts`, `Emerald/src/mcp/gate.ts`, `Emerald/src/modules/**/manifest.json`, `Emerald/package.json`.
- **Format:** compile-horizon-review (status / what the proposal asks / feasibility verdict / behavior contract / integration contract / fail-states / gaps + costs-benefits). This is a documentation deliverable only — no code, no tests. As of the 2026-12-29 amendment §6 is **also** Emerald's section of the suite Property register (`GW-PBT-PRESET`): the shipped fail-state rows §6.1–§6.12 stand untouched, and §6.13–§6.19 add the AI-tooling/review/catalog rows, the cited suite-register binding map, and the Emerald net-new rows `EMR-01..EMR-12`.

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

**Amended 2026-12-29 — by `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001`
(unit U4).** This contract previously carried **none** of the AI-tooling
contract Emerald ships. This amendment adds it, thin and contract-level (the
frozen corpus `Emerald/strata/L2/**` remains the authority for internals and is
**cited, never restated**):

1. **The AI capability level + `approvalRequired` mapped onto Emerald's shipped
   contract** — the level identifiers, the five presets, the legal grid, and the
   document-flow criterion (§4.6.1);
2. **`AiLevelDenied`** — the canonical refusal (the rename of Emerald's
   `AiTierDenied`), before `args` (§4.6.2);
3. **The review family member** — Emerald's review queue against the shared
   minimum, D-20/D-24, the MCP-readable review state (unit **E3**), and
   `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}` (§4.6.3);
4. **The model-catalog read** — MAY read; absence degrades (§4.6.4);
5. **The per-tool default override home** — operator-owned, GUI-only, landing
   with the settings unit **E2** (§4.6.5);
6. **The vault / credentials** — the per-host provider-credential vault and its
   one caller-visible refusal (§4.6.6);
7. **Presentation and interaction rules** — P-1..P-3 and the middleman
   (§4.6.7);
8. **The host/foundation pin** — `provident-electron ^0.6.0`, `>=0.7.0` for the
   catalog/twin work; `provident-webhost` n/a (§4.6.8);
9. **The `emerald_*` → `emerald.*` drift fixed** in the provisional MCP table
   (14 sites, §4.5);
10. **New fail-state rows and the Property register** (§6.13–§6.19).

**What the amendment does NOT do.** It does not edit Emerald's source, tests or
frozen corpus (this repo holds no tool source, `TOP-LEVEL-ARCH`); it does not
claim any owed Emerald unit has landed (see §7.6); and it does not restate the
guide — where the two word a rule differently, `docs/specs/unified-design-guide.md`
governs and this contract is corrected in the same pass.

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
6. **The AI-tooling + review contract (amended 2026-12-29, U4).** Emerald
   **ships** an AI-tooling contract (four permission tiers, Review Required
   staging, the review action tools, the review pane) and its own frozen corpus
   is the authority for it (`Emerald/strata/L2/ai-tooling/interface.md`,
   `Emerald/strata/L1/reviews/architectural-decisions.md` D-09/D-19/D-20/D-24);
   the suite level and `approvalRequired` are the same two axes generalized
   (§4.6.1). Three premises are **owed, not met**, and are not assumed here:
   the **identifier alignment row** (Emerald **D-33**, unit **E1** — the next
   free Emerald id is shared with the pending pin ruling, `docs/pending.md`
   D16, and a 2026-12-29 sweep finds no `D-33` in `Emerald/strata/**`); the
   **AI settings section + record** (unit **E2** — Emerald's manifests carry no
   `capabilities` object today); and the **MCP-readable review-state read**
   (unit **E3**, `docs/defects.md` **GAP-34**). Emerald also has **no `docs/`
   tree** (`docs/defects.md` **GAP-28**), so the docs shell is sequenced before
   E1..E4 (`docs/specs/unified-design-guide.md` §7.5). The per-tool default
   override home (`CAT-A-E1`) is **blocked on E2 + U4 + GAP-28 + a `>=0.7.0`
   bump** (§4.6.5, §4.6.8).

**Conclusion.** Emerald is feasible as specified for its core authoring and its
Astral/Astrographer edges. The plugin-customization feature is **conditionally
feasible** — it is blocked on the Cordis gate and must not be built or tested
until the gate lifts. The one OPEN item (#2, MCP surface) is a
documentation/contract-resolution task, not an architectural blocker; the
PROVISIONAL MCP pins in this contract keep the TestWriter unblocked for the
non-gated features. The AI-tooling + review contract added on 2026-12-29 (§4.6)
is **FEASIBLE as a suite rule** — Emerald already ships the machinery and the
suite alignment is additive (`UNIFIED-DESIGN-GUIDE-001` UDG-L6: D-09 and D-19
**stand**, the fact store is declared derived/rebuildable, no Emerald semantic
edit) — **CONDITIONAL** on the owed Emerald units E1–E4 and on GAP-28.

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
is OPEN (`docs/pending.md` #2; `docs/decisions.md` `MCP-SURFACE-DEFERRED`).
**PROVISIONAL MCP surface** (to be reconciled when #2 resolves).

**Naming — the `emerald_*` → `emerald.*` drift fixed (amended 2026-12-29, unit
U4).** Emerald's shipped catalog uses the dotted `emerald.<area>.<action>`
convention (`emerald.project.open`, `emerald.file.read_graph`,
`emerald.refactor.preview`, `emerald.git.export_preview`;
`Emerald/strata/canonical/contracts.json:350-620`, **34 tools**). The 14 rows
below were carried in the stale `emerald_*` spelling; they are renamed to that
convention and remain **PROVISIONAL**. The shipped 34-tool catalog enumerates
Emerald's implemented tools and contains **none** of these 14 (the project
lifecycle and the Astral/Astrographer management tools are not in the shipped
catalog today) — so **no shipped row is renamed** and these names remain suite
contract pins, not cited shipped names.

| MCP tool (provisional) | Signature (provisional) | Maps to (§4.1–§4.4) | Carve-out |
| --- | --- | --- | --- |
| `emerald.project.create` *(was `emerald_create_project`)* | `(name: string, graph: Graph) → Project` | Create project (§4.1) | — |
| `emerald.project.edit` *(was `emerald_edit_project`)* | `(project_id: string, graph: Graph) → Project` | Edit project (§4.1) | — |
| `emerald.project.preview` *(was `emerald_preview_project`)* | `(project_id: string) → RenderedPreview` | Preview project (§4.1) | — |
| `emerald.project.rename` *(was `emerald_rename_project`)* | `(project_id: string, name: string) → Project` | Rename project (§4.1) | — |
| `emerald.project.archive` *(was `emerald_archive_project`)* | `(project_id: string) → Project` | Archive project (§4.1) | — |
| `emerald.project.delete` *(was `emerald_delete_project`)* | `(project_id: string) → Project` | Delete project (§4.1) | — |
| `emerald.astral.export_page` *(was `emerald_export_page`)* | `(project_id: string, schema_version, unit_id, slug?, title?) → ExportResult` | Export to Astral (§4.2) | — |
| `emerald.astral.list_units` *(was `emerald_list_astral_units`)* | `() → Unit[]` | Manage existing Astral pages (§4.2) | — |
| `emerald.astral.get_unit` *(was `emerald_get_astral_unit`)* | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald.astral.publish_unit` *(was `emerald_publish_astral_unit`)* | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald.astral.unpublish_unit` *(was `emerald_unpublish_astral_unit`)* | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald.astral.delete_unit` *(was `emerald_delete_astral_unit`)* | `(unit_id: string) → Unit` | Manage existing Astral pages (§4.2) | — |
| `emerald.astrographer.open` *(was `emerald_open_from_astrographer`)* | `(graph_id: string) → Project` | Open from Astrographer (§4.4) | — |
| `emerald.astrographer.push` *(was `emerald_push_to_astrographer`)* | `(project_id: string, schema_version, graph_id) → PushResult` | Push to Astrographer (§4.4) | — |

**The shipped AI-tooling + review rows (amended 2026-12-29, unit U4 — cited from
Emerald's catalog, `Emerald/strata/canonical/contracts.json:350-620` and
`Emerald/strata/L2/ai-tooling/interface.md` §4).** These are not provisional —
they ship. `minAiTier` is the **grandfathered Emerald-internal alias** of the
suite's `minLevel` (`UNIFIED-DESIGN-GUIDE-001` UDG-L6); the suite identifier is
given in parentheses.

| MCP tool (shipped) | Group | Level floor (`minAiTier` alias) | `reviewGated` | MCP-exposed |
| --- | --- | --- | --- | --- |
| `emerald.search.semantic` | `read` | `non-generative-only` (`non-generative`) | `false` | yes — read-only, never staged |
| `emerald.attribution.query` | `read` | `non-generative-only` (`non-generative`) | `false` | yes — read-only, never staged |
| `emerald.attribution.propose` | `emerald-intelligence` | `support-only` (`non-code`) | `true` | yes — mutating; staged when `approvalRequired` |
| `emerald.fact.compile` | `emerald-intelligence` | `support-only` (`non-code`) | `true` | yes — mutating; staged when `approvalRequired` |
| `emerald.review.approve` | `emerald-review` | — (`null`) | `false` | **no** — `mcpExposed:false`, `allowedTransports:['window']`, `allowedRoles:['admin']`, `selfApprovalDenied:true` (D-20) |
| `emerald.review.revise` | `emerald-review` | — (`null`) | `false` | **no** — same |
| `emerald.review.reject` | `emerald-review` | — (`null`) | `false` | **no** — same |
| `emerald.review.bulk` | `emerald-review` | — (`null`) | `false` | **no** — same |
| `emerald.review.state` *(unit **E3**, owed — `GAP-34`)* | `emerald-review` (read) | — | `false` | **yes — read-only**: the review state per `reviewId` (status, `expiresAt`, `queueDepth`; metadata-only). Name PROVISIONAL; the read half does not exist today (§4.6.3, §6.14) |

**An MCP-origin gated call answers `StagedAwaitingApproval {reviewId, expiresAt,
queueDepth}`** — it does not hang (`UNIFIED-DESIGN-GUIDE-001` UDG-L15; §4.6.3).
Emerald's **pre-E3** answer is the shared canonical `ReviewStageResult
{status:'review-required', reviewId, highlights, targets}`; at E3 the answer is
renamed/reshaped and the diff highlights/targets move to the MCP-readable state
read (`docs/defects.md` GAP-34).

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE, as
amended by `UNIFIED-DESIGN-GUIDE-001` §4.2.8 and `MODEL-CATALOG-001`).**
The following are **GUI-only** and have **no MCP tool**:

1. **connection credentials** for the Astral and Astrographer targets, and any
   TLS/secret management — the minimum carve-out set for Emerald per
   `docs/integration-matrix.md` §5 (Firmament auth, Augur broker creds,
   TLS/secret management) + per-tool additions. Emerald has no Firmament or
   Augur credentials of its own, so its carve-out is narrower than Astral's;
2. **AI tooling configuration** — Emerald's AI capability level, its
   `approvalRequired` flag (Emerald's `reviewRequired`), its per-tool
   `tierCeiling`, its tier→provider/model mapping **including the per-tool
   default override**, its level-change audit view, and the operator debug view
   (§4.6.5; `UNIFIED-DESIGN-GUIDE-001` §4.2.8 item 1);
3. **review-action authority** — the approve/revise/reject decision and its bulk
   forms on a staged AI/MCP change (the review queue's **state** remains
   MCP-readable; the decision does not — §4.6.3; §4.2.8 item 2);
4. **model-provider credentials and endpoints** — provider API keys, the
   credential alias map and each alias's seal state, the provider-credential
   vault's configuration, the operator-approved endpoint/origin allowlists and
   local-provider base URLs, the catalog bundle, and the per-tool default
   override and its audit view (§4.6.6; §4.2.8 item 3). **Not** in the
   carve-out: the catalog's allowed content (`CatalogAllowed`), which is
   MCP-readable read-only and never MCP-settable.

**Gated-feature exclusion.** While the Cordis gate is CLOSED (§4.3), there is
**no** plugin-customization MCP tool. The gated feature is not MCP-exposed
(§6.6).

**Parity rule.** Every non-security feature in §4.1–§4.4 has a GUI form and an
MCP form. A feature reachable through only one surface is a D4 violation and a
review finding (`docs/integration-matrix.md` §5) — **narrowed for AI features
and never for the rest** (`UNIFIED-DESIGN-GUIDE-001` §4.2.7 UDG-L16: at
`ai-disabled` no AI-backed tool is reachable on either surface; at
`non-generative-only` no generative AI-backed tool is; every non-AI feature
stays reachable on both).

### 4.6 The AI-tooling + review contract (B-3 — `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001`, unit U4)

**What this section is.** Emerald is a UI-bearing, AI-bearing
Provident-Electron app (`docs/architecture-overview.md` §4.3) that **ships** an
AI-tooling contract. Its own frozen corpus is the authority for that contract
and is **cited, never restated**: `Emerald/strata/L2/ai-tooling/interface.md`,
`Emerald/strata/L1/reviews/architectural-decisions.md` (D-09, D-19, D-20, D-24,
D-30, D-31), `Emerald/strata/canonical/contracts.json`
(`aiTiers`/`reviewPolicy`/`toolCatalog`), `Emerald/src/shared/emerald/ai-tier.ts`,
`Emerald/src/mcp/gate.ts`. This section pins the **suite-level rules** an
AI-bearing app must honor at its own boundary (guide §4.2–§4.4, §4.7) and the
Emerald-specific aliases it keeps labelled (`UDG-L6`).

#### 4.6.1 The AI capability level and `approvalRequired` (the two axes mapped onto Emerald's shipped contract)

**The identifier map (alignment — one Emerald decision row, D-33, owed by unit
E1).** Emerald's four ordered tiers (`Emerald/src/shared/emerald/ai-tier.ts:4`;
`contracts.json:647-676`) map **1:1** onto the suite's ordered AI capability
level (`docs/specs/unified-design-guide.md` §4.2.1):

| Emerald identifier (grandfathered alias) | Suite level identifier | Suite meaning (guide §4.2.1) |
| --- | --- | --- |
| `none` | `ai-disabled` | no LLM, embedding or decision-model call; no AI-backed tool reachable |
| `non-generative` | `non-generative-only` | embedding and decision models only; no generative LLM call |
| `non-code` | `support-only` | generative LLM tools whose writes land **outside the document flow** |
| `full` | `full` | generative tools that write **inside the document flow** |

**Axis 2 — `approvalRequired`.** Emerald's **`reviewRequired`**
(`contracts.json:677-680`, `reviewPolicy.setting`; operator/workspace AI
permission settings, never tool args; D-19) **is** the suite's
`approvalRequired` boolean: independent of the level and legal at every rung
(the guide's two-axis model, UD-1). The alignment
(`non-code`→`support-only`, `reviewRequired`→`approvalRequired`,
`AiTierDenied`→`AiLevelDenied`) is **one Emerald decision row — D-33** — owed by
Emerald unit **E1** (`docs/specs/unified-design-guide.md` §1.3, §7.5;
`docs/pending.md` D16: D-33 is the next free Emerald id and is shared with the
pending `^0.5.0`→`^0.6.0` pin ruling, so the two are ordered). **This contract
does not claim D-33 is recorded today** — a 2026-12-29 sweep of
`Emerald/strata/**` finds no `D-33`. `aiTier`/`minAiTier` are **grandfathered
Emerald-internal aliases** (`UDG-L6`); no new code adopts them as suite
vocabulary.

**The five presets** (the UI keeps showing exactly these five names, guide
§4.2.1):

| Preset name | → level | → `approvalRequired` |
| --- | --- | --- |
| AI Disabled | `ai-disabled` | `false` |
| Non-Generative Only | `non-generative-only` | `false` |
| Support Only | `support-only` | `false` |
| **Approval Required** | `full` | **`true`** |
| **Full** | `full` | `false` |

**The legal grid (4 × 2 = 8 cells; all legal for Emerald).** Cells 2, 4 and 6
(`ai-disabled × true`, `non-generative-only × true`, `support-only × true`) are
legal and unnamed by the preset menu. Emerald **declares its gated-tool set +
review queue** (`contracts.json:684-691`, `reviewPolicy.gatedTools`:
`emerald.file.save`, `emerald.file.import`, `emerald.refactor.apply`,
`emerald.attribution.propose`, `emerald.fact.compile`,
`emerald.git.import_apply`), so `UDG-L2(c)`'s fail-closed clause does **not**
apply and cell 2 is pinned legal — Emerald's own test pins `none` +
`reviewRequired` legal and the four-tier matrix independent of the flag, with
zero handler/store calls on denial (`Emerald/tests/unit/ai-tooling/gate.test.ts:186-203`;
guide §4.2.1 grid row 2).

**The document-flow criterion applied (guide §4.2.1.1; Emerald's declaration,
§4.2.2).** Emerald's document flow is **the text of source files (code lines and
comments) and the body of committed authored documents**; its fact store,
attribution, project-graph indices and review-queue state are
**derived/rebuildable and outside** (gate-2 ruling: Emerald's fact store is
declared derived/rebuildable, so **`non-code` = `support-only`** with **no
Emerald semantic edit**). Therefore:

- **`non-code` = `support-only`** — `emerald.fact.compile` and
  `emerald.attribution.propose` (`minAiTier: 'non-code'`, `reviewGated: true`)
  write **fact creation, cross-linking / attribution proposals and attribution
  records only** — nodes/edges **outside the document flow** (the fact store and
  attribution are derived/rebuildable);
- **`full` = `full`** — LLM **code-line / comment edit proposals** land inside
  the document flow and apply only through the explicit normal editor/refactor
  tools (`emerald.file.save`, `emerald.refactor.apply`; D-09's `full` tier);
- **`UDG-L5` floor predicate** — a tool stricter than the floor is legal, not a
  finding; an app's existing stricter per-tool classification stands;
- **non-generative tools** — `emerald.search.semantic` and
  `emerald.attribution.query` (`minAiTier: 'non-generative'`) are **AI-backed
  tools that are not generative** (guide §4.2.1's terms) and stay reachable at
  `non-generative-only`;
- **the deterministic gate is not an approval gate** (`UDG-L11`) — Emerald's
  citation/validation of candidate facts is a data-integrity control; with
  `approvalRequired` the human review gate is **additional**.

**No level is settable through a tool argument** (`contracts.json:679`
"configuredBy: operator/workspace AI permission settings (never tool args)";
`Emerald/src/mcp/gate.ts:299-305` reserved-arg list; `UDR-01`). **Fresh install**
(`UDG-L12`): Emerald has no AI settings record today (§4.6.5), so the effective
default is `ai-disabled` + `approvalRequired: false` until the setup flow
(guide §4.6) populates the record in unit **E2**.

#### 4.6.2 `AiLevelDenied` — the canonical refusal (`UDG-L4`)

```
AiLevelDenied { code, tool, required, configured, surface, message }
```

- `required` = the tool's declared `minLevel` (Emerald-internal alias
  `minAiTier`); `configured` = the operator's level at call time; `surface` =
  `'gui' | 'mcp'`; `code` = `'AiLevelDenied'`;
  `message` = `'AI level below tool minimum'` (guide §4.2.4).
- **One name, suite-wide** — Emerald's shipped `AiTierDenied`
  (`ai-tier.ts:34`; `gate.ts:263`) is **renamed** to it (unit **E1**).
- **Ordering (MUST, the "before `args`" pin):** principal/auth → **level check**
  → approval gating (stage vs commit) → argument validation →
  provider/store/egress. Emerald's shipped gate already implements this: the
  tier check is Step 2 (`Emerald/src/mcp/gate.ts:257-265`) and `args` is Step 3
  (`gate.ts:268-311`); `rawInput.uiAction` is resolved earlier by design
  (`gate.ts:243-256`) — Emerald's documented ordering exception, **not** a
  violation of the pin. Unit **E4** owns the ordering pin test.
- **Present-and-refused:** the tool stays listed in `tools/list`.
- **A call that is both level-denied and argument-invalid refuses
  `AiLevelDenied`** (never `ValidationError`).
- **Zero at a denial:** zero provider call, zero store read, zero egress
  (`Emerald/strata/L2/ai-tooling/interface.md` §5: "a lower tier refuses
  `AiTierDenied` with zero handler/provider/store call and zero mutation").
- **Identical on GUI and MCP** (identical code, identical field set, identical
  ordering); MCP returns it as a **structured error result, not a throw**; the
  GUI renders it on the pane/stage that hosted the control.
- **Checkable:** below-floor call with a malformed argument → `AiLevelDenied`;
  provider/store/egress counters read zero; the tool is still in `tools/list`.

#### 4.6.3 The review family member — Emerald's review queue (`UDG-L14`, the shared minimum)

Emerald's review queue is **the first member** of the suite's approval family of
four (Emerald review queue · Runestone privilege-approval · Horoscope opt-in
per-widget execution · catalog import approval; guide §4.2.5). The **shared
minimum** binds Emerald:

- **State machine (closed; `SM`):** `pending → approved | rejected | stale`; all
  three terminal; `stale` is entered on (a) expiry
  (`MAX_PENDING_REVIEW_AGE_MS`), (b) a level lowering below the tool's
  `minLevel` (the level write is the barrier, guide §4.5 / UDR-08), (c) a
  snapshot/version mismatch at decision time; terminal states are never
  reusable; a late action on a stale item refuses **`ConflictError`** with zero
  mutation and never returns it to `pending` (`contracts.json:806-823`;
  `interface.md` §7).
- **Vocabulary:** `approve | revise | reject` — **no `retry` action**; a retry
  is a new request with a new `reviewId` (Emerald's shipped
  `reviewPolicy.actions`, `contracts.json:692-696`). `revise` is the
  agent-directed re-do and always pings the acting agent; `approve`/`reject`
  without a comment are silent to the agent; any non-empty comment is logged
  (redacted, bounded `MAX_REVIEW_COMMENT_CHARS`/`MAX_LOG_DETAIL_CHARS`) as
  `emerald.review.comment` and returned intact to the acting agent
  (`contracts.json:697-705`).
- **No self-approval.** The principal that produced a staged change cannot
  approve it. **One named exception:** a **human window-admin** may approve
  their **own human-origin** staged Git import (`reviewPolicy.explicitHumanStaging`
  / D-31: `emerald.git.import_apply` only, `appliesToActions:
  ['approve','approve-all']`); agent/LLM/MCP self-approval is always denied.
  Refusal `NotAuthorized`.
- **No authority mutation before approve.** A staged change is a
  **non-authoritative** `PendingReview`; the pre-approval state has zero
  authority mutation; a rejected item leaves authority unchanged. Staging
  crosses modules only on the foundation event bus
  (`emerald.review.stageRequest` / `emerald.review.stageReply`, D-23); there is
  **no review provider port**; `editor-ui`'s review action handler is the
  **sole** approver and committer through the `gnosis-store` staged-approval
  path (D-24); `ai-tooling` registers no committer and never commits an approved
  review.
- **Expiry + bounded queue.** Every pending item has a max age; the queue has a
  max size (`MAX_PENDING_REVIEWS`); a full queue refuses **`OversizeInput`**
  (never `RateLimited`); an expired entry becomes `stale`.
- **Metadata-only rendering.** Candidate payload and source text are never
  rendered in the review pane; the pane renders review metadata only
  (`contracts.json:718-733`, filter set + the `searchScope` "review metadata
  only; never source text").
- **Audit.** Every decision is audited — the `editor-ui` review owner emits
  `emerald.review.approved`/`emerald.review.rejected`/`emerald.review.revise`/
  `emerald.review.comment` (`contracts.json:762-769`; `interface.md` §8). These
  are Emerald's own audit path and are **cited, not replaced** by the suite's
  §4.2.3 ring (guide §4.2.3 UDG-L13).
- **Review-action authority (D-20; the D4 carve-out, §4.2.8 item 2).** The four
  canonical tools `emerald.review.approve`, `emerald.review.revise`,
  `emerald.review.reject`, `emerald.review.bulk` are group `emerald-review`,
  **`mcpExposed:false`**, **`allowedTransports:['window']`**,
  **`allowedRoles:['admin']`**, **`selfApprovalDenied:true`**
  (`contracts.json:771-789`; `Emerald/src/modules/emerald-editor/manifest.json:444-447`);
  an MCP/agent caller is refused `NotAuthorized`/`SessionRequired`. This is the
  narrow human-review exception to D-06 UI/MCP parity, not a D4 violation.
- **MCP-readable review state (unit **E3** — `GAP-34`, owed).** Review **state**
  is **MCP-readable** per `reviewId` (status, `expiresAt`, `queueDepth`;
  metadata-only) while the **decision** is not (`UDG-L15`). Emerald exposes no
  such read today — the review entries are the four actions only and state
  lives in `pane-emerald-review` (`docs/defects.md` GAP-34); unit E3 adds it
  (`emerald.review.state`, PROVISIONAL name, §4.5).
- **The MCP-origin gated answer (`UDG-L15`).** An MCP-origin gated call
  **answers** — it does not hang — **`StagedAwaitingApproval {reviewId,
  expiresAt, queueDepth}`**. Emerald's **pre-E3** answer is the shared canonical
  `ReviewStageResult {status:'review-required', reviewId, highlights:
  ReviewHighlight[], targets: ReviewTarget[]}` (`interface.md` §4, §5); at E3 the
  answer is renamed/reshaped to the suite shape and the extra fields (diff
  highlights/targets) **do not survive in the answer** — they move to the
  MCP-readable state read keyed by `reviewId`. Staging succeeded; the commit is
  a separate object the caller cannot perform; `expiresAt` is bounded by
  `MAX_PENDING_REVIEW_AGE_MS`. `reviewId` is minted by the `editor-ui` pending
  store (`^rev-[a-f0-9]{16,64}$`, not an authority token).
- **The pane:** **`pane-emerald-review`** (owned by `editor-ui`;
  `contracts.json:707-760`) — an origin-labelled list with per-row controls, the
  `approve-all`/`reject-all`/`revise-all` bulk actions with an optional shared
  comment, the eight canonical filters + chips + match count, the metadata-only
  search scope, the empty state, and the deterministic bulk ordering
  `projectId asc, reviewId asc`. Bulk actions carry the active filter +
  `reviewId` snapshot + expected count, revalidate the whole snapshot first (a
  changed matching set refuses `ConflictError` with zero mutation and a refreshed
  list) and never include hidden items.
- **The staging store is non-authoritative.** Emerald's pending-review store
  (`editor-ui`) is non-authoritative and is **not** a `D-05` provider port;
  `ai-tooling` keeps no pending-review state (`interface.md` §1, §6 INV-AI-11).
  `reviewRequired` is an **independent** setting (`contracts.json:678-680`),
  never accepted in tool args — args carrying `origin`, `changeOrigin`,
  `actingAgent`, `action`, `authority`, `roles`, `tier`, `comment`, `approve`,
  `revise`, `reject` or `reviewId` refuse **`UnknownField`** (`interface.md` §5;
  `gate.ts:299-305`).

#### 4.6.4 The model-catalog read (MAY read; absence degrades — `UDG-M12`, `UDG-L18`, `UDG-M7`)

- **Emerald MAY read the catalog; it is the second consumer** (`docs/specs/unified-design-guide.md`
  §5 shared-module note: Runestone first, **Emerald second**; unit `CAT-A-E1`).
  The read is the **foundation module bus** projection
  `module:model-catalog.projection` with payload **`{schemaVersion, revision,
  digest, allowed}`** emitted `quiet: true` (guide §4.3.2 UDG-M12; review §5.1.2).
  Emerald MUST NOT declare a hard `requires.modules` edge on `model-catalog`
  (`UDG-L18`) and MUST NOT read the catalog module's `ctx.storage('catalog')`
  (it holds exactly `catalog.json` + `approval.json` and is `storage-unknown` to
  a sibling).
- **`CatalogAllowed` only:** provider ids, kinds, labels, model ids, labels,
  model tiers, catalog credential-alias **names** and `tierDefaults` — **no
  endpoint origin, no endpoint alias, no base URL, no secret**. `CatalogEndpoints`
  (the operator-approved endpoint/origin allowlist and local-provider base URLs)
  **stays per app**, in Emerald's own operator record.
- **Absence degrades, never breaks.** With the catalog module missing or
  disabled, Emerald boots, **every non-AI feature stays reachable on GUI and
  MCP**, Emerald's own per-app operator mapping applies, and a tier with no
  per-app mapping refuses **`ModelTierUnavailable {reason:'no-provider-configured'}`**.
  **Absence is not a refusal.** A fresh install with **no catalog import** runs
  (`ai-disabled` + `approvalRequired: false`, `UDG-L12`). The operator's disable
  is a **recorded** host act.
- **Precedence is an order, not a merge:** `per-app operator override › catalog
  tierDefaults › ModelTierUnavailable`, with the `host opt-in ∧ tierFloor ≤ t ≤
  tierCeiling` gate on **both** sources (`UDG-M12`; guide §4.3.2).

#### 4.6.5 The per-tool default override home (`UDG-M13`) — landing with the settings unit E2

- **The override is operator-owned, per-app, admin-gated, audited and GUI-only**
  — neither settable nor readable over MCP (D4 carve-out, §4.5 item 4). It is a
  **field of Emerald's own per-tool operator settings record** — the record that
  also holds the operator's `tierCeiling` — **not** the catalog module's store.
  Recorded as `{tool, tierDefaultOverride, catalogRevision, catalogDigest, at,
  actor, surface, correlationId}`; the candidate names a **catalog id**
  (`providerId/modelId`), never an endpoint or a credential.
- **Write-time bounds check** (guide §4.3.2 UDG-M13): (i) candidate ∈ the
  approved catalog's allowed set; (ii) `tierFloor ≤ tier(candidate) ≤
  tierCeiling`; (iii) `tier(candidate) ≠ 'ultra'` unless the write records a
  promotion (a non-promotion `ultra` override refuses `ModelTierUnavailable
  {reason:'tier-not-permitted'}`); (iv) `minLevel` and `approvalRequired`
  untouched (`UnknownField` for either in the same write). (i)/(ii) refuse
  `ValidationError {field:'tierDefaultOverride'}`. Every write appends one
  `tier-default-override` audit-ring record (guide §4.2.3 UDG-L13) and fires the
  pricing warning (`UDG-M11`). Every call record names the effective mapping's
  source (`'override' | 'catalog-default' | 'tool-spec'`) plus the catalog
  revision and digest. **No user-facing override exists in v1.**
- **What Emerald has today (verified 2026-12-29).** Emerald's manifests are
  `emerald-module-manifest/1` and carry **no `capabilities` object**; two of them
  carry a **top-level** `settings: [{id, label}]` array — `emerald-git`
  `git-profiles` (`Emerald/src/modules/emerald-git/manifest.json:205-210`) and
  `emerald-editor` `agent-fence`
  (`Emerald/src/modules/emerald-editor/manifest.json:450-455`) — and the
  AI-tooling module `emerald-intelligence` carries **no settings section at
  all** (`Emerald/src/modules/emerald-intelligence/manifest.json`). There is no
  AI capability-level record and no tier→model mapping. The guide's home is the
  host operator settings surface — on **Provident-Electron** a module-contributed
  **`capabilities.settings[]`** section (`settings-<module>-<id>` /
  `settings-section-<module>-<id>`, refusal `settings-malformed`; guide §4.2.3
  UDG-L9) in a **no-MCP-path operator storeroom**. **Unit E2** adds the AI
  settings section + the no-MCP-path record + the resolver wiring; **unit
  `CAT-A-E1`** (the per-tool override) is **blocked on E2 + U4 + GAP-28 + a
  `>=0.7.0` bump** (guide §1.3, §7.3; `docs/specs/centralized-model-catalog-review.md`
  §6 headline 3, C-5; `docs/defects.md` GAP-28 — Emerald has **no `docs/` tree**).

#### 4.6.6 The vault and credentials (`UDG-M14`, `UDG-M5`)

- **Where Emerald's provider credentials live (if any):** in the **per-host
  provider-credential vault** — the second no-MCP-path store (guide §4.2.3
  UDG-L9, §4.3.7 UDG-M14) — **not** in a per-app store and not in the catalog
  module (which holds no credentials). The vault is a **host/foundation
  feature**; **no module holds a value**, no value returns to a module, renderer
  or MCP caller, and no module reaches the vault directly: the credential is
  resolved **only by the host, at egress, after the operator-approved-endpoint
  check** and Emerald's own DNS pin, and injected as a host-set header.
- **The alias:** one admitted alias grammar
  (`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, 3–48, no `constructor`/`prototype`/`__`),
  one convergent spelling **`host:operator/<alias>` on both hosts** (GAP-40
  closed by `provident-webhost@0.1.2` / `D-12`; the former
  `credential-alias:<alias>` is withdrawn; the Electron twin's key migration is
  GAP-37's half), through an **injective** operator-owned credential alias map;
  an out-of-grammar or colliding alias refuses at **import / approval / seal
  time — never at call time** (`ValidationError {field:'credentialAliasId'}` at
  catalog import/approval; each host's own name at the vault door). **The alias
  is a name, nothing more.**
- **One caller-visible refusal.** The whole credential/vault family — absent,
  invalid, locked, unavailable — collapses to **one** `ModelTierUnavailable
  {tier, providerId?, modelId?, reason:'no-provider-configured'}`, identical on
  GUI and MCP; the internal causes (`CredentialMissing`, `CredentialInvalid`,
  `vault-locked`, `vault-unavailable`) are **never caller-visible** (host audit
  and Emerald's own logs only). The reason enum is unchanged — no store-outage
  reason.
- **Narrow.** The vault holds **provider credentials only** — no session refresh
  token, no control key, no service credential. **Emerald's other secrets** (the
  Astral/Astrographer connection credentials and any TLS/secret management — the
  §4.5 carve-out) stay in the **per-app** vault, not in the provider-credential
  vault.
- **Local-first.** No tier default resolves to a hosted provider without the
  operator's recorded opt-in (`UDG-M4`); embedding/decision AI is local by
  default; a missing credential or approval **fails closed**
  `no-provider-configured` and never falls back to another tier or model
  (`UDG-M5`).

#### 4.6.7 Presentation and interaction rules (`P-1`..`P-3`, guide §4.4 and §4.7)

- **`UDG-C1` (P-1) — the named-target precedent is Emerald's.** Emerald's
  **per-row review controls + per-row comment input carrying `{reviewId,
  action}`** (`Emerald/src/modules/emerald-editor/review-pane.ts:104-118`;
  `contracts.json:707-760`) are the guide's named-target precedent: every user
  AI input attaches to a contextual action with an identified object. Emerald
  declares **no** no-context-chatbox carve-out (`UDG-C5`) — it needs none: its
  AI inputs are the named-target review controls and the semantic-search stage
  template (`stage-emerald-search`).
- **`UDG-C2` (P-2) — pane/stage output only.** AI output and AI requests for
  user information render as pane/stage output into a declared node
  (`pane-emerald-attribution`, `pane-emerald-review`, `stage-emerald-search`),
  never an appended artifact mutation.
- **`UDG-C3` (P-3) — Emerald's deliverable form:** **committed source files in
  the project + staged review items.** (Declared here; guide §4.4 UDG-C3.)
- **The middleman presentation layer applies** (guide §4.7, `UDG-C9..C12`):
  Emerald is an **AI-bearing app**, so the default standard UI in place of a
  chat log is a **running summary** (state · assumptions · open questions ·
  goals/TODOs) maintained by the **middleman**, with a **per-session mini-wiki**,
  a **debug view** that is operator-gated, GUI-only, audited and **off by
  default** (`UDG-C8`), and **no AI-only surface**: at `ai-disabled`,
  `non-generative-only`, or with no provider configured, Emerald's non-AI
  surfaces (editor, refactor, tests, Git) work and the last summary stays
  readable (`UDG-C12`). The middleman's own writes are session/derived state —
  `support-only`, never `full`, never authority-changing (`UDG-M6`); it defaults
  to `fast` and is a catalog reader (gated by the host opt-in; degrades per
  `UDG-C12`). Session close-out follows the three modes (`UDG-C13`) with the
  archival guardrails (`UDG-C14`). **Declaration only** — no middleman exists in
  Emerald today.

#### 4.6.8 The host / foundation pin

- **Emerald pins `provident-electron ^0.6.0`** (`Emerald/package.json:17`;
  `Emerald/README.md:5`, `hostRange ^0.6.0`). The **catalog/twin work requires
  `>=0.7.0`** — the module-manifest `requires.app` window is **comparison-only**
  (guide §4.3.2; review §6 headline 1; `docs/specs/runestone.md` §6.3 RSC-09).
  `provident-electron@0.7.0` is published (2026-12-24, review §6 headline 1) and
  the `module:model-catalog.projection` bus door ships in the tarball. The bump
  is a **per-app unit (Emerald)** paired with the frozen-corpus / **D-33**
  alignment: the pin debt is parked in `docs/pending.md` **D16** (Emerald's next
  free decision id D-33 is shared by the vocabulary-alignment row and the
  pending `^0.5.0`→`^0.6.0` pin ruling — order them; `UNIFIED-DESIGN-GUIDE-001`
  §7.5).
- **`provident-webhost` is n/a** — Emerald is a **Provident-Electron** app, not a
  Node host; the Node-host settings-capability / `provident-webhost@0.1.2`
  citations do not apply to Emerald's surface (each host uses its own host's
  names, guide §4.2.3 UDG-L9).
- **Foundation capability mode:** Emerald's modules declare `auth:'host-capability'`
  services with the closed `capability: {audience, scope, keyIdRef}` request
  (`Emerald/src/modules/emerald-intelligence/manifest.json:99-113`; D-29/D-32)
  under `^0.6.0`.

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

**As of the 2026-12-29 amendment (unit U4) this §6 is also Emerald's section of
the suite Property register (`GW-PBT-PRESET`, `docs/specs/unified-design-guide.md`
§6).** The shipped fail-state rows §6.1–§6.12 stand **untouched** (no `FS-n`
row is duplicated or renumbered); §6.13–§6.17 add the AI-tooling / review /
catalog fail-states, §6.18 cites the guide's register rows whose `home` names
Emerald or an Emerald unit, and §6.19 holds Emerald's net-new register rows
`EMR-01..EMR-12`. Where a refusal is reused, the row cites the owning contract
rather than redefining it.

### 6.13 `AiLevelDenied` — a tool call below its level floor
**Condition:** a tool whose declared `minLevel` (Emerald-internal alias
`minAiTier`) is above the operator's AI capability level at call time (§4.6.1,
§4.6.2; guide §4.2.4).
**Result:** **`AiLevelDenied {code, tool, required, configured, surface,
message}`** — identical on GUI and MCP (MCP: a structured error result, not a
throw), **before argument validation** ("before `args`"; `uiAction` is resolved
earlier by design, `Emerald/src/mcp/gate.ts:243-256`); the tool stays listed in
`tools/list` (present-and-refused); **zero provider call, zero store read, zero
egress**; a call that is both level-denied and argument-invalid refuses
`AiLevelDenied`. This row particularises guide `UDR-04` / `UDG-L4` and
duplicates no `FS-n`.

### 6.14 `StagedAwaitingApproval` — the MCP-origin gated answer
**Condition:** an MCP-origin (or LLM-origin) call to a `reviewGated` tool on a
gated-tool set (`contracts.json:684-691`) while `approvalRequired` (Emerald's
`reviewRequired`) is enabled (§4.6.3; guide §4.2.6 UDG-L15).
**Result:** the call **answers** — it does not hang — **`StagedAwaitingApproval
{reviewId, expiresAt, queueDepth}`**; staging succeeded and the commit is a
separate object the caller cannot perform; `expiresAt` is bounded by
`MAX_PENDING_REVIEW_AGE_MS`; zero authority mutation before a human approve.
Emerald's **pre-E3** answer is the shared canonical `ReviewStageResult
{status:'review-required', reviewId, highlights, targets}`; at unit **E3** it is
renamed/reshaped and the diff highlights/targets move to the MCP-readable
review-state read (`reviewId`-keyed, metadata-only) — the **decision** stays
`mcpExposed:false` (D-20). `docs/defects.md` **GAP-34**.

### 6.15 The review state machine — a late action, or a full queue
**Condition:** an action on a review item that is no longer `pending`
(`approved`/`rejected`/`stale`), or a staging attempt while the queue is at
`MAX_PENDING_REVIEWS` (§4.6.3; guide §4.2.5).
**Result:** a **late action** refuses **`ConflictError`** with zero mutation and
never returns the item to `pending`; a **full queue** refuses
**`OversizeInput`** (never `RateLimited`); `stale` is entered on expiry
(`MAX_PENDING_REVIEW_AGE_MS`), on a level lowering below the pending item's
tool `minLevel` (the level write is the barrier), or on a snapshot/version
mismatch at decision time; terminal states are never reusable; a rejected item
leaves authority unchanged; a non-empty comment is logged (redacted, bounded)
and returned to the acting agent (`contracts.json:806-823`; `interface.md` §7).

### 6.16 `ModelTierUnavailable {reason:'no-provider-configured'}` — the one caller-visible credential refusal
**Condition:** a model/tier is requested and the credential or the vault is
absent, invalid, locked or unavailable — or the catalog is missing/disabled and
the tier has no per-app operator mapping (§4.6.4, §4.6.6; guide §4.3.5 UDG-M5).
**Result:** **one** caller-visible refusal — `ModelTierUnavailable {tier,
providerId?, modelId?, reason:'no-provider-configured'}` — identical on GUI and
MCP; the internal causes (`CredentialMissing`, `CredentialInvalid`,
`vault-locked`, `vault-unavailable`) are **never caller-visible** (host audit
and Emerald's own logs only); **no silent cross-tier fallback** (no downgrade,
no upgrade); the reason enum keeps its four names (no store-outage reason).
Emerald has **no** tier→model mapping today, so this row has no surface to fire
on until unit **E2** / `CAT-A-E1` lands (§4.6.5).

### 6.17 `ModelPricingOutOfBand` — the override-write warning (not a refusal)
**Condition:** a **per-tool default override** write is a model selection and
the selected model's quoted API price (input rate per 1M tokens) is out of line
with its tier band — fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A
(§4.6.5; guide §4.3.3 UDG-M11).
**Result:** **a non-blocking warning** — never a refusal: the selection is
allowed, nothing blocks, the lookup is best-effort and telemetry-free, no
network / no quote / an unparseable quote ⇒ no warning, local providers are
never warned, a promotion to `ultra` is never band-warned, and the operator may
disable the lookup. *(Not applicable until the override surface exists —
`CAT-A-E1`, blocked on E2.)*

### 6.18 Cited suite register rows binding Emerald

Cited from `docs/specs/unified-design-guide.md` §6.2 — **the claim, the
violation-attempt hint, the provenance and the checkable-status live there**;
this table records only the binding and Emerald's home unit. It lists the
register rows whose `home` column names Emerald or an Emerald unit, plus the
app-wide rows the guide says every AI-bearing app carries.

| Register row | Tag | What it binds at Emerald | Emerald home |
| --- | --- | --- | --- |
| **UDR-01** | IM | The level, `approvalRequired`, `tierCeiling` and the tier→model mapping are read **only** from operator-maintained settings — never from tool arguments, tokens, renderer state or an MCP body (`contracts.json:679`; `gate.ts:299-305`) | E2 |
| **UDR-02** | IM | Lockout is monotone: reachable(L) ⊆ reachable(L+1); a per-tool `minLevel` narrows only (`ai-tier.ts:19-37`) | E1 / E2 |
| **UDR-03** | IM | At `ai-disabled` no AI-backed Emerald tool is reachable on either surface; at `non-generative-only` no generative one (embedding/decision — `emerald.search.semantic`, `emerald.attribution.query` — stays); **every non-AI feature stays reachable on both** | E1 / E2 + the suite parity sweep |
| **UDR-04** | IM | `AiLevelDenied` — one name, before `args`, present-and-refused, zero provider/store/egress (`ai-tier.ts:19-37`; `gate.ts:257-265`) | **E4** (ordering pin test) |
| **UDR-06** | IM | No authority mutation before a human approve; no self-approval (one exception: a human window-admin's own human-origin staged Git import); the staging answer shape (pre-E3 `ReviewStageResult` → E3 `StagedAwaitingApproval`) | **E3** |
| **UDR-07** | SM | The closed review state machine `pending → approved \| rejected \| stale`, terminal states never reusable, `ConflictError` + zero mutation | E2 / E3 |
| **UDR-08** | TP | The level write is the barrier: when the operator's level-lowering write returns, every pending item no longer permitted is already `stale` and no provider call can begin | E2 / E3 |
| **UDR-09** | IM | No AI-origin write drives a cascade that produces a second unapproved AI-origin write; no level permits background automatic writes; one dependent commit per operator-visible act (`INV-AI-7`) | E2 |
| **UDR-10** | IM | The level, the flag, the ceiling, the mapping, the audit view and the debug view are **GUI-only** over MCP; every level change and every review decision is audited (`contracts.json:771-789`) | E2 |
| **UDR-11** | SM/IM | The level is **not a foundation feature**; a per-app operator setting on the host settings surface; a total order no non-operator principal can move (`contracts.json:647-653`) | E2 |
| **UDR-12** | IM/TP | An MCP-origin gated call **answers** `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`; the review **state** is MCP-readable per `reviewId` while the decision is not; an expired item cannot be approved | **E3** (`GAP-34`) |
| **UDR-13** | IM | The refusal set is **tier-invariant** — a model tier changes which model is called, never citations, validation or approval gates | E2 / `CAT-A-E1` (no tier mapping today) |
| **UDR-14** | IM | `ModelTierUnavailable`; **no silent cross-tier fallback**; the catalog clause on the gate | E2 / `CAT-A-E1` |
| **UDR-17** | IM | No-context-chatbox: the request-shape predicate, the pane/stage render, the deliverable form — Emerald's per-row review controls `{reviewId, action}` are the named-target precedent | Emerald (declared §4.6.7) |
| **UDR-20** | IM | The document-flow criterion → `support-only` vs `full`; Emerald's declaration is guide §4.2.2 (source-file text + committed authored documents inside; fact store/attribution/indices/review state outside) | Emerald (declared §4.6.1) |
| **UDR-21** | IM | A fresh install has no AI settings record; the effective default is `ai-disabled` + `approvalRequired: false` | E2 |
| **UDR-22** | TP (process) | The corpus process bound: Emerald's corpus is mapped 1:1 onto the suite vocabulary by one decision row (**D-33**, owed) | Emerald's decision register (E1) |
| **UDR-23..UDR-27** | SM/IM | The fresh-install setup flow: it **populates** the record; `ai-disabled` resolves and exits with zero provider prompts; a permissive level requests provider details (`SetupProviderRequired`); the flow is GUI-only and audited; `SetupAlreadyConfigured` on a re-run | E2 |
| **UDR-28** | IM | Local-by-default; **above `fast` the operator must opt in to a hosted provider**; a catalog default is gated identically | E2 (provider config) |
| **UDR-29** | IM/SM | `ultra` is a recorded per-call **promotion** bounded by the ceiling; never automatic; no router/classifier distinguishes heavy from ultra | E2 |
| **UDR-30** | IM | The non-blocking pricing warning at model selection (`ModelPricingOutOfBand`), best-effort, disableable, ultra N/A, local never warned | E2 / `CAT-A-E1` |
| **UDR-31..UDR-37** | IM/SM/TP | The middleman, the per-session mini-wiki, the running summary, the no-AI-only-surface degradation, the three close-out modes and the archival guardrails | Emerald presentation/session unit (§4.6.7 declaration) |
| **UDR-38** | IM | The catalog's allowed scope carries no secret and no endpoint; projectable read-only, **never MCP-writable** | `CAT-A-E1` |
| **UDR-39** | IM | The catalog bundle and every endpoint/allowlist/base-URL datum is carve-out; an import never widens the receiving host's allowlist without the operator's act | `CAT-A-E1` |
| **UDR-40** | IM | Precedence is an order, not a merge (`operator override › catalog tierDefaults › ModelTierUnavailable`), with the gate on both sources | `CAT-A-E1` |
| **UDR-41** | IM | `tierDefaults` keeps `ultra`; **no tool's `tierDefault` may be `ultra`**; a non-promotion `ultra` override/import refuses `tier-not-permitted` | `CAT-A-E1` |
| **UDR-42** | IM | The per-tool default override is operator-owned, per-app, admin-gated, audited, **GUI-only** (neither settable nor readable over MCP) | `CAT-A-E1` |
| **UDR-43** | IM | The override names a **catalog id** and is bounds-checked at write time (four bounds) | `CAT-A-E1` |
| **UDR-44** | IM | The call record names the effective mapping's source + the catalog revision and digest; one `tier-default-override` ring record per write | `CAT-A-E1` |
| **UDR-45** | TP | No credential or approval on this host ⇒ `no-provider-configured`, zero wire requests, no other tier/model | `CAT-A-E1` |
| **UDR-46** | IM | **One** caller-visible refusal for the whole credential/vault family, identical on GUI and MCP; internal causes never caller-visible | Emerald boundary (`CAT-A-E1`) |
| **UDR-47** | IM/TP | The catalog at rest is per app, `storage-unknown` to a sibling; a dependent's path is the **bus projection**, never a store read | `CAT-A-E1` |
| **UDR-51** | TP | A removed catalog id fails closed (`no-provider-configured`) and is surfaced as `dangling`; never a silent re-tier | `CAT-A-E1` |
| **UDR-52** | IM | One alias grammar, one host key per alias (the convergent `host:operator/<alias>`), an injective operator-owned map, refusal at **import/approval/seal, never at call time** | `CAT-A-E1` (app-side mapping) + the host (`CAT-F-E1a`/`CAT-F-N1`) |
| **UDR-54** | IM | The provider-credential vault holds **provider credentials only**; the catalog module holds no credentials — Emerald's other secrets stay in the **per-app** vault | Emerald's own record + the host |
| **UDR-57** | TP | The credential is resolved **only by the host, at egress**, after the approved-endpoint check (and Emerald's DNS pin), injected as a header; no module holds a value | `CAT-A-E1` / the host (`CAT-F-E1a`) |
| **UDR-64** | IM | A missing or disabled catalog never fails boot and never makes a non-AI feature unreachable; no hard `requires.modules` edge; a fresh install with no import runs | `CAT-A-E1` (manifest sweep) |

### 6.19 Emerald net-new register rows (`EMR-01..EMR-12`)

New rows only; each **cites** the guide row it particularises and duplicates no
`FS-n` row. `intent/parked` is the honest status of every row that names an owed
Emerald unit: **no test in the suite owns an Emerald suite-contract row today**
(Emerald's own corpus tests — e.g. `Emerald/tests/unit/ai-tooling/review.test.ts`
— own the shipped behaviour, not this contract).

| ID | Tag | Fail-state / refusal | The always-true claim | Violation-attempt hint | Provenance | Checkable-status | Home | Cites |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **EMR-01** | IM | `AiLevelDenied` | An Emerald tool below its declared `minLevel` refuses `AiLevelDenied {code, tool, required, configured, surface, message}` **identically on GUI and MCP**, **before argument validation**, with **zero provider call, zero store read, zero egress**; a call both level-denied and argument-invalid refuses `AiLevelDenied`; the tool stays in `tools/list` | Call a below-floor Emerald tool with a malformed argument and assert `AiLevelDenied`, not `ValidationError`; assert the tool is still in `tools/list`; assert provider/store/egress counters are zero; assert the MCP answer is a structured result, not a throw | guide UDG-L4; `Emerald/src/mcp/gate.ts:257-265, 268-311`; `ai-tier.ts:19-37`; `Emerald/tests/unit/ai-tooling/gate.test.ts:186-203` (asserts the shipped `AiTierDenied` today — the rename is E1) | `intent/parked` | `../Emerald` — **E4** (ordering pin + rename E1) | UDR-04 |
| **EMR-02** | IM | `UnknownField`; `AiLevelDenied` | The Emerald AI level, `approvalRequired`, `tierCeiling` and the tier→model mapping are read **only** from operator-maintained settings — never from tool arguments (reserved keys refuse `UnknownField`: `origin`, `changeOrigin`, `actingAgent`, `action`, `authority`, `roles`, `tier`, `comment`, `approve`, `revise`, `reject`, `reviewId`), tokens, renderer state or an MCP body; no per-call argument raises the level | Send `aiLevel`/`approvalRequired`/`minLevel`/`tierCeiling` as an Emerald tool argument; mutate renderer state; assert refusal and unchanged behaviour | `contracts.json:679`; `gate.ts:299-305`; `interface.md` §5 | `intent/parked` | `../Emerald` — **E2** | UDR-01 |
| **EMR-03** | IM | — (identifier map; `AiLevelDenied` at runtime) | Emerald's four tiers map **1:1** onto the suite level (`none`→`ai-disabled`, `non-generative`→`non-generative-only`, **`non-code`→`support-only`**, `full`→`full`) and `reviewRequired` is `approvalRequired`; Emerald's **fact store is declared derived/rebuildable**, so `non-code` = `support-only` with **no Emerald semantic edit**; `aiTier`/`minAiTier` stay labelled grandfathered aliases; the alignment is **one Emerald decision row (D-33)** | Diff the `aiTiers`/`reviewPolicy` tables against the guide's identifier map; grep suite docs for `aiTier`/`minAiTier` (grandfathered aliases only); assert the D-33 alignment row exists | guide UDG-L6, §4.2.1.2; `contracts.json:647-676`; `docs/pending.md` D16 | `intent/parked` — **D-33 is owed, not recorded** (2026-12-29 sweep) | `../Emerald` — **E1** | UDR-20, UDR-22 |
| **EMR-04** | SM/TP | `ConflictError`; `OversizeInput` | Emerald's review item state machine is closed: `pending → approved \| rejected \| stale`; terminal states are never reusable; `stale` is entered on expiry, on a level lowering below the pending item's tool `minLevel`, and on a snapshot/version mismatch; a late action refuses `ConflictError` with zero mutation; a full queue (`MAX_PENDING_REVIEWS`) refuses `OversizeInput`; the level write is the barrier (every non-permitted pending item is already `stale` when the write returns) | Model-based legality over the closed state set; expire an item then decide; lower the level under a pending item and race the write's return against an approve; fill the queue | `contracts.json:806-823`; `interface.md` §7; guide §4.5 | `intent/parked` | `../Emerald` — E2 / **E3** | UDR-07, UDR-08 |
| **EMR-05** | IM/TP | `StagedAwaitingApproval`; `NotAuthorized`; absent MCP decision tool | An MCP-origin gated Emerald call **answers** `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}` (never hangs, `expiresAt` bounded); the review **state** is MCP-readable per `reviewId` (metadata-only) while the **decision** stays `mcpExposed:false` (`allowedTransports:['window']`, `allowedRoles:['admin']`, `selfApprovalDenied:true`); an expired item cannot be approved; the pre-E3 `ReviewStageResult` highlights/targets move to the state read and do not survive in the answer | Make an MCP-origin gated call under `approvalRequired` and assert the answer shape; read state per `reviewId` over MCP; attempt the decision over MCP (refused); expire then retry (`ConflictError`) | guide UDG-L15; `contracts.json:771-789`; `Emerald/src/modules/emerald-editor/manifest.json:444-447`; `docs/defects.md` **GAP-34** | `intent/parked` — **no MCP-readable state tool exists today (GAP-34)** | `../Emerald` — **E3** | UDR-06, UDR-10, UDR-12 |
| **EMR-06** | IM | `NotAuthorized`; `ConflictError`; `UnknownField` | No AI/LLM/MCP principal can approve its own or any pending Emerald review (sole exception: a **human window-admin** approving their **own human-origin** staged Git import, `emerald.git.import_apply` only); staging creates **no authority** (non-authoritative `PendingReview`; `ai-tooling` registers no committer; `editor-ui` is the sole approver via `gnosis-store` staged approval, D-24); **no `retry` action** (a retry is a new request with a new `reviewId`); the review pane renders **metadata only**; every decision is audited (`emerald.review.*`) | Attempt self-approve as agent/MCP; approve a human-origin Git import as its own human window-admin (allowed) and a non-Git human change (refused); stage and read authority (unchanged); model-based action-set sweep for a `retry` action; grep the pane forest for source/candidate text | `contracts.json:692-705, 706, 762-769, 830-858`; `interface.md` §5, INV-AI-9/INV-AI-10 | `intent/parked` | `../Emerald` — E2 / **E3** | UDR-06 |
| **EMR-07** | IM | **none** (absence is not a refusal); `ModelTierUnavailable {reason:'no-provider-configured'}`; `storage-unknown` | Emerald reads the model catalog **only** as the `module:model-catalog.projection` bus projection carrying `{schemaVersion, revision, digest, allowed}` (no endpoint origin, alias, base URL or secret — `CatalogAllowed` only); Emerald declares **no** hard `requires.modules` edge on `model-catalog` and never reads the catalog module's `ctx.storage('catalog')`; with the catalog missing or disabled Emerald boots, every non-AI feature stays reachable on both surfaces, its own per-app mapping applies, and a tier with no mapping refuses `no-provider-configured`; a fresh install with no import runs | Subscribe; schema-sweep the payload for endpoint/secret fields; manifest-sweep for a hard edge; disable the module and boot; sweep non-AI tools on GUI and MCP; attempt a sibling `ctx.storage('catalog')` read | guide UDG-M12/M7/L18; review §5.1.2/§5.1.12; `Provident-Electron/src/main/modules/storage.ts:6, 91-94` | `intent/parked` | `../Emerald` — `CAT-A-E1` | UDR-38, UDR-47, UDR-64 |
| **EMR-08** | IM | `ValidationError {field:'tierDefaultOverride'}`; `UnknownField`; `ModelTierUnavailable {reason:'tier-not-permitted'}`; `admin-*`; absent MCP tool | Emerald's per-tool default override is operator-owned, per-app, admin-gated, audited and **GUI-only** (neither settable nor readable over MCP), living in Emerald's own per-tool operator settings record — **not** the catalog store; it names a **catalog id**, is bounds-checked at write (in-catalog ∧ within `[tierFloor, tierCeiling]` ∧ not `ultra` unless a promotion ∧ `minLevel`/`approvalRequired` untouched), appends one `tier-default-override` ring record, and the call record names the mapping source + catalog revision/digest; no user-facing override exists | Attempt each bounds violation; attempt MCP read/write; assert one audit record per write; assert the call-record source/revision/digest | guide UDG-M13; review §5.1.5; `docs/specs/unified-design-guide.md` §1.3 (`CAT-A-E1` blocked on E2 + U4 + GAP-28 + `>=0.7.0`) | `intent/parked` — **blocked** | `../Emerald` — `CAT-A-E1` | UDR-41, UDR-42, UDR-43, UDR-44 |
| **EMR-09** | IM/TP | `ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}`; internal `CredentialMissing`/`CredentialInvalid`/`vault-locked`/`vault-unavailable` never caller-visible | Every credential/vault cause answers **one** caller-visible object, byte-identical on GUI and MCP, naming no internal cause; the reason enum keeps its four names; a missing credential or approval fails closed with **zero wire requests** and no other tier/model resolved; the provider-credential vault holds **provider credentials only** — Emerald's other secrets (Astral/Astrographer connection credentials, TLS/secret management) stay in the **per-app** vault; the alias is the convergent `host:operator/<alias>` and a **name, nothing more** — resolved only by the host at egress after the approved-endpoint check and Emerald's DNS pin | Drive each of the four internal causes and diff the answers on both surfaces; grep MCP results/logs for an internal cause name; seal a non-provider secret into the provider-credential vault and assert refusal; attempt a module-originated resolve | guide UDG-M5/M14; review §5.1.7; `contracts.json` (auth capability, no provider vault today) | `intent/parked` | `../Emerald` — `CAT-A-E1` / the host (`CAT-F-E1a`/`CAT-F-E1b`, GAP-37) | UDR-46, UDR-52, UDR-54, UDR-57 |
| **EMR-10** | IM | `ValidationError {field:'anchor'}`; `pane-zone-undeclared`; `template-stage-not-a-page` | Emerald declares **no** no-context-chatbox carve-out and needs none: every user AI input is a **named target** (the per-row review controls with a comment input carrying `{reviewId, action}`; the `stage-emerald-search` stage template); AI output renders as pane/stage output into declared nodes (`pane-emerald-attribution`, `pane-emerald-review`, `stage-emerald-search`), never an appended artifact mutation; the **deliverable form** is **committed source files in the project + staged review items**; the middleman presentation layer applies (running summary, per-session mini-wiki, debug view operator-gated/GUI-only/audited/off by default) and **no AI-only surface** exists at `ai-disabled` / `non-generative-only` / no provider | Enumerate the authored forests for a text-input node whose action carries no target prop (none); assert every AI output node id is declared in the layout; assert the debug view is off on a fresh install and absent from MCP; at `ai-disabled` assert the editor/refactor/tests/Git surfaces work and the last summary is readable | guide UDG-C1/C2/C3/C5/C8/C9..C14; `Emerald/src/modules/emerald-editor/review-pane.ts:104-118`; `contracts.json:707-760` | `intent/parked` | `../Emerald` — Emerald presentation/session unit | UDR-17, UDR-31..UDR-37 |
| **EMR-11** | IM | — (D4 narrowing parity) | At `ai-disabled` **no AI-backed** Emerald tool is reachable on either surface; at `non-generative-only` **no generative AI-backed** one is, while embedding/decision tooling (`emerald.search.semantic`, `emerald.attribution.query`) stays reachable on both; in both **every non-AI feature stays reachable on both surfaces** (D4 narrowed for AI, never for the rest); the gated-tool set + review queue declaration (`contracts.json:684-691`) keeps all eight grid cells legal | Sweep every AI-backed Emerald tool at `ai-disabled` on GUI and MCP; sweep every generative one at `non-generative-only` while an embedding/decision sweep passes on both; then sweep every non-AI tool on both; assert the gated-tool set is declared | guide UDG-L16, §4.2.1/§4.2.7; `contracts.json:684-691`; `interface.md` §4 | `intent/parked` | `../Emerald` — E1 / E2 + the suite parity sweep | UDR-03, UDR-20 |
| **EMR-12** | TP (process) | — (host pin; `provident-electron` manifest window) | Emerald pins `provident-electron ^0.6.0` today (`Emerald/package.json:17`) and the **catalog/twin work requires `>=0.7.0`** (a **comparison-only** manifest `requires.app` window); `provident-webhost` is **n/a** (Emerald is a Provident-Electron app); the bump is paired with the frozen-corpus / **D-33** alignment and the pin debt parked in `docs/pending.md` **D16**; Emerald has **no `docs/` tree** (`docs/defects.md` **GAP-28**), so the docs shell is sequenced before E1..E4 | Read `Emerald/package.json` and the frozen `hostRange` lines; assert the manifest window reads `>=0.7.0` after `CAT-A-E1`; assert the D-33 row exists; run Emerald's `docs-generate`/`docs-lint --freeze` on a copied tree | `Emerald/package.json:17`; `Emerald/README.md:5`; review §6 headline 1; `docs/pending.md` D16; `docs/defects.md` GAP-28 | `intent/parked` | `../Emerald` — `CAT-A-E1` (pin bump) + E1 (D-33) | UDR-22 (process) |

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

### 7.6 The AI-tooling / review / catalog units owed by Emerald (amended 2026-12-29, unit U4)

This contract states the suite rules; the **Emerald-side units** that discharge
them are owed and **none is claimed landed here** (`docs/specs/unified-design-guide.md`
§1.3, §3.3, §7.3; `docs/specs/centralized-model-catalog-review.md` §6 unit table).

| Unit | Repo | What is owed | Status |
| --- | --- | --- | --- |
| **E1** | `../Emerald` | **D-33 vocabulary alignment** — `non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied`; one decision row + a `docs-generate` run + a freeze-gate rerun on a copied tree (measured surface: 38 src / 136 test / 447 strata lines; 17 test sites assert the refusal name) | **owed** — no `D-33` found in `Emerald/strata/**` on 2026-12-29 |
| **E2** | `../Emerald` | AI settings section (`capabilities.settings[]`) + the **no-MCP-path operator settings record** (level, `approvalRequired`, `tierCeiling`, tier→model mapping) + the resolver wiring + the fresh-install setup flow's record; `tierDefaultOverride` lands here with `CAT-A-E1` | **owed** — no `capabilities` object, no AI settings record today (§4.6.5) |
| **E3** | `../Emerald` | **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`** answer + the **MCP-readable review-state read** keyed by `reviewId` (metadata-only) — the read half | **owed** — `docs/defects.md` **GAP-34** |
| **E4** | `../Emerald` | The **ordering pin test** — level check before `args`, present-and-refused, zero provider/store/egress | **owed** |
| **CAT-A-E1** | `../Emerald` | Read the `module:model-catalog.projection` bus projection; add the **per-tool default override** to the operator settings record | **blocked** on **E2 + U4 + GAP-28 + a `>=0.7.0` bump** (review C-5) |
| **GAP-28** | `../Emerald` | Emerald has **no `docs/` tree** (0 of the 7 mandated artifacts) — the docs shell is sequenced **before** E1..E4 (guide §7.5) | **open** |

**Unverified — stated, not assumed (2026-12-29):**

- **(a) No `D-33` in Emerald's register.** A sweep of `Emerald/strata/**` finds
  no `D-33` and no vocabulary-alignment row; the guide records D-33 as the
  **next free** Emerald id, shared with the pending `^0.5.0`→`^0.6.0` pin ruling
  (`docs/pending.md` D16; guide §7.5). The alignment row is **owed by E1**, not
  recorded.
- **(b) Emerald's manifests carry no `capabilities` object.** Verified: the
  manifests are `emerald-module-manifest/1` with top-level `tools`/`panes`/
  `services`/`requests`; two of them carry a **top-level** `settings:
  [{id, label}]` array (`emerald-git` `git-profiles`, `emerald-editor`
  `agent-fence`) and `emerald-intelligence` carries none. The review's "no
  `capabilities` in Emerald's module manifests" holds for the **wrapper**; the
  existence of two settings sections in Emerald's own manifest schema is noted
  here so E2 reconciles the manifest shape with the guide's
  `capabilities.settings[]` home (§4.6.5).
- **(c) No `Emerald/strata/records/` tree.** Emerald has no publication/records
  subtree (it is the Provident-Node/Provident-Electron records that carry the
  publication evidence cited in `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`); the
  `strata/canonical/generated/**` views and `strata/canonical/*.json` are
  Emerald's only canonical artifacts.
- **(d) The `^0.6.0` bus subscription is unverified.** Whether Emerald's
  `^0.6.0` host supports the `module:model-catalog.projection` module-to-module
  bus door is not established (review §6 flags it); Emerald must bump to
  `>=0.7.0` for `CAT-A-E1` regardless (§4.6.8).
- **(e) No tier→model surface yet.** Emerald has no `tierCeiling`/tier→model
  mapping and no tier-default surface, so `ModelPricingOutOfBand` and
  `ModelTierUnavailable` have no Emerald surface to fire on until **E2** /
  `CAT-A-E1` lands (§6.16, §6.17).

---

## 8. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (Emerald), §4.1 (Provident-Electron), §4.3 (Provident-DSL, Provident-Cordis).
- Layering: `docs/architecture-overview.md` §5.1–5.2 (Emerald in Layer 2, on Layer 1).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Integration summary: `docs/architecture-overview.md` §7 (Emerald→Astral).
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md` §7; `docs/pending.md` #2, **D16**.
- Directed edges: `docs/integration-matrix.md` §3.2 #4/#15/#16/#21.
- Interconnection design: `docs/integration-matrix.md` §4.2.
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5 (AI-tooling parity note — narrowed for AI features, never for the rest).
- Flow examples: `docs/integration-matrix.md` §6.1 (dependency-package wiki — Emerald edits the published page).
- Decisions: `docs/decisions.md` EMERALD-CORDIS-GATE, D2-CLARIFICATION, D4, TOP-LEVEL-ARCH, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE (+ the §4.2.8 / `MODEL-CATALOG-001` amendments), **`UNIFIED-DESIGN-GUIDE-001`**, **`MODEL-CATALOG-001`**, **`MCP-SURFACE-DEFERRED`**, **`PROVIDENT-WEBHOST-0.1.2-PUBLICATION`**.
- The suite AI-tooling + review contract (this contract's §4.6 amends it):
  `docs/specs/unified-design-guide.md` (`UNIFIED-DESIGN-GUIDE-001`) §1.1
  vocabulary, §4.2.1 the two axes + five presets, §4.2.1.1 the document-flow
  criterion, §4.2.2 Emerald's document-flow declaration, §4.2.3 UDG-L8/L9/L13/L18,
  §4.2.4 `AiLevelDenied`, §4.2.5 the approval family (UDG-L14), §4.2.6
  UDG-L15, §4.2.7/§4.2.8 UDG-L16/L17, §4.3 UDG-M1..M14, §4.4 P-1..P-3 +
  UDG-C1..C5, §4.7 the middleman UDG-C8..C14, §6 the Property register
  (UDR-01..UDR-64), §7.3 deferred units, §7.4 handoff rows.
- The catalog architecture / change analysis: `docs/specs/centralized-model-catalog-review.md`
  (`CENTRALIZED-MODEL-CATALOG-REVIEW-001`) §5.1.5 (per-tool override),
  §5.1.7 (one caller-visible refusal), §5.1.12 (availability), §6 (unit table),
  §7.7 (answers); `docs/specs/centralized-model-catalog-proposal.md` (RESHAPED
  by review §5).
- Emerald's own record (read-only, cited): `Emerald/strata/L2/ai-tooling/interface.md`;
  `Emerald/strata/L1/reviews/architectural-decisions.md` (D-09 four tiers,
  D-19 `reviewRequired`, D-20 review-action authority, D-24 sole approver,
  D-30 agent fences, D-31 Git management); `Emerald/strata/canonical/contracts.json`
  (`aiTiers` `:647-676`, `reviewPolicy` `:677-769`, `toolCatalog` `:350-620`);
  `Emerald/src/shared/emerald/ai-tier.ts`; `Emerald/src/mcp/gate.ts`;
  `Emerald/src/modules/**/manifest.json`; `Emerald/package.json`.
- Defects / handoffs: `docs/defects.md` **GAP-28** (no `docs/` tree), **GAP-34**
  (no MCP-readable review-state tool — unit E3), GAP-37 (Electron provider
  credential door / shared vault / key migration), GAP-40 (resolved — the
  convergent `host:operator/<alias>` ref); `docs/HANDOFF.md` Round 10.
