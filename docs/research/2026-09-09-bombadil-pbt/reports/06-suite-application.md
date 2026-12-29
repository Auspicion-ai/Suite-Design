# Property-Based Testing & Bombadil — Suite Application Map

**Report ID:** `06-suite-application`
**Research thread:** `2026-09-09-bombadil-pbt`
**Date:** 2026-09-09
**Focus (F6):** For each web/electron app in the Auspicion Suite, analyze how
**property-based testing (PBT)** and a **Bombadil-style live-browser explorer**
(or the equivalent — Playwright `electron.launch` + fast-check model-based, per
companion report `04`) apply, respecting the four design constraints D1–D4 and
the **EXISTING vs PLANNED** gating. Each tool gets a recommendation tier from
the SUITE's viewpoint: **MUST / SHOULD / PARKED / DISCARD**.
**Suite context:** this repo is architectural-planning only — it holds no tool
source. Any tool-change lead maps to `docs/defects.md` + `docs/HANDOFF.md`,
never patched here.
**Grounded against:** `docs/architecture-overview.md` (§1–§8), `docs/decisions.md`
(D1–D4, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE, EMERALD-CORDIS-GATE,
GNOSIS-ENGINE, MCP-SURFACE-DEFERRED), and the canonical behavior contracts
`docs/specs/{astrographer,astral,emerald,horoscope,mystery,firmament,zodiac}.md`.
Companions: `02-live-browser-exploration`, `03-web-pbt-tool-landscape`,
`04-electron-testing`, `05-design-invariant-testing`.

---

## Summary

