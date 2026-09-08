# Auspicion Suite — Pending / Open Questions

Maintained by the document-archival loop (AGENTS.md item 2). Three kinds of
rows: (a) UPSTREAM — constraints owned by a tool's own project that this
top-level repo must respect; (b) DEFERRED — lower-value gaps parked until a
use case surfaces; (c) SPECULATIVE / IN GATE — in-flight proposals with their
recorded constraints.

Retired PARKED and SPECULATIVE rows are archived in the gitignored `archive/`
dir.

## OPEN / SPECULATIVE (top-level architecture questions)

This is the **single source of truth** for open top-level questions, reconciled
across `docs/architecture-overview.md` §8 and `docs/integration-matrix.md` §7.
Each is a resolution target before the corresponding integration contract can
be finalized. **Resolved items (via the 2026-08-31 Q&A) are recorded as ACTIVE
decisions in `docs/decisions.md` and moved below.**

### RESOLVED (2026-08-31 Q&A → `docs/decisions.md`)

| # | Item | Resolution |
| --- | --- | --- |
| 1 | **Augur vs Solomon overlap** | **RESOLVED** — Augur is local event transport (integrates outside apps, pushes events between apps); Solomon is strictly remote-facing discovery/search; independent, with Augur as a possible interface point. Decision: AUGUR-SOLOMON-BOUNDARY. |
| 3 | **Firmament authentication + data-flow** | **RESOLVED** — mTLS + optional end-to-end mirroring mode (Firmament host can never view unencrypted data); tunnel/address-proxy with optional offline caching. Decisions: FIRMAMENT-AUTH, FIRMAMENT-DATAFLOW. |
| 4 | **Managed-service boundary** | **RESOLVED** — Phase 1 = remote/backend components as managed service + automatic backups/sync of local apps; eventual goal = full-suite service. Decision: MANAGED-SERVICE-PHASING. |
| 5 | **Incanter disposition** | **RESOLVED** — prototype for RAG design + dynamic chunking; production engine pulled out of JS (Rust). Decision: INCANTER-DISPOSITION. |
| 6 | **Emerald self-customization ordering** | **RESOLVED** — Cordis is a hard gate before Emerald self-customization. Decision: EMERALD-CORDIS-GATE. |
| 8 | **Solomon peer identity/trust + local-first** | **RESOLVED** — start with suite-internal identity + intranet-only mode; eventual goal = public-key decentralized trust. Decision: SOLOMON-TRUST-PHASING. |

### STILL OPEN (deferred to per-tool specs)

| # | Item | Date | Constraint / revisit condition |
| --- | --- | --- | --- |
| 2 | **Exact MCP surface per tool** — the MCP endpoint set each tool exposes (for D4 parity) is not yet enumerated per tool. | 2026-08-31 | **DEFERRED (2026-08-31 Q&A, decision MCP-SURFACE-DEFERRED):** the provisional MCP sets in each `docs/specs/*.md` stay provisional; each tool's implementation pass finalizes its MCP surface. |
| 11 | **Alchemist plugin-format contract** — the exact format of a Cordis plugin stored in the Alchemist repository (manifest schema, versioning, dependency resolution), compatible with Provident-Cordis and installable by apps + Astral-hosted web apps. | 2026-09-01 | Design in the Alchemist contract. Revisit when Provident-Cordis's spec is captured. |
| 12 | **Mystery crosslink resolution** — how Mystery maps a post topic to an information reference (Astrographer documentation, Astral pages): the topic→reference resolution and the reference embed format. | 2026-09-01 | Design in the Mystery contract. |
| 13 | **Horoscope data-source model** — how Horoscope configures and collates data from other apps/services (which sources, what query/event surface, the dashboard widget model). | 2026-09-01 | Design in the Horoscope contract. **Example use case (2026-09-01):** Horoscope listens to Augur events for a TODO entry (e.g. a user taking notes in Astrographer entering `TODO: Research Apache Iceberg`), caches it to a displayed to-do list, and/or runs agents to grade task difficulty and address it immediately if simple enough. This pins Horoscope's core behavior: Augur-event-driven TODO capture + a to-do-list widget + optional agent-based task grading/execution. |

### SPECULATIVE / IN GATE (in-flight proposals)

