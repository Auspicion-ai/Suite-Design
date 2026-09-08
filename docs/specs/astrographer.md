# Astrographer — Per-Component Behavior Contract

## 1. Status

**DRAFT — per-component contract, 2026-08-31.**

This is the compile-horizon-review behavior contract for **Astrographer**, the
Graphical RAG engine + document store/wiki app of the Auspicion Suite. It is a
documentation deliverable only — no code, no tests. It is derived from the
reviewed proposal (the tool brief in `docs/architecture-overview.md` §4.2) and
the cross-tool integration matrix (`docs/integration-matrix.md` §3.2). It is
the contract the Astrographer project's own repo must honor, and the source a
TestWriter derives every state and fail-state from.

**Companion docs:** `docs/architecture-overview.md` (component registry §4,
layering §5, cross-cutting principles §6), `docs/integration-matrix.md`
(directed edges §3.2, parity §5, flows §6), `docs/decisions.md` (D1–D4,
INCANTER-DISPOSITION, AUGUR-SOLOMON-BOUNDARY, SOLOMON-TRUST-PHASING,
FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE),
`docs/pending.md` (open question #2).

**Open-question flags in this contract** (each is a resolution target before
the corresponding integration can be finalized; see §7):
- **F1 — graph-push format** — **RESOLVED** (decision GRAPH-PUSH-FORMAT):
  `provident-graph/1` is the canonical push contract (§4.4).
- **F2 — MCP surface** (`docs/pending.md` #2): a provisional MCP tool set is
  enumerated here (§4.5) and flagged.
- **F3 — D4 security-configuration carve-out scope** — **RESOLVED** (decision
  D4-CARVEOUT-SCOPE): the Astrographer-specific carve-out set is enumerated
  here (§4.5.4).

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
(`docs/architecture-overview.md` §5.2). It is IN DEVELOPMENT.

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
   wired to Zodiac, Astral, Incanter, Solomon, Emerald, and Firmament.

**Planned integrations (from the brief):**
- **Zodiac** feeds in documentation about dependency packages or similar
  related non-local-available information (edge #1, inbound).
- **Astral** receives documentation as Provident graphs for simple and
  automatic wiki hosting and publishing (edge #2, outbound).
- **Incanter** (Rust) is the prototype RAG engine Astrographer consumes over
  HTTP (edge #14, inbound).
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
- **Feasible RAG boundary.** Consuming Incanter over HTTP/REST + SSE (edge
  #14) is a clean process boundary; the INCANTER-DISPOSITION decision
  (`docs/decisions.md`) already pins Incanter as the prototype engine and the
  production engine as non-JS (Rust). Astrographer's RAG surface is a client
  of that engine, not the engine itself.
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
  - **Incanter API reconciliation.** The exact Incanter HTTP/REST + SSE
    endpoints are owned by Incanter's own spec (`../Incanter/docs/specs/
    07_api_interface.md`, per `docs/pending.md` UPSTREAM). The RAG surface
    here (§4.3) is a provisional client contract that must be reconciled
    against Incanter's actual API before the edge is final.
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

### 4.3 RAG query surface (consuming Incanter over HTTP)

Astrographer consumes the **Incanter** prototype Graph-RAG engine over
**HTTP/REST + SSE** (edge #14). Incanter is a Rust engine (axum) exposing an
HTTP/REST + SSE API; the exact endpoint set is owned by Incanter's own spec
(`../Incanter/docs/specs/07_api_interface.md`). The contract below is the
**provisional client contract Astrographer must honor**; it is flagged for
reconciliation against Incanter's actual API (§7, F4).

**4.3.1 Engine connection state.** Astrographer holds a single configured
Incanter base URL (`incanterBaseUrl`). Connection state is one of:
`CONNECTED` / `CONNECTING` / `UNAVAILABLE` / `DISCONNECTED`. The engine is
**optional** (D2): Astrographer's document store and cross-link features work
fully without Incanter; only RAG query features require it.

**4.3.2 RAG query operations.** These are the RAG surface operations, exposed
through both GUI (§4.6) and MCP (§4.5).

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `ragQuery` | `(query, {wikiId?, topK?, filters?, mode?: 'flat'|'graph', maxHops?, expand?: 'none'|'parent', maxParentContext?}) → RagResult` | `{query, results: [{documentId, nodeId, score, snippet, source: 'local'|'incanter'|'zodiac', parent?}], engine: 'incanter', citations: [{documentId, nodeId}], trace, blockedBy?}` | `EngineUnavailable` if Incanter is not `CONNECTED`; `ValidationError` if `query` empty or `topK < 1` or `topK > 50`, or `mode` invalid, or `maxHops` out of range, or `filters` malformed; `EngineError` if Incanter returns a non-2xx or malformed response; `TraceUnavailable` if the engine returns results without a `trace`; `HopLimitExceeded` if a graph traversal exceeds `maxHops`; `CycleDetected` if a graph traversal detects a `reference`→`fact` cycle |
| `ragStream` | `(query, {wikiId?, topK?, filters?, mode?, maxHops?, expand?, maxParentContext?}) → AsyncIterable<RagChunk>` | Stream of `RagChunk` (`{type: 'result'|'done'|'error', ...}`) over SSE; each `result` chunk carries the full `RagResult` (with `citations`/`trace`) | `EngineUnavailable` if not `CONNECTED`; `EngineError` on mid-stream failure (emitted as a `type: 'error'` chunk, then the stream closes); `TraceUnavailable`/`HopLimitExceeded`/`CycleDetected` emitted as a `type: 'error'` chunk, then the stream closes |
| `getEngineStatus` | `() → {state, baseUrl, lastError?}` | Engine connection state | — |
| `getQueryAuditLog` | `() → QueryAuditEntry[]` | `[{query, filters, mode, resultCount, timestamp, requester}]` | — |

**Note (provisional):** `'zodiac'` is a second RAG source alongside Incanter
(§5.7). The `source` union is provisional pending the Zodiac integration; when
Zodiac is unreachable, a query degrades to local-only results (§5.7).

**4.3.3 RAG fail-state semantics.** `EngineUnavailable` is raised when the
engine is `UNAVAILABLE` or `DISCONNECTED` (connection refused, timeout, or
health-check failure). `EngineError` is raised when the engine is reachable but
returns an error (non-2xx, malformed JSON, or an SSE error event). The GUI
must surface these distinctly (§4.6.3); the MCP surface must return them as
structured errors (§4.5.3).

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
- **`trace`** — per-mode:
  - **flat mode:** `{mode: 'flat', engine, topK, source}` — a descriptor of the
    retrieval call (`engine` = `'incanter'`; `source` = the RAG source
    `'local'|'incanter'|'zodiac'`; `topK` = the requested top-K).
  - **graph mode (§4.3.5):** `[{from: {documentId, nodeId}, to: {documentId,
    nodeId}, edge: 'link'|'embed', state: 'FRESH'|'RESOLVED'|'STALE'|'BROKEN'}]`
    — the ordered `reference`→`fact` path walked, in traversal order.
- **`getQueryAuditLog`** — `() → [{query, filters, mode, resultCount, timestamp,
  requester}]`. Returns the RAG query audit log: every `ragQuery`/`ragStream`
  call with the `query` text, the `filters` used (or `null`), the `mode`
  (`'flat'`/`'graph'`), the `resultCount` returned, the `timestamp` (ISO-8601
  UTC), and the `requester` (the GUI user id or the MCP caller identity). This
  is the auditability axis of governance (D4: exposed via both GUI §4.6.2 and
  MCP `get_query_audit_log` §4.5.1).
- **Fail-state `TraceUnavailable`:** if the engine returns results without a
  `trace`, `ragQuery`/`ragStream` fail with `TraceUnavailable` (§6 FS-16). A
  result set without a trace is not a valid `RagResult`.

**4.3.5 Multi-hop traversal + relationship filtering + parent-context (A2).**
The RAG surface gains a deterministic, hop-limited graph walk over the
`reference`→`fact` graph (GAP-7, re-scoped to Astrographer — NOT an Incanter
change). This is a **local, deterministic walk** over the Provident graph (D2):
no graph database, no query language, no external service.

- **`mode: 'graph'`** — a deterministic, hop-limited walk over the
  `reference`→`fact` graph. `maxHops` is 1–5, default 3. The walk resolves
  through `FRESH`/`RESOLVED` references and **surfaces** `BROKEN`/`STALE` in the
  trace (never silently traverses a stale embed) — honoring the §4.2.3
  consistency invariant. A traversal that resolves no target returns an empty
  result (`results: []`, `citations: []`) with `blockedBy: [{documentId, nodeId,
  state}]` listing the `BROKEN`/`STALE` nodes that blocked the walk. This is a
  **valid state, not an error** (consistent with Zodiac's empty-result pattern).
- **`filters?` shape (pinned; previously undefined):**
  `{nodeKind?: 'content'|'fact'|'reference', edgeType?: 'link'|'embed', target?:
  {documentId, nodeId}, state?: 'FRESH'|'RESOLVED'|'STALE'|'BROKEN'}`. `wikiId`
  is already a top-level param. Filters restrict which nodes/edges the walk
  (or flat retrieval) considers.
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
  resolving a target (§6 FS-17); `CycleDetected` when the walk detects a
  `reference`→`fact` cycle (a node already on the current path; DAG-RAG pitfall
  3, `docs/research/dag-rag-research-notes.md` §5) (§6 FS-18); `ValidationError`
  extended for invalid `mode`, `maxHops` out of range, or malformed `filters`
  (§6 FS-3).

### 4.4 Provident-graph push format to Astral (edge #2)

**RESOLVED — decision GRAPH-PUSH-FORMAT.** `provident-graph/1` is the
**canonical** push contract between Astrographer/Astral/Emerald, with
mandatory idempotency `(unitId, revision, contentHash)` and an honored `state`
field. The schema below is the canonical contract (§7.1).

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
| `rag_query` | `ragQuery` | `(query, wikiId?, topK?, filters?, mode?, maxHops?, expand?, maxParentContext?) → {query, results, engine, citations, trace, blockedBy?}` |
| `rag_stream` | `ragStream` | `(query, wikiId?, topK?, filters?, mode?, maxHops?, expand?, maxParentContext?) → stream of RagChunk` |
| `get_query_audit_log` | `getQueryAuditLog` | `() → {entries: [{query, filters, mode, resultCount, timestamp, requester}]}` |
| `push_to_astral` | `pushToAstral` | `(documentId, astralBaseUrl, authToken?) → {accepted, astralPageId, astralRevision}` |
| `get_push_status` | `getPushStatus` | `(documentId) → {lastPushedAt?, lastAstralPageId?, lastAstralRevision?, lastError?}` |
| `get_engine_status` | `getEngineStatus` | `() → {state, baseUrl, lastError?}` |

**Note (PROVISIONAL — decision MCP-SURFACE-DEFERRED):** the new RAG params on
`rag_query`/`rag_stream` (`mode`, `maxHops`, `expand`, `maxParentContext`,
`filters`) and the `get_query_audit_log` tool are **provisional** and are
finalized by Astrographer's implementation pass, per `docs/decisions.md`
MCP-SURFACE-DEFERRED. They are enumerated here for D4 parity (§4.6.2) and
flagged, not locked.

**4.5.2 MCP error mapping.** Every MCP tool returns a structured error on
fail-state, mapping the store/engine/push errors (§4.1.3, §4.3.3, §4.3.4,
§4.3.5, §4.4.4) to MCP error codes: `DocumentNotFound`, `WikiNotFound`,
`ValidationError`, `ConflictError`, `DocumentInUse`, `InvalidState`,
`UnresolvedReference`, `EngineUnavailable`, `EngineError`, `TraceUnavailable`,
`HopLimitExceeded`, `CycleDetected`, `PushRejected`, `AstralUnavailable`,
`SchemaMismatch`.

**4.5.3 MCP-GUI parity rule (D4).** Every feature in §4.6 that is NOT a
security-configuration feature MUST be reachable through BOTH the GUI and the
MCP surface. A feature reachable only through one surface is a D4 violation
and a review finding (`docs/integration-matrix.md` §5).

**4.5.4 Security-configuration carve-out (RESOLVED — decision
D4-CARVEOUT-SCOPE).** The following Astrographer features are **security
configuration** and are **GUI-only, blocked from MCP access**:
- **Incanter engine credentials** (any auth token/secret for the Incanter
  base URL).
- **Astral push credentials** (the `authToken` for `pushToAstral`).
- **TLS/secret management** for any outbound connection (Incanter, Astral,
  Firmament).
- **Firmament bridge authentication/authorization** (edge #18; per
  `docs/integration-matrix.md` §5 minimum set).

These are deliberately NOT exposed as MCP tools. The MCP `push_to_astral` tool
accepts an `authToken` input only because the token is supplied by the caller
at call time; Astrographer's own stored credentials are never readable or
writable via MCP.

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

The RAG query panel carries the new RAG params (§4.3.2, §4.3.5): `mode`
(`'flat'`/`'graph'`), `maxHops`, `expand` (`'none'`/`'parent'`),
`maxParentContext`, and the `filters` shape (`nodeKind`, `edgeType`, `target`,
`state`). It surfaces the result-level provenance (§4.3.4): `citations`,
`trace` (the walked `reference`→`fact` path in graph mode), and `blockedBy`
when a graph traversal resolves no target. The RAG audit panel renders the
`getQueryAuditLog` entries (`query`, `filters`, `mode`, `resultCount`,
`timestamp`, `requester`).

**4.6.3 GUI fail-state presentation.** The GUI must surface fail-states
distinctly: `EngineUnavailable` vs `EngineError` (§4.3.3) shown as different
states in the RAG panel; `TraceUnavailable` (§4.3.4) shown as a provenance
failure in the RAG panel; `HopLimitExceeded` and `CycleDetected` (§4.3.5) shown
as distinct graph-traversal failures in the RAG panel; `PushRejected` vs
`AstralUnavailable` (§4.4.4) shown as different states in the publish panel;
`ConflictError` (§4.1.4) shown as a reload-and-retry prompt;
`UnresolvedReference` (§4.2.3) shown with the list of `BROKEN`/`STALE`
references blocking publish.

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

### 5.3 Edge #14 — Incanter → Astrographer (data, `HTTP`, IN DEV)

- **Mechanism:** HTTP/REST + SSE (§4.3). Incanter is the prototype Rust
  Graph-RAG engine Astrographer consumes.
- **Value:** graph-aware RAG retrieval over Astrographer's documents. Incanter
  is the prototype for RAG design + dynamic chunking (INCANTER-DISPOSITION);
  the production engine is non-JS (Rust).
- **Contract refs:** §4.3 (RAG surface, engine state), §4.5.1 `rag_query`/
  `rag_stream` (MCP), §4.6.3 (GUI fail-state presentation).
- **Fail-states:** §4.3.3 (`EngineUnavailable`, `EngineError`). Engine is
  optional (D2) — document store works without it.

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
  Incanter).
- **Fail-states:** Zodiac unreachable (query returns local-only results, not
  an error); crawler auth config is GUI-only.

### 5.8 Augur fan-out (edges #5/#6)

Astrographer publishes and consumes events through Augur (the event backbone)
for automatic propagation. The per-tool publish/subscribe edges are enumerated
here per `docs/integration-matrix.md` §3.3 note. **Provisional:** Astrographer
publishes `document.published`, `document.updated`, `document.archived` events;
it subscribes to `emerald.document.edited` and `zodiac.query.reply` events.
The exact event schema is owned by the Augur contract (FLAG F2/F4, §7).

---

## 6. Fail-states (complete catalogue)

Every documented fail-state, with the section that defines it and the
observable behavior a TestWriter asserts.

| # | Fail-state | Defined in | Observable behavior |
| --- | --- | --- | --- |
| FS-1 | `DocumentNotFound` | §4.1.3 | `getDocument`/`updateDocument`/`deleteDocument`/`publishDocument`/`unpublishDocument`/`archiveDocument`/`getPushStatus` on unknown `documentId` |
| FS-2 | `WikiNotFound` | §4.1.3 | `createDocument`/`listDocuments`/`getWiki`/`getConsistencyReport` on unknown `wikiId` |
| FS-3 | `ValidationError` | §4.1.3, §4.3.2, §4.3.5 | empty/overlong `title`/`name`; invalid `graph`; `page < 1`; `pageSize < 1` or `> 100`; empty `query`; `topK < 1` or `> 50`; invalid `mode` (not `'flat'`/`'graph'`); `maxHops` out of range (not 1–5); malformed `filters` (invalid enum value, missing `target` fields, invalid `state`) |
| FS-4 | `ConflictError` | §4.1.4 | `updateDocument` with stale base `revision` (HTTP 409 / MCP error) |
| FS-5 | `DocumentInUse` | §4.2.4 | `deleteDocument` when another document references the target |
| FS-6 | `InvalidState` | §4.1.3 | `unpublishDocument` on non-`PUBLISHED`; `archiveDocument` on `ARCHIVED`; `pushToAstral` on non-`PUBLISHED` |
| FS-7 | `UnresolvedReference` | §4.2.3 | `publishDocument`/`pushToAstral` when the document has `BROKEN` links or `STALE` embeds |
| FS-8 | `EngineUnavailable` | §4.3.3 | `ragQuery`/`ragStream` when Incanter is `UNAVAILABLE`/`DISCONNECTED` |
| FS-9 | `EngineError` | §4.3.3 | `ragQuery`/`ragStream` when Incanter returns non-2xx/malformed/SSE-error |
| FS-10 | `PushRejected` | §4.4.4 | `pushToAstral` when Astral is reachable but rejects (non-2xx, `SchemaMismatch`, auth failure) |
| FS-11 | `AstralUnavailable` | §4.4.4 | `pushToAstral` when Astral is unreachable |
| FS-12 | `SchemaMismatch` | §4.4.1 | Astral rejects a payload with unknown `schema` value |
| FS-13 | Peer auth failure | §5.2 | Solomon peer join/search fails; peer auth is GUI-only (security carve-out) |
| FS-14 | Bridge auth failure / unreachable | §5.6 | Firmament bridge fails; bridge credentials are GUI-only |
| FS-15 | Zodiac unreachable | §5.7 | Zodiac query returns local-only results (not an error); crawler auth is GUI-only |
| FS-16 | `TraceUnavailable` | §4.3.4 | `ragQuery`/`ragStream` when the engine returns results without a `trace` |
| FS-17 | `HopLimitExceeded` | §4.3.5 | `ragQuery`/`ragStream` in `mode: 'graph'` when the traversal exceeds `maxHops` without resolving a target |
| FS-18 | `CycleDetected` | §4.3.5 | `ragQuery`/`ragStream` in `mode: 'graph'` when the traversal detects a `reference`→`fact` cycle |

**Fail-state completeness rule:** a TestWriter must be able to derive every
state and fail-state from this catalogue plus the operation tables in §4.1.3,
§4.3.2, §4.4.3, and §4.5.1. Any behavior not covered here or in those tables is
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
  resolves `docs/pending.md` #10.
- **Remaining work:** confirm no carve-out feature leaks into MCP.
- **Benefit:** closes the one deliberate D4 exception; prevents accidental
  MCP exposure of credentials.

### 7.4 F4 — Incanter API reconciliation

- **Gap:** the RAG surface (§4.3) is a provisional client contract. The exact
  Incanter HTTP/REST + SSE endpoints are owned by Incanter's spec
  (`../Incanter/docs/specs/07_api_interface.md`).
- **Cost of resolving:** reconciling §4.3 against Incanter's actual API; pinning
  the SSE event schema.
- **Benefit:** makes edge #14 (IN DEV) testable end-to-end; confirms the
  `EngineUnavailable`/`EngineError` split matches Incanter's real failure modes.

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
  The multi-hop traversal is **re-scoped to Astrographer** (NOT an Incanter
  change): `mode: 'graph'` is a deterministic, hop-limited local walk over the
  `reference`→`fact` graph (§4.3.5), with no graph DB and no query language
  (D2). The original GAP-7 proposed fix shape (an Incanter-repo change surfaced
  through `ragQuery`) is superseded by the Astrographer-local walk.
- **Remaining work:** none for the traversal itself; the MCP surface for the new
  params stays PROVISIONAL per MCP-SURFACE-DEFERRED (§4.5.1).
- **Benefit:** makes the wiki's relationship data queryable (multi-hop
  questions, relationship filtering, parent-context return), completing the
  graph-RAG retrieval surface over the existing Provident substrate.

---

## 8. Cross-references

- `docs/architecture-overview.md` — §4.2 (component registry), §5.2 (Layer 2),
  §6 (cross-cutting principles), §8 (open questions).
- `docs/integration-matrix.md` — §3.2 (edges #1, #2, #9, #14, #15, #18, #21),
  §3.3 (required coverage), §5 (MCP-GUI parity + carve-out), §6 (flows).
- `docs/decisions.md` — D1–D4, INCANTER-DISPOSITION, AUGUR-SOLOMON-BOUNDARY,
  SOLOMON-TRUST-PHASING, FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW,
  GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE.
- `docs/pending.md` — #2 (MCP surface, deferred).
