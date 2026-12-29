# Astrographer — Per-Component Behavior Contract

## 1. Status

**DRAFT — per-component contract, 2026-08-31; resynced to `GNOSIS-ENGINE`
2026-12-28 (unit U2 / reshape R17); amended 2026-12-29 by
`UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U5) — the AI-level
contract; the U2 resync is the engine contract.**

**Amendment note (2026-12-29, unit U5).** This pass writes the **shell-side**
half of the AI contract the guide's §5 matrix owes for Astrographer: the new
**§4.7** (the AI capability level, `approvalRequired`, the shell's admitted
`ragQuery`/`ragStream` parameter map, the document-flow declaration, the model
tiers + the per-tool default override, the catalog read, the pricing sanity
check, the presentation layer), the **§4.5.4** carve-out enumeration (UDG-L17),
the **§4.2.6** deliverable form (UDG-C3), the level-gated **§4.5.1**/**§4.5.2**
MCP notes, the **§4.6.2**/**§4.6.3** GUI notes, the **§6** rows this contract
owed (FS-19..FS-26, with FS-3/FS-4 amended in place), and **§7.7** (what is a
shell unit, not this contract's text — GAP-39, unit A1, `CAT-M1..M4`, the vault
alias mapping). The
**engine-side** record is `docs/specs/gnosis.md` §4.7 (the level→permitted
parameter map), §4.8 (the document-flow declaration) and §4.9 (launch-time
identity), unit U3, 2026-12-28 — **cited, not restated**; the U2 resync's
engine content in §4.1–§4.4 is unchanged by this pass.

This is the compile-horizon-review behavior contract for **Astrographer**, the
Graphical RAG front-end + document store/wiki app of the Auspicion Suite. It is
a documentation deliverable only — no code, no tests. It is derived from the
reviewed proposal (the tool brief in `docs/architecture-overview.md` §4.2), the
cross-tool integration matrix (`docs/integration-matrix.md` §3.2), and the
engine/shell boundary analysis
(`docs/research/astrographer-engine-shell-boundary.md`). It is the contract the
Astrographer project's own repo must honor, and the source a TestWriter derives
every state and fail-state from.

**Companion docs:** `docs/architecture-overview.md` (component registry §4,
layering §5, cross-cutting principles §6), `docs/integration-matrix.md`
(directed edges §3.2, parity §5, flows §6), `docs/decisions.md` (D1–D4,
GNOSIS-ENGINE, INCANTER-DISPOSITION, UNIFIED-DESIGN-GUIDE-001,
MODEL-CATALOG-001, PROVIDENT-WEBHOST-0.1.2-PUBLICATION,
AUGUR-SOLOMON-BOUNDARY, SOLOMON-TRUST-PHASING, FIRMAMENT-AUTH,
FIRMAMENT-DATAFLOW, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE,
MCP-SURFACE-DEFERRED),
`docs/specs/gnosis.md` (the canonical engine contract this shell proxies —
§4.1.3 store operations, §4.1.5 `RagStore`, §4.2 graph model, §4.3
fact/citation tracking + provenance, §4.4 consistency, §4.6.1 the query surface,
§4.7 the engine-side record of the level→parameter closed set + §4.8 the
document-flow declaration (both unit U3), §4.9 launch-time model identity, §6
fail-states FS-1..FS-27 — FS-27 `AiLevelDenied` is the shell's own refusal,
enumerated here as **FS-19** (§4.7.3)),
`docs/specs/unified-design-guide.md` (**the contract of record for the AI
level, the document-flow criterion, the tiers, the catalog and the approval
family** — §1.1 vocabulary, §4.2 the two axes + the document-flow criterion +
the approval family + the carve-out, §4.3 the model tiers + the catalog +
credentials, §4.4 P-1..P-3, §4.7 the middleman, §6.1/§6.2 the register, §7.3/§7.4
units + handoffs),
`docs/specs/centralized-model-catalog-review.md` (§5 the catalog rules — the
`CatalogAllowed`/`CatalogEndpoints` split, the per-tool default override, the
vault, anti-oracle; §6 handoffs; §7.7 the user decisions),
`docs/research/astrographer-engine-shell-boundary.md` (what the engine owns vs
what the shell keeps), `docs/research/2026-12-28-unified-design-guide-prior-art.md`
(Astrographer's pre-amendment AI surface, cited in §4.7.7), `docs/pending.md`
(open question #2).

**Resync note (2026-12-28, unit U2 / reshape R17).** This contract was resynced
from the **archived Incanter** prototype engine to **Gnosis**, the production
graph/vector engine (decision **GNOSIS-ENGINE**, 2026-09-08). Three consequences
govern the whole document:

- **The engine is Gnosis.** Its canonical contract is `docs/specs/gnosis.md`;
  this document **cites** it rather than restating it. The engine id value is
  `engine: 'gnosis'` (was `'incanter'`); the engine health state is
  `READY` / `STARTING` / `DEGRADED` / `UNAVAILABLE` (gnosis.md §4.6.1; replaces
  the Incanter-framed `CONNECTED`/`CONNECTING`/`UNAVAILABLE`/`DISCONNECTED`);
  every engine fail-state name is Gnosis's (gnosis.md §6 FS-1..FS-26; FS-27 is
  the shell's `AiLevelDenied`, enumerated here as **FS-19**, §4.7.3) and is
  cited, never invented here.
- **The shell proxies the engine.** Gnosis owns the engine work-package (the
  document store, the knowledge graph, fact/citation tracking, consistency
  enforcement, the RAG/agent-memory retrieval stack — gnosis.md §2,
  `docs/research/astrographer-engine-shell-boundary.md` §3). Astrographer keeps
  the interface/presentation surface (GUI, MCP server, IPC/transport wiring,
  rendering, editing UI, provisioning) and **proxies engine calls over the
  `RagStore` interface + the query/stream/engine-status API**
  (`ragQuery`/`ragStream`/`getEngineStatus`/`getQueryAuditLog`; gnosis.md
  §4.1.5, §4.6.1, §5.1). The concrete transport between shell and engine is
  **not yet pinned** (gnosis.md §7.2 F2); this contract pins the logical surface
  and flags the transport (§7.4, F4).
- **Incanter is archived, not deleted.** `docs/specs/incanter.md` carries a
  dated ARCHIVED status note (decision GNOSIS-ENGINE); no suite contract
  references Incanter as the production engine.

**Unit U5 (the AI-level amendment) — LANDED 2026-12-29.** Per the Unified Design
Guide (`docs/specs/unified-design-guide.md` §1.3 unit `U5`; reshape `R17`: "do
not write the AI amendment onto a stale RAG contract"), the AI capability level,
`approvalRequired`, the model tiers, the catalog rules, the **level → permitted
`ragQuery`/`ragStream`-parameter mapping** (UDG-M9, guide §4.3.9) and the
document-flow criterion mapping for Astrographer's own documents (UDG-L3/L5/L11)
were the deferred U5 deliverables on top of the resynced contract; **they land
in §4.7 of this document** (with §4.2.6, §4.5.1/§4.5.2, §4.5.4 and §6's
FS-19..FS-26). The **engine-side** record of that closed set is
`docs/specs/gnosis.md` §4.7 (unit U3) and the document-flow declaration is
gnosis.md §4.8 — the two records are counterparts, not copies: **the shell
admits, the engine serves** (§4.7.4). The U2 resync's own content in §4.1–§4.4
is unchanged by this pass.

**Open-question flags in this contract** (each is a resolution target before
the corresponding integration can be finalized; see §7):
- **F1 — graph-push format** — **RESOLVED** (decision GRAPH-PUSH-FORMAT):
  `provident-graph/1` is the canonical push contract (§4.4).
- **F2 — MCP surface** (`docs/pending.md` #2): a provisional MCP tool set is
  enumerated here (§4.5) and flagged.
- **F3 — D4 security-configuration carve-out scope** — **RESOLVED** (decision
  D4-CARVEOUT-SCOPE, amended 2026-12-28 by `UNIFIED-DESIGN-GUIDE-001` and
  `MODEL-CATALOG-001`): the Astrographer-specific carve-out set is enumerated
  in §4.5.4, including the amendment's AI-tooling, review-action-authority and
  provider-credential items (**enumerated 2026-12-29, unit U5**).
- **F4 — engine transport/API reconciliation** — **OPEN** (gnosis.md §7.2 F2):
  the logical engine surface is pinned; the shell↔engine wire format is not
  (§7.4).

---

## 2. What the proposal asks

**Purpose.** Astrographer is a **Graphical RAG engine integrated with a
document store/wiki app**. Its defining design goal is to **cross-link or
outright share data embeds directly between documents** so that **overall
documentation consistency can be enforced** — a single source of truth for a
fact, referenced (not duplicated) across every document that needs it.

**Scope.** Astrographer is a **TypeScript/Electron** application built on the
**Provident-Electron** base template (Layer 1 foundation, `docs/architecture-
overview.md` §5.1). It is a **Layer 2 local-first application**
(`docs/architecture-overview.md` §5.2). It is IN DEVELOPMENT. *(Resync note,
2026-12-28 / U2: the brief's "Graphical RAG engine" wording predates the
engine/shell split — the engine is **Gnosis** and Astrographer is the graphical
shell that proxies it; §1 resync note, §4.3.)*

**Design goals from the brief (non-negotiable):**
1. **Graphical RAG.** Documents are stored as Provident graphs; retrieval is
   graph-aware (nodes + edges), not flat text.
2. **Document store / wiki.** Astrographer is the authoring home of
   documentation; documents are the unit of authoring and the unit pushed to
   Astral for hosting.
3. **Cross-link / data-embed consistency.** A fact is defined once and
   referenced or embedded elsewhere; the engine enforces that references stay
   consistent (no stale duplicated facts).
4. **Local-first (D2).** Fully self-hosted, no cloud dependency for core
   function. Interconnection is additive.
5. **MCP-GUI parity (D4).** Every non-security-configuration feature reachable
   through both the GUI and optionally exposable MCP endpoints.
6. **Open-source first (D1, AGPL-3.0).** The tool itself is never paywalled.
7. **Interconnection (D3).** Astrographer both gains and provides utility when
   wired to Zodiac, Astral, Gnosis, Solomon, Emerald, and Firmament.

**Planned integrations (from the brief):**
- **Zodiac** feeds in documentation about dependency packages or similar
  related non-local-available information (edge #1, inbound).
- **Astral** receives documentation as Provident graphs for simple and
  automatic wiki hosting and publishing (edge #2, outbound).
- **Gnosis** is the production graph/vector engine (a separate project in a
  faster/multithread-capable language) that Astrographer's shell consumes
  through the `RagStore` + query/stream/engine-status proxy seam (edge #14,
  inbound; decision GNOSIS-ENGINE; canonical contract `docs/specs/gnosis.md`).
  **Incanter is archived** — the prototype engine this contract was originally
  framed against (§1 resync note).
- **Solomon** links/searches across Astrographer instances (edge #9,
  bidirectional).
- **Emerald** edits/builds on Astrographer's documentation graphs (edges #15
  outbound, #21 inbound).
- **Firmament** bridges to Astrographer (edge #18, inbound).

---

## 3. Feasibility verdict

**Verdict: FEASIBLE-WITH-GAPS.**

**Reasoning.**
- **Feasible core.** The document-store/wiki + cross-link/data-embed model is
  a well-understood authoring problem, and the Provident graph substrate
  (Provident-SSR, Provident-Editable, Provident-Electron — all EXISTING, Layer
  1) already provides the graph model, HTML round-trip, and Electron shell
  Astrographer is built on. The cross-link/data-embed consistency mechanism
  (§4.2) is implementable on that substrate.
- **Feasible RAG boundary.** Consuming **Gnosis** over the `RagStore` +
  query/stream/engine-status proxy seam (edge #14) is a clean process/IPC
  boundary (`docs/research/astrographer-engine-shell-boundary.md` §5.1). The
  **GNOSIS-ENGINE** decision (`docs/decisions.md`, 2026-09-08) makes Gnosis the
  production graph/vector engine — a separate project in a
  faster/multithread-capable language, per INCANTER-DISPOSITION's "production
  engine pulled out of JS" — and archives Incanter as a prototype lexical
  system. Astrographer's RAG surface is a **proxy/client of that engine**, not
  the engine itself.
- **Gaps that block finalization (not feasibility):**
  - **F1 — graph-push format** — **RESOLVED** (decision GRAPH-PUSH-FORMAT):
    `provident-graph/1` is the canonical push contract across
    Astrographer/Astral/Emerald (§4.4).
  - **F2 — MCP surface** (`docs/pending.md` #2) is not yet enumerated
    suite-wide. A provisional set is pinned here (§4.5) but must be
    reconciled against the other tools' specs for D4 parity.
  - **F3 — D4 carve-out scope** — **RESOLVED** (decision D4-CARVEOUT-SCOPE):
    the Astrographer-specific set is pinned here (§4.5.4) within the
    suite-wide minimum set (Firmament auth, Augur broker creds, TLS/secret
    management) + per-tool additions.
  - **Engine transport/API reconciliation (gnosis.md §7.2 F2).** The logical
    engine surface is pinned (`RagStore` + `ragQuery`/`ragStream`/
    `getEngineStatus`/`getQueryAuditLog`; gnosis.md §4.1.5, §4.6.1); the
    concrete wire format between the shell and the Gnosis engine (HTTP/REST +
    SSE, or native IPC) is a Gnosis-repo decision and is not yet pinned. The
    RAG surface here (§4.3) is the shell-side client contract and must be
    reconciled against that transport before the edge is final (§7.4, F4).
- **Not-yet-feasible aspects:** none. The tool is IN DEVELOPMENT and its
  dependencies (Provident foundation) are EXISTING; the remaining blockers are
  contract-pinning, not technical infeasibility.

---

## 4. Behavior contract

This section is the concrete contract a TestWriter derives states from. Every
method/API, its signature, return shape, and throw pattern; every valid/happy-
path state; every documented fail-state. Section numbers are stable references
for the TestWriter and the proofreader.

### 4.1 Document-store / wiki model

**4.1.1 The document unit.** A **Document** is the atomic unit of authoring
and the unit pushed to Astral. A Document is a Provident graph (nodes + edges)
with a stable identity.

- **Document identity:** `documentId` — a stable, globally-unique string
  (UUID v4). Immutable once created. Never reused.
- **Document revision:** `revision` — a monotonically increasing non-negative
  integer, incremented on every committed change. `revision = 0` is the initial
  state of a newly created document.
- **Document content:** `graph` — the Provident graph (the document's body).
  Nodes carry content; edges carry relationships (see §4.2).
- **Document metadata:** `title`, `createdAt` (ISO-8601 UTC), `updatedAt`
  (ISO-8601 UTC), `tags` (string array), `author` (string).
- **Document state machine:** `DRAFT` → `PUBLISHED` → `ARCHIVED`. A document
  may transition DRAFT→PUBLISHED, PUBLISHED→DRAFT (unpublish), PUBLISHED→
  ARCHIVED, DRAFT→ARCHIVED. ARCHIVED is terminal (no further transitions).
  Publishing is the precondition for the Astral push (§4.4).

**4.1.2 The wiki model.** A **Wiki** is a named collection of Documents with a
`wikiId` (UUID v4) and a `name`. A Document belongs to exactly one Wiki.
Cross-wiki references are permitted (a Document in Wiki A may reference a
Document in Wiki B) but are flagged as cross-wiki in the reference graph.

**4.1.3 Store operations (the document-store API).** These are the core
operations a TestWriter derives states from. Each is exposed through both the
GUI (§4.6) and MCP (§4.5).

**Proxy note (resync, 2026-12-28 / U2).** These operations are the
**shell-facing** surface. The engine work-package that persists and enforces
them is Gnosis: the shell proxies them over the **`RagStore` interface**
(gnosis.md §4.1.3 for the operation table, §4.1.5 for the seam — the migration
generalizes C3's `createRemoteRagStore` to `createEngineRagStore`). The
engine-side fail-state names are the same (gnosis.md §6 FS-1..FS-7); where the
two tables differ, gnosis.md governs the engine side and this table governs the
shell side.

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `createDocument` | `(wikiId, {title, tags?, author?}) → Document` | New `Document` at `revision = 0`, state `DRAFT` | `WikiNotFound` if `wikiId` unknown; `ValidationError` if `title` empty or > 200 chars |
| `getDocument` | `(documentId) → Document` | The `Document` at its current revision | `DocumentNotFound` if `documentId` unknown |
| `updateDocument` | `(documentId, {graph, title?, tags?}) → Document` | The `Document` at `revision + 1` | `DocumentNotFound`; `ValidationError` if `graph` is not a valid Provident graph; `ConflictError` if the caller's base revision is stale (optimistic concurrency, see §4.1.4) |
| `deleteDocument` | `(documentId) → void` | `void` | `DocumentNotFound`; `DocumentInUse` if any other document references it (see §4.2.4) |
| `publishDocument` | `(documentId) → Document` | The `Document` with state `PUBLISHED` | `DocumentNotFound`; `UnresolvedReference` if any reference in the graph is unresolved (§4.2.4) |
| `unpublishDocument` | `(documentId) → Document` | The `Document` with state `DRAFT` | `DocumentNotFound`; `InvalidState` if state is not `PUBLISHED` |
| `archiveDocument` | `(documentId) → Document` | The `Document` with state `ARCHIVED` | `DocumentNotFound`; `InvalidState` if state is `ARCHIVED` |
| `listDocuments` | `(wikiId, {state?, tag?, page?, pageSize?}) → {items, total, page, pageSize}` | Paginated list of `Document` summaries | `WikiNotFound`; `ValidationError` if `page < 1` or `pageSize < 1` or `pageSize > 100` |
| `createWiki` | `({name}) → Wiki` | New `Wiki` | `ValidationError` if `name` empty or > 100 chars |
| `getWiki` | `(wikiId) → Wiki` | The `Wiki` | `WikiNotFound` |
| `listWikis` | `() → Wiki[]` | All `Wiki`s | — |

**4.1.4 Optimistic concurrency.** `updateDocument` requires the caller to
supply the base `revision` it read. If the stored `revision` differs from the
caller's base, the update is rejected with `ConflictError` (HTTP 409 / MCP
error). The caller must re-read and re-apply. This is the consistency guard for
concurrent edits (including concurrent Emerald edits, §5.5).

### 4.2 Cross-link / data-embed mechanism (documentation consistency)

This is Astrographer's defining feature. The mechanism enforces that a fact is
defined once and referenced or embedded elsewhere, so documentation stays
consistent.

**4.2.1 Node kinds.** A Provident graph node is one of:
- **`content`** — a normal authored node (text, heading, list, etc.).
- **`fact`** — a single source-of-truth fact node. A fact has a `factKey`
  (stable string, unique within the Wiki) and a `value` (the canonical value).
- **`reference`** — a node that points at a `fact` (or another node) in the
  same or another document. A reference carries a `target` (the target
  `documentId` + node id) and a `mode` (see below).

**4.2.2 Reference modes.**
- **`link`** — a navigational reference. The referencing document stores only
  the target pointer; the displayed value is resolved live from the target at
  render time. No copy of the value is stored.
- **`embed`** — a shared data embed. The referencing document stores a
  **snapshot** of the target's value plus the target pointer. The snapshot is
  the "shared data embed" the brief describes. Consistency is enforced by
  re-syncing snapshots when the target changes (§4.2.3).

**4.2.3 Consistency enforcement (the core invariant).** The invariant:
> **A `fact`'s canonical `value` is the single source of truth. Every
> `embed` that snapshots it must reflect the current canonical value, and
> every `link` must resolve to a live, non-stale target.**

Enforcement rules:
- **On fact update:** when a `fact` node's `value` changes, Astrographer
  computes the set of all `embed` nodes (in any document of the Wiki, and
  across wikis) that snapshot that fact, and marks each as **`STALE`**.
- **Stale state:** an `embed` is `FRESH` (snapshot == canonical value) or
  `STALE` (snapshot != canonical value). A `link` is `RESOLVED` (target exists
  and is not archived) or `BROKEN` (target missing or archived).
- **Re-sync:** a `STALE` embed is re-synced (snapshot updated to the canonical
  value) either automatically (on next render/publish) or on explicit user
  action. Re-sync bumps the referencing document's `revision`.
- **Publish gate:** `publishDocument` (§4.1.3) **fails with
  `UnresolvedReference`** if the document contains any `BROKEN` link or any
  `STALE` embed that has not been re-synced. This is the enforcement point
  that guarantees published documentation is consistent.
- **Consistency report:** `getConsistencyReport(wikiId)` returns the set of
  `{documentId, nodeId, kind: 'link'|'embed', state: 'BROKEN'|'STALE'|'FRESH'|
  'RESOLVED', target}` for every reference in the wiki. This is the
  "documentation consistency" surface the brief names.

**4.2.4 Reference integrity on delete.** `deleteDocument` (§4.1.3) fails with
`DocumentInUse` if any other document contains a `link` or `embed` whose
`target` is in the document being deleted. The user must first remove or
re-point those references. This prevents dangling references.

**4.2.5 Cross-wiki references.** A reference may target a node in another
Wiki. Cross-wiki references are resolved the same way but are flagged in the
consistency report as `crossWiki: true`. A cross-wiki `embed` snapshot is
re-synced on the same rules.

**4.2.6 Deliverable form (UDG-C3).** *Amended 2026-12-29 by
`UNIFIED-DESIGN-GUIDE-001` (unit U5): the no-context-chatbox rule's third
predicate — every app declares its deliverable form.*

**Astrographer's deliverable form is: published documents / wiki pages pushed
to Astral as `provident-graph/1` (§4.4), plus the staged review items** (if and
when this app stages a gated change — §4.7.8 records that it stages nothing
today). A document is the unit of authoring and the unit pushed to Astral
(§4.1.1); the push payload is the canonical `provident-graph/1` contract §4.4.1.
The consistency report (§4.2.3) and the RAG query surface (§4.3) are **surfaces
over** that deliverable, not deliverables of their own; the `RagResult` with its
`citations` is the **engine's** deliverable form (`docs/specs/gnosis.md` §4.8.5),
not Astrographer's.

**Checkable:** this contract carries a deliverable-form sentence (this
paragraph); the pushed payload is `provident-graph/1` (§4.4.1); no other
artifact is claimed as the deliverable.
**Refusal:** — (the declaration is the checkable).

### 4.3 RAG query surface (proxying the Gnosis engine)

The shell proxies the **Gnosis** engine's query/stream/engine-status API
(edge #14 — `docs/integration-matrix.md` §3.2: Gnosis → Astrographer, data,
`HTTP` / `IPC`, PLANNED). Gnosis is the production graph/vector engine
(decision GNOSIS-ENGINE); its canonical contract is `docs/specs/gnosis.md`, and
the engine's own signature/return/fail-state rows (gnosis.md §4.6.1) govern the
engine side. The contract below is the **shell-facing proxy contract
Astrographer must honor** — the shell does not compute retrieval itself. The
transport between shell and engine is not yet pinned (gnosis.md §7.2 F2); this
document's own F4 (§7.4) tracks the shell-side half. **This section was resynced
from the archived Incanter framing to Gnosis on 2026-12-28 (unit U2)**.

**4.3.1 Engine connection state.** Astrographer holds a single configured
Gnosis engine endpoint (`gnosisBaseUrl` — a shell-side configuration datum; the
engine's concrete transport/endpoint is a Gnosis-repo decision, gnosis.md §7.2).
The engine's health state, as reported by `getEngineStatus` (gnosis.md §4.6.1),
is one of: `READY` / `STARTING` / `DEGRADED` / `UNAVAILABLE`. `READY` = all
subsystems operational. `STARTING` = engine booting. `DEGRADED` = a non-core
subsystem (e.g. the embedding provider) is down; core store/graph/lexical
function works. `UNAVAILABLE` = the engine is not running or unreachable. This
**replaces the pre-resync Incanter-framed state set** (`CONNECTED` /
`CONNECTING` / `UNAVAILABLE` / `DISCONNECTED`). `getEngineStatus` reports the
engine's per-subsystem state (`{store, graph, lexical, vector, embedding,
reranker}`) so the shell can surface `DEGRADED` distinctly (gnosis.md §4.6.1).

The engine is **optional** (D2): gnosis.md §4.6.1 states that the shell's
document store and cross-link features work fully without the engine and only
RAG query features require it. **Open (carried, not resolved here):**
gnosis.md §4.1.3/§4.1.5 also assign the store operations to the engine
work-package, so the shell-side store path that runs without the engine is not
pinned; gnosis.md §4.9.4 records that reconciling the store/index clauses
against the in-force Gnosis rows is a **cross-repo pass** — not this unit's
(§7.4).

**4.3.2 RAG query operations.** These are the RAG surface operations, exposed
through both GUI (§4.6) and MCP (§4.5). The signature column mirrors the
engine's own `ragQuery`/`ragStream` parameter set (gnosis.md §4.6.1) because
the shell proxies it; the engine-side fail-state names are gnosis.md §6's and
are cited, not invented.

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `ragQuery` | `(query, {wikiId?, topK?, filters?, mode?: 'flat'\|'graph'\|'vector'\|'hybrid', maxHops?, expand?: 'none'\|'parent', maxParentContext?, multiQuery?: {enabled, n}, compression?: 'none'\|'filter'\|'extract'\|'graph', hyde?: boolean, binaryFirstPass?: boolean, binaryCandidatePool?: number, subTaskDag?: {enabled}}) → RagResult` | `{query, results: [{documentId, nodeId, score, snippet, source: 'local'\|'zodiac', parent?, stale?}], engine: 'gnosis', citations: [{documentId, nodeId}], trace, blockedBy?}` | `EngineUnavailable` if the engine is not `READY` (state `UNAVAILABLE`/`STARTING`; gnosis.md §6 FS-8); `ValidationError` if `query` empty or `topK < 1` or `topK > 50`, or `mode` invalid, or `maxHops` out of range, or `filters` malformed, or an engine retrieval parameter invalid (`multiQuery.n`, `compression`, `hyde`, `binaryFirstPass`, `binaryCandidatePool`, `subTaskDag`; gnosis.md §6 FS-3); `EngineError` if the engine returns a malformed result (gnosis.md §6 FS-9); `TraceUnavailable` if the engine produces a result without a `trace` (gnosis §6 FS-10); `HopLimitExceeded` if a graph traversal exceeds `maxHops` (gnosis §6 FS-11); `CycleDetected` if a graph traversal detects a `reference`→`fact` cycle (gnosis §6 FS-12); plus the engine retrieval fail-states the shell proxies — `EmbeddingUnavailable` (gnosis §6 FS-13), `VectorIndexUnavailable` (gnosis §6 FS-14 — reserved), `LexicalIndexUnavailable` (gnosis §6 FS-15), `RerankerUnavailable` (gnosis §6 FS-16), `CompressionFailed` (gnosis §6 FS-17), `HyDEGenerationFailed` (gnosis §6 FS-18), `MultiQueryExpansionFailed` (gnosis §6 FS-19), `SubTaskDagFailed` (gnosis §6 FS-26) |
| `ragStream` | `(query, {wikiId?, topK?, filters?, mode?, maxHops?, expand?, maxParentContext?, multiQuery?, compression?, hyde?}) → AsyncIterable<RagChunk>` | Stream of `RagChunk` (`{type: 'result'\|'done'\|'error', ...}`) over the engine stream; each `result` chunk carries the full `RagResult` (with `citations`/`trace`) | `EngineUnavailable` if not `READY` (gnosis.md §6 FS-8); `EngineError` on mid-stream failure (emitted as a `type: 'error'` chunk, then the stream closes; gnosis §6 FS-9); the provenance/traversal/retrieval fail-states `TraceUnavailable`/`HopLimitExceeded`/`CycleDetected`/`EmbeddingUnavailable`/`VectorIndexUnavailable`/`LexicalIndexUnavailable`/`RerankerUnavailable`/`CompressionFailed`/`HyDEGenerationFailed`/`MultiQueryExpansionFailed` (gnosis §6 FS-10..FS-19) emitted as a `type: 'error'` chunk, then the stream closes (gnosis.md §4.6.1) |
| `getEngineStatus` | `() → {state, version, subsystems: {store, graph, lexical, vector, embedding, reranker}, baseUrl, lastError?}` | Engine health state + the engine's reported per-subsystem state (gnosis.md §4.6.1). `baseUrl` is the shell-configured `gnosisBaseUrl` and is a **shell-side addition** to the engine's return shape | — |
| `getQueryAuditLog` | `() → QueryAuditEntry[]` | `[{query, filters, mode, resultCount, timestamp, requester}]` | — |

**Note (resync, 2026-12-28 / U2).** Three engine facts are carried here and are
**not** changed by this unit:

- **The engine query signatures carry no model argument** (gnosis.md §4.6.1):
  the shell passes no per-call model/provider selection. The embedding /
  reranker / compressor model identity is **launch-time** and its change forces a
  full re-embedding rebuild — gnosis.md §4.9.1/§4.9.3 (the
  `ENGINE-DURABLE-INDEX-PERSISTENCE` bound; guide §4.3.8 UDG-M8, register row
  UDR-16), which landed with unit **U3**. gnosis.md §4.9.4 carries the
  Gnosis-repo qualification: `RELATE-CUTOVER-D-3-LANDED` supersedes the bound
  *in content* (no persisted derived artifact; indexes rebuild from the graph)
  while the launch-time identity rule is unchanged in substance.
- **`VectorIndexUnavailable` (gnosis.md §6 FS-14) is RESERVED** — gnosis.md
  §4.9.4 records that the variant and its wire row stay but the adapter produces
  it nowhere today. Citing it above and in §4.3.3/§4.5.2/§4.6.3/§6 is therefore
  aspirational: the shell must surface it if produced, and must not expect it.
- **Which parameters the shell *admits* at each AI capability level** is the
  closed-set level→parameter mapping of guide §4.3.9 (UDG-M9, `AiLevelDenied`).
  The engine-side record of that closed set is gnosis.md §4.7 (added by unit
  **U3**; §4.8 is the document-flow declaration); the **Astrographer-side**
  amendment — this document's own AI-level/tier surface — **landed 2026-12-29
  as §4.7 (§4.7.4 is the shell's admission gate, transcribed from gnosis.md
  §4.7.1)**. The shell admits, the engine serves: no level value is ever passed
  to Gnosis and the engine holds no level state (gnosis-AI-1).

**Note (provisional):** `'zodiac'` is a second RAG source alongside the local
engine (§5.7). The `source` union is now `'local'|'zodiac'` — the pre-resync
`'incanter'` member is retired and its role is `'local'` (the engine is the
local engine; gnosis.md §7.7). The union stays provisional pending the Zodiac
integration; when Zodiac is unreachable, a query degrades to local-only results
(§5.7).

**4.3.3 RAG fail-state semantics.** `EngineUnavailable` is raised when the
engine is not `READY` — state `UNAVAILABLE` or `STARTING` (the engine is not
running, is unreachable, or is still booting; gnosis.md §6 FS-8). The pre-resync
Incanter-framed cases (connection refused, timeout, health-check failure) all map
to `UNAVAILABLE`; the retired `DISCONNECTED` state is that case. `EngineError`
is raised when the engine is reachable but returns a malformed result or a
mid-stream/SSE failure (gnosis.md §6 FS-9).

`DEGRADED` is **not** a query-level refusal: core store/graph/lexical function
still serves queries, while a leg that needs the down subsystem fails with its
own engine fail-state — a `vector`/`hybrid` query, or `hyde: true`, when the
embedding provider is unreachable raises `EmbeddingUnavailable` (gnosis.md §6
FS-13); an unbuilt index raises `VectorIndexUnavailable`/`LexicalIndexUnavailable`
(gnosis §6 FS-14/FS-15). The engine is the source of every fail-state name; they are cited
from `docs/specs/gnosis.md` §6, not invented in this document. The GUI must
surface these distinctly (§4.6.3); the MCP surface must return them as
structured errors (§4.5.2).

**4.3.4 Result-level provenance (A1).** Every `RagResult` carries answer-level
provenance so a caller can source and trace the result set — the
explainability/governance surface (`docs/research/2026-09-08-graph-rag-when-
vectors/reports/explainability-governance.md` §2).

- **`citations`** — `[{documentId, nodeId}]`, the **deduplicated grounding set**
  of the result set: the nodes a caller would cite for the answer. For the
  retrieval-only surface this is the deduped set of result nodes (by
  `(documentId, nodeId)`). In `mode: 'graph'` (§4.3.5) it is the deduped set of
  resolved target nodes the traversal reached. Order is by first appearance in
  the result set; duplicates are removed.
- **`trace`** — per-mode (the engine computes it; gnosis.md §4.3.3/§4.6.1):
  - **flat mode:** `{mode: 'flat', engine, topK, source}` — a descriptor of the
    retrieval call (`engine` = `'gnosis'`; `source` = the RAG source
    `'local'|'zodiac'`; `topK` = the requested top-K). The pre-resync
    `engine: 'incanter'` value and the `'incanter'` source member are retired
    (gnosis.md §7.7).
  - **graph mode (§4.3.5):** `[{from: {documentId, nodeId}, to: {documentId,
    nodeId}, edge: 'link'|'embed'|'crosslink', state: 'FRESH'|'RESOLVED'|'STALE'|
    'BROKEN'}]` — the ordered `reference`→`fact` path walked, in traversal order.
    `'crosslink'` is the engine's cross-wiki edge kind (§4.2.5; gnosis.md §4.2.2).
  - **vector / hybrid mode (the engine's legs):** per gnosis.md §4.3.3 —
    `vector` carries the flat descriptor shape with `mode: 'vector'`; `hybrid`
    carries `{mode: 'hybrid', engine: 'gnosis', legs: ['graph','vector','lexical'],
    topK, source}`.
- **`getQueryAuditLog`** — `() → [{query, filters, mode, resultCount, timestamp,
  requester}]`. Returns the RAG query audit log: every `ragQuery`/`ragStream`
  call with the `query` text, the `filters` used (or `null`), the `mode`
  (`'flat'|'graph'|'vector'|'hybrid'`), the `resultCount` returned, the
  `timestamp` (ISO-8601 UTC), and the `requester` (the GUI user id or the MCP
  caller identity). The **recording is engine-side** (Gnosis records the engine
  queries, gnosis.md §4.3.4); the MCP `get_query_audit_log` tool + the GUI audit
  panel are **shell-side** (D4 parity — exposed via both GUI §4.6.2 and MCP
  `get_query_audit_log` §4.5.1).
- **Fail-state `TraceUnavailable`:** if the engine produces a result without a
  `trace`, `ragQuery`/`ragStream` fail with `TraceUnavailable` (§6 FS-16;
  gnosis.md §6 FS-10). A result set without a trace is not a valid `RagResult`.

**4.3.5 Multi-hop traversal + relationship filtering + parent-context (A2).**
The RAG surface gains a deterministic, hop-limited graph walk over the
`reference`→`fact` graph (GAP-7, re-scoped to the engine — NOT an Incanter
change, gnosis.md §4.5.2; the engine implements and contracts the walk and the
shell proxies it). This is a **local, deterministic walk** over the Provident
graph (D2): no graph database, no query language, no external service. The two
engine retrieval legs (`mode: 'vector'` — embeddings; `mode: 'hybrid'` — graph +
vector + lexical, RRF-merged) are the engine's (gnosis.md §4.5.1, §4.5.3) and are
proxied unchanged; this section pins the shell-side surface of the `'graph'` walk.

- **`mode: 'graph'`** — a deterministic, hop-limited walk over the
  `reference`→`fact` graph. `maxHops` is 1–5, default 3. The walk resolves
  through `FRESH`/`RESOLVED` references and **surfaces** `BROKEN`/`STALE` in the
  trace (never silently traverses a stale embed) — honoring the §4.2.3
  consistency invariant. A traversal that resolves no target returns an empty
  result (`results: []`, `citations: []`) with `blockedBy: [{documentId, nodeId,
  state}]` listing the `BROKEN`/`STALE` nodes that blocked the walk. This is a
  **valid state, not an error** (consistent with Zodiac's empty-result pattern).
- **`filters?` shape (pinned; previously undefined):**
  `{nodeKind?: 'content'|'fact'|'reference', edgeType?: 'link'|'embed'|'crosslink',
  target?: {documentId, nodeId}, state?: 'FRESH'|'RESOLVED'|'STALE'|'BROKEN'}`.
  `wikiId` is already a top-level param. Filters restrict which nodes/edges the
  walk (or flat retrieval) considers. The shape matches the engine's
  `filters` (gnosis.md §4.5.2); `'crosslink'` is the cross-wiki edge kind (§4.2.5).
- **`expand: 'parent'`** — parent-context return: return the parent Document (or
  node-cluster) for a retrieved child. Capped by `maxParentContext` (default 5
  expanded hits): the top `maxParentContext` results by `score` carry a `parent`
  field; results beyond the cap are returned without one. **Stale-propagating:**
  a `STALE` embed's parent carries `stale: true` so the generator does not trust
  stale content.
- **Result item shape with `expand: 'parent':`** each result gains
  `parent?: {documentId, title, snippet, stale}` (present only for the capped
  expanded hits).
- **Fail-states:** `HopLimitExceeded` when the walk exceeds `maxHops` without
  resolving a target (§6 FS-17; gnosis.md §6 FS-11); `CycleDetected` when the
  walk detects a `reference`→`fact` cycle (a node already on the current path;
  DAG-RAG pitfall 3, `docs/research/dag-rag-research-notes.md` §5) (§6 FS-18;
  gnosis.md §6 FS-12); `ValidationError` extended for invalid `mode`, `maxHops`
  out of range, or malformed `filters` (§6 FS-3; gnosis.md §6 FS-3).

### 4.4 Provident-graph push format to Astral (edge #2)

**RESOLVED — decision GRAPH-PUSH-FORMAT.** `provident-graph/1` is the
**canonical** push contract between Astrographer/Astral/Emerald, with
mandatory idempotency `(unitId, revision, contentHash)` and an honored `state`
field. The schema below is the canonical contract (§7.1).

**Resync note (2026-12-28, U2).** The Gnosis resync does not change this
section: per gnosis.md §5.2 the Astral push is **via the shell** (this section),
while the **publish gate** and the document state machine are engine-side
(gnosis.md §4.1.1, §4.4.3).

**4.4.1 Canonical schema — `provident-graph/1`.**
A push payload is a JSON object:
```
{
  "schema": "provident-graph/1",
  "source": "<tool id>",
  "documentId": "<uuid>",
  "wikiId": "<uuid>",
  "revision": <int>,
  "state": "PUBLISHED",
  "title": "<string>",
  "graph": { ... Provident graph ... },
  "contentHash": "<sha256 of canonical serialized graph>",
  "pushedAt": "<ISO-8601 UTC>"
}
```
- `schema` — the schema version tag. Astral MUST reject a payload with an
  unknown `schema` value with a `SchemaMismatch` error.
- `source` — the source tool id (e.g. `astrographer`). Astral uses it to
  authenticate the push as coming from a known suite tool (§4.2 of the Astral
  contract).
- `contentHash` — a SHA-256 of the canonical serialized graph. Used for
  idempotency (§4.4.2) and integrity.

**4.4.2 Idempotency requirement (mandatory).** The push MUST be idempotent:
re-pushing the same `(documentId, revision, contentHash)` MUST be a no-op that
returns the same success response and does NOT create a duplicate page or bump
Astral's revision. Astrographer MUST include `contentHash` so Astral can
deduplicate. This is the idempotency guarantee relevant to Cordis
(`docs/architecture-overview.md` §8 item 4).

**4.4.3 Push operations.**

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `pushToAstral` | `(documentId, {astralBaseUrl, authToken?}) → PushResult` | `{accepted: true, astralPageId, astralRevision}` | `DocumentNotFound`; `InvalidState` if document is not `PUBLISHED`; `UnresolvedReference` if the document has `BROKEN` links or `STALE` embeds (§4.2.3); `PushRejected` if Astral returns a non-2xx (including `SchemaMismatch`); `AstralUnavailable` if Astral is unreachable |
| `getPushStatus` | `(documentId) → {lastPushedAt?, lastAstralPageId?, lastAstralRevision?, lastError?}` | Push history for a document | `DocumentNotFound` |

**Auto-publish (edge #2).** Astral honors the pushed `state` field: a pushed
`PUBLISHED` document is created `PUBLISHED` (auto-publish — the "automatic wiki
hosting and publishing" claim), a pushed `DRAFT` stays `DRAFT` (§4.2 of the
Astral contract). Because `pushToAstral` requires the document to be `PUBLISHED`
(§4.1.3), every successful push auto-publishes the Astral-hosted page.

**4.4.4 Push fail-state semantics.** `PushRejected` is raised when Astral is
reachable but rejects the payload (non-2xx, `SchemaMismatch`, auth failure).
`AstralUnavailable` is raised when Astral is unreachable (connection refused,
timeout). A rejected or failed push leaves the document `PUBLISHED` locally but
records `lastError`; the push can be retried (idempotent).

### 4.5 MCP surface (D4)

**FLAG F2 — OPEN (`docs/pending.md` #2).** The suite-wide MCP surface is not
yet enumerated. The following **provisional MCP tool set** is pinned here and
MUST be reconciled with the other tools' specs for D4 parity (§7).

**4.5.1 MCP tool set.** Each MCP tool mirrors a GUI feature (§4.6). The
provisional set:

| MCP tool | Maps to | Signature (inputs → outputs) |
| --- | --- | --- |
| `create_document` | `createDocument` | `(wikiId, title, tags?, author?) → {documentId, revision, state}` |
| `get_document` | `getDocument` | `(documentId) → {documentId, revision, state, title, graph}` |
| `update_document` | `updateDocument` | `(documentId, baseRevision, graph, title?, tags?) → {documentId, revision}` |
| `delete_document` | `deleteDocument` | `(documentId) → {deleted: true}` |
| `publish_document` | `publishDocument` | `(documentId) → {documentId, state: "PUBLISHED"}` |
| `unpublish_document` | `unpublishDocument` | `(documentId) → {documentId, state: "DRAFT"}` |
| `archive_document` | `archiveDocument` | `(documentId) → {documentId, state: "ARCHIVED"}` |
| `list_documents` | `listDocuments` | `(wikiId, state?, tag?, page?, pageSize?) → {items, total, page, pageSize}` |
| `create_wiki` | `createWiki` | `(name) → {wikiId, name}` |
| `list_wikis` | `listWikis` | `() → {wikis: [{wikiId, name}]}` |
| `get_wiki` | `getWiki` | `(wikiId) → {wikiId, name}` |
| `get_consistency_report` | `getConsistencyReport` | `(wikiId) → {references: [{documentId, nodeId, kind, state, target, crossWiki}]}` |
| `rag_query` | `ragQuery` — **AI-backed; level-gated, present-and-refused (§4.7.4)** | `(query, wikiId?, topK?, filters?, mode?, maxHops?, expand?, maxParentContext?, multiQuery?, compression?, hyde?, binaryFirstPass?, binaryCandidatePool?, subTaskDag?) → {query, results, engine, citations, trace, blockedBy?}` (`engine: 'gnosis'`) |
| `rag_stream` | `ragStream` — **AI-backed; level-gated, present-and-refused (§4.7.4)** | `(query, wikiId?, topK?, filters?, mode?, maxHops?, expand?, maxParentContext?, multiQuery?, compression?, hyde?) → stream of RagChunk` |
| `get_query_audit_log` | `getQueryAuditLog` | `() → {entries: [{query, filters, mode, resultCount, timestamp, requester}]}` |
| `push_to_astral` | `pushToAstral` | `(documentId, astralBaseUrl, authToken?) → {accepted, astralPageId, astralRevision}` |
| `get_push_status` | `getPushStatus` | `(documentId) → {lastPushedAt?, lastAstralPageId?, lastAstralRevision?, lastError?}` |
| `get_engine_status` | `getEngineStatus` | `() → {state, version, subsystems, baseUrl, lastError?}` (the engine's health state + subsystem state, gnosis.md §4.6.1) |

**Note (PROVISIONAL — decision MCP-SURFACE-DEFERRED):** the new RAG params on
`rag_query`/`rag_stream` (`mode`, `maxHops`, `expand`, `maxParentContext`,
`filters`, and — as resynced to Gnosis — `multiQuery`, `compression`, `hyde`,
`binaryFirstPass`, `binaryCandidatePool`, `subTaskDag` on `rag_query` only,
which mirror the engine's parameter set, gnosis.md §4.6.1) and the
`get_query_audit_log` tool are **provisional** and are finalized by
Astrographer's implementation pass, per `docs/decisions.md`
MCP-SURFACE-DEFERRED. They are enumerated here for D4 parity (§4.6.2) and
flagged, not locked. **Whether the shell admits a given parameter at the
operator's AI capability level is settled by §4.7.4** (guide §4.3.9 UDG-M9) —
landed 2026-12-29, unit U5.

**Note (level-gated presence-and-refused — 2026-12-29, unit U5; guide
§4.2.4 UDG-L4, §4.2.7 UDG-L16).** `rag_query` and `rag_stream` are **AI-backed
tools** under the suite's definition (guide §4.2.1) and are graded by the
operator's AI capability level:

- **The tool stays in `tools/list` at every level** — present-and-refused, never
  delisted. Making discovery a function of a runtime-mutable security setting
  would leak the level over MCP (UDG-L4).
- **The refusal is per permitted parameter combination, not a per-tool
  `minLevel` floor.** The shell admits only the combinations §4.7.4 permits at
  the operator's level; a call naming a combination outside that set (e.g.
  `hyde: true` or `mode: 'vector'` at `ai-disabled`) refuses **`AiLevelDenied`**
  (§4.7.3, §6 FS-19) — identical on GUI and MCP, at the level-check position
  and **before argument validation**, so a call that is both level-denied and
  argument-invalid refuses `AiLevelDenied`, not `ValidationError`.
- **The AI-level tools: none.** The AI capability level, `approvalRequired`, the
  per-tool `tierCeiling`, the tier→provider/model mapping, the **per-tool default
  override**, the operator audit view and the debug view have **no** MCP tool —
  they are carve-out datums (§4.5.4); **no MCP tool writes the level**, the flag,
  the ceiling, the mapping or the setup flow (UDG-L16, UDG-L17). The catalog's
  allowed content is MCP-readable read-only through the catalog module's own
  `publicTools` alias (§4.7.7); Astrographer adds no MCP tool that imports,
  approves, edits or seals a catalog.
- **Astrographer is an AI-bearing app.** Two rules bind its own AI inputs and
  outputs on both surfaces: the **no-context-chatbox** rule (P-1/P-2/P-3 —
  every user AI input attaches to a contextual action with an identified object;
  AI output renders as pane/stage output, never an appended artifact mutation;
  the deliverable form is §4.2.6) and the **no-AI-only-surface** rule (UDG-C12 —
  non-AI features stay reachable on both surfaces at every level; no screen is
  blank because AI is off). Both are recorded with the middleman and the debug
  view in **§4.7.9**.

**4.5.2 MCP error mapping.** Every MCP tool returns a structured error on
fail-state, mapping the store/engine/push errors (§4.1.3, §4.3.3, §4.3.4,
§4.3.5, §4.4.4) to MCP error codes: `DocumentNotFound`, `WikiNotFound`,
`ValidationError`, `ConflictError`, `DocumentInUse`, `InvalidState`,
`UnresolvedReference`, `EngineUnavailable`, `EngineError`, `TraceUnavailable`,
`HopLimitExceeded`, `CycleDetected`, `PushRejected`, `AstralUnavailable`,
`SchemaMismatch`. The engine retrieval fail-states the shell proxies are mapped
by their Gnosis names — `EmbeddingUnavailable`, `VectorIndexUnavailable`,
`LexicalIndexUnavailable`, `RerankerUnavailable`, `CompressionFailed`,
`HyDEGenerationFailed`, `MultiQueryExpansionFailed`, `SubTaskDagFailed`
(gnosis.md §6 FS-13..FS-19, FS-26).

**The AI-level and tier errors (added 2026-12-29, unit U5).** The mapping above
gains the shell-side names this amendment introduces, all returned as
**structured error results, not throws** (UDG-L4 / UDG-L5):
`AiLevelDenied` (§4.7.3, FS-19), `ModelTierUnavailable`
(`{tier, providerId?, modelId?, reason}` — FS-20), and — only if this app ever
stages a gated change (§4.7.8) — `StagedAwaitingApproval`
(`{reviewId, expiresAt, queueDepth}` — FS-21), `OversizeInput` (FS-22) and
`NotAuthorized` (FS-24); the settings-write names `UnknownField` (FS-25) and
`ValidationError` (FS-3) apply to the operator paths only. **The internal
credential/vault causes** (`CredentialMissing`, `CredentialInvalid`,
`vault-locked`, `vault-unavailable`) **never appear in an MCP result** — the
whole family collapses to the one caller-visible `ModelTierUnavailable
{reason:'no-provider-configured'}` (FS-20, UDG-M5) — and `ModelPricingOutOfBand`
(FS-23) is a **warning**, surfaced on the GUI model-selection surface only,
never an MCP result.

**4.5.3 MCP-GUI parity rule (D4).** Every feature in §4.6 that is NOT a
security-configuration feature MUST be reachable through BOTH the GUI and the
MCP surface. A feature reachable only through one surface is a D4 violation
and a review finding (`docs/integration-matrix.md` §5).

**4.5.4 Security-configuration carve-out (RESOLVED — decision
D4-CARVEOUT-SCOPE).** The following Astrographer features are **security
configuration** and are **GUI-only, blocked from MCP access**:
- **Gnosis engine credentials** (any auth token/secret for the engine
  endpoint; the pre-resync item was "Incanter engine credentials"). Per
  gnosis.md §4.6.2/§7.3, Gnosis itself holds no user-facing credentials — the
  **shell** owns the credential handling for the engine's outbound connections
  (the embedding/LLM provider, the Astral push, the Firmament bridge).
- **Astral push credentials** (the `authToken` for `pushToAstral`).
- **TLS/secret management** for any outbound connection (the Gnosis engine
  endpoint, the embedding/LLM provider, Astral, Firmament).
- **Firmament bridge authentication/authorization** (edge #18; per
  `docs/integration-matrix.md` §5 minimum set).

These are deliberately NOT exposed as MCP tools. The MCP `push_to_astral` tool
accepts an `authToken` input only because the token is supplied by the caller
at call time; Astrographer's own stored credentials are never readable or
writable via MCP.

**Note (amended carve-out, 2026-12-29 — unit U5; guide §4.2.8 UDG-L17, decision
`D4-CARVEOUT-SCOPE` as amended 2026-12-28 by `UNIFIED-DESIGN-GUIDE-001` and
`MODEL-CATALOG-001`).** The `D4-CARVEOUT-SCOPE` row gained exactly three groups;
the Astrographer-specific enumeration of them is **this list** — **GUI-only,
blocked from MCP access**. The three groups are numbered as the guide numbers
them, and "§4.5.4 item 1/2/3" elsewhere in this document means the numbered
group below (not an item of the earlier list above):

1. **AI tooling configuration.** The **AI capability level** (§4.7.1); the
  **`approvalRequired`** flag; the operator per-tool **`tierCeiling`**; the
  **tier→provider/model mapping** — the per-app operator record — **including the
  per-tool default override** (`tierDefaultOverride`, a tier→provider/model
  mapping change, §4.7.6); the **operator audit view** of level changes (the
  no-MCP-path operator storeroom's ring, §4.7.2); the **debug view** of the
  conversation log, the primary model output and reasoning (§4.7.9 — UDG-C8,
  operator-gated, off by default, audited); and the **fresh-install setup flow**
  that populates the record (§4.7.1; guide §4.6).
2. **Review-action authority.** The **approve / revise / reject** decision and
  its bulk forms on a staged AI/MCP change, together with the agent-execution
  authorization those decisions guard. The review queue's **state** remains
  MCP-readable per `reviewId`; the **decision** does not. (Astrographer stages
  nothing today — §4.7.8 records the position; if it ever stages, this item and
  §4.7.8's approval family apply unchanged.)
3. **Model-provider credentials and endpoints.** Provider API keys (today the
  embedding provider's key, `PROVIDENT_EMBEDDING_API_KEY`,
  `src/main/main.ts:287`); **the credential alias map** (the operator-owned
  alias→vault-key record — the convergent spelling is `host:operator/<alias>` on
  both hosts, guide §4.3.7 UDG-M14, decision
  `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`) **and each alias's seal state**
  (sealed / not sealed); **the provider-credential vault's configuration**
  (which backing store, and the store's own credential reference) — the vault is
  a **host** feature, never a module store, and the catalog module holds no
  credentials; the operator-approved **endpoint/origin allowlists** and
  **local-provider base URLs** (today the embedding provider's allowed-host list,
  incl. `api.openai.com` / `api.anthropic.com`, `src/main/embeddings.ts:76-79,
  97-99`; `CatalogEndpoints` stays per app and is never in the shared catalog
  document); the **catalog bundle** (the operator-to-operator export/import
  file, which carries the endpoints); and the **per-tool default override** (a
  tier→provider/model mapping change — also group 1) with its audit view.

**Also carved out.** The **catalog import-approval decision** and the **vault
seal/clear** acts are operator-origin settings acts and are never MCP-settable:
the vault seal/clear audit lives in the host auth audit (`credential.seal` /
`credential.clear`), the catalog approval in the catalog module's own
`approval.json` ring, and the override write in the §4.7.2 audit ring.

**Not in this carve-out.** The catalog's **allowed content** — provider ids,
provider kinds, labels, model ids, labels, model tiers, catalog credential-alias
**names**, and the `fast`/`mid`/`heavy`/`ultra` tier defaults — which is
**MCP-readable (read-only) and never MCP-settable** (a read-only projection tool
over the catalog module's `publicTools` alias, §4.7.7; no MCP tool imports,
approves, edits or seals a catalog).

**The D4 parity statement stands (unchanged).** Everything else in §4.6 stays
MCP-exposed: the AI carve-out narrows D4 **for AI features and never for the
rest** — at `ai-disabled`, at `non-generative-only`, and with the catalog module
absent, every non-AI feature of this contract (documents, wikis, the consistency
report, publish/push, engine status) remains reachable on **both** surfaces
(UDG-L16, §4.5.3, §4.7.9).

### 4.6 GUI surface (parity)

**4.6.1 GUI feature set.** The human-facing GUI exposes every feature in
§4.1–§4.4 plus the security-configuration features in §4.5.4 (which are
GUI-only). The GUI is the Provident-Electron shell rendering Provident graphs.

**4.6.2 GUI parity mapping.** Each GUI screen maps 1:1 to an MCP tool
(§4.5.1): document editor ↔ `update_document`/`get_document`; wiki browser ↔
`list_documents`/`list_wikis`; consistency panel ↔ `get_consistency_report`;
RAG query panel ↔ `rag_query`/`rag_stream`; RAG audit panel ↔
`get_query_audit_log`; publish/push panel ↔ `push_to_astral`; engine status ↔
`get_engine_status`. The GUI additionally exposes the security-configuration
screens (engine credentials, Astral push credentials, TLS/secret management,
Firmament bridge auth) that have NO MCP counterpart (§4.5.4).

The RAG query panel carries the RAG params (§4.3.2, §4.3.5), which mirror the
engine's parameter set (gnosis.md §4.6.1): `mode`
(`'flat'`/`'graph'`/`'vector'`/`'hybrid'`), `maxHops`, `expand`
(`'none'`/`'parent'`), `maxParentContext`, `multiQuery`, `compression`, `hyde`,
`binaryFirstPass`, `binaryCandidatePool`, `subTaskDag`, and the `filters` shape
(`nodeKind`, `edgeType`, `target`, `state`). It surfaces
the result-level provenance (§4.3.4): `citations`, `trace` (the walked
`reference`→`fact` path in graph mode), and `blockedBy` when a graph traversal
resolves no target. The RAG audit panel renders the `getQueryAuditLog` entries
(`query`, `filters`, `mode`, `resultCount`, `timestamp`, `requester`). The
engine-status screen renders the engine's health state
(`READY`/`STARTING`/`DEGRADED`/`UNAVAILABLE`) and its per-subsystem state
(gnosis.md §4.6.1), surfacing `DEGRADED` distinctly. **Which params the panel
may submit at the operator's AI capability level is settled by §4.7.4**
(landed 2026-12-29, unit U5): the panel admits exactly what the MCP tool admits
— the same §4.7.4 combinations at the same level (D4 parity, UDG-L16); a
disallowed combination refuses `AiLevelDenied` on the pane that hosted the
control (§4.7.3, §6 FS-19).

**The operator settings section (added 2026-12-29, unit U5).** Astrographer's
AI capability level, `approvalRequired`, per-tool `tierCeiling`, the
tier→provider/model mapping, the per-tool default override, the audit view and
the debug view are **GUI-only** settings rendered in Astrographer's operator
settings section (§4.7.2) — they have **no** MCP counterpart and are not part of
the §4.6.2 1:1 mapping (§4.5.4). They are the one deliberate D4 exception; the
parity rule in §4.5.3 is narrowed for them and for nothing else.

**4.6.3 GUI fail-state presentation.** The GUI must surface fail-states
distinctly: `EngineUnavailable` (engine not `READY`) vs `EngineError` (§4.3.3)
shown as different states in the RAG panel; `DEGRADED` surfaced as an
engine-health warning rather than a query refusal, with the failing leg's own
fail-state (`EmbeddingUnavailable` gnosis.md §6 FS-13, `VectorIndexUnavailable`
gnosis.md §6 FS-14 — reserved, `LexicalIndexUnavailable` gnosis.md §6 FS-15)
shown against the query that needed it;
`TraceUnavailable` (§4.3.4) shown as a provenance failure in the RAG panel;
`HopLimitExceeded` and `CycleDetected` (§4.3.5) shown as distinct
graph-traversal failures in the RAG panel; `PushRejected` vs `AstralUnavailable`
(§4.4.4) shown as different states in the publish panel; `ConflictError`
(§4.1.4) shown as a reload-and-retry prompt; `UnresolvedReference` (§4.2.3)
shown with the list of `BROKEN`/`STALE` references blocking publish.

**The AI-level and tier states (added 2026-12-29, unit U5).** The GUI must also
surface: `AiLevelDenied` (§4.7.3) on the pane/stage that hosted the control —
never a silent no-op and never a disabled control that hides the level;
`ModelTierUnavailable` (§4.7.6) with its `reason` and, where the refusal is a
settings write, the offending field
(`ValidationError {field:'aiLevel'|'approvalRequired'|'minLevel'|'tierCeiling'|
'tierDefaultOverride'}`); `ModelPricingOutOfBand` (§4.7.7) as a
**non-blocking warning** in the model selector / operator settings surface — the
selection still succeeds; and, only if this app stages a gated change
(§4.7.8), `StagedAwaitingApproval` as a pending item carrying `reviewId`,
`expiresAt` and `queueDepth`, `OversizeInput` on a full queue, and
`ConflictError` on a late action against a stale item. The settings surface must
label the provider default table and the catalog's tier→model table **config, not
contract** (UDG-M3).

### 4.7 The AI capability level, the model tiers, and the catalog (shell-side)

*Amended 2026-12-29 by `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit
U5): guide §1.1 (vocabulary), §4.2 (the two axes, the document-flow criterion,
ownership/home/audit, `AiLevelDenied`, the approval family, D4 semantics, the
carve-out), §4.3 (tiers, the knobs, the local default, fail-closed, the
catalog, the vault), §4.4 (P-1..P-3), §4.7 (the middleman), §6.1/§6.2 (the
register); architecture-review record
`docs/specs/centralized-model-catalog-review.md` §5/§6/§7.7.*

