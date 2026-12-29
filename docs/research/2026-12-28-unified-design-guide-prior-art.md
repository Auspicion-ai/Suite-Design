# Unified Design Guide — Prior-Art & Gap Research Notes

**Topic:** What already exists in the suite's foundation and adjacent tool repos against the four
parts of the user-dictated **Unified Design Guide** (`docs/specs/unified-design-guide-proposal.md`
§2, scoping answers §3): (1) the Provident Electron/Node app pattern (event broker · panes/stage
templates · storeroom writes · constraints/cascades · listeners), (2) the five AI-tooling levels,
(3) fast/mid-grade/heavy model-tier presets, (4) the no-context-chatbox rule.
**Date:** 2026-12-28
**Status:** INTAKE RESEARCH — input to the Unified Design Guide proposal-review gate
(role_l0_research; findings only, no design, no tracker/decision rows written by this pass).
**Scope:** Read-only survey of this repo (`docs/`, `AGENTS.md`) plus the adjacent repos
`Provident-Electron`, `Provident-Storeroom`, `Provident-Node`, `Emerald`, `Augur`, `Runestone`,
`Astrographer`, `Gnosis`, `Zodiac`, `Horoscope` under `/media/ryanr/Shared Files/Projects/`.
**Source:** local repo inspection only (`glob`/`grep`/`read`; **no builds, no tests, nothing
modified** outside this note). Every claim carries a `repo/path:line` citation; "not found" is
stated as not found rather than inferred.

---

## 1. Scope & method

### 1.1 What was inspected

| Repo | Stack / identity at inspection | What was read |
| --- | --- | --- |
| `Auspicion Suite` (this repo) | Top-level architecture docs | `AGENTS.md`; `docs/specs/unified-design-guide-proposal.md`; `docs/architecture-overview.md`; `docs/decisions.md`; `docs/pending.md`; `docs/integration-matrix.md` §5; `docs/specs/{gnosis,emerald,astrographer,zodiac,familiar,…}.md`; grep sweep of `docs/` for the guide's own vocabulary |
| `Provident-Electron` | `provident-electron@0.7.0`, published public, AGPL-3.0 (`package.json:2-3,58,5`); Electron shell + module system + MCP | `docs/guides/modules.md` (the implementer guide); `docs/L2/module-channel/interface.md`; `docs/L3/module-channel/{design,signatures}.md`; `docs/L2/module-system/{interface,storage}.md`; `docs/L2/mcp-surface/interface.md`; `docs/L1/modularity.md`; `docs/guides/forking.md`; `docs/web-host.md`; `src/main/storeroom.ts`; `src/shared/{module-broker,store-realm,types}.ts`; `src/main/operator-settings/index.ts` |
| `Provident-Storeroom` | Root manifest is a **private instrument harness** (`package.json:2-6`); the deliverable is the JS binding `provident-storeroom` (`bindings/js`) over a Rust `storeroom-native` crate | `bindings/js/index.d.ts` (the authored type declaration); `bindings/js/README.guide.md` (grep); `scratch/n7-*.txt` gate-6 evidence; `Cargo.toml` |
| `Provident-Node` | `provident-webhost@0.1.1`, AGPL-3.0-only, "contract-parity with provident-electron@0.7.0" (`package.json:2-4,6`); Node-only host + `strata/` corpus | `package.json`; `strata/L1/implementation-plan.md`; `strata/L1/module-map.md`; `strata/L2/module-system/interface.md`; `strata/L1/reviews/*` (grep) |
| `Emerald` | Provident-Electron module app (modules `emerald-editor`, `emerald-git`, `emerald-intelligence`, `emerald-refactor`, `emerald-tests`) + its own `strata/` corpus | `strata/canonical/contracts.json` (`aiTiers`, `reviewPolicy`); `src/shared/emerald/ai-tier.ts`; `src/mcp/{gate,review,parity,principal}.ts`; `src/modules/emerald-editor/{review-actions,review-pane,review-store,settings,manifest.json}`; `strata/L1/feature-requests/FR-EMERALD-01-review-required.md`; `strata/L1/reviews/architectural-decisions.md`; tests glob |
| `Augur` | Rust event broker (IN DEVELOPMENT) | `src/lib.rs` (channel grammar, principals, dispatch/translate, publish/poll) |
| `Runestone` | Node-first studio app, Electron parity target (`package.json:1-10`); `strata/` corpus (313 md files) | `package.json`; `src/modules/runestone-models/**`; `src/modules/runestone-studio/lib/{types,validation,projections}.ts`; `strata/L2/model-provider/interface.md` |
| `Astrographer` | Electron shell (`package.json:2-3` still names `provident-electron@0.1.0`), Gnosis-backed RAG | `src/main/embeddings.ts`; `src/main/{main,mcp-server}.ts`; `src/shared/types.ts` |
| `Gnosis` | Rust production graph/vector engine (`Cargo.toml:1-6`) | `Cargo.toml`; `src/store/mod.rs`; `src/provider.rs`; `src/bin/{gnosis_server,gnosis_eval,gnosis_relate_server}.rs` |
| `Zodiac` | Node/TS + Postgres remote RAG companion (`package.json:1-21`) | `package.json`; `src/` grep for LLM/embeddings; `docs/specs/zodiac.md` (suite spec) |
| `Horoscope` | **README only** (2 lines: "Dashboard application for Auspicion suite") | `README.md` |
| `Familiar` | **Directory does not exist** under `/media/ryanr/Shared Files/Projects/` (`glob` → `No such file or directory`) | — |

### 1.2 What was **not** found (explicitly)

- **No `docs/specs/runestone.md`** in this repo. The full `docs/specs/*.md` listing contains no
  Runestone, Mystery, or Alchemist contract file; Runestone appears only in
  `docs/architecture-overview.md` §4.2/§5.2 (registry + layering) and in its own repo's `strata/`
  corpus (`Runestone/strata/**`, 313 `.md` files). Runestone therefore has **no suite-level
  behavior contract** to amend at the spec gate.
- **No `Familiar` repo** on disk (PLANNED component; spec exists at `docs/specs/familiar.md`).
- **No `Horoscope` implementation** (README only; spec at `docs/specs/horoscope.md`).
- **No `docs/research/` note on AI-tooling levels, model tiers, or chatbox UX** precedes this one.
- **No occurrence** of `AI Disabled`, `Non-Generative Only`, `Support Only`, `Approval Required`,
  `fast/mid-grade/heavy`, `preset`, or `chatbox` anywhere in `docs/` **except**
  `docs/specs/unified-design-guide-proposal.md` itself (grep sweep over `docs/`).
- Two doc-vs-repo observations worth a tracker pass (not acted on here):
  1. `docs/decisions.md` row **PROVIDENT-WEBHOST-0.1.0-PUBLICATION** (2026-12-27) pins
     `provident-webhost@0.1.0`; the working tree's `Provident-Node/package.json:3` reads
     **`0.1.1`**.
  2. `Provident-Storeroom`'s binding comments repeatedly cite `docs/specs/storeroom-*/…` and
     `docs/L3/…` pages (`bindings/js/index.d.ts:2,13,25`); **no `docs/` directory exists** in that
     repo at inspection, so those contract pages are not resolvable from the repo.

### 1.3 Method caveats

- The shell tool was unavailable in this session; discovery was `glob`/`grep`/`read` only.
  `/media/ryanr/Shared Files/Projects/` contains an unreadable sibling
  (`Attention Defense System/postgres_data`, permission denied), so every search was scoped
  per-repo.
- `node_modules/` in `Provident-Electron` and the Rust `target/`/`.cargo-home/` trees in
  `Provident-Storeroom` dominate naive globs; all greps were scoped to `src/`, `docs/`,
  `strata/`, `bindings/`, or filtered by extension.
- `Provident-Storeroom/scratch/` is gate evidence, not a contract; it is cited only where the
  binding's own declaration does not state the behaviour, and is labelled as such.

---

## 2. The Provident foundation pattern as it actually exists

**Verdict up front: four of the guide's five part-1 terms have a concrete, implemented,
published meaning; two have *two* candidate meanings in the suite and the guide does not
disambiguate.**

### 2.1 "Panes / stage templates" — concrete, implemented

The foundation's presentation vocabulary is a **module-declared** set, not a template engine:

- A module is a JSON **manifest** + optional main half (`entry`, a function-STRING) + optional
  client half (`client`, a function-STRING) (`Provident-Electron/docs/guides/modules.md:14-17`).
  Nothing else is a module: "no file in the app, no bridge route, no second store"
  (`modules.md:16-17`).