| # | Item | Date | Constraint / revisit condition |
| --- | --- | --- | --- |
| S1 | **Familiar — a "smart assistant" agent harness** for organization, knowledge, communication, and research tasks. New PLANNED component: standalone assistant core (conversation, task state, memory) + orchestration of the suite's tools (D3), GUI-first with full MCP parity (D4). | 2026-09-07 | **LANDED (2026-09-07)** — proposal-review gate COMPLETE (verdict PROCEED-WITH-RESHAPES, `docs/specs/familiar-review.md`); user go-ahead given; spec written at `docs/specs/familiar.md`; FAMILIAR-* decisions recorded in `docs/decisions.md`; registry + matrix edges updated (`docs/architecture-overview.md` §4.3/§5.2, `docs/integration-matrix.md` §3.1/§3.2 #33–#41). The reshapes pin: agent-execution delegated to Horoscope (Familiar never executes itself); assistant-core scope = conversation + small local task-state/memory (knowledge memory delegates to Astrographer); F2 via Augur-event-driven TODO detection (no Horoscope contract change); F5 routed through Astrographer (no direct Familiar→Astral push); F7 as a Solomon `instanceTypes` contract change (two directed rows); provisional assistant-core MCP surface + agent-execution D4 carve-out; F1 concurrency/publish-gate handling; F6 event schema provisional. Deferred/dropped: F3 (Mystery spec absent), F8 (Firmament bridge deferred per ASTRAL-MVP-DEPLOYMENT), F9 (fifth domain, gated on Provident-Cordis). **Revisit condition:** the Solomon `instanceTypes` contract change (F7) is a handoff to the Solomon contract; the provisional MCP surface (pending #2) and Augur event schema (MUST-8) finalize at implementation. |

### RESOLVED (2026-08-31 Q&A → `docs/decisions.md`)

| # | Item | Resolution |
| --- | --- | --- |
| 7 | **Enterprise broker mapping** | **RESOLVED** — topic-per-channel mapping; Augur is the configurable translation boundary. Decision: BROKER-MAPPING. |
| 9 | **Graph push format** | **RESOLVED** — `provident-graph/1` is the canonical push contract with idempotency `(unitId, revision, contentHash)` + honored `state`. Decision: GRAPH-PUSH-FORMAT. |
| 10 | **D4 security-configuration carve-out scope** | **RESOLVED** — GUI-only minimum set (Firmament auth, Augur broker creds, TLS/secret mgmt) + per-tool additions (Zodiac crawler auth, Solomon peer auth). Decision: D4-CARVEOUT-SCOPE. |

## UPSTREAM (imported constraints)

| Constraint | Source | What this repo does |
| --- | --- | --- |
| NEVER edit a tool's source (`../<ToolFolder>/`) | AGENTS.md (this repo) | All gaps recorded in `docs/defects.md` → `docs/HANDOFF.md` |
| Provident-SSR is AGPL-3.0, ESM-only, zero runtime deps | `../Preempt-Providence/docs/decisions.md` | The suite's foundation tools inherit these constraints |
| Provident-Electron is the base template for all planned Electron apps | `../Provident-Electron/AGENTS.md` | Astrographer/Astral/Emerald are planned to use it as base |
| Incanter is a Rust Graph-RAG engine exposing an HTTP/REST + SSE API (axum); Astrographer is a TypeScript/Electron app | `../Incanter/Cargo.toml`, `../Incanter/docs/specs/07_api_interface.md`, `../Astrographer/package.json` | Incanter→Astrographer is an HTTP boundary, NOT a Provident graph push (verified 2026-08-31) |

## DEFERRED