**PBT + a live-browser explorer is a suite-wide testing backbone, not a
per-tool add-on.** The suite's *own* contracts are saturated with exactly the
three property classes Bombadil tests — **invariants** (Astrographer's
consistency invariant §4.2.3; Firmament's no-store/mirroring invariants),
**state-machine legality** (Astral's DRAFT/PUBLISHED/UNPUBLISHED/DELETED;
Emerald's DRAFT/EXPORTED/ARCHIVED), and **temporal** (Astrographer's streaming
RAG / engine-connection states) — plus a cross-tool **idempotency contract**
(`provident-graph/1`, decision GRAPH-PUSH-FORMAT) that is pure PBT gold. Two
recommendations thread through every tool:

1. **The D4 MCP-GUI parity invariant is itself a property test.** Model the
   reference app state once; run each non-security action through the **live
   GUI** and through the **live MCP endpoint**; assert agreement (same resulting
   state, no uncaught errors). This turns the D4 non-negotiable into a
   continuously-checkable invariant and is the single highest-value application
   of the live-browser harness for this suite (mirrors report `04` §(b), `05`
   keyFinding 12).
2. **`provident-graph/1` idempotency is a shared, cross-tool property.** Bake
   one property suite over the push contract (re-push same `(unitId, revision,
   contentHash)` ⇒ no-op; different contentHash ⇒ update; stale timestamp ⇒
   rejected) once, and every producer/consumer (Astrographer push, Astral
   ingest, Emerald export) inherits it. This is the interconnection (D3) value
   of PBT.

**Tooling stance (consolidated from reports `02`–`04`):** Bombadil itself is
**WATCH/PENDING** (MIT, D1-compatible; D2 local-first live browser; but beta —
no login/setup hooks — and no first-class Electron main-process bridge). The
primary harness for the suite is **Playwright `electron.launch` + fast-check
model-based PBT** (self-hosted, D2; MIT/Apache-2.0, D1). PLANNED tools bake the
harness in from day one; the EXISTING base (Provident-Electron) is retrofitted
once so every inheriting app gets it free.

**Tier summary (see per-tool analysis for D1–D4 detail):**

| Tool | Status | Tier | Headline property surface |
| --- | --- | --- | --- |
| Provident-Electron | EXISTING (L1 base) | **MUST** | Shared harness embed; renderer invariants; D4 parity command set |
| Astrographer | IN DEVELOPMENT | **MUST** | Consistency invariant, publish gate, RAG temporal, D4 parity |
| Astral | PLANNED | **MUST** | Push idempotency, slug uniqueness, rendering invariants, unit state machine |
| Emerald | PLANNED | **MUST** | Project state machine, graph-push idempotency, preview invariants, design-workflow capture |
| Horoscope | PLANNED | **SHOULD** | Data-source cache state machine; D4 parity |
| Mystery | PLANNED | **SHOULD** | Topic crosslink reference integrity; post/publish idempotency |
| Firmament | PLANNED | **SHOULD** | no-store + mirroring invariants; bridge state machine |
| Zodiac | PLANNED | **PARKED** | Query-degrade/empty-result invariants (model-level; no live GUI) |
| Solomon | IN DEVELOPMENT | **PARKED** | Peer-network / search invariants at design time |
| Emerald plugin-customization | PLANNED (gated) | **PARKED** | Behind EMERALD-CORDIS-GATE |

---

## 1. Provident-Electron — the shared shell (EXISTING, Layer 1 base)

**Tier: MUST.** **Gating:** EXISTING → retrofitted (not baked-in), but because
it is the Layer-1 base template that every below project inherits
(`docs/architecture-overview.md` §5.1, component registry §4.1), the
opportunity is the single **highest-leverage retrofit in the suite**: embed the
live-browser PBT harness *once* in the template and every inheriting Electron
app (Astrographer, and any future shell) gets it for free.

**Embedding a live-browser PBT harness into the Electron template.** Adopt the
recommended composition from report `04`: a shared `launchApp(seed)` fixture
that (a) launches the shell via Playwright `electron.launch`, (b) optionally
uses `mockElectronMainProcessArguments` for deterministic headless/CI runs,
(c) seeds a local, in-memory/temp store so the same action sequence replays to
the same state (D2 determinism), and (d) exposes the **main-process extractor**
via `electronApp.mainProcess.evaluate(...)` merged into the renderer DOM model —
because an Electron app's state is split across a Node main process and the
Chromium renderer, and the main-process half is not in the DOM.

**Renderer-invariant checks.** The template's core is Provident-SSR rendering a
Provident graph into the renderer. Renderer-invariant properties the harness
asserts after every generated action:
- **Renderability** — any well-formed Provident graph renders without an
  uncaught exception / console error (Bombadil's default error channels).
- **Render determinism / idempotence** — re-rendering the same graph yields the
  same DOM (no stale partial state), the core of the "render is a function of
  the graph" assumption Provident-SSR asserts.
- **No orphan interactive state** — after navigation (Bombadil default forward/
  back), the view settles to a state consistent with the route (a state-machine
  temporal property).

**Local-first testable shell (D2).** The shell runs fully self-hosted
(main + renderer + local store on one machine), so every input is controllable
and the whole harness is offline-deterministic — a net testability win unique to
the "if it can be local, it should be local" constraint. No CI cloud service is
required (D2; contrast with Percy in report `05`, replaced by Loki).

**D1–D4 fit.** **D1:** Playwright (Apache-2.0), fast-check (MIT), Bombadil (MIT)
are all permissively licensed and link cleanly under AGPL-3.0. **D2:** harness is
self-hostable; runs offline; deterministic seeds. **D3:** the shared
`provident-graph/1` idempotency property and the D4 parity command set are the
interconnection glue this base enables. **D4:** the parity command set (run a
reference action through GUI and MCP, assert agreement) is designed here once
and inherited by Astrographer/Emerald/Astral. **Parity note:** security
configuration (GUI-only, per `04` and D4-CARVEOUT-SCOPE) is asserted to have
*no* MCP counterpart — a negative invariant the harness checks.

---

## 2. Astrographer — the Electron shell + RAG engine surface (IN DEVELOPMENT)

**Tier: MUST.** **Gating:** IN DEVELOPMENT → bake in NOW (the earliest bake-in
window of the MUST set; retrofit-after-ship would cost the most).

**Invariant-style properties already in the contract.** `docs/specs/astrographer.md`
names properties Bombadil is explicitly built for (§4.2.3 consistency
enforcement):
- **The core consistency invariant** — "a `fact`'s canonical `value` is the
  single source of truth; every `embed` that snapshots it must reflect the
  current canonical value, and every `link` must resolve to a live, non-stale
  target." Assert as a PBT invariant: **for any sequence of fact updates, no
  `FRESH` embed holds a stale snapshot and no `RESOLVED` link points at a
  missing/archived target.**
- **Reference resolution** — `embed` is `FRESH`/`STALE`; `link` is
  `RESOLVED`/`BROKEN` (§4.2.3). State-machine/classification property: a state
  is consistent iff every reference's persisted classification matches the
  live-recomputed one.
- **Delete integrity** — `deleteDocument` fails `DocumentInUse` while another
  document references it (§4.2.4). Universal invariant: **no dangling `BROKEN`
  reference is created by a legal delete.**
- **Publish gate** — `publishDocument` fails `UnresolvedReference` on any
  `BROKEN`/unstale-`STALE` reference (§4.2.3). Property: **a `PUBLISHED`
  document contains no unresolved/stale reference.**

**How a live-browser PBT harness explores the GUI + MCP surfaces (D4 parity).**
The D4 parity harness (report `04` §(b)) applies directly: model a wiki state;
generate a document/wik/publish edit action; run it through the **RAG/wiki GUI**
(`update_document`, `publish_document`, `push_to_astral`, §4.6.2) and through
the **corresponding MCP tools** (§4.5.1) from the same model state; assert the
resulting wiki state and thrown fail-states agree. This checks the consistency
invariant *from both surfaces* — a live contradiction between GUI and MCP
behavior is itself a failing property. The GUI-only security carve-out
(engine/push credentials, TLS, Firmament auth, §4.5.4) is asserted negatively
(no MCP tool exists for it).

**Temporal properties — streaming / async RAG.** Astrographer is the suite's
clearest temporal surface (report `04` §(b)):
- **`ragStream` (SSE, §4.3.2)** — property "a `ragStream` call settles the RAG
  panel from loading to results within a bounded window and closes with a
  `done` chunk (or a `type:'error'` chunk then close)." Bombadil's
  guarantee/sliding-window temporal vocabulary, or fast-check async predicates.
- **Engine connection state machine** — `CONNECTED`/`CONNECTING`/`UNAVAILABLE`/
  `DISCONNECTED` (§4.3.1): legal-transition property; `EngineUnavailable` vs
  `EngineError` present distinctly (§4.6.3).
- **Graph-traversal temporal/liveness** — a multi-hop `ragStream` terminates
  (`HopLimitExceeded`/`CycleDetected` when appropriate, never hangs, in
  `mode:'graph'`, §4.3.5). "Traversal never exceeds maxHops without resolving or
  failing" is a temporal invariant.

**D1–D4.** **D1:** all tooling permissive. **D2:** engine (Gnosis) and document
store are local; the harness seeds a local store; `ragStream` is local SSE
(engine is optional, §4.3.1 — a PBT property can assert "document store +
cross-link work with engine `UNAVAILABLE`"). **D3:** the `provident-graph/1`
push-idempotency property (§4.4.2) is the Astrographer→Astral handoff glue;
the D4 parity command set is the interconnection test. **D4:** see the parity
harness above.

---

## 3. Astral — the webhost serving PUBLISHED units (PLANNED)

**Tier: MUST.** **Gating:** PLANNED → bake PBT in from the first implementation
(cheapest possible window).

Astral is arguably the **purest PBT target** in the suite: a self-contained
state machine over hosted units plus an idempotent ingestion contract, with no
auth complexity at its core.

**Invariant / state-machine properties over the webhost (§4.1).**
- **Serving invariant** — a unit is served at `GET /<slug>` **iff** it is
  `PUBLISHED`; any other state returns page-not-found (§4.1). Live-browser
  explorer: generate unit-state transitions, then assert the served-vs-published
  agreement after each step (also a rendering invariant: the served HTML is the
  Provident-SSR render of the stored graph).
- **Hosted-unit state machine** — valid transitions exactly DRAFT→PUBLISHED,
  DRAFT→DELETED, PUBLISHED→UNPUBLISHED, PUBLISHED→DELETED,
  UNPUBLISHED→PUBLISHED, UNPUBLISHED→DELETED (§4.3); any other transition
  (e.g. PUBLISHED→DRAFT) is rejected (§6.5). A Proptest/fast-check model-based
  state machine is a *direct* encoding of this table.
- **Slug uniqueness invariant** — no two non-DELETED units share a slug; a
  publish/metadata update that would duplicate is rejected (§4.3, §6.4).
  Generate slug collisions and assert rejection.

**Properties over the graph-push idempotency contract (§4.2, decision
GRAPH-PUSH-FORMAT).** The canonical idempotency key `(unitId, revision,
contentHash)` maps to a small, exhaustive invariant suite:
- Re-push same `unitId` + same `contentHash` ⇒ **no-op** (success, no state or
  timestamp change).
- Push with a **different** `contentHash` ⇒ **updates** the unit (graph
  replaced, last-modified bumped); pushed state preserved (DRAFT stays DRAFT,
  PUBLISHED stays PUBLISHED).
- Push with a **lower** last-modified timestamp than the stored unit ⇒
  **rejected** (§6.3).
- **Content-hash consistency** — the stored `contentHash` always equals the
  SHA-256 of the canonical serialized graph (an integrity invariant the
  explorer re-checks every step).
- **Schema** — a push with an unknown `schema` version is rejected
  (`SchemaMismatch`, §6.1).

These are pure, seed-independent properties — the ideal first PBT suite and the
shared cross-tool contract (Astrographer push / Emerald export both exercise it,
D3).

**D1–D4.** **D1:** permissive tooling. **D2:** webhost runs local-first with no
Firmament dependency (§4.1); the harness runs the webhost + Playwright against
`localhost` offline. **D3:** the idempotency suite is the ingest side of the
interconnection contract. **D4:** the management surface (§4.3 list/get/publish/
unpublish/delete/update-metadata) + `astral_push_graph` MCP tools (§4.5) get the
GUI-vs-MCP agreement property; bridge config / creds / mTLS / mirroring keys are
GUI-only (§4.5, §6.7) and asserted negatively.

---

## 4. Emerald — the web-development app (PLANNED)

**Tier: MUST.** **Gating:** PLANNED → bake in. Emerald is the **clearest home of
"property-based designing"** in the suite: its authoring model is *already*
described as a state machine over a graph, which is exactly the substrate a
generator + invariant harness explores.

**Properties over the project state machine (§4.1).** Project states DRAFT /
EXPORTED / ARCHIVED; valid transitions exactly DRAFT→EXPORTED, DRAFT→ARCHIVED,
EXPORTED→DRAFT (re-open), EXPORTED→ARCHIVED; any other (ARCHIVED→EXPORTED,
ARCHIVED→DRAFT) rejected (§4.1, §6.5). Encode as a state-machine property:
- **Reachability / legality** — generated transition sequences only ever land
  on legal states; illegal targets throw.
- **Idempotent re-open** — EXPORTED→DRAFT→EXPORTED re-exports without side
  effects beyond a bumped revision.

**Graph-push idempotency (§4.2, decision GRAPH-PUSH-FORMAT).** Same core matrix
as Astral: re-export same unit id + same contentHash ⇒ no-op; different hash ⇒
update (EXPORTED stays EXPORTED); stale timestamp ⇒ rejected (§6.3). Property:
**an export never silently changes project state on a no-op**, and **pushing to
Astral via `emerald_export_page` MCP (§4.5) agrees with the GUI export button**.

**Preview rendering invariants (§4.1, D2).** `Preview project` renders via
Provident-SSR locally with no target. Properties:
- **Preview renderability** — any editable graph previews without crash; an
  edit stays renderable (no illegal graph state).
- **Preview ↔ export agreement** — the previewed render is the canonical
  Provident-SSR render of the *same* graph that would be exported (no
  preview/export divergence). This is the "design-workflow property capture":
  **"what you preview is what you export"** is a universal invariant a
  live-browser explorer checks after every generated edit.

**Design-workflow property capture.** Because preview is local-first (D2) and
provides the authoring loop, the property harness is the place to *pin design
workflow rules* as always-true invariants (mirroring report `05`: design
properties become machine-checkable) — e.g. any edit toggling a shared value
re-renders all dependents consistently (a property over the Provident graph
model Emerald edits).

**Cordis gate invariant (§4.3).** While EMERALD-CORDIS-GATE is CLOSED, no
plugin-customization operation is exposed through GUI *or* MCP, and no
plugin-customization state is reachable (§4.3, §6.6). This is a **negative
invariant** the harness asserts (like the D4 carve-out). **Tier: PARKED** for
the plugin-customization portion specifically — the gated feature is
BLOCKED/not-specified until Provident-Cordis lands (§7.4, decision
EMERALD-CORDIS-GATE); the non-gated Emerald core (state machine, idempotency,
preview) remains **MUST**.

**D1–D4.** **D1:** permissive. **D2:** preview + harness fully local (no Astral/
Astrographer needed to author, §4.1). **D3:** export idempotency + open/export
edges to Astral/Astrographer (#4/#15/#21) are the interconnection properties.
**D4:** the `emerald_*` MCP surface (§4.5) is parity-tested against the GUI;
target credentials / TLS are GUI-only (§4.5), asserted negatively.

---

## 5. Other web / model tools — brief applicability notes

### 5.1 Horoscope — the dashboard (PLANNED) — **SHOULD**
A configurable dashboard collating data sources via Augur + MCP
(`docs/specs/horoscope.md`). Primary property surfaces:
- **Data-source cache state machine** — each widget's cached/`last-good` state
  on source failure (error indicator + stale-but-shown, §4.4/§6.4): invariant
  "a widget never shows data it marks stale as authoritative without a stale
  indicator."
- **Temporal refresh** — widget refresh settles within a window; cache
  invalidation marks stale.
- **D4 parity** — dashboard queries over MCP (§4.5 `mcp` data source) agree
  with the rendered GUI; data-source credentials GUI-only (§4.5), asserted
  negatively.
PLANNED → bake in. A live-browser explorer exercising the dashboard widgets fits
Bombadil's click-on-clickables + error-channel model directly.

### 5.2 Mystery — the message board (PLANNED) — **SHOULD**
A message board that crosslinks information references from other apps by post
topic. Property surfaces:
- **Topic crosslink reference integrity** — every cross-app reference a post
  carries resolves to a live target (mirrors Astrographer's `link`/`embed`
  resolution; a broken crosslink is a `BROKEN`-class property violation).
- **Post/publish idempotency** — publishing/re-posting the same logical post
  does not duplicate.
- **D4 parity** — post/draft/read operations over MCP agree with the GUI.
PLANNED → bake in; lighter than the MUST core but the cross-reference-integrity
invariant aligns with D3 (crosslinking across apps is the selling point).

### 5.3 Firmament — the backend bridge (PLANNED) — **SHOULD**
Firmament is backend/remote (no live browser), but it **already declares two
literal property-invariants** in `docs/specs/firmament.md`:
- **no-store invariant** (§4.1.1, fail-state FS-6) — the tunnel/address-proxy
  must never persist bridged payloads outside the optional offline cache.
- **mirroring invariant** (§4.3, FS-5) — in mirroring mode the Firmament host can
  never hold the private key / plaintext.
- **Bridge state machine** — DISCONNECTED/CONNECTING/CONNECTED/OFFLINE-CACHED/
  FAILED; offline-cache staleness marking.
These are **model-level PBT invariants** (fast-check/Proptest over the bridge
state), not live-browser (no GUI for Bombadil). Asserting the two
security-relevant invariants as always-true properties is high-value and
low-cost. **SHOULD** (model-level); Bombadil live-browser N/A. Bridge auth / mTLS
/ mirroring keys are the D4 carve-out (GUI-only) — asserted negatively.

### 5.4 Zodiac — the remote RAG companion (PLANNED) — **PARKED**
A backend/remote, web-crawled, pre-graphed/vector-embedded RAG source replying
to Astrographer (`docs/specs/zodiac.md`). Properties worth capturing at design
time:
- **Query-degrade invariant** — when Zodiac is unreachable, a query degrades to
  local-only results rather than erroring (Astrographer §4.3.2 `source` union;
  empty-result is a *valid* state, not an error).
- **Crawl / pre-graph idempotency** — re-crawling / re-indexing the same source
  is idempotent (no duplicate nodes).
**But:** Zodiac is remote/additive (D2), has no web GUI for a live-browser
explorer, and is not scheduled to land before the MUST core. **Tier: PARKED** —
capture the two invariants as model-level properties when it reaches design;
skip Bombadil entirely (no interactive surface). Revisit on scheduling.

### 5.5 Solomon (IN DEVELOPMENT) — **PARKED**
Decentralized peer-network search (no web GUI). PBT applies at the model level
over peer state / search-result consistency (a search returns the same result
set for the same query+graph state — a determinism/agreement invariant), but
there is no live-browser surface for Bombadil. **PARKED** — revisit at design;
lower priority than the MUST web/app core.

### 5.6 Beyond the named surfaces (brief)
- **Augur** (event broker): event-envelope / publish-subscribe idempotency and
  ordering invariants (duplicate `event_id` no-op, §4.2.4 of augur.md) are pure
  model-level PBT; no live GUI. **PARKED** model-level.
- **Gnosis** (production RAG engine, replaces Incanter): the engine's
  consistency/fact/citation and retrieval-stack invariants are the natural
  home for **model-level PBT on the engine itself** (fuzz the query/stream
  surface), supplementing the Astrographer-shell live-browser suite. Worth
  tracking as the engine (Rust) matures — **WATCH**, not yet MUST.
- **Alchemist / Provident-Cordis / Provident-DSL:** substrate / gated —
  **PARKED** behind EMERALD-CORDIS-GATE; Cordis's own idempotency axioms are
  themselves PBT-checkable once they land (`provident-cordis.md` G1–G8).

---

## 6. Cross-cutting: the two suite-wide properties

**6.1 The D4 parity invariant (all GUI-bearing tools).** "Every non-security
action performed through the live GUI and the live MCP endpoint from the same
reference state yields an identical resulting state and error set" — asserted
as a live-browser property on Astrographer, Astral, Emerald, Horoscope, Mystery
(respecting each tool's D4-CARVEOUT-SCOPE set as a *negative* invariant). This
is where a Bombadil-style extractor+action-generator earning its keep matters
most: it generates the full action space over both surfaces and checks agreement
continuously rather than with a handful of hand-written examples.

**6.2 The `provident-graph/1` idempotency contract (all push participants).**
The `(unitId, revision, contentHash)` key is the same across Astrographer push
(§4.4.2), Astral ingest (§4.2), and Emerald export (§4.2). A single property
suite — no-op on repeat, update on new hash, reject-on-stale, integrity of the
stored hash — validated once serves all three producers/consumers (D3). Any
future producer (e.g. Familiar's knowledge route via Astrographer, decision
FAMILIAR-F5-ROUTING) inherits it without new test design.

---

## 7. Recommended sequencing

1. **NOW (highest leverage, lowest cost):** bake the shared Playwright
   `electron.launch` + fast-check harness into **Provident-Electron** (retrofit
   the base; one-time) and into **Astrographer** (IN DEVELOPMENT — earliest
   bake-in of the MUST set). Land the D4 parity command set here.
2. **At first implementation (PLANNED MUST):** ship **Astral** with the
   `provident-graph/1` idempotency + slug-uniqueness + serving-invariant suite
   as part of its definition-of-done; bake the same suite into **Emerald**
   along with its project state machine + preview/export agreement.
3. **Next:** **Horoscope**, **Mystery**, **Firmament** (SHOULD) model/state +
   parity properties.
4. **At design milestones:** capture **Zodiac** / **Solomon** / **Augur** /
   **Gnosis** model-level invariants.
5. **Park** Bombadil itself as **WATCH/PENDING** pending maturity (shrinking,
   custom actions, setup/cleanup hooks, an Electron main-process bridge) — the
   suite's harness architecture (Playwright + fast-check) already implements
   Bombadil's loop, so adopting Bombadil later is a mechanical swap if/when it
   matures (report `00` roadmap features: custom actions, shrinking, fuzzing,
   deterministic system testing).

---

## Sources cited

Primary (suite contracts — this section is planning-only, no tool source):
- `docs/architecture-overview.md` — component registry §4, layering §5 (L1
  Provident-Electron base), integration summary §7, open questions §8.
- `docs/decisions.md` — D1–D4, GRAPH-PUSH-FORMAT (provident-graph/1 idempotency),
  D4-CARVEOUT-SCOPE, EMERALD-CORDIS-GATE, GNOSIS-ENGINE, MCP-SURFACE-DEFERRED,
  SOLOMON-TRUST-PHASING.
- `docs/specs/astrographer.md` — §4.2 consistency invariant/publish gate,
  §4.3 RAG/temporal + engine state machine, §4.4 graph-push idempotency,
  §4.5.1 MCP surface, §4.6 GUI parity, §5 edges #2/#15/#21.
- `docs/specs/astral.md` — §4.1 webhost states + serving, §4.2 idempotency,
  §4.3 management surface / valid transitions / slug uniqueness, §4.5 MCP,
  §6 fail-states.
- `docs/specs/emerald.md` — §4.1 project state machine + preview, §4.2 export
  idempotency, §4.3 Cordis gate invariant, §4.5 MCP surface, §6 fail-states.
- `docs/specs/horoscope.md` / `mystery.md` / `firmament.md` (no-store +
  mirroring invariants, bridge states) / `zodiac.md` / `solomon.md`.

Companions in this thread:
- `04-electron-testing` — Playwright electron.launch + mainProcess.evaluate
  + D4 parity harness + temporal properties; Bombadil WATCH.
- `05-design-invariant-testing` — design/state-machine invariants +
  Loki-over-Percy D2 note + D4 "model once, drive GUI+MCP".
- `02-live-browser-exploration`, `03-web-pbt-tool-landscape`,
  `00-source-distillation` — Bombadil loop mechanics and landscape.

---

## Limitations

This report covers **F6 only** — the per-tool suite-application map. It synthesizes
the already-pinned contracts (`docs/specs/*.md`) and the `00`–`05` companions; it
does not re-derive Bombadil API details (see `00`/`02`) or the Electron/design
landscape (see `04`/`05`). **Recommendation tiers here are directional priorities,
not specs or decisions** — a per-tool adoption still requires its own
proposal→review→spec passage per the gate topology. Tooling maturity (Bombadil
beta) may evolve. Zodiac/Solomon/Augur/Gnosis items are PARKED/WATCH, not
committed. This repo holds no tool source; any tool-change lead found here maps
to `docs/defects.md` + `docs/HANDOFF.md`, never patched in this repo.
