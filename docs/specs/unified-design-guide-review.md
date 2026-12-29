# Unified Design Guide — Proposal Review (Gate 1)

- **Document ID**: `UNIFIED-DESIGN-GUIDE-REVIEW-001`
- **Status**: **GATE 1 COMPLETE — GO-AHEAD GIVEN (2026-12-28, §7.8); GATE 2 LANDED (2026-12-28)** — the spec `docs/specs/unified-design-guide.md` is ACTIVE (`UNIFIED-DESIGN-GUIDE-001`), the read-only reviewer loop returned EMPTY on pass 3, and the trackers are updated (Pass 19). This document remains the gate-1 record. Gate 1 ran in full:
  intake research ✓ (`docs/research/2026-12-28-unified-design-guide-prior-art.md`) → validity
  review ✓ ∥ critique review ✓ → architecture review ✓ → change analysis ✓. **Verdict:
  PROCEED-WITH-RESHAPES** (reshape set R1–R18, §5.2; consolidated §7). The gate-1 pause was lifted by the user's go-ahead (§7.8) and the gate-2 spec + decision row were written and landed in the same pass (Pass 19).
- **User clarification received during the pause (2026-12-28):** the **document-flow
  criterion** for `support-only` vs `full` — recorded verbatim in
  `unified-design-guide-proposal.md` §3.1 and dispositioned in §7.7. It resolves
  reshape **R8** / candidate **ACP-20** and the Emerald fact-store cell (§6.3).
- **Proposal under review**: `docs/specs/unified-design-guide-proposal.md`
  (`UNIFIED-DESIGN-GUIDE-PROPOSAL-001`) — the user's Unified Design Guide verbatim (§2) + the
  three intake scoping answers (§3).
- **Intake research**: `docs/research/2026-12-28-unified-design-guide-prior-art.md`.
- **Grounding**: `AGENTS.md` (D1–D4 constitution, gate topology, property-intent rule
  GW-PBT-R1/R12); `docs/architecture-overview.md`; `docs/decisions.md`;
  `docs/integration-matrix.md` §5; `docs/pending.md`; `docs/specs/*.md`; read-only inspection
  of `Provident-Electron`, `Provident-Storeroom`, `Provident-Node`, `Emerald`, `Augur`,
  `Runestone`, `Astrographer`, `Gnosis`, `Zodiac`.

---

## 1. What the proposal asks

Four parts (see `unified-design-guide-proposal.md` §2 for the verbatim guide):

1. **App pattern** — interactive apps and admin consoles for backend apps use the
   Provident Electron/Node foundation (event broker for inter-module comms; panes/stage
   templates; storeroom writes + constraints/cascades; listeners for UI/event-channel updates).
2. **AI-tooling levels** — AI Disabled / Non-Generative Only / Support Only / Approval Required /
   Full.
3. **Model-tier presets** — fast / mid-grade / heavy; per-tool default tier; user shift
   up/down; custom model.
4. **No-context-chatbox avoidance** — no "Ask anything" landing prompt; user inputs attach to
   contextual actions; intermediate AI output rendered as pane/stage output; final output in
   deliverable form.

Intake scoping answers (user, 2026-12-28): (1) rule reaches **all apps**, reviews propose
carve-outs; (2) tier vocabulary is the contract, named models **illustrative** but include
defaults for multi-tier providers (OpenAI, Anthropic, Google); (3) the five-level setting is
carried by **every app with built-in AI tooling** and governs **GUI + MCP** (MCP exposure
locks out at AI Disabled / Non-Generative Only).

---

## 2. Intake research — headline facts

From `docs/research/2026-12-28-unified-design-guide-prior-art.md`:

- **Part 1 is substantively true of the foundation as built** — `provident-electron@0.7.0` and
  `provident-webhost@0.1.1`: module bus (`ctx.events`, `BrokerEvent`, `module:*`/`provident.*`
  reserved, `ctx.call` never leaves the module — the event bus is the only inter-module
  channel), panes/zones/tiles, tab `templates` with a `stage` builder action + stage pages,
  `provident-storeroom` (`storeCreate`; `write(address, tier, value, commit?)`;
  `addConstraint({id,address}, fn)` — a guard, not a transform; three outcomes incl.
  `ConstraintPassRefused`; `listen`/`register`/`onDelivery`), render author→intercept→apply
  pipeline with `pane-rendered`/`stage-rendered`. Two terms are **ambiguous or undefined**:
  **"event broker"** (foundation module broker **vs** Augur — different envelopes, channel
  grammars, authorization models, maturity) and **"cascade"** (four unrelated meanings; no
  "storeroom constraint → cascade" primitive).
- **Part 2 conflicts with what Emerald already implements.** Emerald ships a **four-tier
  capability ladder** (`none < non-generative < non-code < full`, `AiTierDenied`, per-tool
  `minAiTier` enforced at the MCP gate) **plus an orthogonal `reviewRequired` boolean** that
  may be enabled at any tier (Emerald D-09, D-19; a test pins `none + reviewRequired` as a
  legal state). Emerald's review actions are **approve / revise / reject** — **"retry" is not
  an action** (revise is the agent-directed re-do; a retry is a new explicit call with a new
  review id). The review actions are **`mcpExposed:false`, window-admin-only,
  `selfApprovalDenied:true`** (Emerald D-20).
- **Part 2's `docs/specs/emerald.md` in this repo carries none of that** — no AI tiers, no
  review staging, no `emerald.*` review catalog (its provisional MCP table uses `emerald_*`
  naming). The behavior "Emerald currently implements" is repo-true,
  suite-contract-false.
- **Part 3 is net-new everywhere.** No fast/mid/heavy vocabulary exists in any repo. Runestone
  is the only app with model selection today (`providerId`/`modelId`/`credentialAliasId`,
  provider kinds `openai-compatible | anthropic | ollama | fake-deterministic`,
  operator-settings door, vault credential aliases, **no fallback** — `fallbackRouteKey` is
  refused). Gnosis/Astrographer use a single env-configured Ollama endpoint; Emerald and
  Zodiac have none. No provider/model credential or endpoint config is in
  `D4-CARVEOUT-SCOPE`.
- **Part 4 has no existing chatbox to remove** (no "Ask anything"-style input found in
  Astrographer, Emerald, or Runestone), but **Runestone has no conversation surface at all**
  (8 panes, 1 stage — no chat pane), and **Familiar's pinned primary surface is a chat** with
  `sendMessage(conversationId, {content})` and **no target/anchor parameter**. The
  context-attached-input precedent already exists: Emerald's per-row review controls with a
  per-row comment input. The foundation constructs **no right-click (`contextmenu`) gesture at
  all** (0 occurrences in `src/` and `tests/`).
- **No suite contract exists for Runestone or Mystery** (no `docs/specs/runestone.md`,
  `mystery.md`); the `Augur — GAP-27` bullet in `docs/next-steps.md` cites `docs/specs/augur-console.md` and
  `docs/context/suite-design/`, neither of which exists in this repo (the Augur Console
  contract lives in `../Augur/docs/specs/augur-console.md`).
- Tracker candidates noted (not acted on here): `Provident-Node/package.json` reads `0.1.1`
  while `PROVIDENT-WEBHOST-0.1.0-PUBLICATION` pins `0.1.0`; `Provident-Storeroom`'s binding
  cites `docs/specs/storeroom-*` pages that are absent from that repo.

---

## 3. Validity review (step 1) — verdict: PROCEED-WITH-RESHAPES

**Rationale.** Part 1 is substantively true of the Provident foundation as built (module bus
`ctx.events`, two-half modules, store-with-constraints/listeners, panes + stage templates), so
the proposal is buildable in principle and does not duplicate any existing decision. Parts 2
and 3 are **not coherent as stated**: the five-level enum collapses two axes the suite has
already ruled independent (Emerald `D-09` tiers vs `D-19` Review Required), and "Support Only"
is undecidable because "output artifact" is undefined and the guide's own example contradicts
Emerald's pinned tier classification. Part 4 conflicts with `familiar.md` (as the user
anticipated) and its concrete example ("select text → right-click → input") needs a foundation
capability that does not exist today. Governance needs one new suite-level ACTIVE row plus a
D4 carve-out addition (the level itself must be GUI-only).

### 3.1 Validity findings

| ID | Severity | Claim | Evidence | Recommendation |
| --- | --- | --- | --- | --- |
| L0-V1 | **BLOCKER** | The five AI levels are presented as one ordered ladder, but the suite already pins **two orthogonal settings**: four ordered capability tiers (`none < non-generative < non-code < full`) and an independent review policy. "Approval Required" is not a tier; "Full (no approval required)" makes review-off a *consequence* of the level. Legal states Emerald allows — e.g. `non-code` + Review Required, or `full` + Review Required — are unrepresentable in the guide's enum. | `Emerald/strata/L1/reviews/architectural-decisions.md:48-60` (D-09), `:124-128` (D-19); `Emerald/strata/L2/ai-tooling/interface.md:41`; `Emerald/strata/canonical/generated/contracts.md:10`; proposal §2 bullet 2 | Keep the tier ladder as the level vocabulary and keep review policy as a **separate** per-app setting (level × reviewRequired = 2 axes); or record an explicit SUPERSEDE of Emerald D-09/D-19 and enumerate the combinations that become illegal. |
| L0-V2 | STRUCTURAL → **RULED §7.7** | "Support Only" is not well-defined and its own example contradicts the pinned classification. "building the background Gnosis graph surrounding Astrographer docs" is a Gnosis **fact/graph write**; Emerald's `non-code` tier performs exactly that class of write (`emerald.fact.compile` → `createFact`) with **no human approval**. So the same write is Support-Only by the guide and approval-gated by Emerald's contract. "Output artifact" is undefined per app. | proposal §2 bullet 2; `Emerald/strata/L2/ai-tooling/interface.md:36-37,48`; `INV-AI-2`, `INV-AI-9`; `docs/specs/gnosis.md:524-550` | Require each AI-bearing app to enumerate its **output-artifact set** in its contract, and define Support-Only as "writes confined to derived/rebuildable state outside that set". Resolve the Gnosis-fact ambiguity explicitly. |
| L0-V3 | STRUCTURAL | "Approval Required" has **no MCP completion path**. Review actions are `mcpExposed:false`, `allowedTransports:['window']`, `selfApprovalDenied:true` — GUI-only, human window admin. With the scoping answer making the level govern GUI **and** MCP, an MCP-origin AI write at this level stages, blocks on a human GUI action, and expires (`MAX_PENDING_REVIEW_AGE_MS` → late action `ConflictError`). | `Emerald/.../architectural-decisions.md:141-145` (D-20); `ai-tooling/interface.md:66-68,80-81` (INV-AI-9/10); proposal §3 answer 3 | State explicitly that at Approval Required the MCP surface is *stage-only*; the approval action stays GUI-only (a D4 carve-out). Pin the liveness/expiry behaviour so a stalled MCP caller is not a silent hang. |
| L0-V4 | STRUCTURAL | D4 parity would require the AI level to be readable/writable over MCP — which would let an MCP agent raise its own permissions. The D4 carve-out minimum set does not include AI settings. | `docs/decisions.md:28` (D4-CARVEOUT-SCOPE); Emerald D-09; `INV-AI-7` | Add "AI tooling level and review policy" to the GUI-only carve-out as a per-tool addition (and to `D4-CARVEOUT-SCOPE` if the user agrees). |
| L0-V5 | STRUCTURAL | Part 3's "user can shift up or down" **cannot be implemented against Gnosis as contracted**: provider/model identity is launch-time configuration only, `ragQuery`/`ragStream` carry no model argument, and the persisted derived-index validation key includes provider/model identity so a model change forces a rebuild. | `docs/specs/gnosis.md:872`; `Gnosis/docs/next-steps.md:464-468` (MF-1); `Gnosis/docs/decisions.md:124` | Scope tier overrides to what the app *chooses per call* (its own generative calls / which Gnosis query mode it invokes); where the override would change the embedding or reranker model, name the rebuild cost and make it a `gnosis.md` amendment. |
| L0-V6 | STRUCTURAL | D2 local-first is unaddressed in Part 3: every named example is a hosted vendor model, and no tier has a pinned local default. | proposal §2 bullet 3; §3 answer 2; `docs/decisions.md:14,21`; `gnosis.md:163`, `zodiac.md:230`, `familiar.md:351-352` | Require a per-deployment provider/model mapping per tier, with a **locally sustainable default for every tier**; a hosted default must be opt-in. |
| L0-V7 | STRUCTURAL | The tier vocabulary has **no contract home**. Neither foundation has any AI/tier/LLM concept; the tier ladder exists only in Emerald's own canonical JSON; only Runestone has a provider/model registry. | grep of `Provident-Electron/**/*.md` and `Provident-Node/strata/**/*.md` for `aiTier\|AI tier\|minAiTier\|generative\|LLM`: **0 matches**; `Emerald/strata/canonical/generated/contracts.md:10`; `Runestone/strata/L2/model-provider/{interface,detailed-plan}.md` | Decide and record: (a) per-app tier settings + a suite-level vocabulary only, or (b) promote a provider/model registry into the foundation. State that no suite app currently has an AI-level setting. |
| L0-V8 | STRUCTURAL | Part 1's "the event broker" is ambiguous between two distinct real buses: the foundation's **in-app module bus** (`ctx.events.emit/on`, broadcast, `module:*` namespaced, `provident.*` reserved) and **Augur**, the suite's inter-app broker. | `Provident-Electron/docs/L1/modularity.md:4,84`; `Provident-Node/strata/L1/module-map.md:19`; `docs/decisions.md:18,27` | Name the buses by their owners: inter-module (in-app) = foundation module bus; inter-app = Augur. Never "the event broker" unqualified. |
| L0-V9 | MINOR (verification) | Part 1 **is true of the foundation as built** — two-half modules with a ctx carrying `store`/`onDelivery`/`declare`/`tool`/`service`/`action`/`graph`/`log`/`events`; view records are panes/zones families; a tab/stage template declares a key, a constraint, a `['tabs']` listener and a stage builder; app logic is driven by store writes whose constraint/repair cascade fires listeners. Caveats: the module bus landed only at **D-377** (red-first until U1 landed); the store fires every listener **synchronously inside the verb** with a `reentrant-call` refusal, so "cascade" cannot mean a repair that itself writes. | `Provident-Electron/docs/L1/modularity.md:28,30,38,64,84`; `Provident-Electron/strata/brief.md:88,107` | Restate Part 1 as "the pattern the foundation defines", cite the foundation contracts (L2 is authority for internals), and drop any expectation of re-entrant/background cascades. |
| L0-V10 | STRUCTURAL | Scope conflicts in "interactive apps and admin consoles for backend apps": (a) **Gnosis is headless Rust (non-JS)** with no GUI/MCP surface of its own — the Electron shell proxies it — so the mandate does not reach it; (b) a backend app's admin console may legitimately be a **panel registered in the Provident-Node host's operator admin panel registry**, not a separate Electron app; the guide leaves that fork open. | `docs/architecture-overview.md:133`, `:162-178`; `Provident-Node/strata/L1/module-map.md:17,19`; proposal §2 bullet 1 | Add a registry table: app → interactive / admin-console-of-backend / headless-engine; and pin "own app" vs "host-registered admin panel". |
| L0-V11 | MINOR | Part 4 directly conflicts with a pinned contract (as the user anticipated): Familiar pins a conversation model with free-text `sendMessage(conversationId,{content})` that runs the orchestration loop, and pins "the chat/assistant GUI is the primary surface of Familiar" with 1:1 MCP mapping. Runestone's conversation-centric surface is a `user-chat` **entry type** (bounded prompt, an ecosystem input), not a chatbox UI. | `docs/specs/familiar.md:177-218` (§4.1.1), `:661-664` (§4.5); `Runestone/strata/L2/run-state/interface.md:396`, `ecosystem-graph/interface.md:117,138` | Propose the carve-outs in the review output: Familiar = conversation carve-out (anchored); Runestone = `user-chat` entry-input carve-out. Note Runestone has no suite contract here to amend (L0-V13). |
| L0-V12 | MINOR | Part 4's positive half is not checkable as written: "final output in deliverable form" has no shared meaning (graph push, exported page, staged review, TODO list), and the guide's example interaction ("select text → right-click → input change request") requires a capability that does not exist today — the foundation constructs **no right-click gesture at all**. | `Provident-Electron/docs/L3/renderer-wiring/signatures.md:119` and `design.md:111` ("`contextmenu` occurs **0** times in `src/` and **0** times in `tests/`"); proposal §2 bullet 4 | State the rule as a prohibition (no empty-context free-text entry point as the primary AI surface) + a per-app positive statement of the deliverable; file the missing selection-anchored context-input primitive as a foundation handoff/defect candidate rather than assuming it. |
| L0-V13 | MINOR | Proposal §4 overstates what the trackers carry: no ACTIVE row in `docs/decisions.md` names **Runestone**, there is no `docs/specs/runestone.md` (nor `mystery.md`), and the Provident foundation pattern is carried only by an UPSTREAM row in `pending.md`, not by a decision. `emerald.md` contains **no** AI/LLM/tier content at all. | `docs/decisions.md` (grep `Runestone`: 0 matches); `docs/pending.md:60`; `docs/specs/` listing; grep of `docs/specs/emerald.md` for `AI\|LLM\|tier`: 0 matches | Correct the §4 justification to cite what actually carries the pattern; add "write `docs/specs/emerald.md` AI-tooling sync" and "write `runestone.md`/`mystery.md`" to the amendment list. |
| L0-V14 | MINOR | Governance: this needs a **new ACTIVE row**, and a D4 carve-out addition. Recommend a named suite-level design row (e.g. `UNIFIED-DESIGN-GUIDE-001`) rather than a constitutional **D5** — a D5 edits AGENTS.md's "the four design constraints" heading and the review lens, architecture-overview §3, and every review prompt. Candidate amendment set: `familiar.md` (§4.1.1, §4.5), `horoscope.md` (§4.3), `gnosis.md` (§4.3.2, §4.5 args, provider config), `zodiac.md` (§4.2.2, §4.5), `emerald.md` (§4.5 + AI sync), `astrographer.md` (§4.3, §4.5), `astral.md`, `augur.md` (§4.5), `firmament.md` (§4.5.2), `solomon.md` (§4.5.2), `integration-matrix.md` §5, `architecture-overview.md` §6, `decisions.md`, `pending.md`. No change: `provident-dsl.md`/`provident-cordis.md`. | `docs/decisions.md:13-46`; `docs/specs/provident-dsl.md:310-323`, `provident-cordis.md:280-293`; `docs/specs/horoscope.md:305-309`; `docs/integration-matrix.md:201-235` | Land the new row + the carve-out addition; keep the review lens at D1–D4 unless the user explicitly wants a D5. |
| L0-V15 | MINOR | "Full (no approval required)" is bounded by controls the guide does not mention: Horoscope's opt-in execution is off by default and is a non-security feature (so still MCP-reachable), the agent-fence authority layer is independent of tier and review, and no tier permits a bypass of graph authority or background automatic writes. "Full" cannot mean "no gate". | `docs/specs/horoscope.md:305-309`; `Emerald/strata/L2/ai-tooling/interface.md:53,49`; `INV-AI-7` | Define Full as "no *review* gate", explicitly preserving opt-in scope, fences, and per-tool authority gates. |

### 3.2 Validity candidate properties

| Candidate ID | One-line claim | Provenance | Tag | Net-new / promotion / out-of-scope |
| --- | --- | --- | --- | --- |
| CP-01 | The AI level is never accepted in a tool argument; only the operator settings surface changes it, and a level below a tool's minimum refuses that tool with zero provider/store call. | Emerald D-09 "configured by the operator (foundation settings/vault), not by tool args"; `ai-tooling/interface.md:45` | IM | promotion |
| CP-02 | Lockout is monotone: the set of AI tools reachable at level L is a subset of those reachable at every higher level. | proposal §2 levels; §3 answer 3 | IM | net-new |
| CP-03 | A level change governs calls *after* it: work already staged cannot silently commit once the level is lowered below the tool's minimum; it is refused at approval and leaves authority unchanged. | §3 answer 3; Emerald D-24 stale mapping | TP | net-new (implicit today) |
| CP-04 | At AI Disabled and Non-Generative Only, no AI-backed tool is reachable on either surface, while all non-AI features stay reachable on both — D4 is narrowed for AI features and never for the rest. | §3 answer 3; D4 (`docs/decisions.md:16`) | IM | net-new |
| CP-05 | At Approval Required, no AI/MCP-origin mutation reaches authority without an explicit human approve; a revision is a new explicit call with no authority carryover. | Emerald D-19/D-20; `INV-AI-9`, `INV-AI-10` | IM | promotion |
| CP-06 | A staged review item's state machine is closed (pending → approved \| rejected \| revised \| stale \| expired); stale/expired is terminal — a late action refuses `ConflictError` with zero mutation and never returns the item to pending. | `ai-tooling/interface.md:66-68`, `INV-AI-10` | SM | promotion |
| CP-07 | No AI-origin write drives a constraint cascade that produces a second unapproved AI-origin write; cascade is never an approval bypass, and no level permits background automatic writes. | `INV-AI-7` "no background automatic writes"; foundation cascade on the store's constraint/repair engine | IM | net-new |
| CP-08 | The AI level and review policy are GUI-only (not writable, ideally not readable, over MCP); every level change and review action is audited and GUI-resolvable. | D4-CARVEOUT-SCOPE; Emerald D-20 `mcpExposed:false`; D-09 | IM | net-new (the carve-out this proposal must add) |
| CP-09 | Model-tier selection never changes authority: a tier changes which model is called, never citations, validation, or approval gates; the refusal set is tier-invariant. | proposal §3 answer 2; `INV-AI-1`, `INV-AI-3` | IM | net-new |
| CP-10 | A tier/model change that alters the provider/model identity invalidates derived caches and forces a rebuild — never a silent reuse or silent mismatch. | Gnosis ENGINE-DURABLE-INDEX-PERSISTENCE | TP | promotion |
| CP-11 | Every tier has a locally sustainable default; a deployment with no cloud credentials can operate at every tier, and no tier default resolves to a hosted provider without explicit opt-in. | D2; `gnosis.md:163`, `zodiac.md:230`, `familiar.md:351-352` | IM | net-new |
| CP-12 | No app presents an empty-context free-text entry point as its primary AI interaction surface; every user AI input carries a context binding (selection/document/pane) unless a recorded carve-out names the conflicting pinned contract. | proposal §2 bullet 4; §3 answer 1 | SM | net-new (carve-out set is the checkable part) |
| CP-13 | A carve-out app's conversation contract is unchanged by the rule — Familiar's conversation model and its 1:1 MCP mapping remain intact. | `familiar.md:177-218`, `:661-664` | IM | net-new |
| CP-14 | No GUI shape creates a D4 asymmetry: where an app renders intermediate AI output or asks the user for input in a pane/stage, the same information is reachable on its MCP surface, or the feature is a recorded carve-out. | D4; `integration-matrix.md:201-235` | IM | promotion |
| CP-15 | Any admin console for a backend app is a Provident-foundation surface — its own Electron/Node app or a panel registered in the host's operator admin registry; no bespoke non-Provident admin UI. | proposal §2 bullet 1; `architecture-overview.md:176`; `Provident-Node/.../module-map.md:17` | IM | net-new |
| CP-16 | Inter-module (in-app) communication goes through the foundation module bus; inter-app communication goes through Augur; neither crosses the other boundary. | `Provident-Electron/docs/L1/modularity.md:84`; AUGUR-SOLOMON-BOUNDARY | IM | promotion |
| CP-17 | The "output artifact" boundary is per app and declared: a tool is Support-Only iff its writes are confined to derived/rebuildable state outside that app's declared output-artifact set. | proposal §2 bullet 2; Emerald `non-code` definition (D-09) | IM | net-new (per-app drafting) |
| CP-18 | AI-level transitions are legal in both directions (no ratchet); lowering never resurrects refused work, and raising is an explicit operator act, never inferred from model availability. | proposal §2 (implicit) | SM | net-new |
| CP-19 | Every multi-tier provider an app can be configured with has a default tier resolution; an unknown provider/model refuses, never silently falling back to another model. | §3 answer 2 | IM | net-new |
| CP-20 | Stage/pane logic writes land on declared addresses under declared constraints; an undeclared listener registration is refused at module activation, and one write turn delivers at most once per distinct handle. | `Provident-Electron/docs/L1/modularity.md` §2, `S-3`/`S-11`/`S-13` | IM | out-of-scope (foundation-owned; the guide only cites it) |

### 3.3 Validity open questions for the user

1. Two axes or one ladder (supersede Emerald D-09/D-19)?
2. Is the AI level itself GUI-only (not writable via MCP)?
3. Where does the provider/model registry live — per app or promoted into the foundation? Must every tier have a local default?
4. Which apps get their own admin console vs a host-registered operator admin panel? Is Gnosis (headless Rust) out of Part 1's scope?
5. What are the Part 4 carve-outs (Familiar, Runestone `user-chat`, Mystery)?
6. What happens to already-queued/staged AI work when the level is lowered — invalidate, hold, or complete under the accepting level?
7. Is the "select text → right-click → input" interaction a mandated foundation capability or a per-app goal?
8. D5 or a named suite row?

---

## 4. Critique review (step 2)

**Input inventory note (verified by glob):** `docs/specs/` contains no `runestone.md`, no
`mystery.md`, no `alchemist.md`, no `augur-console.md` (the Augur Console contract lives in
`../Augur/docs/specs/augur-console.md`). Runestone and Augur Console are the two most
AI-relevant apps in the suite and neither has an in-repo contract; both ship code.

### 4.1 Critique findings

