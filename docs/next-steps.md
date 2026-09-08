# Auspicion Suite — Work Queue

Maintained by the document-archival loop (AGENTS.md item 2). Open work on
top; finished items move to the tracker rows they produced. This is the
top-level architecture project's queue — it tracks the planning work for the
whole suite, not any single tool's implementation.

Historical pass records are archived in the gitignored `archive/` dir.

## CURRENT WORK / handover-state

**Pass 13 — Graph RAG research for Astrographer/Zodiac + the suite consumers (2026-09-08): COMPLETE.** Documented how the "When Vectors aren't enough" (Nyah Macklin) talk applies to the Auspicion Suite, with primary focus on Astrographer and Zodiac, and secondary coverage of the other consumers (Incanter, Familiar, Solomon, Mystery, Astral).
- **Research note:** `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md`.
- **Web-grounded bulk-research run (2026-09-08):** the source notes were run through the bulk-research workflow (P0→P7), producing **12 web-grounded reports** under `docs/research/2026-09-08-graph-rag-when-vectors/reports/` (each `.md` + `.json`, each citing 16–37 URLs). The reports corroborate and deepen the source techniques and refine the recommendation tiers (see the research note §1a).
- **Recommendation tiers:** **MUST** = keep the graph-first substrate (Astrographer §4.2 consistency invariant + publish gate + `getConsistencyReport`; Zodiac §4.2 pre-graphing + vector-embedding pipeline + `mode: hybrid` + RAG store states + `sourceCrawlId`) — the four vector-RAG failure modes are the *justification* for the architecture, not new work. **SHOULD** = make provenance answer-level (`citations` + `trace` on RAG results, Astrographer §4.3.2 + Zodiac §4.3.2); add a parent-context return to Astrographer's RAG surface; add a multi-hop / dynamic graph query mode (Incanter-repo change surfaced through `ragQuery`, GAP-7) and a query-driven graph traversal mode in Zodiac (GAP-8); use the undefined `filters?` param (§4.3.2) for relationship filtering. **NICE TO HAVE / PARKED** = a scoped, lazy, local community-summary surface (wiki-level/per-target) is the D2-compatible SHOULD; the full hierarchical GraphRAG pipeline stays PARKED for cost/latency (GAP-9). **DISCARD** = none.
- **Spec changes (LANDED 2026-09-08, spec-gate units):** the proposal-review gate ran (validity VALID-WITH-CONDITIONS ∥ critique REWORK → architecture review REWORK, reshaped to 2 units / 4 slices → change-analysis **PROCEED-WITH-RESHAPES**); user go-ahead given. **Unit A** landed in `docs/specs/astrographer.md` (§4.3.4 result-level provenance + query audit log, §4.3.5 multi-hop traversal + relationship filtering + parent-context, §7.6 GAP-7 resolved, FS-16/17/18). **Unit B** landed in `docs/specs/zodiac.md` (§4.2.1 parent-child retrievers, §4.2.2 graph enrichments, §4.3.2.1 RRF hybrid merge, §4.3.2.2 trace availability, §7.4 GAP-8 resolved, §6.12–6.16). **GAP-7 disposition corrected** to Astrographer-owned (not Incanter) — the multi-hop traversal runs over Astrographer's Provident `reference`→`fact` graph, not Incanter's token-transition graph.
- **Handoffs recorded:** `docs/defects.md` + `docs/HANDOFF.md` — Round 5: GAP-7 (Astrographer multi-hop traversal, disposition corrected), GAP-8 (Zodiac dynamic graph query generation), GAP-9 (community-summary surface, parked).
- **Parked (speculative):** `docs/pending.md` D8 (community-summary / wiki-level aggregation) + D9 (LLM-generated dynamic graph query, faithfulness-evaluation gate, Solomon graph-aware ranking, Mystery topic→reference, Astral graph-aware search).
- **A fresh supervisor should pick up:** the TDD gate for the Astrographer/Zodiac RAG-surface units is a later unit in the tool repos (this top-level repo holds no tool source). The next top-level unit is the docs-as-product spec changes (Pass 12, GAP-4/5/6) or the per-tool implementation work.

