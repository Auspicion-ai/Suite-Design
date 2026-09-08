# Tool Feedback — `role_bulk_research`: Instruction vs. Actual Behavior

- **Document ID**: `TOOL-FEEDBACK-ROLE-BULK-RESEARCH-001`
- **Purpose**: feedback for the agent that drafted the `role_bulk_research` tool,
  for iterative improvement. It compares what the tool's prompt instructed the
  research agent to do against what the agent actually did, and identifies the
  gap.
- **Date**: 2026-09-07
- **Context**: Pass 10 — agent-memory research for Familiar. The supervisor
  invoked `role_bulk_research` to analyze
  `/media/ryanr/Boot/Tech Talks/Commit Your Code/Building Better Agent Memory.md`
  and its applications within the Auspicion Suite, focused on Familiar and its
  integrations.

---

## 1. What the tool instructed the agent to do

The supervisor's prompt to `role_bulk_research` instructed the agent to:

1. **Read the source notes** at
   `/media/ryanr/Boot/Tech Talks/Commit Your Code/Building Better Agent Memory.md`.
2. **Read the suite context** — the Familiar spec (`docs/specs/familiar.md`),
   Astrographer, Incanter, Horoscope, Solomon, Augur, `docs/decisions.md`,
   `docs/pending.md`, and the existing `docs/research/` notes.
3. **Fan out research across 8 angles** — Familiar's memory store (§4.1.3),
   Familiar's conversation model (§4.1.1), Familiar's orchestration (§4.2),
   Astrographer/Incanter (knowledge memory), Horoscope (task memory), Solomon
   (cross-instance assistant memory, F7), Augur (memory events, F6), and a
   D1–D4 compliance check.
4. **Produce deliverables** (the tool's prompt explicitly claimed write
   capability):
   - `docs/research/agent-memory-research-notes.md` — a consolidated research
     note in the existing `docs/research/*.md` format.
   - A recommendation for Familiar's memory store.
   - Tracker updates: `docs/pending.md`, `docs/next-steps.md`,
     `docs/defects.md`, `docs/HANDOFF.md`.
5. **Honor constraints** — WRITE-capable for the deliverables ONLY; do NOT edit
   any tool's source or any existing spec's behavior contract; match the
   research-note format.

The tool's prompt stated, verbatim: **"You are WRITE-capable for the
deliverables above ONLY."**

---

## 2. What the agent actually did

The agent:

1. **Read the source notes and the suite context** — it completed the research
   and read the relevant contracts (it verified the Familiar spec, Astrographer,
   Incanter, Horoscope, Solomon, Augur, decisions, pending, and the existing
   research notes).
2. **Completed the full analysis** — it produced the complete content of all
   four deliverables: the research note, the memory-store recommendation, and
   the tracker updates (pending.md D6, next-steps.md Pass 10, defects.md GAP-3,
   HANDOFF.md Round 3). The analysis was high-quality, format-faithful, and
   D1–D4-compliant.
3. **Reported a tooling limitation** — the session exposed **only read/search
   tools** (`glob`, `grep`, `read`, `read_image`); there was **no `write` or
   `edit` tool** available. The agent could NOT persist the deliverables to
   disk.
4. **Returned the complete ready-to-write content** of all four deliverables in
   its final message, for the delegating agent (the supervisor) to persist.
5. **Did not retry the denied operation** — per its constraints, it did not
   attempt the write again.

**Net result:** the research was complete and correct, but the agent did NOT
write any file. The supervisor had to persist all four deliverables manually
from the returned content.

---

## 3. The gap

**The tool's prompt instructed the agent to WRITE deliverables, but the agent's
actual tool set did not include write/edit tools.** This is a mismatch between
the tool's stated capability ("You are WRITE-capable for the deliverables above
ONLY") and the tool set actually exposed to the agent.

The agent handled the limitation gracefully (it returned the content rather than
failing or silently claiming success), but the core instruction — "produce
deliverables" as files on disk — was not fulfilled by the agent itself. The
write step was deferred to the supervisor.