| ID | Severity | Finding | Evidence | Recommended resolution |
| --- | --- | --- | --- | --- |
| **B-1** | **BLOCKER** | **The five-level ladder fuses two orthogonal settings that are already pinned as independent and shipped.** Emerald's canonical contract pins a four-tier ordered capability ladder **and a separate `reviewRequired` boolean that may be enabled at any tier**. | Proposal §2 bullet 2; `Emerald/strata/canonical/contracts.json:647-676`, `:677-691`; `Emerald/strata/L2/ai-tooling/interface.md:206`; `Emerald/strata/L2/test-instrumentation/integration-cases.md:29`; `Emerald/strata/L1/implementation-plan.md:69` (D-09) | Pin **two** settings, not one ladder: (i) an ordered capability level, (ii) an independent "mutations require approval" flag. If the user genuinely wants a single ordinal, the guide must carry an explicit supersession row for Emerald **D-09 + D-19** and accept that `AI Disabled + approval-required for MCP-origin writes` becomes unrepresentable. |
| **B-2** | **BLOCKER** | **"Approval Required" is structurally unattainable for an MCP-only principal**, while §3 answer 3 says the level governs both GUI and MCP. Emerald pins the review *decisions* (approve/revise/reject) as window-admin-only, `mcpExposed:false`, `selfApprovalDenied:true`. An MCP caller stages a change and then has no path to commit it. | Emerald `strata/L2/ai-tooling/interface.md:4` (D-20); `Emerald/strata/L2/mcp-contract/mcp-contract.test.ts:140`; proposal §3 row 3; `docs/integration-matrix.md:233-235` | State the D4 position explicitly and get user sign-off on one of: **(a)** approval stays human-window-only, MCP returns a documented terminal fail-state (`STAGED_AWAITING_HUMAN_APPROVAL`), and "review-action authority" is added as a **new row in `D4-CARVEOUT-SCOPE`** — note the current carve-out list does not contain it; or **(b)** define a non-agent MCP principal class permitted to approve. Also settle the pre-existing inconsistency: `horoscope.md:464` exposes agent opt-in over MCP while `familiar.md` §4.4 pins agent-execution authorization as GUI-only. |
| **B-3** | **BLOCKER** | **The behavior the guide generalizes from does not exist in the suite repo.** `docs/specs/emerald.md` contains **none** of AI tiers, review staging, `emerald.attribution.propose`, `emerald.fact.compile`, agent fences, or git management — and its provisional MCP table uses a different naming convention than the shipped catalog. | `docs/specs/emerald.md:284-306`; grep `ai-tooling\|attribution\|compileFact\|fact.compile\|intelligence` in `docs/specs/emerald.md` → **0 matches**; `Emerald/strata/canonical/contracts.json:350-620`; `docs/defects.md:646-685` GAP-28 | Gate-1 must not generalize from an unwritten contract. Either (i) author the missing Emerald AI-tooling + review contract into `docs/specs/emerald.md` (or a new suite-side spec) **and** resolve the `emerald_*` vs `emerald.*` naming drift, or (ii) have the guide cite `Emerald/strata/L2/ai-tooling/` by path as the normative source. Change-analysis should price (i). |
| S-1 | STRUCTURAL | "Every app with built-in AI tooling" has no owning-app list, no exemption list, and no home for the setting in the app that has the most AI. Gnosis has **no GUI and no MCP surface**, yet holds the generative legs (`hyde`, `compression:'extract'`, `multiQuery`, `subTaskDag`, the candidate-fact light LLM); those are invoked through the Astrographer shell's `ragQuery` params. | `gnosis.md:43-45`, `:111-114`, `:886-894`, `:872`, `:523-558`; `architecture-overview.md:133`; `docs/integration-matrix.md:226-231` | Add an explicit **amendment/exemption matrix** (app → UI-bearing? → AI tooling today? → level home → owner → amend vs exempt → in-repo contract that must change). State that a backend engine's level is hosted and enforced by its shell, and that the shell — not the engine — owns the refusal. |
| S-2 | STRUCTURAL | **No canonical tier-denied refusal or fail-state.** "The level governs both GUI and MCP" is unverifiable without one. Emerald has `AiTierDenied`; no other contract has any AI-tier refusal. | Emerald `ai-tooling/interface.md:206,216,244`; grep `non-generative\|AiTier\|AI tier` across `docs/**` → only the proposal matches | Pin one canonical refusal name and require a §6 fail-state row per AI-bearing app, plus the Property-register `IM` row. |
| S-3 | STRUCTURAL | **"The level governs MCP" is ambiguous between *applies to* and *settable via*, and the settable reading directly contradicts a pinned, tested invariant.** Who owns the setting (operator/admin, per-app, per-user, suite-wide) is undefined. | Emerald `ai-tooling/interface.md:203,222`; `Runestone/strata/L1/module-map.md:53,67`; `Provident-Node/strata/L2/browser-shell-ui/L3/design.md:276`; `Provident-Node/strata/L2/realm-runtime/L3/design.md:11` | Say in the guide: **the level is an operator-owned, admin-gated, audited setting; it APPLIES to the GUI and the MCP surfaces but is not settable through MCP** — and add "AI-tooling level / review-required setting" to `D4-CARVEOUT-SCOPE` explicitly. |
| S-4 | STRUCTURAL → **RULED §7.7** | **"Output artifacts" is never defined per app, and both named Support-Only examples fail on inspection.** (a) Gnosis doc→graph buildout commits LLM-proposed `fact` nodes with citations — the graph *is* the artifact Gnosis owns. (b) Emerald's `non-code` tier explicitly *allows* "LLM fact creation, cross-linking, attribution proposals". (c) `zodiac_enrich` is an ingestion-time **local-LLM** pass writing graph enrichments under a D2 cost budget with no per-change approval — fits none of the five levels. | `gnosis.md:523-558`; `decisions.md:42`; `Emerald/strata/canonical/contracts.json:666-669`; `docs/specs/zodiac.md:222-236`, `:372`, `:540-542` | Define "output artifact" **per app** in the amendment matrix (e.g. Astrographer = documents/wiki; Emerald = source files + project graph; Gnosis = fact/graph store; Zodiac = pre-graphed corpus) and state whether a *derived index/graph* counts. Re-classify the two examples. |
| S-5 | STRUCTURAL | **The no-chatbox carve-out rests on a factual error.** Per the frozen corpora **Runestone has no conversation surface at all** — so §3 answer 1's premise ("conversation-centric apps (Familiar, Runestone)") is wrong for Runestone. Familiar's pinned primary surface *is* a chat, and its `sendMessage` has **no target/anchor parameter**. Mystery (message board, PLANNED, no spec) is the third natural candidate. | `Runestone/strata/canonical/layout.json:8-52`; `Runestone/strata/L1/module-map.md:39-47`; `familiar.md:663-664`, `:206`, `:616`; `architecture-overview.md:150` | Adopt carve-out language distinguishing *conversation with a named subject and retained context* from *an unaddressed landing prompt*, and file the Familiar amendment (`sendMessage` gains an optional object anchor). Draft text in §4.2 below. |
| S-6 | STRUCTURAL | **"A styling/branding decision" has no enforcement home and collides with a foundation-owned, app-scoped theming contract.** The foundation pins theme tokens as validated CSS vars applied only to the app root/Shadow DOM; the only pinned palette (`BRAND-BANNER-THEMING`, 11 tokens) is for the **LinkedIn banner asset**, not in-app chrome. | `Provident-Node/strata/L2/realm-runtime/L3/design.md:489`; `realm-runtime/detailed-plan.md:79,143,149`; `realm-store-records/interface.md:36`; `decisions.md:32-33`; `docs/specs/linkedin-banner.md:147,189` | State ownership: a suite-wide interaction-pattern rule that constrains the shell/primary surface is a **foundation-level** rule; anything app-local is an app theme/settings declaration. Add a clause that the banner palette is not a UI-theme mandate unless the user says otherwise. |
| S-7 | STRUCTURAL | **Model-tier presets ignore the shipped provider precedent and four of its hard constraints.** (a) Runestone pins provider kinds `openai-compatible \| anthropic \| ollama \| fake-deterministic`, operator-approved endpoints, DNS pin, loopback-only `http`, vault **credential aliases only**. (b) **No silent fallback**: `fallbackRouteKey` is refused `UnknownField`, router failures map to explicit refusals. (c) No cost/token accounting exists anywhere. (d) D2 wants a local default, yet all eight named models are cloud; (e) model-provider credentials are **not** in `D4-CARVEOUT-SCOPE`. | `Runestone/strata/L2/model-provider/interface.md:15,19,87,452-453`; `model-provider/L3/attack-surface.md:28`; `Runestone/strata/L1/module-map.md:42,53`; `decisions.md:28`, `:14` | Pin: (i) **fail-closed on unavailability** — no silent cross-tier downgrade; (ii) a **local-first default mapping** for each tier; (iii) a **model-provider credential + endpoint config row** added to `D4-CARVEOUT-SCOPE`; (iv) cost visibility as an explicit open item or a pinned surface. |
| S-8 | STRUCTURAL | **The tier-assignment owner and the granularity are both undefined, and two different granularities already ship.** Runestone routes per call (`routeKey`s + `ModelProviderPort.classify`); Emerald gates per tool (`minAiTier`). | `Runestone/strata/L1/module-map.md:11,17`; `model-provider/interface.md:87`; `Emerald/strata/canonical/contracts.json:444-468` | State the granularity (**per tool** is the only one both corpora can express) and the decider (the tool's spec declares a `minTier`/default; the operator's level is the ceiling; the user's shift is bounded by that ceiling). Reconcile with Runestone's per-call router. |
| S-9 | STRUCTURAL | **State/transition gaps: none of the following is specified** — (i) in-flight AI work when the level drops; (ii) disposition of pending approvals on a drop; (iii) queued background graph builds; (iv) whether lowering is immediate; (v) the fresh-install default; (vi) precedence (per-tool < per-app < suite-wide < operator); (vii) audit/observability of approvals. | Emerald `contracts.json:677-718`; Emerald `ai-tooling/interface.md:4`; `Runestone/strata/L2/model-provider/detailed-plan.md:158`; `zodiac.md:540-542`; `horoscope.md:369-371` | Add an explicit transition table (or defer to the spec gate with a named owner): lowering to `AI Disabled` is immediate and denies the next call; pending approvals on a lower become `stale` and any later approval refuses `ConflictError` with zero authority mutation; in-flight provider calls are cancelled with no late mutation; queued derived-index work is dropped, not resumed, or resumed only under the restored level. Pin the fresh-install default and the precedence order. |
| S-10 | STRUCTURAL | **The guide's own rules are not checkable, and no compliance-sweep owner is named.** "Intermediate AI output … rendered pane/stage output" and "final output in deliverable form" have no schema, node/type name, refusal, or lint; "no-context chatbox" has no checkable predicate; the guide names no owner to sweep the 12 existing tool contracts. | `AGENTS.md` gate 2 + GW-PBT-R2/R12; `decisions.md:44`; proposal §1 | Give each rule a checkable statement or park it with rationale (e.g. "no suite app's primary surface exposes a free-text input whose submission has no named target"; "every AI-driven write is either staged (`PendingReview`) or an explicit user-invoked tool call"; "AI responses render into a pane/stage node id declared in the app's layout"). Name a sweep owner and require `docs/pending.md` + `decisions.md` rows. |
| S-11 | STRUCTURAL | **"Approval Required" generalizes from one precedent while three incompatible approval precedents already exist, plus a naming drift.** Emerald implements approve/reject/**revise**, and "retry" is not an action. Runestone has a privilege-approval queue with version-snapshot revalidation; Horoscope has opt-in per-widget agent execution with an audit trail. | Emerald `contracts.json:692-696`; `Emerald/tests/unit/ai-tooling/review.test.ts:460`; `Runestone/strata/L2/graph-studio-ui/L3/design.md:369`; `horoscope.md:305,369-371,464` | Use Emerald's actual vocabulary (approve/**revise**/reject; retry = new request), and state whether the suite-wide contract is *one* approval semantic or a family of three with named differences (queue, expiry, version revalidation, audit). Add an explicit audit/observability requirement. |
| S-12 | STRUCTURAL | **Cost/scale: adopting a five-level ladder reopens two frozen, implemented corpora.** Emerald's design corpus is frozen with freeze gates and next free decision id D-33; Runestone's corpus is frozen post-freeze delta-only. The proposal self-describes as "documentation deliverable only", which understates the real delta (code + tests + regenerated canonical JSON in two repos). | `Emerald/README.md:5`; `docs/pending.md:82` D16; `Runestone/strata/L1/reviews/freeze-record.md:51`; proposal §1 | Change-analysis must price this: additive mapping (Emerald keeps D-09, suite level maps 1:1) is far cheaper than supersession. |
| S-13 | STRUCTURAL | **Duplication/drift risk.** The guide restates the Provident foundation pattern, D4, and would restate Emerald's `aiTiers` and Runestone's provider registry — all already pinned elsewhere. Per the single-source rule it should point, not restate; and every level/tier rule will also need edits in each app's §6 fail-state table. | `architecture-overview.md:162-188`, `:281-288`; `Emerald/strata/canonical/contracts.json:647-676`; `Runestone/strata/L1/module-map.md:42,53`; `AGENTS.md` item 2 | Carry only the **net-new** rules (level ladder, tier presets, no-chatbox rule, refusal name, transition table) and cite the pins it builds on. |
| S-14 | MINOR | **"Admin consoles for backend apps" is undefined, and its only precedent lives outside this repo while the tracker points at a stale path.** Augur Console is exactly the pattern (Provident dashboard/admin console for a backend service, 5 panes, operator/admin origin) but the suite repo has no `augur-console.md`; the `Augur — GAP-27` bullet in `docs/next-steps.md` cites `docs/specs/augur-console.md` **and** `docs/context/suite-design/`, neither of which exists in this repo. | `Augur/docs/specs/augur-console.md:1,33,117,327`; the `Augur — GAP-27` bullet in `docs/next-steps.md`; `archive/reviews/2026-12-27-augur-doc-review.md:5-10`; `docs/defects.md:623-625` | Add the admin-console definition explicitly (operator-origin, distinct-origin window, audited, panes-only, no LLM) and cite Augur Console as the worked example. Fix the two stale citations. |
| MINOR-1 | MINOR | §5 Input list is stale relative to the gate it feeds (omits `linkedin-banner.md`, `astral-mvp-design.md`, `familiar-proposal.md`/`familiar-review.md`; does not note the absence of `runestone.md` / `augur-console.md`). | Proposal §5; glob of `docs/specs/` | Replace the list with an "exists / absent" inventory. |
| MINOR-2 | MINOR | **Vocabulary collisions.** The new level name **Full** collides with Gnosis's `full` vector field and with Emerald's `full` tier; "level" / "tier" / "preset" / `minAiTier` / `aiTier` are used interchangeably across §2 and §3. | `gnosis.md:789`; `Emerald/strata/canonical/contracts.json:647-676` | Pick one noun per concept (*AI level* for the ladder, *model tier* for fast/mid/heavy, *min level* for the per-tool gate) and ban the others in the spec. |
| MINOR-3 | MINOR | **Provider set is unstable between §2 and §3, and one model name is undefined.** §2 lists Haiku/Luna/DS Flash Low, Sonnet/Terra/DS Flash High, Opus/Sol/Kimi; §3 answer 2 names OpenAI, Anthropic, Google; "Fable tokens" appears once and is not on any list. | Proposal §2 bullet 3, §3 row 2 | Resolve the provider set with the user; keep §2 verbatim as the record but make the normative tier vocabulary provider-agnostic. |
| MINOR-4 | MINOR | §4's "not yet present" claim needs a qualifier. True of *this repo's* trackers and specs; false of the suite as shipped — two sibling corpora pin AI tiers and a provider registry. | Proposal §4; `Emerald/strata/L1/implementation-plan.md:69`; `Runestone/strata/L1/module-map.md:13,53` | Restate as "not present in this repo's `decisions.md`/`docs/specs/*.md`; the sibling corpora pin the per-app half" and carry an explicit supersession statement. |

### 4.2 Draft carve-out language for the no-chatbox rule (critique proposal, not yet adopted)

> **No-context-chatbox prohibition.** No suite app may present a free-text input whose
> submission has **no named target** (the "Ask anything" / "Describe what you want to build"
> landing prompt). Every user message input MUST be **attached to a contextual action with an
> identified object** (a selection, document, node, run, page, or widget), and the resulting
> exchange MUST be scoped to that object.
>
> **Carve-out 1 — Familiar.** Familiar's conversation surface (`familiar.md` §4.1.1/§4.5) is
> **conversational by pinned contract** and is carved out **only** to the extent that each turn
> is anchored: `sendMessage` MUST accept an optional object anchor
> (`{conversationId, content, anchor?}`) and the UI MUST require an anchor for a turn that
> would otherwise be unaddressed. A Familiar instance that renders a landing input with no
> conversation and no anchor is in violation. (This is a Familiar contract amendment —
> `sendMessage` today has no anchor field.)
>
> **Carve-out 2 — Mystery (PLANNED).** A message board's post composer is a **subject-addressed**
> input (a board/topic/reference is the object); it is carved out once `docs/specs/mystery.md`
> exists. Until then it is a parked candidate, not an exemption.
>
> **No carve-out for Runestone** — Runestone's frozen layout declares 8 panes and 1 stage and
> **no conversation surface**, so it needs no carve-out; its graph-studio inputs already have
> named targets.

### 4.3 Critique candidate properties

| Candidate ID | One-line claim | Provenance | Tag | Net-new / promotion / out-of-scope |
| --- | --- | --- | --- | --- |
| CP-1 | No LLM, embedding, or decision-model call occurs while the app's AI level is `AI Disabled`. | §2 bullet 2; Emerald D-09 `none` | IM | promotion |
| CP-2 | At `Non-Generative Only`, no generative LLM call occurs; embedding/decision calls may. | §2 bullet 2 verbatim | IM | promotion |
| CP-3 | The AI level, the review-required flag, and the model-tier selection are read only from operator-maintained settings — never from tool arguments, tokens, renderer state, or an MCP request body. | Emerald `ai-tooling/interface.md:203,222`; Runestone `module-map.md:53` | IM | promotion |
| CP-4 | A tool whose minimum level exceeds the configured level refuses **identically on the GUI and the MCP surface**, before argument inspection and before any provider/store/egress call. | Emerald `ai-tooling/interface.md:206,216,244` (`AiTierDenied`); matrix §5 | IM | promotion + **needs a canonical refusal name (S-2)** |
| CP-5 | When mutations require approval, no AI- or MCP-origin mutation becomes authoritative before a human approval; the pre-approval state has zero authority mutation. | §2 bullet 2; Emerald `contracts.json:706` | IM | promotion |
| CP-6 | The principal that produced a staged change cannot approve it (self-approval denied). | Emerald D-20 `selfApprovalDenied:true` | IM | promotion |
| CP-7 | No suite app's primary surface exposes a free-text input with no named target; every user message input is attached to a contextual action with an identified object. | §2 bullet 4 verbatim | IM | **net-new** |
| CP-8 | Intermediate AI output and AI requests for user information render as pane/stage output, not as an appended artifact mutation. | §2 bullet 4 verbatim | IM (checkable only after S-10 defines the predicate) | **net-new** |
| CP-9 | A model tier never silently falls back to a different tier or model on unavailability; unavailability is an explicit refusal or an operator-configured route. | Runestone `model-provider/interface.md:87`; proposal §2 bullet 3 (implicit) | IM | promotion + **unstated (unknown known)** |
| CP-10 | Provider endpoints and credentials are operator-admin-only and never MCP-reachable; no raw credential enters arguments, results, logs, or artifacts. | Runestone `model-provider/interface.md:15,19,452-453`; `decisions.md:28` | IM | promotion + **carve-out list amendment** |
| CP-11 | The AI level is a total order; any jump between levels is a legal set-transition, and no transition can be performed by a non-operator principal. | §2 bullet 2 (implicit ordering); Emerald `contracts.json:647-653` | SM | promotion (conditional on B-1) |
| CP-12 | Pending approvals form a state machine: `pending → approved \| rejected \| stale`; terminal states are not reusable; a re-attempt is a **new** request with a new id. | Emerald `contracts.json:697-706`, `review.test.ts:460` | SM | promotion |
| CP-13 | Lowering the AI level does not leave a staged change approvable: a pending approval that predates the change is `stale` and any later approval refuses `ConflictError` with zero authority mutation. | Emerald `contracts.json:718`; Runestone `graph-studio-ui/L3/design.md:369`; **not stated in the proposal** | SM | **implicit (unknown known)** |
| CP-14 | Lowering to `AI Disabled` takes effect on the next call and denies it; in-flight provider calls are cancelled with no late emission, mutation, or event; queued derived-index work does not resume under the lower level. | Runestone `detailed-plan.md:158`; Emerald D-22; `zodiac.md:540-542`; **not stated** | TP | **implicit (unknown known)** |
| CP-15 | No AI call may begin after a committed level-lowering; the bound is one call (the next call is evaluated under the new level). | Derived from CP-14; Emerald D-22 per-call capabilities | TP | **implicit (unknown known)** |
| CP-16 | Pending approvals are bounded: an expired entry becomes `stale` and cannot be approved; a full queue refuses with a named `OversizeInput`. | Emerald `contracts.json:718`; Runestone `MAX_PRIVILEGE_APPROVALS` | TP | promotion |
| CP-17 | Every approval decision and every refused AI-tier call is recorded in an audit log / structured event, redacted, and bounded. | Horoscope `:369-371`; Emerald `contracts.json:704-705`; **only implied** | IM/TP | promotion |
| CP-18 | A fresh install has a pinned default AI level, and a per-tool minimum can only *narrow*, never widen, the operator's level. | Runestone `module-map.md:11`; **default value unspecified** | IM | **implicit (unknown known)** |
| CP-19 | Any app whose repo has a frozen corpus is either mapped 1:1 onto the suite level or carries a dated supersession row. | `Emerald/README.md:5`; `Runestone/.../freeze-record.md:51`; `docs/pending.md` D16 | TP (process bound) | net-new (process) |
| CP-20 | Out of scope for this review: token/cost accounting, provider-tier equivalence tables, and any in-app theme/palette mandate derived from the banner contract. | `decisions.md:32-33`; no cost surface exists in any corpus | — | out-of-scope (parked) |

**Unknown knowns surfaced:** the fresh-install default level (CP-18), the precedence order
per-tool < per-app < suite-wide < operator, the disposition of pending approvals and queued
background work on a level drop (CP-13/CP-14), fail-closed on model unavailability (CP-9), the
audit requirement (CP-17), and the definition of "output artifact" per app (S-4).

### 4.4 Critique open questions for the user

