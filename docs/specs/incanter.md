# Incanter — Per-Component Behavior Contract (Compile-Horizon Review)

> **ARCHIVED — 2026-12-28.** Superseded by decision **GNOSIS-ENGINE**
> (`docs/decisions.md`, 2026-09-08): **Gnosis** is the production graph/vector
> engine of the Auspicion Suite and replaces Incanter as the RAG engine
> Astrographer consumes. Incanter is **ARCHIVED as a prototype lexical system**
> — its spec is **archived, not deleted**, and **no further contract changes are
> made to this file**. The canonical engine contract is `docs/specs/gnosis.md`;
> the shell-side contract is `docs/specs/astrographer.md` (resynced from Incanter
> to `GNOSIS-ENGINE` on 2026-12-28, unit U2 / reshape R17,
> `docs/specs/unified-design-guide.md` §1.3). Everything below is the
> **historical** prototype contract, kept for provenance; do not derive new
> behavior from it.

- **Status:** DRAFT — per-component contract, 2026-08-31. **ARCHIVED
  2026-12-28** (superseded by `GNOSIS-ENGINE`; no further contract changes).
- **Scope:** the top-level architectural contract for **Incanter** as a member of
  the Auspicion Suite. This repo does NOT hold Incanter's source; the contract
  below is the behavior surface the suite (specifically Astrographer, edge #14)
  relies on, grounded in the Incanter repo's own specs
  (`../Incanter/docs/specs/01..07`) and `../Incanter/Cargo.toml`.
- **Companion docs:** `docs/architecture-overview.md` (§4.2 registry, §5.2
  layering), `docs/integration-matrix.md` (§3.2 edge #14, §5 D4 parity),
  `docs/decisions.md` (GNOSIS-ENGINE — the archival decision;
  INCANTER-DISPOSITION, D4-CARVEOUT-SCOPE), `docs/specs/gnosis.md` (the
  superseding engine contract), `docs/pending.md` (UPSTREAM row, open item #2).

---

## 1. Status

**ARCHIVED — 2026-12-28** (decision `GNOSIS-ENGINE`). This spec was written as
**DRAFT — per-component contract, 2026-08-31**; it is retained as the archived
record of the prototype engine and is superseded by `docs/specs/gnosis.md`.
Incanter is a prototype lexical system, archived, not deleted — no suite
contract references it as the production engine. Its historical text follows
unchanged.

**DRAFT — per-component contract, 2026-08-31.** Incanter is IN DEVELOPMENT
(prototype). This contract is derived from the reviewed proposal and the
Incanter repo's own target-implementation specs; it is the suite-level
behavior contract a TestWriter can derive every state and fail-state from. It
is a documentation deliverable only — no code, no tests.

---

## 2. What the proposal asks

Incanter is a **prototype Graph-RAG + keywording engine** with
**spring-tension dynamic chunking**. Its purpose, scope, and design goals:

1. **Purpose.** Serve as the prototype RAG engine for Astrographer, testing
   optimal RAG design and methods of drawing dynamic chunking boundaries. Per
   decision **INCANTER-DISPOSITION** (2026-08-31, `docs/decisions.md`), the
   production RAG engine is pulled out of JS for performance reasons and is
   non-JS (Rust); Incanter is the prototype for that engine. It is "likely not
   the final version."
2. **Scope.** A Rust engine (Cargo, edition 2021, license `MIT OR Apache-2.0`,
   axum HTTP server) exposing an HTTP/REST + SSE API. It performs: document
   ingestion (raw text or pre-chunked), tokenization + vocabulary internment,
   document-graph construction, keyword scoring (momentum-damped annealing),
   keyword selection (topological coverage), tension-space projection +
   dynamic chunking, storage + async Ollama embeddings, and hybrid
   graph-tension + vector query.

   **License note (D1 tension).** The prototype is licensed `MIT OR Apache-2.0`,
   which deviates from the suite's open-source-first constraint D1 (AGPL-3.0).
   This deviation is owned by the Incanter repo; it is flagged here as a D1
   tension to resolve (see §7).
3. **Design goals.**
   - **Graph-RAG:** model each document as a directed topological multigraph of
     sequential token transitions, not a flat bag-of-words.
   - **Keywording:** extract a compact, topologically representative keyword set
     that anchors an orthogonal tension-space basis.
   - **Spring-tension dynamic chunking:** project tokens into a continuous
     physical spring-tension space and cut chunk boundaries at peaks in the
     sequential Euclidean tension profile — semantic, not fixed-length.
   - **Local-first (D2):** fully self-hostable; the only external dependency is
     a local Ollama instance for embeddings (default `http://127.0.0.1:11434`).
   - **Interconnection (D3):** consumed by Astrographer over HTTP/REST + SSE
     (edge #14), not a Provident graph push.

---

## 3. Feasibility verdict

**FEASIBLE — with the caveat that Incanter is a prototype, not the production
engine.** The current state (IN DEVELOPMENT, Rust, HTTP/REST + SSE API) is
consistent with the proposal and with decision INCANTER-DISPOSITION. The
contract is implementable and testable as specified. The principal risks are
not feasibility but **contract stability** and **migration**:

- The Incanter repo's own specs (01–07) are "Target Implementation Draft"
  status — the API surface in `07_api_interface.md` is the authoritative
  contract, but it is not yet a frozen, shipped interface. Any drift between
  the Incanter repo's implementation and this suite contract is a review
  finding (see §7).
- Because Incanter is explicitly "likely not the final version," the suite
  must treat this contract as a **prototype contract** whose stability is
  bounded by the production-engine migration path (see §7.1). The HTTP/REST +
  SSE boundary is the right seam: it isolates Astrographer from the engine's
  internals and makes a future engine swap a client-compatible or
  client-migratable change.
- The Ollama dependency is the only non-local runtime dependency; it is
  optional at the API level (documents can be ingested with `auto_embed:
  false` and remain `ready`), preserving D2. Feasibility of the embedding path
  is contingent on a reachable Ollama; the fail-state is well-defined
  (`OLLAMA_UNAVAILABLE`, `DocumentState::Failed`).

**Verdict:** proceed. The contract below is the suite-level behavior surface;
the Incanter repo owns implementation. No blocking feasibility concern.

---

## 4. Behavior contract

This section is the concrete contract a TestWriter derives states from. It is
grounded in `../Incanter/docs/specs/07_api_interface.md` (the API surface) and
the subsystem specs 01–06 (the models behind the DTOs). Section numbers
referenced: `INC-SPEC-001` (tokenization/vocab), `INC-SPEC-002` (document
graph), `INC-SPEC-003` (keyword scoring), `INC-SPEC-004` (keyword selection),
`INC-SPEC-005` (tension space + chunking), `INC-SPEC-006` (storage +
embeddings), `INC-SPEC-007` (API interface).

### 4.1 Transport & content negotiation

1. **Synchronous HTTP/REST.** `Content-Type: application/json` and
   `Accept: application/json`. Idempotent reads via `GET`, creation via
   `POST`, incremental edits via `PATCH`, resource purging via `DELETE`.
2. **Server-Sent Events (SSE).** `GET /v1/events` with
   `Accept: text/event-stream`. Streams async engine updates: annealing
   relaxation progress, embedding generation states, background vocabulary
   pruning events.

### 4.2 Endpoint registry

| Category | Method | Endpoint | Purpose |
| :--- | :--- | :--- | :--- |
| Document mgmt | `POST` | `/v1/documents` | Ingest raw text or pre-chunked segments |
| | `GET` | `/v1/documents/{id}` | Fetch document state, metadata, status |
| | `PATCH` | `/v1/documents/{id}` | Apply targeted replacement edit to a token span |
| | `DELETE` | `/v1/documents/{id}` | Delete document and release graph topology |
| Graph & topology | `GET` | `/v1/documents/{id}/graph` | Inspect nodes, directed links, $C_{uv}$, $L_u$, $U_u$ |
| | `GET` | `/v1/documents/{id}/keywords` | Inspect initial $S_0$, annealed scores, selection (`?dev_mode=true` / `?iterations=true`) |
| | `GET` | `/v1/documents/{id}/tension` | Inspect $D$-dimensional tension coordinates $x_u$ |
| Dynamic chunking | `POST` | `/v1/documents/{id}/chunk` | Trigger/recalculate dynamic chunking |
| | `GET` | `/v1/documents/{id}/chunks` | Retrieve chunk partitions with boundary tension |
| Query & retrieval | `POST` | `/v1/query` | Hybrid graph-tension and vector search |
| Vocab & admin | `GET` | `/v1/vocab/stats` | Active vocabulary size and recycled-ID metrics |
| | `POST` | `/v1/vocab/prune` | Trigger manual GC of linkless tokens |
| | `GET` | `/healthz` | Engine health and Ollama connectivity status |
| Progress streaming | `GET` | `/v1/events` | SSE stream for async tasks |

### 4.3 Document-ingestion model

**`POST /v1/documents`** — request is a tagged union
(`#[serde(tag = "type", rename_all = "snake_case")]`):

- `raw_text`: `{ id?: string, text: string, auto_embed?: bool }`.
- `pre_chunked`: `{ id?: string, chunks: PreChunkItem[], auto_embed?: bool }`
  where `PreChunkItem = { text: string, vector?: Vec<f32> }`.

**Response `201 Created`** — `CreateDocumentResponse`:
`{ id, state, token_count, edge_count, unique_token_count, created_at }`.

**Valid/happy-path states:**
- `auto_embed: false` → `201` with `state: "ready"` (per INC-SPEC-007 §6.1).
- `auto_embed: true` → `201` with `state: "embedding_pending"` (per
  INC-SPEC-007 §6.1), then transitions to `ready` (or `failed`) via SSE.
- `id` is optional; when omitted the server assigns one (returned in the
  response). When supplied, it is echoed back.
- `pre_chunked` with per-chunk `vector` present skips embedding for those
  chunks (pre-computed dense embeddings accepted).

**Document state machine** (INC-SPEC-006 §4.1):
`Draft → EmbeddingPending → Ready`, with `Failed(String)` reachable from
`EmbeddingPending` on embedding error (retryable back to `EmbeddingPending`).

**Fail-states (ingestion):**
- Ingested document contains `< 2` tokens → `422 Unprocessable Entity`, code
  `INSUFFICIENT_TOKENS` (INC-SPEC-007 §5.2; the graph requires at least
  `DocStart` + `DocEnd` sentinels, INC-SPEC-002 §5.1 step 1).
- Malformed JSON / unparseable input → `400 Bad Request`, code
  `MALFORMED_REQUEST`.

### 4.4 Graph / topology model

**`GET /v1/documents/{id}/graph`** — `200 OK` returns
`GraphInspectionResponse`:
`{ doc_id, total_links, nodes: GraphNodeDto[], links: GraphLinkDto[] }`.

- `GraphNodeDto = { token_id: u32, text, incident_links: u32, promiscuity:
  u32, self_loops: u32 }`.
- `GraphLinkDto = { edge_id: u32, source: u32, target: u32,
  cooccurrence_weight: u32 }`.

**Model invariants (INC-SPEC-002):**
- A document is an attributed directed multigraph
  $\mathcal{G} = (\mathcal{V}, \mathcal{E})$; $\mathcal{V}$ includes boundary
  sentinels `DocStart`/`DocEnd`; $\mathcal{E}$ is the ordered sequence of
  directed edges $e_i = (T_i \to T_{i+1})$.
- For $N$ tokens, exactly $N-1$ directed links are constructed; for all $i$,
  `links[i].source == tokens[i]` and `links[i].target == tokens[i+1]`.
- Symmetric co-occurrence $C_{uv} = C_{vu}$; incident link count
  $L_u = \sum_v C_{uv}$; promiscuity $U_u = |N(u)|$ counts **distinct other
  tokens** only — self-loops do NOT increment $U_u$ (INC-SPEC-002 §2.3).
- `GraphNodeDto.promiscuity` maps to $U_u$; `incident_links` maps to $L_u$;
  `cooccurrence_weight` maps to $C_{uv}$.

**Fail-states (graph):**
- Unknown `{id}` → `404 Not Found`, code `DOCUMENT_NOT_FOUND`.
- Read queries (including `/graph`) succeed even while the document is
  `embedding_pending` (INC-SPEC-007 §6.2; INC-SPEC-006 §4.2 invariant 1).

### 4.5 Keyword scoring & selection

**`GET /v1/documents/{id}/keywords`** — `200 OK` returns `KeywordsResponse`:
`{ doc_id, k_min, coverage_ratio, selected_keywords: KeywordDto[],
candidate_scores: TokenScoreDto[], iteration_history?: IterationSnapshotDto[] }`.

- `KeywordDto = { dimension: usize, token_id: u32, text, final_score: f32 }`.
- `TokenScoreDto = { token_id, text, initial_score_s0: f32,
  final_annealed_score: f32, is_selected: bool }`.
- `IterationSnapshotDto = { iteration, average_delta, top_10:
  RankedKeywordDto[], bottom_10: RankedKeywordDto[], scores:
  TokenScorePassDto[] }`.
- `RankedKeywordDto = { token_id, text, score, incident_links, promiscuity }`.
- `TokenScorePassDto = { token_id, text, score }`.

**Query parameters:** `dev_mode` (bool, default `false`) and `iterations`
(bool, default `false`) are aliases; if either is `true`, `iteration_history`
is returned. Otherwise `iteration_history` is omitted (null in JSON).

**Scoring model (INC-SPEC-003):**
- Baseline $S_0(i) = \text{clamp}\left(\frac{\sum_{j \in N(i)} \max(0, C_{ij}-1)}
  {\beta \cdot U_i + 1.0},\, 0.0,\, 0.9\right)$, $\beta = 1.5$.
- Upward lift restricted to the top-10 most-linked neighbors; downward gravity
  $\text{PullDown} = \frac{\beta U_i}{K + \beta U_i}$, $K = 5.0$.
- Momentum-damped annealing: $\eta = 0.50$ (boosted $3\times$ on pass 1),
  $\gamma = 0.85$, $\tanh$ asymptotic updates keep scores strictly in
  $[0.0, 1.0)$; sentinels pinned to $0.0$; min 5 iterations, max 100,
  tolerance 0.01.
- **Invariants:** $0.0 \le S_0(i) \le 0.9$; singleton-link tokens have
  $S_0 = 0.0$; 2-link singleton tokens decay to $0.0$; repeated collocations
  ($C_{ij} \ge 3$) elevate toward $1.0$.

**Selection model (INC-SPEC-004):**
- Candidates are strictly alphabetic `Word` tokens (punctuation, Markdown/HTML,
  sentinels, pure numerics excluded).
- Four stages: (1) top-down selection to $R(\mathcal{K}) \ge 12\%$; (2)
  dominance pruning (before size paring); (3) bottom-up paring toward
  $R(\mathcal{K}) \le 10\%$; (4) floor enforcement.
- **Dimensional invariant:** $K_{\min} = 3$; the keyword set never drops below
  3 unless the document has fewer than 3 eligible words (then it equals the
  eligible count). `k_min` in the response reflects this.
- Deterministic basis ordering: keywords sorted by score descending, then
  `TokenId` ascending.

**Fail-states (keywords):**
- Unknown `{id}` → `404 DOCUMENT_NOT_FOUND`.
- `dev_mode`/`iterations` both absent → `iteration_history` omitted; both
  present or either `true` → returned (INC-SPEC-007 §6.6).

### 4.6 Tension space + dynamic chunking

**`GET /v1/documents/{id}/tension`** — `200 OK` returns `TensionResponse`:
`{ doc_id, dimension, basis_keywords: Vec<String>, coordinates:
TokenCoordinateDto[] }`.

- `TokenCoordinateDto = { token_id, text, is_locked_basis: bool, vector:
  Vec<f32> }`.
- `dimension` = $D = |\mathcal{K}| \ge 3$; `basis_keywords` are the selected
  keywords; locked basis tokens have `is_locked_basis: true` and unit basis
  vectors $\mathbf{e}_d$.

**`POST /v1/documents/{id}/chunk`** — optional overrides body
`ChunkExecuteRequest = { min_chunk_tokens?: usize, max_chunk_tokens?: usize,
percentile_threshold?: f32 }`. Triggers/recalculates dynamic chunking.

**`GET /v1/documents/{id}/chunks`** — `200 OK` returns `ChunkListResponse`:
`{ doc_id, count, chunks: ChunkDto[] }`.

- `ChunkDto = { chunk_id, index, token_start, token_end, token_count,
  boundary_tension: f32, text, has_embedding: bool }`.
- `chunk_id` format: `"{doc_id}_c{index}"` (e.g. `doc_research_01_c0`).

**Tension model (INC-SPEC-005):**
- Keywords locked to orthogonal unit basis vectors; unlocked tokens seeded in
  descending score order from isotropic diagonal $\langle S(u), \dots, S(u)
  \rangle$ with a pull toward already-populated higher-prestige neighbors.
- Nonlinear spring stiffness $k_{uv} = C_{uv} \cdot (C_{uv}/L_u)^p$, $p = 2.0$;
  nonlinear origin drag $\lambda_{\text{origin}}(u)$ from logarithmic link
  prominence; momentum relaxation ($\beta = 0.85$, $\alpha = 0.5$), min 15
  iterations, max 200, tolerance 0.01; coordinates clamped to $[0.0, 1.0]^D$.
- **Chunking:** boundary score = Euclidean distance
  $\|x(T_{i+1}) - x(T_i)\|_2$; candidate peaks at the 80th percentile threshold
  $\tau = P_{80}$ that are local maxima; chunk length constraints
  `min_chunk_tokens` (default 30) and `max_chunk_tokens` (default 300); final
  chunk terminates at `DocEnd`.
- **Invariants:** locked keywords stay exactly at $\mathbf{e}_d$; repeated
  tokens ($T_i = T_{i+1}$) yield boundary score $0.0$; every emitted chunk
  satisfies `min_chunk_tokens <= token_count <= max_chunk_tokens` except the
  trailing final chunk (which may be shorter).

**Fail-states (chunking):**
- Unknown `{id}` → `404 DOCUMENT_NOT_FOUND`.
- `POST /chunk` while `state == "embedding_pending"` → `409 Conflict`, code
  `CONCURRENT_MUTATION_BLOCKED` (re-chunking is a mutation; INC-SPEC-006 §4.2
  invariant 2).

### 4.7 Storage, incremental edits & embeddings

**`PATCH /v1/documents/{id}`** — request `PartialEditRequest = { token_start:
usize, token_end: usize, replacement_text: String }`. Response `200 OK`:
`PartialEditResponse = { doc_id, average_error: f32,
global_recalculation_triggered: bool, pruned_token_ids: Vec<u32>,
new_token_count: usize, new_edge_count: usize }`.

**Edit semantics (INC-SPEC-006 §3):**
- Lazy invalidation: compute ideal equilibrium coordinate $x_u^*$ for affected
  tokens; document-wide average positional error $\bar{e}$.
- If $\bar{e} > 0.01$ (1%) → trigger broad recalculation
  (`global_recalculation_triggered: true`); if $\bar{e} \le 0.01$ → apply local
  coordinate shift only (`global_recalculation_triggered: false`).
- Garbage collection: tokens whose incident link count drops to $L_u = 0$ are
  pruned from the vocabulary; their IDs appear in `pruned_token_ids`.

**`DELETE /v1/documents/{id}`** — deletes the document and releases graph
topology. `200 OK` (no body specified in INC-SPEC-007).

**`GET /v1/vocab/stats`** — `200 OK`:
`{ total_active_tokens, recycled_free_ids, next_unallocated_id }`.

**`POST /v1/vocab/prune`** — `200 OK`:
`{ pruned_count, pruned_token_ids: Vec<u32> }`. Manual GC of linkless tokens.

**Embedding pipeline (INC-SPEC-006 §4):**
- Async Ollama embeddings; default endpoint `http://127.0.0.1:11434`, default
  model `embeddinggemma:latest`, timeout 30s.
- Batch: `POST /api/embed` `{model, input: [chunk...]}` → `{model,
  embeddings: [[...]]}`; single fallback: `POST /api/embeddings` `{model,
  prompt}` → `{embedding: [...]}`.
- While `embedding_pending`: reads succeed, mutations (PATCH, append, re-chunk)
  fail with `CONCURRENT_MUTATION_BLOCKED`.

**Fail-states (edit/storage):**
- Unknown `{id}` → `404 DOCUMENT_NOT_FOUND`.
- `PATCH`/`DELETE` while `state == "embedding_pending"` → `409 Conflict`, code
  `CONCURRENT_MUTATION_BLOCKED` (INC-SPEC-007 §5.2, §6.2).
- Token edit span out of bounds → `422 Unprocessable Entity`, code
  `INVALID_EDIT_RANGE`.
- Ollama connection refused/timed out during an embed request → `503 Service
  Unavailable`, code `OLLAMA_UNAVAILABLE`; the document transitions to
  `DocumentState::Failed(..)` (INC-SPEC-006 §7.4).

### 4.8 Hybrid query & retrieval

**`POST /v1/query`** — request `QueryRequest = { query: String, top_k?: usize
(default 5), vector_weight?: f32 (default 0.6), graph_weight?: f32 (default
0.4), filter_doc_ids?: Option<Vec<String>> }`. Response `200 OK`:
`QueryResponse = { query, results: QueryResultItem[] }`.

- `QueryResultItem = { chunk_id, doc_id, combined_score: f32,
  vector_similarity: f32, graph_tension_proximity: f32, text }`.
- Combines dense vector similarity with keyword tension proximity; weights
  default `vector_weight = 0.6`, `graph_weight = 0.4` (sum 1.0).

**Fail-states (query):**
- Malformed request → `400 MALFORMED_REQUEST`.
- `filter_doc_ids` referencing unknown documents: behavior not specified in
  INC-SPEC-007 — treated as a gap (§7.2); the safe contract is that unknown
  filter IDs simply match no chunks (no error), but this must be pinned before
  finalization.

### 4.9 Health & administration

**`GET /healthz`** — `200 OK`:
`{ status: "healthy", uptime_seconds, ollama: { status: "connected" |
"disconnected", endpoint, model }, stored_documents }`.

**Fail-states (health):**
- Ollama unreachable → `ollama.status: "disconnected"` (the engine itself
  remains healthy; the endpoint still returns `200` with the degraded Ollama
  status). Per INC-SPEC-007 §3.9 the example shows `status: "connected"`; the
  disconnected variant is the documented fail-state for the Ollama dependency.
  Whether `/healthz` returns `200` or `503` when Ollama is down is not pinned
  in INC-SPEC-007 — treated as a gap (§7.2).

### 4.10 SSE event stream

**`GET /v1/events`** — `Accept: text/event-stream`. Each event:
```
event: <event_type>
data: <json_payload>
```
Event types (tagged union `ServerEvent`, `#[serde(tag = "event", content =
"data", rename_all = "snake_case")]`):

- `document_state_changed`: `{ doc_id, previous_state, current_state,
  timestamp }`.
- `annealing_progress`: `{ doc_id, iteration, max_iterations, average_delta,
  converged }`.
- `tension_relaxation_progress`: `{ doc_id, iteration, average_shift,
  converged }`.
- `embedding_progress`: `{ doc_id, completed_chunks, total_chunks }`.

**Valid/happy-path states (INC-SPEC-007 §6.5):** ingesting with
`auto_embed: true` emits at least one `document_state_changed` with
`current_state: "embedding_pending"` followed by one with `current_state:
"ready"`, plus `embedding_progress` events.

### 4.11 Error envelope (all endpoints)

All API errors return a uniform JSON envelope:
`{ error: { code: string, message: string, details?: object } }`.

**Status-code matrix (INC-SPEC-007 §5.2):**

| HTTP | Code | Trigger |
| :--- | :--- | :--- |
| `400` | `MALFORMED_REQUEST` | Malformed JSON / unparseable input |
| `404` | `DOCUMENT_NOT_FOUND` | Document ID not in store |
| `409` | `CONCURRENT_MUTATION_BLOCKED` | PATCH/DELETE (or re-chunk) on `embedding_pending` |
| `422` | `INVALID_EDIT_RANGE` | Token edit span out of bounds |
| `422` | `INSUFFICIENT_TOKENS` | Ingested document `< 2` tokens |
| `503` | `OLLAMA_UNAVAILABLE` | Ollama refused/timed out during embed |

---

## 5. Integration contract — Incanter → Astrographer (edge #14)

- **Edge:** #14, Incanter → Astrographer, direction **data**, mechanism
  **`HTTP`** (HTTP/REST + SSE), integration status **IN DEV**
  (`docs/integration-matrix.md` §3.2).
- **Mechanism.** Astrographer (a TypeScript/Electron app) consumes Incanter's
  HTTP/REST + SSE API as a client. This is an **HTTP boundary, NOT a Provident
  graph push** (verified 2026-08-31; `docs/pending.md` UPSTREAM row). The
  Provident graph model is not involved in this edge.
- **Value added.** Astrographer gains a prototype Graph-RAG engine with
  spring-tension dynamic chunking, keyword extraction, and hybrid
  graph-tension + vector retrieval — the RAG capability that Astrographer's
  production engine will eventually replace. Because the boundary is HTTP, the
  engine's internals are opaque to Astrographer and a future engine swap is
  isolated to this seam.
- **Consumed surface.** Astrographer uses the full §4.2 endpoint registry:
  document ingestion (`POST /v1/documents`), state/status reads
  (`GET /v1/documents/{id}`), graph/keyword/tension inspection, dynamic
  chunking, hybrid query (`POST /v1/query`), and the SSE stream
  (`GET /v1/events`) for async embedding/annealing progress.
- **D4 parity.** The integration features (ingest, query, chunk, inspect) must
  be reachable through both Astrographer's GUI and its MCP surface. Incanter
  itself is an engine, not a user-facing app; its features surface through
  Astrographer's GUI + MCP. No security-configuration carve-out applies to
  this edge (no credentials/TLS/secret management in the Incanter API as
  specified).
- **Local-first (D2).** Incanter runs locally; the only external dependency is
  a local Ollama. Astrographer→Incanter is a localhost/intranet HTTP call.
  This preserves the D2 guarantee.

---

## 6. Fail-states (consolidated)

Every documented fail-state, with the state a TestWriter can assert:

1. **Invalid document** — `< 2` tokens → `422 INSUFFICIENT_TOKENS`.
2. **Malformed request** — unparseable JSON → `400 MALFORMED_REQUEST`.
3. **Unknown id** — any `{id}`-scoped endpoint → `404 DOCUMENT_NOT_FOUND`.
4. **Engine not ready / mutation guard** — `PATCH`, `DELETE`, or `POST
   /chunk` while `state == "embedding_pending"` → `409
   CONCURRENT_MUTATION_BLOCKED`; reads still succeed.
5. **Invalid edit range** — token span out of bounds → `422
   INVALID_EDIT_RANGE`.
6. **Ollama connectivity failure** — embed request refused/timed out → `503
   OLLAMA_UNAVAILABLE`; document → `DocumentState::Failed(..)`; `/healthz`
   reports `ollama.status: "disconnected"`.
7. **Linkless-token GC** — an edit severs the only occurrence of a word → the
   token's ID appears in `pruned_token_ids`; subsequent `/v1/vocab/stats`
   shows decreased `total_active_tokens`.
8. **Global recalculation trigger** — an edit displacing coordinates > 1% →
   `global_recalculation_triggered: true`; ≤ 1% → `false`.
9. **Dev-mode iteration history** — `iteration_history` omitted without
   `dev_mode`/`iterations`; present with either; snapshot 0 is baseline
   ($S_0$, `average_delta: 0.0`); `top_10`/`bottom_10`/`scores` invariants per
   INC-SPEC-007 §6.6.

---

## 7. Gaps + costs-benefits

### 7.1 Open questions blocking finalization

1. **Production-engine migration path.** Incanter is "likely not the final
   version" (INCANTER-DISPOSITION). The suite has not pinned: (a) the trigger
   for replacing Incanter with the production Rust engine, (b) whether the
   production engine keeps the same HTTP/REST + SSE contract (client-compatible
   swap) or requires Astrographer migration, (c) the disposition of Incanter
   once superseded (retained as a reference prototype vs archived). Until
   pinned, this contract's stability horizon is undefined.
2. **API contract stability.** The Incanter repo's specs are "Target
   Implementation Draft." Two concrete unpinned behaviors: (a) `/healthz`
   response when Ollama is down — `200` with `ollama.status: "disconnected"`
   vs `503`; (b) `POST /v1/query` with `filter_doc_ids` referencing unknown
   documents — error vs empty-match. Both must be pinned before the contract
   is final.
3. **DELETE response shape.** INC-SPEC-007 does not specify a `DELETE
   /v1/documents/{id}` response body or status beyond the error matrix; the
   success status/body must be pinned.
4. **MCP surface (D4).** Incanter's own MCP surface is not enumerated
   (`docs/pending.md` #2). As an engine consumed by Astrographer, the D4
   surface is Astrographer's; whether Incanter itself exposes MCP endpoints is
   unresolved.
5. **D4 carve-out scope.** No security-configuration features are specified in
   the Incanter API; the carve-out (decision D4-CARVEOUT-SCOPE) is not
   applicable to this edge as specified, but should be confirmed if Incanter
   gains auth/TLS.

### 7.2 Cost/benefit of resolving

- **Resolve #1 (migration path):** LOW cost (a decision record), HIGH benefit —
  defines the contract's stability horizon and prevents Astrographer from
  over-coupling to a prototype. This is the highest-value resolution.
- **Resolve #2 (contract stability):** LOW cost (pin two behaviors in the
  Incanter repo's spec + this contract), HIGH benefit — removes TestWriter
  ambiguity on two reachable fail-states.
- **Resolve #3 (DELETE shape):** LOW cost, MEDIUM benefit — completes the
  endpoint contract.
- **Resolve #4/#5 (MCP/carve-out):** LOW cost, MEDIUM benefit — closes the D4
  parity question for this edge.

**Net:** the contract is implementable and testable now; the gaps are
stability/migration decisions, not feasibility blockers. Resolving #1 and #2
first yields the greatest reduction in contract risk per unit of effort.

---

## 8. Cross-references

- `docs/architecture-overview.md` §4.2 (registry), §5.2 (Layer 2), §8 (open
  questions).
- `docs/integration-matrix.md` §3.2 edge #14, §5 (D4 parity), §7 (open
  questions).
- `docs/decisions.md` — INCANTER-DISPOSITION (2026-08-31), D4-CARVEOUT-SCOPE.
- `docs/pending.md` — UPSTREAM row (Incanter HTTP boundary), open item #2.
- `../Incanter/docs/specs/01_tokenization_and_vocab.md` (INC-SPEC-001),
  `02_document_graph.md` (INC-SPEC-002), `03_keyword_scoring.md`
  (INC-SPEC-003), `04_keyword_selection.md` (INC-SPEC-004),
  `05_tension_space_and_chunking.md` (INC-SPEC-005),
  `06_storage_and_embeddings.md` (INC-SPEC-006), `07_api_interface.md`
  (INC-SPEC-007).
- `../Incanter/Cargo.toml` — package identity (Rust, edition 2021, MIT OR
  Apache-2.0, axum).