- **Panes** are declaration table rows: `panes` = `{paneId, head, body, zone?, width?, height?,
  constraints?, listeners?}` (`modules.md:156`). A pane declares three node ids and optionally a
  zone; a pane whose `zone` is outside the composed set is dropped and named
  `pane-zone-undeclared` (`modules.md:399-402`). **Zones** are
  `{zoneId, size, axis?}` (`modules.md:157,402`).
- **"Stage template" is not a literal foundation term.** The nearest implemented concepts are:
  (a) **tab `templates`** — `{key, stage, label, target, constraint?, listener?}` — where `stage`
  is a *builder ACTION* called once with no arguments at composition and required to return the
  stage page's non-empty page-id string (`modules.md:159,280-284`); and (b) **stage pages**
  authored through `ctx.render.stage(pageId).author(forest)` (`modules.md:117,134-136`). A
  non-matching return is refused `template-stage-not-a-page` (`modules.md:283-284`).
- **Layout authority** is `capabilities.tiles` — nested `{id, kind:'pane'|'zone'|'stage'|'layout'|
  'chrome', axis?, size?, minSize?, children?}` (`modules.md:171,403-410`).
- **Rendering is an author/intent pipeline, not direct DOM writes**: modules author a forest via
  `ctx.render.pane(id).author(forest)` / `ctx.render.stage().author(forest)`; the foundation is
  the only writer, runs dependency-gated interceptors, validates, and applies incrementally
  (`modules.md:173-240`). The applied render is reported by a module-targeted
  `pane-rendered` / `stage-rendered` event carrying `{kind, module, template, nodeId,
  revision}` (`modules.md:259-265`).
- Published across both runtimes: Node parity target is `provident-electron@0.7.0`
  (`Provident-Node/package.json:4`), and Provident-Node declares the same
  `panes`/`zones`/`templates`/`tiles` normalized into the approval snapshot and registration
  frame (`Provident-Node/strata/L2/module-system/interface.md:59`, D-22 ruling).
- **Maturity:** IMPLEMENTED and published (Electron 0.7.0, `package.json:2-3,58`; Node
  `provident-webhost@0.1.1`, `package.json:2-3,58`). The Node side's `strata/` corpus is
  recorded as IMPLEMENTED in `docs/decisions.md` (PROVIDENT-WEBHOST-0.1.0-PUBLICATION).

### 2.2 "Event broker" — **two different brokers; the guide's term is ambiguous**

Two distinct things in this suite are called the event broker:

**(A) The Provident foundation's inter-module broker (implemented, in-process + IPC).**

- The grammar file is `Provident-Electron/src/shared/module-broker.ts`:
  `BrokerEvent {name, span, from, data?, replyTo?, path?}`,
  `Subscription {name, owner, filter?, policy?}`,
  `BrokerRecord {seq, at, name, span, from, subscriber?, outcome, attempt?, durationMs?,
  blockedBy?, data?}`, `DeliveryPolicy`, `ConstraintDeclaration` (one edge: `after` XOR
  `transform`), `RequestDeclaration` (`Provident-Electron/docs/L3/module-channel/signatures.md:22-33`;
  `docs/L3/module-channel/design.md:35`).
- The routing rule is `createBrokerRouter({side, send, onRecord, limit})` with
  `subscribe`/`dispatch`/`receive`; **subscription-routed and kind-blind**: the routing key is the
  event's `name`, correlation is `replyTo`, and the kind set is *empty*
  (`docs/L3/module-channel/design.md:44`; `docs/L2/module-channel/interface.md:3,76`).
- The **module-facing API** is one member on both ctx halves: `ctx.events`
  (`emit(name, data, {quiet?})` / `on(name, fn)`), emitter-namespaced, `provident.*` reserved,
  broadcast to every listener on both sides (`modules.md:95,114`; decision rows `CH-119`
  `D-375`, `CH-121` `D-377` in `docs/L1/modularity.md:139,141`). **`ctx.call` never leaves the
  caller's module** — "the event bus is the only inter-module channel" (`modules.md:113`), and an
  explicit ruling refused a second inter-module channel (`docs/L1/modularity.md:202`,
  `CH-182`/`D-446`: "UR-08 REFUSED (the event broker is the only inter-module channel; `D-14`
  stands)").
- The journal is one record shape with a bounded ring; `provident.broker.journal` is the
  agent's read of it (`docs/L2/module-channel/interface.md:67-79,106`;
  `docs/L3/module-channel/design.md:70`).
- **Maturity:** IMPLEMENTED, published in `provident-electron@0.7.0`; carried into Provident-Node
  (module-channel + event-journal subdivisions, `Provident-Node/strata/L1/module-map.md`).

**(B) Augur — the suite-wide inter-service broker (IN DEVELOPMENT, Rust, separate process).**

- `Augur/src/lib.rs:11-125` defines the **channel grammar**: three dot-separated segments
  (`derive_app(app,module,event)` → `<app>.<module>.<event>`; `derive_host(app,event)` →
  `<app>.host.<event>`; `derive_connector(id,event)` → `connector.<id>.<event>`), with
  percent-style segment encoding and a length/grammar validator (`validate`, ≤249 chars).
  `to_kafka_topic(channel)` returns the channel string unchanged — topic-per-channel
  (`lib.rs:121-124`, matching the `BROKER-MAPPING` decision in `docs/decisions.md`).
- Authorization is principal-scoped: `Principal` with `add_grant(channel, actions)`
  (`lib.rs:162,262`); principals are operator / agent / bridge / connector
  (`lib.rs:179-245`).
- The publish/subscribe surface is Rust-side: `dispatch` / `dispatch_transport`
  (`lib.rs:1792,1821`), adapters (`adapters.rs`, `kafka_adapter.rs`), translation
  `translate_inbound` / `translate_outbound` (`lib.rs:1340,1400`), and outbound/inbound ticks
  (`OutboundJob::publish` `lib.rs:6787`, `InboundPoll::poll` `lib.rs:6808`).
- **Maturity:** IN DEVELOPMENT; `docs/pending.md` D15 records an open ruling on its scheduler
  (decision D-16 names Tokio; the code uses `std::thread`).

**Gap for the guide:** part 1 says "inter-module communication happens by way of the event
broker". Inside a Provident app that is **(A) the foundation module broker**; across apps it is
**(B) Augur**. The guide names neither and the two have different envelopes, different channel
grammars, different authorization models, and different maturity. See §5/§7.

### 2.3 Storerooms, writes, constraints, cascades — concrete, with one term that does not exist

**Storeroom** — the `provident-storeroom` store: a single module-level export `storeCreate`
returning an instance with **14 own members** — `read`, `readLiteral`, `write`, `delete`,
`rollback`, `listen`, `unlisten`, `addConstraint`, `constraintOn`, `constraintOff`, `register`,
`constraints`, `removeListener`, `removeConstraint`
(`Provident-Storeroom/bindings/js/index.d.ts:9-21,66-86`). Addresses are path-segment arrays of
string keys or non-negative integers (`index.d.ts:170`); tiers are exactly
`'mem' | 'file' | 'temp'` (`index.d.ts:179`). The store is constructed from a closed key set
`journalLength`, `listeners`, `filePath?`, `constraints?`, `saveCall?`, `initialImage?`
(`index.d.ts:208-403`). Failure is one thrown plain object `{status, message, log, address}`
from a closed status set that includes `ConstraintListInvalid`, `ConstraintBodyThrew`,
`ConstraintRefusedAtRegistration`, `ConstraintPassRefused`, `ListenerBodyThrew`
(`index.d.ts:506-530,582-611`).

Wiring into the foundation: the Electron main process has one **storeroom seam**
(`Provident-Electron/src/main/storeroom.ts:1,73` — `storeCreate` from `provident-storeroom`),
the renderer realm store is the WASM arm (`src/shared/store-realm.ts:38` —
`@auspicion/provident-storeroom-js-wasm`), and the operator settings store is "ONE
`provident-storeroom` instance of its own … no MCP path resolving into it"
(`src/main/operator-settings/index.ts:1-3`, D-18). The app has exactly two store crossings
(`src/renderer/view-client.ts:14`).

