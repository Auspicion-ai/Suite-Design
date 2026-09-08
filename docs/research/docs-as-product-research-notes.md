# Docs as a Product (Chris Nowicki) — Research Notes

**Topic:** Documentation-as-a-product — docs ownership, agent-first reachability (llms.txt / MCP / markdown-copyable pages), CI tooling for doc publish, sole source of truth, and learning/feedback loops
**Date:** 2026-09-08
**Status:** Research / reference notes (not a behavior contract)
**Scope:** General technique + Auspicion Suite application analysis, with **primary focus on Astrographer, Astral, and Zodiac**, and the **general development process** of the suite
**Source:** `/media/ryanr/Boot/Tech Talks/Commit Your Code/Why We Should View Docs as a Product.md` (local notes, 67 lines)

---

## 1. Source notes

| Item | Source |
| --- | --- |
| **Source notes (local file)** | `/media/ryanr/Boot/Tech Talks/Commit Your Code/Why We Should View Docs as a Product.md` |
| **Speaker / origin** | Chris Nowicki — "Why We Should View Docs as a Product" (Commit Your Code talk; session page: `commityourcode.com/sessions/documentation-in-the-age-of-ai-why-docs-are-a-product-kuteeiof80z1ega2nt`) |
| **Core thesis** | Docs are an afterthought in product design; responsibility has switched from technical writers to PMs and developers; use has switched from developers to **agents**. Agents lack context outside the documentation, amplifying errors from poor documentation. |
| **Who reads your docs?** | Humans and agents. Human loop: find pages as search → research if confusing. Agent loop: **find docs → read docs → act on docs**. |
| **AI traffic > human traffic** | Human traffic is now ~47%; Gitbook platforms ~48.2% human. |
| **Bad docs become bad actions** | Agents have no outside/preexisting context; they only read the docs, so bad docs become bad actions. |
| **Docs as Product — owner** | Documentation must have an owner. **Doc Product owner**: creates infrastructure, agenting tooling for engineers (specific agents/loops for documentation design + consistency), owns discovery/usability systems. **Feature PMs and Engineers**: own accuracy, run initial drafts, maintain product changes. **Combined**: analytics to maintain code + update for user-reported documentation gaps. |
| **Efficient Drafting** | HitL (human-in-the-loop) agent drafting: AI tools draft initial docs; truth owners review code. |
| **CI tooling for doc publish** | Tone linting, accuracy verification for API contracts and code-representation accuracy. Validation tools: linting. Refinement: start with user in mind, test with LLM. |
| **Make it reachable** | `llms.txt`, MCP, pages that can copy as markdown. |
| **Learning and user feedback** | Track usage and outcomes; what is searched / found / not found. Act on feedback: capture and ship it, credit the community, attribution in changelogs. Maintenance roadmap to keep tasks doable. |
| **Sole Source of Truth** | Canonical documentation; access paths `llm.txt`, `llms-full.txt`. |

**Origin / status.** The source is a terse set of personal notes (a talk summary), not a peer-reviewed paper. The techniques are a well-known documentation-product-management pattern (docs-as-code, agent-first docs, llms.txt/MCP reachability, SSOT). The notes are treated as **design guidance**, not a canonical spec; each technique is evaluated for Auspicion fit below.

---

## 1a. Web-grounded research (bulk-research run, 2026-09-08)

The source notes were run through the bulk-research workflow (P0→P7), producing **10 web-grounded research reports** under `docs/research/2026-09-08-docs-as-product/reports/` (each `.md` + `.json`, each citing 16–24 URLs). The reports corroborate and deepen the source techniques and add several findings that refine the recommendation tiers below. Key findings:

