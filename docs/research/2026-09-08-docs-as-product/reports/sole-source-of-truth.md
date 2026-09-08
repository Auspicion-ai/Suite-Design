# Sole Source of Truth / Canonical Documentation

**Angle:** Research the notes' "Sole Source of Truth" claim: canonical
documentation, access paths `llms.txt` and `llms-full.txt`. Web-grounded:
single-source-of-truth documentation, canonical docs, `llms.txt` /
`llms-full.txt`. Apply to the Auspicion Suite: how this maps to Astrographer's
single-source-of-truth fact model (`docs/specs/astrographer.md` §4.2,
cross-link/embed consistency), and the suite's `docs/specs/*.md` as canonical
contracts.

---

## Findings

### F1 — The "Sole Source of Truth" claim is a real, named practice (SSOT)

The notes' "Sole Source of Truth" is the established **SSOT (Single Source of
Truth)** documentation practice. SSOT means a fact is defined once in one
canonical location and referenced (not duplicated) everywhere it is needed;
duplication is the root cause of drift and stale content. Best-practice
sources define SSOT as the discipline of keeping one authoritative version of
each piece of information and reusing it across all outputs, with content
reuse and componentized authoring as the enabling mechanisms
([Docsie](https://www.docsie.io/blog/glossary/single-source-of-truth-ssot/),
[Paligo](https://paligo.net/blog/content-reuse/what-is-single-source-of-truth-ssot/)).
Consolidating documentation into a single source of truth is a documented
engineering-team goal precisely because it removes the "which doc is right?"
problem ([Falconer](https://falconer.com/guides/consolidate-documentation/)).

### F2 — `llms.txt` / `llms-full.txt` are the machine access paths to that truth

The notes name `llms.txt` and `llms-full.txt` as the access paths. These are
the emerging **agent-facing documentation entry points**: a small
`llms.txt` file at a site root that lists the most important markdown pages
for an LLM to read, plus a `llms-full.txt` that concatenates the full content
for agents that can ingest a large context. The format is specified by the
AnswerDotAI/llms-txt project and the llmstxt.org reference
([llmstxt.org](https://llmstxt.org/index.html),
[llmstxt.org v2](https://llmstxt.org/?featured_on=pythonbytes),
[AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt),
[llmtxt.info spec](https://llmtxt.info/llms-txt-format/)). The two-file split
is deliberate: `llms.txt` is a curated index (small, fast, cheap to read),
while `llms-full.txt` is the full canonical corpus for agents that can afford
the context — matching the notes' pairing of a discovery path and a full
canonical path.

### F3 — Agents read only the docs; the docs ARE the product surface

The notes' core claim — "agents lack context outside documentation, amplifying
errors from poor documentation" — is corroborated by current practice. Docs
are now read by a **dual audience**: humans (search, research) and agents
(read → act). Because agents have no pre-existing system context, they act
directly on what the docs say, so bad docs become bad actions. This is the
"docs as a product" framing: documentation is the SDK / the interface an agent
consumes, and it must be treated as a first-class product with an owner, not
an afterthought
([tianpan.co](https://tianpan.co/blog/2026-04-27-docs-for-agents-vs-humans-dual-audience),
[Doccupine](https://doccupine.com/blog/documentation-is-the-new-sdk),
[Cogitatorium](http://cogito.susnjar.net/blog/documentation-product)).

### F4 — Adoption is real but still maturing; quality of the index matters

`llms.txt` adoption is measurable but uneven. A 137K-site study found that
**97% of `llms.txt` files are never read** — most are empty, malformed, or
point at non-existent pages, so the mere presence of the file is not enough;
the index must be accurate and maintained
([Ahrefs study](https://ahrefs.com/blog/llmstxt-study/),
[Ahrefs explainer](https://ahrefs.com/blog/what-is-llms-txt/)). The 2026 state
report frames `llms.txt` as an emerging standard whose value depends on
curation and freshness, not just existence
([Presenc AI](https://presenc.ai/research/state-of-llms-txt-2026),
[llmtxt.info adoption](https://llmtxt.info/llms-txt-adoption/)). The practical
takeaway: a canonical doc set is only as good as the discipline that keeps the
index and the referenced pages in sync.

### F5 — Canonical docs need an owner, CI validation, and feedback loops

The notes' "Docs as Product" section (owner, CI tooling, feedback) aligns with
the docs-as-code and docs-as-product movements. Canonical documentation
requires: (a) a named owner responsible for accuracy; (b) CI validation
(linting, contract/API accuracy checks) so the canonical docs cannot drift from
the code; and (c) usage/feedback loops to catch what agents and humans cannot
find. Splitting responsibilities between engineering (accuracy) and product
(discovery/experience) is a documented pattern
([ekline.io](https://ekline.io/blog/docs-as-code-engineering-teams),
[Doc Holiday](https://doc.holiday/blog/splitting-documentation-responsibilities-engineering-product)).

---

## Suite Application

### A1 — Astrographer's fact model IS an SSOT mechanism (and it is the right shape)

`docs/specs/astrographer.md` §4.2 is a direct, principled implementation of
the SSOT idea at the **data level**: a `fact` node holds the canonical `value`
(the single source of truth), and `reference` nodes point at it in two modes —
`link` (live resolution, no stored copy) and `embed` (a snapshot that must be
re-synced). The core invariant (§4.2.3) — "a fact's canonical value is the
single source of truth; every embed that snapshots it must reflect the current
canonical value, and every link must resolve to a live, non-stale target" — is
exactly the SSOT guarantee the web sources describe, enforced mechanically
rather than by convention. The `STALE`/`BROKEN` states and the
`publishDocument` gate (§4.1.3, `UnresolvedReference`) are the enforcement
mechanism that prevents stale duplicated facts from being published. This is
the strongest possible mapping: the suite already treats "single source of
truth" as a first-class, enforced invariant, not a documentation aspiration.

### A2 — The suite's `docs/specs/*.md` are already canonical contracts

The suite's per-concern behavior contracts (`docs/specs/*.md`) are written in
the compile-horizon-review format and are explicitly "the contract the tool's
own repo must honor, and the source a TestWriter derives every state and
fail-state from" (`astrographer.md` §1). This is canonical documentation in
the SSOT sense: one authoritative contract per concern, referenced (not
duplicated) by the tool repos, with stable section numbers (§4.1.3, §4.2.3,
etc.) that other docs cross-reference. The suite already practices
single-sourcing at the documentation level — the gap is that these contracts
are not yet exposed through a machine access path.

### A3 — The missing piece: an `llms.txt` / `llms-full.txt` access path

The notes' "Sole Source of Truth" section pairs canonical docs with the access
paths `llms.txt` and `llms-full.txt`. The suite has the canonical docs
(`docs/specs/*.md`, `docs/architecture-overview.md`,
`docs/integration-matrix.md`, `docs/decisions.md`) but **no agent-facing
index**. Given D4 (MCP-GUI parity) and the suite's explicit goal of serving
AI/MCP-first users, an `llms.txt` at the repo root that indexes the canonical
specs, plus an `llms-full.txt` concatenation, is the natural completion of the
SSOT story. This is especially relevant because the suite's own agents (per
AGENTS.md) read `docs/specs/*.md` as their contract source — an `llms.txt`
would make that discovery path explicit and machine-addressable.

### A4 — The two-file split maps cleanly onto the suite's doc tiers

`llms.txt` (curated index) maps to the suite's top-level navigation docs
(`docs/architecture-overview.md`, `docs/decisions.md`, `docs/pending.md`,
`docs/next-steps.md`); `llms-full.txt` (full corpus) maps to the complete
`docs/specs/*.md` set. This mirrors the notes' pairing and gives agents a
cheap discovery path plus a full canonical corpus — exactly the F2 finding.

### A5 — SSOT discipline must extend to the index itself

F4's warning (97% of `llms.txt` files never read because they are stale or
malformed) applies directly: the suite's archival loop (AGENTS.md) already
repoints/removes references to archived files and keeps trackers in sync. An
`llms.txt` must be maintained by that same loop — regenerated or validated in
CI so the index never points at a moved or archived spec. The suite's existing
"never leave a citation pointing at a moved file" rule is the exact discipline
the web sources call for.

---

## Recommendation

**Tier: SHOULD**

The suite already implements the substance of the "Sole Source of Truth"
claim at both the data level (Astrographer §4.2 fact/embed/link model) and the
documentation level (`docs/specs/*.md` as canonical contracts). What is
missing is the **machine access path** the notes name. Adding an `llms.txt` /
`llms-full.txt` at the repo root, maintained by the existing archival loop and
validated in CI, is a low-cost, high-alignment completion of the SSOT story
that directly serves the suite's D4 AI/MCP-first users and its own agents.

**Concrete actions (if adopted):**
1. Add a root `llms.txt` indexing the canonical docs (`docs/architecture-overview.md`,
   `docs/decisions.md`, `docs/pending.md`, `docs/next-steps.md`, and the
   `docs/specs/*.md` set) with one-line descriptions.
2. Add a generated `llms-full.txt` concatenating the full `docs/specs/*.md`
   corpus (and the top-level overview) for agents that can ingest large context.
3. Fold `llms.txt`/`llms-full.txt` regeneration into the archival loop and CI
   so the index never points at a moved/archived file (F4's 97%-never-read
   failure mode).
4. Keep Astrographer's §4.2 SSOT invariant as the reference implementation of
   "single source of truth" and document it as such in the canonical docs.

**Not recommended now (PARKED):** a full docs-as-a-product analytics/feedback
platform (usage tracking, search analytics, community attribution) — valuable
but out of scope for the current DRAFT/IN-DEVELOPMENT phase; revisit when the
suite ships user-facing docs.

---

## Sources

- [llms.txt format: complete spec reference — llmtxt.info](https://llmtxt.info/llms-txt-format/)
- [The /llms.txt file — llmstxt.org](https://llmstxt.org/index.html)
- [The /llms.txt file, v2 — llmstxt.org](https://llmstxt.org/?featured_on=pythonbytes)
- [AnswerDotAI/llms-txt — GitHub](https://github.com/AnswerDotAI/llms-txt)
- [Add llms.txt — Vercel Academy](https://vercel.com/academy/agent-friendly-apis/add-llms-txt)
- [llms.txt adoption: who uses it — llmtxt.info](https://llmtxt.info/llms-txt-adoption/)
- [We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read — Ahrefs](https://ahrefs.com/blog/llmstxt-study/)
- [State of llms.txt 2026 — Presenc AI](https://presenc.ai/research/state-of-llms-txt-2026)
- [What Is llms.txt, and Should You Care About It? — Ahrefs](https://ahrefs.com/blog/what-is-llms-txt/)
- [How to consolidate documentation into one source of truth — Falconer](https://falconer.com/guides/consolidate-documentation/)
- [SSOT (Single Source of Truth): Definition & Best Practices — Docsie](https://www.docsie.io/blog/glossary/single-source-of-truth-ssot/)
- [What is Single Source of Truth (SSOT)? — Paligo](https://paligo.net/blog/content-reuse/what-is-single-source-of-truth-ssot/)
- [The Wiki Has a Second Tenant: Why Docs for AI Agents Are Different — tianpan.co](https://tianpan.co/blog/2026-04-27-docs-for-agents-vs-humans-dual-audience)
- [Documentation is the new SDK — Doccupine](https://doccupine.com/blog/documentation-is-the-new-sdk)
- [Docs as Code for Engineering Teams — ekline.io](https://ekline.io/blog/docs-as-code-engineering-teams)
- [Documentation Was the Problem. Now It May Be the Product. — Cogitatorium](http://cogito.susnjar.net/blog/documentation-product)
