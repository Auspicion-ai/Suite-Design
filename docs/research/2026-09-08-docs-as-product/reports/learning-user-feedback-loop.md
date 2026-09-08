# Learning and User Feedback Loop — Research Report

**reportId:** learning-user-feedback-loop
**date:** 2026-09-08
**source notes:** `/media/ryanr/Boot/Tech Talks/Commit Your Code/Why We Should View Docs as a Product.md`
**suite context read:** `docs/defects.md`, `docs/HANDOFF.md`, `docs/next-steps.md`

## Angle

Research the notes' **"Learning and user feedback"** claim: track usage and
outcomes, what is searched / found / not found, capture feedback and ship it,
credit the community, attribution in changelogs, and a maintenance roadmap.
Web-grounded on documentation analytics, feedback loops, and community
attribution in changelogs. Apply to the Auspicion Suite: how this maps to the
defect catalogue (`docs/defects.md`, `docs/HANDOFF.md`), the archival loop, and
the documentation-review gate.

## Findings

The source notes' "Learning and user feedback" section is a compact statement
of a well-established discipline: **documentation is a product with a
feedback loop, not a static artifact.** The web-grounded evidence below
confirms each sub-claim and adds concrete mechanisms.

### F1 — Track usage and outcomes (documentation analytics)

Documentation platforms treat analytics as a first-class product surface.
Mintlify ships an analytics dashboard for page views, search, and feedback
([Mintlify analytics](https://mintlify.mintlify.dev/docs/optimize/analytics));
Document360 exposes search analytics (top queries, no-result queries, click
rates) ([Document360 search analytics](https://docs.document360.com/help/docs/analytics-search)).
The **Five Signals
Framework** (Docsio) is the most useful synthesis: it names the five signals a
docs team should instrument — search, feedback, engagement, conversion, and
support — and argues that analytics must be tied to *outcomes* (did the reader
succeed?) rather than vanity page views ([Docsio Five Signals](https://docsio.co/blog/documentation-analytics)).
This directly supports the notes' "track usage and outcomes": usage is the raw
signal; outcomes are the success measure.

### F2 — What is searched / found / not found (search analytics as a gap detector)

The "what is not being found" claim is the highest-leverage, most actionable
part of the loop. **No-result searches are a direct, self-reporting
documentation gap.** HelpDocs explicitly frames fixing no-result searches as a
core maintenance task ([HelpDocs no-result searches](https://www.helpdocs.io/learn/no-result-searches/));
and Moonpool's analysis shows that internal search queries reveal exactly what
documentation is missing ([Moonpool internal search queries](https://moonpool.ai/resources/blog/knowledge-management/internal-search-queries-reveal-documentation-gaps)).
The pattern: **a query that returns zero results (or a high click-through to a
"not found" page) is a bug report written by the user.** For an agent-facing
docs set, a no-result query is even more severe — an agent has no outside
context to recover, so it will act on the gap (the notes' "bad docs become bad
actions").

### F3 — Capture feedback and ship it (feedback loops)

Feedback must be captured *at the point of friction* and routed into the
product backlog. PushFeedback's guide covers collecting and analyzing
documentation feedback end-to-end (widgets, triage, closing the loop)
([PushFeedback guide](https://pushfeedback.com/blog/complete-guide-documentation-feedback-collection-analysis));
Froala argues feedback widgets should feed product decisions, not just doc
edits ([Froala feedback widgets](https://froala.com/blog/general/strategic-documentation-feedback-widget-product-decisions/)).
The critical discipline is **"capture feedback and ship it"** — feedback that
is collected but never acted on is worse than no feedback, because it signals
to users that their input is ignored. The loop must be closed: every captured
item either becomes a doc fix, a spec change, a defect row, or an explicit
parked decision.

### F4 — Credit the community / attribution in changelogs

Community attribution is an established open-source norm. WordPress's
Contributor Attribution ("Props") handbook is the canonical reference for
crediting contributors in release notes and changelogs
([WordPress Props](https://make.wordpress.org/core/handbook/best-practices/contributor-attribution-props/)).
GitHub's own `gh-aw` project demonstrates **multi-tier, GitHub-native
attribution in changelogs** — a daily updater that links community
contributors to their merged work
([gh-aw PR #22140](https://github.com/github/gh-aw/pull/22140)).
The notes' "attribution in changelogs to validate the users" is exactly this:
attribution is a *validation* mechanism — it tells the contributor their
feedback/contribution was received, valued, and shipped. This is the
motivational core of the feedback loop.

### F5 — Maintenance roadmap

Docs decay without an owner and a cadence. Docsio's maintenance guide and
lifecycle model frame documentation as a continuously maintained product
([Docsio documentation maintenance](https://docsio.co/blog/documentation-maintenance),
[Docsio documentation lifecycle](https://docsio.co/blog/documentation-lifecycle));
Mintlify's maintenance guide covers keeping docs current as the product
changes ([Mintlify maintenance](https://www.mintlify.com/docs/guides/maintenance)).
The notes' "maintenance roadmap to keep tasks doable" is the anti-burnout
discipline: a backlog of doc tasks that is sized, prioritized, and scheduled so
the loop does not collapse under its own volume.

### F6 — Docs-as-product ownership (the frame that makes the loop work)

The whole "Learning and user feedback" section only functions if docs have an
**owner** who treats them as a product. The "Docs As Product" literature is
explicit: adopt a product mindset (personas, metrics, backlog, iteration) for
documentation ([Harshini Naidu, Docs As Product](https://naiduharshini428.medium.com/docs-as-product-a-comprehensive-study-on-adopting-product-mindset-in-documentation-22eb9ad40ceb));
and the AI era makes this a distinct discipline because agents consume docs
without outside context ([Cherryleaf, documentation product management in the AI era](https://www.cherryleaf.com/2025/10/documentation-product-management-why-the-ai-era-demands-a-new-discipline/)).
The notes' "Documentation must have an owner" is the prerequisite for every
other claim in the section.

### F7 — Agent reachability (the channel the feedback loop must instrument)

Because the notes emphasize that AI traffic now exceeds human traffic, the
feedback loop must also instrument the **agent** access path. `llms.txt` is
the emerging standard for making docs machine-discoverable
([llmstxt.org](https://llmstxt.org/),
[AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt)).
An agent that cannot find a page is the same "not found" signal as a human
zero-result search, but with worse consequences (the agent acts on the gap).
The suite's D4 (MCP-GUI parity) and the notes' "Make it reachable" (llms.txt,
MCP, markdown-copyable pages) are the same principle applied to the docs
themselves.

## Suite Application

The Auspicion Suite already has most of the *machinery* of a docs-as-product
feedback loop; what is missing is the *instrumentation* and the *closed-loop
routing* of user/agent feedback into the existing trackers. Mapping to the
three named surfaces:

### Defect catalogue (`docs/defects.md`, `docs/HANDOFF.md`)

The defect catalogue is the suite's natural **feedback sink**. A user or agent
"not found" signal, a confusing doc, or a behavior that contradicts a spec is
exactly the shape of a `GAP-<n>` row (observed symptom → reproduction →
suspected root cause → proposed fix shape). Today the catalogue is populated
by *internal* research passes (GAP-1..GAP-3 all originate from research, not
from user/agent feedback). The learning loop would add a **feedback intake
path**: a documented, low-friction way for a user or an agent to report a doc
gap, which lands as a candidate `GAP-<n>` row. The existing
`docs/HANDOFF.md` round structure (Round 1..Round 3) already provides the
"ship it" mechanism — each round is a changelog-visible handoff. **Attribution
in changelogs** maps cleanly: each HANDOFF round and each `docs/next-steps.md`
DONE row should credit the reporter/contributor who surfaced the gap, not just
the pass that recorded it.

### Archival loop

The archival loop (AGENTS.md item 2) is the suite's **maintenance roadmap**
mechanism: after every significant change, merge new info into core docs,
archive obsolete material to the gitignored `archive/`, and repoint
references. This is precisely the "maintenance roadmap to keep tasks doable"
discipline — it keeps the doc backlog from accumulating. The learning loop
adds a **feedback-driven trigger** to the archival loop: a user-reported gap
that is resolved should be archived with a record of *who reported it and
when*, so the loop is auditable and the contributor is credited. The
`archive/reviews/<date>-<unit>-doc-review.md` records already exist as the
pattern to extend.

### Documentation-review gate

The documentation-review gate (role_documentation_reviewer, gate 8) reconciles
a unit's spec + `*-greens.md` + active trackers against the actual build. This
is the suite's **"capture feedback and ship it"** enforcement point: it is the
gate that catches doc staleness *before* a pass is reported complete. The
learning loop would add a **feedback signal to the review gate's inputs** — the
reviewer should also check whether any open user/agent-reported gaps for that
unit were addressed, and whether the changelog/next-steps DONE row credits the
reporter. This turns the gate from a pure staleness check into a closed-loop
verification that feedback was actually shipped.

### Concrete recommendations for the suite

1. **Instrument the docs** — add search/feedback analytics to the suite's
   documentation surface (the notes' "Make it reachable" + F1/F2). For a
   local-first suite this is a self-hostable analytics option (consistent with
   D2 "if it can be local, it should be local").
2. **Add a feedback intake path** — a documented channel (issue template,
   MCP tool, or doc-page feedback widget) that lands user/agent-reported gaps
   as candidate `GAP-<n>` rows in `docs/defects.md`.
3. **Close the loop in the trackers** — every `GAP-<n>` row and every HANDOFF
   round records the reporter and the disposition; every `docs/next-steps.md`
   DONE row credits the contributor (F4 attribution).
4. **Extend the documentation-review gate** — the reviewer checks that open
   user/agent-reported gaps for the unit were addressed and that attribution
   is present, not just that docs match the build.
5. **Publish an `llms.txt`** for the suite's docs so agents can discover them
   (F7), and treat agent "not found" signals as first-class feedback.

## Recommendation

**Recommendation tier: MUST**

The "Learning and user feedback" section is not optional polish — it is the
mechanism that keeps the suite's docs (and therefore its agents) correct over
time. The suite already has the trackers and gates; the missing piece is the
**instrumentation and closed-loop routing** of feedback into them. Because
the suite's docs are consumed by agents that act on gaps (the notes' core
thesis), a doc gap is a *behavioral* defect, not just a cosmetic one. The
highest-value, lowest-cost first step is the **feedback intake path + closed
loop** (recommendations 2–4), which requires no new infrastructure and plugs
directly into the existing `docs/defects.md` / `docs/HANDOFF.md` / archival
loop / documentation-review gate. Instrumentation (recommendation 1) and
`llms.txt` (recommendation 5) are SHOULD-tier follow-ons that depend on the
suite's deployment surface.

## Sources

- https://docsio.co/blog/documentation-analytics
- https://docs.document360.com/help/docs/analytics-search
- https://mintlify.mintlify.dev/docs/optimize/analytics
- https://www.helpdocs.io/learn/no-result-searches/
- https://moonpool.ai/resources/blog/knowledge-management/internal-search-queries-reveal-documentation-gaps
- https://pushfeedback.com/blog/complete-guide-documentation-feedback-collection-analysis
- https://froala.com/blog/general/strategic-documentation-feedback-widget-product-decisions/
- https://make.wordpress.org/core/handbook/best-practices/contributor-attribution-props/
- https://github.com/github/gh-aw/pull/22140
- https://docsio.co/blog/documentation-maintenance
- https://docsio.co/blog/documentation-lifecycle
- https://www.mintlify.com/docs/guides/maintenance
- https://naiduharshini428.medium.com/docs-as-product-a-comprehensive-study-on-adopting-product-mindset-in-documentation-22eb9ad40ceb
- https://www.cherryleaf.com/2025/10/documentation-product-management-why-the-ai-era-demands-a-new-discipline/
- https://llmstxt.org/
- https://github.com/AnswerDotAI/llms-txt
