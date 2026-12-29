# Familiar — Per-Component Behavior Contract

- **Document ID**: `FAMILIAR-SPEC-001`
- **Component**: Familiar (PLANNED) — a "smart assistant" agent harness for
  organization, knowledge, communication, and research tasks
- **Status**: DRAFT — per-component contract, 2026-09-07
- **Related docs**: `docs/architecture-overview.md` (§4.3 registry, §5.2 Layer 2,
  §6 cross-cutting, §7 integration summary, §8 open questions);
  `docs/integration-matrix.md` (§3.2 edges F1–F9, §4.2 interconnection layers,
  §5 MCP-GUI parity, §7 open questions);
  `docs/decisions.md` (D1–D4, MCP-SURFACE-DEFERRED, D4-CARVEOUT-SCOPE,
  GRAPH-PUSH-FORMAT, ASTRAL-MVP-DEPLOYMENT, and the FAMILIAR-* ACTIVE decisions);
  `docs/pending.md` (open items #2, #13; speculative item S1);
  `docs/research/agent-memory-research-notes.md` (§1a, §5) and the web-grounded
  bulk-research run `docs/research/2026-09-08-agent-memory/reports/` (facts
  table, candidate-fact pipeline, profile summary).

---

## 1. Status

**DRAFT — per-component contract, 2026-09-07.**

Familiar is a **PLANNED** component (registry §4.3; matrix §3.1), added to the
suite by the proposal `docs/specs/familiar-proposal.md`. The proposal passed the
proposal-review gate with verdict **PROCEED-WITH-RESHAPES**
(`docs/specs/familiar-review.md`), and the user gave go-ahead on the reshaped
scope (MUST-1..MUST-8). The reshapes are recorded as ACTIVE decisions in
`docs/decisions.md` (FAMILIAR-AGENT-EXECUTION-OWNERSHIP,
FAMILIAR-F2-MECHANISM, FAMILIAR-F5-ROUTING, FAMILIAR-ASSISTANT-CORE-SCOPE,
FAMILIAR-SOLOMON-CONTRACT-CHANGE, FAMILIAR-MCP-SURFACE-PROVISIONAL,
FAMILIAR-DEFERRED-EDGES).

This contract is the top-level behavior contract that the Familiar project's
own repo must honor. It is a documentation deliverable only — no code, no
tests. It pins the assistant core (conversation, task state, memory), the
orchestration model, the domain delegation edges, the MCP surface, and the GUI
surface, and it enumerates every documented fail-state so a TestWriter can
derive all states and fail-states from it.

Two items remain OPEN and block finalization; this contract pins a
**provisional shape** for each and flags it (see §7): the **assistant-core MCP
surface** (pending #2, decision MCP-SURFACE-DEFERRED) and the **Augur event
schema** (owned by the Augur contract). The D4 security-configuration carve-out
scope (pending #10) is RESOLVED (decision D4-CARVEOUT-SCOPE); the
agent-execution-authorization carve-out is pinned in §4.4.

---

## 2. What the proposal asks

Familiar is a **"smart assistant" agent harness** for four task domains:
**organization**, **knowledge**, **communication**, and **research**. The
reshaped scope (per the review MUST-1..MUST-8 and the FAMILIAR-* decisions):

1. **Is a standalone assistant core (D2).** Familiar has its own assistant
   core: a **conversation model**, a **small local task-state store**, and a
   **small local memory store** (MUST-2, decision
   FAMILIAR-ASSISTANT-CORE-SCOPE). It works fully self-hosted with no cloud
   dependency for its core assistant function. **Knowledge memory delegates to
   Astrographer's document store** — the document store is NOT the memory
   store; the two are distinct (MUST-2).
2. **Is a harness (D3).** Familiar plans and delegates to the suite's tools. It
   is the agentic front-end that ties the suite together: it gains utility
   from, and provides utility to, the other tools.
3. **Never executes tasks itself (MUST-1).** All agent-execution is delegated to
   Horoscope's opt-in per-widget path (`horoscope.md` §4.3). Familiar is the
   **conversation + orchestration front-end**; it requests execution through
   Horoscope and inherits Horoscope's safety model (opt-in scope, credential
   handling, audit trail). The shared suite-wide agent-execution contract is a
   **deferred** question (decision FAMILIAR-AGENT-EXECUTION-OWNERSHIP).
4. **Covers four task domains by delegating to the suite's existing tools:**
   - **Organization** — task management. Delegates to Horoscope via
     Augur-event-driven TODO detection (F2, MUST-3).
   - **Knowledge** — knowledge management, retrieval, note-taking. Delegates to
     Astrographer (F1, MUST-7) and, for publishing, routes through Astrographer
     to Astral (F5, MUST-4).
   - **Communication** — messaging, drafting, coordination. **Deferred** (F3,
     Mystery spec absent).
   - **Research** — research tasks, web/remote data. Routes through
     Astrographer's RAG surface (F4 routing decision), which may return Zodiac
     results; cross-instance search via Solomon (F7, MUST-5).
5. **Is GUI-first with full MCP parity (D4).** The chat/assistant GUI is the
   primary surface; every non-security feature is also exposed via MCP tools.
   The D4 security-configuration carve-out (agent-execution authorization,
   credential/TLS management) is GUI-only.

**What this contract does NOT cover.** Familiar's own source, tests, or
implementation. The agent runtime that grades/executes tasks is owned by
Horoscope's repo (decision FAMILIAR-AGENT-EXECUTION-OWNERSHIP); this contract
pins Familiar's delegation boundary. Astrographer's document store, Horoscope's
TODO cache, Solomon's peer network, and Augur's event transport are owned by
their own contracts; this contract pins Familiar's orchestration side.

---

## 3. Feasibility verdict

**Verdict: FEASIBLE-WITH-RESHAPES.**

Familiar is architecturally consistent with the four design constraints
(D1–D4) once the reshapes are applied. The standalone assistant core (D2) is a
coherent Layer-2 application; the harness role (D3) is realized through the
existing interconnection layer (Augur events, MCP data sources, Solomon
search). The GUI-first + MCP-parity surface (D4) matches the suite's parity
model.

**Resolved contract-change items (from the review):**
- **F2 (Familiar→Horoscope)** — **RESOLVED** as an **Augur-event-driven
  mechanism** (MUST-3, decision FAMILIAR-F2-MECHANISM): Familiar publishes an
  Augur event whose payload matches Horoscope's `TODO:`-detection rule
  (`horoscope.md` §4.2.2); Horoscope's detection creates the item. **No
  Horoscope contract change.** Familiar's task state is a projection of
  Horoscope's TODO cache, not a second source of truth.
- **F7 (Solomon ↔ Familiar)** — **RESOLVED** as a **Solomon contract change**
  (MUST-5, decision FAMILIAR-SOLOMON-CONTRACT-CHANGE): adding `familiar` to
  Solomon's `instanceTypes` enum (currently `zodiac|astral|astrographer`,
  `solomon.md` §4.2/§4.5.1/FS-6). F7 is recorded as **two directed rows**
  (Familiar→Solomon and Solomon→Familiar), not one bidirectional row.
  "Assistant memory" is pinned as a searchable instance type.

**Deferred / dropped edges (from the review §3):**
- **F3 (Familiar→Mystery)** — **DEFERRED** — `docs/specs/mystery.md` does not
  exist. Revisit when the Mystery contract exists.
- **F8 (Firmament→Familiar)** — **DEFERRED** — consistent with
  ASTRAL-MVP-DEPLOYMENT, which defers the Firmament bridge
  (`astral-mvp-design.md` §5.8, §8.1). F8 exposes an execution-capable agent via
  a remote bridge — a security surface. If pursued, require a Firmament
  contract change + a security model for remote agent invocation.
- **F9 (Familiar→Alchemist)** — **DROPPED** — a fifth domain not authorized by
  the four-domain scope; gated on Provident-Cordis; `docs/specs/alchemist.md`
  does not exist. Revisit when Provident-Cordis lands and the Alchemist
  contract exists, and only if the user expands the domain scope.
- **F4 (Familiar→Zodiac) direct RAG** — **ROUTED THROUGH ASTROGRAPHER** —
  research routes through Astrographer's RAG surface (`astrographer.md` §4.3)
  rather than a direct Familiar→Zodiac edge, mirroring the F5 reshape. A direct
  edge is only justified if a concrete need for a second research path is
  produced.

**Feasibility risks / conditions:**
1. **Agent-execution safety.** Familiar's harness role implies agents acting on
   the user's behalf. This is mitigated by MUST-1: Familiar never executes
   tasks itself; execution is delegated to Horoscope's opt-in per-widget path
   and inherits Horoscope's safety model. The shared suite-wide agent-execution
   contract is a deferred question.
2. **MCP surface is OPEN** (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED).
   D4 requires parity, but the exact MCP tool set is not enumerated. This
   contract enumerates a **PROVISIONAL** assistant-core MCP surface (§4.4) to be
   reconciled when #2 resolves.
3. **Dependency on the orchestrated tools.** Familiar's harness value depends on
   the other tools being available. Per D2, Familiar must still function
   standalone (the assistant core works without them); the orchestration is an
   additive, connected capability (D3).
4. **Overlap with Horoscope's agent-execution.** Resolved by MUST-1: the
   boundary is pinned — Horoscope owns task execution; Familiar owns the
   conversation + orchestration front-end.

**Conclusion.** Familiar is feasible as reshaped. The reshapes are
contract-pinning decisions, not new architecture. The assistant-core MCP
surface (§4.4) and the Augur event schema (§4.3.4) are the two provisional items
that must be reconciled before finalization.

---

## 4. Behavior contract

This is the concrete contract a TestWriter can derive states and fail-states
from. Section numbering is referenced throughout the rest of this document.

### 4.1 The assistant core

The assistant core is the standalone (D2) part of Familiar. It has three
sub-models: the **conversation model** (§4.1.1), the **task-state model**
(§4.1.2), and the **memory store** (§4.1.3). The assistant core works fully
self-hosted with no cloud dependency; orchestration (§4.2) is additive.

#### 4.1.1 The conversation model

A **conversation** is a sequence of **messages** between the user and the
assistant. It is the primary surface of the assistant core.

**Conversation identity.** A Familiar instance has one or more conversations.
Each conversation has a stable **conversation id** (a string, unique within the
instance), a **title** (optional), and a **createdAt** (ISO-8601 UTC). A
conversation is in exactly one of:
- **ACTIVE** — the user can send messages; the orchestration loop (§4.2) runs
  on new user messages.
- **ARCHIVED** — read-only; no new messages can be sent; the orchestration loop
  does not run.

**Message.** A message has a stable **message id** (unique within the
conversation), a **conversation id**, a **role** (`user` | `assistant` |
`system`), a **content** (string), a **createdAt** (ISO-8601 UTC), and an
optional **toolCalls** array (for `assistant` messages that invoked
orchestration, §4.2). A `system` message is generated by Familiar (e.g. a
delegation result or a fail-state notice), never by the user.

**Conversation operations (each with a GUI and MCP form, §4.4):**

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `createConversation` | `({title?}) → Conversation` | New `Conversation` at state `ACTIVE` | `ValidationError` if `title` is empty or > 200 chars |
| `getConversation` | `(conversationId) → Conversation` | The `Conversation` with its messages | `ConversationNotFound` if `conversationId` unknown |
| `listConversations` | `({state?}) → Conversation[]` | All `Conversation`s, optionally filtered by state | `ValidationError` if `state` is not `active`/`archived` |
| `archiveConversation` | `(conversationId) → Conversation` | The `Conversation` with state `ARCHIVED` | `ConversationNotFound`; `InvalidState` if state is `ARCHIVED` |
| `sendMessage` | `(conversationId, {content}) → Message` | The appended `user` `Message` | `ConversationNotFound`; `InvalidState` if conversation is `ARCHIVED`; `ValidationError` if `content` is empty or whitespace-only |
| `getMessages` | `(conversationId, {after?, limit?}) → Message[]` | The `Message`s, optionally after a message id and capped by `limit` | `ConversationNotFound`; `ValidationError` if `limit < 1` or `limit > 200` |

**Conversation state machine.** The valid conversation transitions are exactly
ACTIVE→ARCHIVED. ARCHIVED is terminal (no further transitions). Any other
transition is invalid and rejected (§6.8).

**sendMessage semantics.** `sendMessage` appends the `user` message and then
runs the orchestration loop (§4.2): Familiar plans the request, delegates to
the suite's tools, and appends one or more `assistant` (and possibly `system`)
messages summarizing the result. The return value is the appended `user`
message; the assistant's reply is read via `getMessages`. If the orchestration
loop fails, a `system` message recording the fail-state is appended (§6).

#### 4.1.2 The task-state model

Familiar's task state is a **projection of Horoscope's TODO cache** (MUST-3,
decision FAMILIAR-F2-MECHANISM). It is **NOT a second source of truth**: the
authoritative TODO items live in Horoscope's cache (`horoscope.md` §4.2.3), and
Familiar maintains a small local mirror keyed by Horoscope's `item_id`.

**Projection semantics.**
- **Create:** a task is created by publishing an Augur event whose payload
  matches Horoscope's `TODO:`-detection rule (F2, §4.3.2); Horoscope's
  detection creates the item in its cache. Familiar's projection reflects the
  item once it is read back from Horoscope.
- **Read:** the projection is read locally; it is refreshed from Horoscope's
  cache via `horoscope_list_todos` / `horoscope_get_todo` (F2, §4.3.2).
- **Update:** a task's status is changed by delegating to Horoscope's
  `horoscope_set_todo_status`; the projection is updated from the result.
- **Delete:** a task is deleted by delegating to Horoscope's
  `horoscope_delete_todo`; the projection is updated.
- **Staleness:** if Horoscope is unreachable, the projection is stale and
  read-only (the last-synced mirror is served); mutations fail (§6.2).

**Task.** A task in the projection mirrors a Horoscope TODO item
(`horoscope.md` §4.2.2): `item_id` (stable, derived from the source `event_id`
+ occurrence index), `text`, `source_event_id`, `source_tool`,
`source_channel`, `created_at`, `last_modified_at`, and `status` (one of
`OPEN`, `IN_PROGRESS`, `DONE`, `DISMISSED`).

**Task-state operations (each with a GUI and MCP form, §4.4):**

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `listTasks` | `({status?}) → Task[]` | The projected `Task`s, optionally filtered by `status` | `ValidationError` if `status` is not `open`/`in_progress`/`done`/`dismissed` |
| `getTask` | `(item_id) → Task` | The projected `Task` | `TaskNotFound` if `item_id` unknown in the projection |
| `refreshTasks` | `() → Task[]` | The re-synced projection from Horoscope's cache | `HoroscopeUnavailable` if Horoscope is unreachable (§6.2) |
| `createTask` | `({text}) → Task` | The `Task` created via F2 event-driven detection | `ValidationError` if `text` is empty or whitespace-only; `AugurUnavailable` if Augur is unreachable (§6.5) |
| `updateTaskStatus` | `(item_id, status) → Task` | The `Task` with the new `status` | `TaskNotFound`; `HoroscopeUnavailable`; `InvalidState` if the transition is invalid (§6.8) |
| `deleteTask` | `(item_id) → {deleted}` | `{deleted: true}` | `TaskNotFound`; `HoroscopeUnavailable` |

**Task state machine.** The valid `status` transitions are exactly Horoscope's
(`horoscope.md` §4.2.3): OPEN→IN_PROGRESS, OPEN→DONE, OPEN→DISMISSED,
IN_PROGRESS→DONE, IN_PROGRESS→OPEN, IN_PROGRESS→DISMISSED, DONE→OPEN,
DISMISSED→OPEN. Any other transition is invalid and rejected (§6.8).

#### 4.1.3 The memory store — a facts table

The **memory store** is a store of assistant-scoped facts/notes. It is
**distinct from knowledge memory**: knowledge memory delegates to Astrographer's
document store (F1, §4.3.1). The memory store holds small, non-document facts
that the assistant uses for context (e.g. user preferences, short notes).

**Two backing modes (decision FAMILIAR-MEMORY-STORE-INTEGRATION).** The memory
store has **two backing modes**:
- **Local (default).** A small local facts table inside Familiar (the default,
  D2 local-first). The local store is the default and works fully standalone.
- **Astrographer/Gnosis (optional).** Familiar can **optionally** use
  **Astrographer's document store** (backed by **Gnosis**) as the memory store.
  When enabled, the facts table maps to Gnosis's `fact` nodes (§4.3.1), the
  profile summary to Gnosis's derived profile summary (§4.5.4), the
  candidate-fact pipeline to Gnosis's candidate-fact + deterministic validation
  (§4.3.2a), and vector search over memory to Gnosis's RAG `vector` mode
  (§4.5.1). This is an **opt-in integration** (edge #42); the local store
  remains the default. This **supersedes the MUST-2 "NOT delegated to
  Astrographer/Incanter" clause** (decision FAMILIAR-ASSISTANT-CORE-SCOPE): the
  memory store is no longer *required* to stay local — it may be *optionally*
  delegated to Astrographer/Gnosis, while the local store remains the default
  and the delegation is opt-in (D2 preserved).

The memory store is a **facts table**: a set of **individually addressable fact
records** (the "facts as first-class objects" pattern, `memory-facts-table`).
Each fact is addressed by its own `fact_id`; an operation always targets a
single record and **never rewrites whole memory**. The facts table is the
**single source of truth** for discrete assistant facts; the **profile summary**
(§4.1.3.2) is a derived projection of it.

**Fact record.** A fact has:

| Field | Type | Notes |
| --- | --- | --- |
| `fact_id` | string | Stable, unique within the instance. |
| `content` | string | The fact text (e.g. "user prefers email over phone"). |
| `provenance` | `{conversation_id, message_id}` | The source conversation/message the fact was learned from. |
| `confidence` | number (0–1) | The assistant's confidence in the fact. |
| `status` | `active` \| `superseded` \| `invalidated` | Lifecycle state. |
| `created_at` | ISO-8601 UTC | When the fact was first stored. |
| `updated_at` | ISO-8601 UTC | When the fact was last changed. |

**Fact operations (each with a GUI and MCP form, §4.4):**

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `storeFact` | `({fact_id?, content, provenance, confidence?, candidate?}) → Fact` | The upserted `Fact` | `ValidationError` if `content` is empty or > 4000 chars, `confidence` is outside 0–1, or `provenance` is missing/invalid; `FactNotFound` if `fact_id` is provided but unknown; `CandidateRejected` if `candidate` is provided and fails validation (§4.1.3.1) |
| `getFact` | `(fact_id) → Fact` | The `Fact` | `FactNotFound` if `fact_id` unknown |
| `listFacts` | `({status?, prefix?}) → Fact[]` | All `Fact`s, optionally filtered by `status` and `content` prefix | `ValidationError` if `status` is not `active`/`superseded`/`invalidated` |
| `invalidateFact` | `(fact_id, {status}) → Fact` | The `Fact` with the new `status` | `FactNotFound`; `InvalidState` if the transition is invalid (§4.1.3.3) |
| `deleteFact` | `(fact_id) → {deleted}` | `{deleted: true}` | `FactNotFound` if `fact_id` unknown |

**`storeFact` semantics (upsert by `fact_id`).** If `fact_id` is omitted, a new
`fact_id` is generated and a new `active` fact is created. If `fact_id` is
provided and exists, the record is updated (content, provenance, confidence,
`updated_at` bumped). If `fact_id` is provided and does not exist, the
operation fails with `FactNotFound` — a caller never creates a record under a
nonexistent id. `storeFact` has two forms:
- **Direct form** (no `candidate`): stores the fact as given, **bypassing** the
  candidate-fact pipeline. Used for already-validated facts.
- **Candidate form** (`candidate` present): runs the candidate through the
  deterministic validation gate (§4.1.3.1); commits if accepted, rejects with
  `CandidateRejected` + a machine-actionable reason if not.

**Compatibility with the key→value store.** The facts table is the primary
model. The prior flat key→value semantics (`MemoryEntry = { key, value,
updatedAt }`) are preserved as a **compatible subset**: a fact whose `content`
is a short note and whose `fact_id` is a caller-chosen key behaves like the old
`storeMemory`/`getMemory`/`listMemory`/`deleteMemory` surface. The old
`familiar_*_memory` MCP tool names are superseded by the fact operations (§4.4).

#### 4.1.3.1 The candidate-fact pipeline

The **candidate-fact pipeline** is the ingestion path that turns a conversation
turn into committed facts. It is a **two-stage** pipeline: (1) a **light LLM**
proposes candidate facts from a turn (structured output), and (2)
**deterministic TypeScript validation** confirms or rejects each candidate
before it is committed to the facts table. This is the "LLM proposes,
deterministic code disposes" pattern (`candidate-fact-extraction`,
`candidate-fact-validation`). The pipeline is **opt-in**: a `storeFact` with a
`candidate` goes through validation; a direct `storeFact` with a validated fact
bypasses it.

**Candidate fact.** A candidate has `content`, `provenance`
(`{conversation_id, message_id}`), and an optional `confidence`. It is a
proposal, not yet committed.

**Stage 1 — proposal (light LLM).** `extractCandidateFacts` runs a **light
LLM** (a small, cheap, fast local model — mirrors Incanter's local-Ollama
approach, `incanter.md` §4.7) over a conversation turn and asks it to propose
candidate facts as **structured output** conforming to the candidate schema. The
LLM is allowed to be fuzzy and propose; the correctness burden is carried by
the deterministic validator, not the model.

**Stage 2 — deterministic validation (TypeScript).** `validateCandidateFact`
runs a chain of **pure, deterministic, testable** validator functions (no LLM;
the same input always yields the same verdict). The validation layers are:
1. **Schema conformance** — the candidate matches the declared shape (required
   fields, types, value ranges, `confidence` in 0–1).
2. **Grounding / provenance** — the candidate MUST cite a source
   (`provenance.conversation_id` + `provenance.message_id` that resolve to a
   real message); an ungrounded candidate is rejected.
3. **Dedup / conflict resolution** — the candidate is compared against existing
   facts: an identical fact is a duplicate (rejected or merged), a
   contradiction of an `active` fact is a conflict (rejected, or the existing
   fact is superseded).

**Fail-closed.** An unverifiable candidate is **rejected, not admitted**. A
rejected candidate produces a **machine-actionable rejection reason** (a code +
message) so the pipeline can re-propose, escalate, or log it. Every accepted
and rejected candidate is logged with its reason (auditability).

**Pipeline operations (each with a GUI and MCP form, §4.4):**

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `extractCandidateFacts` | `({conversation_id, message_id}) → CandidateFact[]` | The candidate facts proposed by the light LLM from the turn | `ConversationNotFound`; `MessageNotFound`; `ValidationError` if the LLM output fails schema parse |
| `validateCandidateFact` | `(candidate) → ValidationResult` | `{accepted: true, fact}` or `{accepted: false, reason}` | `ValidationError` if `candidate` is malformed |

Committing a validated candidate is done via `storeFact` (candidate form,
§4.1.3), which re-runs the deterministic validation (idempotent) and commits.

#### 4.1.3.2 The derived profile summary

The **profile summary** is a concise executive summary of what the assistant
knows about the user. It is **derived from the facts table** — a **projection,
NOT an independent store** — so there is a single source of truth and no drift
(`memory-profile-summary`). It is regenerated on fact change (event-driven) or
on read (lazy), and is stored as a **derived artifact keyed to a facts-table
revision** so staleness is detectable.

**Profile summary record.**

| Field | Type | Notes |
| --- | --- | --- |
| `revision` | number | The facts-table revision the summary was derived from. |
| `content` | string | The executive summary text. |
| `generated_at` | ISO-8601 UTC | When the summary was generated. |

**Facts-table revision.** Every fact change (`storeFact`, `invalidateFact`,
`deleteFact`) bumps a monotonically increasing **revision counter**. The
profile summary records the revision it was derived from; if the current
revision differs, the cached summary is **stale**.

**Regeneration.** On read (`getProfileSummary`), if the summary is stale
(revision mismatch), it is regenerated from the facts table (lazy). It may also
be regenerated eagerly on fact change (event-driven). The summary is a
**deterministic function of the facts table**: the same facts yield the same
summary, so it can be regenerated and diffed. The summary is **never edited
directly** — all writes go to the facts table.

**Profile-summary operations (each with a GUI and MCP form, §4.4):**

| Operation | Signature | Return shape | Throw / fail-state |
| --- | --- | --- | --- |
| `getProfileSummary` | `() → ProfileSummary` | The current summary, regenerated lazily if stale | `ProfileSummaryUnavailable` if regeneration fails (§6.15) |
| `refreshProfileSummary` | `() → ProfileSummary` | The freshly regenerated summary | `ProfileSummaryUnavailable` if regeneration fails (§6.15) |

#### 4.1.3.3 Fact state machine

The valid `status` transitions are exactly:
- `active` → `superseded` (a newer fact replaces it)
- `active` → `invalidated` (the fact is found to be wrong)

`superseded` and `invalidated` are **terminal** (no further transitions).
`invalidateFact` requests a transition; any other transition is invalid and
rejected (§6.8). Invalidation **preserves history** — the record is not
hard-deleted; `deleteFact` is the explicit hard-delete escape hatch for
user-initiated removal.

### 4.2 The orchestration model

Familiar plans and delegates to the suite's tools. The orchestration loop runs
on each `sendMessage` (§4.1.1) and is the mechanism by which Familiar realizes
the harness role (D3).

**The orchestration loop.** When a user sends a message:
1. **Append.** The `user` message is appended to the conversation (§4.1.1).
2. **Plan.** Familiar maps the request to one or more **domain delegation edges**
   (§4.3). The mapping is: **organization** → F2 (Horoscope); **knowledge** →
   F1 (Astrographer); **research** → F1 (Astrographer RAG, which may return
   Zodiac results); **coordination** → F6 (Augur); **cross-instance search** →
   F7 (Solomon). **Communication** has no active edge (F3 deferred). The mapping
   is **biased by the profile summary** (§4.1.3.2): the derived summary of what
   the assistant knows about the user (e.g. "user prefers Astrographer for
   knowledge, keeps tasks in Horoscope") is injected into the planning context
   and steers the edge selection and the delegation context. If the profile
   summary is unavailable (FS-15), the mapping degrades to the un-biased default
   above.
3. **Delegate.** Familiar invokes the target tool's MCP surface or publishes an
   Augur event, per the domain delegation edges (§4.3).
4. **Agent-execution boundary.** If the plan requires actually performing a
   task (executing it), Familiar **does NOT execute it itself**. Familiar
   requests execution through Horoscope's opt-in per-widget path
   (`horoscope.md` §4.3) and inherits Horoscope's safety model (opt-in scope,
   credential handling, audit trail). Familiar never runs an execution agent.
5. **Respond.** Familiar appends an `assistant` message summarizing the result,
   or a `system` message recording a fail-state (§6).

**The agent-execution boundary (MUST-1).** This is the pinned boundary:
- Familiar **never executes tasks itself** — it has no execution agent, no
  execution runtime, and no task-execution surface.
- All agent-execution is delegated to Horoscope's opt-in per-widget path
  (`horoscope.md` §4.3). Familiar requests execution through that path.
- Familiar **inherits Horoscope's safety model** (opt-in scope, credential
  handling, audit trail, `horoscope.md` §4.3.3) — it does not re-invent it.