**Writes** — `write(address, tier, value, commit?)` is a **commit**: the store evaluates the
triggered constraints first, and listeners are delivered only once every constraint has passed,
never inside the write verb's window (`Provident-Storeroom/bindings/js/index.d.ts:242-245`;
behaviour driven in a real Node process in `Provident-Storeroom/scratch/n7-ordering-demo-gate6-run-gate6d-console.txt:31-32,55-59`).
A write that fails on constraints **discards the listeners** and rolls the attempt back
(`scratch/n7-…:59`, arm `KC-3`). One commit's work shares one message log; **a listener's own
write opens a fresh log** (`index.d.ts:546-555`, D-53).

**Constraints** — `addConstraint(pair, fn)` where `pair = {id, address}` and the `id` **is the
pair's handle** (`index.d.ts:343-347`, D-23/D-24/D-27). The body returns one of **three
outcomes**: `true` (pass), `{message, repair}` (repairable violation; `repair` may answer
`{ok:true, op?}`, `void`, or `{ok:false, message}`), or `{message}` (unrepairable)
(`Provident-Electron/docs/guides/modules.md:504-506`). **A constraint is a guard, not a
transform** — it can accept or refuse a value but cannot rewrite it (`modules.md:517-518`).
Module-authored constraints are scoped to the module's declared addresses (`modules.md:380-389`,
D-466/D-468); a pair outside that scope is `constraint-foreign`, a foundation-namespace pair id
is `constraint-id-refused` (`modules.md:351,386-387`). Three of the store's refusal codes are
constraint-specific (`ConstraintBodyThrew` rank 18, `ConstraintRefusedAtRegistration` rank 19,
`ConstraintPassRefused` rank 20; `index.d.ts:451-473`).

**"Cascade" has no storeroom meaning.** Three unrelated uses of the word exist:

1. **Storeroom delete cascade** — deleting an address removes its node; a bound strict descendant
   fires because "the cascade removed its node" (`Provident-Storeroom/bindings/js/README.guide.md:726`).
2. **Render apply/dispatch cascade** — the engine's dirtied-node set from a dispatch
   (`Provident-Electron/src/renderer/runtime.ts:431,1055`; `src/shared/types.ts:39`
   "Node ids dirtied by the dispatch's apply cascade"), and the "destroy cascade"
   (`runtime.ts:1055`).
3. **Emerald's cascade refactor** — `emerald-refactor`'s plan/apply, which refuses without a
   single-use preview token: `CascadePreviewRequired` (`Emerald/src/modules/emerald-refactor/plan.ts:626`;
   `Emerald/src/modules/emerald-git/preview-store.ts:84`), with the direct-apply stale refusal
   named `CascadePlanStale` (`Emerald/strata/L1/reviews/architectural-decisions.md:180`).

The nearest implemented machinery to the guide's "imposing constraints to cascade changes
appropriately" is therefore **three** things, none of which is called a cascade:
(a) the constraint `repair` hook (`modules.md:474-506`), (b) the **broker's `ConstraintDeclaration`
graph** — `after` XOR `transform` edges that order the broker's fan-out in waves, where a
missing prerequisite is `blocked`, a chained block is `skipped`, and a `transform` is an invoked
step that may replace the target's data (`Provident-Electron/docs/L3/module-channel/design.md:35,137`;
`docs/L2/module-channel/interface.md:3,100,126`; decisions D-373/D-376), and (c) Emerald's
cascade-plan/preview-token refactor pipeline. Note that (b)'s "constraint" is an **ordering**
constraint on broker deliveries, **not** a storeroom value constraint — the two share the word
and nothing else.

**Listeners** — `listen(handle, addresses, name?)` + `register(handle, (address, name) => …)` +
`unlisten`/`removeListener` (`index.d.ts:16-19`; `modules.md:368-379`). Their body is the
**channel's**: the host registers a body that publishes the module event `store-changed`, and
the module's handler is a broker subscription — the store never holds the module's function
(`modules.md:373-375`; `docs/L1/modularity.md:228`, `CH-209`/`D-471`). A declaration path also
exists (`capabilities.listeners` + `ctx.onDelivery`) for main-store delivery
(`modules.md:159,109,361-362`). The declared constraint/listener pairs and the module's own
pairs are removed on deactivation or source change (`modules.md:553-555`).

### 2.4 Guide-term → existing-meaning table (part 1)

| Guide term | Existing concrete meaning? | Where | Maturity |
| --- | --- | --- | --- |
| "Provident Electron/Node foundation apps" | Yes — `provident-electron@0.7.0` and `provident-webhost@0.1.1` (parity target 0.7.0) | `Provident-Electron/package.json:2-3`; `Provident-Node/package.json:2-4` | published/implemented |
| "event broker" | **Ambiguous** — foundation module broker (`ctx.events` over `BrokerEvent`) **or** Augur | `modules.md:95,113-114`; `Augur/src/lib.rs:11-125` | implemented / in development |
| "panes" | Yes — `capabilities.panes`, pane/zone ids, `pane-rendered` | `modules.md:156,399-402,259-265` | implemented |
| "stage templates" | **Not a literal term** — nearest: tab `templates` with a `stage` builder action + stage pages | `modules.md:159,280-284,117,134-136` | implemented (under other names) |
| "storerooms" | Yes — `provident-storeroom` (`storeCreate`, 14 members, mem/file/temp tiers) | `Provident-Storeroom/bindings/js/index.d.ts:9-86,170,179` | implemented/published binding |
| "writes" | Yes — `write(address, tier, value, commit?)`, a commit with constraint-then-listener ordering | `index.d.ts:15,242-245`; `scratch/n7-…:31-32` | implemented |
| "constraints" | Yes — `addConstraint({id,address}, fn)`; guard-not-transform; three outcomes; `ConstraintPassRefused` | `index.d.ts:343-347,506-530`; `modules.md:504-518` | implemented |
| "cascade" | **No storeroom/constraint-cascade term**; three unrelated uses (delete cascade; render apply cascade; Emerald refactor preview) | `README.guide.md:726`; `src/shared/types.ts:39`; `plan.ts:626` | mixed |
| "listeners" | Yes — store listeners + broker delivery table + `onDelivery` | `index.d.ts:16-19`; `modules.md:109,368-379` | implemented |

### 2.5 MCP surface of the foundation (context for D4)

- Electron: `ALL_TOOLS` **31**, `RpcMethod` union 30, default-gated subset 10, six groups, plus a
  **dynamic half** — one `module:<name>.<tool>` per registered module tool and app-owned public
  aliases (`Provident-Electron/docs/L2/mcp-surface/interface.md:3,98,103`).
- Node: **32 tools / 3 resources / 6 groups** (`read`, `dispatch`, `graph`, `code`, `module`,
  `data`), default grant `read+dispatch`, stdio + HTTP Streamable at `POST /mcp`, plus
  `provident.stream` bounded hints and `GET /mcp/stream`
  (`Provident-Node/strata/L1/implementation-plan.md:133`; `strata/L1/module-map.md:23`).
- Node records a **tool-exposure metadata** model (`mcpExposed` / `guiOnly` / `adminOnly`)
  (`implementation-plan.md:89`, D-40) — the existing vocabulary for "some tools are not
  MCP-exposed", which is what the guide's tier-based lockout would generalise.

---

## 3. Emerald approve/reject/retry semantics, as implemented

Emerald is the **only** app in the suite that implements an approval workflow today, and it is
richer than the guide's one-line summary — and different from it in three specific ways.

### 3.1 The two mechanisms (they are orthogonal, not one five-level ladder)

Emerald has **two separate controls**, documented as independent:

**(a) AI permission tiers — a four-element capability ladder.** Canonical order
`['none', 'non-generative', 'non-code', 'full']`, each with a label and an `allows` sentence
(`Emerald/strata/canonical/contracts.json:647-676`: `none` = "no LLM, embedding, or decision
models; AI/embedding search tools unavailable"; `non-generative` = "embedding and decision
models only; semantic search and decision-scored attribution; no generative LLM functions";
`non-code` = "adds LLM fact creation, cross-linking, attribution proposals and other LLM tools
that do not alter visible or compiled code"; `full` = "adds LLM-generated comment/code edit
proposals in user space, applied only through explicit normal editor/refactor tools and gates").
Implemented as:

- `AiTier` type + `AI_TIER_ORDER` (`Emerald/src/shared/emerald/ai-tier.ts:4-7`);
  `validateAiTier` (`:9-17`); `requireAiTier(configured, required, …)`
  (`:19-37`) which refuses **`AiTierDenied`** with detail
  `'configured AI tier below tool minAiTier'` (`:34`).
- Per-tool floor `minAiTier` in the canonical tool catalog (`contracts.json:444-468`,
  e.g. `non-generative` / `non-code` rows) and in each module manifest
  (`Emerald/src/modules/emerald-intelligence/manifest.json:12,21,30,39`).
- Enforcement at the **MCP tool gate**, before the handler: if `entry.minAiTier !== null`, the
  principal's tier is compared and a failure returns `AiTierDenied`
  (`Emerald/src/mcp/gate.ts:257-265`).
- The configured tier is a **principal attribute**, validated closed from the host's principal
  resolver and never read from tool args (`Emerald/src/mcp/principal.ts:8,78-103`; `aiTier` and
  `minAiTier` are on the reserved-argument-key lists, `src/mcp/parity.ts:75`,
  `src/shared/emerald/validate.ts:199-200`).
- Design record: decision **D-09** — "four operator-configured AI permission tiers
  `none < non-generative < non-code < full`; canonical `aiTiers`, `toolCatalog.minAiTier`,
  `AiTierDenied`; full-tier code/comment proposals apply only through explicit editor/refactor
  tools and gates" (`Emerald/strata/L1/reviews/architectural-decisions.md:60`;
  `strata/L1/reviews/pass1-dispositions.md:48`).

