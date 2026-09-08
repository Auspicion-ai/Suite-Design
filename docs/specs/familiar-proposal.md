# Familiar — Proposal: A "Smart Assistant" Agent Harness

- **Document ID**: `FAMILIAR-PROPOSAL-001`
- **Component**: Familiar (PROPOSED) — a "smart assistant" agent harness for
  organization, knowledge, communication, and research tasks
- **Status**: PROPOSAL — in the proposal-review gate, 2026-09-07
- **Related docs**: `docs/architecture-overview.md` (§4 registry, §5 layering,
  §6 cross-cutting, §7 integration summary, §8 open questions);
  `docs/integration-matrix.md` (§3.2 edges, §4.2 interconnection layers, §5
  MCP-GUI parity, §7 open questions); `docs/decisions.md` (D1–D4,
  MCP-SURFACE-DEFERRED, D4-CARVEOUT-SCOPE); `docs/pending.md` (open items #2,
  #13).

---

## 1. Status

**PROPOSAL — in the proposal-review gate, 2026-09-07.**

This document is the proposal for a new suite component, **Familiar**, a
"smart assistant" agent harness for organization, knowledge, communication,
and research tasks. It is a documentation deliverable only — no code, no
tests. It is the input to the proposal-review gate (validity ∥ critique →
architecture review → change-analysis), and it is the basis for the
per-component behavior contract `docs/specs/familiar.md` that will be written
after the gate passes and the user gives go-ahead.

The design direction is pinned by user answers (2026-09-07):

- **Role:** Familiar is BOTH a standalone assistant AND a harness. It has its
  own assistant core (conversation, task state, memory) so it works standalone
  (D2), AND it plans and executes tasks by orchestrating the suite's tools for
  the four domains (D3).
- **Surface:** GUI-first assistant with full MCP parity (D4). The chat/assistant
  GUI is the primary surface; every non-security feature is also exposed via
  MCP tools.

---

## 2. What the proposal asks

Familiar is a **"smart assistant" agent harness** for four task domains:
**organization**, **knowledge**, **communication**, and **research**. The
proposal asks for a new suite component that:

1. **Is a standalone assistant.** Familiar has its own assistant core: a
   conversation interface, a task-state model, and a memory store. It works
   fully self-hosted (D2) with no cloud dependency for its core assistant
   function.
2. **Is a harness.** Familiar plans and executes tasks by orchestrating the
   suite's tools. It is the agentic front-end that ties the suite together
   (D3): it gains utility from, and provides utility to, the other tools.
3. **Covers four task domains** by delegating to the suite's existing tools:
   - **Organization** — task management, scheduling, project organization.
     Delegates to Horoscope (TODO capture, task grading/execution) and Augur
     (event-driven coordination).
   - **Knowledge** — knowledge management, retrieval, note-taking. Delegates to
     Astrographer (graphical RAG + document store) and Astral (wiki hosting).
   - **Communication** — messaging, drafting, coordination. Delegates to Mystery
     (message board) and Augur (event propagation).
   - **Research** — research tasks, web/remote data. Delegates to Zodiac
     (web-crawled RAG companion) and Solomon (cross-instance search).
4. **Is GUI-first with full MCP parity (D4).** The chat/assistant GUI is the
   primary surface; every non-security feature is also exposed via MCP tools.
   The D4 security-configuration carve-out (credentials, TLS/secret management)
   is GUI-only.

**What this proposal does NOT ask.** It does not ask for the implementation of
any existing tool, nor for a change to any existing tool's contract. It asks for
a new component whose integration edges are added to the suite's integration
matrix and whose behavior contract is written as `docs/specs/familiar.md`.

---

## 3. Feasibility verdict

**Verdict: FEASIBLE — PROPOSED, pending the review gate and user go-ahead.**

Familiar is architecturally consistent with the four design constraints
(D1–D4). The standalone-assistant core (D2) is a Layer-2 application; the
harness role (D3) is realized through the existing interconnection layer
(Augur events, MCP data sources, Solomon search, Firmament bridge). The
GUI-first + MCP-parity surface (D4) matches the suite's parity model.

**Feasibility risks / conditions (to be examined by the review gate):**

1. **Scope breadth.** Familiar spans four task domains and orchestrates many
   tools. The risk is a sprawling contract. The proposal mitigates this by
   pinning the assistant core (conversation, task state, memory) as the
   standalone contract and treating each domain as a delegation edge to an
   existing tool's contract.
2. **Agent-execution safety.** Familiar's harness role implies agents acting on
   the user's behalf (executing tasks, drafting messages, publishing). This
   carries the same safety/authorization risk flagged for Horoscope's
   agent-execution path (`horoscope.md` §7.3). The suite has no shared
   agent-execution contract; Familiar must pin its own authorization + audit
   model.
3. **MCP surface is OPEN** (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED).
   D4 requires parity, but the exact MCP tool set is not enumerated. Familiar's
   spec will enumerate a PROVISIONAL MCP surface to be reconciled when #2
   resolves.
4. **Dependency on the orchestrated tools.** Familiar's harness value depends on
   the other tools being available. Per D2, Familiar must still function
   standalone (the assistant core works without them); the orchestration is an
   additive, connected capability (D3).
5. **Overlap with Horoscope's agent-execution.** Horoscope already pins
   agent-based task grading + execution (`horoscope.md` §4.3). Familiar's
   organization domain must not duplicate this; the boundary (who owns task
   execution) must be pinned in the spec.

**Conclusion.** Familiar is feasible as proposed. The review gate will examine
the scope breadth, the agent-execution safety model, and the boundary with
Horoscope's agent-execution path. The spec (`docs/specs/familiar.md`) will pin
the assistant core, the four domain delegation edges, the MCP surface, and the
fail-states.

---

## 4. Proposed integration edges

The following directed edges are proposed for `docs/integration-matrix.md`
§3.2. Direction is as recorded in the matrix. Mechanism legend follows the
matrix (`MCP`, `AUGUR`, `GRAPH`, `BRIDGE`, `SOLOMON`, `HTTP`).

| # | Source → Target | Direction | Mechanism | Integration status | Value added |
| --- | --- | --- | --- | --- | --- |
| F1 | Familiar → Astrographer | data | `MCP` / `AUGUR` | PLANNED | Familiar queries Astrographer's RAG/document store for knowledge retrieval; creates/updates documents. |
| F2 | Familiar → Horoscope | data | `MCP` / `AUGUR` | PLANNED | Familiar manages tasks via Horoscope (create/update TODO items, trigger grading/execution). |
| F3 | Familiar → Mystery | data | `MCP` / `AUGUR` | PLANNED | Familiar drafts/reads message-board posts for communication tasks. |
| F4 | Familiar → Zodiac | data | `MCP` / `AUGUR` | PLANNED | Familiar queries Zodiac's web-crawled RAG for research tasks. |
| F5 | Familiar → Astral | data | `GRAPH` / `MCP` | PLANNED | Familiar publishes knowledge as Astral-hosted wiki pages. |
| F6 | Familiar → Augur | event | `AUGUR` | PLANNED | Familiar subscribes to and publishes suite events for coordination. |
| F7 | Solomon ↔ Familiar | search | `SOLOMON` | PLANNED | Solomon links and searches across Familiar instances (cross-instance assistant memory/search). |
| F8 | Firmament → Familiar | data | `BRIDGE` | PLANNED | Firmament bridges to a local Familiar instance for remote access. |
| F9 | Familiar → Alchemist | data | `MCP` / `HTTP` | PLANNED | Familiar manages Cordis plugins (install/update) from the Alchemist repository. |

**Proposed registry row (architecture-overview §4.3, PLANNED):**

> **Familiar** — a "smart assistant" agent harness for organization, knowledge,
> communication, and research tasks. Standalone assistant core (conversation,
> task state, memory) + orchestration of the suite's tools via MCP/events.

**Proposed layering (architecture-overview §5):** Layer 2 (application) — a
user-facing, locally-runnable assistant app built on the Provident foundation,
whose value is realized through the interconnection layer (Layer 3).

---

## 5. Open questions for the review gate

The review gate should examine, at minimum:

1. **The Horoscope boundary.** Familiar's organization domain (task management)
   overlaps Horoscope's TODO capture + agent-execution. Should Familiar delegate
   task execution to Horoscope, or own its own task model? (Proposal leans:
   delegate to Horoscope; Familiar owns the conversation + orchestration.)
2. **The assistant core scope.** What is the minimal standalone assistant core
   (conversation, task state, memory) that satisfies D2 without duplicating the
   orchestrated tools?
3. **The agent-execution safety model.** What authorization + audit model does
   Familiar pin for agents acting on the user's behalf?
4. **The MCP surface.** What is the PROVISIONAL MCP tool set for D4 parity?
5. **The memory store.** Does Familiar have its own memory store, or does it
   delegate memory to Astrographer's document store? (Proposal leans: a small
   local memory store for conversation/task state; knowledge memory delegates to
   Astrographer.)