- The shared suite-wide agent-execution contract is a **deferred** question
  (decision FAMILIAR-AGENT-EXECUTION-OWNERSHIP).

**Orchestration is additive (D3).** The assistant core (§4.1) works fully
standalone. Orchestration is only available when the target tools are
reachable; an unreachable tool degrades the corresponding domain edge (§6) but
does not break the assistant core.

**Orchestration planning failure.** If Familiar cannot map a request to any
domain delegation edge, it appends a `system` message stating that it cannot
handle the request; no tool is invoked (§6.13).

### 4.3 The domain delegation edges

Each edge is a directed delegation from Familiar to a suite tool. Direction is
as recorded in the matrix (§3.2). Mechanism legend follows the matrix (`MCP`,
`AUGUR`, `SOLOMON`).

#### 4.3.1 F1 — Familiar → Astrographer (knowledge, `MCP` / `AUGUR`, PLANNED)

Familiar queries Astrographer's RAG/document store for knowledge retrieval and
creates/updates documents. This is the **knowledge** domain edge.

**Mechanism.** Familiar calls Astrographer's MCP tools (`astrographer.md`
§4.5.1): `rag_query` (retrieval), `create_document`, `update_document`,
`get_document`, `publish_document`, `get_consistency_report`, `push_to_astral`.
Knowledge publishing to Astral routes through Astrographer (F5, MUST-4): there
is **no direct Familiar→Astral `provident-graph/1` push**.