| Report | Key finding relevant to the suite |
| --- | --- |
| `docs-as-product-ownership` | "Docs must have an owner" is the consensus model; the PM/eng split (engineers own technical accuracy, PM owns narrative/discoverability) is dominant, with a governance/platform layer above it. Docs-as-code is the enabling CI discipline. **Gap:** the suite has no explicit Doc Product owner and no discovery/usability (llms.txt/MCP/search) ownership. |
| `agent-first-documentation` | The agent loop is **find → read → act**: `llms.txt` = find, MCP resources = read, MCP tools = act. llms.txt is a de-facto standard (not formal); an Ahrefs 137K-site study found ~97% of llms.txt files are never fetched (must be curated, not merely present). **Gap:** the suite has no `llms.txt`/`llms-full.txt` and no MCP *resources* surface (only tools). |
| `ci-tooling-doc-publish` | Docs-as-code CI is a staged pipeline (lint → build → verify → publish). Tone linting is mature (Vale/proselint/markdownlint). **API-contract accuracy verification is the strongest, most actionable half** (SpecShield, Redocly CLI, MockServer). LLM-based doc testing is emerging ("docs-as-tests"). **Gap:** the trio gate validates code but nothing validates the docs against the code. |
| `sole-source-of-truth` | SSOT = a fact defined once in one canonical location, referenced not duplicated. `llms.txt`/`llms-full.txt` are the agent-facing access paths. **Astrographer's §4.2 fact/embed/link model is already a principled SSOT mechanism at the data level**; the suite's `docs/specs/*.md` are already canonical contracts. **Gap:** the machine access path (llms.txt) is missing. |
| `learning-user-feedback-loop` | Documentation analytics is a first-class product surface; **no-result searches are a self-reporting documentation gap** (a bug report written by the user/agent). Feedback must be captured at the point of friction and routed into the backlog; community attribution in changelogs is an established open-source norm (WordPress "Props"). **Gap:** the suite's defect catalogue is the natural feedback sink but has no user/agent feedback instrumentation. |
| `efficient-drafting-hitl-agent-drafting` | "Model drafts, human signs" is the dominant validated pattern; **review quality, not generation quality, is the binding constraint** (reviewers must distrust AI output). Risk-tiered review scales HitL. **The suite already implements HitL drafting**: SpecWriter = "AI drafts", review gates = "human signs". |
| `astrographer-docs-as-product` | **Docs-as-product is Astrographer's core contract, not an add-on.** The §4.2 consistency invariant + publish gate is the mechanical SSOT enforcement; the MCP tool set (§4.5.1) is the agent surface; `getConsistencyReport` is a feedback surface. **MUST** tier. |
| `astral-docs-hosting-reachability` | Astral is the suite's public docs host; the "make it reachable" triad (llms.txt, MCP, markdown-copyable pages) maps directly onto its serving model. **Key enabler already in the suite:** Provident-SSR has a markdown-for-agents adapter. Serve `GET /llms.txt` + `GET /llms-full.txt` + `GET /<slug>.md`. **MUST** tier. |
| `zodiac-non-local-documentation-data` | Zodiac's only consumer is an agent (Astrographer/Solomon) — no human reading loop. **Freshness is the product**: the `STALE`/`REFRESHING` state machine + `stale: true` flag is the "bad docs become bad actions" mitigation made mechanical. Honor RFC 9309 (robots.txt); prefer registry APIs over HTML scraping. **MUST** tier. |
| `general-development-process` | The suite already implements docs-as-product *ownership* (archival loop, 5 active trackers, spec gate) more thoroughly than the notes prescribe; the gap is *tooling*. Four refinements: (1) a **doc-publish/CI gate** (lint + contract-accuracy over the docs), (2) a **canonical `llms.txt`/`llms-full.txt` access path**, (3) a **named docs-as-product owner**, (4) a **seeded doc feedback loop**. **SHOULD** tier. |