**This is the shell-side half of the AI contract.** The **engine-side** record
is `docs/specs/gnosis.md` §4.7 (the level→permitted parameter map, Gnosis-AI-1/2/3),
§4.8 (the document-flow declaration) and §4.9 (launch-time identity), unit U3 —
**cited, not restated**. The split: the **AI level** governs *whether* (a closed
set of permitted parameter combinations **at the shell**) · the **model tier**
governs *which*, and **only for the shell's own generative calls** · the
**embedding / reranker / compressor model identity is launch-time** (UDG-M9).
Gnosis has **no AI level of its own**, hosts no level state, and requires no code
change; the level is a property of this app.

**4.7.1 The two axes, the five presets, and the legal grid (UDG-L1, UDG-L2,
UDG-L12).**

**Axis 1 — the AI capability level (ordered; suite vocabulary).**

| # | Identifier | Meaning in this app |
| --- | --- | --- |
| 1 | `ai-disabled` | no LLM, embedding, or decision-model call; no AI-backed tool reachable |
| 2 | `non-generative-only` | embedding and decision models only; no generative LLM call |
| 3 | `support-only` | adds generative tools whose writes land **outside the document flow** (§4.7.5) |
| 4 | `full` | adds generative tools that write **inside the document flow** (a document paragraph, a structure edge, document metadata) |