**Pass 12 — Docs-as-product research for Astrographer/Astral/Zodiac + the suite dev process (2026-09-08): COMPLETE.** Documented how the "Why We Should View Docs as a Product" (Chris Nowicki) techniques apply to the Auspicion Suite, with primary focus on Astrographer, Astral, and Zodiac, and the general development process.
- **Research note:** `docs/research/docs-as-product-research-notes.md`.
- **Web-grounded bulk-research run (2026-09-08):** the source notes were run through the bulk-research workflow (P0→P7), producing **10 web-grounded reports** under `docs/research/2026-09-08-docs-as-product/reports/` (each `.md` + `.json`, each citing 16–24 URLs). The reports corroborate and deepen the source techniques and refine the recommendation tiers (see the research note §1a).
- **Recommendation tiers:** **MUST** = Astrographer (keep the §4.2 consistency invariant + publish gate non-negotiable; expose an agent-first reachability surface on the Astral-published wiki; keep the MCP tool set as the agent surface), Astral (serve `GET /llms.txt` + `GET /llms-full.txt` + markdown-copyable pages via the existing Provident-SSR markdown adapter; MCP returns hosted content in agent-consumable form), Zodiac (treat freshness as the core product contract; expose an agent-first reachability surface on Zodiac's own docs; honor RFC 9309; prefer registry APIs over HTML scraping). **SHOULD** = general dev process (doc-publish/CI gate, canonical `llms.txt`/`llms-full.txt` access path, named docs-as-product owner, seeded doc feedback loop) + the cross-cutting techniques (ownership, agent-first, CI tooling, SSOT, feedback, HitL drafting). **PARKED** = full docs-as-code CI pipeline (tone linting + API-contract verification), per-tool analytics + community-attribution changelogs, LLM-based doc testing. **DISCARD** = none.
- **Spec changes (proposed, separate spec-gate units):** add a docs-as-product contract section to `docs/specs/astrographer.md`, `docs/specs/astral.md` (+ the minimal serving contract in `astral-mvp-design.md`), and `docs/specs/zodiac.md`. This research note does NOT rewrite the specs.
- **Handoffs recorded:** `docs/defects.md` + `docs/HANDOFF.md` — Round 4: Astrographer/Astral/Zodiac agent-facing reachability gaps (llms.txt/llms-full.txt, markdown-copyable pages, MCP resources surface).
- **Parked (speculative):** `docs/pending.md` D7 — full docs-as-code CI pipeline, per-tool analytics + community-attribution changelogs, LLM-based doc testing.
- **A fresh supervisor should pick up:** the next unit is "add the docs-as-product contract to the Astrographer/Astral/Zodiac specs" — write the §4.x changes as spec-gate units (llms.txt/llms-full.txt + markdown-copyable pages + MCP resources), then run the TDD/greens gates per unit (RCA-5). The general-dev-process refinements (doc-publish/CI gate, canonical access path, named docs owner, seeded feedback loop) are process additions to adopt in the same pass.

**Pass 11 — Familiar memory-store spec integration (2026-09-08): COMPLETE.** Integrated the agent-memory research into `docs/specs/familiar.md`.
- **Spec change landed:** §4.1.3 upgraded from a flat key→value store to a **facts table** of individually addressable records (`fact_id`, content, provenance, confidence, status) + the **candidate-fact pipeline** (§4.1.3.1: light LLM proposes → deterministic TS validation confirms, fail-closed) + the **derived profile summary** (§4.1.3.2: projection of the facts table, single source of truth, no drift) + the **fact state machine** (§4.1.3.3). §4.2 Plan step now consults the profile summary to bias domain-edge selection (degrades to un-biased default on FS-15). §4.4 MCP surface updated to fact/pipeline/profile tools. New fail-states FS-14 (candidate rejection) and FS-15 (profile-summary staleness).
- **TDD deferred** per user direction (more urgent suite components first). The spec is the contract; the red→green→adversarial→greens cycle is a later unit.
- **Parked (unchanged):** the vector-search layer stays PARKED (`docs/pending.md` D6) — not a spec change.
- **A fresh supervisor should pick up:** the TDD gate for the Familiar memory-store unit (facts table + candidate-fact pipeline + profile summary) when suite priorities allow, OR the more urgent suite components (per-tool implementation).

**Pass 10 — Agent-memory research for Familiar (2026-09-07/08): COMPLETE.** Documented how the agent-memory techniques (3-layer memory, candidate facts, per-exchange chunking) apply to the Auspicion Suite, with primary focus on Familiar's memory store.
- **Research note:** `docs/research/agent-memory-research-notes.md`.
- **Web-grounded bulk-research run (2026-09-08):** the source notes were run through the `@agent-harness/bulk-research` workflow (P0→P7), producing **12 web-grounded reports** under `docs/research/2026-09-08-agent-memory/reports/` (each `.md` + `.json`, each citing 5–16 URLs). The reports corroborate the source techniques and refine the recommendation tiers (see the research note §1a).
- **Recommendation tiers:** MUST HAVE = facts table (individually addressable records with provenance/confidence/status) + candidate-fact extraction + deterministic validation; SHOULD HAVE = profile summary (derived projection of the facts table, steers orchestration §4.2); NICE TO HAVE / PARKED = vector search over memory (local embedding store, per-exchange chunking, threshold calibration), Augur memory events, memory-informed Horoscope grading; DISCARD = Mem0 (lossy compression, Apache-2.0 licensing), RecallMEM (external tool).
- **Spec change (proposed, separate spec-gate unit):** upgrade `docs/specs/familiar.md` §4.1.3 (facts table + profile summary) and §4.2 (profile summary steers planning). This research note does NOT rewrite the spec.
- **Handoffs recorded:** `docs/defects.md` + `docs/HANDOFF.md` — Solomon `instanceTypes` "assistant memory" surface (F7) clarified by the 3-layer model (facts table primary + profile summary derived). No Incanter/Astrographer change required (memory store stays distinct from document store, MUST-2).
- **Parked (speculative):** `docs/pending.md` D6 — vector search, Augur memory events, memory-informed Horoscope grading.
- **A fresh supervisor should pick up:** the next unit is "upgrade Familiar's memory store spec" — write the §4.1.3/§4.2 change as a spec-gate unit (facts table + profile summary), then run the TDD/greens gates.

**Pass 9 — Familiar proposal + review gate + spec (2026-09-07): COMPLETE.**
- **Proposal:** `docs/specs/familiar-proposal.md` — a new PLANNED component, a
  "smart assistant" agent harness for organization, knowledge, communication,
  and research tasks. Design direction pinned by user answers: (1) BOTH a
  standalone assistant AND a harness (own assistant core + orchestrates the
  suite's tools); (2) GUI-first assistant with full MCP parity (D4).
- **Review gate:** validity (VALID-WITH-CONDITIONS: 2 blocking, 6 should-fix, 2
  nit) ∥ critique (PROCEED-WITH-RESHAPES candidate: 3 blocking, 7 should-fix, 3
  nit) → architecture review (PROCEED-WITH-RESHAPES, 12 reshapes) →
  change-analysis (**PROCEED-WITH-RESHAPES**, verdict at
  `docs/specs/familiar-review.md`).
- **User go-ahead:** approved the reshaped scope (MUST-1..MUST-8) and chose to
  delegate agent-execution to Horoscope.
- **Spec:** `docs/specs/familiar.md` (714 lines, compile-horizon-review format) —
  assistant core (§4.1), orchestration model (§4.2), domain delegation edges
  (§4.3), provisional MCP surface (§4.4), GUI parity (§4.5), integration
  contract (§5), fail-state catalogue FS-1..FS-13 (§6), gaps (§7).
- **Decisions recorded:** FAMILIAR-AGENT-EXECUTION-OWNERSHIP, FAMILIAR-F2-MECHANISM,
  FAMILIAR-F5-ROUTING, FAMILIAR-ASSISTANT-CORE-SCOPE, FAMILIAR-SOLOMON-CONTRACT-CHANGE,
  FAMILIAR-MCP-SURFACE-PROVISIONAL, FAMILIAR-DEFERRED-EDGES (`docs/decisions.md`).
- **Registry + matrix updated:** `docs/architecture-overview.md` §4.3/§5.2;
  `docs/integration-matrix.md` §3.1 + §3.2 #33–#41 (F1, F2, F4, F6, F7a, F7b
  active; F3, F8 deferred; F9 dropped).
- **The reshapes (MUST-1..MUST-8) pin:** agent-execution delegated to Horoscope
  (Familiar never executes itself); assistant-core scope = conversation + small
  local task-state/memory (knowledge memory delegates to Astrographer); F2 via
  Augur-event-driven TODO detection (no Horoscope contract change); F5 routed
  through Astrographer (no direct Familiar→Astral push); F7 as a Solomon
  `instanceTypes` contract change (two directed rows); provisional assistant-core
  MCP surface + agent-execution D4 carve-out; F1 concurrency/publish-gate
  handling; F6 event schema provisional. Deferred/dropped: F3 (Mystery spec
  absent), F8 (Firmament bridge deferred per ASTRAL-MVP-DEPLOYMENT), F9 (fifth
  domain, gated on Provident-Cordis).
- **A fresh supervisor should pick up:** the Solomon `instanceTypes` contract
  change (F7) is a handoff to the Solomon contract; the provisional MCP surface
  (pending #2) and Augur event schema (MUST-8) finalize at implementation.
  Tracked as `docs/pending.md` S1 (LANDED).

**Pass 1 (2026-08-31) — initial top-level architecture scaffold: COMPLETE.**
- `AGENTS.md` — DONE (process rules + the four design constraints D1–D4).
- `docs/decisions.md` — DONE (D1–D4 + TOP-LEVEL-ARCH as ACTIVE decisions).
- `docs/architecture-overview.md` — DONE (top-level architecture overview).
- `docs/integration-matrix.md` — DONE (cross-tool integration matrix +
  interconnection design).
- `docs/pending.md` — DONE (reconciled single source of truth for open
  questions).
- `docs/defects.md`, `docs/HANDOFF.md` — DONE (empty catalogue; no tool
  defects surfaced this pass).
- `docs/next-steps.md` — this file.

**Review gate (2026-08-31):** architecture review (13 findings) + critique
(14 findings) run on the two core docs. All BLOCKING + SHOULD-FIX findings
incorporated into the docs (Incanter HTTP boundary corrected, Solomon↔Zodiac/
Astral statuses fixed, missing edges added, open-question lists reconciled
into `pending.md`, Zodiac re-layered, Firmament data-flow + Solomon
local-first flagged as open). No tool defects surfaced — `defects.md`/
`HANDOFF.md` remain empty.

**Q&A gate (2026-08-31):** the 10 open top-level questions were worked through
with the user. Six resolved into ACTIVE decisions in `docs/decisions.md`
(AUGUR-SOLOMON-BOUNDARY, FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW,
D2-CLARIFICATION, MANAGED-SERVICE-PHASING, INCANTER-DISPOSITION,
EMERALD-CORDIS-GATE, SOLOMON-TRUST-PHASING). Four remain open and are
deferred to per-tool specs (MCP surface per tool, enterprise-broker mapping,
graph-push format, D4 carve-out scope). `docs/pending.md` is updated to
reflect the resolved vs still-open split.

**Spec pass (2026-08-31):** all 10 per-component behavior contracts written in
`docs/specs/` (astrographer, incanter, solomon, astral, augur, emerald,
firmament, zodiac, provident-dsl, provident-cordis), each in the
compile-horizon-review format. A documentation review (16 findings: 2
blocking, 3 should-fix, 11 nit) was run and all findings fixed in the same
pass (graph-push schema reconciled to `provident-graph/1`, auto-publish
semantics pinned, Zodiac degrade-to-local, Augur fan-out enumerated, push
payload fields reconciled, plus 11 nits).

**Q&A gate 2 (2026-08-31):** the 4 remaining open questions were worked through
with the user. Three resolved into ACTIVE decisions in `docs/decisions.md`
(GRAPH-PUSH-FORMAT — `provident-graph/1` canonical; BROKER-MAPPING —
topic-per-channel; D4-CARVEOUT-SCOPE — minimum set + per-tool additions). One
deferred (MCP-SURFACE-DEFERRED — the per-tool MCP surface stays provisional
until each tool's implementation pass). All 10 specs updated to reflect the
resolved decisions; `docs/pending.md` now lists only #2 (MCP surface) as open.

**Astral feature-minimal design pass (2026-08-31):** a feature-minimal design
for Astral as a basic business webhost was produced (`docs/specs/astral-mvp-design.md`).
The proposal-review gate ran (validity NOT VALID as stated → critique +
architecture review → change-analysis PROCEED-WITH-RESHAPES, 10 reshapes). The
user approved with a deployment clarification recorded as decision
ASTRAL-MVP-DEPLOYMENT: the minimal pass targets **direct VPS/internet-visible
hosting + DNS addressing + TLS-at-host**; the Firmament bridge is deferred/
optional. Authoring path = thin in-app Provident-graph editor. The design
pins the minimal feature set (hosted-unit model, 4-state machine, push
ingestion, management, serving, in-app editor, static assets, site home/nav,
VPS/DNS/TLS, public-serving security, monotonic-`revision` ordering) and
defers SEO, contact-form handler, Solomon, Augur fan-out, Firmament bridge,
theming, multi-site, analytics, blog/CMS.

**Pass 7 — LinkedIn company-page banner (2026-09-02): COMPLETE.** Full gate
cycle on a non-code (static-asset) unit:
- **Spec:** `docs/specs/linkedin-banner.md` (contract; user go-ahead = the
  three design answers: company-page 1128×191, picker default `future`+`live`,
  one-line descriptor).
- **Artifacts:** `branding/linkedin-banner-1128x191.svg` (sha256 `8b3cd60d…`,
  139,721 B at pass completion; see findings #3–#5 below for the CURRENT
  amended artifact) + `branding/linkedin-banner-1128x191.png` (sha256
  `3846cd7b…`, 103,852 B, exactly 1128×191, ≤1 MB) +
  `branding/tools/render.js`
  (deterministic resvg-js) + `branding/tools/validate-banner.js` (oracle).
- **TDD:** red set = 16 checks (A1–A7 SVG, P1–P6 PNG, R1–R3 render) →
  green 16/16. Architect amendment mid-gate: A6 palette allowlist scopes to
  banner-authored elements; the verbatim logo badge is exempt via marker
  `id="logo-badge" data-brand="verbatim-Logo.svg"` (decision
  BRAND-BANNER-THEMING; spec §4.1/§5.1 + validator updated together).
- **Adversarial:** 0 blocking, 1 should-fix, 3 nits — all fixed + regression
  green (stray `Logo.png~` → `archive/branding/2026-09-02-Logo-backup.png`;
  stars 216→174 in exactly 2 opacity layers; `.npmcache` removed).
- **Blind-greens:** first run 20/21 — F1 (warm nebula glow bled into the top
  4-px border) — fixed (border deviation now ≤8/channel, all four edges) and
  re-run **21/21 ALL PASS** (`branding/linkedin-banner-greens.md`).
- **Doc-review:** clean pass; `docs/pending.md` D1/D2 parked rows added;
  record at `archive/reviews/2026-09-02-linkedin-banner-doc-review.md`.
- **Live-scenario gate:** PENDING — no browser/MCP UI tool this session;
  battery parked at `docs/specs/linkedin-banner-live-pending-battery.md`
  (L1–L5), tracked as `docs/pending.md` D1. Parked ≠ failure.
- **Trio:** n/a — repo root has no package.json (no npm test/typecheck/build);
  the unit oracle is the validator (16/16) + byte-deterministic re-render.
- **Post-completion user finding (2026-09-02):** the descriptor line collided
  with the tagline's "Build the" (real ink interleave ≈1 px over ~80 px).
  Fixed in-pass: new oracle check **P7 — text-line clearance** (red on exactly
  that pair) + descriptor baseline y 135→126 (minimal value clearing both
  "Build the" and the menu's "world" row). Oracle **17/17**; blind re-run
  **22/22** (G22). Updated hashes: SVG `4d8cc319…`, PNG `0b71d01a…`
  (104,102 B, still deterministic).
- **Post-completion user finding #2 (2026-09-02):** tagline row read as
  scattered fragments — "Build the" floated ~88 px left of the noun panel,
  and the closed `live` chip sat 8 px below the connective baseline.
  Fixed in-pass: "Build the" x 560→640, "you want to" x 915→908, verb chip
  group y 138→130 with its `live`/caret moved to the row baseline y=150,
  "in" x 1085→1083. Oracle **17/17**; deterministic re-render
  (104,172 B). Updated hashes: SVG `034df989…`, PNG `37ba5c21…`.
  Follow-up (same day): tagline row dropped 8px (baselines y 150→158,
  verb chip y 130→138) for more clearance from the descriptor line.
  Oracle **17/17**; re-render 104,019 B. Hashes: SVG `cecae0d4…`,
  PNG `6efe0e58…`.
- **Post-completion user findings #3–#5 (2026-09-02, LinkedIn live page):**
  (3) LinkedIn superimposes the uploaded company logo over the banner's left
  edge (covered out to the `T` of `SUITE`) → in-banner logo badge REMOVED
  (verbatim-`Logo.svg` group + tile), acceptance check **A7 inverted** (no
  logo badge allowed), keep-clear zone x∈[0,300] pinned (spec §4.3/§6.4,
  decision BRAND-BANNER-OVERLAY-PICKERS), text cluster anchored at x=340.
  (4) the noun picker had drifted out of line with the sentence → both
  pickers now render as closed chips IN the tagline row (`future` 772..842,
  `live` 954..1024, y=140..170) with open menus directly above, centered on
  their chips (noun 717..897 y=20..116; verb 954..1024 y=54..116);
  descriptor baseline y 126→132 to clear the noun menu.
  (5) verb options `play`/`work` were source-only → now DISPLAYED in the open
  verb menu (spec §4.5 strengthened: all options text-visible).
  Oracle **17/17** (A7 = no-logo check); real-ink probes PASS (keep-clear
  zone clean; menu→descriptor gap 9 px; tagline reads in-line). Per user
  direction the full gate ceremony was skipped for this static-asset
  amendment; validator + probes stand in. Greens re-run appended to
  `branding/linkedin-banner-greens.md`. Hashes: SVG `a6ef4eaf…` (19,497 B —
  the inlined logo dominated the old 139 KB file), PNG `075be8c1…`
  (80,307 B).
- **Post-completion user direction #6 (2026-09-02, same day):** descriptor
  split to TWO lines (line 1 `Self-hostable, interoperable business tools —`
  baseline y=118; line 2 `local-first · AGPL-3.0 · MCP-native` baseline
  y=136; name block raised to y=64/98; joined lines = the pinned verbatim
  string, also carried in a `data-descriptor` attribute so A3 checks it) and
  the picker menus attached DIRECTLY to their chips (menu bottom = chip top
  y=140; noun menu y=44..140, verb menu y=78..140). Oracle **17/17**;
  probes: menus flush at the y=140 seam, descriptor lines clear the noun
  menu (x=717) by ≥82 px, verb options displayed. Greens re-run appended.
  Hashes: SVG `6007ab16…` (20,052 B), PNG `9dd570ad…` (81,317 B).

**A fresh supervisor should pick up:** the next unit is the per-tool
implementation work, which is now delegable per the spec gate (each tool's
`docs/specs/<tool>.md` contract exists; Astral also has its feature-minimal
design). Start with the foundation tools (Provident-DSL, Provident-Cordis) or
the highest-value application (Astrographer), each as its own
red→green→adversarial→greens cycle.

**Pass 8 — Advanced-RAG research for Astrographer (2026-09-07, resumed):**
COMPLETE. Documented the recommended RAG stack for the Astrographer graphical
RAG engine, expanding on `/media/ryanr/Boot/Tech Talks/Commit Your Code/Advanced RAG Systems.md`.
- **Research notes** (all in `docs/research/`, each addressing Astrographer use
  cases): `graph-rag-deep-dive/` (existing), `lightrag-research-notes.md`,
  `adaptive-rag-research-notes.md` (existing) + new this pass — `hyde`,
  `multi-query-retrieval`, `contextual-compression`, `reranking`,
  `hybrid-search`, `dag-rag`, `rag-pipeline-evaluation` research notes.
- **Recommendation tiers** (synthesized in the pass): **MUST HAVE** = Graph RAG
  (the Provident graph IS the knowledge graph), topological `reference`→`fact`
  resolution (DAG), graph-structure chunking (per-fact-node), fact-key
  exact-match retrieval. **SHOULD HAVE** = Reranking (cross-encoder), Multi-Query
  Retrieval, Contextual Compression, Hybrid Search (lexical BM25 leg over
  `factKey`/`title`/`tags`), HyDE (opt-in `local+hyde`), DeepEval feedback loop.
  **NICE TO HAVE / DISCARD** = Adaptive RAG (router→Zodiac, later phase),
  DAGR-style evidence subgraph, DISCARD pre-built global GraphRAG graph
  construction (lightweight LightRAG-style preferred; D2/D1).
- **Key insight:** Incanter's `POST /v1/query` already does graph-tension +
  vector hybrid (the HybridRAG axis); the opportunity is a **lexical leg**
  (three-way fusion: BM25 + vector + graph-tension) as the `local`-source
  fallback when Incanter is unavailable (D2).
- **Handoffs recorded:** `docs/defects.md` + `docs/HANDOFF.md` — Multi-Query
  Retrieval belongs inside Incanter (engine boundary); three-way lexical fusion
  is an Incanter-repo change (narrow fact-key MUST HAVE is an Astrographer-side
  `local` leg).
- **Parked (speculative):** `docs/pending.md` — Adaptive RAG routing to Zodiac
  (D3 orchestration layer) and graph-aware reranking (GraphER/CAGE) as future
  phases; converting the MUST/SHOULD tiers into `docs/specs/*.md` contracts is
  the next delegable unit.

**Astral project handoff (2026-09-01):** the Astral implementation project was
scaffolded in its own folder (`../Astral/`) with the specs, plan, trackers, and
project scaffold (AGENTS.md, docs/specs/astral.md + astral-mvp-design.md,
docs/next-steps.md with Units A–D, decisions/pending/defects/HANDOFF, package.json,
tsconfig, vitest config, README). A new project can be opened there to run the
TDD gate for Unit A (the core webhost).

## OPEN

| Unit | Status | Notes |
| --- | --- | --- |
| **Familiar spec** | done | Proposal-review gate COMPLETE (verdict PROCEED-WITH-RESHAPES, `docs/specs/familiar-review.md`); user go-ahead given; spec written at `docs/specs/familiar.md`; FAMILIAR-* decisions recorded in `docs/decisions.md`; registry + matrix updated. Next: the Solomon `instanceTypes` contract change (F7) is a handoff to the Solomon contract; the provisional MCP surface (pending #2) and Augur event schema (MUST-8) finalize at implementation. Tracked as `docs/pending.md` S1 (LANDED). |
| **Familiar memory store spec upgrade** | done | Pass 10 research (see CURRENT WORK) recommended the MUST/SHOULD stack; the `docs/specs/familiar.md` §4.1.3/§4.2 change (facts table + candidate-fact pipeline + derived profile summary; profile summary steers orchestration) is **landed** (2026-09-08). TDD deferred per user direction (more urgent suite components first). Parked layers (vector search, Augur events, Horoscope grading) tracked as `docs/pending.md` D6. |
| **Per-tool implementation** | pending | Each tool's `docs/specs/<tool>.md` contract now exists (spec gate satisfied). Implement per tool as its own red→green→adversarial→greens cycle (RCA-5). Start with the foundation (Provident-DSL, Provident-Cordis) or Astrographer. |
| **Astrographer RAG pipeline spec** | ready to delegate | Pass 8 research (see CURRENT WORK) recommends the MUST/SHOULD stack (Graph RAG already in the spec; add topological `reference`→`fact` resolution, graph-structure chunking, fact-key exact-match, reranking, multi-query, compression, lexical hybrid leg, HyDE opt-in, DeepEval). Write `docs/specs/astrographer-rag-pipeline.md` from the research notes, then run the TDD/greens gates per unit (RCA-5). |
| **Docs-as-product spec changes (Astrographer/Astral/Zodiac)** | ready to delegate | Pass 12 research (see CURRENT WORK) recommends the MUST stack: add a docs-as-product contract section to `docs/specs/astrographer.md`, `docs/specs/astral.md` (+ the minimal serving contract in `astral-mvp-design.md`), and `docs/specs/zodiac.md` — llms.txt/llms-full.txt + markdown-copyable pages + MCP resources surface. Write each as a spec-gate unit, then run the TDD/greens gates per unit (RCA-5). The general-dev-process refinements (doc-publish/CI gate, canonical access path, named docs owner, seeded feedback loop) are process additions to adopt in the same pass. |
| **Graph RAG traversal + provenance spec changes (Astrographer/Zodiac)** | **landed (spec written)** | Pass 13 research (see CURRENT WORK) recommended the SHOULD stack. **Proposal-review gate COMPLETE (2026-09-08):** validity (VALID-WITH-CONDITIONS) ∥ critique (REWORK) → architecture review (REWORK, reshaped to 2 units / 4 slices) → change-analysis (**PROCEED-WITH-RESHAPES**); user go-ahead given. **Spec changes landed:** Unit A (`docs/specs/astrographer.md` §4.3.4 result-level provenance + query audit log, §4.3.5 multi-hop traversal + relationship filtering + parent-context, §7.6 GAP-7 resolved, FS-16/17/18) and Unit B (`docs/specs/zodiac.md` §4.2.1 parent-child retrievers, §4.2.2 graph enrichments, §4.3.2.1 RRF hybrid merge, §4.3.2.2 trace availability, §7.4 GAP-8 resolved, §6.12–6.16). **GAP-7 disposition corrected** to Astrographer-owned (not Incanter) in `docs/defects.md` + `docs/HANDOFF.md` Round 5. **TDD deferred** per the established pattern (this top-level repo holds no tool source; the red→green→adversarial→greens cycle is a later unit in the Astrographer/Zodiac repos). Parked layers tracked as `docs/pending.md` D9. |
| **Resolve the remaining open question** | pending | `docs/pending.md` #2 (exact MCP surface per tool) is DEFERRED (decision MCP-SURFACE-DEFERRED) — each tool's implementation pass finalizes its MCP surface. |
| **Per-component specs for the 3 new tools** | in progress | Alchemist, Mystery, and Horoscope joined the suite (2026-09-01, decision NEW-COMPONENTS-3). **Horoscope spec DONE** (`docs/specs/horoscope.md`, incorporating the Augur-event-driven TODO use case). **Alchemist + Mystery specs remain** — write `docs/specs/alchemist.md` + `docs/specs/mystery.md` in the compile-horizon-review format, honoring the integration edges `docs/integration-matrix.md` §3.2 #22–#29 and addressing `docs/pending.md` #11–#12. Delegate per tool (RCA-5). |
| **Cordis compliance contract** | pending | Capture the Cordis meta-framework spec before Emerald's self-customization feature (see `docs/pending.md` #6, decision EMERALD-CORDIS-GATE). |

## DONE

| Unit | Red | Green | Adversarial | Blind-greens | Doc-review | Trio |
| --- | --- | --- | --- | --- | --- | --- |
| **Pass 1 — top-level architecture scaffold** (AGENTS.md + decisions + overview + integration matrix + pending) | n/a (documentation, no code) | n/a | architecture review (13) + critique (14) — all BLOCKING/SHOULD-FIX incorporated | n/a (no `*-greens.md` yet) | n/a (docs reconciled in-pass) | n/a (no code) |
| **Pass 2 — Q&A for open questions** (6 resolved into 8 ACTIVE decisions) | n/a | n/a | n/a | n/a | n/a | n/a |
| **Pass 3 — per-component specs** (10 `docs/specs/*.md` contracts) | n/a (documentation, no code) | n/a | documentation review (16 findings: 2 blocking, 3 should-fix, 11 nit) — all fixed in-pass | n/a (no `*-greens.md` yet) | documentation review run + fixed in-pass | n/a (no code) |
| **Pass 4 — Q&A for the 4 remaining open questions** (3 resolved into 4 ACTIVE decisions; 1 deferred) | n/a | n/a | n/a | n/a | n/a | n/a |
| **Pass 5 — Astral feature-minimal design** (`docs/specs/astral-mvp-design.md`) | n/a (documentation, no code) | n/a | proposal gate: validity (NOT VALID as stated) + critique + architecture review + change-analysis (PROCEED-WITH-RESHAPES, 10 reshapes) — all incorporated | n/a (no `*-greens.md` yet) | n/a | n/a (no code) |
| **Pass 6 — 3 new tools added to the plan** (Alchemist, Mystery, Horoscope; decision NEW-COMPONENTS-3) + **Horoscope spec** (`docs/specs/horoscope.md`, with the Augur-event-driven TODO use case) | n/a (documentation, no code) | n/a | n/a | n/a (no `*-greens.md` yet) | n/a | n/a (no code) |
| **Pass 7 — LinkedIn company-page banner** (`docs/specs/linkedin-banner.md`; artifacts `branding/linkedin-banner-1128x191.svg` + `.png` + `branding/tools/{render,validate-banner}.js`) | 16 checks red, then +P7 red again (user-found descriptor↔tagline collision) | **17/17** + deterministic render (two runs byte-identical) | 0 blocking, 1 should-fix, 3 nits — all fixed, regression green | 20/21 → F1 fixed → 21/21 → user finding +P7 → **22/22 ALL PASS** (`branding/linkedin-banner-greens.md`) | clean pass; pending.md D1/D2 added; `archive/reviews/2026-09-02-linkedin-banner-doc-review.md` (+ post-review addendum) | n/a (no root package.json) — unit oracle: validator 17/17 + deterministic render |
| **Pass 8 — Advanced-RAG research for Astrographer** (6 new `docs/research/*` notes + synthesis of the full stack from the existing GraphRAG/LightRAG/AdaptiveRAG notes) | n/a (research/reference notes, no code) | n/a | n/a | n/a (no `*-greens.md` — research notes, not a behavior unit) | trackers updated in-pass (next-steps.md CURRENT WORK + OPEN + DONE, pending.md parked items, defects.md/HANDOFF.md Incanter handoffs) | n/a (no code) — source-faithful research notes with cited URLs |
| **Pass 9 — Familiar proposal + review gate + spec** (`docs/specs/familiar-proposal.md` + `familiar-review.md` + `familiar.md`; FAMILIAR-* decisions; registry + matrix edges #33–#41) | n/a (documentation, no code) | n/a | proposal gate: validity (VALID-WITH-CONDITIONS: 2 blocking, 6 should-fix, 2 nit) ∥ critique (3 blocking, 7 should-fix, 3 nit) → architecture review (12 reshapes) → change-analysis (PROCEED-WITH-RESHAPES, MUST-1..MUST-8) — all incorporated into the spec | n/a (no `*-greens.md` yet) | trackers updated in-pass (decisions.md FAMILIAR-*, pending.md S1 LANDED, next-steps.md CURRENT WORK + OPEN + DONE, architecture-overview §4.3/§5.2, integration-matrix §3.1/§3.2) | n/a (no code) — documentation deliverable |
| **Pass 10 — Agent-memory research for Familiar** (`docs/research/agent-memory-research-notes.md` + the web-grounded bulk-research run `docs/research/2026-09-08-agent-memory/reports/` (12 reports); recommendation tiers for Familiar's memory store; GAP-3 Solomon handoff) | n/a (research/reference notes, no code) | n/a | n/a | n/a (no `*-greens.md` — research notes, not a behavior unit) | trackers updated in-pass (next-steps.md CURRENT WORK + OPEN + DONE, pending.md D6 parked, defects.md GAP-3, HANDOFF.md Round 3) | n/a (no code) — source-faithful research notes + web-grounded reports with cited URLs |
| **Pass 11 — Familiar memory-store spec integration** (`docs/specs/familiar.md` §4.1.3 facts table + candidate-fact pipeline + derived profile summary + §4.2 profile-summary-steered planning + §4.4 MCP + §6 FS-14/FS-15) | n/a (documentation, no code) | n/a | n/a (spec-gate unit; TDD deferred per user direction) | n/a (no `*-greens.md` yet) | trackers updated in-pass (next-steps.md CURRENT WORK + OPEN + DONE, pending.md D6 core RESOLVED) | n/a (no code) — spec amendment from the web-grounded research |
| **Pass 12 — Docs-as-product research for Astrographer/Astral/Zodiac + the suite dev process** (`docs/research/docs-as-product-research-notes.md` + the web-grounded bulk-research run `docs/research/2026-09-08-docs-as-product/reports/` (10 reports); MUST/SHOULD/PARKED tiers; GAP-4..GAP-6 handoffs) | n/a (research/reference notes, no code) | n/a | n/a | n/a (no `*-greens.md` — research notes, not a behavior unit) | trackers updated in-pass (next-steps.md CURRENT WORK + OPEN + DONE, pending.md D7 parked, defects.md GAP-4..GAP-6, HANDOFF.md Round 4) | n/a (no code) — source-faithful research notes + web-grounded reports with cited URLs |
| **Pass 13 — Graph RAG research for Astrographer/Zodiac + the suite consumers** (`docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` + the web-grounded bulk-research run `docs/research/2026-09-08-graph-rag-when-vectors/reports/` (12 reports); MUST/SHOULD/PARKED tiers; GAP-7..GAP-9 handoffs) | n/a (research/reference notes, no code) | n/a | n/a | n/a (no `*-greens.md` — research notes, not a behavior unit) | trackers updated in-pass (next-steps.md CURRENT WORK + OPEN + DONE, pending.md D8 parked, defects.md GAP-7..GAP-9, HANDOFF.md Round 5) | n/a (no code) — source-faithful research notes + web-grounded reports with cited URLs |