**Net refinement to the recommendation tiers (§5):** the web-grounded research confirms the MUST/SHOULD/PARKED split and adds precision:
- **Astrographer, Astral, Zodiac are all MUST** — docs-as-product is not a recommendation for them; it is their core contract (Astrographer = SSOT authoring, Astral = reachable hosting, Zodiac = fresh agent-only data). The concrete gaps are the agent-facing reachability surface (`llms.txt`/`llms-full.txt` + markdown-copyable pages + MCP resources) and the feedback/analytics loop.
- **The general dev process is SHOULD** — the suite already exceeds the ownership half; the additive refinements are a doc-publish/CI gate, a canonical access path, a named docs owner, and a seeded feedback loop.
- **The cross-cutting techniques (ownership, agent-first, CI tooling, SSOT, feedback, HitL drafting) are SHOULD** — they validate the existing gates and add tooling/reachability, not structural change.
- **PARKED:** full docs-as-code CI pipeline (tone linting + API-contract verification) and per-tool analytics/community-attribution changelogs — valuable but gated on tool implementation.
- **DISCARD:** none — no source principle conflicts with the suite's process or D1–D4.

---

## 2. Summary of the source techniques

1. **Docs are a product, not an afterthought.** Responsibility for docs has shifted from technical writers to PMs and developers; docs must be treated as a product with an owner, infrastructure, and a maintenance roadmap.
2. **The reader is now an agent.** AI traffic exceeds human traffic (~47% human; Gitbook ~48.2%). The agent loop is **find → read → act**; agents lack outside context, so bad docs become bad actions.
3. **Docs must have an owner.** A **Doc Product owner** (infrastructure, agenting tooling, discovery/usability systems) + **Feature PMs/Engineers** (accuracy, initial drafts, maintenance) + **combined analytics** for user-reported gaps.
4. **Efficient drafting (HitL).** AI tools draft initial docs; truth owners review code. Human-in-the-loop drafting.
5. **CI tooling for doc publish.** Tone linting, accuracy verification for API contracts and code-representation accuracy; validation tools (linting); refinement (start with user in mind, test with LLM).
6. **Make it reachable.** `llms.txt`, MCP, and pages that can copy as markdown.
7. **Learning and user feedback.** Track usage/outcomes (what is searched/found/not found); capture feedback and ship it; credit the community; attribution in changelogs; a maintenance roadmap.
8. **Sole source of truth.** Canonical documentation with access paths `llm.txt` / `llms-full.txt`.

---

## 3. Per-tool application analysis

### 3.1 Astrographer — docs-as-product is its core (MUST)

**Current contract.** `docs/specs/astrographer.md` pins Astrographer as the suite's documentation/wiki app: a Graphical RAG engine + document store/wiki whose defining feature is cross-link/data-embed consistency and a single source of truth for facts (§4.2). Documents are Provident graphs; `fact` nodes hold canonical values; `embed`/`link` nodes reference them; the publish gate (`UnresolvedReference` on `BROKEN`/`STALE`) enforces consistency (§4.1.3, §4.2.3).

**How the notes map onto it.** Docs-as-product is not an add-on for Astrographer — it is the product's own contract:

