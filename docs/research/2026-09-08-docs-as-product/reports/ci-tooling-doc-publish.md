# CI Tooling for Doc Publish — Research Report

**reportId:** ci-tooling-doc-publish
**date:** 2026-09-08
**angle:** CI tooling for doc publish (tone linting, accuracy verification)

## Angle

The source notes ("Why We Should View Docs as a Product", Chris Nowicki) claim
that documentation must be treated as a product with an owner, and that the
publish pipeline needs **CI tooling**: *tone linting*, *accuracy verification
for API contracts and code representation accuracy*, *validation tools
(linting)*, and *refinement* (start with the user in mind, test with an LLM).
This report web-grounded that claim against the current state of the art in
docs-as-code CI, documentation linting, API-contract accuracy verification,
and LLM-based documentation testing, and maps it onto the Auspicion Suite's
existing gate topology (the trio gate, the proofreader gate, the
documentation-review gate, and the compile-horizon-review spec format).

## Findings

### F1 — Docs-as-code CI is the established baseline, and it is a *pipeline*, not a single tool

The docs-as-code movement treats documentation as source that flows through the
same CI/CD lifecycle as code. The complete workflow runs from a Git source of
truth through linting, build, and publish to production
([Docs-as-Code: The Complete CI/CD Workflow](https://dev.to/ekline/docs-as-code-the-complete-cicd-workflow-from-git-to-production-89b),
[Docs-as-Code in 2026](https://unmarkdown.com/blog/docs-as-code-2026),
[Documentation as Code](https://kindatechnical.com/software-engineering/documentation-as-code.html)).
The key insight for the suite: the *publish gate* is where tone and accuracy
checks belong, and it should be a **staged pipeline** (lint → build → verify →
publish) rather than a single monolithic check. This maps directly onto the
suite's existing gate topology, which is already a staged pipeline.

### F2 — Tone linting is mature and cheap: Vale + proselint + markdownlint

Tone/style linting is the most mature part of the claim. **Vale** is the
de-facto standard prose linter — a declarative, rule-based style checker that
runs in CI and enforces a project's style guide
([Vale](https://vale.sh/), [Vale docs](https://docs.vale.sh/),
[vale-cli/vale](https://github.com/vale-cli/vale)). **proselint** is a
complementary linter for "words, phrases, and practices that get on your
nerves" — a curated set of style/grammar rules
([amperser/proselint](https://www.github.com/amperser/proselint)). GitLab
documents a production reference for running Vale as a documentation test in
CI ([GitLab Docs: Vale documentation tests](https://docs.gitlab.com/development/documentation/testing/vale/)).
For structural/formatting linting, **markdownlint** (and its CI action
`markdownlint-cli2-action`) enforces Markdown formatting rules in CI
([markdownlint-cli2-action](https://github.com/marketplace/actions/markdownlint-cli2-action),
[markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2/blob/d86fbe5cd8e0c85531ea470fb91cf0feb3062ff3/README.md),
[markdownlint](https://github.com/DavidAnson/markdownlint/blob/master/README.md),
[Lint Markdown files with markdownlint in GitHub Actions](https://dmarcoux.com/posts/ci-with-markdownlint/)).
**Verdict:** tone linting is a SHOULD/MUST — it is cheap, deterministic, and
directly enforces the "start with the user in mind" refinement principle by
catching jargon, passive voice, and inconsistent terminology before publish.

### F3 — Accuracy verification for API contracts is a distinct, well-tooled discipline

The "accuracy verification for API contracts" half of the claim is the
strongest and most actionable. The state of the art treats the OpenAPI spec as
a *contract* that must be verified against the live implementation, not just
linted for style. Tools include **SpecShield** (spec linting/validation),
**Redocly CLI** (OpenAPI linting + bundling), and **MockServer**'s AI-based
OpenAPI contract verification
([specshield-io/specshield-cli](https://github.com/specshield-io/specshield-cli),
[@redocly/cli](https://www.npmjs.com/package/@redocly/cli),
[OpenAPI Contract Verification with AI | MockServer](https://www.mock-server.com/mock_server/ai_verification.html)).
Contract testing verifies that the documented API surface matches the actual
behavior — request/response shapes, status codes, and error contracts
([OpenAPI Testing: The Complete Guide](https://www.apideck.com/blog/openapi-testing),
[OpenAPI 3.1 Contract Testing Guide](https://qaskills.sh/blog/openapi-3-1-contract-testing-guide-2026),
[studio-design/openapi-contract-testing](https://github.com/studio-design/openapi-contract-testing)).
**Verdict:** this is the MUST tier for the suite — the suite's MCP surface and
per-tool HTTP boundaries (Incanter, Astral, etc.) are exactly the kind of
contract that must be verified against the live build, and the suite's
compile-horizon-review spec format already captures the contract shape that
such verification needs.

### F4 — LLM-based doc testing is emerging and directly validates the "test with LLM" refinement

The "test with LLM" refinement is the newest and least standardized part of the
claim, but it is actively practiced. The canonical reference is LangChain's
"our docs test themselves" — running LLM agents against the docs to verify that
code examples and claims actually work
([How We Made Our Docs Test Themselves](https://www.langchain.com/blog/our-docs-test-themselves)).
There are emerging agent skills for doc-accuracy verification and
docs-grounding verification that check whether documentation is accurate and
grounded in the real system
([doc-accuracy SKILL](https://github.com/rjmurillo/ai-agents/blob/main/src/copilot-cli/skills/doc-accuracy/SKILL.md),
[docs-grounding-verifier SKILL](https://github.com/microsoft/apm/blob/main/.agents/skills/docs-grounding-verifier/SKILL.md)),
plus "agent-ready documentation" checklists that audit docs for autonomous-AI
consumability ([Agent-Ready Documentation Checklist](https://geodocs.dev/ai-agents/agent-ready-documentation-checklist)),
and zero-context validation tools that test whether an agent can act on docs
with no prior context ([zero-context-validation](https://github.com/whykusanagi/zero-context-validation)).
**Verdict:** this is a SHOULD tier — it is the natural LLM-powered extension of
the suite's existing blind-greens and live-scenario gates, and it directly
implements the source notes' "agents lack context outside documentation"
concern by testing docs from a zero-context agent's perspective.

### F5 — "Docs as tests" / "docs that never lie" is the unifying principle

Across all four sub-topics, the unifying principle is **docs-as-tests**: code
examples and claims in the docs are validated so they "never lie to the reader"
([Docs-as-Tests: Validating Your Code Examples](https://daily.jovis.ai/technical-writing/docs-as-tests-validating-your-code-examples-so-they-never-lie-to-the-reader/)).
This is the exact framing the suite already uses in its blind-greens gate
(`*-greens.md` scenarios derived from docs only) and its proofreader gate. The
CI tooling claim is essentially asking the suite to *automate* what its manual
gates already do.

## Suite Application

The source notes' CI-tooling claim maps cleanly onto the Auspicion Suite's
existing gate topology. The suite already has the *right structure*; the
research says the missing piece is *automation* of the manual gates.

- **Trio gate (npm test / typecheck / build).** This is the natural home for
  the *deterministic* half of the claim. Add a **docs lint stage** to the trio:
  markdownlint for structural/formatting rules and Vale (or proselint) for tone
  and terminology consistency across `docs/`. Because the suite's specs are
  Markdown in `docs/specs/*.md`, a markdownlint pass is a low-cost, high-value
  addition that catches formatting drift before the proofreader gate. The trio
  gate should also run a **spec-contract check** that verifies every
  `docs/specs/*.md` cross-reference and section number resolves (a cheap,
  deterministic accuracy check).

- **Proofreader gate.** The proofreader already audits docs against code+specs
  and fixes staleness (spec refs, section numbers, claims vs behavior,
  version/test-count staleness). The research says this gate should be
  *augmented* with the deterministic linters (F2) so the proofreader's human/LLM
  attention is spent on semantic accuracy rather than mechanical formatting.
  Tone linting (Vale) belongs here as a pre-filter.

- **Documentation-review gate.** This gate reconciles the unit's spec +
  `*-greens.md` + active trackers against the actual build. The research's
  **API-contract accuracy verification** (F3) is the automation this gate needs:
  for any tool with an HTTP boundary (Incanter, Astral) or an MCP surface, a
  contract check should verify the documented endpoints/MCP tools against the
  live build. This is the strongest, most actionable MUST from the research.

- **Compile-horizon-review spec format.** The suite's spec format already
  captures the contract shape (status / what the proposal asks / feasibility
  verdict / gaps + costs-benefits, plus every method/API signature, return
  shape, throw pattern, and fail-state). This is precisely the input an
  API-contract verifier needs. The research recommends the suite *keep* this
  format and add a machine-readable contract artifact (e.g., an OpenAPI or
  JSON-schema fragment per spec) so the contract check can be automated rather
  than manual.

- **Blind-greens + live-scenario gates.** The "test with LLM" refinement (F4)
  is the LLM-powered extension of these existing gates. The suite already runs
  `*-greens.md` scenarios from docs only; the research says to add an
  **LLM doc-accuracy pass** that runs a zero-context agent against the docs and
  verifies the claims hold — directly implementing the source notes' "agents
  lack context outside documentation" concern.

## Recommendation

**Recommendation tier: MUST** (for the deterministic linting + API-contract
verification halves) **with SHOULD** (for the LLM-based doc-testing half).

The source notes' CI-tooling claim is well-grounded and directly actionable
for the suite. The suite already has the gate structure; the research says the
missing piece is automation. Concretely:

- **MUST — add a docs-lint stage to the trio gate.** markdownlint (structural)
  + Vale or proselint (tone/terminology) over `docs/`, plus a spec
  cross-reference/section-number resolution check. Cheap, deterministic, and
  it pre-filters the proofreader gate.
- **MUST — add API-contract accuracy verification to the documentation-review
  gate.** For tools with HTTP/MCP boundaries, verify the documented contract
  against the live build (SpecShield / Redocly / MockServer-style). This is the
  strongest, most actionable part of the claim.
- **SHOULD — add an LLM doc-accuracy pass to the blind-greens/live-scenario
  gates.** Run a zero-context agent against the docs and verify claims hold
  (LangChain-style "docs test themselves"). This implements the "test with LLM"
  refinement and the "agents lack context" concern.
- **NICE — keep the compile-horizon-review spec format** and add a
  machine-readable contract fragment per spec so contract verification can be
  automated.
- **PARKED —** a full docs-as-code publish platform (llms.txt/MCP reachability,
  usage analytics) is a separate concern from CI tooling and is already
  partially covered by the suite's MCP-GUI parity constraint (D4).

## Sources

- https://vale.sh/
- https://docs.vale.sh/
- https://github.com/vale-cli/vale
- https://www.github.com/amperser/proselint
- https://docs.gitlab.com/development/documentation/testing/vale/
- https://github.com/marketplace/actions/markdownlint-cli2-action
- https://github.com/DavidAnson/markdownlint-cli2/blob/d86fbe5cd8e0c85531ea470fb91cf0feb3062ff3/README.md
- https://github.com/DavidAnson/markdownlint/blob/master/README.md
- https://dmarcoux.com/posts/ci-with-markdownlint/
- https://github.com/specshield-io/specshield-cli
- https://www.npmjs.com/package/@redocly/cli
- https://www.mock-server.com/mock_server/ai_verification.html
- https://www.apideck.com/blog/openapi-testing
- https://qaskills.sh/blog/openapi-3-1-contract-testing-guide-2026
- https://github.com/studio-design/openapi-contract-testing
- https://www.langchain.com/blog/our-docs-test-themselves
- https://github.com/rjmurillo/ai-agents/blob/main/src/copilot-cli/skills/doc-accuracy/SKILL.md
- https://github.com/microsoft/apm/blob/main/.agents/skills/docs-grounding-verifier/SKILL.md
- https://geodocs.dev/ai-agents/agent-ready-documentation-checklist
- https://github.com/whykusanagi/zero-context-validation
- https://dev.to/ekline/docs-as-code-the-complete-cicd-workflow-from-git-to-production-89b
- https://unmarkdown.com/blog/docs-as-code-2026
- https://kindatechnical.com/software-engineering/documentation-as-code.html
- https://daily.jovis.ai/technical-writing/docs-as-tests-validating-your-code-examples-so-they-never-lie-to-the-reader/