**Axis 2 — `approvalRequired`: boolean**, independent of the level and legal at
every rung.

**The five presets the UI MUST keep showing (exactly five names):**

| Preset name | → axis 1 | → axis 2 |
| --- | --- | --- |
| AI Disabled | `ai-disabled` | `false` |
| Non-Generative Only | `non-generative-only` | `false` |
| Support Only | `support-only` | `false` |
| **Approval Required** | `full` | `true` |
| **Full** | `full` | `false` |

**The legal grid (4 × 2 = 8 cells).** The settings record MUST be able to
express every cell the guide's grid admits; the UI MUST show the five presets
and MAY expose the three unnamed cells (2, 4, 6) as advanced controls. Making any
of them illegal where legal is a security regression — it removes the most
conservative policy combinations. **Scoped in this app:** the "all eight cells
legal" absolute is scoped to an app that has declared its gated-tool set +
review queue or carries a recorded exemption; Astrographer's position is §4.7.8
— **cells with `approvalRequired: true` refuse at the settings write until unit
A1 declares a gated-tool set + review queue** (fail-closed, UDG-L2(c); not a
permanent refusal).

**Illegal states — refused at the settings write (never silently inert;
UDG-L2).** The write MUST refuse: (a) an unknown level identifier; (b) a
non-boolean `approvalRequired`; (c) `approvalRequired: true` where no gated-tool
set + review queue is declared and no exemption is recorded (§4.7.8);
(d) a per-tool `minLevel` on a tool absent from the declared tool catalog;
(e) a `minLevel` above `full`. **Refusal:** `ValidationError {field: 'aiLevel' |
'approvalRequired' | 'minLevel'}` (reuse of the canonical suite name — this
document's FS-3; no new name). **A `minLevel` above the operator's level is not
an illegal setting** — it is the runtime `AiLevelDenied` (§4.7.3).

**Fresh install (UDG-L12).** A fresh Astrographer install has **no AI settings
record** — the record is **absent / `unconfigured`**; the **effective default**
is `ai-disabled` + `approvalRequired: false` until the fresh-install setup flow
(guide §4.6) **populates** it — the flow is what populates the record, not what
seeds it. **The flow is operator-owned, admin-gated, audited and GUI-only**
(never settable through MCP — UDG-L16), and it runs **only** on a fresh install /
`unconfigured` record: re-running it on a configured record is an explicit
operator act and refuses `SetupAlreadyConfigured`; it never silently changes a
configured level (§6 FS-26). No call succeeds above `ai-disabled` without that
explicit operator act; every AI-backed tool refuses `AiLevelDenied` under the
effective default (the RAG surface with the `ai-disabled` admitted set, §4.7.4).

**4.7.2 The level's home — ownership, precedence, audit (UDG-L8, UDG-L9,
UDG-L10, UDG-L13).**