**Concurrency handling (MUST-7).** Familiar MUST respect Astrographer's
optimistic concurrency (`astrographer.md` §4.1.4): `update_document` requires
the base `revision`; a stale base revision raises `ConflictError`. On
`ConflictError`, Familiar **re-reads** the document (`get_document`) and
**re-applies** the intended change on the fresh `revision`. If the re-apply
also conflicts, the operation fails with `CONFLICT` and the user is prompted to
resolve (§6.3).

**Publish-gate handling (MUST-7).** Familiar MUST respect Astrographer's publish
gate (`astrographer.md` §4.2.3): `publish_document` / `push_to_astral` fail with
`UnresolvedReference` if the document has `BROKEN` links or `STALE` embeds.
Familiar **surfaces the publish gate to the user**: it calls
`get_consistency_report` and presents the list of `BROKEN`/`STALE` references
blocking publish (§6.4).

**Value.** Familiar gains knowledge retrieval and document authoring; Astrographer
gains a conversational front-end for its document store.

#### 4.3.2 F2 — Familiar → Horoscope (organization, `AUGUR` / `MCP`, PLANNED)

Familiar manages tasks via Horoscope. This is the **organization** domain edge.

**Mechanism (MUST-3, decision FAMILIAR-F2-MECHANISM).** Familiar creates TODO
items via **Augur-event-driven detection**: Familiar publishes an Augur event
whose payload matches Horoscope's `TODO:`-detection rule (`horoscope.md`
§4.2.2), and Horoscope's detection creates the item. **No Horoscope contract
change** — there is no new create-TODO surface. Familiar reads/updates the
cache via Horoscope's MCP tools (`horoscope_list_todos`, `horoscope_get_todo`,
`horoscope_set_todo_status`, `horoscope_delete_todo`).