---

## 6. Gaps + costs-benefits

**Gap 1 — Scope breadth.** Familiar spans four domains and many tools.
**Cost of resolving:** pinning the assistant core as the standalone contract and
treating each domain as a delegation edge. **Benefit:** a bounded contract that
does not duplicate the orchestrated tools. **Cost of NOT resolving:** a sprawling
contract that overlaps Horoscope, Astrographer, Mystery, and Zodiac.

**Gap 2 — Agent-execution safety.** Familiar's harness role implies agents acting
on the user's behalf. **Cost of resolving:** designing the authorization + audit
model (opt-in scope, credential handling, audit trail). **Benefit:** a safe
execution path; removes the highest-risk open item. **Cost of NOT resolving:** the
execution path cannot be built safely; the conversation/orchestration-only path is
unaffected.

**Gap 3 — MCP surface (pending #2).** The exact MCP tool set is not enumerated.
**Cost of resolving:** enumerating the PROVISIONAL MCP surface. **Benefit:** D4
parity verifiable. **Cost of NOT resolving:** D4 parity cannot be verified.

**Gap 4 — Memory store.** Whether Familiar owns a memory store or delegates to
Astrographer. **Cost of resolving:** pinning the memory boundary. **Benefit:** a
clear D2 standalone story. **Cost of NOT resolving:** ambiguous memory ownership
between Familiar and Astrographer.

---

## 7. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (PLANNED row to add),
  §5.2 (Layer 2), §7 (integration summary), §8 (open questions).
- Layering: `docs/architecture-overview.md` §5.2 (Familiar in Layer 2, value
  realized through the interconnection layer).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Directed edges: `docs/integration-matrix.md` §3.2 (F1–F9 to add).
- Interconnection design: `docs/integration-matrix.md` §4.2 (Augur, Solomon,
  Firmament, Zodiac).
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md`
  §7; `docs/pending.md` #2, #13.
- Decisions: `docs/decisions.md` D1–D4, MCP-SURFACE-DEFERRED, D4-CARVEOUT-SCOPE.
- Related contracts: `docs/specs/horoscope.md` (§4.3 agent-execution),
  `docs/specs/astrographer.md`, `docs/specs/mystery.md`, `docs/specs/zodiac.md`,
  `docs/specs/augur.md`.