1. One ladder or two knobs?
2. Is the AI level settable over MCP, or only *applied* to MCP?
3. Approval for MCP-only users — documented fail-state + carve-out row, or a non-agent MCP approval principal? (Also settles `horoscope_set_todo_agent` vs Familiar's GUI-only authorization.)
4. Where is the setting's home, and whose is it? Fresh-install default?
5. What counts as an "output artifact" per app? Re-classify the two Support-Only examples; where does `zodiac_enrich` sit?
6. Fail-closed on model unavailability? Add model-provider credentials/endpoints to `D4-CARVEOUT-SCOPE`?
7. The no-chatbox rule's ownership and reach — accept the anchored-conversation carve-out text and the Familiar amendment? Foundation-shell rule or per-app rule?
8. Additive or superseding landing against the two frozen corpora?
9. Housekeeping: the `Augur — GAP-27` bullet in `docs/next-steps.md` cites `docs/specs/augur-console.md` and `docs/context/suite-design/` (neither exists here); `archive/reviews/2026-12-27-augur-doc-review.md` is an Augur-repo review parked here pending relocation. Lift the admin-console pattern into a suite-repo spec, or cite by path?

---

## 5. Architecture review (step 3) — verdict: PROCEED-WITH-RESHAPES

**Document ID:** `UNIFIED-DESIGN-GUIDE-REVIEW-001` §5 (architecture review, step 3)
**Date:** 2026-12-28 · **Verdict:** **PROCEED-WITH-RESHAPES** (§3 of this text is the gate-2 fold set)
**Basis:** proposal (§2 verbatim, §3 scoping answers), validity review §3 (L0-V1..V15), critique review §4 (B-1..B-3, S-1..S-14, MINOR-1..4), intake research, and re-inspection of `Provident-Electron`, `Provident-Node`, `Provident-Storeroom`, `Emerald`, `Augur`, `Runestone` (by path) plus this repo's `docs/specs/*.md`, `docs/decisions.md`, `docs/integration-matrix.md` §5, `docs/pending.md`, `docs/next-steps.md`, `docs/defects.md`.

---

### 5.1 Recommended architecture (by part)

#### A · Part 2 — AI-tooling levels

##### A.1 Two axes, and exactly what the user's five names become

**Decision: two axes.** Axis 1 is an **ordered AI capability level**; axis 2 is an **independent `approvalRequired` flag**. The user's five names are a **preset menu over the grid — not a supersession.**

The user's own wording forces this reading rather than merely permitting it:
- "Approval Required (**full tool access**, but AI/MCP-driven changes have the approve/reject/retry semantics…)" — pins that preset to the **top capability rung**.
- "Full (**no approval required**)" — defines the top rung by the *absence* of the approval requirement.

Two names sharing "full tool access" and differing only in the approval requirement is, exactly, one capability rung split by an orthogonal flag. The list is a projection of a 4×2 grid onto five rows.

**Axis 1 identifiers (suite vocabulary; ordered):**

| # | Identifier | Suite meaning (generalized) |
| --- | --- | --- |
| 1 | `ai-disabled` | no LLM, embedding, or decision-model call; no AI-backed tool reachable |
| 2 | `non-generative-only` | embedding and decision models only; no generative LLM call |
| 3 | `support-only` | adds generative LLM tools whose writes land **outside the document flow** (entity extraction, interlinking, fact/relation graph writes, derived state) — **the user's document-flow criterion, §7.7**; per-app declaration = "what is its document flow" |
| 4 | `full` | adds generative tools that write **inside the document flow** (an Astrographer document paragraph, an Emerald code line) |

**Axis 2:** `approvalRequired: boolean` — independent, legal at every rung.

**The five presets (the UI may and should keep showing exactly five names):**

| User's preset name | → axis 1 | → axis 2 |
| --- | --- | --- |
| AI Disabled | `ai-disabled` | `false` |
| Non-Generative Only | `non-generative-only` | `false` |
| Support Only | `support-only` | `false` |
| **Approval Required** | `full` | **`true`** |
| **Full** | `full` | `false` |

**What the two-axis shape makes legal that the ladder cannot express** (all four are real, and Emerald already ships the first):
- `ai-disabled × approvalRequired=true` — "no AI at all, but every agent/MCP-origin edit is reviewed." Emerald **pins this state as legal in a test** (B-1 evidence: `Emerald/strata/L2/test-instrumentation/integration-cases.md:29`). The five-name ladder would make it *illegal* — a **security regression**, since an operator could no longer express the most conservative policy combination.
- `non-generative-only × true`; `support-only × true` — "embeddings/support tools are fine, but no agent write lands unreviewed."
- `full × true` (the ladder's "Approval Required") and `full × false` (its "Full") — the two presets, now derived rather than enumerated.

**Illegal (refused at validation, and each needs a §6 row):** an unknown level identifier; `approvalRequired=true` on an app whose contract declares no review queue / no declared gated-tool set (fail-closed at the settings write — never a silently inert flag); a per-tool `minLevel` on a tool absent from the app's declared tool catalog; a `minLevel` *above* `full`. (A `minLevel` above the operator's level is not an illegal *setting* — it is a runtime `AiLevelDenied`.)

##### A.2 Relationship to Emerald: additive, with one vocabulary-alignment row

Emerald's mapping is **total**:

| Emerald (`contracts.json:647-676`, `ai-tier.ts:4`) | Suite | Delta |
| --- | --- | --- |
| `none` | `ai-disabled` | name only |
| `non-generative` | `non-generative-only` | name only |
| `non-code` | `support-only` | name + one `allows`-sentence restatement |
| `full` | `full` | none |
| `reviewRequired` (`contracts.json:678`) | `approvalRequired` | name only |
| `AiTierDenied` (`ai-tier.ts:34`) | `AiLevelDenied` | name only |

**Recommendation — additive, not superseding.** Emerald **D-09 and D-19 STAND** and are cited as the per-app half; the guide generalizes from them rather than replacing them. What Emerald owes is **one new decision row (its next free id is D-33, `docs/pending.md` D16)** recording the identifier alignment — a pure vocabulary change (no behavior change, no test-semantics rewrite, plus a `docs-generate` run).

**The enabler that makes this genuinely cheap (and that neither prior review found):** make the level ladder a **floor predicate** — *the suite level is a minimum over the app's declared output-artifact set, and a per-tool `minLevel` MAY be stricter than the suite floor*. Emerald's own classification then survives **untouched**, including its placement of LLM code/comment **proposals** at `full` (`contracts.json:671-674`): that is stricter than the suite floor (a proposal lives in a non-authoritative pending store, `contracts.json:806-808,830-834`), and stricter-than-floor is **legal and not a finding**. Emerald never needs a semantic reclassification; the S-12 cost collapses to strings.

**Zero-touch fallback (user decision UD-2):** if the user will not reopen Emerald's frozen corpus, the suite spec keeps Emerald's identifiers as documented suite aliases for its own app and accepts a named drift. That is worse (it reproduces MINOR-2's collision: "tier" must mean model tier, and `AiTierDenied`/`minAiTier` say "tier" for the level).

##### A.3 Home, ownership, precedence, default

- **Owner:** the **operator**. Admin-gated, audited. **Applies to** the GUI *and* the MCP surface; **not settable through MCP** (D4 carve-out, §4 below).
- **Home:** **per-app, on the operator settings surface of the foundation host the app runs on.**
  - Provident-Electron: a module-contributed `capabilities.settings[]` section — `{id, label}`, filled by the module's own authored nodes at the pinned id `settings-<module>-<id>` (`settings-section-<module>-<id>`), with named refusals `settings-frame-invalid`/`settings-handler-unknown`/`settings-handler-ambiguous`; *"The security controls remain host-only, and the agent still cannot dispatch the operator graph"* (`Provident-Electron/docs/guides/modules.md:415-431`).
  - Provident-Node: an **operator-origin admin panel** on the `AdminRoutePanelPort` registry (`AdminRouteRegistration`/`AdminPanelRegistration`, D-40), rendered in `browser-shell-ui`'s distinct-origin operator container (D-01); refusals `admin-origin-required`/`admin-forbidden`/`admin-auth-required`/`admin-required`/`re-auth-required` (`Provident-Node/strata/L2/realm-runtime/interface.md:29,51`; `shared-contracts/interface.md:84`).
  - **Record home:** a **foundation operator-settings storeroom with no MCP path** — the exact property already pinned for the operator's security record: *"ONE `provident-storeroom` instance of its own — its own lifetime, its own file, and no MCP path resolving into it (D-18)"* (`Provident-Electron/src/main/operator-settings/index.ts:1-3`).
  - **This is the cheapest part of the whole proposal:** the setting's required security posture is already the shipped posture of the operator settings surface. The AI level is a new *section on an existing, already-GUI-only surface* — no new authority, no new store, no new boundary.
  - **Not** per-deployment, **not** per-user, **not** suite-wide. One value per app instance per profile (matches Emerald's per-principal resolver attribute, `Emerald/src/mcp/principal.ts:78-103`, and Runestone's per-app registry `ctx.storage('providers')`).
- **Precedence (answers S-9(vi)):** operator level (the ceiling) **>** per-tool `minLevel` declared by the tool's spec (narrows only, never widens) **>** the per-call model-tier choice (never a level). No per-user override exists and none may be added without a new decision.
- **Fresh-install default:** **`ai-disabled` + `approvalRequired: false`** — fail-closed, D2-consistent, and matches the fact that no app ships any AI-level UI today (GAP-UDG-3). (User decision UD-5; the alternative is `non-generative-only`, which lets embeddings run out of the box.)

##### A.4 Canonical refusal

**One name, suite-wide, PascalCase (matching `docs/specs/*.md` §6 fail-state style): `AiLevelDenied`.**

```
AiLevelDenied {
  code: 'AiLevelDenied',
  tool:        <fully-qualified tool name>,
  required:    <level identifier>,   // the tool's declared minLevel
  configured:  <level identifier>,   // the operator's level at call time
  surface:     'gui' | 'mcp',
  message:     'AI level below tool minimum'
}
```

- **Ordering (must be pinned):** principal/auth → **level check** → approval gating (stage vs. commit) → argument validation → provider/store/egress. A call that is *both* level-denied and argument-invalid refuses **`AiLevelDenied`** (deterministic, testable). At a denial there is **zero provider call, zero store read, zero egress**.
  - Emerald's gate evaluates the tier check before the handler (`Emerald/src/mcp/gate.ts:257-265`); whether it precedes argument validation is **not verified in this pass** — the ordering pin is net-new and may require an Emerald unit.
- **GUI/MCP parity:** identical code, identical field set, identical ordering. MCP returns it as a **structured error result, not a throw** (the pattern every suite spec uses, e.g. `familiar.md:633-635`); the GUI renders it on the pane/stage that hosted the control.
- **Present-and-refused, not delisted (settles research open question #8):** the level **never changes `tools/list` membership**. Rationale: that is Emerald's shipped behavior (the gate refuses, the tool stays); the foundation's `mcpExposed`/`guiOnly`/`adminOnly` exposure metadata is a **static declaration** (Provident-Node `module-system` D-40 `tool-exposure-conflict`/`tool-metadata-malformed`); making discovery a function of a runtime-mutable security setting would mint a new authority surface and would leak the level over MCP (violating the carve-out). The client learns the level by refusal — documented as such.

##### A.5 Transition table on a level change

The foundation constraint first, because it forbids the obvious design: the store fires every listener **synchronously inside the verb**; a main half re-entering the store during its own delivery is refused by name **`reentrant-call`** (`Provident-Electron/docs/L1/modularity.md:62` `S-11`, `:9` item (4), D-105). Since `provident-storeroom@2.0.0` the package **settles listeners before the write answers** (`Promise.allSettled` over every started body's returned value, `modularity.md:106` `H-4`), and a listener's own write opens a **fresh message log** (`index.d.ts:546-555`, D-53). **So "cascade" cannot mean a background repair writer — and it does not have to.**

| Event | Effect | Timing / barrier | Refusal | Authority mutation |
| --- | --- | --- | --- | --- |
| Operator lowers level L→L′, L′<L | 1. the AI-settings record commits L′ | the write itself | — | the record only |
| | 2. every pending approval item whose tool `minLevel` > L′ → **`stale`** | the review store's listener issues these as **one dependent commit** (its own message log); because the listener returns a thenable, the level write **does not answer until that commit has settled** | — | none (`candidateCleared: true`, tombstone retained) |
| | 3. any later approve/revise/reject on a stale item | — | `ConflictError`, **zero mutation**, never returns the item to `pending` | none |
| | 4. the next call to any tool with `minLevel` > L′ | evaluated at call time | `AiLevelDenied` | none |
| | 5. a provider call **in flight** at the lowering | cancelled at its own abort point; its settlement is **discarded** | a would-be stage refuses `AiLevelDenied` and stages nothing | none |
| | 6. queued derived-index / enrichment work (e.g. `zodiac_enrich`) | queue entry → `dropped`, reason `AiLevelDenied`, **retained as a record** (never silently deleted) | — | none |
| Operator raises level L→L′, L′>L | capability widens; **nothing is resurrected** — dropped entries stay dropped, stale items stay stale | the next call | — | the record only |
| `approvalRequired` toggled | the flag changes; pending items are re-evaluated against the **current** level | same commit | — | the record only |
| Fresh install | seeds `ai-disabled` + `approvalRequired: false` | boot | — | the seeded record |

**The barrier is the architecture-level insight (§6 ARCH-01):** *lowering is immediate* has an exact meaning — **when the operator's lowering write returns, no pending item is still approvable and no provider call can begin.** That is checkable, and it is the foundation's own settle-before-answer semantics doing the work.

**Audit (answers S-9(vii)):** every level change, every `approvalRequired` toggle, and every review decision writes an audit record: `{at, actor, from, to, approvalRequiredFrom, approvalRequiredTo, correlationId}`, redacted, bounded ring. Home: the same no-MCP-path operator storeroom (Provident-Node's `security-auth` already owns "audit"; `module-map.md:17`). The audit **view** is GUI-only under the same carve-out. App-level review events (`emerald.review.approved|rejected|revise|comment`, `contracts.json:762-770`; Horoscope's execution audit log, `horoscope.md:369-372`) remain the app's own audit path and are cited, not replaced.

##### A.6 The "output artifact" boundary

> **SUPERSEDED by the user ruling (2026-12-28, §7.7).** The criterion is now **document-flow membership** of the written node/edge (inside the document flow → `full`; outside, e.g. entity extraction and interlinking → defaults to `support-only`). The output-artifact-set criterion, the per-app tables, and the "Gnosis proposal = support-only / commit = full" reading below are retained as the pre-ruling analysis only.

**Definition (suite, net-new).** An app's **output-artifact set** is the state whose content *is* the app's product — the state a user would lose if it were deleted and could not be rebuilt. Everything else is **derived/rebuildable state** (vector/lexical/triple indexes, embeddings and caches, projections, trace/audit logs, review queues, single-use previews, enriched pre-graphs).

**`support-only` predicate:** generative tools whose **every** write lands in the app's declared derived/rebuildable set, and whose output never enters the artifact set without a **separate human-invoked** tool. (This is a *floor*; a tool MAY be classified stricter.)

**Per-app artifact sets** (to be pinned in each amendment; these are my recommended readings):

| App | Output-artifact set | Derived/rebuildable outside it |
| --- | --- | --- |
| Astrographer | documents/wiki pages, facts, citations, `link`/`embed` nodes | vector/lexical/triple indexes, embeddings cache, RAG traces, the rag-query audit log |
| Gnosis | the fact store + document store + graph nodes/edges/citations | vector/lexical/triple indexes, embedding cache, profile summaries, candidate-fact buffer |
| Emerald | source files, project graph, committed documents/facts | the in-memory review queue (`contracts.json:806-808`), embeddings cache, cascade previews (single-use tokens), refactor plan artifacts |
| Zodiac | catalog membership, crawl records, private/public tier assignment | the pre-graph, embeddings, and enrichments |
| Runestone | ecosystem graph, run records, work items, history | route/routing decisions, model caches |
| Familiar | facts table, task-state mirror, profile summary | conversation working state? — **declare explicitly** |
| Horoscope | dashboard definitions, to-do cache | grading results, execution audit log |

**Disposition of the guide's two failing examples and of `zodiac_enrich`:**

1. **Gnosis doc→graph buildout — REWORD, don't reclassify the level.** Under the definition the **fact commit** writes the artifact set, so it is `full` — the guide's own example is wrong as written (L0-V2). But the resolution is a *word*: the **candidate proposal** lives in a buffer that is not committed (`gnosis.md` §4.3.2a: "Proposed … then confirmed or rejected by a deterministic validation gate before it is committed"; `gnosis.md:546-550`: "a candidate that fails any check is rejected — it is NOT committed"). So **proposal = `support-only`; commit = `full`**. The guide's sentence becomes "…LLM *proposal* of candidate facts for the background Gnosis graph surrounding Astrographer docs — the commit is not support-only."
   - **And a rule the suite must state:** the deterministic validation gate is a **data-integrity** control, not an approval gate (research risk R4). `approvalRequired` adds a **human** gate **on top of** deterministic validation and never replaces it. Both exist in Emerald today (candidate-fact validation **and** Review Required staging) — so the suite spec names both, distinctly.
2. **Emerald code — REWORD to "Emerald code *proposals*".** Emerald pins LLM code/comment **proposals** at `full` and applies them "only through explicit normal editor/refactor tools and gates" (`contracts.json:671-674`). Under the floor predicate, that is a **stricter-than-floor** classification and stands untouched. Proposal (`full` in Emerald) ⊂ artifact-write; apply (`emerald.refactor.apply`, `emerald.file.save`) is the artifact write. Emerald changes nothing.
3. **`zodiac_enrich` — `support-only`.** The ingestion-time local-LLM entity-resolution pass writes the pre-graph (`zodiac.md:222-236`), which Zodiac declares **derived** (a re-crawl reproduces it; the graph walk is explicitly not LLM-generated, `zodiac.md:262`). Zodiac's artifact set is therefore its catalog membership + crawl records + tier assignment. The existing D2 cost control (`EnrichmentBudgetExceeded`, `zodiac.md:539-544`) is unchanged and remains a *cost* control, not a level. At `ai-disabled` an already-scheduled enrichment is `dropped` (transition table row 6). (User decision UD-12.)

##### A.7 Approval semantics: a named family, one shared minimum

**Decision: a family of three, not one semantic** (S-11 is right that three incompatible precedents exist):
1. **Emerald review queue** — staging approval; actions `approve | revise | reject`; bulk snapshot revalidation; expiry; in-memory non-authoritative pending store (`contracts.json:692-748, 806-823`).
2. **Runestone privilege-approval** — version-snapshot revalidation at decision time.
3. **Horoscope opt-in per-widget execution** — not a queue: an operator opt-in scope + a per-execution audit trail (`horoscope.md:299-379`).

**Shared minimum (every member MUST satisfy, and each app's §6 carries it):**
- **State machine:** `pending → approved | rejected | stale`. All three terminal; `stale` is entered on (a) expiry, (b) a level lowering below the tool's `minLevel`, (c) a version/snapshot mismatch at decision time. Terminal states are never reusable.
- **Vocabulary:** `approve | revise | reject`. **`retry` is not an action** — it is a **new request with a new review id**. (The guide's word "retry" is corrected in the suite spec; Emerald's `revise` is the agent-directed re-do, `contracts.json:692-703`, `FR-EMERALD-01:46-58`.)
- **No self-approval.** One exception, named and bounded: a **human window-admin** may approve their **own human-origin** staged Git import (`contracts.json:848-858`, `explicitHumanStaging`); agent/LLM/MCP self-approval is always denied.
- **No authority mutation before approve** (`contracts.json:706, 830-834`); staging creates no authority; a pending item is "not authority".
- **Expiry + queue bound:** every pending item has a max age; the queue has a max size; a full queue refuses `OversizeInput`; a late action refuses `ConflictError` with zero mutation (`contracts.json:806-823`).
- **Audit:** every decision audited; a non-empty comment is logged (`emerald.review.comment`) and returned to the agent, bounded; candidate payloads and source text are never rendered — metadata only (`review-pane.ts:125`).

**Settling the MCP-only-approver hole (B-2) — take critique option (a), hardened:**
- The **decision** stays GUI-only: window/operator origin, admin role, live session, `origin === 'human'` (`contracts.json:771-789`; `Emerald/src/mcp/review.ts:14-34`). **"Review-action authority" is added to `D4-CARVEOUT-SCOPE`** (§4 below) — Emerald recorded it as "the narrow human-review exception to D-06 parity" (`architectural-decisions.md:145`), and the suite does the same to D4.
- An **MCP-origin gated call answers**, it does not hang: **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`**. Staging *succeeded*; the commit is a separate object the caller cannot perform. This is the documented terminal fail-state the critique asked for, and the expiry bound means a stalled caller is never a silent hang (`MAX_PENDING_REVIEW_AGE_MS` → `stale` → any action `ConflictError`).
- **Read-over-MCP / decide-in-GUI:** the suite requires review **state** to be MCP-readable per `reviewId` (so an agent has visibility without authority). Emerald's pinned carve-out names only the *actions* as `mcpExposed:false` (`contracts.json:771-789`), so this is compatible — **whether Emerald currently exposes a read tool is not verified in this pass**; if it does not, that is a `docs/defects.md` handoff row, not a blocker.

**The `horoscope_set_todo_agent` inconsistency (B-2's second half) — must be settled:** `horoscope_set_todo_agent` sets `grading`/`execution`/`threshold` and is MCP-exposed (`horoscope.md:464`), while `familiar.md:637-646` pins **agent-execution authorization as a GUI-only D4 carve-out** — the same capability, two opposite positions, and `horoscope.md:305-309` explicitly says opt-in is "a non-security feature and is reachable through both the GUI and MCP". **Recommendation:** make it one class — **enabling agent execution is a D4 carve-out (GUI-only) on both surfaces**; the Horoscope tool splits into a read tool (MCP-exposed, the opt-in state) and a set tool (GUI-only). This **reverses a pinned Horoscope sentence**, so it is a **user decision (UD-4)**.

#### B · Part 1 — app pattern

**B.1 The two buses, named (L0-V8, research §2.2).** In the written contract the guide's "the event broker" becomes:
- **Inter-module (in-app) communication = the Provident foundation module bus.** `ctx.events.emit(name, data, {quiet?})` / `ctx.events.on(name, fn)` on both halves, over the `BrokerEvent {name, span, from, data?, replyTo?, path?}` envelope; namespaced to the emitter, `module:*` subscribable, `provident.*` reserved, **broadcast to every listener on both sides**; **`ctx.call` never leaves the caller's module** — "the event bus is the only inter-module channel" (`Provident-Electron/docs/L1/modularity.md:84` `S-33`, `:4` REV 40 / D-377, `:202` CH-182/D-446; `docs/guides/modules.md:95,113-114`; `docs/L3/module-channel/design.md:35`).
- **Inter-app communication = Augur** — the suite-native channel grammar `<app>.<module>.<event>` / `<app>.host.<event>` / `connector.<id>.<event>`, principal/grant-scoped, topic-per-channel (`Augur/src/lib.rs:11-125,162,179-245`; `BROKER-MAPPING`, `AUGUR-SOLOMON-BOUNDARY`).
- **Boundary invariant:** the module bus is never an inter-app transport, and **no app may require Augur for core local function** (`docs/architecture-overview.md:249-253`, D2). (Research R5.)

**B.2 "Cascade" pinned to three named foundation mechanisms (L0-V9, research §2.3).** "Imposing constraints to cascade changes appropriately" is written as:
1. **Store value constraint + repair** — `addConstraint({id, address}, fn)`; outcomes `true` / `{message, repair}` / `{message}`; *"a constraint is a guard, not a transform"* — it cannot rewrite the value (`Provident-Electron/docs/guides/modules.md:504-518`); constraints evaluate before listeners are delivered; a repair's own writes merge into the delivered set; listeners settle before `write`/`delete` answers (`modularity.md:106` H-4).
2. **Broker ordering declarations** — `ConstraintDeclaration` is **one edge, `after` XOR `transform`** (`docs/L3/module-channel/design.md:35`, D-368); `scheduleTurn` fires a turn in waves, `verdictOf` folds `after` rows into `wait|ready|blocked|skipped` (`onMissing`/`onFailure`), `fireTarget` runs a `transform` whose return replaces the value and which is *never itself a delivered entry* (`design.md:64-65`, D-373); an unordered pair of transformers on one target is refused `constraint-ambiguous` (`design.md:76`).
3. **The reentrancy boundary** — `reentrant-call` (`modularity.md:9` item (4), `:62`, D-105). A listener's further write is a **new commit with its own message log** (`index.d.ts:546-555`, D-53).

**Net-new bound the guide must carry (the foundation does not):** *a cascade produces at most **one dependent commit** per operator-visible act; deeper chains are expressed as an event `after` graph, never as nested writes.* (**R14**, §6 ARCH-02.)

**B.3 App registry — interactive / admin-console-of-backend / headless-engine (L0-V10).** Pinned in the amendment matrix (§3 below). Two rules:
- **"Own app" vs "host-registered panel":** a backend service's admin console is **either** (a) its own Provident-Electron/Node app (`augur-console` is class (a), default bundle Provident-Electron, `../Augur/docs/specs/augur-console.md:1-13`), **or** (b) panels registered in the host's operator admin registry (`AdminPanelRegistration` over `AdminRoutePanelPort`, Provident-Node `realm-runtime` D-40). Nothing else.
- **Admin-console definition (net-new):** an admin console is a Provident-foundation GUI whose only role is operating a backend service, and it MUST be **operator-origin** (a distinct origin/window — `browser-shell-ui` D-01; on Electron the operator graph, which the agent cannot dispatch, `modules.md:428 — never app-realm DOM`), **admin-gated** (`admin-origin-required`/`admin-forbidden`/`admin-auth-required`/`admin-required`/`re-auth-required`), **audited**, **panes-only** (panes/zones/tabs + `capabilities.settings[]`; no bespoke UI framework), and **no LLM by default** — and therefore, under Part 2, **no AI level setting** unless its spec declares AI tooling.
- **Cite by path, do not lift (S-14 resolution, and a correction).** The Augur Console worked example is cited as `../Augur/docs/specs/augur-console.md` (§1–§2). Lifting it would duplicate an Augur-repo contract (S-13). **Correction to S-14's premise:** the two citations at the `Augur — GAP-27` bullet in `docs/next-steps.md` are **not dangling** — that sentence describes work done *inside the Augur repo* (commit `0205ba9`), and `../Augur/docs/specs/augur-console.md` plus `../Augur/docs/context/suite-design/{HANDOFF,architecture-overview,decisions,defects,integration-matrix,next-steps,pending}.md` all exist (verified by glob this pass). The defect is that this repo's prose quotes **Augur-repo-relative paths without the `../Augur/` prefix**. Fix = prefix both (2-line prose edit), not a stale-citation row.

**B.4 What is already true, and what the guide must restate.** True as built and publishable: `provident-electron@0.7.0`, `provident-webhost@0.1.1` (parity target 0.7.0); two-half modules with a ctx carrying `store`/`onDelivery`/`declare`/`tool`/`service`/`action`/`graph`/`log`/`events`; pane/zone/tile declaration rows with `pane-zone-undeclared`; tab `templates` `{key, stage, label, target, constraint?, listener?}` where `stage` is a **builder action** returning the stage page's page-id (`template-stage-not-a-page`), plus stage pages authored via `ctx.render.stage(pageId).author(forest)`; the author→intercept→apply render pipeline reporting `pane-rendered`/`stage-rendered`; the module bus (D-377) and the broker constraint graph (D-373).

**Must be restated, not assumed:** "the event broker" (two buses, B.1), "cascade" (three primitives, B.2), and "stage templates" — **not a literal foundation term**; the implemented shapes are tab `templates` + the `stage` builder + stage pages. The guide's phrase becomes "panes and zones, tab `templates` with a `stage` builder, and stage pages."

**Single-source:** the guide cites `Provident-Electron/docs/guides/modules.md` (the implementer guide), `docs/L1/modularity.md`, `docs/L2/module-channel/interface.md`, `docs/L3/module-channel/{design,signatures}.md`, and `Provident-Node/strata/L2/**` (the authority for internals) — and **does not create a suite spec for the foundation**.

#### C · Part 3 — model tiers

**C.1 Vocabulary and home.** **`fast < mid < heavy`.** The word "mid-grade" is banned; so are `minAiTier`/`aiTier`/"preset" for the level ladder (MINOR-2's noun discipline: **AI level** = the ladder; **model tier** = fast/mid/heavy; **min level** = the per-tool floor; **tier default / tier floor / tier ceiling** = the bounds; **custom model** = an explicit `{providerId, modelId}`).

**Home:** per-app configuration + a suite-level **naming/vocabulary** decision only. **The provider/model registry stays in the app** (Runestone's `ModelSelection {providerId, modelId, credentialAliasId?}`, provider kinds `openai-compatible | anthropic | ollama | fake-deterministic`, registry under `ctx.storage('providers')`, operator door `ProviderOperatorSettingsDoor`) — cited, never restated. **Reject L0-V7 option (b)** (promote a registry into the foundation): the foundation has zero AI concept (0 grep matches), and promoting one would make the foundation an AI authority and reopen its corpus.

**C.2 Provider default table — user-supplied (UD-7 ruling, 2026-12-28); config, NOT contract.** *RULED.* The user supplied the provider defaults verbatim: **Anthropic Haiku/Sonnet/Opus; OpenAI uses Luna/Terra/Sol/Astra (since 5.6/6); Google currently uses Gemini 4 Carbon/Argon/Neon.** The tier vocabulary stays `fast < mid < heavy`; the model names are per-deployment operator configuration.

| Tier | Anthropic | OpenAI | Google | DeepSeek | Moonshot |
| --- | --- | --- | --- | --- | --- |
| **fast** | **Haiku** | **Luna** | **Carbon** | DS Flash Low *(guide example)* | *(TBD)* |
| **mid** | **Sonnet** | **Terra** | **Argon** | DS Flash High *(guide example)* | *(TBD)* |
| **heavy** | **Opus** | **Sol** (→ see open item) | **Neon** | *(TBD)* | **Kimi** *(guide example)* |

**Open items carried into gate 2 (do not block the spec structure):**
- **OpenAI names the user listed four (Luna/Terra/Sol/Astra) for three tiers** — the proposed mapping is fast=Luna, mid=Terra, heavy=Sol, with **Astra** as a fourth, above-heavy (or reserved) rung; the spec carries it as an operator-configurable **`tierCeiling` overflow / above-heavy** slot pending one user confirmation.
- **Order within Google's three** is recorded as listed (Carbon → Argon → Neon = fast → mid → heavy) pending confirmation.
- **DeepSeek / Moonshot** are unchanged from the guide's examples (DS Flash Low/High fast/mid; Kimi heavy).

**Local default (UD-8 ruling — user, 2026-12-28, verbatim):** *"Expect local for embedding/decision — consumer local hardware won't support the models expected above fast tier."* So the rule becomes: **embedding/decision (non-generative) AI is local by default in every app**; **generative tiers have a local default where the deployment's hardware supports it** (consumer hardware is not expected to support the models above the **fast** tier) — above the fast tier the operator must **explicitly opt into a hosted provider**, and **no tier default resolves to a hosted provider without explicit opt-in**. Local endpoint precedent (D2): Ollama on loopback `127.0.0.1:11434` (`docs/specs/gnosis.md:725`; `Gnosis/src/bin/gnosis_server.rs:2738-2774`); `fake-deterministic` (Runestone's existing provider kind) remains the deterministic test provider at every tier. **MINOR-3 disposition:** "Fable" is **dropped** (never on any provider list); Luna/Terra/Sol are **OpenAI** (user, UD-7).

**C.3 Granularity and the decider.** The **tool's own spec** declares `tierDefault` (required) and `tierFloor` (optional, default `fast`), in its tool catalog next to `minLevel`. **Per-call override** is where the app owns the call — Runestone's router (`routeKey`s + `ModelProviderPort.classify`) is the shipped precedent. The **operator** may pin a per-tool `tierCeiling` (absent = `heavy`). The **user's manual shift** is per-call and bounded by `[tierFloor, tierCeiling]`; a "custom model" is an explicit `{providerId, modelId}` and is bounded only by the operator's approved-provider set. The level is the **ceiling on *whether***; the tier bounds are the **range of *which***.

**C.4 Fail-closed.** No silent fallback — Runestone already refuses `fallbackRouteKey` as `UnknownField`, and router failures map to explicit refusals. Suite refusal: **`ModelTierUnavailable {tier, providerId?, modelId?, reason: 'no-provider-configured' | 'provider-unreachable' | 'model-not-found'}`**. Never cross-tier downgrade, never upgrade. **A tier never changes authority:** the refusal set is tier-invariant — citations, validation, and approval gates are unchanged by the tier (validity CP-09).

**C.5 `D4-CARVEOUT-SCOPE`.** Provider credentials and endpoints **join the carve-out** (§4 below): provider API keys, vault credential aliases, operator-approved endpoint/origin allowlists, local-provider base URLs — with Runestone's shipped constraints cited (vault aliases only, operator-approved endpoints, DNS pin, loopback-only `http`) and Astrographer's allowed-host list as the second precedent. The **tier→model mapping** is also GUI-only (changing it changes where data goes).

**C.6 Gnosis resolved (L0-V5).** Provider/model identity is **launch-time only**; `ragQuery`/`ragStream` carry **no model argument** (`docs/specs/gnosis.md:872-873`; env-only `GNOSIS_SERVER_OLLAMA_URL`/`_MODEL`); and the persisted derived-index validation key includes provider/model identity, so a model change forces a rebuild (`Gnosis/docs/next-steps.md:464-468` MF-1, `Gnosis/docs/decisions.md:124` — *these two I did not open this pass; cited via the validity review*). Therefore:

> **Levels govern *whether*; tiers govern *which* — and for Gnosis the two split cleanly.** A **level** restricts the *closed set of permitted `ragQuery`/`ragStream` parameter combinations* at the shell; a **tier** applies only to the shell's own generative calls. The **embedding / reranker / compressor model identity is not runtime-selectable**; changing it is an operator act whose cost is a **full derived-index rebuild**, named in the `gnosis.md` amendment.

Concretely, the checkable shell-side mapping the spec gate must carry (all of this is derivable from the pinned signature at `gnosis.md:872`):
- `ai-disabled` → `mode ∈ {flat, graph}` only (the vector/hybrid legs require the embedding provider — `EmbeddingUnavailable` FS-13), `hyde: false`, `compression ∈ {none, filter}`, `multiQuery.enabled: false`, `subTaskDag.enabled: false`, no reranker, no candidate-fact proposal.
- `non-generative-only` → adds `mode: vector|hybrid` and the embedding leg; **no** `hyde`, `compression: extract|graph`, `multiQuery`, `subTaskDag`, candidate proposal.
- `support-only` → adds candidate-fact **proposal** (uncommitted).
- `full` → all of the above plus the fact **commit**.

**And the `gnosis.md` amendment names the rebuild cost:** a provider/model identity change is `ENGINE-DURABLE-INDEX-PERSISTENCE`-bounded; a derived index built under one identity is never silently reused or silently mismatched under another (validity CP-10).

#### D · Part 4 — no-context-chatbox

**D.1 The prohibition as a checkable predicate (adopting the critique's §4.2 with a sharpening):**

> **P-1.** No suite app's **primary AI interaction surface** may contain a free-text input whose submission carries **no named target** — i.e. a submit whose request object does not identify an object the user selected (a selection, document, node, run, page, widget, conversation, or board/topic). The *primary AI interaction surface* is the app's landing surface and the surface that first accepts a user AI request.

Checkable because it is a predicate over the **submission's request shape** (a required non-empty target field) and over the **authored forest** (a text-input node whose action carries no target prop). The existing precedent already has exactly that shape: Emerald's per-row review controls with a per-row comment input carrying `{reviewId, action}` (`Emerald/src/modules/emerald-editor/review-pane.ts:104-118`).

> **P-2.** AI output and AI requests for user information render as **pane/stage output** — a node id the app's layout declares — authored via `ctx.render.pane(id).author(forest)` / `ctx.render.stage(pageId).author(forest)` and announced by `pane-rendered`/`stage-rendered` (`docs/guides/modules.md:173-240,259-265`). Never an appended artifact mutation.

> **P-3.** Each app declares its **deliverable form(s)** in its contract. This is the "final output in deliverable form" half, made checkable per app: Emerald = committed source files in the project + staged review items; Astrographer = published documents/wiki pages pushed to Astral as `provident-graph/1`; Gnosis = fact/graph state + `RagResult` with citations; Zodiac = query replies; Runestone = run records / work items / ecosystem graph; Horoscope = the dashboard + to-do list; Familiar = the facts table + task list (plus deliverables it delegates).

**D.2 Carve-outs (adopting the critique's draft text):**
- **Familiar — anchored conversation.** `sendMessage(conversationId, {content, anchor?})` and `familiar_send_message(conversation_id, content, anchor?)`; the UI **MUST require** an anchor for a turn that would otherwise be unaddressed; a landing input with no conversation and no anchor is a violation. Amendments touch `familiar.md` §4.1.1 (`:206`), §4.4 (`:615`), §4.5 (`:663-674`), §6 — the refusal reuses **`ValidationError`** with `{field: 'anchor'}` (no new name; single-source). Familiar's conversation model and its 1:1 MCP mapping are **unchanged** (validity CP-13; `familiar.md:663-664`).
- **Mystery (PLANNED)** — a post composer is **subject-addressed** (board/topic/reference is the object); carved out **once `docs/specs/mystery.md` exists**. Parked candidate, not an exemption.
- **No carve-out for Runestone.** Its frozen layout declares 8 panes / 1 stage and **no conversation surface** (`Runestone/strata/canonical/layout.json:8-52`); its `user-chat` **entry type** is a bounded prompt on an ecosystem-graph node — a named target, not a chatbox UI (`run-state/interface.md:396`, `ecosystem-graph/interface.md:117,138`). §3 answer 1's premise ("conversation-centric apps (Familiar, Runestone)") is wrong for Runestone and the suite spec should say so.
- Emerald needs no carve-out; Horoscope's agent opt-in is a widget setting (a named target) and needs none either.

**D.3 Ownership — per-app enforcement, foundation-shaped.** The rule is suite-wide, but its **enforcement home is per-app**, because "the primary surface" and "deliverable form" are app-level properties. The foundation owns no chatbox to remove: no chatbox exists in Astrographer/Emerald/Runestone (research §4), and the foundation constructs **no right-click gesture at all** — `contextmenu` occurs **0** times in `Provident-Electron/src` (re-verified this pass; the `tests/` half — 0 occurrences — is the L3 review's claim, not re-verified). So the guide mandates the **request shape**, not the gesture.

**D.4 Theming — the boundary must be stated (S-6).** The no-chatbox rule is an **interaction-pattern** rule and does **not** authorize a palette or theme-token change. The foundation pins theme tokens as validated, **app-scoped** CSS variables (`view-theme-refused`, `render-style-refused`; `realm-store-records/interface.md:36`; `shared-contracts/interface.md:489`), applied only to the app root / Shadow DOM, and *"never overriding shell/trust/panel styles"*. The 11-token `BRAND-BANNER-THEMING` palette is the **LinkedIn banner asset** contract (`docs/decisions.md:32-33`, `docs/specs/linkedin-banner.md:147,189`), **not in-app chrome**, and the guide must say so.

**D.5 The missing selection-anchored context-input primitive — a foundation handoff, not a mandate (L0-V12).** File it: **`docs/defects.md` + `docs/HANDOFF.md`**, owned by `provident-electron` (and its Node twin `provident-webhost`). Symptom: no `contextmenu`/selection→action binding in the foundation; reproduction: author a right-click handler — none exists; fix shape: a foundation-declared selection-anchor binding + a declared prompt-in-place pane/stage node. Meanwhile the guide **mandates only the request shape** and points at the two existing precedents: Emerald's per-row review controls + comment input, and Runestone's `applySenderWorkInput`.

#### E · Landing shape

**E.1 `UNIFIED-DESIGN-GUIDE-001` — a named suite row, not a constitutional D5.** A D5 would edit AGENTS.md's "the four design constraints" heading, the review lens in every prompt, `architecture-overview.md` §3, and every spec's constraint citations. The guide is a **pattern/behavior** contract that sits **under** D1–D4 and is reviewed *through* them (it is D2- and D4-conformant, not constitutive). Wording in §4.

**E.2 Amendment/exemption matrix** — §3 below; **MUST-reshapes** — §2; **net-new vs cited** — §5; **merged candidate properties** — §6; **user decisions** — §7.

**E.3 Gate-2 spec shape (for the SpecWriter).** One suite-level spec, `docs/specs/unified-design-guide.md`, compile-horizon-review format, carrying: status; what the proposal asks; feasibility verdict; **§4** the net-new rules only (level axis + presets, ownership/precedence/default, `AiLevelDenied`, transition table, artifact-set definition + per-app declarations, approval family + shared minimum, tier vocabulary + knobs + `ModelTierUnavailable` + the illustrative provider table, P-1..P-3 + carve-outs, two-bus naming, cascade pin + depth bound, app-classity registry, admin-console definition); **§6** a fail-state table that is also the **Property register** (`GW-PBT-PRESET`), each row tagged `IM`/`SM`/`TP`, with a violation-attempt hint, provenance, and checkable-status, **never duplicating an existing `FS-n`**, and **every candidate property from both reviews mapped to a row or an explicit dismissal-with-rationale**; a citations section pointing at the pins in §5.

---

### 5.2 MUST-reshapes for gate 2 (numbered)

Each row: **decision to pin · evidence · why it is blocking/structural**.

| ID | Sev | Decision to pin | Evidence | Why blocking / structural |
| --- | --- | --- | --- | --- |
| **R1** | **BLOCKER** | Two axes: ordered **AI capability level** (`ai-disabled < non-generative-only < support-only < full`) × independent **`approvalRequired`**; the user's five names are the **preset menu** over the grid; `ai-disabled × approvalRequired=true` is **legal**; the grid's illegal states are enumerated and refused at the settings write. | `Emerald/strata/canonical/contracts.json:647-676` (`aiTiers`), `:677-683` (`reviewPolicy.setting`); `FR-EMERALD-01:9` ("independent of the four AI tiers"); `Emerald/strata/L2/test-instrumentation/integration-cases.md:29` (pins `none + reviewRequired` legal); proposal §2 bullet 2 | A one-dimensional ladder makes a *shipped, tested, security-relevant* state unrepresentable. Getting this wrong invalidates every downstream row. |
| **R2** | **BLOCKER** | Emerald landing is **additive**: D-09 and D-19 **stand** and are cited as the per-app half; the level is a **floor predicate** and an app's `minLevel` MAY be stricter; the identifier alignment (`non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied`) is one **Emerald D-33** row + a `docs-generate` run. Zero-touch variant is a user decision (UD-2). | `docs/decisions.md` (no row names the ladder); `docs/pending.md` D16 (Emerald frozen, next free id D-33); `Emerald/strata/canonical/contracts.json:647-676,677-691,771-789`; S-12 | Supersession reopens two frozen corpora and buys nothing; the floor predicate is what makes the cheap path total. |
| **R3** | **BLOCKER** | **B-3:** author the missing Emerald AI-tooling + review contract into `docs/specs/emerald.md` **or** cite `Emerald/strata/L2/ai-tooling/` + `strata/canonical/contracts.json` by path as the normative source — **and** resolve the `emerald_*` vs `emerald.*` naming drift. | `docs/specs/emerald.md:284-306` (provisional table uses `emerald_create_project` etc.); 0 matches for `ai-tooling|attribution|fact.compile|intelligence` in `emerald.md` (re-verified: the file's only AI-adjacent content is the MCP table and the `agent-fence` absence); `Emerald/.../contracts.json` gated-tool names are `emerald.file.save` etc.; `docs/defects.md` GAP-28 | Gate 1 must not generalize a suite rule from a contract that does not exist in the suite repo. This is the proposal's weakest dependency. |
| **R4** | **BLOCKER** | **B-2:** review-action authority is **GUI-only** and is **added to `D4-CARVEOUT-SCOPE`**; an MCP-origin gated call answers **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`** (an answer, not a hang); review **state** is MCP-readable, the **decision** is not. | `Emerald/strata/canonical/contracts.json:771-789` (`mcpExposed:false`, `allowedTransports:['window']`, `allowedRoles:['admin']`, `selfApprovalDenied:true`); `Emerald/src/mcp/review.ts:14-34`; `docs/decisions.md:28` (carve-out list omits approval); proposal §3 answer 3 | Without it "the level governs both GUI and MCP" is unimplementable at the one level that has an implementation, and an MCP caller stalls with no documented outcome. |
| **R5** | STRUCTURAL | The setting's **home, owner, precedence, default**: operator-owned, admin-gated, audited, **per-app**, on the host's operator settings surface (Electron `capabilities.settings[]` section; Node `AdminPanelRegistration`/`AdminRoutePanelPort` + distinct-origin container), record in a **no-MCP-path operator storeroom**; precedence **operator level (ceiling) > per-tool `minLevel` (narrows only) > per-call tier**; fresh-install **`ai-disabled` + `approvalRequired: false`**. | `Provident-Electron/docs/guides/modules.md:415-431`; `Provident-Electron/src/main/operator-settings/index.ts:1-3` (D-18 "no MCP path"); `Provident-Node/strata/L2/realm-runtime/interface.md:29,51`; `shared-contracts/interface.md:84`; `Emerald/src/mcp/principal.ts:78-103`; S-3, S-9(v),(vi) | "The level governs MCP" is unverifiable while "applies to" vs "settable via" is ambiguous; the precedence order is the only thing that makes `minLevel` meaningful. |
| **R6** | STRUCTURAL | The **transition table** (§1 A.5), with the cascade expressed as **one dependent commit that must settle before the level write answers** — **no background repair writer**; `reentrant-call` respected. | `Provident-Electron/docs/L1/modularity.md:62` `S-11` (synchronous in-verb firing + the `reentrant-call` guard), `:9` item (4) (D-105), `:106` `H-4` (settle-before-answer at `write`/`delete`); `Provident-Storeroom/bindings/js/index.d.ts:546-555` (D-53 fresh log); `contracts.json:806-823` (expiry → `stale`, late action `ConflictError`) | S-9 flags seven unspecified transitions; without the barrier "lowering is immediate" is unfalsifiable. |
| **R7** | STRUCTURAL | **`AiLevelDenied`** — one name, suite-wide; the shape above; ordering (level check before argument inspection; a doubly-invalid call refuses `AiLevelDenied`); zero provider/store/egress; **present-and-refused** (never delisted from `tools/list`); a §6 row per AI-bearing app plus the register `IM` row. | `Emerald/src/shared/emerald/ai-tier.ts:19-37` (`AiTierDenied`), `Emerald/src/mcp/gate.ts:257-265`; `Provident-Node/strata/L1/implementation-plan.md:89` (D-40 tool exposure metadata, static); S-2, research open question #8 | "The level governs MCP" is unverifiable without one canonical refusal; present-and-refused keeps discovery static and the level un-leaked. |
| **R8** | STRUCTURAL | **RULED (user 2026-12-28, §7.7 — document-flow criterion):** a write of a node/edge **outside the document flow** (entity extraction, interlinking) **defaults to `support-only`**; a write **inside the document flow** (Astrographer doc paragraph, Emerald code line) **requires `full`** (with or without `approvalRequired`). Per-app declaration = each app declares **what its document flow is**. Also: the deterministic validation gate is a data-integrity control and `approvalRequired` adds a **human** gate **on top of** it, never replaces it. | `docs/specs/gnosis.md:523-558` (§4.3.2a propose→validate→commit); `contracts.json:666-674`; `docs/specs/zodiac.md:222-236,262,372,539-544`; research R4 | "Support Only" is undecidable without it, and **both of the guide's own examples fail as written** (L0-V2, S-4). |
| **R9** | STRUCTURAL | The **approval family + shared minimum** (§1 A.7): `pending → approved \| rejected \| stale`; `approve \| revise \| reject` (**`retry` is not an action**); no self-approval (with the one named human-origin exception); no authority mutation before approve; expiry; bounded queue; audit; metadata-only rendering. | `contracts.json:692-706,762-770,771-789,806-859`; `Emerald/strata/L1/feature-requests/FR-EMERALD-01-review-required.md:46-58`; `review-pane.ts:104-118,125`; `docs/specs/horoscope.md:305-309,367-372`; S-11 | The guide's one-line "approve/reject/retry" matches neither Emerald's vocabulary nor its states, and three incompatible precedents already ship. |
| **R10** | STRUCTURAL | Settle **`horoscope_set_todo_agent` (MCP-exposed) vs Familiar's GUI-only agent-execution authorization** — one class of act, one D4 position. Recommended: enable = carve-out (GUI-only) on both; split Horoscope's tool into read (MCP) + set (GUI). | `docs/specs/horoscope.md:305-309,464`; `docs/specs/familiar.md:637-646,648-655,676-680` | Two suite specs pin opposite answers for the same capability; the guide cannot land on top of a contradiction. Reverses a pinned Horoscope sentence → **user decision UD-4**. |
| **R11** | STRUCTURAL | **Model tiers:** vocabulary `fast < mid < heavy`; `tierDefault` (tool's spec declares) + optional `tierFloor` + optional operator `tierCeiling`; per-call shift + custom model; **fail-closed** with `ModelTierUnavailable`; **a locally sustainable default for every tier**; the illustrative provider table labelled config-not-contract; registry and credentials stay per app. | `Runestone/strata/L2/model-provider/interface.md:15,19,38-45,87,452-453` (`fallbackRouteKey` refused; vault aliases; operator-approved endpoints); `docs/decisions.md:14,21` (D2, D2-CLARIFICATION); `docs/specs/gnosis.md:725,163`; L0-V6, S-7, S-8 | Part 3 is net-new everywhere; without the tier bounds "the user can shift up or down" has no ceiling, and without the local default it is a D2 finding. |
| **R12** | STRUCTURAL | The **`D4-CARVEOUT-SCOPE` additions** (draft in §4): AI level + approval flag + tier ceiling + tier→model mapping + the operator audit view; review-action authority (+ the agent-execution authorization it guards); model-provider credentials and endpoints. State that this **narrows D4 for AI features and never for the rest**. | `docs/decisions.md:28`; `contracts.json:771-789`; research R1, R2; L0-V4 | Without it, D4 parity would require the level to be writable over MCP — i.e. an agent raising its own permissions. |
| **R13** | STRUCTURAL | **Gnosis scoping:** levels govern *whether* via a **closed set of permitted `ragQuery`/`ragStream` parameter combinations at the shell**; tiers govern *which* only for the shell's own generative calls; the embedding/reranker/compressor identity is **launch-time**, and its change forces a **derived-index rebuild** (named in the `gnosis.md` amendment). A headless engine's level is hosted and enforced by its shell; the **shell** owns the refusal. | `docs/specs/gnosis.md:872-873` (no model argument; FS-13/16/18/19/26), `:725`; `docs/specs/gnosis.md:163,724`; S-1, L0-V5 | The user's "shift up or down" is unimplementable against Gnosis as contracted; scoping it to the shell's parameter surface is the only honest landing. |
| **R14** | STRUCTURAL | **Part 1 pinned:** the two buses named; "cascade" = the three foundation primitives; and the **net-new cascade-depth bound** (one dependent commit per operator-visible act; deeper chains as an `after` graph). | `Provident-Electron/docs/L1/modularity.md:62,84,106`; `docs/L3/module-channel/design.md:35,64-65,76`; `docs/guides/modules.md:504-518`; `docs/decisions.md:18,27`; L0-V8, L0-V9, research GAP-UDG-11/12 | Two ambiguous words carry the whole of Part 1; the foundation does not bound depth, so the guide must. |
| **R15** | STRUCTURAL | The **app-classity registry** + the **admin-console definition** + cite Augur Console **by `../Augur/docs/specs/augur-console.md` path** (do not lift), and fix the two unqualified paths at the `Augur — GAP-27` bullet in `docs/next-steps.md`. | `docs/architecture-overview.md:133,162-178`; `Provident-Node/strata/L1/module-map.md:17`; `realm-runtime/interface.md:29,51`; `../Augur/docs/specs/augur-console.md:1-13,32-46`; `../Augur/docs/context/suite-design/` (7 files, verified) | "Admin consoles for backend apps" is undefined and its only precedent lives in another repo; a Gnosis-shaped headless engine is silently in scope otherwise. |
| **R16** | STRUCTURAL | **Part 4:** P-1 (the prohibition predicate), P-2 (pane/stage render into a declared node), P-3 (per-app deliverable form); carve-outs Familiar (anchor amendment) / Mystery (parked) / **none for Runestone**; ownership = suite rule, per-app enforcement; the theming boundary (no palette mandate; the banner palette is not UI chrome). | `docs/specs/familiar.md:206,615,663-674`; `Runestone/strata/canonical/layout.json:8-52`; `Provident-Electron/docs/L3/renderer-wiring/design.md:111` (`contextmenu` 0); `realm-store-records/interface.md:36`; `docs/decisions.md:32-33` | "Final output in deliverable form" and "no-context chatbox" are not checkable as written, and the rule collides with a foundation-owned theming contract if left unqualified. |
| **R17** | STRUCTURAL | **Do not write the AI-level amendment onto a stale RAG contract.** `docs/specs/astrographer.md` is DRAFT 2026-08-31 and contains **zero** mentions of Gnosis — §4.3 still contracts Incanter (`engine: 'incanter'`, `EngineUnavailable if Incanter is not CONNECTED`). Either resync `astrographer.md` to `GNOSIS-ENGINE` first, or scope the amendment to new sections and record the staleness. | `docs/specs/astrographer.md:5` (DRAFT), `:250` (Incanter engine + fail-states), grep `Gnosis` → **0 matches**; `docs/decisions.md:42` (GNOSIS-ENGINE); `docs/pending.md` (Gnosis `inconclusive`… n/a) | Amending §4.3/§4.5 in place would entrench a superseded engine contract under a new suite rule. |
| **R18** | MINOR | Housekeeping: no `docs/specs/runestone.md`, no `mystery.md`, no `augur-console.md` in-repo; the `emerald_*` vs `emerald.*` drift; the the `Augur — GAP-27` bullet in `docs/next-steps.md` path-prefix defect; a `docs/defects.md` row for the missing selection-anchored context-input primitive; MINOR-1's exists/absent input inventory; MINOR-3 (drop "Fable", resolve Luna/Terra/Sol); MINOR-2's noun discipline. | glob of `docs/specs/`; the `Augur — GAP-27` bullet in `docs/next-steps.md`; `docs/research/...prior-art.md:41-58` | Cheap, but each is a gate-2 finding if left; the input inventory in particular feeds the spec's own §2. |

---

### 5.3 Amendment / exemption matrix

| App | UI-bearing | AI tooling today | Level home | Amend / exempt | In-repo contract to change |
| --- | --- | --- | --- | --- | --- |
| **Astrographer** | yes (Provident-Electron shell) | yes — embeddings (Ollama-local or allowlisted remote), RAG query surface proxying the engine | Astrographer operator settings section (Electron `capabilities.settings[]`) | **AMEND** | `docs/specs/astrographer.md` — §4.3 (RAG surface; **stale vs GNOSIS-ENGINE — R17 precondition**), §4.5 (MCP table: presence-and-refused, `AiLevelDenied`), §6 (new fail-states), new §4.7 (AI level, tier), §4.2 deliverable form |
| **Gnosis** | **no** (headless Rust engine; no GUI, no MCP surface of its own) | yes — light-LLM candidate-fact proposal; embedding/rerank/compress/HyDE/multiQuery/subTaskDag legs | **none of its own — hosted and enforced by Astrographer** | **AMEND (bounded)** | `docs/specs/gnosis.md` — §4.5 `ragQuery`/`ragStream` (the level→permitted-parameter map), §4.3.2a (proposal outside the artifact set; deterministic validation ≠ approval), §4.9 embedding provider (identity = launch-time; rebuild cost), §6 |
| **Emerald** | yes (Provident-Electron module app) | yes — embeddings, attribution proposals; **no AI-level UI** (only `agent-fence`, `manifest.json:450-453`) | Emerald operator settings section (host operator-settings storeroom) | **AMEND** | `docs/specs/emerald.md` — **§4.5 gains the AI-tooling + review contract (B-3) and the `emerald_*`→`emerald.*` drift is fixed**; §6; deliverable form. **Plus Emerald repo:** D-33 vocabulary alignment (UD-2) |
| **Zodiac** | no (backend/remote Node service, no GUI) | yes at spec level — `zodiac_enrich` (local LLM, D2 cost budget); embeddings as data | its own operator surface via `provident-webhost`'s operator admin panel registry | **AMEND** | `docs/specs/zodiac.md` — §4.2.2 (level gate on enrichment; budget unchanged), §4.2.1 (artifact-set declaration: pre-graph derived), §4.5 (`zodiac_enrich` presence-and-refusal), §6.15 + new rows |
| **Runestone** | yes (Electron/Node parity app) | **yes — richest** (provider registry, `generate`/`stream`/`classify`) | operator settings door (`ProviderOperatorSettingsDoor`) + a new AI section | **AMEND — no in-repo contract exists** | **`docs/specs/runestone.md` does not exist** → new spec (or bind Runestone only once its contract exists: UD-9); the Runestone provider registry cited, never restated |
| **Familiar** | yes (PLANNED; no repo) | yes at spec level (light-LLM candidate facts) | its own operator settings (PLANNED) | **AMEND** | `docs/specs/familiar.md` — §4.1.1 (`sendMessage` + `anchor`), §4.1.3/§4.2 (level → proposal only; deterministic validation unchanged), §4.4/§4.5 (parity + anchor), §6 |
| **Horoscope** | yes (PLANNED; README only) | agent grading/execution (PLANNED) | its own operator settings (PLANNED) | **AMEND** | `docs/specs/horoscope.md` — §4.3 (level + opt-in scope), §4.5 (`horoscope_set_todo_agent` carve-out decision, UD-4), §6, deliverable form |
| **Mystery** | yes (PLANNED; no spec) | none yet | n/a | **DEFERRED** | `docs/specs/mystery.md` does not exist; the subject-addressed-post carve-out lands with it |
| **Astral** | yes (Provident-Node webhost: app + operator + public origins) | **none** | n/a | **EXEMPT** | none |
| **Augur** | no GUI (service) | **none** | n/a | **EXEMPT** | none (its broker credentials already carved out) |
| **Augur Console** | yes (own admin console, in `../Augur`) | **none today** | n/a | **EXEMPT today; bound by the admin-console definition** | none in-repo — cite `../Augur/docs/specs/augur-console.md` |
| **Firmament** | operator panels (Node) | none | n/a | **EXEMPT** | none (auth panels already carved out) |
| **Solomon** | no GUI | none | n/a | **EXEMPT** | none |
| **Provident-Electron / -Node / -SSR / -Editable / -Storeroom** | substrate | **none** — no AI/tier/LLM concept (0 grep matches) | **not a foundation feature** | **EXEMPT** (framework substrate, `docs/integration-matrix.md:226-231`) — but it is the **home** of the settings surface the level lives on | none (the `contextmenu` primitive is a **defect handoff**, not an amendment) |
| **Provident-DSL / -Cordis** | substrate (PLANNED) | none | n/a | **EXEMPT** | none |

**Also to change in this repo (not per-app):** `docs/specs/unified-design-guide.md` (**new suite spec, gate 2**); `docs/decisions.md` (`UNIFIED-DESIGN-GUIDE-001` + the `D4-CARVEOUT-SCOPE` amendment); `docs/integration-matrix.md` §5 (a level-refusal / parity note); `docs/architecture-overview.md` §6 (a pointer, not a restatement); `docs/pending.md` (the in-gate row); `docs/defects.md` + `docs/HANDOFF.md` (the `contextmenu` handoff; the `astrographer.md` Incanter staleness; the the `Augur — GAP-27` bullet in `docs/next-steps.md` path-prefix fix; the Emerald read-tool question if it proves absent).

---

### 5.4 Decision row draft + `D4-CARVEOUT-SCOPE` addition draft

#### 5.4.1 Paste-ready row for `docs/decisions.md` ACTIVE — **FINAL, post-rulings (2026-12-28); supersedes the pre-ruling draft**

> **DECIDED: UNIFIED-DESIGN-GUIDE-001 — the suite-wide app pattern, the two-axis AI setting with the five named presets, the document-flow criterion, model tiers, the no-context-chatbox rule, and the fresh-install setup flow** | 2026-12-28 | Every UI-bearing app and every app with built-in AI tooling conforms to the Unified Design Guide (`docs/specs/unified-design-guide.md`, the contract of record). **Part 1 (app pattern):** inter-module (in-app) communication is the Provident foundation **module bus** (`ctx.events` over `BrokerEvent`; `ctx.call` never leaves its module); inter-app communication is **Augur** — never "the event broker" unqualified. "Cascade" names the three foundation primitives only (the store's `addConstraint` guard+repair, the broker's `ConstraintDeclaration` `after` XOR `transform` ordering graph, the `reentrant-call` boundary) and is bounded to **one dependent commit per operator-visible act**. Every UI-bearing app is classified interactive / admin-console-of-backend / headless-engine (Gnosis = headless); an **admin console** is an operator-origin, admin-gated, audited, panes-only Provident surface with no LLM by default (worked example cited by path: `../Augur/docs/specs/augur-console.md`). **Part 2 (two axes; five named presets):** an ordered **AI capability level** (`ai-disabled < non-generative-only < support-only < full`) and an independent **`approvalRequired`** boolean, legal at every rung; the five dictated names are the **preset menu** over that grid (AI Disabled, Non-Generative Only, Support Only at `approvalRequired: false`; **Approval Required** = `full` + the flag; **Full** = `full` without it); `ai-disabled` + approval-required is a legal state. The **document-flow criterion** defines the boundary: writes of nodes/edges **outside the document flow** (entity extraction, interlinking, fact/relation graph writes, embeddings, derived state) **default to support (`support-only`)**; writes **inside the document flow** (an Astrographer document paragraph, an Emerald code line; document metadata/structure; a reference node authored into a document body) **require `full`**; each app declares its own document flow; a per-tool `minLevel` may be stricter than the floor. The level is an **operator-owned, admin-gated, audited, per-app setting** on the host's operator settings surface, recorded in a **no-MCP-path operator storeroom**; it **applies to** the GUI and MCP surfaces and is **not settable through MCP**; precedence is operator level (ceiling) > per-tool `minLevel` (narrows only) > per-call tier. A call below its tool's minimum refuses **`AiLevelDenied`** identically on both surfaces, before argument inspection and before any provider/store/egress call, with the tool still listed on `tools/list` (present-and-refused). **No AI-backed tool is reachable at `ai-disabled`; no generative AI-backed tool is reachable at `non-generative-only` while embedding/decision tooling stays reachable**; every non-AI feature stays reachable on both surfaces (D4 narrowed for AI features, never for the rest). A level change invalidates pending approvals to `stale` (as one dependent commit that must settle before the level write answers), cancels in-flight provider calls with no late mutation, and drops queued derived-index work. The **approval family** (Emerald review queue; Runestone privilege-approval; Horoscope opt-in execution) shares one minimum: `pending → approved \| rejected \| stale`; vocabulary `approve \| revise \| reject` (a **retry is a new request with a new review id**); no self-approval; no authority mutation before approve; expiry; a bounded queue; an audit record for every decision; metadata-only rendering. Under `approvalRequired` the **decision stays GUI-only**, review **state** is MCP-readable per `reviewId`, and an MCP-origin gated call answers **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`**. **Part 3 (model tiers):** `fast < mid < heavy < ultra` — a vocabulary, not a model list; `ultra` is a **special promotion tier** (Anthropic **Fable**, OpenAI **Astra**) above the three primary designations — the user may **promote a `heavy` task to `ultra`** per call with a quick, explicit, recorded action, never automatic and never changing authority, and no task classification, routing, evaluation or default may depend on the capability difference between a heavy and an ultra model; per-tool `tierDefault`/`tierFloor`, operator `tierCeiling` (absent = `ultra`; an operator may cap lower to forbid promotion; a shift outside the bounds refuses `ModelTierUnavailable`, reason `tier-not-permitted`), per-call user shift and custom model within those bounds; **provider defaults are operator configuration**: Anthropic Haiku/Sonnet/Opus and **Fable** at `ultra`, OpenAI Luna/Terra/Sol, with **Astra** at `ultra` (since 5.6/6), Google **Gemini 3.X Flash** at `fast`, **Hydrogen/Helium** (mid, ~$1.50/1M) and **Carbon** ($4.00/1M)/**Neon** ($3.00/1M) at `heavy` — with **no Ultra-tier model** (user, 2026-12-28 correction), and the **open-weight collective** (DeepSeek, Moonshot and other open-weight labs viewed as one collective filling the three primary designations: DS Flash Low / DS Flash High / Kimi per the guide's examples; **none in `ultra` currently**) (`fake-deterministic` as the deterministic test provider); a **pricing sanity warning** at model selection (`ModelPricingOutOfBand {tier, model, pricePerMillion, band}`, non-blocking, SHOULD; expected bands fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A); **embedding/decision AI is local by default in every app**, generative tiers default to a local provider only where the deployment hardware supports it (consumer hardware is not expected to support above `fast`; `ultra`'s designated models are hosted), and above `fast` the operator must explicitly opt in to a hosted provider; an unconfigured/unavailable tier or model refuses **`ModelTierUnavailable`** — never a silent cross-tier fallback; a tier never changes authority; provider endpoints and credentials stay per app. **Part 4 (no-context-chatbox):** no app's primary AI interaction surface exposes a free-text input whose submission carries no named target; every user AI input attaches to a contextual action with an identified object; intermediate AI output renders as pane/stage output into a node the app's layout declares; each app declares its deliverable form; carve-outs: **Familiar** — whether it is an exception to P-1 is **TBD** (its interaction-start presentation is undecided) and **regardless Familiar uses the middleman presentation format** (an anchored-conversation shape is a conditional candidate, not a decided exemption); **Mystery** (subject-addressed post composer, once `docs/specs/mystery.md` exists); **none for Runestone**; the ban's premise is that the general "do-anything" chatbox is already available to the user via the **MCP ports** and the model providers' own standard UIs, and that a user entering a specialized suite app presumes a concretely **sandboxed / structured** UX; the rule constrains the request shape, not a gesture (the missing foundation selection-anchor/`contextmenu` primitive is handoff **GAP-33**); no palette/theme mandate (the banner palette is not in-app chrome). **Part 5 (the middleman presentation layer):** by default the user is **not** shown the conversation log, the primary model output, or chain-of-thought reasoning — a **debug view** exists only as an operator-gated, GUI-only, audited affordance, off by default; the standard UI is a **middleman** (default `fast` tier; **works at `support-only` or higher** — the same floor as the LLM tools it presents, which are inherently `support-only` or above, so it adds no extra level requirement of its own; its writes are session/derived state — a `support-only` classification, never `full`) that reads the main model's output, reasoning and actions and writes a **per-session mini-wiki** (local, session-scoped, referenceable by the main model or sub-agents) and a **running summary** (current state, assumptions, open questions, goals/TODOs) that is **interactable by the user** (answers, confirmations, edits visible to the middleman and the main model); the mini-wiki's persistence at a **session-wrap gesture** (not app exit) is **user-configurable**: **immediate wipe** (delete the wiki + backing records at once), **managed close-out** (commit the user-presented, uncorrected items + their relevant backing records as main project facts — a `support-only` fact-store write, gated by `approvalRequired`, with provenance), or **archival** (kept alive for later reference under configurable total-size guardrails that prompt for cleanup or auto-discard by date); when no AI-backed tool is running (any level, `ai-disabled`, no provider) the middleman has nothing to present and the app stays usable (last summary read-only or pre-authored panes — **no AI-only surface**). **Fresh install:** the record is unconfigured and the effective default is `ai-disabled` + `approvalRequired: false`; a **setup flow** populates the config and prompts the operator (operator-owned, admin-gated, audited, GUI-only) — choosing `ai-disabled` **resolves the config and exits**; a permissive choice **proceeds to request provider details** (provider kind, endpoint, credential alias, tier→model mapping) and does not resolve until a provider for the selected tiers is configured or the operator explicitly accepts the refusal (`SetupProviderRequired`, `SetupAlreadyConfigured`). **SUPERSEDES no row:** Emerald D-09/D-19 stand as the per-app half (the identifier alignment `non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied` is one Emerald decision row; `aiTier`/`minAiTier` are grandfathered Emerald-internal aliases; Emerald's fact store is declared derived/rebuildable). Amends `D4-CARVEOUT-SCOPE` (below, §5.4.2). | user Unified Design Guide (2026-12-28) + intake answers + gate-2 rulings (`docs/specs/unified-design-guide-proposal.md` §3, §3.1–§3.3); `docs/specs/unified-design-guide-review.md` §7.7–§7.9; `docs/specs/unified-design-guide.md` §4.1–§4.6; `docs/decisions.md` D2/D4/`D4-CARVEOUT-SCOPE`; Ultra-tier amendment 2026-12-28 (proposal §3.4; review §7.10; spec §4.3); provider-slate correction + pricing sanity check same day (proposal §3.5; review §7.11; spec §4.3); middleman presentation layer same day (proposal §3.6; review §7.12; spec §4.7) + middleman level-gate correction same day (review §7.13); Familiar TBD + P-1 rationale same day (review §7.14); mini-wiki persistence modes + open-item confirmation same day (review §7.15) |

#### 5.4.2 `D4-CARVEOUT-SCOPE` amendment (replacement row)

> **DECIDED: D4-CARVEOUT-SCOPE — security configuration is GUI-only: minimum set + per-tool additions** | 2026-08-31 (**amended 2026-12-28 by `UNIFIED-DESIGN-GUIDE-001`**) | The D4 security-configuration carve-out (features blocked from MCP, GUI-only) is: Firmament bridge auth, Augur broker credentials, TLS/secret management, **AI tooling configuration — an app's AI capability level, its `approvalRequired` flag, its operator per-tool `tierCeiling`, its tier→provider/model mapping, the operator audit view of level changes, and the operator debug view of the conversation log, primary model output and reasoning (UDG-C8 — operator-gated, off by default, audited)**, **review-action authority — the approve/revise/reject decision and its bulk forms on a staged AI/MCP change, together with the agent-execution authorization those decisions guard (the review queue's *state* remains MCP-readable; the decision does not)**, **model-provider credentials and endpoints — provider API keys, vault credential aliases, operator-approved endpoint/origin allowlists, and local-provider base URLs**, plus per-tool additions (Zodiac crawler auth, Solomon peer auth). Everything else is MCP-exposed. The AI carve-out **narrows D4 for AI features and never for the rest**: at `ai-disabled` no AI-backed tool is reachable on either surface; at `non-generative-only` no **generative** AI-backed tool is reachable while embedding/decision tooling stays reachable on both surfaces; every non-AI feature stays reachable on both. | user Q&A (2026-08-31); amended by user Unified Design Guide + scoping answer 3 (2026-12-28); `Emerald/strata/canonical/contracts.json:771-789`; `Runestone/strata/L2/model-provider/interface.md:15,19,452-453`; `Provident-Electron/src/main/operator-settings/index.ts:1-3` |

---

### 5.5 Net-new guide rules vs cited pins

**Carried by the guide / the suite spec (net-new — nothing in this repo pins these):**

1. The two-bus naming rule and the "no app may require Augur for core local function" boundary.
2. "Cascade" pinned to the three foundation primitives, plus the **cascade-depth bound** (one dependent commit per operator-visible act).
3. The app-classity registry (interactive / admin-console-of-backend / headless-engine) and the own-app vs host-registered-panel rule.
4. The **admin-console definition** (operator-origin, admin-gated, audited, panes-only, no LLM by default).
5. The **AI capability level axis** (`ai-disabled < non-generative-only < support-only < full`) and the five-name **preset menu** over level × `approvalRequired`.
6. The **output-artifact-set** definition and the per-app declarations that make `support-only` decidable.
7. The level's **ownership / home / precedence / fresh-install default / audit**.
8. **`AiLevelDenied`** — canonical name, shape, ordering, present-and-refused MCP policy.
9. The **level-change transition table** and the level-write barrier.
10. The **approval family + shared minimum** and the `approve | revise | reject` vocabulary (no `retry`).
11. The **model-tier vocabulary** (`fast < mid < heavy`), the `tierDefault` / `tierFloor` / `tierCeiling` knobs, the decider (the tool's spec), fail-closed **`ModelTierUnavailable`**, the **local default for every tier**, and the illustrative provider default table (labelled config).
12. The **no-context-chatbox prohibition predicate** (P-1), the pane/stage render rule (P-2), the per-app deliverable-form declaration (P-3), the carve-out set, and the theming boundary.
13. The **floor-predicate rule** (an app's `minLevel` classification may be stricter than the suite floor and is not a finding).

**Cited, not restated (single-source — the guide points at these):**

- **D1–D4** and `D4-CARVEOUT-SCOPE` (with the §4.2 amendment), `MCP-SURFACE-DEFERRED`, `GRAPH-PUSH-FORMAT`, `GNOSIS-ENGINE`, `GW-PBT-PRESET`, `AUGUR-SOLOMON-BOUNDARY`, `BROKER-MAPPING`, `BRAND-BANNER-THEMING`.
- The **foundation pattern**: `Provident-Electron/docs/guides/modules.md`; `Provident-Electron/docs/L1/modularity.md`; `docs/L2/module-channel/interface.md`; `docs/L3/module-channel/{design,signatures}.md`; `Provident-Node/strata/L2/**` (the authority for internals — `PROVIDENT-WEBHOST-0.1.0-PUBLICATION`).
- **`provident-storeroom`**'s binding contract (`storeCreate`; `write(address, tier, value, commit?)`; `addConstraint({id, address}, fn)`; `listen`/`register`/`onDelivery`; the refusal set incl. `ConstraintPassRefused`/`ConstraintListInvalid`).
- **Augur**'s channel grammar and principals (`Augur/src/lib.rs:11-125,162,179-245`).
- **Emerald** D-09/D-19/D-20/D-24 and the canonical `aiTiers`/`reviewPolicy` blocks (`contracts.json:647-859`) — the per-app half.
- **Runestone**'s `model-provider` contract (`ProviderOperatorSettingsDoor`, `ModelSelection`, the four provider kinds, the no-fallback refusal) — the registry of record.
- **Gnosis**'s `ragQuery`/`ragStream` signature and FS-1..FS-26 (`docs/specs/gnosis.md:872-873, 1032-1060`), and its embedding-provider default (`:725`).
- `provident-webhost`'s operator admin panel registry (D-40 `AdminRoutePanelPort`) and distinct-origin container (D-01) — cited for the settings **home**, not redefined.
- **Augur Console** by path: `../Augur/docs/specs/augur-console.md`.

---

### 5.6 Candidate properties — merged / architecture-level additions

Merged from the validity CP-01..CP-20 and critique CP-1..CP-20 sets (duplicates resolved; each row names the superseded IDs) plus eight **architecture-level** rows neither review stated.

| ID | Claim | Provenance | Tag | Net-new / promotion | Merges |
| --- | --- | --- | --- | --- | --- |
| **ACP-01** | The AI level, the `approvalRequired` flag, the tier ceiling and the tier→model mapping are read **only** from operator-maintained settings — never from tool arguments, tokens, renderer state, or an MCP request body. | Emerald D-09 `configuredBy: operator/workspace AI permission settings (never tool args)` (`contracts.json:679`); reserved-arg lists `Emerald/src/mcp/parity.ts:72-75` | IM | promotion | V-CP-01 + C-CP-03 |
| **ACP-02** | Lockout is monotone: the set of AI tools reachable at level L is a subset of those reachable at every higher level; and a per-tool `minLevel` can only narrow, never widen, the operator's level. | proposal §2; §3 answer 3; `Emerald/src/shared/emerald/ai-tier.ts:19-37` | IM | net-new | V-CP-02 + C-CP-18b |
| **ACP-03** | At `ai-disabled` no LLM, embedding, or decision-model call occurs and no AI-backed tool is reachable; at `non-generative-only` no generative LLM call occurs while embedding/decision calls may; in both cases **every non-AI feature stays reachable on both surfaces** (D4 narrowed for AI, never for the rest). | §2 bullet 2; §3 answer 3; `contracts.json:654-664`; D4 | IM | promotion | V-CP-04 + C-CP-01 + C-CP-02 |
| **ACP-04** | A tool below its `minLevel` refuses **`AiLevelDenied`** identically on GUI and MCP, **before argument inspection** and before any provider/store/egress call; a call that is both level-denied and argument-invalid refuses `AiLevelDenied`; the tool remains in `tools/list`. | `ai-tier.ts:19-37`; `gate.ts:257-265`; research open question #8 | IM | promotion | C-CP-04 (+ V-CP-01's tail) |
| **ACP-05** | The level is a **closed-set parameter mapping** at the shell for a headless engine: at `ai-disabled` the shell admits only the non-embedding, non-generative `ragQuery`/`ragStream` combination (`mode ∈ {flat, graph}`, `hyde:false`, `compression ∈ {none, filter}`, `multiQuery.enabled:false`, `subTaskDag.enabled:false`, no candidate proposal); the engine is never called with a forbidden combination. | `docs/specs/gnosis.md:872-873` (FS-13/16/18/19/26); `:163,724` | IM | net-new (architecture) | — |
| **ACP-06** | When `approvalRequired` is set, no AI- or MCP-origin mutation becomes authoritative before a human approve; the pre-approval state has zero authority mutation; the principal that produced a staged change cannot approve it (the sole exception being a human window-admin approving their own human-origin staged Git import). | `contracts.json:706, 830-834, 848-858` | IM | promotion | V-CP-05 + C-CP-05 + C-CP-06 |
| **ACP-07** | A staged review item's state machine is closed: `pending → approved \| rejected \| stale`; terminal states are not reusable; `stale` is entered on expiry, on a level lowering below the tool's minimum, and on a snapshot/version mismatch; a late action on a stale item refuses `ConflictError` with zero mutation and never returns it to `pending`. | `contracts.json:806-823`; `FR-EMERALD-01:58`; proposal §2 bullet 2 | SM | promotion | V-CP-06 + C-CP-12 + C-CP-13 |
| **ACP-08** | **The level write is the barrier:** when the operator's level-lowering write returns, every pending approval item no longer permitted is already `stale`, and no provider call can begin. A provider call in flight is cancelled at its own abort point with no late emission, mutation, or event; a queued derived-index/enrichment entry is `dropped` (retained as a record, never resumed, never resurrected by a later raise). | `Provident-Electron/docs/L1/modularity.md:106` (H-4 settle-before-answer); `:62` (in-verb firing); `Provident-Storeroom/bindings/js/index.d.ts:546-555`; `contracts.json:806-823`; `docs/specs/zodiac.md:539-544` | TP | net-new (architecture; implicit today) | subsumes C-CP-14/15 and V-CP-03 |
| **ACP-09** | No AI-origin write drives a constraint cascade that produces a second unapproved AI-origin write — cascade is never an approval bypass; no level permits background automatic writes; and a cascade is **bounded to one dependent commit per operator-visible act**, deeper chains being an event `after` graph, never nested writes. | `Emerald/strata/L2/ai-tooling/interface.md:53,49` (`INV-AI-7`); `modularity.md:62` (`reentrant-call`, D-105); `design.md:35,64-65` (D-373) | IM | net-new (architecture) | V-CP-07 + the depth bound |
| **ACP-10** | The AI level, the `approvalRequired` flag, the tier ceiling, the tier→model mapping and the level audit view are **GUI-only** (not writable, not readable, over MCP); every level change and every review decision is audited and GUI-resolvable. | D4-CARVEOUT-SCOPE (+ §4.2 amendment); `contracts.json:771-789`; `docs/decisions.md:28` | IM | net-new (the carve-out this proposal adds) | V-CP-08 + C-CP-17 |
| **ACP-11** | The level is **not a foundation feature**: no foundation package reads, stores, or exposes an AI level; the level is a per-app operator setting on the foundation's settings surface; and the AI level is a **total order** in which any jump is a legal set-transition that no non-operator principal can perform. | grep of `Provident-Electron/**/*.md` and `Provident-Node/strata/**/*.md` for `aiTier\|LLM\|generative` → 0; `contracts.json:647-653` | SM/IM | net-new (architecture) | V-CP-18 + C-CP-11 + L0-V7's finding |
| **ACP-12** | An MCP-origin gated call **answers** `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}` — an answer, not a hang; the review **state** is MCP-readable per `reviewId` while the **decision** is not; an expired item cannot be approved. | Emerald D-20 (`mcpExposed:false`); `MAX_PENDING_REVIEW_AGE_MS` → `ConflictError`; B-2 | IM/TP | net-new (architecture) | extends V-CP-05 + C-CP-16 |
| **ACP-13** | A model tier never changes authority: a tier changes which model is called, never citations, validation, or approval gates; the refusal set is tier-invariant. | §3 answer 2; `INV-AI-1`, `INV-AI-3` | IM | net-new | V-CP-09 |
| **ACP-14** | **RULED (user 2026-12-28):** **embedding/decision (non-generative) AI is local by default in every app**; for **generative** tiers a local default holds **where the deployment's hardware supports it** — consumer hardware is not expected to support the models above the **fast** tier — and above that the operator's **explicit opt-in** to a hosted provider is required (no tier default resolves to a hosted provider without explicit opt-in); an unknown/unconfigured/unavailable tier or model **refuses `ModelTierUnavailable`** — never a silent cross-tier fallback. | D2, D2-CLARIFICATION; `Runestone/strata/L2/model-provider/interface.md:87` (`fallbackRouteKey` refused); `docs/specs/gnosis.md:163,725` | IM | promotion | V-CP-11 + V-CP-19 + C-CP-09 + C-CP-19 |
| **ACP-15** | Provider credentials and endpoints (API keys, vault credential aliases, approved endpoint allowlists, local-provider base URLs) are operator-admin-only and never MCP-reachable; no raw credential enters arguments, results, logs, or artifacts. | `model-provider/interface.md:15,19,452-453`; `Astrographer/src/main/embeddings.ts:76-79,97-99`; D4-CARVEOUT-SCOPE | IM | promotion + carve-out amendment | C-CP-10 |
| **ACP-16** | A tier/model change that alters the provider/model identity invalidates derived caches and forces a rebuild — never a silent reuse or silent mismatch; for a headless engine the identity is launch-time and the rebuild cost is named in its contract. | Gnosis `ENGINE-DURABLE-INDEX-PERSISTENCE`; `docs/specs/gnosis.md:872` | TP | promotion | V-CP-10 |
| **ACP-17** | No suite app's primary AI interaction surface exposes a free-text input whose submission carries no named target; every user AI input is attached to a contextual action with an identified object, and a recorded carve-out names the conflicting pinned contract. Intermediate AI output renders as pane/stage output into a node the app's layout declares; each app declares its deliverable form. | §2 bullet 4; §3 answer 1; `review-pane.ts:104-118`; `docs/guides/modules.md:173-240,259-265` | IM | net-new | V-CP-12 + C-CP-07 + C-CP-08 |
| **ACP-18** | A carve-out app's conversation contract is otherwise unchanged — Familiar's conversation model and its 1:1 MCP mapping remain intact; no GUI shape creates a D4 asymmetry (the same information is reachable on MCP or the feature is a recorded carve-out); and every admin console is a Provident-foundation surface (own app or a registered operator panel). | `familiar.md:177-218,661-664`; D4; `docs/architecture-overview.md:176`; `Provident-Node/.../module-map.md:17` | IM | promotion | V-CP-13 + V-CP-14 + V-CP-15 |
| **ACP-19** | Inter-module (in-app) communication goes through the foundation module bus and inter-app communication through Augur; neither crosses the other boundary, and no app requires Augur for core local function. | `modularity.md:84`; `AUGUR-SOLOMON-BOUNDARY`; `docs/architecture-overview.md:249-253` | IM | promotion | V-CP-16 |
| **ACP-20** | **RULED (user 2026-12-28, §7.7):** the level boundary is **document-flow membership** — a tool is `support-only` iff every write it can make lands on nodes/edges **outside the document flow** (entity extraction, interlinking); a write **inside the document flow** (doc paragraph, code line) requires `full`; each app declares **what its document flow is**; a stricter-than-floor classification is legal. *(Pre-ruling wording: "output artifact" boundary per app.)* | `contracts.json:666-674` (Emerald `non-code`); `docs/specs/gnosis.md:523-550` | IM | net-new | V-CP-17 + the floor-predicate rule |
| **ACP-21** | **RULED (user 2026-12-28):** a fresh install has the pinned default AI level `ai-disabled` with `approvalRequired: false`, **delivered through the fresh-install setup flow** (ACP-23..ACP-27, §7.8): the flow populates the config and prompts for the operator's decision; choosing `ai-disabled` **resolves the config and exits**; a permissive choice **proceeds to request provider details**. No app ships a level above the default without that explicit operator act. | §3 answer 3 (implicit); GAP-UDG-3 | IM | net-new (implicit today) | C-CP-18a |
| **ACP-22** | Any app whose repo has a frozen corpus is either mapped 1:1 onto the suite vocabulary or carries a dated supersession row (process bound). | `Emerald/README.md:5`; `docs/pending.md` D16; S-12 | TP (process) | net-new (process) | C-CP-19b |
| **ACP-O1** | *Out of scope, parked:* token/cost accounting; provider-tier equivalence tables (which vendor model "equals" which); any in-app theme/palette mandate derived from the banner contract; the foundation `contextmenu`/selection-anchor primitive (a defect handoff, not a suite rule). | no cost surface in any corpus; `docs/decisions.md:32-33`; proposal §2 bullet 4 | — | out-of-scope | C-CP-20 + V-CP-20 + L0-V12's handoff half |

**Unknown knowns still surfaced (must each get a row or a dismissal):** the fresh-install default (ACP-21), the precedence order (ACP-02/05), the pending-approval and queued-work disposition on a drop (ACP-07/08), fail-closed on unavailability (ACP-14), the audit requirement (ACP-10), the per-app artifact set (ACP-20), the cascade-depth bound (ACP-09), and the MCP-origin staged answer (ACP-12).

---

### 5.7 User decisions still required before go-ahead

1. **Two knobs, not one ladder (R1).** Accept the two-axis shape and the five-name preset menu — or record a supersession of Emerald D-09 + D-19 and accept that "AI Disabled + every MCP-origin edit reviewed" becomes **unrepresentable**. *(Recommend: two axes.)*
2. **Emerald vocabulary alignment (R2).** Rename `non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied` in Emerald (one D-33 row + a `docs-generate` run) — or the zero-touch variant (Emerald's identifiers kept, a documented drift, and "tier" stays ambiguous between the level ladder and the model tiers). *(Recommend: align.)*
3. **Review-action authority joins the D4 carve-out (R4).** Confirm that the approve/revise/reject decision stays GUI-only while review **state** becomes MCP-readable and an MCP-origin gated call answers `StagedAwaitingApproval`. *(Alternative: define a non-agent MCP principal class permitted to approve — a larger change.)*
4. **`horoscope_set_todo_agent` (R10).** Make agent-execution authorization GUI-only on **both** surfaces — which reverses the pinned Horoscope sentence that opt-in is "reachable through both the GUI and MCP" — or make Familiar's carve-out MCP-exposed instead.
5. **Fresh-install default level (ACP-21).** `ai-disabled` (recommend, fail-closed) or `non-generative-only` (embeddings work out of the box).
6. **Is the level's audit view inside the GUI-only carve-out?** *(Recommend yes — it is derived from the security record.)*
7. **Provider set for the default table (MINOR-3).** Confirm Anthropic's Haiku/Sonnet/Opus, that OpenAI and Google each get a fast/mid/heavy default, that DeepSeek and Moonshot are included, that **"Fable" is dropped**, and **whose models "Luna/Terra/Sol" are** (unattributable from any repo evidence).
8. **A local default for every tier (D2).** Confirm that no tier may ship with a cloud-only default — i.e. every tier resolves to a loopback Ollama endpoint unless the operator opts into a hosted provider.
9. **Runestone has no suite contract.** Author `docs/specs/runestone.md` as a gate-2 spec unit (it is the app with the most AI tooling), or bind the guide to Runestone only once its contract exists.
10. **Augur Console.** Cite `../Augur/docs/specs/augur-console.md` by path *(recommend)* or lift an admin-console spec into this repo.
11. **The missing selection-anchored context-input primitive** (`contextmenu`, 0 occurrences in the foundation). File it as a foundation handoff/defect *(recommend)* or mandate it as a capability with a target release.
12. **Zodiac's artifact-set reading.** Confirm that Zodiac's pre-graph, embeddings and enrichments are **derived/rebuildable**, making `zodiac_enrich` a `support-only` tool under a D2 cost budget.

---

#### Explicitly unverified in this pass

- Whether Emerald's gate evaluates the tier check **before argument validation** (`gate.ts:257-265` shows before-the-handler; the intra-gate order was not read).
- Whether Emerald exposes an **MCP-readable review-state** tool (its carve-out names only the *actions*; the pane is a pane).
- `contextmenu` occurrences in `Provident-Electron/tests` (I re-verified `src/` → 0; the `tests/` half is the L3 review's claim).
- `Gnosis/docs/next-steps.md:464-468` (MF-1) and `Gnosis/docs/decisions.md:124` — cited through the validity review, not opened here.
- Runestone's `fallbackRouteKey` refusal, provider kinds, and vault-alias details — cited through the intake research and reviews, not re-read here.
- Augur Console's pane count and origin details beyond §1–§2 of `../Augur/docs/specs/augur-console.md`.
- Attribution of "Luna/Terra/Sol" to any provider, and the model identity behind "Fable".
- `docs/specs/astrographer.md`'s §4.3/§4.5 staleness is stated from a direct grep (`Gnosis` → 0 matches) and a read of `:1-32,250`; the rest of its 712 lines were not re-read.

---

## 6. Change analysis (step 4) — verdict: PROCEED-WITH-RESHAPES

**Headline.** The landing is cheap for the suite repo and expensive only where the review already
pointed (Emerald). Three corrections to the architecture review's costing:

1. Emerald **has no MCP-readable review-state tool** → R4's "review state is MCP-readable" is a
   **new Emerald code unit**, not a defects row.
2. Emerald's `aiTier`/`reviewRequired` arrive from an injected `PrincipalResolver`
   (`Emerald/src/mcp/principal.ts:78-103`); the **level settings UI + a no-MCP-path record +
   resolver wiring do not exist** → a net-new Emerald unit.
3. **The floor predicate is not total**: `emerald.fact.compile` at `non-code` writes the artifact
   set the review itself declares for Emerald → the additive path has one unresolved cell that
   must be ruled at gate 2.

### 6.1 Change inventory

| Repo | File / area | Change | Prose-only or code+tests | Gate / unit |
| --- | --- | --- | --- | --- |
| **this repo** | `docs/pending.md` §SPECULATIVE / IN GATE | New row `S2` — `UNIFIED-DESIGN-GUIDE-001` proposal in gate, with recorded constraints; replaced by a RESOLVED/landed row on landing | prose-only | tracker gate, **now (pre-go-ahead)** |
| **this repo** | `docs/decisions.md` §SPECULATIVE / IN GATE | Listing for `UNIFIED-DESIGN-GUIDE-PROPOSAL-001` (in gate; not yet ACTIVE) | prose-only | tracker gate, **now** |
| **this repo** | `docs/decisions.md` ACTIVE | Paste the `UNIFIED-DESIGN-GUIDE-001` row (§5.4.1) + **replace** `D4-CARVEOUT-SCOPE` (`:28`) with the §5.4.2 amended text | prose-only | landing pass (gate 2) |
| **this repo** | `docs/specs/unified-design-guide.md` | **NEW** — compile-horizon-review format; §4 the net-new rule families (§5.5); §6 fail-state table **= the Property register** (ACP-01..ACP-22 + ACP-O1, IM/SM/TP, provenance, checkable-status, never duplicating an `FS-n`); citations section; an "exists / absent" input inventory (MINOR-1) | prose-only | **gate-2 SpecWriter unit (the one landing unit)** |
| **this repo** | `docs/integration-matrix.md` §5 (`:201-235`) | Level-refusal parity note + an "every AI-bearing app" line; **must also qualify §5's absolute rule** or the amended carve-out contradicts it | prose-only | landing pass |
| **this repo** | `docs/architecture-overview.md` §6 (`:270-304`) | Pointer subsection (points, does not restate) | prose-only | landing pass |
| **this repo** | `docs/specs/astrographer.md` §4.3, §4.5, §7.4 | **R17 precondition**: resync the RAG contract from Incanter (`engine:'incanter'`, `EngineUnavailable if Incanter CONNECTED`) to `GNOSIS-ENGINE`; then the AI-level amendment (§4.7 level/tier, §4.5 presence-and-refused, §6 rows, deliverable form) | prose-only | **separate spec unit, blocks the Astrographer amendment** |
| **this repo** | `docs/specs/gnosis.md` §4.5 `:872`, §4.3.2a `:523-558`, §4.9 `:725`, §6 | Level → permitted `ragQuery`/`ragStream` parameter map; "proposal = support-only / commit = full"; deterministic validation ≠ approval; embedding/reranker identity launch-time, rebuild cost named | prose-only (the engine needs **no code**) | spec unit, parallel with Astrographer |
| **this repo** | `docs/specs/emerald.md` §4.5 (`:284-306`), §6, deliverable form | **B-3**: author the missing AI-tooling + review contract (only 14 `emerald_*` rows exist); fix the `emerald_*` → `emerald.*` drift (14 in-file sites); add §6 rows | prose-only **in this repo** | spec unit, **the largest**; needs UD-1/2/3 + the artifact-set ruling |
| **this repo** | `docs/specs/zodiac.md` §4.2.1/§4.2.2 (`:222-236`), §4.5 (`:372`, PROVISIONAL), §6 | Artifact-set declaration (pre-graph derived); level gate on `zodiac_enrich`; budget unchanged | prose-only | spec unit; needs UD-12 |
| **this repo** | `docs/specs/familiar.md` §4.1.1 (`:206`), §4.4, §4.5 (`:663-674`), §6 | Anchored conversation carve-out: `sendMessage(conversationId,{content, anchor?})`; UI must require an anchor; refusal reuses `ValidationError {field:'anchor'}` | prose-only (Familiar has no repo) | spec unit |
| **this repo** | `docs/specs/horoscope.md` §4.3 (`:306-309`), §4.5 (`:464`) | Level + opt-in scope; **R10/UD-4 reversal** — the agent-opt-in "reachable through both the GUI and MCP" claim is pinned at **two** sites (`:306-309` the opt-in sentence; `:464` the `horoscope_set_todo_agent` row). **Correction:** `:172` is the *layout-configuration* sentence, unrelated to agent opt-in — it does not reverse. | prose-only (Horoscope = README only) | spec unit; **blocked on UD-4** |
| **this repo** | `docs/specs/augur.md`, `astral.md`, `firmament.md`, `solomon.md` | **Exempt** — record the exemption in the spec's matrix (no edit) | — | folded into landing pass |
| **this repo** | `docs/specs/runestone.md` | **Absent.** Either author a thin suite-side contract or bind by path only | prose-only | optional unit, **UD-9** |
| **this repo** | `docs/defects.md` + `docs/HANDOFF.md` (Round 7) | **GAP-33** foundation selection-anchor/`contextmenu` primitive (owner `../Provident-Electron`); **GAP-34** Emerald review-state MCP-readable absence (owner `../Emerald`) | prose-only | landing pass |
| **this repo** | the `Augur — GAP-27` bullet in `docs/next-steps.md` | 2-line path-prefix fix (`../Augur/docs/specs/augur-console.md`, `../Augur/docs/context/suite-design/`) — this repo's own prose: fix in place | prose-only | landing pass |
| **this repo** | `docs/decisions.md` `PROVIDENT-WEBHOST-0.1.0-PUBLICATION` (`:45`) | **New finding (verified):** `provident-webhost@0.1.1` published 2026-12-27T18:52:26Z, dist-tag `latest`; packaging-only (no `strata/L2` contract change). The "pin of record" row is stale by one minor | prose-only | **this pass**, independent of the guide |
| **Emerald** | `strata/canonical/contracts.json`, `src/**`, `tests/**` | **D-33 vocabulary alignment** — `non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied`. Measured surface: **38 src / 136 test / 447 strata lines**; +**134/75/226** if `aiTier`/`minAiTier` also go under MINOR-2's noun discipline. Not "strings only" — 17 test sites assert the refusal name | **code+tests** | Emerald unit (blocked on UD-2) |
| **Emerald** | new settings module section + operator record | Level + `approvalRequired` + `tierCeiling` + tier→model mapping on a `capabilities.settings[]` section, a **no-MCP-path** record, and re-pointing `Principal.aiTier`/`reviewRequired` at it | **code+tests, net-new** | Emerald unit (blocked on UD-1/5/6 + the record-home question) |
| **Emerald** | `src/mcp/gate.ts`, review module | **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`** + an MCP-readable review-state tool (confirmed absent: the only review tools are the four actions; state lives in `pane-emerald-review`) | **code+tests, net-new** | Emerald unit |
| **Emerald** | `src/mcp/gate.ts` ordering | Ordering pin is **already held for `args`** (tier check at Step 2, args validation at Step 3); the exception is `uiAction`, inspected *before* the tier check — decide whether the pin is "before `args`" or strict | test-only | Emerald unit |
| **Emerald** | `docs/` governance shell | **GAP-28 is still open** — Emerald has **no `docs/` tree at all** (verified). New units' contracts have no mandated home | code-adjacent docs | **sequencing risk** (§6.7) |
| **Runestone** | `strata/L2/model-provider/**`, `strata/canonical/*.json` | `fast < mid < heavy` vocabulary + `tierDefault`/`tierFloor`/`tierCeiling` onto `ModelSelection {providerId, modelId, credentialAliasId?}` + `ModelTierUnavailable`; registry stays (cited); no silent fallback already pinned | spec-level now; code+tests only if a real tier layer is added | Runestone unit (blocked on UD-9) |
| **Astrographer** | shell (`ragQuery`/`ragStream` param gate, settings section) | Level → closed set of permitted parameter combinations; `AiLevelDenied`; settings section | **code+tests** | blocked on the astrographer.md resync + amendment |
| **Gnosis** | — | **No code change** (levels map onto the caller's permitted parameter set; provider/model identity launch-time) | none | — |
| **Zodiac** | — | Spec-level only (no LLM in `src/`); the gate lands with Zodiac's enrichment implementation | none now | — |
| **Familiar / Horoscope / Mystery** | — | PLANNED, no repo (Horoscope = README only) | spec-level only | — |
| **Augur Console / Augur** | — | None; cited by `../Augur/docs/specs/augur-console.md` path | none | — |
| **Provident-Electron + webhost twin** | foundation | Selection-anchor/`contextmenu` primitive + declared prompt-in-place node; **possibly** a foundation extension point for a per-app no-MCP-path record (§6.6) | **code+tests** | foundation unit, unbounded timeline (UD-11) |

**Lands now at gate 2 (suite docs only):** the spec, the two decision rows, the carve-out
amendment, the tracker retirements, the matrix/overview notes, the two defects/HANDOFF rows, the
2-line path fix. **Deferred to per-app units:** every Emerald / Runestone / Astrographer code unit,
the foundation primitive, and the Runestone suite contract.

### 6.2 Ceremony & gate cost

**Units: 1 gate-2 landing unit + 8 suite-side prose units + 7 code-bearing app units (+2 conditional).**

| # | Unit | Repo | Type | Gates required |
| --- | --- | --- | --- | --- |
| **U0** | in-gate rows (`pending.md` S2 + `decisions.md` SPECULATIVE/IN GATE) + the `0.1.1` pin amendment | this repo | prose | tracker gate only — **before** the pause |
| **U1** | `docs/specs/unified-design-guide.md` (incl. §6 register) + `UNIFIED-DESIGN-GUIDE-001` + `D4-CARVEOUT-SCOPE` + §5/§6 pointers + tracker retirement + input inventory/noun discipline | this repo | prose | **gate 2**: SpecWriter → reviewer loop to EMPTY → doc-review (gate 8) → tracker gate. **No red/green, no adversarial, no blind-greens, no live, no trio** — this repo holds no source and `npm test` errors by design; no trio precedent for a spec-only unit here |
| **U2** | `astrographer.md` resync (R17) | this repo | prose | spec unit (**precondition**) |
| **U3** | `gnosis.md` amendment | this repo | prose | spec unit (parallel with U2; do both in one pass) |
| **U4** | `emerald.md` amendment (B-3) | this repo | prose | spec unit, **largest**; blocked by UD-1/2/3 + artifact-set ruling |
| **U5** | `astrographer.md` AI-level amendment | this repo | prose | spec unit, **blocked by U2** |
| **U6** | `zodiac.md` amendment | this repo | prose | spec unit, blocked by UD-12 |
| **U7** | `familiar.md` amendment — settles the P-1 exception (TBD); middleman format regardless (anchor conditional) | this repo | prose | spec unit |
| **U8** | `horoscope.md` amendment (UD-4 reversal) | this repo | prose | spec unit, **blocked by UD-4** |
| **U9** | `docs/specs/runestone.md` (optional) | this repo | prose | spec unit, **UD-9** |
| **U10** | defects.md + HANDOFF Round 7 (GAP-33, GAP-34) | this repo | prose | tracker gate |
| **E1–E4** | Emerald: rename (D-33); settings UI + record + resolver; staged answer + read tool; ordering pin | Emerald | **code+tests** | full cycle: red → green → adversarial (+ property-violation attempts) → blind-greens → live → proofreader → doc-review → trio — **in that repo**, which has `docs-lint`/`docs-generate` freeze gates (run **on a copied tree**) |
| **A1** | Astrographer shell level gate + settings | Astrographer | **code+tests** | full cycle |
| **R1** | Runestone tier mapping (conditional) | Runestone | code+tests | full cycle, frozen corpus delta-only |
| **F1** | foundation selection-anchor primitive | Provident-Electron (+ Node twin) | code+tests | full cycle; **UD-11** |
| **F2** | foundation no-MCP-path record extension point (conditional) | Provident-Electron | code+tests | full cycle; only if §6.6 (a) resolves against downstream |

**Property-register obligation at gate 2.** U1's §6 must fold **ACP-01..ACP-22 + ACP-O1 (23
candidates)** into one IM/SM/TP-tagged register with provenance, violation-attempt hint,
checkable-status, and no duplication of an existing `FS-n`. Three observations:

1. **Every candidate maps** — the merged set is already deduplicated. The 8 architecture-level
   net-new rows (**ACP-05, -08, -09, -11, -12, -17, -20's floor clause, -21**) have **no owning
   test anywhere in the suite**; their checkable-status must read `intent/parked` with a named
   owner repo, or gate-8's mapping check (GW-PBT-R2/R7) will have nothing to map to.
2. **This is the first suite-level contract carrying a Property register** (precedent: `docs/specs/astral-mvp-design.md` §5.10, `D-GP-PBT-1`, 2026-09-09) — no existing
   `docs/specs/*.md` has one (verified). Phase-3 mandatory + back-migration is deferred
   (`pending.md` D11). The register is by choice here, and the gate-8 mapping check is vacuous
   until the app units land — the spec should say so explicitly and carry a `home` column.
3. **ACP-22 is a process bound** over the frozen corpora — checkable only by the decision rows, not
   by a test. ACP-O1 is a dismissal block, not a row.

**Ordering & dependencies:** **U0 → user go-ahead → U1** strictly serial (gate-1 rule). **U1 blocks
U3–U9** (the vocabulary is single-sourced there). **U2 → U5** (R17 hard precondition). **UD-4 → U8**;
**UD-1/2/3 → U4**; **UD-12 → U6**; **UD-9 → U9**. **U4 → E1..E4** (gate-2 rule for code units);
the rename should land first so new code uses the new names. **U5 → A1**. **U9 → R1**. **F1/F2
independent**. Parallel after go-ahead: U2 ∥ U3 ∥ U10; then U4 ∥ U5 ∥ U6 ∥ U7 ∥ U8 (subject to UD
gates). Emerald's E-units run in parallel with the remaining suite-side amendments.

**Artefact classes:** doc-only (no test unit) = U0–U10 in full. Code-bearing = E1–E4, A1, R1, F1,
F2. Nothing in this repo is code-bearing — the proposal's "documentation deliverable only" is true
of this repo and false of the suite (S-12); the cost sits entirely in the app repos.

### 6.3 Additive vs superseding — cost/risk

| | **Additive + floor predicate** (R2, recommended) | **Superseding** (rewrite D-09/D-19 as a single ladder) |
| --- | --- | --- |
| Suite repo | identical (U1–U10) | identical (U1–U10) |
| Emerald vocabulary | 1 D-33 row + rename unit **E1** (38 src / 136 tests / 447 strata lines; +134/75/226 if `aiTier`/`minAiTier` also go) + `docs-generate` + freeze-gate rerun on a copied tree | same rename, **plus** rewriting `aiTiers`/`reviewPolicy` in `contracts.json`, regenerating the 7 canonical views and **91 documents**, and a wave pass over the 50-line pin debt parked in `pending.md` D16 |
| Emerald semantics | **One cell unresolved** (below) | **Removes a pinned, tested legal state** `none + reviewRequired` (`integration-cases.md:29`) → a test must be deleted, and an operator loses the most conservative policy combination |
| Runestone | untouched; cited | **reopened** — frozen post-freeze delta-only, 115 generated documents, 44 catalog tools, `docs-lint --freeze`; its own decision register would need a supersession row |
| What breaks | nothing at runtime; 136 (or 211) test sites re-string; `docs-generate --check` / `docs-lint --freeze` re-run green | the above **plus** `ai-disabled + approvalRequired` becomes unrepresentable; every per-app doc referencing the 4-tier ladder loses its referent |
| Effort delta | 1× | **≈3–5× in Emerald alone**, plus an unbounded Runestone reopening |

**The floor predicate is *not quite* total — one cell must be ruled at gate 2.** *RULED by the user (2026-12-28, §7.7): the document-flow criterion closes the cell in favour of option (a).* A committed fact/relation node is **outside the document flow** → `support-only`, so Emerald's `non-code` tier maps to `support-only` with **no** Emerald semantic reclassification, and the additive path is total. The earlier "proposal = `support-only` / commit = `full`" reading is superseded for non-document-flow nodes (a document-flow write — a doc paragraph, a code line — is `full`). Details below are the pre-ruling analysis.

`emerald.fact.compile`
(and `emerald.attribution.propose`) are `minAiTier: non-code`, `reviewGated: true` (verified in
`strata/canonical/contracts.json` toolCatalog). Emerald's `non-code` permits "LLM fact creation,
cross-linking, attribution proposals … that do not alter visible or compiled code"; the suite's
`support-only` requires writes confined to derived state outside the app's output-artifact set —
and §5's own artifact table puts *"source files, project graph, committed documents/facts"* inside
Emerald's artifact set. Under the suite definition `fact.compile` is an artifact-set write = `full`
while Emerald permits it at `non-code` — Emerald more permissive than the floor, which the floor
predicate forbids. Gate 2 must close the cell by either: **(a)** declaring Emerald's **fact store
derived/rebuildable** (re-derivable by re-running `fact.compile` from source) and keeping
`non-code` → `support-only` — no Emerald semantic change; or **(b)** reclassifying
`fact.compile`/`attribution.propose` to `full` in Emerald (tests + canonical JSON) — the only place
the additive path buys a semantic edit. Recommend **(a)** with an explicit sentence: it also makes
the guide's "Gnosis graph surrounding Astrographer docs" example consistent.

**Secondary correction:** the rename cannot be scoped to the three user-visible names. MINOR-2's
noun discipline bans `aiTier`/`minAiTier`/"preset" for the level ladder, and `minAiTier` alone is
**114 src / 38 test / 192 strata** lines (`aiTier` 20/37/34). Either D-33 includes them (doubling
the rename) or the suite spec **grandfathers `aiTier`/`minAiTier` as Emerald-internal aliases** in a
written drift row. Gate 2 must pick one.

**What could drift:** the five preset names vs the four rung identifiers in per-app docs;
`minLevel` (suite) vs `minAiTier` (Emerald); `fast/mid/heavy` vs Runestone's `routeKey`/
`ModelSelection` (no tier concept) and Gnosis's launch-time identity; the level vocabulary in
Emerald's generated canonical views vs the suite spec after any future edit.

### 6.4 Tracker updates required in this pass / on landing

**Now (this pass, before the pause — AGENTS.md item 2/3):** `docs/pending.md` §SPECULATIVE / IN
GATE row **`S2`** for `UNIFIED-DESIGN-GUIDE-001`, status IN GATE — validity ✓ ∥ critique ✓ →
architecture ✓ PROCEED-WITH-RESHAPES → change analysis ✓; PAUSED for user go-ahead, with the
revisit condition (the UD list); `docs/decisions.md` §SPECULATIVE / IN GATE listing for
`UNIFIED-DESIGN-GUIDE-PROPOSAL-001` (not ACTIVE yet). **Independent of the guide:**
`PROVIDENT-WEBHOST-0.1.0-PUBLICATION` (`decisions.md:45`) is stale — `provident-webhost@0.1.1`
published 2026-12-27T18:52:26Z, dist-tag `latest`, packaging-only, no `strata/L2` contract change
(verified); add a dated amendment recording 0.1.1. Not a `docs/defects.md` row: a suite-repo pin
staleness, not a tool defect.

**On landing (folded into U1's tracker gate):** `pending.md` S2 → RESOLVED/landed row;
`decisions.md` SPECULATIVE listing → retired, ACTIVE gains `UNIFIED-DESIGN-GUIDE-001` and the
`D4-CARVEOUT-SCOPE` amendment; `docs/defects.md` §OPEN + `docs/HANDOFF.md` **Round 7**: GAP-33
(foundation selection-anchor/`contextmenu` primitive — owner `../Provident-Electron`, twin
`../Provident-Node`) and GAP-34 (Emerald review-state MCP-readable absence — owner `../Emerald`);
`docs/next-steps.md` pass record + the `:26` prefix fix.

**The two research drift candidates — ruled:** (1) the `0.1.1` vs `0.1.0` pin is REAL, in scope,
but a decision-row amendment, not a defect row — it matters because §5 citations lean on
`PROVIDENT-WEBHOST-0.1.0-PUBLICATION` for `Provident-Node/strata/L2/**` (authority unchanged).
(2) `Provident-Storeroom` binding citations — **DISMISS**: `docs/specs/` there holds 23 entries
incl. `storeroom-*/`; only 3 paths do not resolve, and the repo documents archived part basenames
as paths-not-identifiers retired as citation targets by its own D-85 item 2.

### 6.5 Landing order (dependency graph)

```
U0  trackers armed (pending S2 + decisions SPECULATIVE + 0.1.1 amendment)   [THIS PASS]
      │
      ▼  ⏸ PAUSE — user go-ahead + UD-1..UD-12 rulings
U1  docs/specs/unified-design-guide.md  (§4 rules + §6 register)
    + UNIFIED-DESIGN-GUIDE-001 + D4-CARVEOUT-SCOPE + matrix §5 + overview §6
    + pending retirement + GAP-33/34 + next-steps:26 fix
      │
      ├──► U2 astrographer resync (R17) ──► U5 astrographer AI amendment ──► A1 shell level gate
      ├──► U3 gnosis amendment                          (do U2∥U3 in one pass)
      ├──► U4 emerald.md amendment (B-3) ──► E1 rename ──► E2 settings UI+record ─┐
      │        ▲ needs UD-1/2/3 + the fact-store ruling                          ├─► E3 staged answer + read tool
      │        └─── (artifact-set ruling)                                          └─► E4 ordering pin
      ├──► U6 zodiac amendment  [UD-12]
      ├──► U7 familiar amendment (P-1 exception TBD; middleman format regardless)
      ├──► U8 horoscope amendment  [UD-4 — reverses :306-309 and :464]
      └──► U9 runestone.md  [UD-9] ──► R1 runestone tier mapping (code, conditional)

Independent, any time:  F1 foundation selection-anchor primitive  [UD-11]
                        F2 foundation no-MCP-path record extension point  [conditional on §6.6 (a)]
```

Critical path: **U0 → go-ahead → U1 → U4 → E1 → E2/E3**, with **U2 → U5 → A1** the other long pole.

### 6.6 Decisions that move the estimate + unverified items

**UD cross-reference (which ones change the price, §5.7 UD-1..UD-12):**
- **UD-2 (Emerald vocabulary alignment)** — the single largest price swing. *Align* ⇒ E1's rename
  unit (38 src / 136 test / 447 strata, or double if `aiTier`/`minAiTier` are included).
  *Zero-touch* ⇒ 0 now but the suite spec carries a documented alias table + accepted drift, and
  ACP-22 then needs a written exemption row.
- **UD-1 (two axes vs one ladder)** — a ladder costs 3–5× Emerald and reopens Runestone; two axes
  is the cheap path.
- **UD-3 (review-action authority joins the carve-out)** — cost-neutral if the answer is option
  (a) (documented `StagedAwaitingApproval` + GUI-only decision). Option (b) (a non-agent MCP
  approval principal class) is a new Emerald authority model — price separately.
- **UD-9 (Runestone contract)** — authoring `runestone.md` is a large suite-side unit (11 L2
  subdivisions, 44 catalog tools) and risks duplicating the frozen corpus; binding by path is ~0.
- **UD-4 (`horoscope_set_todo_agent`)** — blocks U8 and interacts with
  `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` + `FAMILIAR-MCP-SURFACE-PROVISIONAL`.
- **UD-5/6** — trivial either way (spec sentences). **UD-7** — zero engineering cost. **UD-8** —
  config defaults only (except Emerald, which has no provider config at all). **UD-11** — handoff
  = 0 now; mandate = foundation unit of unknown size. **UD-12** — one sentence.

**Verified this pass (closes review items):**
1. **Emerald's tier check precedes argument validation** — `gate.ts` Step 2 runs
   `minAiTier`/`requireAiTier` before Step 3's `args` validation; the exception is
   `rawInput.uiAction`, resolved before the tier check. The pin is a naming + test change.
2. **Emerald exposes no MCP-readable review-state tool** — the review entries are the four
   actions only; state lives in `pane-emerald-review`. So R4's "review state becomes
   MCP-readable" is a **new Emerald code unit (E3)**, not a defects row; until it lands, the review
   pane is a GUI-only feature whose information is not MCP-reachable.
3. **`contextmenu`** — 0 in `src/`, 2 in `tests/`, both test occurrences *comments asserting the
   absence*. The L3 claim holds: nothing constructs a right-click gesture.
4. **Gnosis MF-1 confirmed** — provider/model identity is launch-time; index validation key is
   `format ⊕ epoch ⊕ configured provider/model identity`. U3 is prose-only; no Gnosis code unit.
5. **`docs/specs/astrographer.md` staleness confirmed** — DRAFT 2026-08-31, 35 Incanter mentions,
   0 Gnosis. R17 stands.
6. **Emerald's `PrincipalResolver` is Emerald-internal** — `Provident-Electron/src` contains no
   `aiTier`/`reviewRequired` reference; the rename stays inside Emerald (src + tests + strata).
7. **`provident-webhost@0.1.1`** published 2026-12-27T18:52Z, dist-tag `latest`, packaging-only;
   exports gained `default`/`main`/`runExecutable`.
8. **No suite spec carries a Property register** — U1 would be the first.
9. **`docs/specs/incanter.md` is still in `docs/specs/` as a DRAFT** though `GNOSIS-ENGINE` says its
   spec is archived — an outstanding tracker-vs-tree divergence the R17 resync will expose.

**Still unverified / carried forward:**
- **(a) The record home for a downstream app's no-MCP-path store — the biggest remaining cost
  lever.** `capabilities.settings[]` says the host pins no value store ("the control and its
  handler are the module's"), while the no-MCP-path record is host-owned
  `src/main/operator-settings` (D-18). Whether a downstream module can obtain a no-MCP-path store
  today is **not established**. If it cannot, R5 needs a **foundation extension point** (F2) —
  reopening the Provident-Electron corpus.
- `Provident-Node/strata/L2/realm-runtime` (`AdminRoutePanelPort`, D-40) and `shared-contracts`
  refusals — cited, not opened here.
- Augur Console details beyond §1–§2 of `../Augur/docs/specs/augur-console.md`.
- Runestone's `fallbackRouteKey` refusal, provider kinds and vault-alias mechanics — cited through
  the research note; `strata/L2/model-provider/**` only listed, not read.
- Attribution of "Luna/Terra/Sol"; the model identity behind "Fable".
- Whether Emerald's `docs-lint`/`docs-generate` can run from the space-path repo at all (the
  2026-12-27 pass ran them on a copy) — affects E1's verification story.

### 6.7 Residual risk to the existing suite

1. **`integration-matrix.md` §5's absolute rule** ("a feature reachable only through the GUI … is
   a D4 violation") contradicts the amended `D4-CARVEOUT-SCOPE` and the `ai-disabled`/
   `non-generative-only` lockout unless §5 is qualified **in the same pass**. `decisions.md:28`'s
   closing sentence "Everything else is MCP-exposed" is replaced by the amendment — every spec
   quoting it must not be left with the old reading.
2. **`horoscope_set_todo_agent` (UD-4) is a two-site reversal** (`:306-309` the agent-opt-in sentence and `:464` the tool row; `:172` is the unrelated layout-configuration sentence) and
   collides with `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` and `FAMILIAR-MCP-SURFACE-PROVISIONAL`. Land
   U7 and U8 with a mutual citation, not one-sided.
3. **R17 / astrographer.md** — amending §4.3 in place entrenches a superseded engine contract;
   §4.3.4/§4.3.5 (provenance, multi-hop traversal) sit on the Incanter framing and must be carried
   forward. The still-present `docs/specs/incanter.md` makes it easy to leave two contradicting
   engine contracts live.
4. **`emerald_*` vs `emerald.*`** — fixing §4.5's provisional table (14 sites) is cheap; the risk
   is a half-fix (suite spec's §6 rows and MCP tables must use `emerald.*` everywhere).
5. **`MCP-SURFACE-DEFERRED` (pending #2)** — pinning "present-and-refused, never delisted from
   `tools/list`" locks part of the per-tool MCP surface at the architecture level; the spec should
   cite the pin as the convention #2 now carries.
6. **Defect rows this would reopen or strand:** **GAP-28** (Emerald has no `docs/` tree — E1..E4
   will land contracts into a repo with no mandated home; sequence the `docs/` shell first);
   **GAP-19** (property/invariant register per shipped unit — U1 creates the first suite-repo
   register); **GAP-15/D11** (PBT Phase-3 deferred — the register lands without an in-repo test
   layer); **D16** (Emerald `^0.5.0`→`^0.6.0` pin debt, next free id D-33 — the guide's D-33 lands
   on the same id the pending pin ruling waits for; the two must be ordered, one row or two).
7. **D12/D13-class corpus hygiene** — the guide's spec will *cite* `Provident-Node/strata/L2/**` and
   `Runestone/strata/L2/model-provider/**` as authority while the suite repo's own two specs
   (`astrographer.md`, `emerald.md`) are stale against their tool repos. Until U2 and U4 land, the
   suite repo cites authorities that contradict its own contracts.

**Net change-analysis verdict: PROCEED-WITH-RESHAPES**, conditional on (i) the
fact-store/artifact-set cell being ruled, (ii) the `aiTier`/`minAiTier` alias decision, (iii) the
no-MCP-path record-home answer (§6.6 (a)), and (iv) the UD-1/2/3/4/9/11/12 rulings. Cost at gate 2
is **one prose unit**; the deferred obligation is **7 code-bearing units across four repos** (Emerald, Astrographer, Runestone, Provident-Electron),
of which Emerald's four and the foundation's one are the long poles.

---

## 7. Consolidated verdict, MUST-reshapes, and merged candidate-property set

### 7.1 Gate status (as of 2026-12-28)

| Gate-1 step | Result | Where |
| --- | --- | --- |
| Intake research | ✓ — prior art, gaps GAP-UDG-1..12, risks R1–R9 | `docs/research/2026-12-28-unified-design-guide-prior-art.md` |
| Validity review | ✓ — **PROCEED-WITH-RESHAPES**; L0-V1..V15 | §3 |
| Critique review | ✓ — B-1..B-3, S-1..S-14, MINOR-1..4 | §4 |
| Architecture review | ✓ — **PROCEED-WITH-RESHAPES**; R1..R18, amendment matrix, decision-row draft, ACP-01..ACP-22 | §5 |
| Change analysis | ✓ — **PROCEED-WITH-RESHAPES**; U0–U10 + E1–E4/A1/R1/F1/F2 | §6 |
| **Pause for user go-ahead** | ⏸ PAUSED → **GO-AHEAD GIVEN (§7.8, 2026-12-28)** | this section |

### 7.2 Consolidated verdict

**PROCEED-WITH-RESHAPES.** The guide is a good and feasible suite-level directive: Part 1 is
substantively true of the Provident foundation as built, parts 2–4 are implementable with named
reshapes, and it duplicates no existing decision. It does **not** work as written: the five AI
levels collapse two axes Emerald already pins as independent; "Support Only" and "approval
required" are undecidable without an output-artifact definition and an MCP-approval answer; the
model-tier vocabulary has no contract home and no D2-local default; the no-chatbox rule collides
with Familiar's pinned conversation surface; and the guide's own examples ("Gnosis graph buildout",
"Emerald code") fail inspection as written. None of these is fatal — each has a concrete reshape,
set out as **R1..R18** in §5.2. Only a passing review PLUS the user's go-ahead may proceed to the
gate-2 spec (`docs/specs/unified-design-guide.md`) and the decision rows.

### 7.3 The reshape set at a glance (must be folded in before gate 2 lands)

| ID | Sev | One-line |
| --- | --- | --- |
| R1 | BLOCKER | Two axes — ordered AI capability level (`ai-disabled < non-generative-only < support-only < full`) × independent `approvalRequired`; the user's five names are the preset menu. |
| R2 | BLOCKER | Emerald landing is additive (D-09/D-19 stand; floor predicate); identifier alignment is one Emerald D-33 row. |
| R3 | BLOCKER | Author `docs/specs/emerald.md`'s AI-tooling + review contract (B-3) or cite `Emerald/strata/L2/ai-tooling/` by path; fix the `emerald_*` vs `emerald.*` drift. |
| R4 | BLOCKER | Review-action authority is GUI-only and joins `D4-CARVEOUT-SCOPE`; an MCP-origin gated call answers `StagedAwaitingApproval`. |
| R5 | STRUCTURAL | Home/owner/precedence/default: operator-owned, admin-gated, audited, per-app; no-MCP-path record; fresh install `ai-disabled` + `approvalRequired: false`. |
| R6 | STRUCTURAL | The level-change transition table with the settle-before-answer barrier; no background repair writer. |
| R7 | STRUCTURAL | Canonical refusal `AiLevelDenied` — one name, present-and-refused, ordering before argument inspection. |
| R8 | STRUCTURAL | Output-artifact boundary — per-app declared sets; proposal = `support-only` / commit = `full`; `zodiac_enrich` = `support-only`. |
| R9 | STRUCTURAL | Approval family + shared minimum; `approve \| revise \| reject` (retry = a new request); no self-approval; expiry; bounded queue; audit. |
| R10 | STRUCTURAL | Settle `horoscope_set_todo_agent` vs Familiar's GUI-only agent-execution authorization (UD-4). |
| R11 | STRUCTURAL | Model tiers: `fast < mid < heavy`, `tierDefault`/`tierFloor`/`tierCeiling`, fail-closed `ModelTierUnavailable`, local default every tier. |
| R12 | STRUCTURAL | The `D4-CARVEOUT-SCOPE` additions (AI config + review-action authority + provider credentials); D4 narrowed for AI features, never for the rest. |
| R13 | STRUCTURAL | Gnosis scoping: levels govern *whether* via a closed `ragQuery`/`ragStream` parameter set at the shell; tiers govern *which* for the shell's own calls; embedding identity is launch-time. |
| R14 | STRUCTURAL | Part 1 pinned: two buses named; "cascade" = the three foundation primitives + a net-new depth bound. |
| R15 | STRUCTURAL | App-classity registry + admin-console definition; cite Augur Console by `../Augur/...` path; fix the `Augur — GAP-27` bullet in `docs/next-steps.md`. |
| R16 | STRUCTURAL | Part 4: P-1/P-2/P-3 predicates; carve-outs (Familiar — TBD; Mystery parked; none for Runestone); theming boundary. |
| R17 | STRUCTURAL | Do not write the AI amendment onto the stale `astrographer.md` (Incanter, 0 Gnosis mentions) — resync first. |
| R18 | MINOR | Housekeeping: missing specs (runestone/mystery/augur-console), naming drift, the `Augur — GAP-27` bullet in `docs/next-steps.md`, MINOR-1/2/3, defects row for the missing context-input primitive. |

### 7.4 Candidate properties — merged set

The merged, deduplicated set is **ACP-01..ACP-22 + ACP-O1** (§5.6), consolidating the validity
CP-01..CP-20 and critique CP-1..CP-20 (each ACP row names the superseded IDs). Gate 2 folds every
row into the spec's §6 fail-state table as the Property register (IM/SM/TP, provenance,
violation-attempt hint, checkable-status, a `home` column, never duplicating an `FS-n`); an unmapped
candidate is a gate-2 finding (GW-PBT-R1/R2/R12).

### 7.5 Landing summary

- **Now (this pass, before the pause):** arm the trackers — `docs/pending.md` S2 in-gate row;
  `docs/decisions.md` §SPECULATIVE / IN GATE listing; amend the stale `PROVIDENT-WEBHOST-0.1.0-PUBLICATION`
  row (0.1.1 published 2026-12-27, packaging-only) — all done in this pass.
- **On go-ahead, gate 2:** ONE suite-repo prose unit (`docs/specs/unified-design-guide.md` + the
  `UNIFIED-DESIGN-GUIDE-001` ACTIVE row + the `D4-CARVEOUT-SCOPE` amendment + the matrix/overview
  pointers + the tracker retirements + the two defects/HANDOFF rows + the the `Augur — GAP-27` bullet in `docs/next-steps.md` fix).
- **Deferred per-app scope units (prose):** U2–U9 (`astrographer`, `gnosis`, `emerald`, `zodiac`,
  `familiar`, `horoscope`, optionally `runestone`).
- **Deferred code-bearing units (TDD, full gate cycle in each owning repo):** Emerald E1–E4,
  Astrographer A1, cond. Runestone R1, cond. foundation F1/F2. Cost estimate at gate 2: one prose
  unit; the long poles are Emerald and the foundation selection-anchor primitive (a handoff).

### 7.6 User decisions required before go-ahead — **ALL RULED 2026-12-28 (§7.8)**

1. **Two axes, not one ladder (R1).** Accept the two-axis shape + the five-name preset menu — or
   supersede Emerald D-09/D-19 and accept that "AI Disabled + every MCP-origin edit reviewed"
   becomes unrepresentable. *(Recommend: two axes.)*
2. **Emerald vocabulary alignment (R2).** Rename `non-code`→`support-only`,
   `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied` in Emerald (one D-33 row +
   `docs-generate`), plus the `aiTier`/`minAiTier` alias question — or the zero-touch variant with a
   documented drift. *(Recommend: align.)*
3. **Review-action authority joins the D4 carve-out (R4).** Confirm the approve/revise/reject
   decision stays GUI-only, review state is MCP-readable, and an MCP-origin gated call answers
   `StagedAwaitingApproval`. *(Alternative: a non-agent MCP approval principal — larger change.)*
4. **`horoscope_set_todo_agent` (R10).** Make agent-execution authorization GUI-only on both
   surfaces (reverses the pinned Horoscope agent-opt-in sentence at `:306-309` and the `:464` tool row), or make Familiar's
   carve-out MCP-exposed instead.
5. **Fresh-install default level (ACP-21).** `ai-disabled` *(recommend, fail-closed)* or
   `non-generative-only`.
6. **Is the level's audit view inside the GUI-only carve-out?** *(Recommend yes.)*
7. **Provider set for the default table (MINOR-3).** Confirm Anthropic Haiku/Sonnet/Opus, OpenAI
   and Google each get a fast/mid/heavy default, DeepSeek and Moonshot included, **"Fable" dropped**,
   and **whose models "Luna/Terra/Sol" are** (unattributable from repo evidence).
8. **A local default for every tier (D2).** Confirm no tier may ship with a cloud-only default.
9. **Runestone has no suite contract.** Author `docs/specs/runestone.md` (UD-9) or bind the guide to
   Runestone only once its contract exists.
10. **Augur Console.** Cite `../Augur/docs/specs/augur-console.md` by path *(recommend)* or lift an
    admin-console spec into this repo.
11. **The missing selection-anchored context-input primitive** (`contextmenu`, 0 occurrences in the
    foundation). File it as a foundation handoff/defect *(recommend)* or mandate it as a capability.
12. **Zodiac's artifact-set reading.** Confirm pre-graph, embeddings and enrichments are
    derived/rebuildable → `zodiac_enrich` is `support-only` under its D2 cost budget.

Plus the two gate-2 ruling items from the change analysis: the **Emerald fact-store /
artifact-set cell** (§6.3 — recommend (a) declaring it derived) and the **`aiTier`/`minAiTier`
alias** decision (§6.3).

### 7.7 User clarification received during the pause (2026-12-28) — the document-flow criterion

**Verbatim (also in `unified-design-guide-proposal.md` §3.1):**

> For clarification: The difference between a 'full' vs. a 'support' option in
> Gnosis-stored data is whether the altered node/edge is part of a document
> flow. A node that is not part of the document flow (ex. entity extraction and
> interlinking) defaults to being a support function, and one that is part of
> the document flow (ex. Astrographer doc paragraph, Emerald code line) requires
> full permission (with or without approval)

**Operational reading for gate 2 (the definition the spec must carry):**

> **Document-flow criterion.** The `support-only` / `full` boundary is **whether
> the written node/edge is part of the document flow**.
> - **Outside the document flow** (entity extraction, interlinking, fact/relation
>   graph writes, embeddings, derived state) → the write **defaults to a support
>   function** (`support-only`).
> - **Inside the document flow** (an Astrographer document paragraph, an Emerald
>   code line) → the write **requires `full`** — with or without
>   `approvalRequired` (the approval flag remains the orthogonal axis).
> Each app declares **what its document flow is**; a per-tool `minLevel` may be
> stricter than the floor.

**Contract home of "document flow" (existing vocabulary, not net-new):**
`docs/specs/gnosis.md` §4.2.2 — the **structural edge kinds** `doc-head`,
`next-section`, `doc-end`, `doc-child` carry a document's entry, linear reading
order, terminal sentinel and containment; they are distinct from the
`reference`→`fact` graph (§4.2.4/§4.2.6) and the `relation` (triple) edges
(§4.2.7.2), with node kinds `content` / `fact` / `reference` (§4.2.1).
`Astrographer/docs/pending.md:355` already records the "DERIVED-DOC-FLOW" design
(store-authoritative `doc-head`/`next-section`/`doc-end`/`doc-child` edges,
mapped by traversal to family child-anchor order). So the criterion is checkable
against an existing edge-kind taxonomy: **document flow = `content` nodes +
`doc-head`/`next-section`/`doc-end`/`doc-child` structure edges**; outside =
`fact` nodes, `relation` edges, the reference edges, embeddings and derived
indexes.

**What it resolves:**

| Affected row | Disposition |
| --- | --- |
| **L0-V2** / **S-4** (Support Only undecidable; examples fail) | **RESOLVED** — the criterion replaces the undefined "output artifact". |
| **R8** (output-artifact boundary) | **RULED** — document-flow criterion; per-app declaration = "what is its document flow". |
| **ACP-20** / **CP-17** (candidate property) | **RULED** — restated in document-flow terms; the IM row stands with the new predicate. |
| Emerald fact-store cell (§6.3) | **CLOSED in favour of option (a):** committed fact/relation nodes are outside the document flow → `support-only`; Emerald's `non-code` maps to `support-only` **with no Emerald semantic edit**; the additive path is **total**. |
| Gnosis doc→graph buildout (the guide's own example) | **Confirmed as written** — entity extraction/interlinking is outside the document flow → `support-only`. The pre-ruling "proposal = support-only / commit = full" split is **dropped** for non-document-flow nodes. |
| `zodiac_enrich` (§5.1 A.6) | **Support-only** — pre-graph enrichment is outside the document flow. |
| Emerald code/comment **proposals** | **Unchanged** — code lines are the document flow; Emerald's `full` classification is at the floor. |
| Astrographer document writes | **`full`** — doc paragraphs are the document flow. |

**Boundary questions still open (to confirm at gate 2, not blockers):**

1. **A reference node written *into* a document body** (`link`/`embed`/`crosslink`
   — a wiki link inserted in a paragraph) — interlinking (support) or
   document-flow (full)? The clarification names interlinking as support, but a
   link inserted into a paragraph edits document text. Proposed default:
   *the write is classified by what it authors* — inserting a reference node into
   a document's flow is a document-flow write (`full`); *resolving/re-syncing*
   reference edges and cross-links is interlinking (`support-only`).
2. **Document metadata and structure** — title/tags/author properties and
   re-ordering (`doc-head`/`next-section`/`doc-child`) edits: document flow?
   Proposed default: **yes** — they are the document's own content/structure.
3. **Non-Gnosis apps** — apply the same criterion per app (each declares its
   "document flow": e.g. Runestone ecosystem graph / run records, Emerald source
   files, Horoscope dashboard definitions, Familiar facts table vs task list)?
   The clarification says "in Gnosis-stored data"; the proposal is to generalize
   the criterion to every AI-bearing app's own declared flow.

**Still open from §7.6 (unchanged by this clarification):** UD-1 (two axes), UD-2
(Emerald vocabulary alignment + `aiTier`/`minAiTier` alias), UD-3 (review-action
authority carve-out), UD-4 (`horoscope_set_todo_agent`), UD-5 (fresh-install
default), UD-6 (audit view in carve-out), UD-7 (provider set / "Luna-Terra-Sol"),
UD-8 (local default per tier), UD-9 (Runestone contract), UD-10 (Augur Console
cite-by-path), UD-11 (context-input primitive handoff), UD-12 (Zodiac artifact
set — now answered by the document-flow criterion: derived/pre-graph = support).

---

### 7.8 User rulings on §7.6 + new directions (2026-12-28) — GO-AHEAD GIVEN

**Rulings (verbatim in `unified-design-guide-proposal.md` §3.2):** UD-1 **two axes**; UD-2 **align**
Emerald vocabulary (`non-code`→`support-only`, `reviewRequired`→`approvalRequired`,
`AiTierDenied`→`AiLevelDenied`; `aiTier`/`minAiTier` **grandfathered** aliases); UD-3
**carve-out** (review state readable over MCP, decision GUI-only, MCP-origin gated call answers
`StagedAwaitingApproval`); UD-4 **take the recommendation** (agent-execution authorization becomes
GUI-only on both surfaces; Horoscope's tool splits into read + set); UD-5 **`ai-disabled`** fresh
install; UD-6 **yes** (audit view in the carve-out); UD-7 provider table (below); UD-8 local
defaults (below); UD-9 **author `docs/specs/runestone.md`**; UD-10 **cite by path**
(`../Augur/docs/specs/augur-console.md`, auxiliary to the existing Augur spec); UD-11 **handoff**
(selection-anchor/`contextmenu` primitive); UD-12 **yes** (`zodiac_enrich` = `support-only`);
gate-2 rulings **yes to both** (Emerald fact store declared derived/rebuildable → `non-code` maps
to `support-only` with no Emerald semantic edit; `aiTier`/`minAiTier` grandfathered); the three
boundary defaults adopted (reference node authored into a document body = document-flow write;
document metadata/structure edits = document flow; the document-flow criterion generalizes to
every AI-bearing app's own declared flow).

**New direction 1 — fresh-install setup flow (verbatim):**
> Plan a fresh-install setup flow that populates the config and prompts for user decision.
> AI-disabled resolves config and exits, permissive settings proceed to request provider details

**New direction 2 — provider defaults (verbatim):**
> Provider default table: Anthropic Haiku/Sonnet/Opus, OpenAI uses Luna/Terra/Sol/Astra since 5.6/6,
> Google currently uses Gemini 4 Carbon/Argon/Neon

**New direction 3 — local defaults (verbatim):**
> A local default for every tier (no cloud-only tier default)? Expect local for embedding/decision -
> consumer local hardware won't support the models expected above fast tier

**New candidate properties the gate-2 spec must fold in (setup flow + local-default revision):**

| ID | Claim | Provenance | Tag | Net-new |
| --- | --- | --- | --- | --- |
| **ACP-23** | A fresh install runs a **setup flow** that populates the app's AI settings record and prompts the operator for a level decision; the flow is the only path that seeds a non-default level. | §3.2 direction 1; §7.8 | SM | net-new |
| **ACP-24** | If the operator selects `ai-disabled` in the setup flow, the flow **resolves the config and exits** — no provider details are requested; the recorded state is `ai-disabled` + `approvalRequired: false` + every other default. | §3.2 direction 1 (verbatim) | SM | net-new |
| **ACP-25** | If the operator selects a permissive level (any level above `ai-disabled`), the flow **proceeds to request provider details** (provider kind, endpoint, credential alias, tier→model mapping) and does not resolve that level until a provider for the selected tiers is configured or the operator explicitly accepts the refusal (`ModelTierUnavailable` at call time). | §3.2 direction 1 (verbatim) | SM/IM | net-new |
| **ACP-26** | The setup flow is operator-owned, admin-gated, **audited**, and **GUI-only** (never settable through MCP) — the same carve-out as the level itself. | §3.2; UD-6; ACP-10 | IM | net-new |
| **ACP-27** | The setup flow runs only on a fresh install / unconfigured record; it never silently changes an existing configured level, and re-running it is an explicit operator act. | §3.2 direction 1 ("fresh-install") | IM/TP | net-new |
| **ACP-28** | Embedding/decision (non-generative) AI is local by default in every app; generative tiers default to a local provider only where the deployment's hardware supports it, and above the fast tier require explicit operator opt-in to a hosted provider. | §3.2 direction 3 (verbatim) | IM | net-new (supersedes the pre-ruling "local default for every tier" wording, ACP-14) |

**Open items carried to gate 2 — RESOLVED by the Ultra ruling (§7.10):** the OpenAI four-names-for-three-tiers slot (now fast=Luna, mid=Terra, heavy=Sol, **ultra=Astra**); the DeepSeek/Moonshot naming (now the **open-weight collective** filling the three primary designations). Still open after §7.10: **Google's `ultra` designation unnamed**; **the open-weight collective's `ultra` designation not designated**.

**Gate-1 is COMPLETE with the go-ahead given. Gate 2 is now open: the single suite-repo prose unit
`docs/specs/unified-design-guide.md` (SpecWriter), then the read-only reviewer loop to EMPTY, then
doc-review (gate 8) and the tracker gate (decision rows + `D4-CARVEOUT-SCOPE` amendment + matrix §5
+ overview §6 + pending retirement + GAP-33/34 + `next-steps`).**

---

### 7.9 Boundary-default confirmation (user, 2026-12-28)

The user adopted the three proposed boundary defaults ("Take recommended on above"):
(1) a reference node written **into a document body** is a **document-flow write** (`full`) —
classify by what is authored; resolving/re-syncing existing reference edges and cross-links is
interlinking (`support-only`); (2) **document metadata and structure** (title/tags/author;
`doc-head`/`next-section`/`doc-child` re-ordering) are **document flow**; (3) the document-flow
criterion **generalizes to every AI-bearing app**, each declaring its own flow. Recorded in
`unified-design-guide-proposal.md` §3.3 and folded into the gate-2 spec
(`docs/specs/unified-design-guide.md` §4.2.1.1, §4.2.2).

---

### 7.10 Ultra-tier ruling and the open-weight collective (user, 2026-12-28 — post-landing amendment)

**Verbatim (`unified-design-guide-proposal.md` §3.4):**

> Place Astra/Fable into a special 'Ultra' tier - while they would presumably be
> perfectly capable in the 'heavy' role and the user should have the quick
> ability to 'promote' a heavy task to that level, leveraging the capability
> difference between Opus/Fable or Sol/Astra is not a current design
> consideration and it is likely the SotA will have moved on by the time
> implementation has progressed that far. For the non-Claude/Google/ChatGPT
> models the current plan is to view the open-weight community as a collective -
> few of the smaller labs have enough different models to fill all three
> designations.

**What changed in the contract of record (`docs/specs/unified-design-guide.md` §4.3):**

| Change | Where |
| --- | --- |
| Tier vocabulary is **`fast < mid < heavy < ultra`**; `ultra` is a **special promotion tier**, not a design axis; `tierCeiling` absent = `ultra` (operator may cap lower). | §4.3.1 (UDG-M1), §1.1 vocabulary table |
| **New rule UDG-M10 — promote to Ultra:** the user may promote a `heavy` task to `ultra` per call with a quick, explicit, recorded action, bounded by `[tierFloor, tierCeiling]`; never automatic; never changes authority; **no task classification, routing, evaluation or default may depend on the heavy-vs-ultra capability difference** (Opus/Fable, Sol/Astra). Refusal `ModelTierUnavailable` reason `tier-not-permitted`. | §4.3.2 (UDG-M10), UDG-M5 reason union |
| **Provider table** (still config, not contract): Anthropic Haiku / Sonnet / Opus / **Fable (ultra)**; OpenAI Luna / Terra / Sol / **Astra (ultra)**; Google Gemini 4 Carbon / Argon / Neon (ultra unnamed — open); **open-weight collective** (DeepSeek, Moonshot, other open-weight labs as one collective filling the three primary designations — DS Flash Low / DS Flash High / Kimi per the guide's examples; ultra not designated — open). | §4.3.3 (UDG-M3) |
| **"Fable" is no longer dropped** — it is the Anthropic `ultra` model; the guide's "don't burn Fable tokens" now reads as "don't default to `ultra`". | §4.3.3, §6.3 note |
| **New candidate property ACP-29 → register row UDR-29** (the promotion rule, `intent/parked`); the register grows **28 → 29 rows** (18 parked / 2 part-parked / 9 deterministic-checkable). | §6.2 UDR-29, §6.4 notes |
| Open items: **Google's `ultra` designation unnamed**; **the open-weight collective's `ultra` designation not designated**; Ultra's scope is exactly the ruling (no routing/evaluation). | §7.1 |
| Decision row (§5.4.1 FINAL) and `docs/decisions.md` `UNIFIED-DESIGN-GUIDE-001` updated identically (tier sentence + source cell). | §5.4.1; `docs/decisions.md` |

**Supersedes (pre-ruling text kept as history):** §5.1 C.1 (`fast < mid < heavy`); §5.1 C.2's
provider table and its "Fable dropped / Astra carried open with no tier home" bullets; §5.1 C.3
(the `tierCeiling` **absent = `heavy`** default); §5.1 C.4 (the `ModelTierUnavailable` reason
union without `tier-not-permitted`); §5.2 R11 (`fast < mid < heavy`); §7.3 R11; §5.5 item 11;
§7.8's "open items carried to gate 2" (the OpenAI four-names-for-three-tiers question — resolved
by the Ultra tier); and any other pre-ruling tier statement in §5.1/§5.2 that the spec §4.3 now
writes differently.

**Ruling vs supervisor design choices (labelled in the spec; confirm at the next gate):** the
ruling fixes the `ultra` tier, Fable/Astra in it, the quick promotion, the non-dependence on the
heavy-vs-ultra capability difference, and the open-weight collective. Under it the supervisor
derived: `tierCeiling` absent = `ultra` (was `heavy`); the `ModelTierUnavailable` reason
`tier-not-permitted`; `ValidationError {field:'tierCeiling'}` for out-of-order bounds; the
call-record + audit-ring record for a promotion (UDG-L13 extended); the tier request being
available on both surfaces within the bounds; and writing the ruling's "not a *current* design
consideration" as a standing prohibition (reopening it is a decision, not drift).

**Not changed:** the local-default rule (UDG-M4 — `ultra`'s designated models are hosted, so the
hosted opt-in applies), a tier never changing authority (UDG-M6), fail-closed
`ModelTierUnavailable` (UDG-M5), and the Gnosis scoping (UDG-M9).

---

### 7.11 Provider-slate correction and the pricing sanity check (user, 2026-12-28 — post-landing amendment)

**Verbatim (`unified-design-guide-proposal.md` §3.5):**

> Google does not release an Ultra-tier model currently. Its current-gen model
> slate is Hydrogen, Helium (both priced in the mid-weight range ($1.50/1M) as
> compared to OpenAI/Anthropic) and Carbon ($4.00) and Neon ($3.00), which rate
> in the heavy category. The older Gemini 3.X Flash series will need to fill in
> for the Fast tier. If possible, add a lookup when selecting a model to check
> the API pricing rate and provide a warning if it is out-of-line with the
> 'expected' pricing for that tier (fast = <$0.50, mid = <$2.00, heavy <$5.00,
> ultra N/A)
> Similarly, there are currently no open-weight models that benchmark in the
> 'ultra' tier

**What changed in the contract of record (`docs/specs/unified-design-guide.md` §4.3):**

| Change | Where |
| --- | --- |
| **Google slate (revised):** `fast` = **Gemini 3.X Flash** (the older Flash series fills the fast tier); `mid` = **Hydrogen**, **Helium** (~$1.50/1M); `heavy` = **Carbon** ($4.00/1M), **Neon** ($3.00/1M); **`ultra` = none** (Google does not release an Ultra-tier model currently). Supersedes the earlier "Gemini 4 Carbon/Argon/Neon" mapping (Argon is not in the supplied slate). | §4.3.3 (UDG-M3) |
| **Open-weight collective's `ultra` = none currently** (no open-weight model benchmarks in ultra) — the collective still fills fast/mid/heavy (DS Flash Low / DS Flash High / Kimi per the guide's examples). | §4.3.3 |
| **New SHOULD rule UDG-M11 — pricing sanity warning at model selection:** where a provider exposes a machine-readable price, look up the selected model's quoted API price (**per 1M tokens, input rate**) at model selection and surface a **non-blocking warning** when it is out of line with the tier's expected band — **fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A**. Warning only, never a refusal; best-effort (no network / no quote / unparseable ⇒ no warning); local models never warned; operator may disable; telemetry-free; model-selection-time only (no re-pricing, no tier/ceiling change). Identifier **`ModelPricingOutOfBand {tier, model, pricePerMillion, band}`** (a warning, not a refusal — §6.1). | §4.3.3 (UDG-M11), §6.1 |
| **New candidate property ACP-30 → register row UDR-30** (`intent/parked`); register grows **29 → 30 rows** (19 parked / 2 part-parked / 9 deterministic-checkable); counts updated in §4 intro, §6, §6.2, §6.4. | §6.2 UDR-30, §6.4 |
| **§7.1 open items rewritten:** Google `ultra` and collective `ultra` are **resolved (none currently)**; the remaining open items are the supervisor design choices under the Ultra ruling (confirm or correct) and the pricing-band basis (read as the quoted **input** rate per 1M tokens — confirm). | §7.1 |
| Decision row (§5.4.1 FINAL) and `docs/decisions.md` `UNIFIED-DESIGN-GUIDE-001` updated identically (provider sentence + `ModelPricingOutOfBand` + source cell). | §5.4.1; `docs/decisions.md` |

**Supersedes (pre-ruling text kept as history):** §5.1 C.2's provider table row for Google
(`Carbon`/`Argon`/`Neon`) and its "Google's `ultra` designation is unnamed — open item" and
"the collective's `ultra` is not designated — open item" bullets; §7.10's Google/collective
`ultra` bullets (`unnamed — open` / `not designated — open`); §7.1's open items 1–2 (as they then
stood); any review text naming `Argon` as a Google model.

**Ruling vs supervisor design choice:** the ruling fixes the Google slate and prices, the
no-open-weight-ultra fact, the lookup-and-warn idea and the four bands. The supervisor derived:
the warning identifier `ModelPricingOutOfBand`, "input rate per 1M tokens" as the compared quote,
the lookup being best-effort/disableable/telemetry-free/model-selection-time-only, and the
"warning, never a refusal" form — labelled in the spec.

---

### 7.12 The middleman presentation layer (user, 2026-12-28 — post-landing amendment)

**Verbatim (`unified-design-guide-proposal.md` §3.6):**

> Additional design thinking on the standard user interface to replace the
> chat-log conversation:
> The user is not (by default, may have debug access) given direct view access
> to the conversation log, primary model output, or chain-of-thought reasoning.
> Instead, the user interface is managed by a 'middleman' (defaulting to the
> fast model) that reads the main model's output/reasoning/actions , organizes
> it into a per-session mini-wiki (referenceable by the main model or
> sub-agents), and builds the presentation layer as a running summary of
> current state, assumptions, open questions, goals/TODOs, etc. that is
> interactable by the user

**What changed in the contract of record (`docs/specs/unified-design-guide.md` §4.7):**

| Change | Where |
| --- | --- |
| **New section §4.7 "The middleman presentation layer"** with five rules: **UDG-C8** default non-exposure + the operator-gated, GUI-only, audited, off-by-default **debug view**; **UDG-C9** the **middleman** (default `fast` tier, a `support-only` function, never `full`; reads the main model's output, reasoning and actions; never changes authority); **UDG-C10** the **per-session mini-wiki** (local, session-scoped, referenceable by the main model or sub-agents, not document flow); **UDG-C11** the **running summary** (current state, assumptions, open questions, goals/TODOs; interactable by the user; visible to the middleman and the main model; rendered as pane/stage output into declared nodes; the default UI in place of a chat log); **UDG-C12** **no AI-only surface** (below `support-only` the middleman does not run; the app degrades to the last committed summary or pre-authored panes). | §4.7 (UDG-C8..C12) |
| **Vocabulary** gains: presentation layer / running summary, middleman, mini-wiki, conversation log · primary model output · reasoning · debug view. | §1.1 |
| **`D4-CARVEOUT-SCOPE` addition:** the **debug view** joins group 1 (AI tooling configuration) — operator-gated, off by default, audited (UDG-C8). | §4.2.8; `docs/decisions.md` D4 row (identical to §5.4.2) |
| **New candidate properties ACP-31..ACP-35 → register rows UDR-31..UDR-35** (`intent/parked`); the register is **35 rows** (24 parked / 2 part-parked / 9 deterministic-checkable); counts updated in §4 intro, §6, §6.2, §6.4. | §6.2, §6.4 |
| Decision row (§5.4.1 FINAL) and `docs/decisions.md` `UNIFIED-DESIGN-GUIDE-001` gain **Part 5 (the middleman presentation layer)**, the debug-view carve-out, and the source-cell note. | §5.4.1; `docs/decisions.md` |
| §7.1 open items gain the middleman's **supervisor design choices** (confirm or correct) and the **Familiar** question. | §7.1 |

**Supervisor design choices under the ruling (not stated in it — confirm or correct):** the
`support-only` classification of the middleman's writes (and `never full`); `tierDefault: fast` as
a spec-level component default; the debug view's operator-gated / GUI-only / audited /
off-by-default form (the ruling says only "may have debug access"); the mini-wiki's session
lifetime and local store; the middleman's call record (tier + role); the "no AI-only surface"
degradation rule; and the **open question for Familiar** — its pinned conversation surface is
carved out (§4.4.1), so the Familiar amendment (U7) must settle whether its chat GUI remains the
primary surface or becomes a middleman-presented running summary.

**Not changed:** the no-context-chatbox predicates P-1..P-3 and the carve-outs (§4.4), the AI
level and approval model (§4.2), the tier model (§4.3), the setup flow (§4.6). The middleman is
**not** a new AI-tooling level or a new tier — it is a component of the presentation layer.

---

### 7.13 Middleman level-gate correction (user, 2026-12-28)

**Verbatim (`unified-design-guide-proposal.md` §3.6):**

> Note that the middleman only working at Support-only or higher tiers is irrelevant
> because the LLM tools it is middlemanning *for* would inherently be support-only
> too

**What changed in the contract of record (`docs/specs/unified-design-guide.md` §4.7):**

| Change | Where |
| --- | --- |
| **UDG-C9** — **the middleman works at `support-only` or higher**: the same floor as the LLM tools it presents (they are inherently `support-only` or above), so it adds **no extra level requirement of its own**; its writes remain a `support-only` classification (session/derived state, never `full`); refusal = `AiLevelDenied` (the same refusal that denies the tools it presents) + `ModelTierUnavailable`. *(First written as "no separate AI-level gate"; the user clarified "* support-only or higher" — see the follow-up below.)* | §4.7 (UDG-C9) |
| **UDG-C12** — restated as the app-side consequence: when **no AI-backed tool is running** (any level below the presented tools' minimum, `ai-disabled`, no provider) the middleman **has nothing to present** and the app stays usable (last committed summary read-only or pre-authored panes); the middleman works at `support-only` or higher — the floor of the tools it presents — so below that floor it does not run. | §4.7 (UDG-C12) |
| **UDR-32 / UDR-35** — claims, refusal cells and violation hints restated: the floor is **`support-only` or higher** (the tools' floor); UDR-32's refusal cell is `AiLevelDenied` + `ModelTierUnavailable` and its hint asserts the middleman refuses `AiLevelDenied` at `non-generative-only` exactly as the tools it presents do; UDR-35's refusal cell is the app's non-AI refusals. *(First written as "no `AiLevelDenied` gate on the middleman"; superseded by the follow-up below.)* | §6.2 |
| Proposal §3.6 gains the verbatim correction + reading; §7.1 item 3 records it as resolved (no longer a derived design choice). | proposal §3.6; spec §7.1 |
| Decision row Part 5 (both copies, identical) updated: "**works at `support-only` or higher** — the same floor as the LLM tools it presents, which are inherently `support-only` or above, so it adds no extra level requirement of its own". *(First written as "no separate AI-level gate"; superseded by the follow-up below.)* | §5.4.1; `docs/decisions.md` |

**Supersedes (pre-§7.13 text kept as history):** §7.12's UDG-C12 cell ("below `support-only`
the middleman does not run") and its supervisor-design-choice entry that listed the middleman's
level gating — the corrected reading is above and in spec §4.7 (UDG-C9/UDG-C12); UDR-32/UDR-35's
provenance cells cite this section.

**User follow-up (same day): "* support-only or higher".** The middleman's level floor is stated
as **`support-only` or higher** — the floor of the tools it presents, not an independent gate;
it refuses `AiLevelDenied` at `non-generative-only` exactly as those tools do. Folded into UDG-C9,
UDG-C12, UDR-32, UDR-35, the decision row Part 5 and §7.1 item 3.

**Not changed:** UDG-C8 (default non-exposure + debug view), UDG-C10 (mini-wiki), UDG-C11 (the
interactable running summary), the `support-only` classification of the middleman's writes
(confirmed as inherent by the user), and everything else in §4.7.

---

### 7.14 Familiar's exception status (TBD) + the business-case rationale for P-1 (user, 2026-12-28)

**Verbatim (`unified-design-guide-proposal.md` §3.7):**

> Whether Familiar will end up being an exception to the 'no-context chatbox' rule
> is TBD, but whatever interaction-start presentation is chosen it will still be
> using this middleman presentation format.
> For clarification, part of the business case ideation for the 'do anything'
> chatbox ban is that the user implicitly *already has one* via the MCP ports and
> this being the standard UI for the model providers themselves, which the user
> implicitly can use instead. A user entering one of the relatively specialized
> Auspicion Suite apps can be presumed to already want a more concretely
> sandboxed/structured UX

**What changed in the contract of record (`docs/specs/unified-design-guide.md` §4.4):**

| Change | Where |
| --- | --- |
| **§4.4 gains a "Why P-1 exists" rationale paragraph** (recorded, not a rule): the generalized "do-anything" chatbox is already available through the **MCP ports** and the **model providers' own standard UIs**; a user entering a specialized Auspicion Suite app is presumed to want a more concretely **sandboxed / structured** UX. | §4.4 preamble |
| **UDG-C4 restated — Familiar's exception status is TBD:** whether Familiar is an exception to P-1 is **TBD** (interaction-start presentation undecided); **whatever is chosen, Familiar uses the middleman presentation format (UDG-C9–C11)**; the anchored-conversation shape (`sendMessage(conversationId, {content, anchor?})`, `ValidationError {field:'anchor'}`) is a **conditional candidate**, not a decided exemption; Familiar's conversation model and 1:1 MCP mapping are otherwise unchanged. | §4.4.1 (UDG-C4) |
| **UDG-C1 / UDG-C5** parentheticals updated ("Familiar — TBD"); **UDR-18 / UDR-34** note the TBD + the middleman format; **§7.1 item 3** Familiar sentence restated (TBD; middleman format regardless; U7 settles). | §4.4, §6.2, §7.1 |
| Decision row Part 4 (both copies, identical) updated: Familiar's exception **TBD** + the middleman format regardless; the rationale added. | §5.4.1; `docs/decisions.md` |

**Supersedes (pre-§7.14 text kept as history):** §4.2 critique S-5's draft carve-out language for
Familiar as a decided carve-out; §7.12's "Open question for Familiar" phrasing (now a stated TBD +
the middleman format); §4.4.1's previous note ("whether a carved-out conversation surface stays the
primary surface…"); the earlier UDG-C4 wording ("MUST — Familiar, anchored conversation"); and
the pre-ruling "Familiar anchored" / "anchor amendment" wording in this review's §5.3 matrix row
(Familiar), §6.1 U7 row and §7.3 R16 row (all three now read TBD + middleman format regardless).

**Not changed:** the P-1..P-3 predicates, the Mystery parked carve-out, "no carve-out for
Runestone", and the middleman rules (UDG-C8..C12).

---

### 7.15 Mini-wiki persistence modes + confirmation of the open items (user, 2026-12-28)

**Verbatim (`unified-design-guide-proposal.md` §3.8):**

> Mini-wiki persistence should have user config options: immediate wipe when user
> wraps the session (as a specific gesture, not ex. closing the app), managed
> close-out where the middleman takes user-presented and uncorrected (i.e.
> implicit/explicitly approved) information and commits it and its relevant
> backing records as main project facts, and archival, where the entire mini-wiki
> is left alive in the background for later reference (set configurable
> guardrails for total size that prompt user for cleanup or auto-discard by date).
> Confirm all other listed opens

**What changed in the contract of record (`docs/specs/unified-design-guide.md`):**

| Change | Where |
| --- | --- |
| **UDG-C13** — session close-out persistence, **user-configurable, three modes**: **immediate wipe** (at a dedicated **session-wrap gesture** — **not** closing the app — the mini-wiki and its backing records are deleted at once); **managed close-out** (on wrap, the middleman commits the **user-presented and uncorrected** items **and their relevant backing records as main project facts** — a `support-only` fact-store write, gated by `approvalRequired`, with provenance; nothing unshown and nothing corrected is committed); **archival** (the whole mini-wiki stays alive for later reference under UDG-C14). App exit is **not** a session wrap. | §4.7 (UDG-C13) |
| **UDG-C14** — **archival guardrails**: configurable guardrails on the **total archived mini-wiki size**; on crossing the cap, **prompt for cleanup** or **auto-discard by date** (configurable policy); archived entries dated; archived wikis listed and user-deletable; discard recorded. | §4.7 (UDG-C14) |
| **UDG-C10** now points to the three modes; vocabulary adds **session wrap · managed close-out · archival**. | §4.7, §1.1 |
| **New candidate properties ACP-36..ACP-37 → register rows UDR-36..UDR-37** (`intent/parked`); the register is **37 rows** (26 parked / 2 part-parked / 9 deterministic-checkable). | §6.2, §6.4 |
| **"Confirm all other listed opens":** §7.1 is rewritten — the Ultra, pricing and middleman supervisor design choices are **CONFIRMED**; **Familiar's P-1 exception stays TBD** (a standing open question, U7); five **new** supervisor choices under this ruling were listed to confirm — **all five CONFIRMED by the user the same day ("Take recommended on new open questions")**: default mode **immediate wipe**; default guardrail **prompt-for-cleanup**; `approvalRequired` gating of the managed close-out commit; the commit record + provenance; the archived listing + user delete. | §7.1 |
| Decision row Part 5 (both copies, identical) gains the three persistence modes + the "not app exit" clause; source cell cites §7.15. | §5.4.1; `docs/decisions.md` |

**Supervisor design choices under this ruling (to confirm):** default mode (proposed **immediate
wipe**); default archival cap + policy (proposed **prompt-for-cleanup**); `approvalRequired` gating
of the managed close-out commit; the commit record + provenance; the archived listing + user
delete.

**Not changed:** UDG-C8 (debug view), UDG-C9 (the middleman), UDG-C11 (the running summary),
UDG-C12 (no AI-only surface), and the middleman's `support-only`-or-higher floor.

---

### 7.16 Gnosis wiki-disk-size check → feature request GAP-35 (user request, 2026-12-28)

**The ask:** "check if Gnosis can easily read out the total disk size of a wiki and raise a
feature request if it can't."

**Answer — no, not today.** Verified read-only against `../Gnosis` and `docs/specs/gnosis.md`:

- `getEngineStatus` returns `HealthReport {schema_version, id_format, state, version, subsystems,
  last_error, durability, ontology}` (`Gnosis/src/wire/status.rs:21-41`) — **no size field**.
- The only per-wiki size-adjacent read is `ExportCounts {documents, facts, instances}`
  (`Gnosis/src/relate/export.rs:124-134`) — **counts, not bytes**.
- `GET /engine/status` is the only status route (`gnosis_server.rs:2562`); no `/stats`,
  `/storage`, or size route in the route table (`:2560-2732`); grep for `disk` / `footprint` /
  `total_size` / `fs::metadata` in `Gnosis/src/` — **no size read** (the only `disk` hit is the
  on-disk-index comment at `src/relate/lexical.rs:53`).
- The store is a **shared durable store** (`relate` `Database` + `tantivy` lexical index) with
  `wiki_id` as a **logical scope** — no per-wiki directory/file was found, so a wiki's disk
  footprint is not a file stat; per-wiki bytes would need row/payload accounting.
- A **whole-store** on-disk size *is* measurable by the host/shell from the filesystem (dir size
  over the store path + index dirs) without the engine.

**Filed:** `docs/defects.md` **GAP-35** (SHOULD — feature request; owner `../Gnosis`) and
`docs/HANDOFF.md` **Round 8**; row added to the spec's §7.4 handoff table and a **"Size source"**
note added to **UDG-C14**: the archival guardrail sizes the **app-local** mini-wiki store (which
the app measures itself, D2); per-wiki Gnosis bytes matter only where archived content or the
app's facts are Gnosis-backed.

**Not changed:** UDG-C13/C14's rules; the guardrail does **not** block on GAP-35.

---

### 7.17 Provident-Node settings-capability parity violation → GAP-36 (user direction, 2026-12-28)

**The direction:** "File this as a parity violation to be repaired by Provident-Node" (following the
model-catalog-as-a-shared-module research, `docs/research/2026-12-28-model-catalog-as-a-shared-module.md`
§4/§6).

**The parity violation.** Provident-Node publishes **"contract-parity with provident-electron@0.7.0"**
(`Provident-Node/package.json:4`), but the Electron host's module-settings feature is unreachable
there: `CAPABILITY_KEYS` is a closed 15-key set with **no `settings`** (`src/host/modules/manifest.ts:128-144`;
`exactKeys` fails closed at `:349`); the `MainHalfCtx` has **no settings door** (11 keys,
`strata/L2/module-system/interface.md:63`); and the settings frame/fill + bodyless named-handler
behaviour has **no L2 owner** — Provident-Node's own review already records **F-24**
(`strata/L1/reviews/cross-doc-harness.md:274-282`), while the renderer settings surface exists with
nothing feeding it (`src/browser/runtime/surfaces/settings.ts`; `tests/realm-runtime/ui.test.ts:41-112`).
**Consequence:** a generic module (the model-catalog module) has no operator-origin settings surface
on the Node host; its only UI there is app-origin panes — non-conformant for endpoint/credential
config.

**Filed:** `docs/defects.md` **GAP-36** (MUST — parity violation; owner `../Provident-Node`;
observed / reproduction / root cause / fix shape: add the `settings` capability key; declare
frame/fill + bodyless handler resolution and a settings door; wire the existing renderer surface;
add `SL-01`/`SL-10` parity cases); `docs/HANDOFF.md` **Round 9**; a spec §7.4 handoff-table row; and
the spec §7.2 unverified-items note updated (**F-24 → GAP-36**; **F2 partially answered** — a
module's own `ctx.storage` root is a no-MCP-path store; a *shared-with-a-sibling* no-MCP-path record
on Electron is still not established).

**Not changed:** no rule of `UNIFIED-DESIGN-GUIDE-001` (its settings home was written for the apps
that exist; Astral/Augur/Firmament/Zodiac carry no AI settings). The parity fix is a Provident-Node
handoff, not a suite amendment.

---

### 7.18 GAP-36 closed (user, 2026-12-28) — Provident-Node settings-capability parity repaired

**The word:** "GAP-36 closed."

**Verified read-only against `../Provident-Node`:** the repair is the Node decision **`D-11`**, unit
**`gap-36-settings-capability`** (six subdivisions closed, batteries green, exit walkthrough record
`strata/records/gap-36-settings-capability-walkthrough.md` reading **run 7 PASS**):

- `settings` is now in the closed `CAPABILITY_KEYS` (`src/host/modules/manifest.ts:152`; the list
  grew 15 → 16), and admission/normalization handle the `capabilities.settings` slot
  (`manifest.ts:487-494, 2383-2411`).
- The host-composed **settings section producer** is `src/browser/runtime/surfaces/settings-section.ts`
  (`SettingsSectionProducer`, `D-11`), with the shared grammar/types at `src/shared/grammar/settings.ts`
  and `src/shared/types/settings.ts`; the agent is kept out by `src/host/mcp/backend/closed-out.ts`.
- A consumer guide ships: `docs/guides/settings.md` (frames, fills, bodyless named-handler
  resolution, the five refusals, the agent-stays-out rule).
- Batteries: `tests/{module-system,realm-runtime,e2e,shared-contracts}/settings-capability.test.ts`;
  `strata/L1/e2e-test-plan.md` §7 = the settings-capability battery; the contract is carried in
  `strata/L1/module-map.md` §Unit map and `strata/L1/module-system/L3/design.md` §19.
- **Design note:** Node took the "equivalent host-composed operator surface producer" path — **no
  settings door, no new ctx key** (`MainHalfCtx` 11 / `ClientHalfCtx` 12, `D-11`), no value store;
  a module fills its pinned region through the existing render door and keeps its own store.

**Suite-side close-out:** `docs/defects.md` **GAP-36 → RESOLVED** (with the evidence above);
`docs/HANDOFF.md` **Round 9 → RESOLVED**; the guide spec's §7.4 handoff row marked **RESOLVED** and
its §7.2 note rewritten (**F-24 resolved**, the model-catalog module unblocked on the Node host);
`docs/pending.md` S2 note; `docs/next-steps.md` Pass 19m.

**Not changed:** no rule of `UNIFIED-DESIGN-GUIDE-001`; the parity repair is a Provident-Node
change and the suite side is tracker bookkeeping only.

---

### 7.19 Open-questions review (consolidated, 2026-12-28)

A read-only sweep of every open question now standing — the guide spec §7.1–§7.5, the two model-catalog
research notes (§6 and §7), the handoff rows, and `docs/pending.md` — deduplicated and triaged. **14
questions need a user ruling; 4 are otherwise open (handoffs/deferred, no user action); 3 are closed
or resolved since they were raised.**

#### 7.19.1 Closed / resolved since raised — no user action

| # | Was | Status |
| --- | --- | --- |
| C-1 | Lookup-note Q10 / module-note Q3 — "fund a Node settings equivalent (closing F-24), or a per-app admin route, or app-origin panes?" | **RESOLVED** — Provident-Node did the F-24 work (decision `D-11`, unit `gap-36-settings-capability`): `settings` in the closed `CAPABILITY_KEYS`, `SettingsSectionProducer`, bodyless named-handler resolution, agent-stays-out gate; `docs/guides/settings.md` ships. **A generic module now has an operator-origin settings surface on both hosts** (GAP-36 closed, §7.18). No per-app admin route is needed. |
| C-2 | Guide §7.1 — all §7.10/§7.11/§7.12/§7.15 supervisor design choices | **CONFIRMED** (user: "Confirm all other listed opens"; "Take recommended on new open questions"). |
| C-3 | Guide §7.2 — `ModelSelection` name, provider slate (`ultra` = none for Google and the open-weight collective) | **RESOLVED** (verified in research; confirmed in §7.1 item 4). |

#### 7.19.2 Needs a user ruling — the model-catalog question set (14, deduplicated; recommendations given)

The lookup note's §6 and the module note's §7 overlap; this is the merged list with a recommended
answer each. "Take recommended on the catalog questions" would unlock a proposal
(`docs/specs/centralized-model-catalog-proposal.md`) → gate-1 review → gate-2 spec.

| # | Question (source) | Recommended answer |
| --- | --- | --- |
| Q-1 | **Sharing shape:** copied/imported per host with that host's operator approval, or a live query from a remote app back to the local machine? (lookup Q1) | **Copied/imported per host** (B+E). The suite has no live config transport; a live query is Option F (D2 inversion, network-reachable vault). |
| Q-2 | **Per-host credential entry acceptable?** (lookup Q2) | **Yes.** "Configure once for the suite" covers the catalog, tier defaults and alias names; the **secret is entered once per host** by that host's operator. No Option F. |
| Q-3 | **Delivery shape at rest:** operator file + bundle (original B+E) · generic Provident module · foundation capability (C-lite)? (lookup Q3 + module Q1/Q2/Q6) | **A generic Provident module** (`@auspicion/provident-model-catalog`, one package emitting per-host manifests) that owns `ctx.storage('catalog')` (no-MCP-path) and presents an operator settings section on both hosts (now possible on Node, C-1); dependents get the catalog via the **module bus / its public tool**, never by reading a store family (agent-readable → carve-out). Build-time inclusion (npm dependency); no install-time bundle path in v1. |
| Q-4 | **Suite-wide tier→model mapping?** and conflict precedence (lookup Q4) | **Yes** — catalog supplies the `fast`/`mid`/`heavy`/`ultra` defaults; the app's own operator record **overrides**; precedence: per-app override › catalog default › `ModelTierUnavailable` (UDG-L8 amended). |
| Q-5 | **Per-tool default override knob** (name a catalog model) vs per-call only? (lookup Q5) | **Add the per-tool default override** naming a **catalog id** (bounded by `[tierFloor, tierCeiling]`, recorded, never authority-changing, fail-closed) — it is what the Astrographer copy-writing example needs. |
| Q-6 | **Cached price quotes** in the catalog vs selection-time lookup only? (lookup Q6) | **Selection-time lookup only in v1** (UDG-M11 unchanged); a cached quote is an optional later add (needs `at` stamps and staleness rules). |
| Q-7 | **Catalog owner** — Runestone (frozen `runestone-models`) vs a new module? (lookup Q7 + module Q4) | **A new generic `model-catalog` module**; Runestone's frozen corpus is not reopened (its `runestone.md` U9 then *consumes* the catalog). |
| Q-8 | **Operator approval per catalog revision?** (lookup Q8) | **Yes** — a receiving host's operator approves each catalog revision before it takes effect (the `provident-services.json` approved-digest precedent). |
| Q-9 | **Dangling override** — may an override name a model whose provider is not configured on this host? (lookup Q9) | **Refuse immediately** `ModelTierUnavailable {reason:'no-provider-configured'}` (UDG-M5 fail-closed); no deferred resolution. |
| Q-10 | **Electron shared store:** `ctx.storage` (private, no-MCP) vs store family (agent-readable) vs add `exports` to Electron? (module Q2) | **`ctx.storage` + bus/tool read** (see Q-3); **do not** use a store family; if live sibling reads must be direct, add an Electron `exports`-shaped scope — a Provident-Electron handoff (F2's remaining half), not a v1 blocker. |
| Q-11 | **Bundle signing:** none (dialogue-picked file / module artifact) vs operator-signed bundle + tooling? (module Q5) | **None in v1** — the operator picks the export/import file through a `dialogues` handle (the picker is the grant); signing tooling does not exist and is not needed for a same-operator flow. |
| Q-12 | **Electron version window** a suite module targets (module Q7) | **`provident-electron ^0.7.0` and `provident-webhost ^0.1.1`** once the consuming apps are on that line; `requires.app` declared against it. (Runestone's `^0.5.0` pin is a per-app decision, not the module's.) |
| Q-13 | **Electron manifest-grammar parity:** one package two manifests (per-host emitter) vs reconcile the host grammars first? (module Q1) | **Per-host emitter in one package** now; reconciling the two manifest grammars is a Provident handoff (low priority), not a blocker. |
| Q-14 | **Per-tool ordering pin detail:** is Emerald's `uiAction`-before-tier-check an exception — should UDG-L4 read "before `args`" or strict? (guide §7.2) | **"Before `args`"** (matches the verified gate order; `uiAction` is resolved earlier by design). |

#### 7.19.3 Other open — no user ruling needed (handoffs · deferred units · tracker rows)

| # | Item | State |
| --- | --- | --- |
| O-1 | **GAP-33** — foundation selection-anchor / `contextmenu` primitive (owner `../Provident-Electron` + Node twin) | OPEN (SHOULD). Not a guide blocker; the rule constrains the request shape. |
| O-2 | **GAP-34** — Emerald MCP-readable review-state tool (owner `../Emerald`; unit E3) | OPEN (MUST). E3 is what closes it. |
| O-3 | **GAP-35** — Gnosis per-wiki storage-size read (owner `../Gnosis`) | OPEN (SHOULD — feature request). UDG-C14 does not block on it. |
| O-4 | **R17** — `docs/specs/astrographer.md` resync (Incanter → `GNOSIS-ENGINE`) | OPEN, this repo; a hard precondition to U5. |
| O-5 | **F2** — foundation no-MCP-path shared record extension point | Partially answered (§7.2): a module's own `ctx.storage` = yes; sibling-shared on Electron = not established → conditional on Q-10. |
| O-6 | **Familiar's P-1 exception** (guide §7.1 item 5, §7.14) | **STILL TBD** — a standing open question; the middleman format applies regardless; **U7** settles it. |
| O-7 | **Deferred per-app units** — U2–U9, E1–E4, A1, R1, F1–F2 | OWED, not started (spec §1.3, §3.3). |
| O-8 | **Top-level tracker items** — `docs/pending.md` #2 (per-tool MCP surface, deferred), #11 (Alchemist plugin format), #12 (Mystery crosslink), #13 (Horoscope data-source model); DEFERRED D3/D9/D10/D11/D16/D17 | PARKED/DEFERRED as recorded; none is touched by this guide. |

---

### 7.20 Answers to the catalog question set (user, 2026-12-28) — Q-2 clarified, the rest per recommendation

**The answer set:**

| # | Answer |
| --- | --- |
| Q-1 | **Per recommendation** — copied/imported per host with that host's operator approval (no live config transport; no Option F). |
| **Q-2** | **Clarification (verbatim):** "If possible without compromising security, credential entry once per local machine/remote account, not once per app." → the target is a **per-host credential store** (one local machine, or one remote account/deployment) shared by the apps on that host, **not per-app**; the "if possible without compromising security" qualifier is a **requirement to be designed** in the proposal (per-host vault scope / OS-keychain sharing / a host-level credential broker — the carve-out is non-negotiable: GUI-only, admin-gated, no MCP path, alias/ref-only). |
| Q-3 | **Per recommendation** — a generic Provident module (`@auspicion/provident-model-catalog`, one package emitting per-host manifests) owning `ctx.storage('catalog')` and an operator settings section on both hosts; dependents read via the **module bus / its public tool** (never a store family). |
| Q-4 | **Per recommendation** — suite-wide tier→model defaults from the catalog; per-app operator override wins (override › catalog default › `ModelTierUnavailable`). |
| Q-5 | **Per recommendation** — add the **per-tool default override** naming a catalog id (bounded, recorded, fail-closed, never authority-changing). |
| Q-6 | **Per recommendation** — selection-time lookup only in v1; no cached quotes. |
| Q-7 | **Per recommendation** — a new `model-catalog` module owns the catalog; Runestone's frozen corpus stays closed. |
| Q-8 | **Per recommendation** — the receiving host's operator approves each catalog revision before it takes effect. |
| Q-9 | **Per recommendation** — a dangling override refuses immediately `ModelTierUnavailable {reason:'no-provider-configured'}`. |
| Q-10 | **Per recommendation** — Electron `ctx.storage` + bus/tool read; never a store family; Electron `exports` is a foundation handoff if direct sibling reads are ever needed. |
| Q-11 | **Per recommendation** — no bundle signing in v1 (operator-picked file via a `dialogues` handle). |
| Q-12 | **Per recommendation** — `provident-electron ^0.7.0` + `provident-webhost ^0.1.1` window. |
| Q-13 | **Per recommendation** — per-host manifest emitter in one package now; grammar reconciliation is a low-priority Provident handoff. |
| Q-14 | **Per recommendation** — the `uiAction` ordering pin reads "before `args`". |

**What the answers unlock:** a proposal `docs/specs/centralized-model-catalog-proposal.md` (the
catalog + the generic module + the **per-host credential store** requirement from Q-2) → gate-1
review (validity ∥ critique → architecture review → change analysis) → pause for the user's
go-ahead → gate-2 spec amending **UDG-M7** (shared catalog beside the per-app registry), **UDG-L8**
(suite-wide tier→model defaults + precedence), **UDG-L9** (catalog home), **UDG-M2** (per-tool
default override), the **§4.2.8 / `D4-CARVEOUT-SCOPE`** item 3 (catalog document/bundle), plus the
credential-store contract change Q-2 implies (§4.2.3/§4.2.8 credential home).

**Open before the proposal can be drafted:** the Q-2 feasibility assessment — how "once per host"
can be done **without compromising security** (Electron's vault is per-app-profile today: one
`provident-storeroom`/vault set under the app's `userData`; Node's vault is per-deployment/profile
with owner-scoped `secretRef` namespaces and cross-owner refusals `secret-ref-refused`; `safeStorage`
is an OS-keychain arm). Research note to follow: per-host credential sharing options.

---

### 7.21 Q-2 feasibility research filed (2026-12-28) — per-host credential store: not achievable today; A-narrow recommended

`docs/research/2026-12-28-per-host-credential-store.md`. **Verdict: "once per local machine / remote
account" is not achievable with what exists** — both hosts are per-app, and Provident-Electron has
**no model-provider credential door at all**:

- **Electron:** `createVault` is rooted at `app.getPath('userData')` (per app name); the only
  admin-gated secret write (`setProviderSecret`) is scoped to declared **OIDC/OAuth2 sign-in**
  providers; the only model-shaped path is a service override's `auth.secretRef`, whose value no
  panel accepts. Two Electron apps on one machine share nothing but the OS keychain; `safeStorage`
  encrypts per entry and refuses `basic_text`, and its cross-app decryptability is unverified.
- **Node:** one vault per **profile/deployment**; the ref grammar already has a **`host:` namespace**
  (the natural shared namespace) but the module-services `secretResolver` is wired in tests only and
  `callerOwnsRef` refuses a module-origin caller carrying no `principal`.

**Recommended: A-narrow** — a dedicated per-host **provider-credential-only** vault (same `Vault`
port/arms/0600 ciphertext discipline), **passphrase-arm only**, entered once in the host's operator
surface; the per-app registry + approved-endpoint allowlist stay per app (the carve-out is
untouched: GUI-only, admin-gated, ref-only audit, masked reads, no MCP tool). B (keychain) cannot
serve a remote account and rests on an unverified property; C (local broker) adds a listening socket
for no gain; **D and E do NOT answer Q-2** (per-app vault + shared alias names; the catalog module's
`ctx.storage` is per app).

**Contract touchpoints if chosen:** UDG-M7 ("credential aliases stay per app" → aliases name a
per-host vault entry; registry/allowlist per app), UDG-L9 (second no-MCP-path store + its home),
§4.2.8 item 3 (alias→key mapping is carve-out), UDR-15 (narrow vault + admin-gated), a new
`CredentialMissing` → `ModelTierUnavailable {reason:'no-provider-configured'}` reason pair;
UDG-L8/UDR-10 unchanged; the `model-catalog` module holds **no** credentials (a host/foundation
handoff).

**Handoffs if chosen:** `../Provident-Electron` (vault-root option; generic admin-gated
provider-credential seal/clear door + masked read + panel section; force the passphrase arm for a
shared vault; audit rows); `../Provident-Node` (wire a vault-backed `secretResolver` into the
module-services door; a documented `host:operator/*` provider-credential namespace + the ownership
rule for an operator-policy-approved module resolve; operator-origin panel section; confirm/correct
the "OS keyring" wording); `../Runestone` (alias → host vault key mapping; propagate
`CredentialMissing`); this repo (UDG amendments + two `docs/defects.md` rows).

**Open before the proposal can be drafted (note §7):** narrow shared vault OK?; per-launch passphrase
acceptable / is `safeStorage` cross-app verified anywhere?; fund the Electron foundation change or
defer Q-2?; what is "one remote account" (one profile vs per app deployment)?; may an
operator-approved `host:operator/*` ref resolve for a module-originated call on Node?; one vault per
OS user?; provider-scoped or alias-scoped key namespace?

---

### 7.22 OS-vault differentiation between suite apps (user question, 2026-12-28)

**The question:** "From the OS vault perspective, to what degree are the different apps differentiated, since they're fundamentally module sets running on the same foundation app?"

**Answer — differentiated per *packaged fork*, not per module set; and the OS vault itself differentiates by platform.**

- **The vault file is per app-name `userData`.** `createVault` is rooted at `app.getPath('userData')` (`Provident-Electron/src/main/main.ts:698-702`, `src/main/auth/vault.ts:29-36, 92-93`), which Electron derives from the app's **package name** (`name`/`productName`) at startup. Each fork with its own name gets its own `<userData>/auth/vault-safe.json` / `vault-passphrase.json` — and its own operator record, service policy and profile beside it. Observed package names: **Astrographer = `provident-electron`** (still the foundation's own name), Runestone = `runestone`, Emerald = `emerald`; Node apps are separate processes with separate profile roots (`astral`, `firmament`, `zodiac`).
- **The module set has no OS-vault identity.** `capabilities.app.name` runs `app.setName(...)` (and `process.title`, the Windows AUMID, the icon) **while the declaring module is active and reverts when it leaves** (`main.ts:826-845`); the forking guide states a module's `name` does **not** change the OS identity — the packaged identity (Windows AUMID `com.provident.electron` default / Linux `.desktop` / macOS bundle id) is packaging metadata (`docs/guides/forking.md` §1.4). `--provident-user-data=<dir>` moves the **whole** `userData` at boot (a controlled-profile seam, `main.ts:272-279`) — not a per-app-vault seam.
- **The OS keychain under `safeStorage` differs by platform** (Electron/OS behaviour; cross-app decryptability is **unverified** in these repos — no network — as §7.21 flagged):
  - **macOS** — a **per-app-name** Keychain item (`<app name> Safe Storage`): different fork names ⇒ different keys; a fork sharing a name shares the item.
  - **Linux** — keyring via libsecret (per app identity); a `basic_text` keyring is **refused** by the vault (`vault.ts:101-103`) ⇒ `unavailable` ⇒ passphrase arm.
  - **Windows** — **DPAPI is per OS user, not per app**: the OS vault does **not** differentiate apps there (the app boundary is the file location, not the key).
- **Node has no OS vault at all** — a per-**profile** passphrase file keyed by `<profile>/auth/server.key` (`security.ts:596-622, 699-709`; the keyring adapter is in-memory): differentiation is purely per profile root = per process/deployment on the host.

**Implications for Q-2 / A-narrow.**

1. **The passphrase arm is the only app-independent arm** (file + passphrase decrypts anywhere; `vault.ts:149-171`), so A-narrow's "passphrase-arm only" is *forced* by the OS-vault perspective, not merely cautionary: a `safeStorage`-keyed shared vault would be per-app on macOS/Linux and per-user on Windows.
2. **Two ways to share, one bad.** (a) Share the **app name / userData** (all forks adopt one name): the vault would be shared, but so would all per-app state (operator record, services, profile, content store) — not recommended. (b) **A-narrow**: a dedicated shared vault path, **provider credentials only**, passphrase arm; per-app userData stays.
3. **Finding to fix (doc/packaging hygiene, this repo's app-name record):** **Astrographer currently carries `provident-electron`** as its package name, so its `userData` path equals the foundation's default app name — two apps both named `provident-electron` on one machine would **collide in the same userData directory** (vault, operator record, services, profile). Forks should carry distinct package names (`runestone`, `emerald`, … do). Worth a `docs/defects.md` row when the apps are next reviewed.

---

### 7.23 Q-2 questions answered (user, 2026-12-28) — R-1..R-7 per recommendation, **with a configurable alternate store**

**The answer (verbatim):** "Take recommended options on Q1-7, with the exception of a configurable
alternate store ex. a trusted external DB for managing multiple user data".

| # | Answer |
| --- | --- |
| R-1 | **Confirmed** — a **narrow** shared store: model-provider credentials only. |
| R-2 | **Confirmed** — the shared vault is **passphrase-arm only**; a boot-env passphrase (`PROVIDENT_VAULT_PASSPHRASE`) or operator entry per launch is acceptable; `safeStorage` cross-app stays unverified and is never used for the shared vault. |
| R-3 | **Confirmed** — fund the **Provident-Electron foundation change** (vault-root option; generic admin-gated seal/clear door + masked read + panel section; force the passphrase arm; audit rows). |
| R-4 | **Confirmed** — one **remote account = one host / OS account** shared by the apps on it. |
| R-5 | **Confirmed** — an **operator-approved `host:operator/*` ref may resolve** for a module-originated service call on Node (the operator's policy entry is the grant). |
| R-6 | **Confirmed** — **one vault per OS user**. |
| R-7 | **Confirmed** — **alias-scoped** key namespace (`credential-alias:<alias>`) with the operator's alias→key mapping. |
| **EXCEPTION (new requirement)** | **A configurable alternate store** — e.g. a **trusted external DB** for managing **multiple users' data**. So the provider-credential vault's **backing store is configurable**: the default is the local per-host passphrase file (A-narrow); the operator MAY configure an alternate store — a trusted external SQL/NoSQL DB — for a deployment that manages multiple users' data. The same security posture applies to whichever store is selected: GUI-only operator entry, admin-gated writes, ref-only audit, masked reads, no MCP path, encryption at rest, per-user separation, no raw credential in arguments/results/logs/artifacts. |

**What the exception implies (open for the proposal / review gate):** the alternate store adds a
**backend seam** to the vault port (`VaultArm`-like: `passphrase-file | external-db`), a
configuration datum (the DB endpoint + its own credential reference — chicken-and-egg: the DB
credentials must live in the local store), a multi-user record model (per-user scope for
credentials), and its own security review (network store = a new trust boundary). Whether the
alternate store is a **host feature** (a vault backend option on both hosts) or a **suite
service** (a broker) is a gate-1 question; the recommendation to keep it a **host vault backend**
(no listening socket in the apps; the DB is operator-provided) is recorded for the review.

**This unlocks the proposal:** `docs/specs/centralized-model-catalog-proposal.md` (the catalog +
the generic module + the per-host credential vault with the configurable alternate store) → gate-1
review.

---

*End of gate-1 review — GO-AHEAD GIVEN 2026-12-28; see §7.8–§7.23.***** Gate 2 landed
(`docs/specs/unified-design-guide.md`, `UNIFIED-DESIGN-GUIDE-001`); the post-landing amendments —
Ultra tier (§7.10), provider-slate correction + pricing check (§7.11), the middleman presentation
layer (§7.12), the middleman level-gate correction (§7.13), Familiar's exception status + the P-1 rationale
(§7.14), the mini-wiki persistence modes + confirmation of the open items (§7.15), the Gnosis
wiki-size check → GAP-35 (§7.16), the Provident-Node settings-capability parity violation →
GAP-36 (§7.17) — now RESOLVED (§7.18) — are folded into that spec and the decision row; §7.19
reviews every now-open question; §7.20 records the answers to the catalog question set; §7.21 records the Q-2 feasibility research; §7.22 the OS-vault differentiation question; §7.23 the Q-2 question answers (with the alternate-store exception).*