| # | Item | Date | Constraint / revisit condition |
| --- | --- | --- | --- |
| D1 | **LinkedIn banner — live-scenario battery** — the `*-greens.md` scenarios require a browser-capable MCP tool to exercise the banner against the LIVE application (MCP/UI feature parity). | 2026-09-02 | **PARKED:** the required browser-capable MCP tool is not yet available. Battery written to `docs/specs/linkedin-banner-live-pending-battery.md` for a later iteration of the live-scenario runner. Revisit when a browser-capable MCP tool is available. |
| D2 | **LinkedIn banner — personal-profile 1584×396 variant** — a personal-profile banner variant is out of scope for the company-page banner contract. | 2026-09-02 | **DEFERRED:** out of scope per `docs/specs/linkedin-banner.md` §7. Revisit if a personal-profile banner use case surfaces. |
| D3 | **Adaptive RAG routing to Zodiac (Astrographer)** — a query-complexity router deciding between local graph RAG (Incanter), local-only results, and the remote Zodiac companion, plus a qualifier to check answer adequacy. | 2026-09-07 | **PARKED (SPECULATIVE):** the highest-leverage expression of D3 interconnection, but the most complex phase (multiple LLM calls per query). Land it only after the MUST/SHOULD retrieval foundation (reranking, multi-query, compression, lexical hybrid leg) ships. Research: `docs/research/adaptive-rag-research-notes.md`. |
| D4 | **Graph-aware reranking for Astrographer (GraphER/CAGE)** — reranking score graph nodes/relations jointly with the query, beyond the flat-text cross-encoder (which IS the immediate SHOULD-HAVE reranking). | 2026-09-07 | **PARKED (SPECULATIVE):** newer, promising direction; the flat cross-encoder reranker over a capped top-k ships first. Revisit after the base reranker lands. Research: `docs/research/reranking-research-notes.md`. |
| D5 | **Incanter three-way lexical fusion** — adding a BM25 lexical leg to Incanter's `POST /v1/query` (currently graph-tension + vector) for three-way fusion over `factKey`/`title`/`tags`. | 2026-09-07 | **PARKED (SPECULATIVE):** the narrow fact-key exact-match MUST HAVE is an Astrographer-side `local` BM25 leg (SHOULD HAVE, high value/low cost); the full three-way fusion inside Incanter is an Incanter-repo change (see `docs/defects.md` / `docs/HANDOFF.md`). Research: `docs/research/hybrid-search-research-notes.md`. |
| D6 | **Familiar memory store — 3-layer upgrade (vector search, Augur memory events, memory-informed Horoscope grading)** — the parked layers of the agent-memory research. The MUST/SHOULD core (facts table + candidate-fact extraction + deterministic validation; profile summary) is **RESOLVED** — pinned in `docs/specs/familiar.md` §4.1.3/§4.2 (2026-09-08). The parked layers: vector search over memory (local embedding store inside Familiar, per-exchange chunking — NOT delegated to Astrographer/Incanter, preserving MUST-2); Augur memory events (`familiar.fact.changed`, parked until the Augur schema finalizes, MUST-8); memory-informed Horoscope grading (Familiar injects the profile summary into the delegation — no Horoscope source change). | 2026-09-07 | **PARKED (SPECULATIVE):** the facts-table + profile-summary core is now pinned in the spec (RESOLVED); the parked layers land only after that core ships. Revisit condition: the vector-search layer needs a local embedding store (D2); the Augur events need the Augur schema (MUST-8); the Horoscope grading needs the delegation-injection path. Research: `docs/research/agent-memory-research-notes.md` + the web-grounded bulk-research run `docs/research/2026-09-08-agent-memory/reports/` (12 reports). Handoff: the Solomon `instanceTypes` "assistant memory" surface (F7) is clarified by the 3-layer model (facts table primary + profile summary derived) — see `docs/HANDOFF.md` Round 3. |
| D7 | **Docs-as-product — parked tooling/analytics layers** — the deferred layers of the docs-as-product research. The MUST/SHOULD core (Astrographer/Astral/Zodiac agent-facing reachability + the general-dev-process refinements) is **proposed** (2026-09-08, spec-gate units). The parked layers: full docs-as-code CI pipeline (tone linting with Vale/proselint/markdownlint + API-contract accuracy verification with SpecShield/Redocly/MockServer); per-tool analytics dashboards + community-attribution changelogs (WordPress "Props" norm); LLM-based doc testing (lying-docs/docverity-style, "docs-as-tests"). | 2026-09-08 | **PARKED (SPECULATIVE):** the manual gates (proofreader, doc-review, blind-greens) already cover the semantic half; the tooling layers land only after the reachability core ships and each tool is implemented. Revisit condition: the doc-publish/CI gate needs the trio gate to exist per tool; the analytics/attribution changelogs need each tool's implementation. Research: `docs/research/docs-as-product-research-notes.md` + the web-grounded bulk-research run `docs/research/2026-09-08-docs-as-product/reports/` (10 reports). |
| D8 | **Community-summary / wiki-level aggregation surface (Astrographer/Astral)** — the talk's "community summaries" (Graph RAG) has no contract element in Astrographer or Astral. `getConsistencyReport` (`astrographer.md` §4.2.3) is per-reference; `ragQuery`/`ragStream` (§4.3.2) return flat top-K with no global/theme mode. | 2026-09-08 | **PARKED (SPECULATIVE):** a scoped, lazy, local community-summary surface (Astrographer wiki-level, Zodiac per-target, Astral published-wiki) is the D2-compatible SHOULD; the full hierarchical GraphRAG pipeline stays PARKED for D2 cost/latency (LightRAG skips it and reports matching/beating GraphRAG at ~1–2 orders lower cost). Revisit condition: gated on the reachability core (GAP-4/5/6) and tool implementation. Research: `docs/research/graph-rag-when-vectors-arent-enough-research-notes.md` §5 (GAP-9) + the web-grounded bulk-research run `docs/research/2026-09-08-graph-rag-when-vectors/reports/` (12 reports, esp. `community-summaries`). |