**Operator-owned, admin-gated, audited, per-app.** The AI capability level, the
`approvalRequired` flag, the per-tool `tierCeiling` and the tier→model mapping
(including the per-tool default override) are **one value per app instance per
profile** — not per-user, not per-deployment, not suite-wide; **no per-user
override exists** and none may be added without a new decision.

**The home.** Astrographer's **operator settings section** on
Provident-Electron: a module-contributed `capabilities.settings[]` section
(`settings-<module>-<id>` / `settings-section-<module>-<id>`), whose own settings
refusal is **`settings-malformed`** (`Provident-Electron/src/shared/refusal.ts:122`
— the Provident-Electron name; the Provident-Node settings names are not cited
for this host, UDG-L9). The section is **GUI-only**.

**The record.** The settings record lives in a **no-MCP-path operator
storeroom** — its own store instance, its own lifetime, **no MCP path resolving
into it** (UDG-L9, the D-18 precedent); the audit ring lives in that same
storeroom. The AI level is **not a foundation feature**: no foundation package
reads, stores or exposes a level.

**Audit (UDG-L13).** Every level change and every `approvalRequired` toggle
appends **one redacted, bounded-ring record** `{at, actor, from, to,
approvalRequiredFrom, approvalRequiredTo, correlationId}`; the same ring carries
the `ultra` **promotion** record (`{at, actor, surface, tierFrom, tierTo,
correlationId}`, §4.7.6), the **`debug-view`** toggle record (`{at, actor,
surface, debugViewOn, correlationId}`, §4.7.9) and the **per-tool default
override** record (`tier-default-override {at, actor, surface, tool,
tierDefaultFrom, tierDefaultTo, catalogId, catalogRevision, catalogDigest,
correlationId}`, §4.7.6). The audit **view** is GUI-only. **Two audit homes sit
outside this ring and never enter it:** the catalog import-approval ring
(`approval.json` in the catalog module's own store) and the host auth audit
(`credential.seal` / `credential.clear`, `auth/audit.jsonl`).

**Precedence (an order, not a merge — UDG-L10).** The operator's level (**the
ceiling**) › the per-tool `minLevel` declared by the tool catalog (**narrows
only, never widens**) › the per-call model tier (**never a level**). The level is
the ceiling on *whether*; the tier bounds are the range of *which*.

**The level write is a barrier (guide §4.5).** When the operator's lowering write
returns, every pending item no longer permitted is already `stale`, an in-flight
provider call is cancelled at its own abort point with no late emission or
mutation, and a queued derived-index/enrichment entry is `dropped` (retained as a
record, never resumed). A later raise resurrects nothing. (Astrographer holds no
pending-approval state today — §4.7.8 — so the `stale` clause is vacuous until a
review queue exists; the provider-call and queue clauses bind now.)