**(b) Review Required — a boolean approval gate, independent of the tier.** Decision **D-19**
(the user's own feature request, quoted verbatim in the decision record:
`architectural-decisions.md:126`) is `FR-EMERALD-01`:

- "Add a **Review Required** policy setting under AI permission settings (operator/workspace-
  configured, never tool-argument controlled). **It is independent of the four AI tiers**
  (`none` < `non-generative` < `non-code` < `full`) and may be enabled with any tier"
  (`Emerald/strata/L1/feature-requests/FR-EMERALD-01-review-required.md:9`).
- Setting name `reviewRequired`; `configuredBy: 'operator/workspace AI permission settings
  (never tool args)'`; `appliesToOrigins: ['llm', 'mcp']`
  (`Emerald/strata/canonical/contracts.json:677-683`).

### 3.2 Exactly which "AI/MCP-driven changes" are covered today

- **Origin is trusted metadata, never an argument**: `ChangeOrigin = 'llm'|'mcp'|'human'` is
  carried on the invocation/gate/context and derived from authenticated transport and trusted
  proposal lineage (`contracts.json:825-829`; `FR-EMERALD-01:104`; `src/mcp/parity.ts:72` lists
  `origin`/`changeOrigin`/`actingAgent`/`review` as reserved arg keys).
  `validateOriginConsistency` runs in the gate (`src/mcp/gate.ts:326-338`), with
  `trustedLlmLineage` defaulting to "authenticated HTTP agent principals"
  (`gate.ts:326-327`).
- **Six gated tools** (`contracts.json:684-691`): `emerald.file.save`, `emerald.file.import`,
  `emerald.refactor.apply`, `emerald.attribution.propose`, `emerald.fact.compile`,
  `emerald.git.import_apply`.
- **Two staging triggers** (`src/mcp/review.ts:116-124`): (1) explicit human staging for
  `explicitHumanStaging.tools` (today `emerald.git.import_apply`,
  `contracts.json:848-859`), and (2) `principal.reviewRequired === true` **and** the tool is
  `reviewGated` **and** the origin is `llm` or `mcp` **and** the origin is in
  `appliesToOrigins`.
- Human edits are **not** gated unless routed through an explicitly staged tool
  (`FR-EMERALD-01:104`, contract `changeOrigin`).
- The gated call returns `{status:'review-required', reviewId, highlights, targets}` and does not
  claim the change committed (`FR-EMERALD-01:32`); staging creates no authority
  (`contracts.json:830-834`; `FR:77`).

### 3.3 States and transitions (exact names)

`PendingReview` (`FR-EMERALD-01:20-30`):

```
status: 'pending' | 'approved' | 'rejected' | 'revise-requested' | 'stale'
```