**Task-state projection.** Familiar's task state (§4.1.2) is a **projection of
Horoscope's TODO cache**, not a second source of truth. The projection is
refreshed from Horoscope's cache and updated through Horoscope's MCP tools.

**Value.** Familiar gains task management; Horoscope gains a conversational
front-end for its TODO cache and detection path.

#### 4.3.3 F4 — Familiar → Zodiac (research, routing decision)

Research is the **research** domain edge. **Routing decision (review §3):**
research routes **through Astrographer's RAG surface** (`astrographer.md`
§4.3), not through a direct Familiar→Zodiac edge. Familiar calls Astrographer's
`rag_query`, which may return results with `source: 'zodiac'` (a second RAG
source alongside Incanter, `astrographer.md` §4.3.2). When Zodiac is
unreachable, the query degrades to local-only results (not an error,
`astrographer.md` §5.7).

**No direct edge.** There is no direct Familiar→Zodiac MCP/AUGUR edge in this
contract. A direct edge is only justified if a concrete need for a second
research path is produced.

**Value.** Familiar gains research over web-crawled, non-local data without a
direct Zodiac dependency; Astrographer remains the single RAG surface.

#### 4.3.4 F6 — Familiar → Augur (event, `AUGUR`, PLANNED)

Familiar subscribes to and publishes suite events for coordination. This is the
**coordination** edge and the transport for F2's event-driven TODO detection
(§4.3.2).