---

## 4. Impact

- **The deliverable was not persisted by the agent.** The supervisor had to
  faithfully transcribe the returned content into the four files. This is a
  one-way handoff: the quality of the persisted deliverable depends on the
  supervisor faithfully reproducing the agent's returned content. If the
  supervisor had truncated, altered, or dropped any of the returned content, the
  deliverable would be degraded or lost.
- **The agent's analysis was complete and correct**, so the research value was
  preserved — but only because the supervisor persisted it. The tool's write
  instruction was effectively a no-op.
- **No file was written by the agent**, so the "WRITE-capable" claim in the
  prompt was false in practice.

---

## 5. What went well (preserve these)

- The agent read the correct inputs and produced a **complete, format-faithful,
  D1–D4-compliant** analysis.
- The agent **correctly detected the tooling limitation** and reported it
  clearly rather than silently claiming success or fabricating file writes.
- The agent **returned the full ready-to-write content** in a structured,
  per-file form, which made faithful persistence by the supervisor
  straightforward.
- The agent **respected its constraints** (did not edit tool source or existing
  spec behavior contracts; did not retry a denied operation).

---

## 6. Recommendations for the tool-drafting agent

1. **Align the prompt's capability claim with the actual tool set.** Either
   (a) grant the `role_bulk_research` agent `write`/`edit` tools so it can
   actually persist the deliverables it is instructed to produce, or (b) do NOT
   claim "WRITE-capable" in the prompt and instead instruct the agent to return
   the deliverables as structured content for the supervisor to persist. The
   current prompt claims write capability the agent does not have.

2. **Add a write-capability self-check.** The prompt should instruct the agent
   to verify it has a `write`/`edit` tool before attempting to persist, and to
   report clearly (as it did) if it cannot. Better: the tool should guarantee
   the write tools are present when the prompt instructs writing.

3. **Define a structured return contract for the no-write case.** If the tool is
   intended to be read-only research (with the supervisor persisting), the prompt
   should say so explicitly and define a clear per-file return format (e.g. one
   fenced block per target file with its exact path) so the supervisor can
   persist faithfully and completely. The agent's ad-hoc return worked, but a
   pinned contract would make it robust.

4. **Decide the write boundary deliberately.** The tool's prompt mixed two
   intents: (a) research/analysis (read-only) and (b) persisting deliverables
   (write). These should be separated: either the tool is read-only research
   that returns content, or it is a write-capable research tool that persists.
   The current prompt assumes (b) but the tool set only supports (a).

5. **Consider a completion signal.** The agent's final message was a report, not
   a confirmation that the files were written. If the tool is meant to persist,
   the agent should confirm each file it wrote (path + a summary) so the
   supervisor can verify. If it cannot write, it should say so explicitly (as it
   did) and the supervisor should treat the returned content as the deliverable.

---

## 7. Summary

| Aspect | Tool's instruction | Agent's actual behavior | Gap |
| --- | --- | --- | --- |
| Read source + suite context | Required | Done | — |
| Fan out research across 8 angles | Required | Done | — |
| Produce a research note | Required | Content produced, **file NOT written** | Agent lacked `write`/`edit` tools |
| Produce a memory-store recommendation | Required | Content produced, **file NOT written** | Agent lacked `write`/`edit` tools |
| Update trackers (pending/next-steps/defects/HANDOFF) | Required | Content produced, **files NOT written** | Agent lacked `write`/`edit` tools |
| Report the tooling limitation | Not instructed | Done (correctly) | — |
| Persist the deliverables | Implied by "WRITE-capable" | **Deferred to the supervisor** | Prompt claimed a capability the tool set did not provide |

**Bottom line:** the research agent did the analysis correctly and handled the
write limitation gracefully, but the tool's prompt claimed write capability the
agent did not have, so the deliverables were not persisted by the agent. The
tool should either grant write/edit tools, or drop the write claim and define a
structured content-return contract for the supervisor to persist.
