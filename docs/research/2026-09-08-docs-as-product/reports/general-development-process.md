# General Auspicion Suite Development Process — Research Report

**reportId:** general-development-process
**date:** 2026-09-08
**angle:** General Auspicion suite development process
**source notes:** `/media/ryanr/Boot/Tech Talks/Commit Your Code/Why We Should View Docs as a Product.md` (Chris Nowicki)
**suite context read:** `AGENTS.md`, `docs/next-steps.md`, `docs/decisions.md`

## Angle

How the notes' principles — **docs owner**, **CI tooling for doc publish**,
**feedback loop**, **sole source of truth**, **agent-first reachability** —
validate or refine the Auspicion Suite's own development process: the gate
topology (proposal → validity/critique → architecture review → change-analysis
→ spec → TDD → adversarial → blind-greens → live-scenario → proofreader →
doc-review → trio → trackers), the active trackers (`docs/next-steps.md`,
`docs/pending.md`, `docs/defects.md`, `docs/decisions.md`, `docs/HANDOFF.md`),
and the archival loop. Web-grounded on docs-as-code, documentation-driven
development, and agent-first documentation workflows.

## Findings

### F1 — The suite already implements "docs as a product" more thoroughly than the notes prescribe; the gap is *tooling*, not *ownership*.

The notes argue docs are an afterthought and must be treated as a product with
an owner, CI publish tooling, a feedback loop, a sole source of truth, and
agent reachability. The Auspicion Suite's process already exceeds the
*ownership* half of this: `AGENTS.md` names a **document-archival loop** that
runs after every significant change, maintains five **active trackers**
(`next-steps.md`, `pending.md`, `defects.md`, `decisions.md`, `HANDOFF.md`),
and enforces a **spec gate** that makes a `docs/specs/*.md` contract a
hard prerequisite for any code unit. The docs-as-code literature confirms this
is the correct direction: docs-as-code treats documentation as a first-class
artifact versioned, reviewed, and shipped through the same pipeline as code
([Sourcegraph](https://sourcegraph.com/blog/documentation-as-code),
[Mintlify](https://www.mintlify.com/library/what-is-docs-as-code),
[Unmarkdown](https://unmarkdown.com/blog/docs-as-code-2026)). The suite's
weakness is the *tooling* half: there is no CI lint/validation gate over the
docs themselves, no automated accuracy check that the specs match the code, and
no agent-facing discovery surface. This is the highest-value refinement.

### F2 — The gate topology is a strong form of documentation-driven development; the notes validate it and suggest one missing gate (a doc-publish/CI gate).

Documentation-driven development holds that the spec/document is written first
and the code is written to satisfy it — exactly the suite's
proposal → spec → TDD → greens topology
([VONNG](https://vonng.com/en/ai/sdd/),
[Hakky](https://book.st-hakky.com/en/column/document-driven-development-practice),
[amplihack](https://github.com/rysweet/amplihack/blob/main/docs/document_driven_development/overview.md)).
The notes' "CI tooling for doc publish" (tone linting, accuracy verification
for API contracts and code-representation accuracy) maps to a gate the suite
does **not** currently have: a **doc-publish gate** that runs linting and
contract-accuracy checks on the docs in CI, analogous to the existing trio
gate (`npm test` / `typecheck` / `build`). The suite's trio gate validates
*code*; nothing validates that the *docs* are internally consistent and
accurate against the code. The API-contract-validation pattern
([Redocly CLI](https://github.com/Redocly/redocly-cli/blob/main/README.md),
[API-first documentation workflow](https://ekline.io/blog/api-first-documentation-workflow))
is the direct precedent: treat `docs/specs/*.md` as a contract that CI can
lint and cross-check.

### F3 — The "sole source of truth" principle is already the suite's constitution (D1–D4, the spec gate, the archival loop); the notes add a *canonical access path* requirement the suite lacks.

The notes' "Sole Source of Truth" (canonical documentation, access paths
`llms.txt` / `llms-full.txt`) is the suite's core design: `docs/decisions.md`
records D1–D4 as the constitution, the spec gate makes `docs/specs/*.md` the
single behavior contract, and the archival loop keeps the git-visible `docs/`
tree as the *only* active source of truth while obsolete material moves to the
gitignored `archive/`. The single-source-of-truth literature supports this
([Technical Authoring](https://f1technicalauthoring.co.uk/2026/05/12/documentation-as-a-single-source-of-truth/),
[fact-index compilation](https://dev.to/github_7727/generated-docs-should-compile-from-a-fact-index-4c4i)).
What the notes add that the suite does **not** have is a **canonical access
path**: a machine-readable index (an `llms.txt`-style manifest) that points
agents at the canonical docs. The suite's docs are reachable only by a human
or agent who already knows the repo layout; there is no discovery manifest.

### F4 — Agent-first reachability is the suite's biggest unaddressed principle; D4 (MCP-GUI parity) is about *features*, not *docs*.

The notes' central claim is that AI traffic now exceeds human traffic and that
agents read docs without outside context, so bad docs become bad actions. The
suite's D4 constraint guarantees **feature** parity between GUI and MCP, but
nothing guarantees **documentation** parity or agent reachability. The
agent-readiness and llms.txt ecosystem
([llms.txt spec](https://llmtxt.info/llms-txt-format/),
[AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt),
[Vercel agent-friendly APIs](https://vercel.com/academy/agent-friendly-apis/add-llms-txt),
[llms-full.txt guide](https://llmtxt.info/blog/llms-full-txt-guide/),
[Gitbook LLM-ready docs](https://gitbook.com/docs/getting-started/llm-ready-docs),
[NeuronFeed agent-readiness](https://neuronfeed.com/docs/agent-readiness))
is the concrete mechanism. Because the suite is local-first (D2) and
MCP-native (D4), its docs are a natural fit for an `llms.txt`/`llms-full.txt`
manifest served alongside each tool — and the suite's own gate topology is
itself an agent-first workflow (agents read `AGENTS.md` + specs to drive the
gates), so the docs are *already* written for agents. The refinement is to
make that reachability explicit and machine-discoverable.

### F5 — The feedback loop is the least-developed principle in the suite; the notes' "track usage and outcomes" has no current analog.

The notes prescribe a learning/feedback loop: track what is searched, found,
and not found; capture feedback and ship it; credit the community in
changelogs. The suite's process has a *defect* loop (`docs/defects.md` +
`docs/HANDOFF.md` catalogue tool defects and hand them to owning repos) and a
*review* loop (adversarial, blind-greens, proofreader, doc-review), but no
*usage/outcome* loop over the docs themselves. The documentation-analytics and
feedback literature
([PushFeedback](https://pushfeedback.com/blog/complete-guide-documentation-feedback-collection-analysis),
[Claude Code docs team](https://www.mintlify.com/blog/how-claude-code-docs-team-uses-mintlify))
shows this is where docs-as-product matures. For a local-first suite this is
partially a *product* concern (each tool's docs need a feedback surface), but
the *process* can adopt the discipline now: record which spec sections agents
and reviewers repeatedly misread or flag, and feed that into the proofreader /
doc-review gates.

### F6 — The notes' "docs owner" role maps cleanly onto the suite's role table; the refinement is to make doc-accuracy a named responsibility of the Implementer and the doc-review gate.

The notes split ownership: a **Doc Product owner** (infrastructure, agenting
tooling, discovery/useability systems) vs **Feature PMs and Engineers** (accuracy,
initial drafts, maintenance). The suite's role table already has the
*accuracy* half (SpecWriter, Proofreader, Documentation reviewer) but no
explicit *product/infrastructure* owner for the docs-as-product layer (the
discovery manifest, the CI doc-publish gate, the feedback surface). The
refinement is to name that owner — the Architect/this repo is the natural
candidate for the top-level docs — and to make "a change that adds no doc
update" a review finding, mirroring the existing "a change that adds no test
is a review finding" rule.

## Suite Application

The notes validate the suite's existing process and point to four concrete
refinements, all in the *tooling / reachability / feedback* layer rather than
the *ownership* layer (which is already strong):

1. **Add a doc-publish/CI gate (F2).** Extend the trio gate with a
   documentation-consistency check: lint the `docs/` tree (broken internal
   links, stale section numbers, dangling spec refs) and cross-check that
   `docs/specs/*.md` method/API signatures and fail-states match the code.
   This is the notes' "CI tooling for doc publish" made concrete, and it
   closes the gap where the trio validates code but nothing validates docs.
2. **Add a canonical agent access path (F3/F4).** Generate an `llms.txt` /
   `llms-full.txt` manifest at the top level (and per tool) that indexes the
   canonical docs — `AGENTS.md`, `docs/architecture-overview.md`,
   `docs/specs/*.md`, the active trackers. This makes the suite's
   already-agent-first docs machine-discoverable and satisfies the notes'
   "Make it reachable" requirement. It is a natural fit for the local-first,
   MCP-native suite (D2/D4).
3. **Name a docs-as-product owner (F6).** The Architect/this repo owns the
   top-level docs infrastructure (the manifest, the doc-publish gate, the
   discovery surface); each tool's repo owns the accuracy of its own docs.
   Add "a change that adds no doc update is a review finding" to the role
   guardrails.
4. **Seed a doc feedback loop (F5).** Record, in the proofreader / doc-review
   gates, which spec sections agents and reviewers repeatedly misread or flag,
   and feed that into `docs/defects.md` / `docs/HANDOFF.md` as documentation
   gaps. This is the notes' "track usage and outcomes" adapted to a
   local-first, process-driven suite.

The gate topology, the five active trackers, and the archival loop are all
**validated** by the notes and the docs-as-code / documentation-driven
literature: they already implement docs-as-product ownership, a sole source of
truth, and a documentation-driven development loop. The refinements above are
additive tooling, not structural changes.

## Recommendation

**Tier: SHOULD** — adopt the four refinements (doc-publish/CI gate, canonical
`llms.txt`/`llms-full.txt` access path, named docs-as-product owner, seeded doc
feedback loop) as process additions. They are low-cost, additive, and directly
implement the notes' principles that the suite does not yet cover. The
ownership half of the notes is already satisfied and needs no change.

- **MUST** (already satisfied, keep): docs owner / accuracy responsibility,
  sole source of truth via the spec gate + archival loop, documentation-driven
  development via the gate topology.
- **SHOULD** (adopt): doc-publish/CI gate (F2), canonical agent access path
  (F3/F4), named docs-as-product owner (F6), seeded doc feedback loop (F5).
- **NICE / PARKED**: per-tool analytics dashboards and community-attribution
  changelogs (product-level, gated on each tool's implementation); these are
  the notes' "credit the community" and "track usage" features that only make
  sense once tools ship.
- **DISCARD**: none — the notes contain no principle that conflicts with the
  suite's process.

## Sources

- https://sourcegraph.com/blog/documentation-as-code
- https://www.mintlify.com/library/what-is-docs-as-code
- https://unmarkdown.com/blog/docs-as-code-2026
- https://dev.to/ekline/docs-as-code-the-complete-cicd-workflow-from-git-to-production-89b
- https://vonng.com/en/ai/sdd/
- https://book.st-hakky.com/en/column/document-driven-development-practice
- https://github.com/rysweet/amplihack/blob/main/docs/document_driven_development/overview.md
- https://llmtxt.info/llms-txt-format/
- https://github.com/AnswerDotAI/llms-txt
- https://vercel.com/academy/agent-friendly-apis/add-llms-txt
- https://llmtxt.info/blog/llms-full-txt-guide/
- https://gitbook.com/docs/getting-started/llm-ready-docs
- https://neuronfeed.com/docs/agent-readiness
- https://pushfeedback.com/blog/complete-guide-documentation-feedback-collection-analysis
- https://www.mintlify.com/blog/how-claude-code-docs-team-uses-mintlify
- https://f1technicalauthoring.co.uk/2026/05/12/documentation-as-a-single-source-of-truth/