**Mechanism.** Familiar uses Augur's MCP tools (`augur.md` §4.5.1:
`augur_publish`, `augur_subscribe`, `augur_unsubscribe`). Familiar publishes
events to its own source-namespaced channels (`familiar.*`) and subscribes to
suite-tool channels.

**Event schema is PROVISIONAL (MUST-8).** The exact event schema is
**provisional and owned by the Augur contract** (consistent with `horoscope.md`
§5.4 and `astrographer.md` §5.8). It is flagged and MUST NOT be treated as
final. The provisional events Familiar publishes include `familiar.task.requested`
(the F2 TODO-detection trigger) and `familiar.conversation.updated`; the exact
shapes are reconciled when the Augur contract finalizes its schema (§7.3).

**Value.** Familiar participates in the suite's event backbone for coordination
and drives Horoscope's TODO detection.

#### 4.3.5 F7 — Solomon ↔ Familiar (search, `SOLOMON`, PLANNED)

Familiar's cross-instance search edge. This is a **Solomon contract change**
(MUST-5, decision FAMILIAR-SOLOMON-CONTRACT-CHANGE): adding `familiar` to
Solomon's `instanceTypes` enum (currently `zodiac|astral|astrographer`,
`solomon.md` §4.2/§4.5.1/FS-6). F7 is recorded as **two directed rows**.

**F7a — Familiar → Solomon (search).** Familiar searches across instances via
`solomon_search` with `instanceTypes` including `familiar` (and other types).
**Value:** cross-instance discovery of assistant memory and other instances'
content.

**F7b — Solomon → Familiar (search).** Other instances search Familiar's
assistant memory via `solomon_search` with `instanceTypes` including
`familiar`. **"Assistant memory" is pinned as a searchable instance type**
(MUST-5). **Value:** Familiar's assistant memory becomes part of the
cross-instance searchable whole.

**Mechanism.** `SOLOMON` (`solomon.md` §4.5.1 `solomon_search`). Peer
authentication/authorization and mode configuration are GUI-only (Solomon's D4
carve-out, `solomon.md` §4.5.3).

**Value.** Familiar gains cross-instance search; the suite gains Familiar's
assistant memory as a searchable instance type.

### 4.4 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security feature. The exact MCP
surface is OPEN (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED). The
following is the **PROVISIONAL assistant-core MCP surface** (MUST-6, decision
FAMILIAR-MCP-SURFACE-PROVISIONAL). The conversation-MCP mapping is **designed,
not assumed**: each conversation operation maps to a distinct MCP tool.

**PROVISIONAL MCP surface** (to be reconciled when #2 resolves):

| MCP tool | Signature (provisional) | Maps to (§4) | Carve-out |
| --- | --- | --- | --- |
| `familiar_create_conversation` | `(title?: string) → Conversation` | Create conversation (§4.1.1) | — |
| `familiar_get_conversation` | `(conversation_id: string) → Conversation` | Get conversation (§4.1.1) | — |
| `familiar_list_conversations` | `(state?: "active"\|"archived") → Conversation[]` | List conversations (§4.1.1) | — |
| `familiar_archive_conversation` | `(conversation_id: string) → Conversation` | Archive conversation (§4.1.1) | — |
| `familiar_send_message` | `(conversation_id: string, content: string) → Message` | Send message (§4.1.1) | — |
| `familiar_get_messages` | `(conversation_id: string, after?: string, limit?: number) → Message[]` | Get messages (§4.1.1) | — |
| `familiar_list_tasks` | `(status?: "open"\|"in_progress"\|"done"\|"dismissed") → Task[]` | List tasks (§4.1.2) | — |
| `familiar_get_task` | `(item_id: string) → Task` | Get task (§4.1.2) | — |
| `familiar_refresh_tasks` | `() → Task[]` | Refresh tasks (§4.1.2) | — |
| `familiar_create_task` | `(text: string) → Task` | Create task (§4.1.2) | — |
| `familiar_update_task_status` | `(item_id: string, status: string) → Task` | Update task status (§4.1.2) | — |
| `familiar_delete_task` | `(item_id: string) → {deleted: boolean}` | Delete task (§4.1.2) | — |
| `familiar_store_fact` | `(fact_id?: string, content?: string, provenance?: object, confidence?: number, candidate?: object) → Fact` | Store fact (§4.1.3) — direct (bypass) or candidate (validated) form | — |
| `familiar_get_fact` | `(fact_id: string) → Fact` | Get fact (§4.1.3) | — |
| `familiar_list_facts` | `(status?: "active"\|"superseded"\|"invalidated", prefix?: string) → Fact[]` | List facts (§4.1.3) | — |
| `familiar_invalidate_fact` | `(fact_id: string, status: "superseded"\|"invalidated") → Fact` | Invalidate fact (§4.1.3) | — |
| `familiar_delete_fact` | `(fact_id: string) → {deleted: boolean}` | Delete fact (§4.1.3) | — |
| `familiar_extract_candidate_facts` | `(conversation_id: string, message_id: string) → CandidateFact[]` | Extract candidate facts (§4.1.3.1) | — |
| `familiar_validate_candidate_fact` | `(candidate: object) → ValidationResult` | Validate candidate fact (§4.1.3.1) | — |
| `familiar_get_profile_summary` | `() → ProfileSummary` | Get profile summary (§4.1.3.2) | — |
| `familiar_refresh_profile_summary` | `() → ProfileSummary` | Refresh profile summary (§4.1.3.2) | — |

**Throw patterns (MCP).** Each tool returns a structured error result (not a
throw) on fail-state, with an `error` field carrying the fail-state code from
§6. The MCP tool MUST NOT expose security-configuration features (§4.4.1).

**Agent-execution-authorization carve-out (MUST-6, decision
FAMILIAR-MCP-SURFACE-PROVISIONAL).** The privileged execution surface —
authorizing or triggering agent-execution (which is delegated to Horoscope,
§4.2) — is a **D4 carve-out** and is **GUI-only**. It is **NOT MCP-exposed**.
Familiar's MCP surface exposes the conversation, task-state, and memory tools
only; it does NOT expose a tool to authorize or trigger agent-execution. The
containment/authorization/audit model is inherited from Horoscope's safety
model (`horoscope.md` §4.3.3): execution is opt-in, every execution attempt is
recorded in Horoscope's audit log, and Familiar surfaces the result without
re-inventing the authorization model.

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE).**
The following are **GUI-only** and have **no MCP tool**:
- **Agent-execution authorization** (enabling/requesting agent-execution,
  §4.4.1).