**Verified gap (2026-12-29, `docs/research/2026-12-28-unified-design-guide-prior-art.md`
`:470`).** **No AI/model settings section exists in Astrographer today** — the
operator settings pane is referenced only for a store census
(`src/main/mcp-server.ts:984`; `src/shared/types.ts:688`) and the embedding
provider is env-configured (`embeddingProviderConfigFromEnv()`,
`src/main/main.ts:278`). **Unit A1 creates the section**; the home named above is
the contract's requirement, not a description of the current code. **GAP-39**
(Astrographer's packaged name is `provident-electron` — a `userData` collision
hazard for the operator record and the vault; `docs/defects.md`) is a
precondition for the record's home and is a shell-repo migration, not this
contract's text (§7.7).

**4.7.3 `AiLevelDenied` — the shell's canonical refusal (UDG-L4; gnosis.md §6
FS-27 is the engine-side record).**

**One name, whole suite: `AiLevelDenied` (PascalCase).** In this document the
shell's own row is **§6 FS-19**; the engine's §6 catalogue records FS-27 with its
**owner named as the shell** (Gnosis raises no such code and adds no level
check — gnosis-AI-2). The refusal shape is the guide's:

```
AiLevelDenied {
  code: 'AiLevelDenied',
  tool:        <fully-qualified tool name>,
  required:    <level identifier>,   // the tool's declared minLevel (or the refused combination's rung)
  configured:  <level identifier>,   // the operator's level at call time
  surface:     'gui' | 'mcp',
  message:     'AI level below tool minimum'
}
```

**Ordering (MUST — the pin is "before `args`").** `principal/auth → level check
→ approval gating (stage vs commit) → argument validation → provider/store/egress`.
A call that is *both* level-denied and argument-invalid MUST refuse
**`AiLevelDenied`**, never `ValidationError`: the ordering is deterministic and
testable.

**At a denial there is zero provider call, zero store read, zero egress** — and
**zero engine call** (the shell never calls Gnosis with a combination outside
§4.7.4's permitted set, Gnosis-AI-1). **The refusal is identical on GUI and
MCP**: identical code, identical field set, identical ordering; MCP returns it as
a **structured error result, not a throw**; the GUI renders it on the pane/stage
that hosted the control (§4.6.3). **The tool stays listed in `tools/list`** —
present-and-refused, never delisted (§4.5.1).

**4.7.4 The level → permitted `ragQuery`/`ragStream` parameter map — the shell's
admission gate (UDG-M9; transcribed from `docs/specs/gnosis.md` §4.7.1).**

**The shell ADMITS per level; the engine SERVES** (Gnosis-AI-1). The shell admits
**only** the combinations this table permits for the operator's level; it never
calls the engine with a forbidden combination, and **no level value is passed to
Gnosis** — the engine holds no level state and its own rows (gnosis.md §6
FS-1..FS-26) are unchanged by the level.

| Leg / parameter (pinned at gnosis.md §4.6.1) | `ai-disabled` | `non-generative-only` | `support-only` | `full` |
| --- | --- | --- | --- | --- |
| `mode` | `flat` \| `graph` only | adds `vector` \| `hybrid` | same | same |
| embedding leg (the vector index behind `mode: vector\|hybrid`) | **no** | **yes** | yes | yes |
| `hyde` | `false` only | `false` only | permitted | permitted |
| `compression` | `none` \| `filter` only | `none` \| `filter` only | adds `extract` \| `graph` | adds `extract` \| `graph` |
| `multiQuery.enabled` | `false` only | `false` only | permitted | permitted |
| `subTaskDag.enabled` | `false` only | `false` only | permitted | permitted |
| cross-encoder reranker (gnosis.md §6 FS-16) | **no** | **yes** — a scoring (decision) model, not a generator | yes | yes |
| candidate-fact **proposal** (the light-LLM propose stage, gnosis.md §4.3.2a) | **no** | **no** | permitted (uncommitted buffer) | permitted |
| `fact` / `relation` **commit** (outside the document flow, §4.7.5) | **no** | **no** | permitted | permitted |
| writes **inside** the document flow (`content` nodes, structure edges, document metadata, and a `reference` node authored into a document body — §4.7.5) | **no** | **no** | **no** | permitted |

**How a refusal arises.** A `rag_query`/`rag_stream` call naming a combination the
operator's level does not permit refuses **`AiLevelDenied`** (§4.7.3, §6 FS-19) at
the level-check position — the tool itself stays listed in `tools/list`
(present-and-refused, §4.5.1). The admitted set is **identical on both surfaces**:
the GUI RAG query panel (§4.6.2) admits exactly what the MCP tool admits.

**A forbidden combination is not a Gnosis fail-state (Gnosis-AI-2).** If a caller
does reach the engine with a leg its configured provider cannot serve, the engine
answers with the rows it already has — `EmbeddingUnavailable` (gnosis.md §6
FS-13), `RerankerUnavailable` (gnosis.md §6 FS-16), `CompressionFailed`
(gnosis.md §6 FS-17), `HyDEGenerationFailed` (gnosis.md §6 FS-18),
`MultiQueryExpansionFailed` (gnosis.md §6 FS-19), `SubTaskDagFailed` (gnosis.md
§6 FS-26) — all proxied here (§4.3.2, §4.5.2). Every `FS-n` in this sentence is
**gnosis.md's**, not this document's.

**Open reading (recorded, not resolved here).** The suite table admits
`compression: filter` at `ai-disabled` while the guide's own level definition
(`ai-disabled` = no LLM, embedding or decision-model call) does not say which
compressor implementation satisfies it; **unit A1 pins that**. The engine's
compressor behaviour is unchanged, including the graceful degrade to uncompressed
context (gnosis.md §6 FS-17).

**Checkable (register row UDR-05 — the one register row whose `home` is
Astrographer-only, owner `../Astrographer`; eight other rows also name
"Astrographer A1" in their `home` and are mapped in §6):** the admitted set ⊆
the permitted set per level; a spy on the shell→engine call sees no forbidden
combination; the engine produces no `AiLevelDenied`.

**4.7.5 Astrographer's document-flow declaration (UDG-L3, UDG-L5, UDG-L7,
UDG-L11).**

**The declaration (UDG-L7).** Astrographer's **document flow** is: **the body of
a document/wiki page** — its `content` nodes (§4.2.1) — **the structure of that
document** (the document metadata `title` / `tags` / `author`, §4.1.1, **and the
structure edges `doc-head` / `next-section` / `doc-end` / `doc-child`** that
define its entry, linear reading order, terminal sentinel and containment —
guide §4.2.1.1, §4.2.2; the same four edges are gnosis.md §4.8.1's structural
edges) **and any `reference` node authored into a document body**
(§4.2.1–§4.2.2). **Outside the document flow:** `fact` nodes,
`relation` edges, the `link` / `embed` / `crosslink` reference edges, reference
resolution / re-sync (a `STALE` embed re-synced), embeddings, derived indexes and
derived state (the consistency report, the query audit log). This is the
Astrographer row of the guide's per-app declaration table (guide §4.2.2) and the
shell-side counterpart of `docs/specs/gnosis.md` §4.8.

| Write | Document flow | Required level |
| --- | --- | --- |
| a `content` node authored or edited (a document paragraph, heading, list) — §4.1.3 `updateDocument` | **in** | `full` |
| document structure / ordering — the `doc-head` / `next-section` / `doc-end` / `doc-child` edges and the reading order they define | **in** | `full` |
| document metadata — `title`, `tags`, `author` (§4.1.1) | **in** | `full` |
| a `reference` node **authored into a document body** (§4.2.1 node kind `reference`) | **in** (the boundary default) | `full` |
| a `fact` node / candidate-fact commit | **out** | `support-only` |
| a `relation` edge | **out** | `support-only` |
| interlinking — a `link` / `embed` / `crosslink` reference edge, and resolving or re-syncing one (a `STALE` embed re-synced, §4.2.3) | **out** | `support-only` |
| embeddings, the embedding cache, derived indexes, derived state (the consistency report, the query audit log) | **out** | `support-only` |
| the candidate-fact buffer — an uncommitted proposal | **out** | `support-only` |