- **Sole source of truth = the §4.2 fact/embed/link model.** A `fact` node's canonical `value` is the single source of truth; every `embed` snapshot and `link` must stay consistent with it (§4.2.3). The publish gate is the mechanical enforcement that guarantees published documentation is consistent. This is the notes' "Sole Source of Truth" made mechanical.
- **Agent-first reachability = the MCP tool set (§4.5.1) + the Astral-published wiki (edge #2).** The MCP surface is the agent-facing "act" layer; the Astral-published wiki should expose `llms.txt`/`llms-full.txt` and markdown-copyable pages so agents can "find" and "read" the corpus. D4 parity already implements "make it reachable."
- **Feedback loop = `getConsistencyReport` (§4.2.3).** The consistency report surfaces every `BROKEN`/`STALE` reference — a machine-readable "what is not consistent" signal that can drive the maintenance roadmap. Search/RAG analytics can reveal what agents fail to find.
- **Bad docs become bad actions = the RAG surface (§4.3).** Agents retrieve docs through `ragQuery`/`ragStream`; graph quality and fact consistency directly determine agent action quality. The `source` union (`local`/`incanter`/`zodiac`) means the SSOT invariant must hold across all stores so an agent never receives a stale or contradictory fact.

**Recommendation (MUST):** (1) keep the consistency invariant + publish gate non-negotiable; (2) expose an agent-first reachability surface on the Astral-published wiki (`llms.txt`/`llms-full.txt`); (3) keep the MCP tool set as the agent surface and reconcile it suite-wide (F2); (4) SHOULD — wire `getConsistencyReport` into a maintenance roadmap; (5) SHOULD — add search/RAG analytics for what agents fail to find; (6) SHOULD — document the docs-as-product contract in Astrographer's own spec; (7) NICE — markdown-copyable rendering of Provident graphs; (8) PARKED — full docs-as-code CI pipeline.

### 3.2 Astral — documentation hosting + reachability (MUST)

**Current contract.** `docs/specs/astral.md` pins Astral as the suite's locally-runnable webhost: it receives Provident-graph pushes from Astrographer (edge #2) and serves them to an internal network. PUBLISHED units are served at `GET /<slug>` (§4.1). It has a PROVISIONAL MCP surface (§4.5) and is built on Provident-SSR (Layer 1).

**How the notes map onto it.** Astral is the suite's public docs host, so the "make it reachable" triad (llms.txt, MCP, markdown-copyable pages) maps directly onto its serving model:

- **`llms.txt`/`llms-full.txt` as a first-class serving artifact (MUST).** Serve `GET /llms.txt` (an index of PUBLISHED units as markdown links with one-line descriptions) and `GET /llms-full.txt` (the concatenated full markdown) at the site root. This is the notes' "sole source of truth" access path. It is a *serving* concern, not SEO — it should be part of the minimal serving contract, not parked under the DEFERRED SEO item (`astral-mvp-design.md` §8.2). Because it is derived from PUBLISHED units, it is automatically consistent with the 4-state machine.
- **Markdown-copyable pages via the existing Provident-SSR markdown adapter (MUST).** Provident-SSR already has "server-side HTML **and markdown (for agent use)** adapters" (`docs/architecture-overview.md` §4.1). Serve each PUBLISHED unit as clean markdown at a stable URL (e.g. `GET /<slug>.md` or `?format=markdown`). This is the highest-leverage reachability addition and is cheap (the adapter exists).
- **MCP surface returns hosted content in agent-consumable form (SHOULD).** Ensure `astral_get_unit` returns the markdown rendering, or add a read-only `astral_get_unit_markdown` tool. This is D4 parity: the markdown page is the GUI form, the MCP tool is the agent form. Reconcile at implementation (MCP surface is PROVISIONAL).
- **Reachability partially substitutes for the DEFERRED Solomon search (NICE).** For agents specifically, llms.txt + MCP + markdown pages partially fill the discovery gap Solomon would provide for humans. Worth noting in the Solomon deferral rationale.
- **Docs-as-product feedback loop is PARKED** (analytics is DEFERRED in the minimal pass). When analytics lands, include agent-reachability signals (llms.txt fetches, markdown-page fetches, MCP read calls).

**Net:** Astral is already well-positioned to satisfy the "make it reachable" triad because (a) it is built on Provident-SSR, which already has a markdown-for-agents adapter, and (b) it already has a provisional MCP surface. The gap is not new infrastructure — it is exposing the existing markdown rendering as a first-class serving artifact and ensuring the MCP surface returns that same content.

### 3.3 Zodiac — non-local documentation data (MUST)

**Current contract.** `docs/specs/zodiac.md` pins Zodiac as the suite's backend/remote RAG companion: it crawls the web for non-local information (dependency packages, current web data), pre-graphs and vector-embeds it, and replies to Astrographer queries (§4.2, §4.3). It has a PROVISIONAL MCP surface (§4.5) and a RAG store state machine (`EMPTY`/`READY`/`STALE`/`REFRESHING`, §4.2).

**How the notes map onto it.** Docs-as-product applies to Zodiac in **two directions**: (1) the **crawled data itself becomes a documentation product** (web-crawled docs, dependency-package docs, RAG over external docs must be treated as a product with freshness, accuracy, and agent reachability); and (2) **Zodiac's own docs must be agent-reachable** (llms.txt, MCP).

- **Freshness is the product (MUST).** Zodiac's only consumer is an agent (Astrographer, and via Solomon, other instances) — there is no human reading loop to catch a bad crawl. The `STALE`/`REFRESHING` state machine (§4.2), the refresh re-trigger (§4.1.2), and the `stale: true` flag (§4.3.2, §6.11) are the mechanical guarantee that Zodiac never silently feeds an agent stale data. This is the "bad docs become bad actions" mitigation made mechanical.
- **Agent-first reachability on Zodiac's own docs (MUST).** Zodiac's own documentation (its API, its MCP surface, its RAG store schema) should expose `llms.txt`/`llms-full.txt` so agents can discover and use the service. The PROVISIONAL MCP surface (§4.5) is the agent-facing layer.
- **Honor the Robots Exclusion Protocol (RFC 9309) (MUST).** The spec already pins the blocked-crawler fail-state (§6.1, FS-1). Compliance is also a data-quality concern: a crawler that ignores robots.txt risks being blocked, degrading the RAG store's coverage. Keep crawler auth GUI-only (§4.5).
- **Prefer registry APIs over HTML scraping for dependency-package docs (SHOULD).** Package registries (e.g. the npm registry API) expose package metadata and READMEs as structured JSON. The pre-graphing step (§4.2) should normalize this structured data rather than parse arbitrary HTML.
- **Make crawled data consumable as markdown (SHOULD).** Ensure the RAG store can return a clean, self-contained markdown document so an agent can act on it directly.
- **Add freshness/usage analytics (SHOULD).** Track what is queried/found/returned-stale/not-found across the query-reply surface (§4.3), and feed that into the refresh schedule and crawl priorities. This drives the query-driven crawl trigger (§4.1.1).

**Net:** the single most important docs-as-product insight for Zodiac is that **freshness is the product**. A web-crawled RAG store that returns stale data is a documentation product that has gone bad. The spec already encodes this; the docs-as-product lens says it must be treated as a first-class, owned, measured contract — not an edge case.

### 3.4 General development process (SHOULD)

**Current process.** The suite's gate topology (proposal → validity/critique → architecture review → change-analysis → spec → TDD → adversarial → blind-greens → live-scenario → proofreader → doc-review → trio → trackers), the five active trackers (`docs/next-steps.md`, `docs/pending.md`, `docs/defects.md`, `docs/decisions.md`, `docs/HANDOFF.md`), and the archival loop.

**How the notes map onto it.** The suite already implements docs-as-product *ownership* more thoroughly than the notes prescribe; the gap is *tooling*:

- **The gate topology is a strong form of documentation-driven development (validated).** The proposal → spec → TDD → greens topology is exactly documentation-driven development. The notes validate it.
- **The "sole source of truth" is already the suite's constitution (validated).** D1–D4, the spec gate (docs/specs/*.md as the single behavior contract), and the archival loop (git-visible docs/ as the only active source of truth) implement SSOT. **Gap:** no canonical *access path* (an `llms.txt`-style manifest) points agents at the canonical docs.
- **Agent-first reachability is the biggest unaddressed principle.** D4 guarantees *feature* parity between GUI and MCP, but nothing guarantees *documentation* parity or agent reachability. The suite's docs are already written for agents (agents read AGENTS.md + specs to drive the gates); the refinement is to make that reachability explicit and machine-discoverable.
- **The feedback loop is the least-developed principle.** The suite has a *defect* loop (defects.md + HANDOFF.md) and a *review* loop (adversarial, blind-greens, proofreader, doc-review), but no *usage/outcome* loop over the docs themselves. The defect catalogue is the natural feedback sink; a user/agent "not found" signal is exactly the shape of a GAP-<n> row.
- **The "docs owner" role maps onto the role table.** The suite has the *accuracy* half (SpecWriter, Proofreader, Documentation reviewer) but no explicit *product/infrastructure* owner for the docs-as-product layer (the discovery manifest, the CI doc-publish gate, the feedback surface). The Architect/this repo is the natural candidate for the top-level docs.

**Recommendation (SHOULD):** (1) add a **doc-publish/CI gate** — extend the trio gate with a documentation-consistency check (lint the docs/ tree, cross-check that docs/specs/*.md method/API signatures and fail-states match the code); (2) add a **canonical `llms.txt`/`llms-full.txt` access path** at the top level (and per tool) indexing AGENTS.md, docs/architecture-overview.md, docs/specs/*.md, and the active trackers; (3) **name a docs-as-product owner** (the Architect/this repo owns the top-level docs infrastructure; each tool's repo owns its own docs' accuracy) and add "a change that adds no doc update is a review finding"; (4) **seed a doc feedback loop** — record, in the proofreader/doc-review gates, which spec sections agents and reviewers repeatedly misread or flag, and feed that into defects.md/HANDOFF.md.

---

## 4. D1–D4 compliance check

| Recommendation | D1 (AGPL-3.0) | D2 (local-first) | D3 (interconnection) | D4 (MCP-GUI parity) |
| --- | --- | --- | --- | --- |
| **Astrographer SSOT + agent reachability** (§3.1) | ✅ — a local algorithm; no proprietary service | ✅ — fully local document store | ✅ — the Astral-published wiki (edge #2) is the reachable surface; Zodiac feeds non-local data | ✅ — the MCP tool set (§4.5.1) is the agent surface; D4 parity already implements "make it reachable" |
| **Astral llms.txt + markdown-copyable pages** (§3.2) | ✅ — served locally | ✅ — local webhost; the markdown adapter is Provident-SSR (Layer 1) | ✅ — the reachable surface for the Astrographer→Astral wiki flow | ✅ — the markdown page is the GUI form, the MCP tool is the agent form (D4 parity) |
| **Zodiac freshness + agent reachability** (§3.3) | ✅ — a local algorithm + web crawlers | ✅ — additive (D2-CLARIFICATION); never required for Astrographer's core | ✅ — the query-reply surface (edge #1) is the agent-facing read path | ✅ — the PROVISIONAL MCP surface (§4.5) is the agent-facing layer; crawler auth is GUI-only (carve-out) |
| **Doc-publish/CI gate** (§3.4) | ✅ — local tooling | ✅ — local CI | ✅ — cross-checks the suite's specs against code | ✅ — verifies MCP-GUI parity + llms.txt reachability |
| **Canonical llms.txt/llms-full.txt access path** (§3.4) | ✅ — a plain-text manifest | ✅ — served locally | ✅ — indexes the suite's canonical docs | ✅ — the agent-facing "find/read" surface complementing the MCP "act" surface |
| **Named docs-as-product owner** (§3.4) | ✅ — a process role, not a service | ✅ | ✅ | ✅ |
| **Seeded doc feedback loop** (§3.4) | ✅ — feeds defects.md/HANDOFF.md | ✅ — local | ✅ — routes user/agent gaps into the defect catalogue | ✅ — instruments the agent-facing surfaces |
| **PARKED: full docs-as-code CI (tone linting + API-contract verification)** | ✅ | ✅ | ✅ | ✅ — verifies parity |
| **PARKED: per-tool analytics + community-attribution changelogs** | ✅ — open-source norm (WordPress "Props") | ✅ — local analytics | ✅ | ✅ |

**Net:** every recommended increment is D1/D2/D3/D4-compliant. The only D2-sensitive nuance is that **Zodiac's reachability surface is additive** (D2-CLARIFICATION) — it never becomes required for Astrographer's core local function. The agent-facing reachability surface (`llms.txt`/`llms-full.txt` + markdown-copyable pages + MCP resources) is a natural extension of D4, not a new constraint.

---

## 5. Recommendation tier

### MUST HAVE (Astrographer, Astral, Zodiac — proposed spec changes)
- **Astrographer — keep the §4.2 consistency invariant + publish gate non-negotiable** (the mechanical SSOT enforcement); expose an agent-first reachability surface on the Astral-published wiki (`llms.txt`/`llms-full.txt`); keep the MCP tool set (§4.5.1) as the agent surface and reconcile it suite-wide (F2). **Proposed spec change** to `docs/specs/astrographer.md` (add a docs-as-product contract section).
- **Astral — serve `GET /llms.txt` + `GET /llms-full.txt` + markdown-copyable pages** (`GET /<slug>.md`) via the existing Provident-SSR markdown adapter; ensure the MCP surface returns hosted content in agent-consumable form. **Proposed spec change** to `docs/specs/astral.md` (and the minimal serving contract in `astral-mvp-design.md`).
- **Zodiac — treat freshness as the core product contract** (keep the `STALE`/`REFRESHING` state machine non-negotiable); expose an agent-first reachability surface on Zodiac's own docs; honor RFC 9309 (robots.txt); prefer registry APIs over HTML scraping. **Proposed spec change** to `docs/specs/zodiac.md`.

### SHOULD HAVE (general dev process + cross-cutting — proposed process additions)
- **Doc-publish/CI gate** — extend the trio gate with a documentation-consistency check (lint the docs/ tree; cross-check that docs/specs/*.md signatures and fail-states match the code).
- **Canonical `llms.txt`/`llms-full.txt` access path** — at the top level (and per tool), indexing AGENTS.md, docs/architecture-overview.md, docs/specs/*.md, and the active trackers.
- **Named docs-as-product owner** — the Architect/this repo owns the top-level docs infrastructure; each tool's repo owns its own docs' accuracy. Add "a change that adds no doc update is a review finding."
- **Seeded doc feedback loop** — record, in the proofreader/doc-review gates, which spec sections agents and reviewers repeatedly misread or flag, and feed that into defects.md/HANDOFF.md.

### NICE TO HAVE / PARKED (deferred — tracked in `docs/pending.md`)
- **Full docs-as-code CI pipeline** (tone linting with Vale/proselint/markdownlint + API-contract accuracy verification with SpecShield/Redocly/MockServer) — valuable but gated on tool implementation; the manual gates already cover the semantic half.
- **Per-tool analytics dashboards + community-attribution changelogs** — product-level, gated on each tool's implementation.
- **LLM-based doc testing** (lying-docs/docverity-style, "docs-as-tests") — a later phase once the mechanical CI is in place.

### DISCARD
- **None** — the notes contain no principle that conflicts with the suite's process or D1–D4.

---

## 6. Source

- `/media/ryanr/Boot/Tech Talks/Commit Your Code/Why We Should View Docs as a Product.md` (local source notes, 67 lines — the sole source for this research note).
- Web-grounded bulk-research run (2026-09-08): 10 reports under `docs/research/2026-09-08-docs-as-product/reports/` (each `.md` + `.json`, each citing 16–24 URLs).
- Suite context cited throughout: `docs/specs/astrographer.md` (§4.1, §4.2, §4.3, §4.5), `docs/specs/astral.md` (§4.1, §4.2, §4.5), `docs/specs/zodiac.md` (§4.1, §4.2, §4.3, §4.5), `docs/specs/astral-mvp-design.md` (§5.4, §5.9, §6.4, §8.2, §8.7), `docs/architecture-overview.md` (§4.1, §4.2, §4.3, §7), `docs/decisions.md` (D1–D4, D2-CLARIFICATION, MCP-SURFACE-DEFERRED), `docs/pending.md` (#2), `docs/defects.md`, `docs/HANDOFF.md`, `docs/next-steps.md`, `docs/AGENTS.md`.