- **Credential/TLS management** for the orchestrated tools' connections (e.g.
  Astrographer push credentials, Augur broker credentials, Solomon peer auth) —
  these are owned by the respective tools' carve-outs and are never exposed
  through Familiar's MCP surface.

**Parity rule.** Every non-security feature in §4.1–§4.3 has a GUI form and an
MCP form. A feature reachable through only one surface is a D4 violation and a
review finding (`docs/integration-matrix.md` §5).

### 4.5 GUI surface (parity)

The **chat/assistant GUI** is the primary surface of Familiar. It maps 1:1 to
the MCP tools (§4.4).

**GUI parity mapping.** Each GUI screen maps 1:1 to an MCP tool: the chat
conversation view ↔ `familiar_send_message`/`familiar_get_messages`/
`familiar_create_conversation`/`familiar_archive_conversation`; the task list ↔
`familiar_list_tasks`/`familiar_get_task`/`familiar_create_task`/
`familiar_update_task_status`/`familiar_delete_task`/`familiar_refresh_tasks`;
the memory panel ↔ `familiar_store_fact`/`familiar_get_fact`/`familiar_list_facts`/
`familiar_invalidate_fact`/`familiar_delete_fact`/`familiar_extract_candidate_facts`/
`familiar_validate_candidate_fact`; the profile summary panel ↔
`familiar_get_profile_summary`/`familiar_refresh_profile_summary`.

**GUI-only security-configuration carve-out.** The GUI additionally exposes the
security-configuration screens that have NO MCP counterpart (§4.4.1):
**agent-execution authorization** (enabling/requesting agent-execution, with the
opt-in scope and audit view inherited from Horoscope) and **credential/TLS
management** for the orchestrated tools' connections.

**GUI fail-state presentation.** The GUI must surface fail-states distinctly:
`ConflictError` (§6.3) shown as a reload-and-retry prompt; `UnresolvedReference`
(§6.4) shown with the list of `BROKEN`/`STALE` references blocking publish;
`HoroscopeUnavailable` (§6.2) shown as a stale-projection indicator on the task
list; `AugurUnavailable` (§6.5) shown as a coordination-unavailable indicator;
`CandidateRejected` (§6.14) shown with the machine-actionable rejection reason;
`ProfileSummaryUnavailable` (§6.15) shown as a profile-summary-unavailable
indicator on the profile panel.

---

## 5. Integration contract

Each of Familiar's directed edges from `docs/integration-matrix.md` §3.2, with
mechanism and value. Direction is as recorded in the matrix. Section numbers
cross-reference the behavior contract (§4).

### 5.1 F1 — Familiar → Astrographer (data, `MCP` / `AUGUR`, PLANNED)