**The embedding / rerank / compress / HyDE legs.** These are the Gnosis engine's
legs and are classified per gnosis.md §4.7 / §4.8 — the **embedding leg** (the
vector index behind `mode: 'vector'|'hybrid'`) and the **cross-encoder reranker**
are **not admitted at `ai-disabled`** and are admitted from
`non-generative-only` (§4.7.4); the generative legs (`hyde`,
`compression: extract|graph`, `multiQuery`, `subTaskDag`) are admitted from
`support-only`. Their **model identity is launch-time** and theirs is an
operator act at process start whose cost is a full re-embedding rebuild — never a
runtime-selectable identity (gnosis.md §4.9.1/§4.9.3; guide §4.3.8 UDG-M8,
register row UDR-16, whose **shell clause** is Astrographer A1's).

**The floor predicate (UDG-L5).** The suite level is a **floor** over this
declared document flow: a per-tool `minLevel` **MAY be stricter** than the floor
and that is legal, not a finding. An app's existing, stricter per-tool
classification stands untouched.

**The deterministic gate is not an approval gate (UDG-L11).** The consistency
invariant (§4.2.3: no `BROKEN` link, no un-re-synced `STALE` embed at publish) and
the engine's candidate-fact validation are **data-integrity** controls, not
approval gates: they hold **at any level and with or without `approvalRequired`**,
and `approvalRequired` never replaces them. A document-flow write requires `full`
**with or without** `approvalRequired` — the approval flag is the orthogonal axis
(§4.7.1).

**4.7.6 Model tiers, the bounds, and the per-tool default override (UDG-M1,
UDG-M2, UDG-M10, UDG-M13; guide §4.3).**

**Vocabulary (UDG-M1).** **`fast` < `mid` < `heavy` < `ultra`** and nothing else.
`ultra` is a **special promotion tier** above the three primary designations. The
banned synonyms (guide §1.1) MUST NOT appear — "mid-grade", "tier" for the **AI
level**, `minAiTier`/`aiTier` as suite vocabulary, "custom tier". A **custom
model** is an explicit `{providerId, modelId}`.

**The bounds.** The **tool catalog** declares `tierDefault` (required) and
`tierFloor` (optional, default `fast`) **next to `minLevel`**; the **operator**
pins a per-tool **`tierCeiling`** (absent = **`ultra`**). A per-call manual shift
is bounded by `[tierFloor, tierCeiling]` **and** by the operator's approved
catalog; a custom model is bounded only by the operator's approved-provider set.
**Refusal:** `ValidationError {field:'tierCeiling'}` for out-of-order bounds
(`tierFloor > tierCeiling`, or `tierDefault` outside the bounds);
`ModelTierUnavailable {reason:'tier-not-permitted'}` for a per-call request above
`tierCeiling` or below `tierFloor`.

**A tier never changes authority (UDG-M6).** A tier changes *which* model is
called — never citations, validation, or approval gates; the **refusal set is
tier-invariant**.

**The `ultra` promotion (UDG-M10).** `ultra` is reached **only** by an explicit,
recorded, per-call **promotion** of a `heavy` task — never automatic, never a
default: a tool's `tierDefault` CANNOT be `ultra`. Every call's record carries the
resolved `tier` (and `promotedFrom: 'heavy'` when promoted); a promotion ALSO
appends `{at, actor, surface, tierFrom: 'heavy', tierTo: 'ultra',
correlationId}` to the audit ring (§4.7.2). The suite does not design around the
capability difference between a heavy and an ultra model: no task classification,
routing, evaluation or default may depend on it.

**A tier reaches the shell only.** The tier governs **only the shell's own
generative calls** (UDG-M9, gnosis.md §4.9.2): it never reaches Gnosis, and a
shell-side tier shift or `ultra` promotion can never change the model the engine
embeds with. **`ModelTierUnavailable` is a shell refusal and not a Gnosis
fail-state** (this document's FS-20; gnosis.md §6 records the same).

**Precedence and the gate (UDG-M12 / UDG-L8).** The effective tier→model mapping
for (app, tool) is an **order, not a merge**:
```
effective = gate( per-app operator override  ›  catalog tierDefaults  ›  (none) )
where gate(source) := host hosted-opt-in satisfied (UDG-M4)
                    ∧ tierFloor ≤ tier(source) ≤ tierCeiling
(none) or a failed gate ⇒ ModelTierUnavailable {reason:'no-provider-configured' | 'tier-not-permitted'}
```
**Fail-closed (UDG-M5).** An unconfigured, unavailable or unknown tier or model
refuses **`ModelTierUnavailable {tier, providerId?, modelId?, reason:
'no-provider-configured' | 'provider-unreachable' | 'model-not-found' |
'tier-not-permitted'}`** — **never a silent cross-tier fallback** (no downgrade,
no upgrade). **One caller-visible refusal for the whole credential/vault family:**
an absent, invalid, locked or unavailable credential/vault **all** answer the
*identical* `ModelTierUnavailable {tier, providerId?, modelId?,
reason:'no-provider-configured'}`, byte-identical on **GUI and MCP**; the internal
causes (`CredentialMissing`, `CredentialInvalid`, `vault-locked`,
`vault-unavailable`) are **never caller-visible** — host audit and the app's own
logs only — and the **reason enum is unchanged** (it gains no store-outage
reason).

**The local default (UDG-M4).** Embedding/decision (non-generative) AI is **local
by default**. For generative tiers a local default holds where the deployment's
hardware supports it — consumer hardware is not expected to support models above
`fast` — and **above `fast` the operator MUST explicitly opt in to a hosted
provider**. **No tier default — per-app or catalog — resolves to a hosted
provider without a recorded opt-in.** The local endpoint precedent is Ollama on
loopback (`127.0.0.1:11434`); `fake-deterministic` satisfies the default in
deterministic tests.

**The per-tool default override (UDG-M13).** An operator may pin **one tool's**
tier→model mapping, per app, as a field of **Astrographer's own per-tool operator
settings record** (the record that already holds `tierCeiling` — §4.7.2 — **not**
the catalog module's store). Its rules:

- it names a **catalog id** (`providerId/modelId`) — **never** a raw endpoint,
  **never** a credential;
- it is recorded as `{tool, tierDefaultOverride, catalogRevision, catalogDigest,
  at, actor, surface, correlationId}`;
- **write-time bounds check** — (i) the candidate is in the approved catalog's
  allowed set; (ii) `tierFloor ≤ tier(candidate) ≤ tierCeiling`; (iii)
  `tier(candidate) ≠ 'ultra'` unless the write records a promotion;
  (iv) `minLevel` and `approvalRequired` are untouched. (i)/(ii) refuse
  `ValidationError {field:'tierDefaultOverride'}`; (iii) refuses
  `ModelTierUnavailable {reason:'tier-not-permitted'}`; (iv) refuses
  `UnknownField`;
- an **unknown or removed** catalog id refuses at the write; a **later** removal
  fails closed at the next call (`no-provider-configured`, surfaced to the
  operator as `dangling`) — never a silent re-tier;
- **operator-owned, per-app, admin-gated, audited, GUI-only** — neither settable
  nor readable over MCP (carve-out, §4.5.4 item 3 / item 1). Every write appends
  **one `tier-default-override` ring record** and fires the pricing warning
  (§4.7.7 — an override write is a model selection);
- **every call record names the effective mapping's source** (`'override' |
  'catalog-default' | 'tool-spec'`) **plus the catalog revision and digest**, so a
  per-app catalog divergence is visible and auditable;
- the override **never changes authority**, **applies only to its own tool and
  app**, and **no user-facing override exists in v1**.

**The graded tool rows.** Astrographer ships **no generative AI-backed tool of
its own today** (verified 2026-12-29: the shell's AI surface is embeddings plus
the RAG proxy — `docs/research/2026-12-28-unified-design-guide-prior-art.md`:470;
no LLM generation call in `src/`). The per-tool rows (`minLevel`, `tierDefault`,
`tierFloor`) are **declared by unit A1's tool catalog**; this contract fixes the
vocabulary, the bounds, the precedence and the override record, not the rows.
The one row this contract names is the **middleman** (§4.7.9), whose
`tierDefault` is `fast` (UDG-C9). **Flagged for A1:** the shell's source carries
a `propose_candidate_fact` pass-through (`src/main/engine-changes.ts:79`, per the
prior-art research) that is **not** in §4.5.1's provisional MCP set — A1 must
either enumerate it as a graded tool (`minLevel: 'support-only'`, a write
**outside** the document flow, §4.7.5) or record it as an internal, non-MCP path.

**4.7.7 The catalog read and the pricing sanity check (UDG-M12, UDG-M11,
UDG-L18; `MODEL-CATALOG-001`).**

**Astrographer MAY read the model catalog.** The shared, non-secret **model
catalog** is delivered as the generic Provident module `model-catalog` (owned by
`@auspicion/provident-model-catalog`) and read **per app** on the **module bus**:
`module:model-catalog.projection`, payload `{schemaVersion, revision, digest,
allowed}`, `quiet:true`. The read is **`CatalogAllowed` only** — provider ids,
kinds, labels, model ids, labels, tiers, catalog credential-alias **names** and
the `fast`/`mid`/`heavy`/`ultra` `tierDefaults`. **`CatalogEndpoints`** (the
operator-approved endpoint/origin allowlist and local-provider base URLs) stays
**per app** in Astrographer's own operator record and is **never** in the shared
document. No sibling reads the catalog module's store; the bus projection is the
only path.

**No hard dependency — absence degrades (UDG-L18).** Astrographer **MUST NOT
declare a hard `requires.modules` edge on `model-catalog`**: a hard edge would
make a disabled catalog `dependency-unsatisfied` at the resolver and take every
non-AI feature down with it (a D2/D4 finding). Dependents subscribe to the bus
projection and treat **absence as "no catalog"** — the degradation is the
pre-catalog behaviour: Astrographer's own per-app operator mapping applies, and a
tier with no per-app mapping refuses `ModelTierUnavailable
{reason:'no-provider-configured'}`. **The catalog is not required for non-AI
function**; a fresh install with no catalog import runs (`ai-disabled` +
`approvalRequired: false`, §4.7.1). The operator's disable is a recorded act
(Electron's module census row, never re-seeded over, reported by `module.list`
with `status:{loaded:false}`).

**Generative entries only.** The catalog carries **generative** entries only: an
entry with `role:'embedding'` or `role:'decision'` refuses `ValidationError
{field:'role'}` at import. **Astrographer's embedding provider is therefore not a
catalog entry** — it is a **launch-time identity**: the provider config is
env-configured (`embeddingProviderConfigFromEnv()`, `src/main/main.ts:278`), the
key from `PROVIDENT_EMBEDDING_API_KEY` (`main.ts:287`), provider kind `ollama`
(localhost-only) or remote with an allowed-host list including
`api.openai.com` / `api.anthropic.com` (`src/main/embeddings.ts:76-79, 97-99`) —
all per the prior-art research `:470`. The credential, the allowed-host list and
the provider endpoint are **carve-out** (§4.5.4 item 3); the engine's own
embedding/reranker/compressor identity is launch-time on the Gnosis side
(gnosis.md §4.9).

**Read-only to agents.** The catalog's allowed content is **MCP-readable
(read-only)** through the catalog module's own `publicTools` alias (D4 parity)
and **never MCP-settable**: Astrographer adds **no** MCP tool that imports,
approves, edits or seals a catalog, and its own per-app catalog state (the
approved revision, the override) is carve-out.

**The pricing sanity check (UDG-M11 — SHOULD; a warning, never a refusal).** Where
a provider exposes a machine-readable price for a model, at **model selection**
(the operator settings surface and any in-app model picker) the app SHOULD look
up the selected model's quoted API price (**per 1M tokens, input rate**) and
surface a **non-blocking warning** when the price is out of line with the tier's
expected band — **fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A**. The
form is **`ModelPricingOutOfBand {tier, model, pricePerMillion, band}`** (§6
FS-23 — a warning identifier, not a refusal). It is best-effort and D2-clean: **no
network, no quote, or an unparseable quote ⇒ no warning**; the lookup is optional
and **disableable by the operator**; it is telemetry-free; local providers
(Ollama) have no API price and are never warned; a promotion to `ultra` is never
band-warned (`ultra N/A`); the selection is allowed and **nothing blocks**. It
does not re-price existing configurations and never changes a tier or a ceiling.

**4.7.8 The gated-tool set and review queue — Astrographer's recorded position
(UDG-L2(c); the counterpart of gnosis-AI-3).**

**Declaration.** Astrographer declares **no gated-tool set and no review queue in
this amendment**, and this contract names no staged-mutation path. The reason is
structural and verified (2026-12-29, prior-art research `:470`): **the shell ships
no generative AI-backed tool of its own that writes** — its AI surface is
embeddings plus the RAG proxy — so there is no AI-origin mutation to stage, no
pending-approval state, and no queue. The Gnosis **candidate-fact buffer** is a
pre-validation staging area, **not** an approval state (gnosis.md §4.7.3, §4.8.1),
and the pending-approval state belongs to the shell (gnosis-AI-3's exemption
names this app as the owner of the approval gate).

**The guide's exemption route is NOT claimed.** The guide admits an explicit,
recorded exemption naming the reason (e.g. "no gated tools") in place of the
declaration. It is **not** claimed here, because an exemption would let
`approvalRequired: true` be written on an app with no queue — a **silently inert
flag**, which UDG-L2(c) forbids. The honest state is therefore the fail-closed
clause: **`approvalRequired: true` refuses at the settings write with
`ValidationError {field:'approvalRequired'}`** (UDG-L2(c)) until unit A1 declares
the gated-tool catalog and — if any declared tool stages — this section's queue.
**It is not a permanent refusal**: the **"Approval Required"** preset
(`full` + `true`) becomes selectable when that declaration lands; the cells
`ai-disabled`/`non-generative-only`/`support-only` × `approvalRequired: true`
likewise.

**If Astrographer stages, the approval family applies in full (guide §4.2.5
UDG-L14, §4.2.6 UDG-L15).** The shared minimum, stated once here so a TestWriter
can derive it:

- **State machine (closed):** `pending → approved | rejected | stale`; all three
  terminal states are **never reusable**; `stale` is entered on expiry, on a
  level lowering below the tool's `minLevel`, and on a version/snapshot mismatch
  at decision time. **Refusal:** `ConflictError` on a late action, **zero
  mutation** (this document's FS-4).
- **Vocabulary:** `approve | revise | reject` — **`retry` is not an action** (a
  retry is a new request with a new `reviewId`).
- **No self-approval:** the principal that produced a staged change cannot
  approve it; agent/LLM/MCP self-approval is always denied. **Refusal:**
  `NotAuthorized` (FS-24).
- **No authority mutation before approve:** staging creates no authority; a
  pending item is not authority; a rejected item leaves authority unchanged.
- **Expiry + bounded queue:** every pending item has a max age; the queue has a
  max size; a full queue refuses **`OversizeInput`** (FS-22); an expired entry
  becomes `stale` and a late action refuses `ConflictError` with zero mutation.
- **Audit:** one record per decision; a non-empty comment is logged and returned
  to the agent, bounded.
- **Metadata-only rendering:** candidate payloads and source text are never
  rendered — metadata only.
- **D4:** the **decision** is GUI-only (carve-out, §4.5.4 item 2 — window/operator
  origin, admin role, live session); the **state** is MCP-readable per `reviewId`;
  an **MCP-origin gated call answers** — it does not hang —
  **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`** (FS-21).

**4.7.9 The presentation layer (the middleman), the no-context-chatbox rule, and
no AI-only surface (UDG-C1, UDG-C2, UDG-C8–UDG-C14).**

**P-1 — the prohibition predicate (UDG-C1).** No primary AI interaction surface of
this app may contain a free-text input whose submission carries **no named
target**: every user AI input MUST attach to a **contextual action with an
identified object** (a selection, document, node, run, page, widget, conversation,
or board/topic). **The anchor is a request-shape requirement, not a gesture.**
Astrographer records **no carve-out** (the guide's carve-out list is closed:
Familiar — TBD; Mystery — parked). **Flagged for unit A1:** the RAG query panel as
specified in §4.3.2/§4.6.2 takes a free-text `query` with optional `wikiId`,
`filters` and `topK` — **no required target field** — so which surface is the
"primary AI interaction surface" and what its anchor is (a selected document, a
selected node, or a selected wiki as the required non-empty target on the
request) is a **design pin A1 owes**; an unanchored request refuses
`ValidationError {field: 'anchor'}` (reused name).

**P-2 — pane/stage output (UDG-C2).** AI output and AI requests for user
information render as **pane/stage output** — a node id the app's layout declares
— authored via `ctx.render.pane(id).author(forest)` /
`ctx.render.stage(pageId).author(forest)` and announced by `pane-rendered` /
`stage-rendered`. **Never an appended artifact mutation.** **Refusal:**
`pane-zone-undeclared` (an undeclared pane zone); `template-stage-not-a-page` (a
stage builder that does not return a page id).

**P-3 — the deliverable form (UDG-C3).** Published documents / wiki pages pushed to
Astral as `provident-graph/1`, plus the staged review items — **§4.2.6**.

**The middleman (UDG-C9, UDG-C10).** The presentation layer the user sees is a
**running summary** maintained by a **middleman** that reads the main model's
output, reasoning and actions and writes (a) a **per-session mini-wiki** and
(b) that summary. Its defaults and bounds:

- **Tier:** `tierDefault: fast` (the user/operator may shift it within the tier
  bounds; the `ultra` promotion is permitted like any other tier, §4.7.6).
- **Floor:** the **middleman works at `support-only` or higher** — the same floor
  as the LLM tools it presents, adding **no extra level requirement of its own**.
  At `non-generative-only` or below it refuses **`AiLevelDenied`** exactly as the
  tools it present would, and it does not run. (Today the shell presents no gated
  LLM tool, §4.7.8, so `support-only` is the binding floor for Astrographer.)
- **Its writes are session/derived state — NOT this app's document flow**
  (§4.7.5) — so its own writes are a **`support-only`** function, never `full`;
  it **never changes authority**; every call records its `tier` and its role.
- **It is a catalog reader:** its `tierDefault: fast` may come from the catalog's
  `tierDefaults.fast`, gated by the host's recorded opt-in like any other reader,
  and where no catalog entry or no opt-in resolves it **degrades per UDG-C12**
  (below).
- **It is model-selection-visible** (the pricing check, §4.7.7, applies to its
  model).

**The mini-wiki (UDG-C10, UDG-C13, UDG-C14).** A **local (D2)** store scoped to
the session, **referenceable by the main model or sub-agents** (a named target, so
not a no-context surface), and **not the document flow**. Its persistence at
**session wrap** is **user-configurable**, three modes:

1. **Immediate wipe** — on the dedicated wrap gesture the mini-wiki **and its
   backing records** are deleted immediately.
2. **Managed close-out** — on the wrap gesture the middleman commits the
   **user-presented and uncorrected** information (items shown in the summary and
   not corrected) **together with its relevant backing records as main project
   facts** — a fact-store write, **outside the document flow**, so a `support-only`
   function, **gated by `approvalRequired` when that flag is on** (today the flag
   is refused at the write, §4.7.8, so the commit lands under the deterministic
   validation gate only). Nothing unshown and nothing corrected is committed; the
   commit records its provenance (source session).
3. **Archival** — the whole mini-wiki is **left alive in the background** for
   later reference (still referenceable by the main model or sub-agents), under
   the guardrails of UDG-C14.

**Closing/exiting the app is NOT a session wrap** and MUST NOT by itself trigger a
wipe or a commit. **The wrap is an explicit gesture** (a dedicated wrap-session
action). **Archival guardrails (UDG-C14):** configurable **total archived
mini-wiki size** cap; on crossing it the app MUST either **prompt the user for
cleanup** or **auto-discard by date** (configurable policy); every archived entry
carries its date; archived mini-wikis are **listed and user-deletable**; a discard
is recorded. **The size source is Astrographer's own app-local archived mini-wiki
store** (no engine dependency, D2); where archived content or the app's facts are
**Gnosis-backed**, a per-wiki byte read is **not exposed by Gnosis today** —
recorded as **GAP-35** (`docs/defects.md`; guide §7.4). **Refusal:**
`ValidationError` for an invalid mode or an invalid guardrail configuration (a
non-positive cap, an unknown policy); the `admin-*` family for an operator-only
mode change.

**The running summary (UDG-C11) — the standard UI in place of the chat log.** A
running summary of **current state, assumptions, open questions, goals/TODOs**,
rebuilt/updated as the main model acts, and **interactable by the user** (answer
an open question, confirm or correct an assumption, edit a goal/TODO — each a
named-target control). Those interactions are visible to the middleman and to the
main model, so the user steers through the summary, not through a chat log. It
renders as **pane/stage output** (P-2) into nodes the app's layout declares, each
item a **contextual action** (P-1). **Refusal:** `ValidationError` for an
interaction without a named target. **No chat-log view is the default surface.**

**The debug view (UDG-C8 — default non-exposure).** By default the user is **not**
given direct view access to the **conversation log**, the **primary model
output**, or **reasoning**. A **debug view** exposing any of the three exists
**only** as an **operator-gated, GUI-only (carve-out, §4.5.4 item 1), audited**
affordance, **off by default** — enabling it is an explicit operator act recorded
as a `debug-view` audit-ring entry (§4.7.2); it is **never settable through MCP**
and never on by default in any distribution. **Refusal:** the `admin-*` family;
absence of any MCP tool for the debug view.

**No AI-only surface (UDG-C12).** When **no AI-backed tool is running** — any
level below `support-only`, `ai-disabled`, or no provider configured — the
middleman has nothing to present and the app **MUST stay usable**: the
presentation layer degrades to its **last committed summary** (read-only) or to
**pre-authored panes**; the stored summary and the mini-wiki stay readable;
**no screen is blank because AI is off**. Every non-AI feature of this contract
(documents, wikis, the consistency report, publish/push, engine status) remains
reachable on **both** surfaces at every level (D4 narrowed for AI, never for the
rest — §4.5.3, §4.5.4).

---

## 5. Integration contract

Each directed edge from `docs/integration-matrix.md` §3.2 that involves
Astrographer, with the mechanism and the value. Section numbers cross-reference
the behavior contract (§4).

### 5.1 Edge #2 — Astrographer → Astral (data, `GRAPH`, PLANNED)

- **Mechanism:** Provident graph push (§4.4), canonical schema
  `provident-graph/1` (decision GRAPH-PUSH-FORMAT), idempotent via
  `contentHash`.
- **Value:** Astrographer's published documents become Astral-hosted wiki
  pages automatically. This is the "simple and automatic wiki hosting and
  publishing" goal.
- **Contract refs:** §4.4 (push format, idempotency), §4.1.3 `publishDocument`
  (publish gate), §4.5.1 `push_to_astral` (MCP), §4.6.2 (GUI).
- **Fail-states:** §4.4.4 (`PushRejected`, `AstralUnavailable`), §4.2.3
  (`UnresolvedReference` blocks push).

### 5.2 Edge #9 — Solomon ↔ Astrographer (search, `SOLOMON`, IN DEV)

- **Mechanism:** Solomon peer-network search. Astrographer instances join the
  Solomon peer network; Solomon links and searches across Astrographer
  instances (and Zodiac, Astral).
- **Value:** cross-instance discovery of Astrographer documentation that no
  single local instance can provide alone.
- **Contract refs:** `docs/decisions.md` SOLOMON-TRUST-PHASING (suite-internal
  identity + intranet-only mode first; eventual public-key decentralized
  trust), AUGUR-SOLOMON-BOUNDARY (Solomon is remote-facing discovery,
  independent of Augur).
- **Fail-states:** peer auth failure (GUI-only per `docs/integration-matrix.md`
  §5 — peer auth is a security-configuration carve-out); peer unreachable;
  no peers joined (search returns empty, not an error).

### 5.3 Edge #14 — Gnosis → Astrographer (data, `HTTP` / `IPC`, PLANNED)

- **Mechanism:** the shell proxies engine calls over the `RagStore` interface +
  the query/stream/engine-status API (§4.3; gnosis.md §4.1.5, §4.6.1, §5.1;
  `docs/integration-matrix.md` §3.2 edge #14 lists the transport as
  `HTTP` / `IPC`; the concrete wire format is a Gnosis-repo decision, gnosis.md
  §7.2 F2). This edge **supersedes the archived Incanter edge** (decision
  GNOSIS-ENGINE, 2026-09-08 — Incanter was the prototype Rust lexical system,
  now archived; its spec is archived, not deleted).
- **Value:** graph-aware RAG retrieval over Astrographer's documents, delivered
  by the production graph/vector engine (a separate project in a
  faster/multithread-capable language, per INCANTER-DISPOSITION's "production
  engine pulled out of JS").
- **Contract refs:** §4.3 (RAG surface, engine state), §4.5.1 `rag_query`/
  `rag_stream`/`get_engine_status` (MCP), §4.6.3 (GUI fail-state presentation);
  engine-side: `docs/specs/gnosis.md` §4.1.5 (`RagStore`), §4.6.1 (query
  surface), §5.1 (the proxy seam).
- **Fail-states:** §4.3.3 (`EngineUnavailable`, `EngineError`; gnosis.md §6
  FS-8/FS-9) plus the engine retrieval fail-states the shell proxies (gnosis.md
  §6 FS-13..FS-19, FS-26). Engine is optional (D2) — document store works
  without it.

### 5.4 Edge #15 — Astrographer → Emerald (data, `GRAPH` / `MCP`, PLANNED)

- **Mechanism:** Astrographer's documentation graphs are editable/built on in
  Emerald. The graph-push format is the same canonical `provident-graph/1`
  contract (decision GRAPH-PUSH-FORMAT, §4.4).
- **Value:** Emerald (the web development app) can build on Astrographer's
  documentation graphs.
- **Contract refs:** §4.4 (graph format), §4.1.4 (optimistic concurrency —
  Emerald edits must respect `revision`).
- **Fail-states:** `ConflictError` (§4.1.4) on concurrent edits; `SchemaMismatch`
  if Emerald uses an incompatible graph schema.

### 5.5 Edge #21 — Emerald → Astrographer (data, `GRAPH` / `MCP`, PLANNED)

- **Mechanism:** Emerald edits/builds on Astrographer's documentation graphs
  (reverse of #15). Same graph format, same concurrency rules.
- **Value:** Emerald is a design/editing surface for Astrographer documents.
- **Contract refs:** §4.1.4 (optimistic concurrency), §4.2 (cross-link/embed
  consistency — Emerald edits must not break the consistency invariant).
- **Fail-states:** `ConflictError` (§4.1.4); `UnresolvedReference` if an
  Emerald edit introduces a `BROKEN` link or `STALE` embed (§4.2.3).

### 5.6 Edge #18 — Firmament → Astrographer (data, `BRIDGE`, PLANNED)

- **Mechanism:** Firmament creates a secure bridge to the local Astrographer
  instance (tunnel/address-proxy, FIRMAMENT-DATAFLOW; mTLS + optional
  end-to-end mirroring, FIRMAMENT-AUTH).
- **Value:** a local Astrographer instance gains a reachable remote presence
  without compromising D2 local-first.
- **Contract refs:** `docs/decisions.md` FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW;
  `docs/integration-matrix.md` §5 (bridge credentials are GUI-only).
- **Fail-states:** bridge auth failure (GUI-only config); bridge unreachable;
  offline caching (optional) serves cached data when the local instance is
  offline.

### 5.7 Edge #1 — Zodiac → Astrographer (data, `MCP` / `AUGUR`, PLANNED)

- **Mechanism:** Zodiac (backend/remote RAG companion) replies to Astrographer
  queries with pre-graphed, vector-embedded data crawled from the web
  (dependency packages, non-local info).
- **Value:** Astrographer gains access to non-local, current data without
  compromising its local-first core (D2).
- **Contract refs:** `docs/integration-matrix.md` §5 (crawler auth config is
  GUI-only); §4.3 (RAG surface — Zodiac results are a second source alongside
  the local engine, Gnosis; `source: 'local'\|'zodiac'`).
- **Fail-states:** Zodiac unreachable (query returns local-only results, not
  an error); crawler auth config is GUI-only.

### 5.8 Augur fan-out (edges #5/#6)

Astrographer publishes and consumes events through Augur (the event backbone)
for automatic propagation. The per-tool publish/subscribe edges are enumerated
here per `docs/integration-matrix.md` §3.3 note. **Provisional:** Astrographer
publishes `document.published`, `document.updated`, `document.archived` events;
it subscribes to `emerald.document.edited` and `zodiac.query.reply` events.
The exact event schema is owned by the Augur contract (FLAG F5, §7.5).

---

## 6. Fail-states (complete catalogue)

Every documented fail-state, with the section that defines it and the
observable behavior a TestWriter asserts.

| # | Fail-state | Defined in | Observable behavior |
| --- | --- | --- | --- |
| FS-1 | `DocumentNotFound` | §4.1.3 | `getDocument`/`updateDocument`/`deleteDocument`/`publishDocument`/`unpublishDocument`/`archiveDocument`/`getPushStatus` on unknown `documentId` |
| FS-2 | `WikiNotFound` | §4.1.3 | `createDocument`/`listDocuments`/`getWiki`/`getConsistencyReport` on unknown `wikiId` |
| FS-3 | `ValidationError` | §4.1.3, §4.3.2, §4.3.5, **§4.7** | empty/overlong `title`/`name`; invalid `graph`; `page < 1`; `pageSize < 1` or `> 100`; empty `query`; `topK < 1` or `> 50`; invalid `mode` (not `'flat'`/`'graph'`/`'vector'`/`'hybrid'`); `maxHops` out of range (not 1–5); malformed `filters` (invalid enum value, missing `target` fields, invalid `state`); plus the engine retrieval params — `multiQuery.n` out of range, invalid `compression`, `hyde` not boolean, `binaryFirstPass` not boolean, `binaryCandidatePool` not a positive integer, invalid `subTaskDag` (gnosis.md §6 FS-3). **Added 2026-12-29 (U5) — the AI-settings and AI-input fields:** the settings write refuses `{field: 'aiLevel' \| 'approvalRequired' \| 'minLevel'}` (§4.7.1 — an unknown level identifier, a non-boolean flag, `approvalRequired: true` with no declared queue (§4.7.8), a `minLevel` on a tool absent from the catalog, a `minLevel` above `full`), `{field: 'tierCeiling'}` for out-of-order tier bounds (§4.7.6), `{field: 'tierDefaultOverride'}` for an override candidate outside the approved catalog's allowed set or outside `[tierFloor, tierCeiling]` (§4.7.6); `{field: 'anchor'}` for an unanchored user AI input (§4.7.9); and an invalid mini-wiki persistence mode or archival guardrail configuration (§4.7.9) |
| FS-4 | `ConflictError` | §4.1.4, **§4.7.8** | `updateDocument` with stale base `revision` (HTTP 409 / MCP error). **Added 2026-12-29 (U5), approval family — only if this app stages (§4.7.8):** an `approve`/`revise`/`reject` on a `stale` staged item (expired, or stale because the level was lowered below the tool's `minLevel`, or a snapshot/version mismatch at decision time), and a terminal-state reuse — **zero mutation**, never returned to `pending` |
| FS-5 | `DocumentInUse` | §4.2.4 | `deleteDocument` when another document references the target |
| FS-6 | `InvalidState` | §4.1.3 | `unpublishDocument` on non-`PUBLISHED`; `archiveDocument` on `ARCHIVED`; `pushToAstral` on non-`PUBLISHED` |
| FS-7 | `UnresolvedReference` | §4.2.3 | `publishDocument`/`pushToAstral` when the document has `BROKEN` links or `STALE` embeds |
| FS-8 | `EngineUnavailable` | §4.3.3 | `ragQuery`/`ragStream` when the Gnosis engine is not `READY` — state `UNAVAILABLE`/`STARTING` (gnosis.md §6 FS-8). **Resync 2026-12-28 (U2):** the pre-resync row read "when Incanter is `UNAVAILABLE`/`DISCONNECTED`" |
| FS-9 | `EngineError` | §4.3.3 | `ragQuery`/`ragStream` when Gnosis returns a malformed result or a mid-stream/SSE error (gnosis.md §6 FS-9). **Resync 2026-12-28 (U2):** the pre-resync row read "when Incanter returns non-2xx/malformed/SSE-error" |
| FS-10 | `PushRejected` | §4.4.4 | `pushToAstral` when Astral is reachable but rejects (non-2xx, `SchemaMismatch`, auth failure) |
| FS-11 | `AstralUnavailable` | §4.4.4 | `pushToAstral` when Astral is unreachable |
| FS-12 | `SchemaMismatch` | §4.4.1 | Astral rejects a payload with unknown `schema` value |
| FS-13 | Peer auth failure | §5.2 | Solomon peer join/search fails; peer auth is GUI-only (security carve-out) |
| FS-14 | Bridge auth failure / unreachable | §5.6 | Firmament bridge fails; bridge credentials are GUI-only |
| FS-15 | Zodiac unreachable | §5.7 | Zodiac query returns local-only results (not an error); crawler auth is GUI-only |
| FS-16 | `TraceUnavailable` | §4.3.4 | `ragQuery`/`ragStream` when the engine produces a result without a `trace` (gnosis.md §6 FS-10) |
| FS-17 | `HopLimitExceeded` | §4.3.5 | `ragQuery`/`ragStream` in `mode: 'graph'` when the traversal exceeds `maxHops` without resolving a target (gnosis.md §6 FS-11) |
| FS-18 | `CycleDetected` | §4.3.5 | `ragQuery`/`ragStream` in `mode: 'graph'` when the traversal detects a `reference`→`fact` cycle (gnosis.md §6 FS-12) |
| FS-19 | `AiLevelDenied` | §4.7.3, §4.7.1, §4.7.4, §4.7.5 | **The shell's own refusal** (the engine-side record is gnosis.md §6 FS-27, whose owner is this shell; Gnosis raises no such code). Any AI-backed tool (`rag_query`/`rag_stream` and any tool the A1 catalog grades) called **below its `minLevel`, or with a `ragQuery`/`ragStream` parameter combination the operator's level does not admit (§4.7.4)**, refuses `AiLevelDenied {code, tool, required, configured, surface, message}` at the level-check position — **before argument validation** ("before `args`"), with **zero provider call, zero store read, zero egress and zero engine call**; identical on GUI and MCP (a structured error result on MCP, not a throw); the tool stays in `tools/list`. A call that is both level-denied and argument-invalid refuses `AiLevelDenied`, not FS-3. Under the fresh-install effective default (`ai-disabled`, §4.7.1) every AI-backed tool refuses it |
| FS-20 | `ModelTierUnavailable` | §4.7.6 | `{tier, providerId?, modelId?, reason: 'no-provider-configured' \| 'provider-unreachable' \| 'model-not-found' \| 'tier-not-permitted'}` — the shell's refusal, **not a Gnosis fail-state** (a tier never reaches the engine; gnosis.md §4.9.2). Raised when the effective tier→model mapping cannot resolve (no mapping, a failed gate, an absent/unavailable/unknown tier or model — **never a silent cross-tier fallback**) and for a per-call shift above `tierCeiling` or below `tierFloor` (`tier-not-permitted`). **One caller-visible name for the whole credential/vault family:** an absent, invalid, locked or unavailable credential/vault all answer the identical `{reason:'no-provider-configured'}`, byte-identical on GUI and MCP; the internal causes (`CredentialMissing`, `CredentialInvalid`, `vault-locked`, `vault-unavailable`) are **never caller-visible** (host audit and the app's own logs only) and the reason enum gains no store-outage reason. A removed catalog id named by an override fails closed here at the next call, surfaced to the operator as `dangling` |
| FS-21 | `StagedAwaitingApproval` | §4.7.8 | **Conditional — only if Astrographer stages a gated change (§4.7.8; today it stages nothing).** An **MCP-origin gated call answers** `{reviewId, expiresAt, queueDepth}` — an answer, not a hang: staging succeeded, the commit is a separate object the caller cannot perform, `expiresAt` is bounded. The review **state** stays MCP-readable per `reviewId`; the **decision** does not exist on MCP |
| FS-22 | `OversizeInput` | §4.7.8 | **Reused canonical suite name (cited — guide §6.1, not redefined here). Conditional — only if Astrographer stages (§4.7.8).** A gated change offered to a **full** review queue is refused `OversizeInput` (the bounded-queue clause of the approval family, UDG-L14); nothing is staged |
| FS-23 | `ModelPricingOutOfBand` | §4.7.7 | **A warning, not a refusal.** `{tier, model, pricePerMillion, band}` — surfaced on the **GUI** model-selection surface (operator settings / model picker) when the selected model's quoted API price (per 1M tokens, input rate) exceeds its tier's expected band (fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A). The selection **still succeeds**; no network / no quote / an unparseable quote ⇒ no warning; local providers are never warned; a promotion to `ultra` is never band-warned; never an MCP result |
| FS-24 | `NotAuthorized` | §4.7.8, §4.5.4 | **Reused canonical suite name (cited — guide §6.1, not redefined here).** The principal that produced a staged change cannot approve it — agent/LLM/MCP self-approval is always denied (§4.7.8); a review decision attempted over MCP (§4.5.4 item 2); a settings write by a non-operator principal |
| FS-25 | `UnknownField` | §4.7.6 | **Reused canonical suite name (cited — guide §6.1).** The per-tool default override write naming `minLevel` or `approvalRequired` in the same payload (UDG-M13 (iv)); a credential-shaped argument to any tool (guide §4.3.7 UDG-M7) |
| FS-26 | `SetupProviderRequired` / `SetupAlreadyConfigured` | §4.7.1; guide §4.6 | **Cited from the guide (§4.6, §6.1) — the fresh-install setup flow.** `SetupProviderRequired`: a permissive level is selected and the flow cannot resolve it without provider details (provider kind, endpoint, credential alias, tier→model mapping), or the operator explicitly accepts the `ModelTierUnavailable` at call time; `SetupAlreadyConfigured`: the flow is re-run on an already-configured record without an explicit operator act — the flow runs **only** on a fresh install / `unconfigured` record and never silently changes a configured level. GUI-only, operator-owned, audited |

**Resync note (2026-12-28, unit U2).** The engine-named rows (FS-3, FS-8, FS-9,
FS-16, FS-17, FS-18) were resynced to the Gnosis names and now cite
`docs/specs/gnosis.md` §6; **no row was renumbered and no row was added here**.
The engine's additional retrieval fail-states — `EmbeddingUnavailable`
(gnosis.md §6 FS-13), `VectorIndexUnavailable` (gnosis.md §6 FS-14 — reserved),
`LexicalIndexUnavailable` (gnosis.md §6 FS-15), `RerankerUnavailable`
(gnosis.md §6 FS-16), `CompressionFailed` (gnosis.md §6 FS-17),
`HyDEGenerationFailed` (gnosis.md §6 FS-18), `MultiQueryExpansionFailed`
(gnosis.md §6 FS-19), `SubTaskDagFailed` (gnosis.md §6 FS-26) — are
**engine-side** and are proxied by the shell (§4.3.2, §4.5.2); they are cited,
not pinned as shell FS rows. Note that gnosis.md §6 has
its **own** FS numbering — a citation of "gnosis.md §6 FS-13" is not "this
document's FS-13"; and gnosis.md §6 FS-14 (`VectorIndexUnavailable`) is
**reserved** — its variant and wire row stay, but the adapter produces it
nowhere today (gnosis.md §4.9.4, §4.3.2 note).

**The 2026-12-29 amendment (U5) adds rows and changes no existing `FS-n`
number.** It adds **FS-19..FS-26** (the AI-level and tier fail-states this
document's §6 completeness rule owed from **U5**): **FS-19 `AiLevelDenied`** is
the row gnosis.md §6 **FS-27** records with its owner named as the shell — one
name, two records, **no duplicate `FS-n`**; the engine's own FS-1..FS-26 rows are
unchanged by the level (gnosis-AI-2). FS-21 and FS-22 are **conditional** on this
app staging a gated change, which it does not today (§4.7.8); FS-23 is a
**warning**, not a refusal; FS-22/FS-24/FS-25 are **reused canonical suite names
cited from guide §6.1**, not redefined; FS-26 is the guide's setup-flow pair,
cited.
Rows FS-3 and FS-4 gain clauses in place (the AI-settings/AI-input fields; the
approval-family late action) — no renumbering. The engine retrieval fail-states
remain engine-side and proxied (§4.3.2, §4.5.2): no shell `FS-n` is minted for
them here, and `VectorIndexUnavailable` stays reserved.

**Property-register obligations inherited from `UNIFIED-DESIGN-GUIDE-001` §6.2
(2026-12-29, unit U5).** The suite-level Property register
(`docs/specs/unified-design-guide.md` §6.2) is authoritative; this amendment adds
**no new register row** and duplicates **no `FS-n`**. The register rows whose
`home` column names Astrographer — mapped to the section of this contract that
carries them:

- **UDR-05** (`ACP-05`, IM — the closed parameter set; `home` = *"Astrographer A1
  shell unit (owner `../Astrographer`)"*) → **§4.7.4** + **FS-19**;
- **UDR-01** (ACP-01, IM — settings-only reads) → §4.7.2; **UDR-02** (ACP-02, IM —
  monotone lockout, `minLevel` narrows only) → §4.7.1/§4.7.4;
  **UDR-03** (ACP-03, IM — the `ai-disabled`/`non-generative-only` reachability
  sweeps) → §4.7.4 + FS-19; **UDR-04** (ACP-04, IM — the `AiLevelDenied` ordering
  pin) → §4.7.3 + FS-19;
- **UDR-10** (ACP-10, IM — GUI-only level/flag/ceiling/mapping/audit view) →
  §4.7.2 + §4.5.4; **UDR-11** (ACP-11, SM/IM — the level is not a foundation
  feature; the level is a total order) → §4.7.2;
- **UDR-14** (ACP-14, IM — fail-closed, no cross-tier fallback) → §4.7.6 +
  FS-20; **UDR-15** (ACP-15, IM — provider credentials and endpoints never
  MCP-reachable) → §4.5.4 item 3; **UDR-16** (ACP-16, TP — the identity-change
  rebuild; **the shell clause is Astrographer A1's**, the engine half is
  `gnosis.md` §4.9) → §4.7.5;
- **UDR-17** (ACP-17, IM — P-1/P-2 and each app's deliverable form) → §4.7.9 +
  §4.2.6; **UDR-20** (ACP-20, IM — the document-flow criterion) → §4.7.5;
- **UDR-21** (ACP-21, IM — the absent record + the effective default) →
  §4.7.1; **UDR-23..UDR-27** (ACP-23..27 — the fresh-install setup flow) →
  §4.7.1 + FS-26;
- **UDR-28** (ACP-28, IM — local default / hosted opt-in) → §4.7.6;
  **UDR-29** (ACP-29, IM/SM — the `ultra` promotion) → §4.7.6;
  **UDR-30** (ACP-30, IM — the pricing warning) → §4.7.7 + FS-23;
- **UDR-31** (ACP-31, IM — the debug view) → §4.7.9; **UDR-32..UDR-37**
  (ACP-32..37 — the middleman, the mini-wiki, the running summary, no
  AI-only surface, session wrap, archival guardrails) → §4.7.9;
- **UDR-46** (`CMC-12`/`CMC-22`/`M-05`, IM — one caller-visible refusal for the
  credential/vault family) → §4.7.6 + FS-20.

**The catalog rows (`UDR-38..UDR-64`) apply to Astrographer only through the
`MAY` read and its own later catalog units** (`CAT-*`, blocked on **GAP-39** —
§7.7): the rows naming a consuming app's operator settings record or manifest
(UDR-39, UDR-40, UDR-42, UDR-43, UDR-44, UDR-45, UDR-51, UDR-64) bind this app
only when it adopts the catalog; §4.7.7 records the read and the degradation.
The catalog module's own import refusals (`ValidationError {field:'role'}`,
`admin-*`, the `approval.json` ring) are **that module's** — cited, not this
app's tool surface.

**Fail-state completeness rule:** a TestWriter must be able to derive every
state and fail-state from this catalogue plus the operation tables in §4.1.3,
§4.3.2, §4.4.3, §4.5.1, and §4.7 (the AI-level, tier, catalog and presentation
rules). Any behavior not covered here or in those tables is
a spec gap and a review finding.

---

## 7. Gaps + costs-benefits

The open questions that block finalization, and the cost/benefit of resolving
each.

### 7.1 F1 — Graph-push format — RESOLVED (decision GRAPH-PUSH-FORMAT)

- **Status:** `provident-graph/1` is the **canonical** push contract across
  Astrographer/Astral/Emerald, with mandatory idempotency `(unitId, revision,
  contentHash)` and an honored `state` field (§4.4). This resolves
  `docs/pending.md` #9.
- **Remaining work:** pin the canonical serialization (for `contentHash`
  stability) in the Astral and Emerald contracts so edges #2/#15/#21 are
  final.
- **Benefit:** unblocks the flagship Astrographer→Astral wiki-publishing flow
  and the Emerald edit round-trip; satisfies the Cordis idempotency relevance
  (`docs/architecture-overview.md` §8 item 4).

### 7.2 F2 — MCP surface (`docs/pending.md` #2)

- **Gap:** the MCP tool set (§4.5.1) is provisional. D4 parity requires the
  suite-wide MCP surface to be enumerated and reconciled across all tools.
- **Cost of resolving:** enumerating each tool's MCP tools and reconciling
  shared surfaces (e.g. the Augur event tools, the Solomon search tool).
- **Benefit:** makes D4 parity verifiable; unblocks the live-scenario gate
  (MCP/UI parity testing).

### 7.3 F3 — D4 security-configuration carve-out scope — RESOLVED (decision
D4-CARVEOUT-SCOPE)

- **Status:** the D4 security-configuration carve-out (GUI-only) is the
  minimum set (Firmament auth, Augur broker creds, TLS/secret management) +
  per-tool additions. The Astrographer-specific set is pinned in §4.5.4. This
  resolves `docs/pending.md` #10. The row was **amended 2026-12-28** by
  `UNIFIED-DESIGN-GUIDE-001` and `MODEL-CATALOG-001`; those added items are
  enumerated in §4.5.4 (**groups 1–3, landed 2026-12-29, unit U5**).
- **Remaining work:** confirm no carve-out feature leaks into MCP (a
  tool-catalog sweep — the register rows UDR-10/UDR-15/UDR-42/UDR-53, home'd on
  unit **A1** and the hosts).
- **Benefit:** closes the one deliberate D4 exception; prevents accidental
  MCP exposure of credentials.

### 7.4 F4 — engine transport/API reconciliation (was: Incanter API
reconciliation)

- **Gap:** the RAG surface (§4.3) is the shell-side proxy contract. The engine's
  logical surface is pinned by `docs/specs/gnosis.md` (§4.1.5 `RagStore`,
  §4.6.1 `ragQuery`/`ragStream`/`getEngineStatus`/`getQueryAuditLog`), but the
  concrete transport between the shell and the Gnosis engine is not
  (gnosis.md §7.2 F2). **Resync 2026-12-28 (U2):** the pre-resync gap named
  Incanter's endpoints (`../Incanter/docs/specs/07_api_interface.md`); Incanter
  is archived (decision GNOSIS-ENGINE) and its spec is archived, not deleted.
- **Cost of resolving:** pinning the wire format (HTTP/REST + SSE, or native
  IPC) and the `ragStream` event schema for the proxy seam (gnosis.md §7.2).
- **Benefit:** makes edge #14 (PLANNED) testable end-to-end; confirms the
  `EngineUnavailable`/`EngineError` split matches the real transport's failure
  modes.
- **Open, carried with the gap:** (a) the shell-side store path when the engine
  is `UNAVAILABLE` — gnosis.md §4.6.1 states the shell's document store works
  without the engine while §4.1.3/§4.1.5 assign the store operations to the
  engine work-package (flagged in §4.3.1; gnosis.md §4.9.4 names reconciling the
  store/index clauses a cross-repo pass, so this is not a U2 item); (b) the
  shell's `getEngineStatus.baseUrl` is a shell-side addition to the engine's
  return shape (§4.3.2); (c) gnosis.md §6 FS-14 (`VectorIndexUnavailable`) is
  **reserved** and produced nowhere today (§4.3.2 note).

### 7.5 F5 — Augur event schema

- **Gap:** the Augur fan-out events (§5.8) are provisional. The exact event
  schema is owned by the Augur contract.
- **Cost of resolving:** pinning the `document.published`/`document.updated`/
  `document.archived`/`emerald.document.edited`/`zodiac.query.reply` event
  shapes.
- **Benefit:** makes the event backbone (edges #5/#6) testable; enables
  automatic propagation of Astrographer changes.

### 7.6 GAP-7 — multi-hop traversal — RESOLVED (this change)

- **Status:** the graph-RAG research gap GAP-7 (`docs/research/graph-rag-when-
  vectors-arent-enough-research-notes.md` §5) — "Astrographer RAG surface has
  no multi-hop / dynamic graph query mode" — is **resolved** by this change.
  The multi-hop traversal is **re-scoped to the engine** (gnosis.md §4.5.2 —
  NOT an Incanter change; Incanter is archived): `mode: 'graph'` is a
  deterministic, hop-limited local walk over the `reference`→`fact` graph
  (§4.3.5), with no graph DB and no query language (D2); the engine implements
  it and the shell proxies it. The original GAP-7 proposed fix shape (an
  engine-repo change surfaced through `ragQuery` — Incanter-repo at the time)
  is superseded by the engine-side walk.
- **Remaining work:** none for the traversal itself; the MCP surface for the new
  params stays PROVISIONAL per MCP-SURFACE-DEFERRED (§4.5.1).
- **Benefit:** makes the wiki's relationship data queryable (multi-hop
  questions, relationship filtering, parent-context return), completing the
  graph-RAG retrieval surface over the existing Provident substrate.

### 7.7 What is a unit, not this contract's text (amended 2026-12-29, unit U5)

The U5 amendment writes the **behavior contract**. These adjacent items are
**shell-repo units** (or suite handoffs), named here so that no reader mistakes
them for spec text, and so the §4.7 rules have a named owner:

- **Astrographer's packaged name — GAP-39 (MUST; a migration, not just a
  rename).** `Astrographer/package.json:2` is still `"name": "provident-electron"`
  — Electron derives `userData` from the package name, so two suite apps on one
  OS account would collide in one `userData` (the vault files, the operator
  record `provident-operator-settings.json`, `provident-services.json`, the
  profile, the content store). The **AI-settings record's home** (§4.7.2) and the
  **provider-credential vault** (§4.5.4 item 3) both live under that `userData`.
  **A precondition** for this app's catalog units, not a v1 blocker
  (`docs/defects.md` GAP-39; `docs/HANDOFF.md` Round 10).
- **The shell level gate + settings section — unit A1** (guide §1.3: *"Astrographer
  shell level gate + settings section"*, blocked by U5, now unblocked): the
  operator settings section, the no-MCP-path operator storeroom and its audit
  ring, the `AiLevelDenied` gate at the call boundary, the admitted-parameter
  enforcement, the declared tool catalog (`minLevel`/`tierDefault`/`tierFloor`),
  the embedding provider's carve-out surface, and the pins §4.7 leaves open
  (the `compression: filter` implementation at `ai-disabled`; the P-1 anchor for
  the primary AI interaction surface; the `propose_candidate_fact` row).
- **The catalog package dependency — `CAT-M1..CAT-M4`** (`@auspicion/provident-model-catalog`:
  the package skeleton + per-host manifest emitters, the schema + digest + alias
  grammar, `ctx.storage('catalog')` + the import-approval machine, the bus
  projection + settings sections; guide §1.3/§7.3). Astrographer is a **`MAY`
  reader** (§4.7.7), blocked on GAP-39; **the catalog is not a requirement for
  non-AI function** (UDG-L18).
- **The vault alias mapping — `host:operator/<alias>`** (guide §4.3.7 UDG-M14,
  decision `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`, `provident-webhost@0.1.2`,
  `D-12`; GAP-40 closed 2026-12-29): the convergent vault-ref spelling on both
  hosts, the injective operator-owned **credential alias map**, the seal state,
  and the host-side resolution at egress are the **hosts'** units
  (`CAT-F-E1a`/`CAT-F-E1b` `../Provident-Electron` — the Electron migration
  mechanism is **GAP-37**'s half; `CAT-F-N1` `../Provident-Node`). This contract
  records only the carve-out (§4.5.4) and that no module holds a credential
  value.
- **The engine-side half** — the level→permitted parameter map, the
  document-flow declaration and the launch-time identity are
  `docs/specs/gnosis.md` §4.7/§4.8/§4.9 (unit U3, 2026-12-28); this document
  cites them. The engine transport (gnosis.md §7.2 F2) stays OPEN (§7.4).
- **Handoff rows the surrounding rules carry, not this spec:**
  **GAP-37** / **GAP-38** (the host credential door, the shared vault root, the
  lock/generation CAS, the DNS pin, the Node resolver composition),
  **GAP-33** (the foundation selection-anchor/`contextmenu` primitive — the
  request-shape rule of §4.7.9 is not a gesture), **GAP-35** (Gnosis exposes no
  per-wiki storage-size read; §4.7.9's archival guardrail measures the
  app-local store), **GAP-39** (above). All in `docs/defects.md`; owners in
  `docs/HANDOFF.md` Round 10.

**Also left to the shell code units:** the `provident-electron` pin bump and the
module-census/manifest edits that make Astrographer a catalog consumer (a
build-time `modulesDir` inclusion, **no** `requires.modules` edge), and the
`settings-malformed` refusal wiring for the new settings section — the
`Provident-Electron` host name (`src/shared/refusal.ts:122`) is the only settings
refusal this host cites (UDG-L9).

---

## 8. Cross-references

- `docs/architecture-overview.md` — §4.2 (component registry), §5.2 (Layer 2),
  §6 (cross-cutting principles incl. the guide pointer), §8 (open questions).
- `docs/integration-matrix.md` — §3.2 (edges #1, #2, #9, #14, #15, #18, #21),
  §3.3 (required coverage), §5 (MCP-GUI parity + carve-out; the level-refusal
  parity note), §6 (flows).
- `docs/specs/gnosis.md` — the engine contract this shell proxies: §4.1.3 store
  operations, §4.1.5 `RagStore`, §4.2 graph model, §4.3 fact/citation tracking
  + the `trace`, §4.4 consistency enforcement, §4.5 RAG retrieval (the
  `'graph'` walk §4.5.2, the retrieval stack §4.5.3), §4.6.1 the query surface
  (`ragQuery`/`ragStream`/`getEngineStatus`/`getQueryAuditLog` + the engine
  state `READY`/`STARTING`/`DEGRADED`/`UNAVAILABLE`), §4.7 the engine-side
  record of the level→parameter closed set + Gnosis-AI-1/2/3 (unit U3 — the
  counterpart of this document's **§4.7**), §4.8 the document-flow
  declaration (unit U3 — §4.7.5), §4.9 launch-time model identity / the rebuild
  bound (§4.7.5), §5.1 the proxy seam, §6 fail-states FS-1..FS-27 (FS-27 is the
  shell's `AiLevelDenied`, enumerated here as **FS-19**), §7.2 F2 (transport),
  §7.7 (the Incanter supersession).
- `docs/specs/unified-design-guide.md` — **the contract of record for the AI
  level, the document-flow criterion, the tiers, the catalog and the approval
  family**: §1.1 (vocabulary discipline), §4.2.1 + §4.2.1.1 (the two axes, the
  five presets, the document-flow criterion), §4.2.3 (UDG-L8/L9/L10/L12/L13/L18),
  §4.2.4 (`AiLevelDenied`, UDG-L4), §4.2.5 (the approval family, UDG-L14), §4.2.6
  (UDG-L15), §4.2.7 (UDG-L16, D4 semantics), §4.2.8 (UDG-L17 — the carve-out
  this document enumerates in
  §4.5.4), §4.3.2 (UDG-M2/M12/M13), §4.3.4 (UDG-M4), §4.3.5 (UDG-M5), §4.3.7
  (UDG-M7/M14), §4.3.8 (UDG-M8), §4.3.9 (UDG-M9 — the level→parameter map),
  §4.4 (P-1..P-3, UDG-C1..C3), §4.5 (the level-change barrier), §4.6 (the
  fresh-install setup flow), §4.7 (the middleman, UDG-C8..C14), §6.1/§6.2 (the
  refusal names + the Property register), §7.3/§7.4 (units + handoffs),
  §1.3 (unit `U2` — the resync; unit `U5` — this amendment), reshape `R17`.
- `docs/specs/centralized-model-catalog-review.md` — §5 (the catalog rules: the
  `CatalogAllowed`/`CatalogEndpoints` split, the per-tool default override, the
  vault, the anti-oracle ruling, the embedding-role refusal), §6 (handoffs),
  §7.7 (the user decisions).
- `docs/research/astrographer-engine-shell-boundary.md` — what the engine owns
  (§3) vs what the shell keeps (§4), and the `RagStore` seam (§5.1).
- `docs/research/2026-12-28-unified-design-guide-prior-art.md` — this app's
  pre-amendment AI surface (`:470`: embeddings only, env-configured provider, no
  AI/model settings section), cited in §4.7.2/§4.7.6/§4.7.7.
- `docs/decisions.md` — D1–D4, GNOSIS-ENGINE, INCANTER-DISPOSITION,
  UNIFIED-DESIGN-GUIDE-001, **MODEL-CATALOG-001**,
  **PROVIDENT-WEBHOST-0.1.2-PUBLICATION**, AUGUR-SOLOMON-BOUNDARY,
  SOLOMON-TRUST-PHASING, FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW, GRAPH-PUSH-FORMAT,
  D4-CARVEOUT-SCOPE, MCP-SURFACE-DEFERRED.
- `docs/defects.md` — GAP-33, GAP-35, GAP-37, GAP-38, GAP-39; `docs/HANDOFF.md`
  Round 10.
- `docs/specs/incanter.md` — the **archived** prototype engine contract
  (archived, not deleted; decision GNOSIS-ENGINE).
- `docs/pending.md` — #2 (MCP surface, deferred).
