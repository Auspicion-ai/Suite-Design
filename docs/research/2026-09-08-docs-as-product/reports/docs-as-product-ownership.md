# Docs-as-Product Ownership Model

## Angle

**Docs-as-product ownership model** — the "documentation must have an owner"
model from the source notes: a Doc Product owner creates the infrastructure,
the agenting tooling, and the discovery/usability systems; Feature PMs and
Engineers own accuracy, initial drafts, and maintenance; and combined analytics
drive fixes for user-reported documentation gaps. Web-grounded against how
modern teams structure documentation ownership (docs-as-code, doc owners,
PM/eng ownership), then applied to the Auspicion Suite's AGENTS.md role model,
spec gate, and documentation-review gate.

---

## Findings

### 1. "Documentation must have an owner" is the consensus model, but the split varies

The source notes (Chris Nowicki) argue that docs are an afterthought, that
responsibility has shifted from technical writers to PMs and developers, and
that the reader base has shifted from humans to agents. The web-grounded
consensus agrees on the *ownership* principle but splits on *who* owns what.

- **A dedicated doc owner is the norm.** HappySupport's survey of SaaS
  companies finds that documentation ownership is a recurring pain point and
  that the most successful setups assign a named owner (or owner team) rather
  than leaving docs to drift. Bard Global frames ownership as the antidote to
  "losing important knowledge" — an unowned doc is a doc nobody updates.
- **The PM/eng split is the dominant structure.** Doc Holiday's analysis of
  splitting documentation responsibilities between engineering and product
  teams is the closest match to the notes' model: **engineers own technical
  accuracy and the code-adjacent truth; product/PM owns the user-facing
  narrative, discoverability, and the roadmap of what to document.** This maps
  directly onto the notes' "Feature PMs and Engineers own the accuracy of the
  documentation."
- **A governance layer sits above the split.** Docsio's "4-layer model for
  2026" and the State of Docs 2026 team-structure report both describe a
  layered ownership stack: a platform/infrastructure owner (the notes' "Doc
  Product owner"), a content owner per feature (the notes' Feature PM/Engineer),
  and a governance/standards layer that keeps the whole thing consistent. The
  notes' "Doc Product owner creates infrastructure + agenting tooling +
  discovery/usability systems" is precisely the platform layer of these models.

### 2. Docs-as-code is the enabling workflow, and it is a CI discipline, not a writing style

Docs-as-code treats documentation as source: versioned in git, reviewed in PRs,
built and published by CI, and linted/validated like code. This is the
mechanical substrate the notes' "CI tooling for doc publish" (tone linting,
accuracy verification for API contracts) depends on.

- Mintlify and ekline.io both describe docs-as-code as a workflow where docs
  live in the repo, go through the same review pipeline as code, and are
  validated by CI (link checks, tone linting, API-contract verification).
- The key insight for the suite: **docs-as-code makes the "owner" role
  enforceable** — a PR that changes a behavior without updating its spec is
  caught by the same gate that catches a PR without a test. This is exactly the
  suite's spec gate and documentation-review gate, generalized to a CI rule.
- Umaku frames docs-as-code as "the future of engineering" precisely because it
  folds documentation into the engineering loop rather than treating it as a
  separate, post-hoc deliverable.

### 3. The reader is now an agent, and reachability is a first-class requirement

The notes' central claim — "AI traffic is now greater than human traffic" and
"bad docs become bad actions" because agents lack outside context — is
web-grounded by the llms.txt movement and the MCP-for-docs ecosystem.

- **llms.txt is the canonical reachability standard.** llmstxt.org and the
  AnswerDotAI/llms-txt spec define a machine-readable index (and `llms-full.txt`
  for the full corpus) that agents use to discover and load documentation. The
  notes' "Sole Source of Truth / access paths: llm.txt, llms-full.txt" is
  literally this standard.
- **MCP is the second reachability surface.** langchain-ai/mcpdoc and ReadMe's
  AI-discoverability guidance both treat exposing docs through MCP (and
  structured, agent-readable formats) as a requirement, not an option. This
  aligns with the suite's D4 MCP-GUI parity constraint.
- **The consequence for accuracy is severe.** Because an agent reads only the
  docs and has no preexisting system context, a stale or ambiguous doc becomes
  a wrong action. This raises the bar on the "truth owner" role: accuracy is
  not a nicety, it is a correctness requirement for the agent loop.

### 4. Analytics and user-reported gaps are the feedback loop that keeps docs alive