- Transitions the docs pin: creation → `pending` (`emerald.review.staged`);
  `pending` → `approved` (atomic commit) / `rejected` (discard, revert to prior) /
  `revise-requested` (supersede + ping the agent to retry); `pending` → `stale` **on expiry**
  (`contracts.json:817-823`: "transition: pending -> stale; candidateCleared: true;
  tombstoneRetainedUntil pruning/withdraw; pendingFilterExcludesStale: true;
  lateActionRefusal: ConflictError") and **on stale/conflict at approval**
  (`contracts.json:716,745`; `FR:58`), with zero mutation in both cases.
- Bulk actions: `approve-all` / `reject-all` / `revise-all`
  (`contracts.json:710-714`); bulk scope is the active filtered snapshot only, revalidated
  against `{filter, reviewIdSnapshot, expectedCount}` with a changed set refusing `ConflictError`
  (`contracts.json:734-748`).
- Expiry/queue limits: `MAX_PENDING_REVIEWS`, `MAX_PENDING_REVIEW_AGE_MS`,
  `MAX_REVIEW_COMMENT_CHARS`; `reviewIdPattern ^rev-[a-f0-9]{16,64}$`; queue full refuses
  `OversizeInput` (`contracts.json:806-823`).

### 3.4 Action semantics and the "retry" name

The exact semantics table (`FR-EMERALD-01:46-58`): **Approve** commits atomically
(conflict-checked) and drops highlighting; **Reject** discards and reverts (a change with no
prior state stays absent — nothing in authority to delete); **Revise** discards/supersedes the
pending item **and pings the acting agent to try again**; a non-empty comment is **always**
logged as an event (`emerald.review.comment`) and returned to the agent regardless of action; an
empty comment on Approve/Reject is silent to the agent, while Revise without a comment still
pings (`FR:48-54`; canonical `silentWithoutComment: ['approve','reject']`,
`alwaysNotifyAgent: ['revise']`, `contracts.json:697-703`).

**"Retry" is not an Emerald review action.** The action set is `approve | revise | reject`
(`contracts.json:692-696`) with bulk forms. The word "retry" appears in Emerald only as:
- the **revise** ping — "pending superseded and agent retry requested"
  (`contracts.json:766`, event `emerald.review.revise`; `FR:66-67`), and
- a **transport retry** (`src/modules/emerald-git/review-stage-client.ts:146-190`, retryable
  `InternalError` on `'stage reply timeout'`) and an **idempotent re-stage**
  (`src/modules/emerald-editor/review-store.ts:367`: "identical retry returns the prior staged
  review; differing payload is refused with zero staging").

So the guide's "approve/reject/retry semantics Emerald currently implements" maps to
Emerald's **approve / reject / revise** (where "revise" ≈ "retry with feedback"). The guide's
word should be reconciled at the review gate rather than copied into a contract.

### 3.5 Where the code lives (reconciled paths)

| Concern | File | Key symbols / lines |
| --- | --- | --- |
| Tier ladder | `Emerald/src/shared/emerald/ai-tier.ts` | `AiTier` `:4`; `validateAiTier` `:9-17`; `requireAiTier` `:19-37`; `AiTierDenied` `:34` |
| Canonical policy | `Emerald/strata/canonical/contracts.json` | `aiTiers` `:647-676`; `reviewPolicy` `:677-860` |
| MCP gate | `Emerald/src/mcp/gate.ts` | tier check `:257-265`; origin consistency `:326-338`; review metadata `:339-340`; review-action authority `:209-221` |
| Review authority | `Emerald/src/mcp/review.ts` | `validateReviewActionAuthority` `:14-34` (human + window + live `sessionId` + `admin` + `origin==='human'`); `computeReviewGateMetadata` `:103-141`; closed review args `:44-101` |
| Principal | `Emerald/src/mcp/principal.ts` | `aiTier` `:78,101`; `reviewRequired` `:81-82,102` |
| Actions | `Emerald/src/modules/emerald-editor/review-actions.ts` | `ReviewActionResult` `:44-53`; `approve()` `:1181-1210`; `reject()` `:1212-1235`; `bulk` `:1267-1440`; per-kind approvers `:549,819,847,1000,1033,1066`; self-approval `:314`; lifecycle events `:394-395,1196,1225,1389-1390,1434` |
| Queue pane | `Emerald/src/modules/emerald-editor/review-pane.ts` | `authorReviewPane` `:38`; filters `:44-51`; bulk buttons `:72-84`; per-row Approve/Reject/Revise `:107-118`; comment input `:104-106`; named empty state `:133-137` |
| Manifest wiring | `Emerald/src/modules/emerald-editor/manifest.json` | tools `:88-101`; group `emerald-review` `:202-203`; pane `:226`; events `:300-301`; `reviewPolicy` `:421+` |
| Pending store | `Emerald/src/modules/emerald-editor/review-store.ts` | in-memory, non-authoritative; idempotent re-stage `:367` |
| Cascade preview | `Emerald/src/modules/emerald-refactor/plan.ts`, `src/modules/emerald-git/preview-store.ts` | `CascadePreviewRequired` `plan.ts:626`, `preview-store.ts:84` |
| Tests | `Emerald/tests/unit/editor-ui/review-actions.test.ts`, `review-store.test.ts`; `tests/unit/ai-tooling/review.test.ts`; `tests/unit/mcp-contract/review.test.ts`; `tests/unit/shared-contracts/review.test.ts`; `tests/unit/gnosis-store/d31-review.test.ts`; `tests/harness/review.ts`; `tests/fixtures/emerald/corpus/review-required.json` | present |
| Design record | `Emerald/strata/L1/feature-requests/FR-EMERALD-01-review-required.md`; `strata/L1/reviews/architectural-decisions.md:60,124-145,180` | D-09, D-19, D-20, D-24 |

### 3.6 UI presentation actually built

The review pane is a **Provident-authored pane** (`authorReviewPane` returns a
`ProvidentForest`, `review-pane.ts:1,38`): eight filter inputs
(`emerald-review-filter-{agent,tool,subdir,origin,target,status,time,search}`), active filter
chips, a match count, three bulk buttons (`Approve all`/`Reject all`/`Revise all`,
`props.bulkAction: 'approve-all'|'reject-all'|'revise-all'`), a bulk comment input, then one row
per pending review with an origin label (`LLM`/`MCP`/`HUMAN`, `review-pane.ts:23-28`), a target
summary (path, documentId, highlight ranges, prior state), a per-row comment input and
`Approve`/`Reject`/`Revise` buttons carrying `reviewId` and `action`
(`review-pane.ts:86-132`). **Candidate payloads and source text are never rendered — metadata
only** (`review-pane.ts:125`). Rows are sorted by `reviewId` (`review-pane.ts:87`). All node ids
are pinned canonically in `contracts.json:749-758`. The pane lives in the workspace
declaration list (`manifest.json:226`, pane `pane-emerald-review`).

### 3.7 Is it reusable as a suite-wide contract? (research answer, not a recommendation)

Facts that bear on reuse:

- **It is a *staging* approval model**, not a post-hoc veto: the change never lands until
  approved; a pending item is "not authority" (`FR:77`).
- **The approval action is deliberately excluded from MCP**: `reviewActions.mcpExposed: false`,
  `allowedTransports: ['window']`, `allowedRoles: ['admin']`, `selfApprovalDenied: true`,
  `refusal: 'NotAuthorized'` (`contracts.json:771-789`), recorded as "the narrow human-review
  exception to D-06 parity" (`architectural-decisions.md:145`; `FR:105`). Emerald's own parity
  decision (D-06) is the local analogue of suite D4.
- **It is bound to a trusted host-supplied principal** (`kind`, `transport`, `sessionId`,
  `roles`, `aiTier`, `reviewRequired`) — i.e. the mechanism is only as portable as a host's
  principal resolver.
- **It is tied to an approval committer** — `editor-ui` is the sole approver and calls
  `gnosis-store.approveStagedBatch` (`contracts.json:842`; D-24 `architectural-decisions.md:180`),
  and staging crosses modules only over the foundation event bus
  (`emerald.review.stageRequest`/`stageReply`, `contracts.json:843-846`; D-23). The design is
  therefore **Emerald-shaped at two seams** (the committer and the Gnosis code store), even
  though its *policy* vocabulary (`queuePane`, actions, filters, bulk snapshot, staleness) is
  generic.
- **Maturity caveat:** the L1 plan records the Review Required *component design wave* as
  applied while "implementation and real Playwright/owner-port verification remain"
  (`Emerald/strata/L1/implementation-plan.md:110`), and the pass-4 confirmation at one point
  refused to freeze pending fixes (`strata/L1/reviews/pass4-confirmation.md:6`); the code above
  is present in `src/` with unit tests, and `pass-D31-*` records the later design wave. Live
  Playwright parity for the review pane is parked under `FR-FOUNDATION-03`
  (`strata/L1/reviews/pass-D31-unit2-implementation-review.md:53`).

---

## 4. Current AI/LLM surface per adjacent app

Columns: what AI tooling exists today · how model configuration/selection works today · is
there an AI settings UI · what "output artifacts" means (this matters for the guide's
"Support Only" level).

| App (stack) | AI tooling present today | Model config / selection today | Settings UI today | "Output artifacts" for this app |
| --- | --- | --- | --- | --- |
| **Provident-Electron** (Electron; app foundation) | **None** — no LLM/embedding/model code; the MCP surface is agent-facing tooling, not AI tooling | n/a | Operator settings surface exists (declared `capabilities.settings[]`, `Provident-Electron/docs/guides/modules.md:163,415-431`); no AI section. Settings store is its own storeroom with no MCP path (`src/main/operator-settings/index.ts:1-3`) | none (foundation) |
| **Provident-Node** (`provident-webhost`, Node host) | **None**; carries the same module/MCP surface (32 tools/6 groups, `strata/L1/implementation-plan.md:133`) | n/a | Operator/auth/service panels on a distinct origin (`implementation-plan.md:38`); no AI section | none (foundation) |
| **Provident-Storeroom** (Rust + napi/WASM) | None | n/a | n/a | n/a |
| **Emerald** (Electron module app) | **Yes** — `ai-tooling`/`emerald-intelligence`: embedding port (`src/shared/emerald/ports.ts:497`), embeddings cache (`modules/emerald-intelligence/embeddings.ts`), attribution proposals with a provider (`attribution.ts:172-184`, `main.ts:652-660`). No text-generation call found in `src/` | **No model selection.** The only provider knobs are the injected `EmbeddingPort`/attribution provider and their `providerId`; no provider/model/endpoint config surface, no Ollama/OpenAI/Anthropic client code in `src/` (grep: only `ProviderError`/`ProviderUnavailable`/`providerId`) | **No AI-permission settings section.** `reviewRequired` and `aiTier` are *principal* fields from the host resolver (`src/mcp/principal.ts:78-103`); the manifest declares exactly one settings section, `agent-fence` "Agent Work Fences" (`manifest.json:450-453`) | **Committed code/documents in Gnosis** (files, facts, staged batches) — the thing "Approve" commits (`contracts.json:842`; `approveStagedBatch`/`approveNewSourceDocument`/`approvePendingFact`/`approveStagedDeletion`, `src/shared/emerald/ports.ts:255-258`) |
| **Astrographer** (Electron shell, Gnosis-backed) | **Embeddings only.** `EmbeddingProvider` abstraction + config, Ollama local and remote providers (`src/main/embeddings.ts:5,36-40,66-79,83-86,962-973`). No LLM generation call in `src/` (the only `propose` reference is `propose_candidate_fact` pass-through, `src/main/engine-changes.ts:79`) | **Env-configured, single provider.** `embeddingProviderConfigFromEnv()` (`src/main/main.ts:278`), API key from `PROVIDENT_EMBEDDING_API_KEY` (`main.ts:287`); provider kind `ollama` (localhost-only) or remote with an allowed-host list including `api.openai.com` / `api.anthropic.com` (`embeddings.ts:76-79,97-99`); `isOllamaAvailable` probe (`embeddings.ts:962-973`). No tiers, no per-tool default, no user override | No AI/model settings surface found; the operator settings pane is referenced only for a store census (`src/main/mcp-server.ts:984`; `src/shared/types.ts:688`) | **Documents (Provident graphs), facts, citations, embeds/links** in the document store — the consistency invariant and publish gate are the artifact contract (`docs/specs/astrographer.md` §4.2.3, cited throughout `docs/research/2026-09-09-bombadil-pbt-research-notes.md:86-96`) |
| **Gnosis** (Rust engine) | **Yes, two roles:** local embedding provider and a "light LLM" that *proposes* candidate facts. `src/store/mod.rs:625` ("a light LLM (or a manual `createFact`) proposes one of these; the deterministic …"); spec `docs/specs/gnosis.md:523-550` ("light LLM proposes, deterministic code disposes", fail-closed validation) | **Env vars, one Ollama endpoint + model.** `GNOSIS_SERVER_OLLAMA_URL` / `_MODEL` (default `nomic-embed-text`) / `_TIMEOUT_MS` (`src/bin/gnosis_server.rs:2738-2774`); eval bin `GNOSIS_EVAL_OLLAMA_URL`/`_MODEL` (default `http://localhost:11434`, `src/bin/gnosis_eval.rs:68-81`); relate server `GNOSIS_RELATE_OLLAMA_*` (`src/bin/gnosis_relate_server.rs:14,39-42`). No tiers/presets; spec §4.9 names one consistent embedding provider (Ollama default `http://127.0.0.1:11434`, `docs/specs/gnosis.md:725`) | n/a (engine, no UI) | **Facts, citations, graph nodes/edges, embeddings, derived indexes** — `createFact`/candidate-fact validation/commit are the authority (`docs/specs/gnosis.md:523-554`) |
| **Zodiac** (Node/TS + Postgres) | **No LLM in code**; embeddings are data (per-item `embedding` vectors, catalog private/public tiers, `src/catalog/**`). Spec says the *enrichment pass* runs on a local LLM within a D2 budget (`docs/specs/zodiac.md:230`) — spec-level, not in `src/` | None in code (no provider/model config) | No UI (backend/remote service) | **Pre-graphed, vector-embedded catalog items / query replies** (`src/catalog/schema/*`) |
| **Runestone** (Node-first, Electron parity; `package.json:1-10`) | **Yes — the richest.** `runestone-models` provider registry + adapters: `generate`, `stream`, `classify` (closed-set router with confidence threshold), plus `listProviders`, `listModels`, `validateModelConfig` (`Runestone/strata/L2/model-provider/interface.md:38-45`); LangChain adapters for `openai-compatible`, `anthropic`, `ollama` (+ `fake-deterministic`) (`src/modules/runestone-models/validation.ts:40`; `adapters/langchain.ts:495-497`; `manifest.json:12-14`) | **Explicit per-node / per-role / per-router provider+model selection**, operator-configured, credentials as vault aliases: `ModelSelection {providerId, modelId, credentialAliasId?}` (`lib/validation.ts:89-127`; `lib/schemas.ts:157-165`); node/role/router config fields `model.providerId`/`model.modelId`/`model.credentialAliasId` (`client/forests.ts:158-182`); masked views `maskModelSelection` (`lib/projections.ts:59-64`); a `modelsByProvider` render model (`lib/types.ts:547`, `service.ts:630-641`); registry persisted under `ctx.storage('providers')` (`interface.md:31`). **No fast/mid-grade/heavy tiers, no per-tool default tier** (grep over `runestone-models` returns only provider/model descriptors) | Operator/admin **settings surface** for the provider registry (`ProviderOperatorSettingsDoor`, `interface.md:7,15`); model picker/config validation in the main half (`interface.md:9`) — provider/model, **not** AI-safety levels | **Ecosystem graphs, run records, work items, history** (+ graph-studio artifacts) |
| **Horoscope** (PLANNED) | None — `README.md` is 2 lines | n/a | n/a | Dashboard widgets (per `docs/specs/horoscope.md`) |
| **Familiar** (PLANNED; no repo) | None on disk. Spec: "light LLM" candidate-fact extraction with deterministic validation (`docs/specs/familiar.md:338-359,380`) | Spec only (`:352-353` "a small, cheap, fast local model — mirrors Incanter's local-Ollama") | n/a | Conversation + facts table / task state (spec) |
| **Augur** (Rust broker) | None (transport/broker) | n/a | n/a | Events on channels |

**Cross-app observations for parts 2–4:**

1. **No app has a fast/mid-grade/heavy preset anywhere.** Model selection exists only in
   Runestone, as explicit `providerId` + `modelId`; Gnosis/Astrographer have one env-configured
   endpoint each; Emerald and Zodiac have no model selection at all. Part 3 is **net-new in
   every repo**.
2. **No app has an AI-level setting UI.** Emerald consumes `aiTier` and `reviewRequired` from a
   host-supplied principal and its only settings section is `agent-fence`; the contract text says
   they are "operator/workspace AI permission settings" but no such UI surface was found in
   Emerald's manifest. No app exposes any of the guide's five level names.
3. **"Support Only" has a concrete referent in exactly two places**: Gnosis's candidate-fact
   propose→validate pipeline (LLM output that does not become the artifact until deterministic
   validation commits it) and Astrographer's background graph/embedding buildout around
   documents. In Emerald the same idea is the `non-code` tier ("LLM tools that do not alter
   visible or compiled code"). This makes the guide's "Support Only" level *implementable*
   against existing seams rather than speculative.
4. **No chatbox UI exists today** — no "Ask anything"-style input was found in Astrographer,
   Emerald, or Runestone sources (grep for `chatbox|chat box|Ask anything|contextMenu|context-menu|right-click|chat-pane` over `Astrographer/src` returned no matches). The context-attached-input pattern already has precedent: Emerald's per-row review controls with a per-row comment input (`review-pane.ts:104-118`) and Runestone's sender work input (`applySenderWorkInput`, `src/modules/runestone-studio/lib/testing/driver.ts:533`). "Intermediate AI output as pane/stage output" has a ready substrate in `ctx.render.pane/stage().author(...)` +
   `pane-rendered`/`stage-rendered` (`Provident-Electron/docs/guides/modules.md:173-240,259-265`).

---

## 5. Gaps (what the guide requires that has no implementation or repo-level contract)

Ordered by how much of the guide each blocks. "GAP-UDG-n" is a local label for this note only —
this research pass writes no tracker rows.

| # | Gap | Evidence that it is absent | Affected |
| --- | --- | --- | --- |
| **GAP-UDG-1** | **No suite-level contract for AI-tooling levels.** The five names (`AI Disabled`, `Non-Generative Only`, `Support Only`, `Approval Required`, `Full`) appear nowhere in `docs/` except the proposal. There is no `docs/decisions.md` row and no `docs/specs/*.md` that pins a level ladder, its ordering, or what each level permits | grep over `docs/` (only `unified-design-guide-proposal.md`); `docs/decisions.md` rows list no AI-level decision | every UI/AI app |
| **GAP-UDG-2** | **No shared level *vocabulary* — Emerald's 4-tier ladder is local and structurally different from the guide's 5 levels.** Emerald: `none < non-generative < non-code < full` (a capability ladder) **plus** an orthogonal `reviewRequired` boolean. The guide: a single 5-value list in which "Approval Required" is a *level* and "Full (no approval required)" is the top level. A 4-tier × 2-boolean grid is 8 states; a 5-level ladder is 5 | `Emerald/strata/canonical/contracts.json:647-676`; `FR-EMERALD-01:9` ("independent of the four AI tiers"); `contracts.json:677-683` | the guide's part 2 as a whole |
| **GAP-UDG-3** | **No operator-facing AI-level setting UI anywhere.** Emerald's `aiTier`/`reviewRequired` are principal fields validated from the host resolver; its manifest declares only the `agent-fence` settings section. Nothing in Provident-Electron/Node declares an AI section | `Emerald/src/mcp/principal.ts:78-103`; `Emerald/src/modules/emerald-editor/manifest.json:450-453`; `Provident-Electron/docs/guides/modules.md:415-431` | Emerald, and every app the guide would add levels to |
| **GAP-UDG-4** | **No MCP-exposure × AI-level contract.** The guide's scoping answer #3 says MCP exposure "inherently locks out on AI Disabled and Non-Generative Only". The only implemented mechanism is Emerald's per-tool `minAiTier` floor + `AiTierDenied` (a *floor*, so `non-generative`-floor tools are callable at `non-generative`). The foundation has `mcpExposed`/`guiOnly`/`adminOnly` exposure metadata (Node D-40) but **no linkage between exposure metadata and any AI level** | `Emerald/src/mcp/gate.ts:257-265`; `Provident-Node/strata/L1/implementation-plan.md:89` | D4 parity; every MCP surface |
| **GAP-UDG-5** | **No model-tier preset concept anywhere.** No fast/mid-grade/heavy vocabulary, no per-tool default tier, no user override, no "custom model" escape hatch. Runestone has explicit `{providerId, modelId, credentialAliasId}` per node/role/router; Gnosis/Astrographer are env-var singletons; Emerald/Zodiac have none | §4 table rows; `Runestone/src/modules/runestone-models/**` (no tier tokens); `Gnosis/src/bin/gnosis_server.rs:2738-2774`; `Astrographer/src/main/main.ts:278-287` | every AI app; the guide's part 3 |
| **GAP-UDG-6** | **No mapping from a tier name to a concrete model, and no provider-multi-tier default table.** Runestone lists models dynamically from providers (`listModels`) and never names a tier; nothing in any repo maps "fast" to a model | `Runestone/strata/L2/model-provider/interface.md:38-45`; `src/modules/runestone-models/adapters/langchain.ts:495-497` | guide part 3, scoping answer #2 |
| **GAP-UDG-7** | **The no-context-chatbox rule has no contract, and there is no place for the carve-outs.** No doc states a prohibition or a permitted form; no "contextual action" primitive exists as a named thing (the closest is a pane handler with `props` carrying the target, e.g. Emerald's per-row `{reviewId, action}`) | grep over `docs/`; `Emerald/src/modules/emerald-editor/review-pane.ts:107-118` | every app (scoping answer #1 says "all apps") |
| **GAP-UDG-8** | **"Retry" is not an implemented review action.** Emerald implements `revise` (supersede + agent ping). A suite-wide "approve/reject/retry" contract would either rename `revise` or add a distinct retry | §3.4 above; `contracts.json:692-696` | the guide's part 2 wording |
| **GAP-UDG-9** | **The approval action is not MCP-exposed in Emerald (by decision).** If "Approval Required" is to be a suite-wide level that "governs both GUI and MCP" (scoping answer #3), the approval *act* itself is currently GUI-only (`mcpExposed:false`, window-admin, self-approval denied) | `contracts.json:771-789`; `Emerald/strata/L1/reviews/architectural-decisions.md:145` | D4 parity; the guide's part 2 |
| **GAP-UDG-10** | **No suite-level contract for the app pattern**, and Runestone has no `docs/specs/runestone.md` to amend. Part 1 says "should use the Provident Electron/Node foundation apps, following the design pattern for that system" — the pattern is documented as an *implementer guide* in the foundation repo (`Provident-Electron/docs/guides/modules.md`), not as a suite spec | full `docs/specs/` listing (no `runestone.md`); `docs/research` listing | part 1; Runestone |
| **GAP-UDG-11** | **The "event broker" of part 1 is undefined** (foundation module broker vs Augur). No doc states which one an app pattern's "inter-module communication" refers to | §2.2 above | part 1; D3 |
| **GAP-UDG-12** | **"Cascade" has no shared meaning** (§2.3): delete cascade, render apply cascade, Emerald refactor preview, and the broker's `after`/`transform` ordering graph are four different things; no doc defines a "constraint → cascade" primitive | §2.3 above | part 1 |

---

## 6. Conflicts / risks against D1–D4 and the current trackers

| Risk | Detail | Against |
| --- | --- | --- |
| **R1 — D4 parity vs a GUI-only approval act** | Emerald's review actions are recorded as an explicit exception to its parity decision (`mcpExposed:false`, window-admin only, `selfApprovalDenied:true`, `architectural-decisions.md:145`). A suite-wide "Approval Required" level that says the level "governs both GUI and MCP" (proposal §3 answer 3) collides with that unless it is written as a named D4 carve-out (security-adjacent?) or the approval act is given an MCP surface. `docs/decisions.md` D4-CARVEOUT-SCOPE enumerates only Firmament auth, Augur broker creds, TLS/secret mgmt, Zodiac crawler auth, Solomon peer auth — approval is **not** in it | D4; `docs/decisions.md` D4-CARVEOUT-SCOPE; `docs/integration-matrix.md:201-235` |
| **R2 — D4 parity vs tier-based MCP lockout** | The guide's "MCP exposure inherently locks out on AI Disabled and Non-Generative Only" makes **availability of a feature** conditional on a setting, which is a different kind of constraint than D4's "every feature reachable via both surfaces". Emerald's per-tool `minAiTier` floor is a narrower precedent (tool-level floors, not a blanket lockout). The review gate must decide whether a level-locked tool is a *carve-out* or an *expected denial* | D4; `docs/decisions.md` MCP-SURFACE-DEFERRED (`docs/pending.md` item #2) |
| **R3 — D2 local-first vs tier defaults that imply cloud models** | The guide's illustrative tiers name Haiku/Sonnet/Opus and "DS Flash Low/High" and "Luna/Terra/Sol/Kimi" — all cloud. D2 + D2-CLARIFICATION permit optional remote features *where the user chooses*, and require a local path. Today the suite's AI is local-Ollama-only in Gnosis (`GNOSIS_SERVER_OLLAMA_*`), local-or-remote in Astrographer (`ollama` localhost-only check, remote with an allowed-host list, `embeddings.ts:76-79,97-99`), and operator-configured providers in Runestone (`openai-compatible`/`anthropic`/`ollama`, credentials as vault aliases). A tier *vocabulary* that only names cloud models would be a D2 review finding; the guide must define tiers independent of providers (the user's answer 2 says exactly this — the tier vocabulary is the contract) | D2, D2-CLARIFICATION; `Astrographer/src/main/embeddings.ts:76-79`; `Runestone/src/modules/runestone-models/validation.ts:40` |
| **R4 — the existing "light LLM proposes, deterministic code disposes" pattern is *not* an AI approval level** | Gnosis (`docs/specs/gnosis.md:523-550`) and Familiar (`docs/specs/familiar.md:338-359`) already pin a propose-then-deterministic-validate pipeline. The guide's "Approval Required" is a **human** approval of AI/MCP-driven changes. These are different mechanisms (deterministic gate vs human review), and both exist in Emerald (candidate-fact validation **and** Review Required staging). A spec that treats "Approval Required" as the only control would silently displace the deterministic-validation contract | `docs/specs/gnosis.md` §4.3.2a; `docs/specs/familiar.md` §4.1/§4.2 |
| **R5 — D3 interconnection + the two-broker ambiguity** | Part 1's "event broker" is read one way for intra-app module comms (foundation `ctx.events`) and another for inter-app flow (Augur). A suite-wide app-pattern contract that names the wrong one would either pin `ctx.events` as an inter-app transport (contradicting `AUGUR-SOLOMON-BOUNDARY` and `BROKER-MAPPING`) or require Augur inside every app (contradicting D2's "applications do NOT depend on the interconnection layer for their core local function", `docs/architecture-overview.md:249-253`) | D2, D3; `docs/decisions.md` AUGUR-SOLOMON-BOUNDARY, BROKER-MAPPING; `docs/architecture-overview.md:249-253` |
| **R6 — no-contract target for two of the affected apps** | "Every app with built-in AI tooling" (answer 3) includes Runestone (no `docs/specs/runestone.md`) and Familiar/Horoscope (no repos; Horoscope is README-only). A suite-level decision row would have to bind specs that do not exist yet, or scope itself to the apps with contracts | `docs/specs/` listing; `Horoscope/README.md:1-2`; `Familiar` absent |
| **R7 — the review-pane is an existing *pane*, so "intermediate AI output as pane/stage output" has a precedent that the no-chatbox rule must not break** | The review pane already renders staged AI/MCP changes as pane output with per-row actions and metadata-only rendering (`review-pane.ts:38,125`). The no-chatbox rule is compatible with it (no free-text "ask anything" box; a per-row comment input attached to a contextual action). The risk is a wording that bans *all* text inputs and thereby removes the comment field the review contract requires (`silentWithoutComment` / comment-returned-to-agent, `contracts.json:697-706`; `FR:54`) | guide part 4 vs `FR-EMERALD-01:37,46-54` |
| **R8 — the guide would pin behavior the tracker currently records as parked/deferred** | Related open items the proposal's gate will have to reconcile: `docs/pending.md` item #2 (per-tool MCP surface deferred), D3 (adaptive RAG routing, "multiple LLM calls per query", parked), D9 (LLM-generated dynamic graph query parked), Emerald's own `FR-EMERALD-01` live Playwright verification parked under FR-FOUNDATION-03, and `docs/pending.md` D16 (the `^0.5.0`→`^0.6.0` pin row is unfiled). None of these blockers is about AI levels per se, but the model-tier part touches D3/D9 directly | `docs/pending.md` #2, D3, D9, D16 |
| **R9 — the guide's "approval" applies to MCP-origin changes, which are the *agent* surface** | Emerald's gate already models this: `origin === 'mcp'` is gated, and `validateOriginConsistency` refuses an origin that contradicts the principal/trusted lineage (`src/mcp/gate.ts:326-338`). A suite-wide "AI/MCP-driven changes need approval" therefore inherits the whole trusted-origin problem (how does a host know a call is AI-driven?) — currently solved only in Emerald, via its own principal resolver + `trustedLlmLineage` | `Emerald/src/mcp/gate.ts:326-338`; `Emerald/src/mcp/principal.ts:1-8` |

**Risk against D1 (license):** no conflict found — the AI-relevant dependencies in view are
AGPL-3.0 tool code; provider clients (LangChain adapters in Runestone, HTTP fetch in
Astrographer/Gnosis) are ordinary dependencies. (Not assessed beyond presence.)

---

## 7. Open questions for the user (only what the docs/code cannot answer)

1. **Which "event broker" does part 1 mean** — the foundation's module broker (`ctx.events` /
   `BrokerEvent`, intra-app) or Augur (inter-app)? Both are implemented and named "broker" in
   their own repos; the guide's sentence fits either. (No doc resolves this.)
2. **Is "Approval Required" a *level* or an *orthogonal switch*?** Emerald implements it as a
   boolean independent of its four tiers (`FR-EMERALD-01:9`) that may be enabled at any tier;
   the guide lists it as the fourth of five levels with "Full (no approval required)" as the
   fifth. Which shape is the suite contract — 5 mutually exclusive levels, or Emerald's
   `tier × reviewRequired` grid?
3. **Does the approval act itself need an MCP surface** (per D4), or should it be recorded as a
   named D4 carve-out alongside the existing security set? Emerald's recorded answer is
   `mcpExposed:false` + window-admin-only, called "the narrow human-review exception to
   [parity]" (`architectural-decisions.md:145`).
4. **"Retry" vs "Revise"** — adopt Emerald's existing `revise` semantics in the suite contract
   (supersede + ping the agent, and its approve/reject/revise comment rules), or define a
   distinct retry? (Emerald has no `retry` action today.)
5. **What are the tier *names* and their ordering** as contract vocabulary (`fast`? `mid`? `heavy`?
   `low`/`high`?), and is the mapping to concrete models a per-app or per-workspace config?
   The guide gives illustrative models; the user's answer 2 says the vocabulary is the contract,
   concrete models are defaults/config — but the vocabulary itself is not yet named in any doc.
6. **Which apps are in scope today** given that Familiar and Horoscope have no repo and Runestone
   has no suite spec — do the level/preset rules apply to PLANNED apps retroactively at their
   first spec, or only to apps with an existing contract?
7. **What counts as an "output artifact" per app** for the "Support Only" level? The code shows
   four different artifact classes (Gnosis facts/citations; Astrographer documents; Emerald
   committed code/docs/facts; Runestone ecosystem graphs/runs). Emerald's existing `non-code`
   tier is scoped to "visible or compiled code"; the guide says "output artifacts".
8. **Does "level governs both GUI and MCP" mean a level-locked tool is removed from
   `tools/list`, or present and refused** (Emerald returns `AiTierDenied` at the gate; the
   foundation has `mcpExposed` metadata that could hide it)? `docs/pending.md` #2 leaves the
   per-tool MCP surface provisional, so no convention exists.
9. **D2 boundary for tier defaults** — may a default tier resolve to a cloud model when no local
   endpoint is configured, or must every tier have a local default (per D2 + D2-CLARIFICATION)?
10. **Where should the settings live** — the foundation's operator settings surface (Electron
    `capabilities.settings[]` / its own no-MCP storeroom), the Provident-Node operator panel
    (distinct origin), or each app's own module? Emerald's `aiTier`/`reviewRequired` currently
    arrive as host principal attributes with no UI anywhere (§5 GAP-UDG-3).

---

## 8. Source list

**This repo (`Auspicion Suite/`):**

- `docs/specs/unified-design-guide-proposal.md` (proposal; §2 verbatim, §3 scoping answers)
- `AGENTS.md` (D1–D4, gates, doc conventions)
- `docs/architecture-overview.md` (§3 D1–D4, §4 registry, §5 layering, §6 cross-cutting,
  §8 open questions; local-first/additive-interconnection at `:249-253`)
- `docs/decisions.md` (D1–D4; AUGUR-SOLOMON-BOUNDARY; BROKER-MAPPING; D4-CARVEOUT-SCOPE;
  MCP-SURFACE-DEFERRED; GRAPH-PUSH-FORMAT; GNOSIS-ENGINE; GW-PBT-PRESET;
  PROVIDENT-WEBHOST-0.1.0-PUBLICATION)
- `docs/pending.md` (#2 MCP surface; D3; D9; D15; D16)
- `docs/integration-matrix.md` §5 MCP-GUI parity (`:201-235`)
- `docs/specs/gnosis.md` (`:109-110`, `:523-554` candidate-fact pipeline, `:725` embedding provider)
- `docs/specs/familiar.md` (`:338-359`, `:380` light-LLM proposal)
- `docs/specs/zodiac.md` (`:230` local-LLM enrichment, `:262` non-LLM traversal)
- `docs/specs/astrographer.md`, `docs/specs/emerald.md` (artifact contracts; referenced via
  `docs/research/2026-09-09-bombadil-pbt-research-notes.md:86-121`)

**Adjacent repos:**

- `Provident-Electron/`: `package.json`; `docs/guides/modules.md`; `docs/guides/forking.md`;
  `docs/web-host.md`; `docs/L1/modularity.md`; `docs/L1/modularity-rows.md`;
  `docs/L2/module-channel/interface.md`; `docs/L3/module-channel/{design,signatures}.md`;
  `docs/L2/module-system/{interface,storage}.md`; `docs/L2/mcp-surface/interface.md`;
  `docs/L1/secure-panels.md`; `src/main/storeroom.ts`; `src/main/operator-settings/index.ts`;
  `src/shared/{module-broker,store-realm,types}.ts`; `src/renderer/runtime.ts`;
  `strata/records/{modularity-channel-broker-plan,modularity-fr07-pane-completeness-plan}.md`
- `Provident-Storeroom/`: `package.json`; `README.md`; `bindings/js/index.d.ts`;
  `bindings/js/README.guide.md`; `scratch/n7-ordering-demo-gate6-run-gate6d-console.txt`;
  `scratch/n7-gate6-repro-out.txt`; `docs/` (absent)
- `Provident-Node/`: `package.json`; `strata/L1/implementation-plan.md`; `strata/L1/module-map.md`;
  `strata/L1/e2e-test-plan.md`; `strata/L1/reviews/{pass5-actions,pass6-actions,cross-doc-harness,pass6-core-auth-pkg}.md`;
  `strata/L2/module-system/interface.md`
- `Emerald/`: `strata/canonical/contracts.json`; `src/shared/emerald/ai-tier.ts`;
  `src/shared/emerald/{ports,validate}.ts`; `src/mcp/{gate,review,parity,principal,types}.ts`;
  `src/modules/emerald-editor/{review-actions,review-pane,review-store,settings,manifest.json}`;
  `src/modules/emerald-intelligence/{embeddings,attribution,main,manifest.json}`;
  `src/modules/emerald-refactor/plan.ts`; `src/modules/emerald-git/{preview-store,review-stage-client}.ts`;
  `strata/L1/feature-requests/FR-EMERALD-01-review-required.md`;
  `strata/L1/reviews/{architectural-decisions,pass1-dispositions,pass3-review,pass4-confirmation,pass4-dispositions,pass-D31-unit2-implementation-review}.md`;
  `strata/L1/{implementation-plan,component-breakdown}.md`; `tests/unit/**/review*.test.ts`;
  `tests/fixtures/emerald/corpus/review-required.json`
- `Augur/`: `src/lib.rs` (channel grammar, principals, dispatch/translate, publish/poll);
  `src/{adapters,kafka_adapter,mapping,transport}.rs`
- `Runestone/`: `package.json`; `src/modules/runestone-models/{validation,types,service,manifest.json,adapters/langchain.ts,adapters/fake-deterministic.ts}`;
  `src/modules/runestone-studio/lib/{types,validation,projections,schemas}.ts`;
  `src/modules/runestone-studio/client/{forests,index}.ts`;
  `strata/L2/model-provider/interface.md`
- `Astrographer/`: `package.json`; `src/main/embeddings.ts`; `src/main/{main,mcp-server}.ts`;
  `src/shared/types.ts`
- `Gnosis/`: `Cargo.toml`; `src/store/mod.rs`; `src/provider.rs`;
  `src/bin/{gnosis_server,gnosis_eval,gnosis_relate_server}.rs`
- `Zodiac/`: `package.json`; `src/catalog/**` (embeddings as data); `src/service-api/**`
- `Horoscope/`: `README.md` (only file). `Familiar/`: **absent**.