- **Mechanism:** `MCP` (Astrographer's MCP tools, `astrographer.md` §4.5.1) and
  `AUGUR` (event fan-out).
- **Value:** Familiar queries Astrographer's RAG/document store for knowledge
  retrieval and creates/updates documents. Knowledge publishing to Astral routes
  through Astrographer (F5, MUST-4).
- **Contract refs:** §4.3.1 (F1), §4.1.3 (memory store distinct from document
  store), §4.4 (`familiar_*` MCP tools).
- **Fail-states:** §6.3 (`ConflictError`), §6.4 (`UnresolvedReference`), §6.11
  (Astrographer unreachable).

### 5.2 F2 — Familiar → Horoscope (data, `AUGUR` / `MCP`, PLANNED)

- **Mechanism:** `AUGUR` (event-driven TODO detection, MUST-3) + `MCP`
  (Horoscope's cache tools, `horoscope.md` §4.5).
- **Value:** Familiar manages tasks via Horoscope; its task state is a
  projection of Horoscope's TODO cache.
- **Contract refs:** §4.3.2 (F2), §4.1.2 (task-state projection), §4.4
  (`familiar_*_task` MCP tools).
- **Fail-states:** §6.2 (Horoscope unreachable), §6.5 (Augur unavailable).

### 5.3 F4 — Familiar → Zodiac (research, routing decision)

- **Mechanism:** routed **through Astrographer's RAG surface** (`astrographer.md`
  §4.3); no direct Familiar→Zodiac edge.
- **Value:** Familiar gains research over web-crawled, non-local data without a
  direct Zodiac dependency.
- **Contract refs:** §4.3.3 (F4 routing decision).
- **Fail-states:** §6.12 (Zodiac unreachable → local-only results, not an
  error).

### 5.4 F6 — Familiar → Augur (event, `AUGUR`, PLANNED)

- **Mechanism:** `AUGUR` (Augur's MCP tools, `augur.md` §4.5.1).
- **Value:** Familiar participates in the suite's event backbone for
  coordination and drives Horoscope's TODO detection.
- **Contract refs:** §4.3.4 (F6), §4.3.2 (F2 transport).
- **Fail-states:** §6.5 (Augur unavailable).

### 5.5 F7 — Solomon ↔ Familiar (search, `SOLOMON`, PLANNED) — two directed rows

- **F7a — Familiar → Solomon:** Familiar searches across instances via
  `solomon_search` with `instanceTypes` including `familiar`.
- **F7b — Solomon → Familiar:** other instances search Familiar's assistant
  memory via `solomon_search` with `instanceTypes` including `familiar`.
- **Mechanism:** `SOLOMON` (`solomon.md` §4.5.1). **Contract change:** adding
  `familiar` to Solomon's `instanceTypes` (MUST-5, decision
  FAMILIAR-SOLOMON-CONTRACT-CHANGE).
- **Value:** cross-instance discovery of assistant memory and other instances'
  content.
- **Contract refs:** §4.3.5 (F7), §4.1.3 (assistant memory as a searchable
  instance type).
- **Fail-states:** §6.6 (Solomon peer unreachable → partial results).

### 5.6 Deferred / dropped edges

| Edge | Disposition | Revisit condition |
| --- | --- | --- |
| **F3 (Familiar→Mystery)** | **DEFERRED** — `docs/specs/mystery.md` does not exist; the communication domain must be scoped to Mystery's actual scope (a message board that crosslinks references, not full messaging). | Revisit when the Mystery contract exists. |
| **F8 (Firmament→Familiar)** | **DEFERRED** — consistent with ASTRAL-MVP-DEPLOYMENT, which defers the Firmament bridge (`astral-mvp-design.md` §5.8, §8.1). F8 exposes an execution-capable agent via a remote bridge — a security surface. | If pursued, require a Firmament contract change + a security model for remote agent invocation. |
| **F9 (Familiar→Alchemist)** | **DROPPED** — a fifth domain not authorized by the four-domain scope; gated on Provident-Cordis; `docs/specs/alchemist.md` does not exist. | Revisit when Provident-Cordis lands and the Alchemist contract exists, and only if the user expands the domain scope. |

### 5.7 Edge summary

| Edge | Direction | Mechanism | Familiar's side | Carve-out |
| --- | --- | --- | --- | --- |
| F1 | Familiar→Astrographer | `MCP`/`AUGUR` | §4.3.1 knowledge | Astrographer push creds GUI-only |
| F2 | Familiar→Horoscope | `AUGUR`/`MCP` | §4.3.2 organization | — |
| F4 | Familiar→Zodiac (via Astrographer) | `MCP` | §4.3.3 research | — |
| F6 | Familiar→Augur | `AUGUR` | §4.3.4 coordination | Augur broker creds GUI-only |
| F7a | Familiar→Solomon | `SOLOMON` | §4.3.5 search | Solomon peer auth GUI-only |
| F7b | Solomon→Familiar | `SOLOMON` | §4.3.5 search | Solomon peer auth GUI-only |
| F10 | Familiar→Astrographer (memory store) | `MCP`/`AUGUR` | §4.1.3 memory (optional) | Astrographer push creds GUI-only |

### 5.8 F10 — Familiar → Astrographer (memory store, optional, backed by Gnosis)

- **Mechanism:** `MCP`/`AUGUR` — Familiar can **optionally** use Astrographer's
  document store (backed by **Gnosis**) as its memory store (edge #42, decision
  FAMILIAR-MEMORY-STORE-INTEGRATION). When enabled, Familiar's memory operations
  (§4.1.3) proxy to Gnosis's agent-memory surface (§4.5.4) via Astrographer.
- **Value:** the assistant gains a scalable, graph-backed memory store with
  Gnosis's fact/citation/consistency/retrieval machinery, while the local store
  remains the default (D2).
- **Contract refs:** §4.1.3 (the two backing modes), `docs/specs/gnosis.md`
  §4.3.1 (fact nodes), §4.3.2a (candidate-fact + deterministic validation),
  §4.5.4 (agent-memory surface), §4.5.1 (vector mode).
- **Fail-states:** §6 (Astrographer unreachable → the memory store falls back to
  the local default, not an error; the assistant core continues to work, D2).

---

## 6. Fail-states (complete catalogue)

Every documented fail-state, with the section that defines it and the observable
behavior a TestWriter asserts. A TestWriter can derive a test per row.

| # | Fail-state | Defined in | Observable behavior |
| --- | --- | --- | --- |
| FS-1 | Agent-execution delegation failure | §4.2, `horoscope.md` §6.4 | Familiar requests execution through Horoscope's opt-in path, but Horoscope's execution agent fails or declines. The task remains `OPEN` (or per Horoscope's configuration); the failure/decline is recorded in Horoscope's audit log; Familiar surfaces the result to the user. |
| FS-2 | Horoscope unreachable | §4.1.2, §4.3.2 | Familiar cannot reach Horoscope for task-state projection refresh or delegation. The projection is stale and read-only (last-synced mirror served); mutations (`refreshTasks`, `updateTaskStatus`, `deleteTask`) fail. The assistant core (conversation, memory) continues to work (D2). MCP tools return `error` code `HOROSCOPE_UNAVAILABLE`. |
| FS-3 | Astrographer `ConflictError` | §4.3.1, `astrographer.md` §4.1.4 | Familiar's `update_document` hits a stale base `revision`. Familiar re-reads and re-applies (MUST-7). If the re-apply also conflicts, the operation fails with `CONFLICT` and the user is prompted to resolve. |
| FS-4 | Astrographer `UnresolvedReference` | §4.3.1, `astrographer.md` §4.2.3 | Familiar's `publish_document`/`push_to_astral` hits `BROKEN` links or `STALE` embeds. The publish gate is surfaced to the user: Familiar calls `get_consistency_report` and presents the list of `BROKEN`/`STALE` references blocking publish. The document is not published. |
| FS-5 | Augur unavailable | §4.3.2, §4.3.4, `augur.md` §6.1 | Familiar cannot publish/subscribe to Augur events. F2 event-driven TODO creation fails (`createTask` returns `AUGUR_UNAVAILABLE`); the task is not created via detection. The assistant core continues to work (D2). MCP tools return `error` code `AUGUR_UNAVAILABLE`. |
| FS-6 | Solomon peer unreachable | §4.3.5, `solomon.md` §4.2.2 | Familiar's cross-instance search (F7) hits unreachable peers. The search returns partial results with `partial: true` and the list of non-responding peers. An empty result set is a valid state, not an error. |
| FS-7 | MCP access to a carve-out feature | §4.4.1 | An MCP call attempts to reach a security-configuration feature (agent-execution authorization, credential/TLS management). The MCP tool does not exist / is not exposed; the call fails with a "not available via MCP" error. This is the D4 carve-out, not a defect. |
| FS-8 | Invalid state transition | §4.1.1, §4.1.2, §4.1.3 | An operation requests a transition outside the valid sets (conversation ACTIVE→ARCHIVED only; task OPEN/IN_PROGRESS/DONE/DISMISSED per `horoscope.md` §4.2.3; fact `active`→`superseded`/`invalidated` only, §4.1.3.3). The operation is rejected; no state change; error returned. |
| FS-9 | Unknown resource | §4.1.1, §4.1.2, §4.1.3 | An operation references a nonexistent `conversationId`, `messageId`, `item_id`, or `fact_id`. The operation is rejected; error returned; no state change. |
| FS-10 | Invalid input | §4.1.1, §4.1.2, §4.1.3 | A client passes a malformed argument (e.g. empty message `content`, invalid `status` value, empty fact `content`, `confidence` outside 0–1, missing/invalid fact `provenance`, `limit < 1`). The operation is rejected; error returned; no state change. |
| FS-11 | Astrographer unreachable | §4.3.1 | Familiar cannot reach Astrographer for knowledge retrieval/document operations (F1). Knowledge operations fail; the assistant core continues to work (D2). MCP tools return `error` code `ASTROGRAPHER_UNAVAILABLE`. |
| FS-12 | Zodiac unreachable (via Astrographer) | §4.3.3, `astrographer.md` §5.7 | Research routed through Astrographer's RAG surface returns local-only results (not an error) when Zodiac is unreachable. |
| FS-13 | Orchestration planning failure | §4.2 | Familiar cannot map a user request to any domain delegation edge. Familiar appends a `system` message stating that it cannot handle the request; no tool is invoked. |
| FS-14 | Candidate-fact validation rejection | §4.1.3.1 | A candidate fact fails the deterministic validation gate (schema conformance, grounding/provenance, or dedup/conflict). The candidate is **rejected, not admitted** (fail-closed); no fact is committed. The rejection carries a **machine-actionable reason** (code + message) so the pipeline can re-propose, escalate, or log it. MCP tools return `error` code `CANDIDATE_REJECTED`. |
| FS-15 | Profile summary staleness / regeneration failure | §4.1.3.2, §4.2 | The cached profile summary is stale (facts-table revision differs) or regeneration fails. A stale summary is **never served silently**: on read it is regenerated; if regeneration fails, `getProfileSummary`/`refreshProfileSummary` return `PROFILE_SUMMARY_UNAVAILABLE`. The orchestration Plan step (§4.2) degrades to the un-biased default mapping when the summary is unavailable. |

**Fail-state completeness rule:** a TestWriter must be able to derive every
state and fail-state from this catalogue plus the operation tables in §4.1.1,
§4.1.2, §4.1.3, and §4.4. Any behavior not covered here or in those tables is a
spec gap and a review finding.

---

## 7. Gaps + costs-benefits

The open questions that block finalization, and the cost/benefit of resolving
each.

### 7.1 Deferred edges (F3, F8, F9)

**Gap.** Three of the nine proposed edges are deferred/dropped (decision
FAMILIAR-DEFERRED-EDGES): **F3 (Familiar→Mystery)** DEFERRED (Mystery spec
absent), **F8 (Firmament→Familiar)** DEFERRED (ASTRAL-MVP-DEPLOYMENT), **F9
(Familiar→Alchemist)** DROPPED (fifth domain, gated on Provident-Cordis).
**Cost of deferral.** The communication domain (F3) has no active edge; remote
access to Familiar (F8) is unavailable; plugin management (F9) is out of scope.
**Benefit.** Keeps the contract bounded to the four-domain scope and avoids
citing nonexistent specs. **Revisit conditions** are recorded in §5.6.

### 7.2 Provisional MCP surface (pending #2, decision MCP-SURFACE-DEFERRED)

**Gap.** The exact MCP tool set per tool is not enumerated. This contract pins a
PROVISIONAL assistant-core MCP surface (§4.4) for D4 parity.
**Cost of resolving.** Enumerating the final MCP tool set and signatures across
all tools; reconciling the provisional names in §4.4.
**Benefit.** Makes D4 parity verifiable; lets a TestWriter derive the MCP
fail-states (§6.7) and the parity rule (§4.4) against a stable surface.
**Cost of NOT resolving.** D4 parity cannot be verified; the provisional MCP set
may drift from the GUI surface.

### 7.3 Provisional Augur event schema (MUST-8)

**Gap.** F6's event schema is **provisional and owned by the Augur contract**
(consistent with `horoscope.md` §5.4 and `astrographer.md` §5.8). The exact
shapes of `familiar.task.requested` and `familiar.conversation.updated` are not
final.
**Cost of resolving.** Pinning the event shapes in the Augur contract.
**Benefit.** Makes the event backbone (F6) and the F2 TODO-detection trigger
testable.
**Cost of NOT resolving.** The provisional schema may drift from the final Augur
contract; the F2 detection trigger must be reconciled when the schema lands.

### 7.4 Other deferred items (not blocking this contract)
- **D4 security-configuration carve-out scope** — **RESOLVED** (decision
  D4-CARVEOUT-SCOPE). The Familiar-specific set (agent-execution authorization,
  credential/TLS management) is pinned in §4.4.1.
- **Shared suite-wide agent-execution contract** — **DEFERRED** (decision
  FAMILIAR-AGENT-EXECUTION-OWNERSHIP). Familiar delegates to Horoscope and
  inherits its safety model; the shared contract is a deferred question.

### 7.5 Agent-memory core (facts table + profile summary) — RESOLVED

**Gap.** The agent-memory research (`docs/research/agent-memory-research-notes.md`
§1a, §5; the web-grounded bulk-research run
`docs/research/2026-09-08-agent-memory/reports/`) proposed upgrading the memory
store from a flat key→value store to a **facts table** with a **candidate-fact
pipeline** and a **derived profile summary** that steers orchestration.
**Status.** **RESOLVED** — the MUST/SHOULD core is pinned in this contract:
the facts table (§4.1.3), the candidate-fact pipeline (§4.1.3.1), the derived
profile summary (§4.1.3.2), and the profile-summary-steered Plan step (§4.2).
The fact operations replace the provisional `familiar_*_memory` MCP tools
(§4.4). **Remaining design gaps (finalize at implementation):** the **light-LLM
choice** for the proposal stage (a small, cheap, fast local model, §4.1.3.1) and
the exact **validation rule set** (schema, grounding, dedup/conflict) are
design decisions to finalize when the pipeline is implemented. The **vector
search layer remains PARKED** (pending #13, D6): a local embedding store inside
Familiar + per-exchange chunking over conversation turns (§4.1.1), NOT
delegated to Astrographer/Incanter (preserving MUST-2). It is not a spec change
in this contract. **Cost of NOT resolving.** The memory store stays a flat
key→value store with no candidate-fact validation and no profile-summary
steering; the D3 harness role loses the memory-informed delegation bias.
**Benefit.** The facts table is the searchable surface for F7 (Solomon) and the
source for F6 (Augur) memory events; the profile summary steers orchestration.

---

## 8. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (Familiar row), §5.2
  (Layer 2), §7 (integration summary), §8 (open questions).
- Layering: `docs/architecture-overview.md` §5.2 (Familiar in Layer 2, value
  realized through the interconnection layer; never executes tasks itself).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Directed edges: `docs/integration-matrix.md` §3.2 (F1, F2, F4, F6, F7a, F7b to
  add; F3/F8/F9 deferred/dropped).
- Interconnection design: `docs/integration-matrix.md` §4.2 (Augur, Solomon).
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md`
  §7; `docs/pending.md` #2, #13, S1.
- Agent-memory research: `docs/research/agent-memory-research-notes.md` (§1a
  web-grounded findings, §3.1 Familiar application, §5 recommendation tiers);
  `docs/research/2026-09-08-agent-memory/reports/` (`memory-facts-table.md`,
  `candidate-fact-extraction.md`, `candidate-fact-validation.md`,
  `memory-profile-summary.md`, `mem0-knowledge-compression.md`).
- Decisions: `docs/decisions.md` D1–D4, MCP-SURFACE-DEFERRED, D4-CARVEOUT-SCOPE,
  GRAPH-PUSH-FORMAT, ASTRAL-MVP-DEPLOYMENT, and the FAMILIAR-* ACTIVE decisions
  (FAMILIAR-AGENT-EXECUTION-OWNERSHIP, FAMILIAR-F2-MECHANISM,
  FAMILIAR-F5-ROUTING, FAMILIAR-ASSISTANT-CORE-SCOPE,
  FAMILIAR-SOLOMON-CONTRACT-CHANGE, FAMILIAR-MCP-SURFACE-PROVISIONAL,
  FAMILIAR-DEFERRED-EDGES).
- Related contracts: `docs/specs/horoscope.md` (§4.2 TODO capture, §4.2.2
  detection rule, §4.3 agent-execution, §4.5 MCP surface, §6 fail-states),
  `docs/specs/astrographer.md` (§4.1.4 concurrency, §4.2.3 publish gate, §4.3
  RAG surface, §4.4.3 pushToAstral, §4.5 MCP), `docs/specs/solomon.md` (§4.2,
  §4.5.1, FS-6 instanceTypes), `docs/specs/augur.md` (§4.2 suite-native format,
  §4.5 MCP, §6 fail-states), `docs/specs/astral-mvp-design.md` (§5.8, §8.1
  Firmament deferred).
- Proposal + review: `docs/specs/familiar-proposal.md` (§2, §4 edges F1–F9, §5
  open questions); `docs/specs/familiar-review.md` (MUST-1..MUST-8, §3
  deferred/dropped, §4 decisions, §5 recommended scope).