The notes' "Combined: analytics used to maintain the code and update for
user-reported documentation gaps" is the least-common practice and the most
underbuilt. The web sources confirm both halves of the loop.

- **Usage analytics** (what is searched, what is found, what is not found) are
  the discovery half. Inkeep's content-gaps analytics and Mintlify's
  improving-docs guide both track search queries and "not found" events to
  surface documentation holes.
- **User-reported gaps** are the feedback half. PushFeedback's guide to
  documentation feedback and Froala's feedback-widget strategy both treat
  in-doc feedback (thumbs, "this is wrong", gap reports) as a product signal
  that should feed a maintenance roadmap — the notes' "capture feedback and
  ship it, credit the community, attribution in changelogs."
- **The gap is the ownership handoff.** Analytics identify *where* docs fail;
  the owner model decides *who* fixes them. Without the owner, analytics
  produce findings that nobody owns — the exact failure the notes warn about.

### 5. Diátaxis and governance give the "what to document" structure

Diátaxis (the four-quadrant framework: tutorials, how-to guides, reference,
explanation) is the dominant content-structure model and pairs naturally with
the ownership split: reference and how-to are engineer-owned (accuracy), while
tutorials and explanation are PM/UX-owned (narrative). GitLab's technical
writing handbook is a concrete, large-scale example of a named doc-owner team
with defined responsibilities and a review process.

---

## Suite Application

The Auspicion Suite's AGENTS.md already implements a large fraction of the
docs-as-product ownership model — the mapping is unusually direct. The gaps are
the infrastructure/discovery/analytics layer the notes assign to the "Doc
Product owner."

### Mapping to the AGENTS.md role model

| Notes' role | Suite role | Status |
| --- | --- | --- |
| **Doc Product owner** (infrastructure, agenting tooling, discovery/usability) | **Architect** (owns decisions, makes design calls) + the top-level repo itself (the coordination point that owns `docs/specs/*.md` contracts) | **PARTIAL** — the Architect owns the *contracts* and *decisions*, but there is no explicit owner of the *discovery/usability systems* (llms.txt, MCP doc surface, search) or the *agenting tooling* for doc consistency. |
| **Feature PMs / Engineers own accuracy + initial drafts + maintenance** | **SpecWriter** (writes `docs/specs/*.md` contracts), **Implementer** (least code to green), **Proofreader** (fixes doc/spec/version/test-count staleness) | **STRONG** — accuracy and maintenance are already role-owned and gated. |
| **Combined analytics for user-reported gaps** | **Documentation reviewer** (reconciles spec + greens + trackers against the actual build) | **PARTIAL** — the doc-review gate reconciles *internal* staleness, but there is no *external* analytics/feedback loop (search analytics, user-reported gaps) feeding the trackers. |
| **CI tooling for doc publish** (tone linting, accuracy verification) | **Trio gate** (npm test / typecheck / build) + **blind-test writer** + **live-scenario runner** | **PARTIAL** — the trio validates *code*; there is no CI step that lints *docs* or verifies that a spec's API contract matches the code's actual signatures. |
| **Reachability** (llms.txt, MCP, copy-as-markdown) | **D4 MCP-GUI parity** + the `provident-graph/1` push contract | **PARTIAL** — D4 guarantees MCP *feature* parity, but there is no `llms.txt`/`llms-full.txt` index and no agent-readable doc surface defined for the suite's own docs. |

### Mapping to the spec gate and documentation-review gate

- **Spec gate (gate 2).** The notes' "Feature PMs and Engineers own the
  accuracy of the documentation" is already enforced by the spec gate: a code
  task is only delegable once its `docs/specs/*.md` contract exists and the
  reviewer loop returned empty. This is the suite's concrete instantiation of
  "docs must have an owner" — the spec is the owned, gated truth. **Gap:** the
  gate verifies the spec *exists* and *passed review*, but nothing verifies the
  spec's API signatures match the *implemented* code (the notes' "accuracy
  verification for API contracts"). A CI doc-lint step would close this.
- **Documentation-review gate (gate 8).** The notes' "maintenance of product
  changes" is enforced by the doc-review gate, which reconciles the unit's spec
  + `*-greens.md` + active trackers against the actual build and fixes stale
  entries in the same pass. This is the suite's maintenance loop. **Gap:** it is
  *internal* (spec vs build); the notes' *external* loop (user-reported gaps,
  search analytics) has no owner or tracker in the suite.

### Concrete recommendations for the suite

1. **Add a "Doc Product owner" responsibility to the Architect role** (or a
   named sub-role): owns the discovery/usability systems (llms.txt index, MCP
   doc surface, search) and the agenting tooling for doc consistency. This is
   the single largest gap — the notes' platform layer has no explicit owner.
