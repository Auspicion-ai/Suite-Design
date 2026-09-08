# Efficient Drafting: Human-in-the-Loop (HitL) Agent Drafting

- **reportId:** efficient-drafting-hitl-agent-drafting
- **angle:** Efficient drafting (HitL agent drafting)
- **date:** 2026-09-08
- **source notes:** `/media/ryanr/Boot/Tech Talks/Commit Your Code/Why We Should View Docs as a Product.md`
- **status:** Research / reference report (not a behavior contract)

## Angle

The source notes' **"Efficient Drafting"** claim: *HitL agent drafting* — AI
tools draft the initial documentation, and **truth owners review** (the notes
say "review code", i.e. the human's job is to verify the draft against the
actual code/behavior, not to write prose). This report web-grounds that claim
and maps it onto the Auspicion Suite's **spec-writer role + review gates** and
the **research-note → spec pipeline** (research notes inform `docs/specs/*.md`).

## Findings

### F1 — The "model drafts, human signs" pattern is the dominant, validated workflow

The web-grounded literature converges on a two-party documentation workflow:
an AI model produces the first-pass draft, and a human **signs off** on it —
the human's role is **decisions, not prose**. The DEV Community series
("Draft with a Model, Sign with a Human", "Model Draft, Human Sign", "AI
Drafted the Docs. Your Job Is Decisions, Not Prose") frames the human as the
**truth owner** who verifies the draft against the source of truth (the code)
rather than authoring it. This is exactly the notes' "AI tools draft initial
docs; truth owners review code." The human-in-the-loop is not optional polish —
it is the correctness gate that separates a useful draft from a hallucinated
one.

### F2 — Review quality, not generation quality, is the binding constraint

SitePoint's "AI-Assisted Technical Writing Needs Better Review, Not Better
Guessing" and ekline's "AI Documentation Assistant" both argue that the
bottleneck in AI-assisted docs is the **review layer**, not the drafting model.
Because the model has no outside context, it can produce fluent-but-wrong
content; the human reviewer must be **calibrated** to catch it. The DEV piece
"Calibrate Your Doc Reviewers Before Trusting AI-Generated Text" makes the
point that reviewers who are not trained to distrust AI output will rubber-stamp
errors. This maps directly to the notes' "Bad docs become bad actions" — agents
read only the docs, so a wrong doc becomes a wrong action.

### F3 — Risk-tiered review: not all docs need the same review depth

"The Draft Boundary: A Risk-Tiered Review Workflow for Generated Docs" proposes
tiering review effort by the **risk of a wrong doc**. Low-risk prose gets light
review; API contracts, security-relevant behavior, and anything an agent will
act on gets deep, deterministic verification. This is a cost-control mechanism
that makes HitL drafting scalable — you do not spend human review on every
sentence, only on the sentences that matter.

### F4 — Docs are now a dual-audience product (humans AND agents)

The notes' core thesis — "Who reads your docs? Humans and agents" — is
corroborated. Tian Pan's "The Wiki Has a Second Tenant" and Author-IT's "How
to write documentation AI agents can use" both describe docs as a product with
two consumers: humans (search + read) and agents (find + read + act). Because
agents lack the outside context a human brings, the doc must be **self-contained
and unambiguous** for the agent loop. This raises the bar on doc quality and
makes the "docs as product" framing (owner, infrastructure, discovery) a
first-class engineering concern rather than an afterthought.

### F5 — CI tooling for doc publish is the enforcement mechanism

The notes' "CI tooling for doc publish" (tone linting, accuracy verification
for API contracts and code-representation accuracy) is well-supported. The
docs-as-code review workflow (ProseLint's "From Linting to Sign-off") and
ekline's "API-First Documentation Workflow" both describe linting + automated
accuracy checks as the first gate, with human sign-off as the final gate. The
key insight: **deterministic checks (lint, contract diff, code-representation
accuracy) run automatically; human review is reserved for what automation
cannot judge.** This mirrors the suite's "LLM proposes, deterministic code
disposes" pattern from the agent-memory research.

### F6 — Reachability (llms.txt, MCP, markdown-copy) is part of the product

The notes' "Make it reachable" (llms.txt, MCP, pages that copy as markdown)
is a concrete, implementable pattern. GitBook's "LLM-ready docs" and the
`llms-txt-mcp` / `llmstxt-mcp` projects (tenequm, pinkpixel-dev) and
`langchain-ai/mcpdoc` all provide tooling to expose docs to agents via
`llms.txt` and MCP. For the Auspicion Suite, this is directly relevant to the
**D4 MCP-GUI parity** constraint: the suite's own docs should be reachable by
agents through the same MCP surface the tools expose.

### F7 — Docs-first / docs-as-contract is a proven development methodology

Maintainable Software's "Docs-First Product Development for AI Coding Agents"
and the reopt "Agentic Documentation" handbook describe using docs as the
**contract** that drives development — the same philosophy as the suite's
`docs/specs/*.md` compile-horizon-review contracts. The research-note → spec
pipeline (research notes inform specs) is a docs-first workflow: research
establishes the feasibility/state-of-the-art, the spec pins the contract, and
the implementation honors it.

## Suite Application

### How HitL drafting maps to the spec-writer role + review gates

The suite's gate topology already implements the "model drafts, human signs"
pattern, but with a **role inversion** worth noting:

- **SpecWriter = the "AI drafts" step.** The SpecWriter role produces
  `docs/specs/*.md` contracts from a passed proposal. This is the AI-drafted
  first pass. Per F1, the draft is a *proposal*, not the truth.
- **The review gates = the "human signs" step.** The proposal-review gate
  (validity → critique → architecture-review → change-analysis) and the
  adversarial/blind-test/proofreader/documentation-review gates are the
  **truth-owner review** of the draft. The human (Architect) is the truth owner
  who verifies the spec against the actual code/behavior — decisions, not
  prose.
- **F2 (review quality is the binding constraint) applies directly:** the
  suite's reviewer roles are read-only and must be **calibrated to distrust**
  the SpecWriter's output. A reviewer that rubber-stamps a spec is the exact
  failure mode SitePoint warns about. The suite's "reviewer loop returned an
  empty list" gate is the calibration mechanism — but it only works if the
  reviewers genuinely hunt for gaps.
- **F3 (risk-tiered review) is already implicit:** the suite tiers review by
  risk — security features are blocked from MCP (D4 carve-out), package
  findings go to defects.md/HANDOFF.md rather than being patched, and parked
  items get a decision record. The suite could make this explicit by tiering
  review depth per spec (contract-critical specs get the full gate chain;
  low-risk prose gets lighter review).

### The research-note → spec pipeline

The notes' "Efficient Drafting" claim applies to the **research-note → spec**
pipeline as follows:

- **Research notes are the AI-drafted first pass.** `docs/research/*.md`
  (e.g. `agent-memory-research-notes.md`) are the "AI tools draft initial
  docs" step — they establish feasibility, state-of-the-art, and per-tool
  application analysis.
- **The spec is the human-signed contract.** The SpecWriter converts the
  research note into `docs/specs/*.md` in the compile-horizon-review format.
  The human (Architect) signs off on the spec via the proposal-review gate.
- **The review gates verify the spec against the code.** The blind-test,
  proofreader, and documentation-review gates are the "truth owners review
  code" step — they reconcile the spec against the ACTUAL build, catching
  staleness and drift.

This is a clean HitL loop: **research (AI draft) → spec (human-signed
contract) → implementation → review gates (human verification against code).**

### D1–D4 compliance

| Recommendation | D1 (AGPL-3.0) | D2 (local-first) | D3 (interconnection) | D4 (MCP-GUI parity) |
| --- | --- | --- | --- | --- |
| **HitL drafting as the spec pipeline** (SpecWriter drafts, review gates sign) | ✅ — no proprietary service; the drafting model is a local LLM | ✅ — runs fully local | ✅ — the spec is the shared contract across tools | ✅ — the spec is the input to both GUI and MCP surfaces |
| **Risk-tiered review depth** (F3) | ✅ | ✅ | ✅ | ✅ |
| **CI doc-publish tooling** (F5) — lint + contract-diff + code-representation accuracy | ✅ — local tooling | ✅ | ✅ | ✅ |
| **Reachability** (F6) — llms.txt + MCP + markdown-copy for the suite's own docs | ✅ — open standard | ✅ — local | ✅ — agents reach docs via the same MCP surface | ✅ — the docs themselves are exposed via MCP (D4) |
| **Calibrated reviewers** (F2) | ✅ | ✅ | ✅ | ✅ |

**Net:** every recommended increment is D1/D2/D3/D4-compliant. The only
D2-sensitive decision is that the drafting model and CI tooling must be local
(no cloud doc service), consistent with the suite's local-first constraint.

## Recommendation

**Recommendation tier: SHOULD**

The suite **already implements** the core of HitL drafting (SpecWriter drafts,
review gates sign, research-note → spec pipeline). The web-grounded research
confirms the pattern is correct and adds three refinements worth adopting:

1. **SHOULD — Make risk-tiered review explicit (F3).** The suite already tiers
   review implicitly (security carve-outs, package-vs-host findings, parked
   items). Codify it: contract-critical specs (API contracts, security-relevant
   behavior, anything an agent will act on) get the full gate chain; low-risk
   prose gets lighter review. This is a process refinement, not a code change.

2. **SHOULD — Calibrate reviewers to distrust AI drafts (F2).** The reviewer
   roles are read-only and must actively hunt for gaps in the SpecWriter's
   output, not rubber-stamp it. The "empty list" gate only works if reviewers
   are genuinely adversarial. This is a role-guidance refinement.

3. **NICE — Add CI doc-publish tooling (F5) + reachability (F6).** Lint +
   contract-diff + code-representation accuracy checks on the suite's own
   `docs/specs/*.md`, and expose the docs to agents via `llms.txt` + MCP
   (D4). This is a later increment, not a core requirement.

**PARKED —** Full agentic documentation infrastructure (a dedicated doc-product
owner role, usage analytics on what agents search/find/not-find) is a
larger organizational lift and is parked until the core spec pipeline is
stable.

**DISCARD —** None. The HitL drafting claim is validated and already largely
implemented.

## Sources

- [Draft with a Model, Sign with a Human: A Documentation Ownership Workflow — DEV Community](https://dev.to/github_7727/draft-with-a-model-sign-with-a-human-a-documentation-ownership-workflow-4dll)
- [Model Draft, Human Sign: A Two-Party Documentation Workflow — DEV Community](https://dev.to/github_7727/model-draft-human-sign-a-two-party-documentation-workflow-1ei5)
- [AI Drafted the Docs. Your Job Is Decisions, Not Prose. — DEV Community](https://dev.to/github_7727/ai-drafted-the-docs-your-job-is-decisions-not-prose-3di6)
- [The Draft Boundary: A Risk-Tiered Review Workflow for Generated Docs — DEV Community](https://dev.to/github_7727/the-draft-boundary-a-risk-tiered-review-workflow-for-generated-docs-4bml)
- [Calibrate Your Doc Reviewers Before Trusting AI-Generated Text — DEV Community](https://dev.to/github_7727/calibrate-your-doc-reviewers-before-trusting-ai-generated-text-55k)
- [AI-Assisted Technical Writing Needs Better Review, Not Better Guessing — SitePoint](https://www.sitepoint.com/ai-assisted-technical-writing-needs-better-review-not-better-guessing/)
- [AI Documentation Assistant: What It Does, How to Evaluate It, and Where Human Review Fits — ekline](https://ekline.io/blog/ai-documentation-assistant)
- [Who Writes the Docs in SE 3.0? Agent vs. Human Documentation Pull Requests — arXiv](https://arxiv.org/html/2601.20171)
- [How much can AI assist in the generation of technical documentation? — University of Eastern Finland](https://erepo.uef.fi/server/api/core/bitstreams/bdde689f-8fcd-447a-987e-df3e9fa5ba07/content)
- [Agentic Documentation — reopt Handbook](https://handbook.reopt.ai/en/books/agentic-documentation)
- [The Wiki Has a Second Tenant: Why Docs for AI Agents Are Different from Docs for Humans — Tian Pan](https://tianpan.co/blog/2026-04-27-docs-for-agents-vs-humans-dual-audience)
- [How to write documentation AI agents can use — Author-IT](https://www.author-it.com/resources/documentation-for-ai-agents)
- [Docs-First Product Development for AI Coding Agents — Maintainable Software](https://maintainable.software/docs-first-product-development/)
- [Documentation Review Process: A Step-by-Step Guide — Docsio](https://docsio.co/blog/documentation-review-process)
- [langchain-ai/mcpdoc — GitHub](https://github.com/langchain-ai/mcpdoc)
- [tenequm/llms-txt-mcp — GitHub](https://github.com/tenequm/llms-txt-mcp)