2. **Add a CI doc-lint step to the trio gate** (or as a fourth check): tone
   linting + API-contract accuracy verification (spec signatures vs implemented
   signatures). This operationalizes the notes' "CI tooling for doc publish."
3. **Add an `llms.txt`/`llms-full.txt` index** for the suite's own docs, and
   define the agent-readable doc surface (MCP doc tools) consistent with D4.
   This is the notes' "make it reachable" and "sole source of truth."
4. **Add an external feedback/analytics loop** to the documentation-review
   gate: a tracker (or a `docs/defects.md` row type) for user-reported gaps and
   search "not found" events, owned by the doc-review role, feeding the
   maintenance roadmap. This is the notes' "combined analytics."
5. **Keep the existing role split** (SpecWriter/Implementer/Proofreader own
   accuracy; Architect owns decisions) — it already matches the PM/eng ownership
   model and should not be reworked.

---

## Recommendation

**Tier: SHOULD** (adopt the missing platform/feedback pieces; keep the existing
role split).

The suite's AGENTS.md already implements the *core* of the docs-as-product
ownership model — the spec gate and documentation-review gate are a strong,
role-owned instantiation of "docs must have an owner," and the Architect/
SpecWriter/Implementer/Proofreader split matches the PM/eng ownership consensus.
The web-grounded model adds four concrete, low-cost pieces the suite lacks, all
in the notes' "Doc Product owner" and "combined analytics" buckets:

- **MUST** (within the SHOULD tier): add a CI doc-lint/accuracy-verification
  step to the trio gate, and add an `llms.txt`/`llms-full.txt` index for the
  suite's own docs. These are the notes' "CI tooling for doc publish" and
  "make it reachable," and they are cheap to add to an already-gated pipeline.
- **SHOULD**: assign the "Doc Product owner" responsibility (infrastructure,
  agenting tooling, discovery/usability) to the Architect role or a named
  sub-role, and add an external user-reported-gap/analytics loop to the
  documentation-review gate.
- **NICE**: adopt Diátaxis as the content-structure convention for the suite's
  docs, and add attribution-in-changelog for community-reported doc fixes.
- **PARKED**: a full docs-analytics product (search telemetry, "not found"
  dashboards) — valuable but premature while the suite's tools are still IN
  DEVELOPMENT/PLANNED; revisit when Astral (the wiki host) and Astrographer
  (the doc store) ship.
- **DISCARD**: none — the model is directly applicable and the suite already
  aligns with it.

---

## Sources

- [Who Owns Documentation in a SaaS Company? | HappySupport](https://www.happysupport.ai/en/blog/who-owns-documentation-saas-company)
- [Docs as Code for Engineering Teams | ekline.io](https://ekline.io/blog/docs-as-code-engineering-teams)
- [Splitting Documentation Responsibilities Between Engineering and Product Teams | Doc Holiday](https://doc.holiday/blog/splitting-documentation-responsibilities-engineering-product)
- [Documentation Governance: The 4-Layer Model for 2026 | Docsio](https://docsio.co/blog/documentation-governance)
- [Documentation-as-Code: The Future of Engineering | Umaku](https://umaku.ai/resources/documentation-as-code-the-future-of-engineering)
- [Documentation Ownership: Stop Losing Important Knowledge | Bard Global](https://bardglobal.com/documentation-ownership/)
- [mcpdoc — expose docs via MCP | langchain-ai](https://github.com/langchain-ai/mcpdoc)
- [Diátaxis documentation framework](https://www.diataxis.fr/)
- [State of Docs 2026 — Docs team structure](https://www.stateofdocs.com/2026/docs-team-structure)
- [Technical Writing | The GitLab Handbook](https://handbook.gitlab.com/handbook/product/ux/technical-writing/)
- [The /llms.txt file | llmstxt.org](https://llmstxt.org/)
- [llms.txt format: complete spec reference | llmtxt.info](https://llmtxt.info/llms-txt-format/)
- [The complete guide to collecting and analyzing documentation feedback | PushFeedback](https://pushfeedback.com/blog/complete-guide-documentation-feedback-collection-analysis)
- [Content & Feature Gaps | Inkeep](https://docs.inkeep.com/cloud/analytics/content-gaps)
- [What is docs-as-code? | Mintlify](https://www.mintlify.com/library/what-is-docs-as-code)
- [AI discoverability | ReadMe](https://docs.readme.com/main/docs/ai-discoverability)
