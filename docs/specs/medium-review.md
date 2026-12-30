# Medium — Gate-1 Review Record (`MEDIUM-PROPOSAL-001`)

- **Document ID**: `MEDIUM-REVIEW-001` (the gate-1 record for `docs/specs/medium-proposal.md`)
- **Component**: the `Medium` module — the bidirectional middleman (presentation-layer)
  interface, `Provident Modules/Medium/` (`MEDIUM-MODULE`).
- **Status**: **GATE 1 CLOSED — all 13 prerequisites answered (2026-12-29); PAUSED for the explicit go-ahead for gate 2 (`MED-U1`)** — D24 ruled open (§15), the `fast`-tier model call is **in v1**; architecture §16, change analysis §17 (both PROCEED-WITH-RESHAPES); guide edits **29**; the v1 cut is `MED-U1` + **10 code units** (≈840–1200 tests); register 85 rows / 16 amendments; GAP-47. Errata F-8..F-13 at §16's head. §10 the rulings (verbatim) → §11 delta architecture review (PROCEED-WITH-RESHAPES) → §12 delta change analysis (PROCEED-WITH-RESHAPES): v1 re-cut to `MED-U1` + `MED-M1..M8` (≈680–980 tests), the guide edits 24 → **27**, the register 64 → **85**, the decision rows 1 → **4**. Errata F-1..F-6 (§11 preamble) are to be fixed inside `MED-U1`.
  validity (NOT VALID AS STATED) ∥ critique (REWORK) → architecture review
  (PROCEED-WITH-RESHAPES) → change analysis (PROCEED-WITH-RESHAPES). Verdict of the
  gate: **PROCEED-WITH-RESHAPES** — one prose unit (`MED-U1`) on the go-ahead, four
  TDD code units after gate 2, the rest deferred to named owners. **Nothing
  enacted**: no decision row for Medium, no guide amendment, no GAP, no code.
- **Related docs**: `docs/specs/medium-proposal.md` (`MEDIUM-PROPOSAL-001`);
  `docs/specs/unified-design-guide.md` (§4.2, §4.3, §4.4, §4.7, §6.2, §6.4, §7);
  `docs/decisions.md` (`MEDIUM-MODULE`, `MODEL-CATALOG-001`,
  `PROVIDENT-MODULES-HOME`, `UNIFIED-DESIGN-GUIDE-001`, `D4-CARVEOUT-SCOPE`,
  `RUNESTONE-GRAPH-CONVERSION`); `docs/defects.md` (GAP-33, GAP-34, GAP-35,
  GAP-41, GAP-42); `docs/pending.md` (S4, D18, D19);
  `docs/specs/centralized-model-catalog-review.md` (the sibling module's gate
  record); `docs/specs/runestone.md` (`RUNESTONE-001`); `docs/specs/familiar.md`.

---

## 1. Status and how the gate ran

Gate 1 of the gate topology (`AGENTS.md`): **proposal → [validity ∥ critique] (+
property intent) → architecture review → change analysis → user go-ahead.**
The two step-1 reviewers ran **independently and read-only** on
`docs/specs/medium-proposal.md` plus the contracts it cites; neither saw the
other's output. Both reports are recorded verbatim in §4 and §5 below. Neither
landed a file.

| Step | Reviewer | Verdict | Date |
| --- | --- | --- | --- |
| 1a | validity | **NOT VALID AS STATED** | 2026-12-29 |
| 1b | critique | **REWORK** | 2026-12-29 |
| 2 | architecture review | **PROCEED-WITH-RESHAPES** — the `MEDIUM-001` shape: **a family split four ways**; v1 = the guide §4.7 model-and-store cut (1 prose unit + 4 code units, **no model call, no surface**) | 2026-12-29 |
| 3 | change analysis | **PROCEED-WITH-RESHAPES** — the gate-1 terminal verdict; the go-ahead authorizes **one prose unit (`MED-U1`)**, not code; register 64 → 83 rows; ≈350–490 tests over 4 code units | 2026-12-29 |
| — | user go-ahead | **NOT GIVEN** — the user ruled D20–D24 (§10); the gate re-opens for a delta pass over §9's remaining prerequisites | — |

**Headline:** the module's identity, its home, its catalog-read clause and its
inherited §4.7 contract are consistent with the ACTIVE records and re-litigate
nothing — but three of the brief's new duties cannot be built as stated under
current MUST clauses (no seam to the consuming app's operator-owned AI policy;
anticipation as an autonomy lever re-opening UDG-L8 and the approval family; the
agent-facing duties landing inside an app's declared document flow), and the
critique puts the brief at **~24 duties/four surfaces** against a precedent
(`@auspicion/provident-model-catalog`) of **4 units / 458 tests / no UI / no model
call** — i.e. **a family, not a module**. Both reviewers converge on the same
shape: **v1 = the guide §4.7 model-and-store cut (≈4 units, the catalog's shape)**,
with the bidirectional duties, anticipation, profiling, loop detection, the
context-menu surface and the Augur→Familiar interface either deferred to their own
decisions or handed to another owner.

---

## 2. What was reviewed

`docs/specs/medium-proposal.md` (`MEDIUM-PROPOSAL-001`), §1 status, §2.1 the user's
brief verbatim, §2.2 the inherited constraints, §2.3 the new standing constraint
(`RUNESTONE-GRAPH-CONVERSION`), §2.4 the delta the brief adds, §2.5 the input
inventory, §2.6 the fourteen open questions.

---

## 3. Evidence base (both reviewers)

`docs/specs/unified-design-guide.md` (§1.1 vocabulary, §4.2 the level + carve-out
UDG-L8/L9/L13/L14/L15/L16/L17/L18, §4.3 tiers UDG-M1..M14, §4.4 UDG-C1..C7, §4.7
UDG-C8..C14, §6.2 UDR-01..UDR-64 — esp. UDR-31..UDR-37, §6.3 dismissals, §6.4 notes,
§7.1/§7.2/§7.4); `docs/decisions.md` (ACTIVE rows); `docs/specs/centralized-model-catalog-review.md`
(CR-26, §5–§7); `Provident Modules/provident-model-catalog/` (`package.json`,
`src/manifest.ts`, `src/module.ts` — the shipped module's real door set and
function-string runtime); `docs/specs/runestone.md` (`RUNESTONE-001` — its declared
document flow, its §4.5.3 middleman floor, RSC-10's frozen pane census);
`docs/specs/emerald.md` §4.6 (the review queue the brief copies); `docs/specs/familiar.md`
+ `familiar-review.md`; `docs/defects.md` (GAP-33/34/35/41/42); `docs/pending.md`
(S4, D18, D19); `docs/architecture-overview.md` (§4, §5, §6.6–6.7); `AGENTS.md` (D1–D4).

**Limits both reviewers flagged:** the `critique` reviewer could not read the
adjacent host corpora (`../Provident-Electron`, `../Provident-Node`) from its
sandbox, so every foundation-side fact it cites comes from the guide's §8 citations
or the shipped module's mirrored grammar and is flagged where a finding leans on it
(C7, C10, C21). The validity reviewer read the guide + the shipped catalog package.

---

## 4. Step 1a — validity review (read-only; verdict **NOT VALID AS STATED**)

> The module's identity, its home, its catalog-read clause and its inherited §4.7
> contract are all consistent with ACTIVE records (`MEDIUM-MODULE`,
> `UNIFIED-DESIGN-GUIDE-001`, `MODEL-CATALOG-001`, `PROVIDENT-MODULES-HOME`) and it
> re-litigates nothing — but three of the brief's new duties cannot be built as
> stated under current MUST clauses. Each is closable by a ruling or a guide
> clause; none is a design flaw in the brief.

| ID | Severity | Finding | Evidence | Fix shape |
| --- | --- | --- | --- | --- |
| **V-1** | BLOCKING | **The middleman has no seam to read the consuming app's operator-owned AI policy.** The level, `approvalRequired`, `tierCeiling`, tier→model mapping, audit view and debug view are per-app, operator-owned, admin-gated settings in a no-MCP-path storeroom (UDG-L8/L9; UDR-01/UDR-10); a module's own `ctx.storage` is per-module and not sibling-readable on Electron (§7.2; GAP-41; GAP-42 `MainHalfCtx` 11 keys, no `action`). Yet UDG-C9/UDR-32 require the middleman to refuse `AiLevelDenied`, degrade per UDG-C12, stage under `approvalRequired` and keep the debug view off. | guide UDG-L8/L9/UDR-01/UDR-10, §7.2; `Provident Modules/provident-model-catalog/src/manifest.ts`; GAP-41/GAP-42 | name the seam and rule it — e.g. the host composes an **effective AI policy** at activation and hands it to the module, with the tools host-gated; state the refusal when it is absent; add a candidate property + a register row |
| **V-2** | BLOCKING | **Anticipation as a user-settable autonomy lever re-opens UDG-L8 and the approval family.** The brief lets Medium "send answer without waiting based on anticipation settings" and "automatically interject". Under `approvalRequired: true` no AI-origin mutation becomes authoritative before a human approve (UDG-L14, UDR-06), and UDG-L8 closes per-user AI configuration ("No per-user override exists and none may be added without a new decision"); if anticipation were MCP-reachable an MCP principal could raise Medium's own autonomy against UDG-L16 and "gains **exactly**" (UDG-L17). | guide UDG-L14/UDR-06, UDG-L8, UDG-L16/UDR-17, UDG-L17 | a decision row fixing (a) precedence **`approvalRequired` > anticipation** (anticipation may never lower an operator gate), (b) the anticipation setting's home in the operator-owned, GUI-only, audited record, (c) the `D4-CARVEOUT-SCOPE` amendment if it is AI tooling configuration |
| **V-3** | BLOCKING | **The new agent-facing duties exceed the middleman's `support-only, never full` classification in an app already under contract.** UDG-C9: its writes are session/derived state, "never `full`"; UDR-32's checkable: "its writes never land in a document-flow node". Runestone's **declared document flow is run records, work items and ecosystem-graph content** (`runestone.md` §2.2) and its own §4.5.3 puts the middleman's floor at **`full`** there. "Seed the starting context of a new agent session" and "force it to address the to-do list" write exactly that run state. | guide UDG-C9 (:1627-1628), UDR-32, UDG-L3/UDR-20; `runestone.md` §2.2, §4.5.3 (:654-657), §7.3 item 7 | classify every duty against each consuming app's declared flow (not deferred to Q5); ask a ruling — amend UDR-32 (the floor is the presented tool set's floor) **or** restrict the duties (Medium never writes in-flow; it only *requests* the agent act) |
| **V-4** | STRUCTURAL | **The mini-wiki's cross-module read seam is unmet and the obvious workarounds collide with UDG-C8.** UDG-C10/UDR-33 require the wiki readable "by the main model or sub-agents through the app's store and its agent tools"; a module-owned store is not sibling-readable on Electron (§7.2; F2's remaining half is F4/D18, not funded; GAP-41). A bus projection is **broadcast to every listener on both halves** (UDG-A1); a `publicTools` alias is MCP-readable — either can carry C8 material. | guide UDG-C10/UDR-33, UDG-C8, UDG-A1, §7.2; GAP-41 | name the read seam and its scope (actor, fields, store); add the invariant "no reasoning/log/profile datum crosses into an MCP-exposed projection" |
| **V-5** | STRUCTURAL | **Medium's own absence has no rule, and §2.2 miscites the availability mechanism.** `requires.modules` **is** the hard-edge mechanism; UDG-L18's checkable is "no app manifest carries `requires.modules: [{name:'model-catalog'}]`", the soft read is the **bus projection** (catalog emitter ships `requires.modules: []`). UDG-L18/UDR-64/UDG-C12 cover the catalog's absence and "no AI tool running" — **nothing covers "the middleman module is missing or disabled"**. | guide UDG-L18 (:816-817), UDR-64, UDG-C12; `src/manifest.ts:361`; `runestone.md` §4.1.1 | re-word to "MAY read on the bus; no hard `requires.modules` edge; absence degrades"; add a UDR-64-style availability row for `Medium` itself |
| **V-6** | STRUCTURAL | **Loop/stall detection's primary signal has no data source and was explicitly dismissed.** "Significant token churn" needs a cost surface; the guide's §6.3 dismissal block dismisses **token/cost accounting** ("No cost surface exists in any corpus"). "New ground / graph connections" is undefined and the graph is Runestone's. The duty includes a **forced** intervention, so the false-positive bound is load-bearing. | guide §6.3 (:1892) | either a decision reversing the §6.3 dismissal (with the cost surface it implies), or redefine the signals over surfaces that exist (repeat-phrase/summary saturation, no new summary items over N turns, unchanged TODO set); state the bound, the evidence retained and the refusal when the signal is unavailable |
| **V-7** | STRUCTURAL | **Implicit approval and the interaction-record home are unanswered.** The brief makes mouseover/dwell "implicit approval". The guide's answer is narrow: implicit approval counts **only** for a managed close-out of user-presented-and-uncorrected items (UDG-C13/UDR-36) and is **never** an approval-family decision (UDG-L14). The record home is constrained: UDG-L13's ring "gains exactly one more record type", while app-level review events "remain the app's own audit path". | guide UDG-C13 (:1690-1695), UDR-36, UDG-L14 (:868-897), UDG-L13 (:776-785) | state that implicit approval is a low-priority record and never an authority act; choose the record home (the app's own audit path per Emerald's `emerald.review.*`, or a new ring type = an amendment) |
| **V-8** | STRUCTURAL | **Medium's approve/reject/revise on *every* presented item makes it a fifth approval-family member.** UDG-L14 fixes the family at **four** with one shared minimum. Presented summary items (assumptions, questions, TODOs) would join it if those decisions are authoritative. | guide UDG-L14 (:858-866) | rule which it is; a fifth member is an amendment to UDG-L14 + a register row |
| **V-9** | STRUCTURAL | **Who owns the presentation node — the module's pane or the app's layout node.** UDG-C2/C11 require rendering into nodes **the app's layout declares**; UDR-34's `home` is the per-app presentation unit; a stage must be a declared page (`template-stage-not-a-page`). A module *can* declare its own panes (`capabilities.panes`/`tiles`), but Runestone's census is **frozen at 8 panes / 1 stage** (RSC-10). | guide UDG-C2 (:1384-1392), UDG-C11, UDR-34; `runestone.md` RSC-10, §4.5.3 | rule the node's owner (module-declared pane vs app-layout node); add the per-app layout amendments to the landing set; include `panes`/`stage` in Q1's capability list |
| **V-10** | STRUCTURAL | **One `Medium` per app, or one across the suite?** The brief assumes the latter; the architecture permits only the former (sharing unit per app, `MODEL-CATALOG-001`; inter-app is **Augur only**, UDG-A3). Under per-app, "stop any or all running sessions", "centralize agent work across multiple apps" and the profile all change meaning. | decisions.md `MODEL-CATALOG-001`, `PROVIDENT-MODULES-HOME`; `architecture-overview.md` §6.6; guide UDG-A3 (:410-416) | add the question; if per-app, state that cross-app reach is Augur→Familiar only and the profile is per app-instance |
| **V-11** | STRUCTURAL | **Stop semantics depend on an agent-execution contract that is explicitly deferred, and the authority class is unstated.** `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`: execution is delegated to Horoscope and "the shared suite-wide agent-execution contract is a DEFERRED question"; `D4-CARVEOUT-SCOPE` item 2 carves out "the agent-execution authorization those decisions guard". "All-stop does not stop Medium" is a new rule with no home, refusal name or answer to the post-all-stop anomaly (Medium still making LLM calls — at which level, under which approval, does it stale its own pendings?). | decisions.md `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, `D4-CARVEOUT-SCOPE` item 2 | classify the stop duty, name the rule, answer the post-all-stop anomaly |
| **V-12** | STRUCTURAL | **An agent-facing duty in the brief is omitted from §2.4's delta list and Q5's classification list:** "if there is currently no provided grounding/context, expanding the section is a direct request to Medium **and the agent** it is playing secretary for to provide it" — a Medium→agent request. | proposal §2.1 guideline 1 | add it to the duty inventory and the classification table |
| **V-13** | STRUCTURAL | **The Augur→Familiar interface is an inter-app edge, not a Medium interface.** Augur is the transport, Familiar the consumer; no `integration-matrix.md` row exists, no Familiar-side obligation exists (`familiar.md` has zero occurrences of "middleman"), and a module-originated inter-app event must emit under `<app>.<module>.<event>` — whose app namespace? | guide UDG-A3 (:410-416), UDG-A4; `familiar.md` | split the edge (transport vs consumer), add the matrix row + a Familiar consumer obligation, name the emitting namespace, state the absence degradation |
| **V-14** | SHOULD-FIX | **The proposal's reading of `RUNESTONE-GRAPH-CONVERSION` overreaches three ways.** (a) An Electron module's runtime **is** an opaque function-string by host construction (no module system, no `node:crypto`, host-API tokens refused), so "no duty's behaviour buried in opaque imperative logic" is unachievable in v1 code — scope it to **contract-level enumerability**. (b) `runestone.md` has no provision for converting another component's flows (its graphs are its own runtime; its corpus is frozen, delta-only under the contract-change gate). (c) If Medium is per-app, converting its flows makes Runestone a dependency of every AI-bearing app's presentation layer (tension with UDG-L18/D2/UDG-A4). | decisions.md `RUNESTONE-GRAPH-CONVERSION`; `src/manifest.ts` (the entry function-string); `runestone.md` §1 | price the constraint as contract-level enumerability + a post-V1 Runestone unit; do not let it shape v1 code |
| **V-15** | SHOULD-FIX | **D4 parity of Medium's four surfaces is unaddressed.** D4 makes a GUI-only feature outside the closed carve-out a finding (UDG-L17 "gains exactly"); each surface must be MCP-accessible **or** a recorded carve-out; the debug view must stay GUI-only with no MCP tool (UDG-C8/UDR-31). | decisions.md D4; guide UDG-L17 (:946-971), UDG-C8 | add the surface-by-surface parity declaration and the sweep |
| **V-16** | SHOULD-FIX | **Vocabulary and theming.** (a) Q3's "named presets" for anticipation collides with §1.1, which reserves **preset** for the five AI-level names; the brief's "chain-of-reasoning thoughts"/"chat feeds" must use the guide's nouns **reasoning**/**conversation log**/**primary model output**; "summarizer"/"UI agent" are banned. (b) The five-state colour scheme runs into **UDG-C7 (MUST NOT)**: no palette or theme-token mandate, theme tokens stay app-scoped, the banner palette is not in-app chrome. | guide §1.1 (:95-128), UDG-C7 (:1452-1463) | the colour scheme must be **semantic state names** each consuming app maps to its own validated tokens; no Medium-owned token set |
| **V-17** | SHOULD-FIX | **`minLevel`/`tierDefault` declaration home for a *module's* tools is ambiguous.** UDG-L2(d) refuses "a per-tool `minLevel` on a tool absent from the app's declared tool catalog"; UDG-M2 requires `tierDefault` "in its tool catalog next to `minLevel`". Medium's tools live in the module's manifest/spec, not the app's catalog. | guide UDG-L2(d) (:589-590), UDG-M2 (:1011-1012) | settle that `docs/specs/medium.md` is the module's tool catalog (and the guide reads "the app's or module's"), or that the host applies the floor without a per-tool declaration |
| **V-18** | MINOR | **Tracker/state and precedent-precision slips.** (a) `RUNESTONE-GRAPH-CONVERSION` is already ACTIVE while proposal §2.3 says it is "proposed … in this pass" and §1/§4 say nothing is enacted — reconcile to "recorded at intake; cited, not restated". (b) §2.2 lists **eleven** export entries under the words "ten subpaths". | decisions.md; proposal §2.2, §2.3 | correct the wording/counts |

### 4.1 Candidate properties (validity reviewer — property intent)

| ID | Claim | Tag | Disposition |
| --- | --- | --- | --- |
| **MPC1** | No default user-facing surface, and no Medium bus projection or `publicTools` answer, carries the conversation log, primary model output or reasoning; the debug view is operator-gated, GUI-only, audited, off by default and has no MCP tool. | IM | promotion (**UDR-31**) + a module-boundary clause |
| **MPC2** | Medium's effective AI policy (level, `approvalRequired`, debug-view, close-out mode, anticipation) is read only from operator-maintained settings — never a tool argument, bus payload, MCP body or user field — and Medium refuses `AiLevelDenied` at `non-generative-only` identically to the tools it presents. | IM | promotion (**UDR-01**, **UDR-32**) + net-new seam clause (V-1) |
| **MPC3** | Anticipation never lowers an operator gate: under `approvalRequired: true` no auto-answer, auto-interjection, revision forward, context refresh, session seed or stop commits without a human approve. | IM | net-new (V-2) |
| **MPC4** | A presented item's state machine is closed (`pending → approved \| rejected \| revised \| stale`), terminal states are never reusable, every pending item has a max age, and a level lowering makes a now-forbidden item `stale` in the same commit (`ConflictError`, zero mutation). | SM | promotion (**UDR-07**, **UDR-08**) |
| **MPC5** | Implicit approval (mouseover/dwell) never decides an approval-family item; it is a low-priority record that counts only in a managed close-out of user-presented-uncorrected items. | IM | promotion (**UDR-06**, **UDR-36**) |
| **MPC6** | Every Medium→agent mutation leaves a bounded record naming the item, the correlation and the trigger (explicit user act \| anticipation rung). | TP | net-new |
| **MPC7** | The loop-breaker is bounded: never automatic under `approvalRequired`; a stated maximum interjections per session; the forced interjection carries its evidence; a stale trigger never fires. | SM/TP | net-new (V-6) |
| **MPC8** | Anticipation is a closed ordered set whose lowest rung is "off"; no rung grants a capability the operator's level denies; raising anticipation resurrects no dropped or stale item. | SM | net-new (V-2) |
| **MPC9** | The mini-wiki is per-session, local (D2), session-scoped in its addresses, readable by the main model/sub-agents through a named scoped read (not a broadcast), and never a document-flow write unless `full` is configured. | IM | promotion (**UDR-33**) + the seam clause (V-4) |
| **MPC10** | At session wrap: immediate wipe deletes the mini-wiki, its backing records and any behaviour-profile notes derived in that session; managed close-out commits only user-presented-uncorrected items with provenance (through the queue when the flag is on); archival leaves the wiki alive under the cap; app exit triggers none of these. | TP | promotion (**UDR-36**, **UDR-37**) + net-new profile clause |
| **MPC11** | The user-behaviour profile is local, per-app, user-visible and user-deletable, carries a stated retention rule, and its MCP exposure is ruled explicitly — never default-readable. | IM | net-new |
| **MPC12** | No reasoning text, conversation-log text, profile datum or staged payload enters an artifact, a log, or an MCP-exposed projection/read answer. | IM | net-new (V-4/V-15) |
| **MPC13** | The middleman never changes authority: an answer, seed, interjection or stop changes what an agent is *told*, never a level, ceiling, approval state, citation or validation gate; the refusal set is tier-invariant. | IM | promotion (**UDR-13**, **UDR-32**; UDG-M6) |
| **MPC14** | The five-state presentation scheme is a set of semantic state names each consuming app maps to its own validated theme tokens; Medium mandates no palette and touches no render/theme pipeline. | IM | net-new (bounded by **UDG-C7**) |
| **MPC15** | The four surfaces degrade individually and silently: no `contextmenu` primitive (GAP-33) ⇒ no context-menu append and no error; no Familiar ⇒ no Augur presentation post; no declared stage page ⇒ no stage; pane/summary unaffected. | IM | net-new (V-9/V-13) |
| **MPC16** | Medium's absence or disablement never fails boot and never makes a non-AI feature unreachable; the consuming app's presentation layer falls back to its last committed summary or pre-authored panes, and no AI-only surface exists. | IM | net-new (the `Medium` analogue of **UDR-64**) |
| **MPC17** | An explicit stop of Medium ends its own activity and leaves every pending presented item `stale`; an all-stop (which does not stop Medium) commits nothing and is reported with the current state; a stop never resurrects a stale item. | TP | net-new (V-11) |
| **MPC18** | Post-V1 the flows behind these duties are re-authorable as Runestone graphs without redesign — expressed as an enumerable, step-shaped duty surface in the contract. | IM | out-of-scope for v1 (`RUNESTONE-GRAPH-CONVERSION`; V-14) |
| **MPC19** | The context-menu surface (GAP-33), the MCP-readable Emerald review state (GAP-34), the Gnosis per-wiki size read (GAP-35), the Augur→Familiar centralization (Familiar PLANNED) and the graph conversion itself are **not** v1 obligations. | — | out-of-scope |

### 4.2 Validity reviewer — the 14 questions, triaged

- **Q1 package & manifest shape** — *partly answered*: one package + two host-shaped manifests is decided; **missing** from the list are the `panes`/`tiles`/`stage` capability keys (V-9) and the Node `eventSubscriptions` declaration for the reasoning/chat feeds (a closed union, GAP-41 — a build-time risk).
- **Q2 anticipation's home** — open; the guide implies operator-owned, GUI-only, audited if it is AI tooling configuration (V-2).
- **Q3 anticipation's shape** — open, but **preset** is reserved by §1.1 (V-16).
- **Q4 level gate per duty** — *partly answered*: floor = the presented tools' floor, no extra requirement (UDG-C9); a stricter `minLevel` is legal (UDG-L5); staging under the flag is not optional (UDR-06). **Unanswerable**: the `minLevel` declaration home (V-17).
- **Q5 document-flow classification** — *partly answered and it hides a contradiction*: UDG-C9/UDR-32 say all Medium writes are `support-only`; the brief's duties break that in Runestone (V-3) — a ruling, not a spec-gate decision.
- **Q6 approval gating** — *directionally answered*: auto-answer and auto-interjection stage (UDG-L14/UDR-06); implicit approval counts only at a managed close-out (V-7). **Not in the list**: is Medium a **fifth family member** (V-8).
- **Q7 data sources** — open; bounded by UDG-A1/A2 (the module bus is the only inter-module channel; a module's store is not sibling-readable). Should also ask *who emits the reasoning* and *what the payload redaction is* (Node's `event-payload-refused`).
- **Q8 record of presented items** — *partly answered*: four item kinds (UDG-C11), named-target requirement; the audit home is the open half (V-7).
- **Q9 behaviour profile** — open; the guide's implicit constraint is not in the question: reconcile with the **immediate-wipe default** (UDG-C13; §7.1 item 1) and rule its MCP exposure. Add both.
- **Q10 loop/stall detection** — open and **not answerable from the guide** as the brief defines the signal (V-6).
- **Q11 Augur→Familiar** — open; split transport from consumer, name the emitting app namespace, add the matrix row + a Familiar-side obligation (V-13).
- **Q12 stop semantics** — open; the guide's implied answer: agent-execution authorization is carved out (GUI-only, `D4-CARVEOUT-SCOPE` item 2) and the agent-execution contract is a deferred question (V-11).
- **Q13 colour scheme's home** — *answered*: UDG-C7 (MUST NOT) forbids a palette/theme mandate; app-scoped semantic states only (V-16b).
- **Q14 design-for-conversion** — open; the answer is that v1 owes **no** graph authoring (decisions.md), and the code-shape clause is unachievable for a function-string module entry (V-14).

**Questions the proposal missed (validity):**
- **M-1 (V-10)** one `Medium` per app, or one suite-wide?
- **M-2 (V-1)** how does a module learn the consuming app's effective AI policy?
- **M-3 (V-4)** which actor may read the mini-wiki, by which seam?
- **M-4 (V-5)** what does the consuming app show when `Medium` is missing/disabled?
- **M-5 (V-9)** is the presentation node the module's declared pane or the app's layout node — and does a stage need a per-app declared page?
- **M-6 (V-16)** which of Medium's read surfaces are MCP-exposed, and what is the reasoning bus carriage?
- **M-7 (V-12)** the grounding-request duty is an agent-facing mutation not in the classification list at all.

---

## 5. Step 1b — critique review (read-only; verdict **REWORK**)

> The guide's §4.7 middleman is real and overdue, but this proposal puts **a family
> of ~24 duties and four surfaces** into **one** shared module while the only
> shipped precedent (`@auspicion/provident-model-catalog`: 4 units, 458 tests, one
> store root, one read tool, **no UI, no LLM call, no session, no panes**) proves a
> Provident module cannot yet reach a third of them — and four of the brief's duties
> (auto-answer, forced interjection, stop controls, context refresh) are
> agent-execution authority the suite has explicitly left unchartered and that
> `approvalRequired` / `D4-CARVEOUT-SCOPE` item 2 already forbid being automatic or
> MCP-reachable. Rework = cut to the guide's own §4.7 model, split the bidirectional
> set into named decisions with named owners, and price a real unit table.

| ID | Severity | Finding | Evidence | Fix shape |
| --- | --- | --- | --- | --- |
| **C1** | BLOCKING | **The brief's primary data source has no legal channel to a module, and any channel that carries it re-exposes UDG-C8 material.** The shipped module's door set is `{events, storage, tools, settings, dialogues}`; its runtime is `{events?, storage?}` only. "App-internal LLM chat feeds, chain-of-reasoning thoughts, and actions" **is** the C8 triad; the module bus is a **broadcast to every listener on both sides** (UDG-A1). A cross-module read of the raw feed is a new, suite-wide re-exposure. | `src/manifest.ts:364-379`; `src/module.ts:32-33, 56-66`; guide UDG-C8 (:1608-1620), UDG-A1 (:395-402) | name the channel and narrow what rides it — the app publishes a **derived work-state event** (item/step/stage/status/counters), never the log or the CoT; the raw feed is the operator-gated debug view's data; add the C8 non-exposure clause **at the module boundary**, not only at the surface |
| **C2** | BLOCKING | **"Can send answer without waiting" and "automatically interject and force it to address the to-do list" are illegal under `approvalRequired` and are agent-execution authorization under the D4 carve-out.** UDR-06; UDG-L14's shared minimum; `D4-CARVEOUT-SCOPE` item 2 ("the approve/revise/reject decision … together with the agent-execution authorization those decisions guard" is GUI-only). The brief's wording carries no `approvalRequired` qualifier. | guide UDR-06 (:1828), UDG-L14 (:856-897), `D4-CARVEOUT-SCOPE` item 2 (:955-958) | state that **anticipation never overrides `approvalRequired`** (the auto-answer stages to `StagedAwaitingApproval` when the flag is on); classify the forced interjection as execution control (carve-out item 2: GUI-only, human-decided, never automatic, never MCP) |
| **C3** | BLOCKING | **The execution/session owner these duties mutate is not chartered, and the suite has deferred it.** `familiar.md`: "The shared suite-wide agent-execution contract is a **deferred** question"; `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` delegates execution to Horoscope; Runestone's gated tool set is the agent-origin write path. A shared module has **no session identity** and owns no run (`UDR-47`: `ctx.storage` is per module per app; per-approval staging is per principal). "Stop any or all running sessions" is an act on a resource Medium does not own. | `familiar.md:463-472`; decisions.md `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`; `runestone.md:143-152`; UDR-47 | split these five duties out and hand them to the owner — stop/run-control → the execution owner (Runestone/Horoscope); context refresh and session seeding → the app's own agent tool surface; Medium may only *request* and *report*. Rule on "all-stop does not stop Medium". |
| **C4** | BLOCKING | **A durable user-behaviour profile contradicts the confirmed immediate-wipe default, and under D4 it is MCP-readable by default.** The confirmed default close-out mode is **immediate wipe** (§7.1 item 1); UDG-C13 mode 1 deletes "the mini-wiki **and its backing records**"; a profile accumulated from presented items is a backing record. Familiar's profile summary **is** MCP-readable (`familiar_get_profile_summary`) and Familiar's facts are user-authored — Medium's profile is *inferred by observation*, a different privacy class with no carve-out. | guide §7.1 item 1 (:2029), UDG-C13 (:1687-1689); `familiar.md:630-631` | rule whether the profile exists in v1 at all (recommend: defer behind its own decision); if it exists it needs its own decision covering per-app scope (never suite-wide — no shared root, UDR-47), retention, AI-visibility and the deletion path |
| **C5** | STRUCTURAL | **This is a family, not a module.** ~24 duties/surfaces against a precedent of 4 units (one store root, one `read` tool, two settings sections, one projection event, no model call). | brief §2.1; `manifest.ts:364-406`; `package.json:9-54` | name the split: (a) v1 = the §4.7 model; (b) "agent-channel" decision = interception/answers/forwarding/refresh/seeding/stop; (c) "anticipation" decision; (d) loop/stall detection → the run-state owner; (e) profiling deferred; (f) Context-menu append behind GAP-33; (g) Augur→Familiar → an app-level interface owned by the Familiar unit (U7) |
| **C6** | STRUCTURAL | **UDR-31..UDR-37 cannot be wholesale re-homed to the module.** Their `home` column reads "per-app presentation unit" and each checkable is app-scoped (UDG-C11 "nodes **the app's layout declares**"; C13's wrap is an **app** gesture; C14 sizes the **app-local** archive). | guide §6.2 (`:1853-1859`), UDG-C11 (:1665-1667), UDG-C13 (:1687-1699), UDG-C14 (:1717-1721) | keep `home` = the per-app presentation unit and add Medium as the shared **implementation** (two-part home); amend the §6.4 note at gate 2 |
| **C7** | STRUCTURAL | **The Pane and Stage interfaces are not a declared capability of a generic module, and the node belongs to the app's layout.** UDG-C2 refuses `pane-zone-undeclared` / `template-stage-not-a-page`; the shipped manifest declares no panes/templates; GAP-36's note records "app-origin `panes`/`templates`/`tiles`" as a module's only UI capability on Node. **Nothing in `docs/defects.md` files this as a defect** (unlike GAP-33 for the contextmenu). | guide UDG-C2 (:1384-1392); `src/manifest.ts:364-379`; `docs/defects.md:844` | either file the foundation defect (a `panes`/template capability + declared zone contract for a **generic** module, twin hosts) as a new GAP, **or** state that every consuming app declares Medium's pane/stage node and owes a per-app amendment before any surface renders — Medium's v1 then ships **no surface of its own** (model, store, projection, settings section, like the catalog) |
| **C8** | STRUCTURAL | **"All presented items get approve/reject/revise + comment" makes summary items approval-family members — and the family's metadata-only rule breaks UDG-C11.** UDG-L14's shared minimum includes "Metadata-only rendering. Candidate payloads and source text are never rendered", expiry, a bounded queue (`OversizeInput`), no self-approval — none meaningful for a summary line. The family has **four named members**; UDG-C11 already defines the summary's interaction semantics. | guide UDG-L14 (:895-897, :861-866), UDG-C11 (:1659-1671), UDG-C13 (:1690-1695) | reuse the *vocabulary* for interactions on summary items; state a summary item is **not** an approval-family member, creates **no** pending queue and no `reviewId`; only genuinely staged agent-facing changes take family semantics |
| **C9** | STRUCTURAL | **Implicit approval (mouseover/dwell/focus) must never be authority.** The brief makes dwell "implicit approval"; UDG-C13 mode 2 commits exactly the "user-presented and **uncorrected**" items as main project facts, gated by `approvalRequired` by default. A user who opens the pane and walks away would "implicitly approve" everything. Recording a hover is personal-data telemetry, and UDG-L14 audits *decisions*. | guide UDG-C13 (:1690-1695), §7.1 item 3 (:2032-2033), UDG-L14 (:893-894) | pin that attention signals never satisfy a close-out commit, an `approvalRequired` gate or any authorization; they may only order/suppress presentation; if kept they are bounded, non-audit, user-clearable |
| **C10** | STRUCTURAL | **There is no session identity and no wrap event at a module boundary.** UDG-C13's design rests on "the wrap gesture is distinct from app exit"; the mini-wiki must be **session-scoped**; a module's store is per app, not per session (UDR-47), and no module door carries a session id. | guide UDG-C13 (:1699-1701), UDR-33 (:1649-1654), UDR-47; `manifest.ts:364-406` | name the session-scoping mechanism as a **precondition** (an app-published wrap/session event, or a host-issued session id on the envelope); if neither exists, file it as a foundation defect |
| **C11** | STRUCTURAL | **Medium is a new, trusted-looking user→agent channel with no instruction-provenance rule.** The brief feeds app content into Medium's model and has Medium "forward user corrections, comments, revision requests" to agents, with auto-send under high anticipation; UDG-L11's deterministic-vs-approval distinction governs *writes*, not instruction provenance. | guide UDG-L11 (:649-657) | require every Medium-origin message to an agent to carry a **user-origin record** (item id + the user gesture that produced it); a Medium-origin directive without one is refused by the receiving agent; Medium's own model output is never forwarded as free-text instruction |
| **C12** | STRUCTURAL | **"External MCP-driven events tapped from the app event channel" and the Augur→Familiar interface conflate the two buses.** UDG-A1/A2/A3: the module bus is in-app and broadcast; `ctx.call` never leaves the module; **inter-app is Augur** and "the module bus MUST NOT be used as an inter-app transport" (UDR-19). | guide UDG-A1/A2/A3 (:395-416), UDR-19 (:1841) | state the boundary — Medium consumes **in-app** bus events only; drop the Augur→Familiar interface from this module's contract (an app-level interface owed by the Familiar unit U7; "presentation options" has no referent in `familiar.md`'s 21-tool MCP surface) |
| **C13** | STRUCTURAL | **"New ground or graph connections" is undefined, and the suite already attributes stagnation alerts elsewhere.** `architecture-overview.md` describes Runestone as the studio for "running and monitoring agent ecosystems … **live work state and stagnation alerts**", while `runestone.md` contains **zero** occurrences of `stagnat`/`loop`/`stall`. | `docs/architecture-overview.md:203-207`; `runestone.md` (grep) | (a) file the registry-vs-contract discrepancy; (b) rule the owner (recommend Runestone's run-state, not Medium); (c) if Medium retains it, define the signal as a **declared counter over run-state events** with an operator-set threshold and a stated false-positive bound |
| **C14** | STRUCTURAL | **A false-positive loop detection that *forces* an agent to address its TODO list is an authority act — and it makes a `fast`-tier model govern a `heavy`-tier run.** UDG-M6/UDR-13: "a tier never changes authority" and "the refusal set is **tier-invariant**"; the middleman defaults to `fast` (UDR-32). | guide UDG-M6 (:1242-1248), UDR-13 (:1835), UDR-32 | the detection is **deterministic over declared counters** (no model call in the decision); the intervention is a **user prompt only** in v1; delete "force it to address the to-do list" |
| **C15** | STRUCTURAL | **The five-state colour scheme is a theme-token mandate from a suite module, and it encodes state in hue and motion alone.** UDG-C7 (MUST NOT): "This rule authorizes **no** palette or theme-token mandate. Theme tokens remain **app-scoped**", refusing `render-style-refused`/`view-theme-refused`; the banner palette is not in-app chrome; no contrast floor and no reduced-motion rule exists anywhere. | guide UDG-C7 (:1452-1463) | state five **semantic state names** (immediate / blocking / running / pending / done) as an enum the module emits, with a per-app rendering duty; the palette stays the app's; add the property "state is legible without colour and without motion" |
| **C16** | STRUCTURAL | **"Expanding a grounding section with no grounding is a direct request to Medium and the agent" is an unbounded agent-facing prompt loop.** An accidental expand would emit an unsolicited request to another principal, and each answer invites another expand. | brief §2.1 guideline 1 | bound it (per item, per session), stage it under `approvalRequired` (an AI-origin-to-agent request), and record it |
| **C17** | SHOULD-FIX | **The anticipation setting's home, owner and carve-out status are unanswered — and by D4's default an *agent* could set it.** UDG-L8: AI configuration is operator-owned, per-app, admin-gated, audited, "No per-user override exists and none may be added without a new decision". UDG-L17's exact carve-out list names the level, flag, ceiling, mapping, override, audit view, debug view — **not** anticipation. | guide UDG-L8 (:698-715), UDG-L17 (:946-971) | either add anticipation to `D4-CARVEOUT-SCOPE` (a decision row + item-1 amendment) or make it an operator-owned per-app setting beside the level; pin that **no MCP surface can raise anticipation** |
| **C18** | SHOULD-FIX | **§2.2 invents a `minLevel: support-only` declaration "on every Medium tool" — the guide's floor is not a declaration, and in Runestone it is `full`.** UDG-C9: the middleman "adds **no extra level requirement of its own**"; `runestone.md` §4.5.3: "for Runestone that floor is the AI-bearing execution tool set's floor — **`full`** under the declared document flow". A shared module hardcoding `support-only` would be a level regression, an extra requirement of its own, and a violation of UDG-L8's per-app ownership. | guide UDG-C9 (:1628-1633); `runestone.md:654-657` | strike the invented declaration; state that the floor is **resolved per consuming app** and that Medium's own tools carry no app-independent `minLevel` |
| **C19** | SHOULD-FIX | **The document-flow classification of a *forwarded* request is answered by omission, and answered wrongly.** UDG-L3 classifies **writes** against the app's declared node/edge kinds; Medium's agent-facing duties write nothing into any flow — they are messages whose *effect* is gated by the receiving app; UDR-32 fixes Medium's own writes as session/derived. | guide UDG-L3 (:635-640), UDR-32 | state that Medium's own writes are session/derived (`support-only`), a forwarded request is a `support-only` message, and its effect is classified and gated **by the receiving app** — Medium neither gains `full` nor launders a `full` write |
| **C20** | SHOULD-FIX | **Undefined/banned vocabulary enters the contract before gate 2** — "anticipation", "high anticipation", "session", "subagent", "presentation options", "new ground or graph connections"; "session" is used for two different things (an agent run vs the user's app session that C13's wrap governs). | guide §1.1 vocabulary discipline (:95-128) | define or strike each noun at gate 2; "session" needs two distinct words |
| **C21** | SHOULD-FIX | **§3's unit list under-prices the module by roughly an order of magnitude.** The precedent is 4 units / 10 source files / 21 test files / 458 tests for **no** model call, **no** UI, **no** session, one tool, one store root. §3 omits a **second** (session) store, the profile store, the anticipation setting, the loop detector, four surfaces, and — the delta nothing in the precedent covers — **the suite's first shared module that calls a model provider** (a provider door, a tier declaration, a call record naming tier + role, UDR-32/UDR-44). | `package.json:9-54`; guide §6.4 (:1971) | re-cut §3 into a per-unit table with owners and a prose/code split, in the catalog review's §6.1/§6.2 form |
| **C22** | SHOULD-FIX | **"Report on the stop and the current state" has no renderer and no declared node** — all four surfaces are unavailable in v1 (C7, GAP-33, Familiar absent); UDG-C2 refuses rendering into an undeclared node. | guide UDG-C2 | state that the report is a presentation item in the same model, rendered by the app's declared node |
| **C23** | SHOULD-FIX | **§2.3's reading of `RUNESTONE-GRAPH-CONVERSION` is unfalsifiable in form and misses what actually blocks conversion.** "Opaque imperative code a graph could not express" is not a checkable property. What makes conversion impossible later is: (a) duties fused into one ambient "watch the bus and act" runtime; (b) undeclared decision inputs (timers, dwell counters, focus state); (c) app-specific branches grown inside the shared module by the per-app amendments; (d) session identity known only to the app. | decisions.md `RUNESTONE-GRAPH-CONVERSION` | replace it with a checkable obligation — a **duty table** (name, declared inputs, outputs, refusal set, side-effect class, level, approval status) plus each duty a pure step over declared inputs, no ambient reads; restate that no graph runtime, no per-flow customization and no Runestone dependency is owed |
| **C24** | MINOR | **The 14 open questions need triage: three already answered, four the wrong question, four missing.** *Answered:* Q4 (C18), Q11 (C12), Q14 (decisions.md), Q6's document-flow half (C19). *Wrong question:* Q3 presupposes the answer — the real question is *owner* (C17); Q6 presupposes presented items are family members (C8); Q12 should be "does the suite charter an execution owner at all?" (C3); Q13 is answered by UDG-C7 — the real question is whether the scheme is a semantic enum (C15). *Missing:* (i) what channel carries the work state (C1); (ii) who owns loop detection (C13); (iii) does Medium's prompt (the suite's most sensitive corpus) leave the machine — UDG-C8 keeps CoT from the **user**, nothing keeps it from a **provider** (state the egress bound; a hosted middleman model is an explicit opt-in); (iv) the profile-vs-immediate-wipe conflict (C4). | guide §1.1, §4.2, §4.4, §4.7 | re-issue §2.6 with those four added and the answered ones struck |
| **C25** | MINOR | **"published source-available" drifts from D1's vocabulary** — the package is `"license": "AGPL-3.0-only"`, `"publishConfig": {"access": "public"}`; D1 is "open-source first". | `package.json:6,75-77`; decisions.md D1 | write "published under AGPL-3.0-only (D1)" |

### 5.1 Critique — the v1 cut-line proposal (the smallest honest v1 that still honours §4.7)

**In v1 — the §4.7 model and store, exactly the shape the catalog shipped:**
1. Package + two per-host manifest emitters; capabilities `{settings, storage, tools, publicTools}` only — **no panes, no templates, no dialogues, no model call**.
2. The **presentation-item model**: item kinds + schema + the interaction record (explicit vs attention, per C9) + the user-origin record (C11) — pure, property-testable.
3. The **session-scoped store** layout (`ctx.storage('medium')`), the three wrap modes as a closed state machine, the archival guardrails (sizing the app-local archive, per GAP-35's scope note), and the retention/wipe behaviour.
4. The **bus projection** the consuming app reads to render its own declared pane/stage node (`quiet: true`) — Medium ships no surface; the app's layout declares the node (C7).
5. The **settings section** carrying only the close-out mode + guardrail config (already ruled, §7.1), each host-shaped.
6. The **no-AI-only degradation** clause (C12) and the **debug-view** carve-out statement (C8's operator-gated, GUI-only, audited, off-by-default affordance).

**Deferred, with the reason:** auto-answer / auto-interjection (C2); stop controls, session seeding, context refresh (C3); the behaviour profile (C4); loop/stall detection (C13/C14); Context-menu append (GAP-33); Augur→Familiar (C12); anticipation (C17); the five-state scheme (C15); the Runestone-graph conversion (post-V1).

**4 units or 14?** As scoped, **~14**. As cut above, **4** — matching the catalog precedent unit-for-unit, the only evidence the suite has for what a Provident module can do today.

### 5.2 Candidate properties (critique reviewer — property intent)

| ID | Claim | Tag | Disposition |
| --- | --- | --- | --- |
| **MPC-01** | Every write Medium makes lands in its own session-scoped store or in an app-declared presentation node — never a document-flow node, never authority. | IM | promotion (**UDR-32**) |
| **MPC-02** | A shared module declares no app-independent level floor; the middleman's floor is the floor of the tools it presents in that app, and no duty may run below it. | IM | net-new |
| **MPC-03** | When `approvalRequired` is on, no Medium duty produces an authoritative agent-facing effect without a human approve; anticipation never overrides the flag. | IM | net-new |
| **MPC-04** | Attention signals (hover, dwell, focus) never satisfy an approval, a close-out commit, or an authorization. | IM | net-new |
| **MPC-05** | A presentation item's interaction state is closed: `presented → answered \| corrected \| dismissed \| superseded`; terminal states are never reusable; a late interaction on a superseded item refuses with zero mutation. | SM | net-new |
| **MPC-06** | A Medium-origin message reaches an agent only with a user-origin record; a Medium-origin directive without one is refused by the receiver. | TP | net-new |
| **MPC-07** | No Medium model call carries an unredacted, unbounded window; C8-protected material (log, primary output, reasoning) never leaves the machine through the middleman without the operator's recorded hosted opt-in. | IM | net-new |
| **MPC-08** | The behaviour profile, if it exists, is per-app (never per-user or suite-wide), is deleted with the session under immediate wipe, and is MCP-readable only under a recorded carve-out naming it. | IM | net-new (deferred-with-C4) |
| **MPC-09** | No MCP tool can raise anticipation; no agent-origin call can change any Medium setting; every change is audited. | IM | net-new (pending C17) |
| **MPC-10** | A Medium-origin stop request never lands between a staged approve and its commit (the settle-before-answer barrier extended to stops). | TP | promotion (**UDR-08**) |
| **MPC-11** | An all-stop leaves no AI-bearing component able to act; a Medium exemption from all-stop is not a licence to interject afterwards. | IM | net-new (needs a user ruling, C3) |
| **MPC-12** | A loop/stall decision is deterministic over declared counters with an operator-set threshold; it may prompt the user, never force an agent; it fires at most once per (session, window). | IM/TP | net-new (deferred, C13/C14) |
| **MPC-13** | An expand-with-no-grounding request is bounded per item and per session and stages under `approvalRequired`. | TP | net-new (deferred, C16) |
| **MPC-14** | The debug view is operator-gated, GUI-only, audited, off by default, never MCP-settable — including at the module boundary. | IM | promotion (**UDR-31**) |
| **MPC-15** | The mini-wiki is session-scoped and reachable only through a door the consuming app declares; the module's own storage root is `storage-unknown` to siblings. | IM | promotion (**UDR-33**) |
| **MPC-16** | The wrap gesture is app-origin and distinct from app exit; managed close-out commits only user-presented-and-**uncorrected** items, with provenance, under `approvalRequired`. | SM | promotion (**UDR-36**) |
| **MPC-17** | At `ai-disabled`, `non-generative-only`, or with the provider removed, Medium presents nothing and the app stays usable; no AI-only surface. | IM | promotion (**UDR-35**) |
| **MPC-18** | A module never emits an inter-app event; the module bus is never used as an inter-app transport; Augur-side presentation is an app duty. | IM | promotion (**UDR-19**) |
| **MPC-19** | Medium's state enum is legible without colour and without motion; the module owns no theme token. | IM | promotion (UGDG-C7 as a register row) |
| **MPC-20** | Every duty's decision inputs are declared; no duty reads ambient state (timers, dwell, focus, app internals) outside its declared ports. | TP | net-new (the design-for-conversion property, C23) |
| **MPC-21** | Anticipation is a closed set of named rungs; an unknown rung refuses at the settings write; a rung change is audited; a rung can only narrow what is automatic, never widen past `approvalRequired`. | SM | net-new (pending C17) |
| **MPC-22** | Session seeding, stop control, context-menu append, Augur→Familiar presentation, the profile's retention policy, and the graph conversion. | — | **out-of-scope** (C3, GAP-33, Familiar absent, C4, decisions.md) |

### 5.3 Critique — checks that came back sound

- **Not reopened by the brief:** UDG-C8's *surface* non-exposure — the brief never asks the user to see the raw log; the proposal's summarise-then-present posture is consistent with UDG-C9. C8 is reopened only at the **transport** level (C1).
- **Correctly cited, not restated:** `MEDIUM-MODULE`, §4.7 UDG-C8..C14, `PROVIDENT-MODULES-HOME`, the two-per-host-manifest rule, `MODEL-CATALOG-001`/CR-26, `RUNESTONE-GRAPH-CONVERSION`.
- **The catalog dependency is properly soft:** `requires.modules: []` in both emitters matches UDG-L18.
- **The module's export inventory and test count in §2.5** match the shipped package (11 export keys, `.` + 10 subpaths; 458 tests / 21 files).
- **The brief's Emerald interface** is cited accurately against `emerald.md` §4.6.3 (the vocabulary `approve|revise|reject` + comment, no `retry`).
- **"At least Support-only" as a run-condition** matches UDG-C9 (the finding C18 is about turning it into a `minLevel` declaration).
- **`tierDefault: fast` + "never changes authority" + "never full"** are already ruled (UDR-32).
- **No credentials in a module**, `host:operator/<alias>` host-resolved, AGPL-3.0-only, local-first: the proposal honours `PROVIDENT-MODULES-HOME`.
- **Gate discipline:** the document is PROPOSAL-status, enacts nothing.
- **The GAP inventory in §2.5 is accurate** (GAP-33/34/35/41/42).
- **Unverified (flagged):** `../Provident-Electron`/`../Provident-Node` were not readable from the critique sandbox — C7, C10 and C21 lean on those corpora and should be re-checked at the architecture review.

---

## 6. Step 2 — architecture review

- **Verdict: PROCEED-WITH-RESHAPES** — resolving validity's *NOT VALID AS STATED* and critique's *REWORK* into one position: **the `Medium` module is not one v1; it is a family split into one v1 module, two consuming-app obligations, three foundation defects and four parked decisions.** Nothing in the brief is a design flaw; every blocking finding is a *seam* the proposal does not own.
- **Evidence base this pass:** `docs/specs/medium-proposal.md`; `docs/specs/medium-review.md` §4/§5; `docs/specs/unified-design-guide.md` (§1.1, §4.2.1/§4.2.1.1, §4.2.3 UDG-L8/L9/L10/L13/L18, §4.2.4 UDG-L2/L4, §4.2.5 UDG-L14, §4.2.6 UDG-L15, §4.2.8 UDG-L17, §4.3.2 UDG-M2/M12, §4.3.6 UDG-M6, §4.4 UDG-C1–C7, §4.7 UDG-C8–C14, §5 shared-module note, §6.1, §6.2 **UDR-01..UDR-64**, §6.3, §6.4, §7.1–§7.4); `docs/decisions.md` (D1–D4, `D4-CARVEOUT-SCOPE`, `PROVIDENT-MODULES-HOME`, `MEDIUM-MODULE`, `MODEL-CATALOG-001`, `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, `RUNESTONE-GRAPH-CONVERSION`); `docs/specs/centralized-model-catalog-review.md` §5–§7 (the register and unit-table precedent); `Provident Modules/provident-model-catalog/src/{manifest,module}.ts`; `Provident Modules/Medium/` (README + LICENSE only — no package yet); `docs/specs/runestone.md` (§2.2, §4.4.3, §4.5.3, §4.7.3, RSC-10); `docs/specs/familiar.md`; `docs/architecture-overview.md` §4/§5/§6.7; `docs/defects.md` (GAP-33..42); `docs/pending.md` (S3, S4, D18, D19).
- **Four step-1 findings corrected on evidence (both host corpora read directly this pass):**
  1. **C7 is wrong on the capability and right on the ruling.** Both hosts *do* admit a module-declared surface: `ModuleCapabilities.panes|zones|templates|tiles` (`../Provident-Electron/src/shared/types.ts:558-617`) and `CAPABILITY_KEYS` including `tiles/panes/zones/templates` (`../Provident-Node/src/host/modules/manifest.ts:136-153`, with `validateTiles`/`tiles-declaration-refused`). What forces the ruling is **layout authority**: Electron's `tiles` is "the ONE layout authority the host paints from … a zone/stage/lane the tree does not name is refused by name" (`types.ts:612-617`). A module-declared pane the app's tile tree does not name still refuses. **So the app declares the node — by host grammar, not by missing capability**, and **no GAP is owed for the capability**. (GAP-44 below is re-scoped to the *Node-side admission parity* question instead.)
  2. **V-1 is confirmed by direct read, not inferred.** `MainHalfCtx` is eleven keys — `store, node, declare, tool, service, storage, dialogue, events, auth, content, log` (`../Provident-Electron/src/shared/module-contract.ts:346-382`), **no `action`** (GAP-42 stands) and **no policy/AI member**. `auth` is the session's role view only (`:374-375`). There is no door by which a generic module learns the app's operator-owned AI policy.
  3. **The C21 "missing piece" dissolves if v1 makes no model call.** The precedent (`provident-model-catalog`) proves 4 units for no model call, no UI, one store root, one tool. v1 as cut below (`§6.5`) matches it unit-for-unit **including** that absence — and the reason is architectural, not budgetary: v1's summary is **app-derived** (C1's channel ruling, §6.2 S-3), so no provider door, no tier declaration, no call record in v1.
  4. **C7's "nothing in `docs/defects.md` files this" verified true** (grep `panes|templates|tiles` over `docs/defects.md` → one hit, the GAP-36 note), so the *filing* observation stands even though the capability conclusion does not.

---

### 6.1 The verdict and the shape

**The `Medium` module is a family, split four ways with named owners.** `v1` is **the guide §4.7 model-and-store cut** — the running summary's items, the session-scoped mini-wiki, the three wrap modes, the archival guardrails, the derived work-state channel, the bus projection, one operator settings section; **no surface of its own, no model call, no agent-facing mutation.**

| Piece | Owner | State |
| --- | --- | --- |
| **v1 `Medium` module** — package, two host-shaped manifests, presentation-item model, session-scoped store + wrap modes + guardrails, bus projection + read alias, operator settings section | `Provident Modules/Medium/` (`@auspicion/provident-medium`), units `MED-M1..M4` | **v1**, prose + 4 TDD code units |
| **The presentation node** — declared pane/stage ids, the layout census, the pre-authored fallback | **the consuming app** (per-app amendment, `MED-U2`) | owed by each adopter; **v1 ships no surface** |
| **The effective AI policy** (level, `approvalRequired`, debug-view state, anticipation) | **the app's operator storeroom** (UDG-L8/L9) + **the host** composes a read seam | seam **GAP-43**; v1 degrades to the UDG-L12 default |
| **Session identity + the wrap event** | **the app** publishes `sessionRef` + the wrap gesture | **GAP-45** for a host envelope id |
| **Agent-facing mutations** — auto-answer, interjection, stop/run-control, session seeding, context refresh | **parked decision `MEDIUM-AGENT-CHANNEL` (D20)**; stop/run-control → the run-state owner; seeding/refresh → each app's own agent tool surface | not v1 |
| **Anticipation** (the autonomy lever) | operator-owned, per app, in the AI-policy record | **parked `MEDIUM-ANTICIPATION` (D21)**; v1 ships **no rung** |
| **Loop/stall detection** | **the run-state owner (Runestone)**; delete the forced interjection | **GAP-46** (registry-vs-contract discrepancy) |
| **The behaviour profile** | nobody in v1 — a durable profile is a backing record under the confirmed immediate-wipe default | **parked `MEDIUM-BEHAVIOUR-PROFILE` (D22)** |
| **Context-menu append** | foundation | **GAP-33**, deferred; **GAP-44** re-scoped below |
| **Augur → Familiar presentation** | **Familiar** (guide unit **U7**), an app-level edge | cut from this module |
| **The Runestone-graph conversion** | post-V1 | `RUNESTONE-GRAPH-CONVERSION` — *recorded at intake; cited, not restated* |
| **The provider door / the `fast` model call** (UDG-C9's tier + catalog clause) | deferred with the model call | **parked `MEDIUM-MODEL-CALL` (D24)** |

---

### 6.2 The seam rulings (the questions the proposal cannot settle alone)

Each ruling names the clause it leans on; the ones needing a *user* ruling are marked → **§6.8**.

**S-1 · The effective AI policy seam (V-1 / M-2).** A module may not read the app's operator record (UDG-L9's no-MCP-path storeroom; UDR-01/UDR-10 make the level operator-only, and UDR-11 makes it *not a foundation feature*). **Ruling: the host composes an *effective AI policy* at activation** — `{level, approvalRequired, debugViewOn, anticipationMode}` — **and exposes one read-only door for it**, so that the module never re-reads a store it does not own. **Absence is not a refusal**: by UDG-L12 the effective default is `ai-disabled` + `approvalRequired: false` and the debug view is off (UDG-C8), so the module **presents the last committed summary only** and every duty that needs a higher level refuses `AiLevelDenied {configured:'ai-disabled'}` — **no new refusal name**. **The foundation owes a door and there is none today** (verified, §6 preamble 2) → **file GAP-43**, owned `../Provident-Electron`, twin `../Provident-Node`. The door's name must be **AI-free** (`ctx.operatorPolicy(name)`-shaped) or UDR-11's grep checkable breaks (`tier|model|llm|aiLevel|provider` → 0 in foundation `src/`); the *AI* meaning lives in the suite spec, not the foundation. **Not a v1 blocker** — v1 degrades cleanly; it gates the approval-staging, debug-view and agent-channel units.

**S-2 · Presentation-node ownership (V-9 / C7 / M-5).** → **MQ-3**. **Ruling: the app declares the node; Medium ships no surface in v1.** Three grounds, in order of force: (i) the host's tile layout is *the ONE layout authority* and a zone/stage/lane the app's tree does not name **refuses by name** (`types.ts:612-617`) — so *either* route needs the app's layout act anyway; (ii) UDG-C2 renders only into "a node id the app's layout declares", refusing `pane-zone-undeclared` / `template-stage-not-a-page`; (iii) **UDR-34's `home` is the per-app presentation unit** and UDG-C12's "the app MUST stay usable … last committed summary or pre-authored panes" is the *app's* duty — a module-declared pane makes the app's no-AI-only-surface story the module's. Corollary: **Runestone's census is frozen at 8 panes / 1 stage (RSC-10)** — an adopter's pane is a *census change*, priced in its own unit, never free. What the consuming app owes: a per-app amendment naming its declared pane/stage ids, its census delta, its pre-authored fallback nodes, and the work-state event it publishes. **C7's "not a declared capability" is withdrawn** (verified both hosts admit it) — so **GAP-44 is re-scoped** to the *Node* admission-parity question only, and is a SHOULD, not a v1 blocker.

**S-3 · The work-state channel (C1 / M-3).** **Ruling: the app publishes a *derived work-state event*; the C8 triad never rides a bus.** The module bus is a broadcast to every listener on both halves (UDG-A1) and a cross-module feed read is a new suite-wide re-exposure of exactly what UDG-C8 withholds (UDG-C8 / UDR-31). **Declared payload members only: `{schemaVersion, sessionRef, itemKind, itemId, state, status, seq?, counters?}`** — where `itemKind ∈ {state, assumption, open-question, goal/todo}`, `state ∈` the five semantic states (§6.2 S-10), `counters` is an integer bag. **No `text` of any kind.** A bus projection is acceptable **because it is derived** — and the non-exposure clause moves to the **module boundary** as a schema sweep (MC-1, MC-14): no Medium bus projection, store document or `publicTools` answer carries the conversation log, the primary model output or reasoning; the raw feed is the operator-gated debug view's data and nothing else's. **The mini-wiki read seam** (UDG-C10's "readable by the main model or sub-agents") is **a named scoped read the app declares** — the app's own store + its agent tools — never a broadcast; Medium's `ctx.storage('medium')` root stays `storage-unknown` to siblings (UDR-47's precedent). **Answer to M-3: the actor is the app's main model and its sub-agents, by an app-declared agent tool, over session-scoped addresses; Medium never exposes wiki content on the bus.**

**S-4 · Session identity and the wrap event (C10).** → **MQ-5**. **Ruling: app-published in v1; the host envelope id is filed as GAP-45.** No module door carries a session id and `ctx.storage` is per module per app (UDR-47), so `sessionRef` is a **derived-bus member the app publishes**, and the wrap gesture is an app-origin act (UDG-C13 already forbids reading app exit as a wrap). The store keys every document `session/<sessionRef>/…`; **without a `sessionRef` the module refuses the write `ValidationError {field:'sessionRef'}`** (reused name, new field — §6.1) and presents nothing. **Honest cost:** the three wrap modes are not exercisable until an app publishes `sessionRef` — so `MED-M3` is **gated on MQ-5**. Vocabulary: this is the **working session**; an agent's execution is an **agent run** (C20's two nouns).

**S-5 · Anticipation (V-2 / C17 / C18).** → **MQ-6**. **Owner: the operator, per app**; **home: the same no-MCP-path operator record as the level** (UDG-L8, UDG-L9); **carve-out: `D4-CARVEOUT-SCOPE` item 1 gains it** (UDG-L17's exact list names the level, flag, ceiling, mapping, override, audit view and debug view — **not** anticipation, so by D4's default an agent could set it today); **no MCP surface may read or raise it**; **shape: a closed ordered set of *anticipation modes*** — `off < draft < assist < auto` — refusing an unknown mode at the settings write `ValidationError {field:'anticipationMode'}`, audited, and **narrowing only**: **no mode may lower `approvalRequired`** (UDG-L14, UDR-06), and raising it **resurrects no dropped or stale item** (UDR-08). "Preset" is reserved for the five AI-level names (§1.1) — **"anticipation mode", not "preset", not "rung"**. **v1 ships no mode** (parked D21); the shape is pinned now so the parked decision is a yes/no.
**The level floor (V-3 / C18) — confirmed, with one clause change and one correction.** UDG-C9's floor is a **run-condition, not a declaration**: a shared module's tools carry **no app-independent `minLevel`**, and §2.2's "`minLevel: support-only` on every Medium tool" is **struck** — Runestone's own contract already resolves the floor for its app to **`full`** (`runestone.md` §4.4.3/§4.5.3, flagged open at §4.7.3 item 7). **Two guide clauses must change:** (a) **UDG-C9**'s checkable *"every tool it presents has `minLevel ≥ support-only`"* → *"every tool it presents declares a `minLevel`, and the middleman runs at **the presented tool set's floor in that app**"*; (b) **UDG-L2(d)** refuses *"a per-tool `minLevel` on a tool absent from the app's declared tool catalog"* — a module's tools live in the module's spec, so it reads **"the app's or the module's declared tool catalog"**, settling V-17.

**S-6 · The approval family (V-8 / C8 / V-7 / C9).** → **MQ-12**. **Ruling: Medium's presented-item decisions are *not* approval-family members; the family stays four** (UDG-L14). A summary item creates **no pending queue entry, no `reviewId`, no `StagedAwaitingApproval`** — UDG-L14's shared minimum is meaningless for a summary line (metadata-only rendering, expiry, bounded queue, no-self-approval), and **UDG-C11 already defines the summary's interaction semantics**. Medium **reuses the vocabulary** `approve | revise | reject` + comment (the Emerald precedent the brief names, `emerald.md` §4.6.3) on summary items. Only a **genuinely staged Medium-origin change** — which v1 has none of — takes family semantics (`pending → approved | rejected | stale`, UDR-07/UDR-08). **Where the interaction record lives: Medium's own session-scoped store**, not the guide's ring — UDG-L13 records *"the ring gains exactly one more record type"* and that one was spent on the catalog's `tier-default-override` (UDG-M13), and UDG-L13 says app-level review events "remain the app's own audit path". A genuinely staged change writes the **app's** review queue and the **app's** audit path. **Implicit approval means exactly one thing**: a **non-authoritative attention record** that counts **only** in a managed close-out of user-presented-and-**uncorrected** items (UDG-C13 mode 2, UDR-36) — **never** an approval-family decision, never a close-out commit, never an authorization (UDG-L14). Attention signals, if kept at all, are bounded per item, non-audit, user-clearable, and may only order or suppress presentation.

**S-7 · The agent-facing duties (C2 / C3 / C11 / C19).** → **MQ-7, MQ-8**. **Owner: split, and none in v1.** Stop / run-control → **the run-state owner** (Runestone's run-control transitions; execution itself is `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` → Horoscope, and "the shared suite-wide agent-execution contract is a **deferred** question"); context refresh and session seeding → **each app's own agent tool surface**; Medium may only **request and report**. **The classification of a forwarded request (C19):** Medium's **own write** is session/derived — classified at the floor its presenting app resolves, never a document-flow write; the **forwarded request is a message** whose *effect* the receiving app classifies and gates (UDG-L3). **Medium neither gains `full` nor launders a `full` write.** **The user-origin record requirement (C11):** every Medium-origin message to an agent carries `{itemId, sessionRef, actorGesture, at}`; a Medium-origin directive without one is **refused by the receiver**; Medium's own model output is **never** forwarded as free-text instruction (MC-12, UDR-71).

**S-8 · Availability (V-5 / C12 / M-4).** **Ruling: `requires.modules: []` in both emitters** (the shipped catalog emits exactly that — `src/manifest.ts:361`) and the reading is *"MAY read on the bus; no hard `requires.modules` edge; absence degrades"* — **§2.2 miscites the mechanism** and must be re-worded: `requires.modules` **is** the hard-edge mechanism, the soft read is the bus projection (UDG-L18's checkable is literally "no app manifest carries `requires.modules: [{name:…}]`"). **Medium's own absence has no rule and gets one**, the analogue of UDR-64 (**MC-20 → UDR-76**): a missing or disabled `Medium` **never fails boot and never makes a non-AI feature unreachable**; the app shows its **last committed summary** or its **pre-authored panes**; **no AI-only surface** (UDG-C12). **Answer to M-4: the app's last committed summary, never a blank screen, never an error surface.**

**S-9 · D4 parity (V-15) — the surface-by-surface declaration.**

| Surface | v1 | MCP parity | Ground |
| --- | --- | --- | --- |
| **Pane** (summary items) | content is Medium's projection; **node declared by the app** | **yes** — a read-only `publicTools` alias returning item metadata + the semantic `state`; never C8 material | D4; UDG-L17's "everything else stays MCP-exposed"; MC-14 |
| **Stage** (deep review) | **deferred** with the app's declared stage page | not applicable until it exists | UDG-C2 `template-stage-not-a-page`; Runestone's RSC-10 census |
| **Context-menu append** | **absent** | n/a — the surface does not exist | GAP-33 |
| **Augur → Familiar** | **cut from this module** | n/a — an app-level edge, Familiar's | UDG-A3 / UDR-19; `familiar.md` has 0 "middleman" |
| **Debug view** | operator-gated, GUI-only, off by default, audited | **carve-out** — no MCP tool may exist, at the module boundary too | UDG-C8 / UDR-31; `D4-CARVEOUT-SCOPE` item 1 |
| **The state scheme** | a semantic enum carried in the read answer as text | **yes** — it is a non-carve-out datum | UDG-C7; MC-14 |

The sweep: a **tool-catalog sweep** (no MCP tool reads or writes a Medium setting, the debug view, or the anticipation mode) plus an **authored-forest sweep** (no unanchored free-text input; every presented item is a named target).

**S-10 · The five-state scheme (V-16 / C15).** → **MQ-11**. **Ruling: a semantic state enum, not a palette.** Medium emits `state ∈ {immediate, blocking, running, pending, done}` per item; **the app renders it** with its own validated theme tokens and owns motion. **Medium mandates no palette, no token, no contrast value, no motion** — UDG-C7 (MUST NOT) authorizes "no palette or theme-token mandate. Theme tokens remain app-scoped", and refuses `render-style-refused`/`view-theme-refused`. The brief's "pulse red / soft-pulse blue" cannot be a contract datum (motion is the app's) — which is exactly why the two blue states must be **distinct enum values**, not one value distinguished by animation. **Property: the state is legible without colour and without motion** (MC-18 → UDR-74) — each state carries a text label. **The solid-vs-outline blending question in the brief is an app-side theming question**; the guide authorizes no contract rule for it, and answering it would be the very mandate UDG-C7 forbids → recorded, not ruled.

**S-11 · Design-for-conversion (V-14 / C23).** **Ruling: the checkable form is a *duty table* in `docs/specs/medium.md`** — one row per duty: **name · declared inputs · outputs · refusal set · side-effect class · level (resolved per app) · approval status** — **plus** "each duty is a pure step over its declared inputs; no duty reads ambient state (timers, dwell counters, focus) outside a declared port" (MC-27 → UDR-81, the one genuinely new checkable `RUNESTONE-GRAPH-CONVERSION` buys). **What is honestly deferred:** no Runestone-graph authoring, no graph runtime, no per-flow customization, **no Runestone dependency** (`RUNESTONE-GRAPH-CONVERSION` says so in terms); and **the "no opaque imperative logic" clause is unachievable in v1 code** — an Electron module's runtime *is* an opaque function-string by host construction (the catalog's `ELECTRON_ENTRY`, `src/manifest.ts:71-118`) — so the constraint is scoped to **contract-level enumerability**, and `runestone.md`'s having no provision for converting another component's flows is priced as a post-V1 Runestone unit, not a v1 obligation.

---

### 6.3 The merged candidate set (41 candidates → 31 MC rows)

**Merge rules applied:** `MPC1 ≡ MPC-14` (the debug view and the boundary clause are one invariant); `MPC3 ≡ MPC-03`; `MPC8 ≡ MPC-21` (the closed rung set with the audit and the narrow-only rule); `MPC9 ≡ MPC-15`; `MPC10 ≡ MPC-16` (+ the profile-notes clause); `MPC-02` **splits** into MC-2's module half and MC-3's per-app floor; `MPC4` **narrows** to genuinely staged changes (MC-10) because a summary item is not a family member (MC-7); `MPC17` **splits** (MC-22 the staged-approve barrier / MC-23 the all-stop rule); `MPC7 ≡ MPC-12`; `MPC17`'s Medium-explicit-stop half folds into MC-16/23.

| MC | Claim (always-true, one line) | Tag | Disposition |
| --- | --- | --- | --- |
| **MC-1** | No default user-facing surface, and no Medium bus projection, store document or `publicTools` answer, carries the conversation log, the primary model output or reasoning; the debug view is operator-gated, GUI-only, audited, off by default, with no MCP tool — **at the module boundary, not only at the surface**. | IM | **promotion (UDR-31)** + boundary clause; MPC1, MPC-14 |
| **MC-2** | Medium's effective AI policy is read **only** from the host-composed policy / its named read door, never a tool argument, bus payload, MCP body or user field; absent, the UDG-L12 default applies and the module refuses `AiLevelDenied` exactly as the tools it presents. | IM | **net-new (UDR-65)**; MPC2, V-1, M-2 |
| **MC-3** | A shared module declares **no app-independent level floor**; the middleman runs at the floor of the tool set it presents **in that app**, and no duty runs below it. | IM | **amends UDR-32 + UDG-C9**; MPC-02, V-3, C18 |
| **MC-4** | Anticipation never lowers an operator gate: under `approvalRequired: true` no auto-answer, auto-interjection, revision forward, context refresh, session seed or stop commits without a human approve. | IM | **net-new (UDR-66)**; MPC3, MPC-03, V-2 |
| **MC-5** | The anticipation mode is a closed ordered set whose lowest mode is `off`; an unknown mode refuses at the settings write; every change is audited; a mode only narrows what is automatic and raising it resurrects no dropped or stale item. | SM | **net-new (UDR-67)**; MPC8, MPC-21 |
| **MC-6** | No MCP surface can read or raise the anticipation mode, and no agent-origin call can change any Medium setting; every change is audited. | IM | **net-new (UDR-68)** + carve-out item 1; MPC-09, C17 |
| **MC-7** | A presented summary item is **not** an approval-family member: it creates no pending queue entry, no `reviewId` and no `StagedAwaitingApproval`; the `approve \| revise \| reject` vocabulary is reused for its interactions; only a genuinely staged Medium-origin change takes family semantics. | IM | **net-new (UDR-69)** + amends UDR-34; V-8, C8 |
| **MC-8** | A presentation item's interaction state is closed — `presented → answered \| corrected \| dismissed \| superseded`; terminal states are never reusable; a late interaction on a superseded or dismissed item refuses `ConflictError` with zero mutation. | SM | **net-new (UDR-70)**; MPC-05 |
| **MC-9** | Attention signals (hover, dwell, focus) never satisfy an approval, a close-out commit or any authorization; if kept they are bounded, non-audit, user-clearable and may only order or suppress presentation. | IM | **promotion (UDR-06, UDR-36)** + clause; MPC-04, C9 |
| **MC-10** | A genuinely staged Medium-origin change's state machine is closed (`pending → approved \| rejected \| stale`), terminal states are never reusable, and a level lowering makes a now-forbidden item `stale` **in the same commit** (`ConflictError`, zero mutation). | SM/TP | **promotion (UDR-07, UDR-08)**; MPC4 narrowed |
| **MC-11** | In managed close-out **only** the user-presented and **uncorrected** items are committed as main project facts, with provenance, through the review queue when `approvalRequired` is on; nothing unshown and nothing corrected is committed. | IM | **promotion (UDR-36)**; MPC5, MPC-16 |
| **MC-12** | Every Medium-origin message to an agent carries a user-origin record (`itemId`, `sessionRef`, the gesture, `at`); a Medium-origin directive without one is refused by the receiver; Medium's own model output is never forwarded as free-text instruction. | TP | **net-new (UDR-71)**; MPC-06, C11 |
| **MC-13** | The mini-wiki is session-scoped, local (D2), and reachable **only** through a named scoped read the app declares (the app's store + its agent tools); the module's own storage root is `storage-unknown` to a sibling and no wiki content rides the broadcast bus. | IM | **promotion (UDR-33)** + seam clause; MPC9, MPC-15, V-4 |
| **MC-14** | No reasoning text, conversation-log text, primary model output, behaviour-profile datum or staged payload enters an artifact, a log, or an MCP-exposed projection or read answer. | IM | **net-new (UDR-72)**; MPC12, V-4, V-15 |
| **MC-15** | No Medium model call carries an unredacted, unbounded window, and C8-protected material never leaves the machine through the middleman without the operator's recorded hosted opt-in. | IM | **net-new (UDR-73)**; MPC-07, C24 (iii) |
| **MC-16** | At session wrap — an app-origin gesture distinct from app exit — instant wipe deletes the mini-wiki, its backing records and any profile notes derived in that session; managed close-out commits as MC-11; archival leaves the wiki alive under the cap; **app exit triggers none of the three**. | SM/TP | **promotion (UDR-36, UDR-37)** + profile clause; MPC10, MPC-16 |
| **MC-17** | The middleman never changes authority: an answer, seed, interjection or stop changes what an agent is *told*, never a level, ceiling, approval state, citation or validation gate; the refusal set is tier-invariant. | IM | **promotion (UDR-13, UDR-32)**; MPC13, UDG-M6 |
| **MC-18** | The five-state scheme is a semantic state enumeration (`immediate \| blocking \| running \| pending \| done`); the module owns no theme token, no palette and no motion; the state is legible without colour and without motion. | IM | **net-new (UDR-74)** (bounded by UDG-C7); MPC14, MPC-19, C15 |
| **MC-19** | The four surfaces degrade individually and silently: no `contextmenu` primitive (GAP-33) ⇒ no append and no error; no Familiar ⇒ no Augur presentation post; no declared stage page ⇒ no stage; the pane/summary is unaffected. | IM | **net-new (UDR-75)**; MPC15, V-13 |
| **MC-20** | A missing or disabled `Medium` never fails boot and never makes a non-AI feature unreachable; no app declares a hard `requires.modules` edge on it; the app falls back to its last committed summary or pre-authored panes and no AI-only surface exists. | IM | **net-new (UDR-76)** — the `Medium` analogue of UDR-64; MPC16, V-5, C12 |
| **MC-21** | At `ai-disabled`, `non-generative-only`, or with the provider removed, Medium presents nothing and the app stays usable; the last committed summary and the mini-wiki stay readable. | IM | **promotion (UDR-35)** + clause; MPC-17 |
| **MC-22** | A Medium-origin stop request never lands between a staged approve and its commit (the settle-before-answer barrier extended to stops). | TP | **promotion (UDR-08)**; MPC-10 |
| **MC-23** | An all-stop leaves no AI-bearing component able to act; a Medium exemption from all-stop is not a licence to interject afterwards; a stop never resurrects a stale item. | IM/TP | **net-new (UDR-77)** — deferred (D20); MPC17, MPC-11, V-11 |
| **MC-24** | A loop/stall decision is deterministic over declared counters with an operator-set threshold — it may prompt the user and never force an agent — and fires at most once per (session, window). | IM/TP | **net-new (UDR-78)** — deferred to the run-state owner; MPC7, MPC-12, C13, C14 |
| **MC-25** | An expand-with-no-grounding request is bounded per item and per session, stages under `approvalRequired`, and is recorded. | TP | **net-new (UDR-79)** — deferred; MPC-13, C16, V-12 |
| **MC-26** | Every Medium→agent mutation leaves a bounded record naming the item, the correlation and the trigger (explicit user act \| anticipation mode). | TP | **net-new (UDR-80)**; MPC6 |
| **MC-27** | Every duty's decision inputs are declared; no duty reads ambient state (timers, dwell, focus, app internals) outside its declared ports. | TP | **net-new (UDR-81)** — the design-for-conversion property; MPC-20, C23 |
| **MC-28** | One `Medium` per app instance; a module never emits an inter-app event and the module bus is never an inter-app transport; Augur-side presentation is an app duty. | IM | **promotion (UDR-19)** + new per-app-instance clause (UDR-82); MPC-18, V-10 |
| **MC-29** | The behaviour profile, **if it exists**, is per app (never per user, never suite-wide), user-visible and user-deletable, carries a stated retention rule, is deleted with the session under immediate wipe, and is MCP-readable only under a recorded carve-out naming it. | IM | **net-new (UDR-83)** — deferred (D22); MPC11, MPC-08, C4 |
| **MC-30** | Post-V1, the flows behind these duties are re-authorable as Runestone graphs without redesign — realised as the enumerable, step-shaped **duty table**, not as code shape. | IM | **out-of-scope for v1** (`RUNESTONE-GRAPH-CONVERSION`); MPC18 |
| **MC-31** | The context-menu append (GAP-33), the Emerald review-state read (GAP-34), the Gnosis per-wiki size read (GAP-35), the Augur→Familiar centralization, session seeding, stop control, the provider door and the graph conversion are **not v1 obligations**. | — | **out-of-scope**; MPC19, MPC-22 |

**Register tally. 41 candidates in (19 validity + 22 critique) → 31 merged MC rows → 19 net-new register rows (`UDR-65..UDR-83`) + 13 amended existing rows + 2 out-of-scope rows + 7 dismissals.**
- **Co-home (implementation) gained by `@auspicion/provident-medium`: UDR-31, UDR-32, UDR-33, UDR-34, UDR-35, UDR-36, UDR-37** — their `home` **stays** `per-app presentation unit`; Medium is added as the shared implementation (**two-part home**, per C6; the `MEDIUM-MODULE` note in guide §4.7 and §6.4 is amended accordingly, **not** a wholesale re-home).
- **Amended clauses, no new row: UDR-01, UDR-06, UDR-07, UDR-08, UDR-13, UDR-19** (+ the seven above) = **13**.
- **New rows needed at the spec gate: UDR-65..UDR-83** (19), as mapped above.
- **Dismissals (new §6.3.2):** *dismissed* — a Medium-owned palette/token set (UDG-C7); a module-declared pane/stage surface as the v1 route (the app's tile layout is the authority); the Augur→Familiar interface as a **Medium** obligation. *Dismissed-with-rationale* — a **fifth approval-family member** (UDG-L14 stays four; the vocabulary is reused, MC-7); **anticipation as a user-settable autonomy lever** (operator-owned, narrows only, MC-4/5); the **loop-breaker's forced interjection** (an authority act from a `fast`-tier model — UDG-M6/UDR-13); a **token/cost-accounting signal** (reuses the existing §6.3 dismissal — no cost surface exists in any corpus). **1 unchanged-by-Medium note:** UDR-29/UDR-30 (the promotion act and the pricing warning) are untouched; UDR-28 gains no Medium clause (v1 makes no model call).

---

### 6.4 The reshapes (R1..R25)

| # | Reshape (add / cut / defer / re-word) | Traces |
| --- | --- | --- |
| **R1** | **Cut the module to the guide §4.7 model**, not the brief's ~24 duties: package + two host-shaped manifests, presentation-item model, session-scoped store + wrap modes + guardrails, bus projection + read alias, one operator settings section. | C5, C21 |
| **R2** | **Cut the agent-facing mutations out of v1** into the named, owned decision `MEDIUM-AGENT-CHANNEL` (D20): stop/run-control → the run-state owner; seeding + context refresh → each app's own agent tool surface; Medium may only request and report. | C2, C3, V-11 |
| **R3** | **Cut the behaviour profile out of v1**; record that under the confirmed immediate-wipe default a profile accumulated from presented items **is** a backing record and is deleted with the session. | C4, §7.1 item 1 |
| **R4** | **Cut loop/stall detection out of v1** and hand it to the run-state owner; file the registry-vs-contract discrepancy (`architecture-overview.md:203-207` "stagnation alerts" vs `runestone.md` 0 hits). | C13, V-6 |
| **R5** | **Delete "force it to address the to-do list"** — an authority act decided by a `fast`-tier model; if retained, the signal is a declared counter with an operator threshold and **no model call in the decision**. | C2, C14, UDG-M6 |
| **R6** | **Re-word anticipation** as an operator-owned, per-app **anticipation mode** in the AI-policy record; carve-out item 1 gains it; no MCP surface reads or raises it; modes narrow only; v1 ships none. | V-2, C17 |
| **R7** | **Split the AI-policy seam**: host-composed at activation + a named read door; absent ⇒ the UDG-L12 default and the last committed summary only; file the door. | V-1, M-2 |
| **R8** | **Re-home the presentation node to the app**: v1 ships no surface; each adopter declares its pane/stage ids + census delta + fallback nodes; withdraw C7's capability claim. | V-9, C7, M-5 |
| **R9** | **Name the channel**: the app publishes a **derived work-state event** with declared members only; the C8 non-exposure clause sits at the **module boundary**. | C1 |
| **R10** | **Session identity is app-published** (`sessionRef` + the wrap event); the store keys on it; without one the module refuses `ValidationError {field:'sessionRef'}` and presents nothing. | C10 |
| **R11** | **The approval family stays four**; a summary item is not a member and creates no queue entry and no `reviewId`; the interaction record lives in Medium's session store; only staged changes take family semantics. | V-8, C8 |
| **R12** | **Attention signals are never authority**; if kept, bounded, non-audit, user-clearable, ordering/suppression only. | V-7, C9 |
| **R13** | **Do not wholesale re-home UDR-31..37**: `home` stays the per-app presentation unit, Medium added as the shared implementation (two-part home). | C6 |
| **R14** | **Rewrite the document-flow classification**: Medium's own writes are session/derived at the app-resolved floor; a forwarded request is a message the receiving app classifies and gates; amend UDG-C9's floor sentence. | V-3, C18, C19 |
| **R15** | **The five-state scheme becomes a semantic enum + per-app rendering duty**; no palette, no motion, no contrast mandate; legible without colour or motion. | V-16, C15 |
| **R16** | **Cut two surfaces + defer one + hand one away**: stage deferred to the app's declared page; context-menu behind GAP-33; Augur→Familiar dropped to guide unit **U7**. | V-13, C12 |
| **R17** | **Add the grounding-request duty to the inventory** (it is absent from §2.4 and Q5 — V-12), bound it per item and per session, stage it under `approvalRequired`, and **defer it out of v1**. | V-12, C16 |
| **R18** | **Replace §2.3's unfalsifiable reading** with the duty table + "pure step over declared inputs, no ambient reads"; scope the code-shape clause to contract-level enumerability (the Electron entry **is** an opaque function-string). | V-14, C23 |
| **R19** | **Strike §2.2's invented `minLevel: support-only` declaration**; the module's tools carry no app-independent floor; `docs/specs/medium.md` is the module's tool catalog and UDG-L2(d) reads "the app's or the module's declared tool catalog". | C18, V-17 |
| **R20** | **Fix §2.2's availability miscitation** (`requires.modules` is the hard-edge mechanism; the soft read is the bus projection) and **add Medium's own absence rule**. | V-5, C12 |
| **R21** | **Add the surface-by-surface D4 parity declaration** + the two sweeps; the debug view stays GUI-only by carve-out. | V-15 |
| **R22** | **Fix the vocabulary**: define or strike "anticipation", "presentation options", "new ground / graph connections", "subagent"; split **working session** from **agent run**; keep **preset** reserved for the five AI-level names; the guide's nouns are *conversation log*, *primary model output*, *reasoning*. | V-16a, C20 |
| **R23** | **Fix the tracker and precedent slips**: `RUNESTONE-GRAPH-CONVERSION` is already ACTIVE ("recorded at intake; cited, not restated"); the catalog exports **eleven** keys (`.` + 10 subpaths); write "published under AGPL-3.0-only (D1)", not "source-available". | V-18, C25 |
| **R24** | **Add the egress bound** on Medium's own model calls (unbounded windows forbidden; C8 material never leaves the machine without the operator's recorded hosted opt-in). | C24 (iii), MPC-07 |
| **R25** | **Reconcile the item kinds**: the brief's recent events / completed items / current plans are **members of UDG-C11's four** (`state`, `goals/TODOs`), not a new kind. | Q8, UDG-C11 |

---

### 6.5 The v1 unit table (the landing set for gate 2)

**As scoped in the proposal §3: ~14 units. As cut here: 4 code units + 1 prose unit** — matching the catalog precedent (`CAT-M1..M4`) unit-for-unit, the only evidence the suite has for what a Provident module can do today — **plus 1 deferred conditional** (the provider door, the piece the precedent never covered) and the per-app units.

| Unit | Repo | Kind | One-line scope | Depends on | Closes |
| --- | --- | --- | --- | --- | --- |
| **MED-U1** | this repo | **prose** | `docs/specs/medium.md` (the module contract + duty table + the §6 Property register), the guide §4.7 amendment set (§6.6), `MEDIUM-001` + the carve-out clause, the tracker rows. Spec gate only — no red/green/adversarial/blind/trio (this repo has no source). | go-ahead | R1–R25; all 31 MC rows |
| **MED-M1** | `Provident Modules/Medium/` | **TDD code** | Package skeleton (`@auspicion/provident-medium`, AGPL-3.0-only, `publishConfig.access: public`); **two per-host manifest emitters**; capabilities `{settings, storage, tools, publicTools}` + Node `eventSubscriptions`; `requires.modules: []`; the Electron `entry` function-string. | MED-U1 | MC-20 (availability half), MC-3 (the no-app-independent-floor half), the UDR-31..37 co-home |
| **MED-M2** | `"` | **TDD code** | The presentation-item model: the four UDG-C11 item kinds + the brief's members, the schema, the **state enum**, the interaction record (explicit vs attention), the user-origin record; pure and property-tested. | MED-M1 | MC-7, MC-8, MC-9, MC-12, MC-18, MC-26 |
| **MED-M3** | `"` | **TDD code** | `ctx.storage('medium')` keyed by `sessionRef`; the three wrap modes as a closed state machine; the archival guardrails sizing the **app-local** archive; the retention/wipe behaviour; `storage-unknown` to a sibling. **Gated on MQ-5.** | MED-M2 | MC-11, MC-13, MC-16, MC-22 |
| **MED-M4** | `"` | **TDD code** | The bus projection emitter (`quiet: true`) + the read-only `publicTools` leaf (item metadata + the semantic state, **no C8 datum**) + the two host-shaped settings sections (the **operator default** close-out mode + the guardrail config). | MED-M3 | MC-1, MC-14, MC-19, MC-21, MC-28; the D4 parity sweep |
| **MED-M5** | `"` | **deferred code** | **The provider door** — the catalog reader, the `fast` tier declaration, the per-call record naming tier + role. **v1 needs no provider door**: v1 makes zero model calls and the summary is **app-derived**. Parked `MEDIUM-MODEL-CALL` (D24). | MQ-2, GAP-43 | MC-15 (the call half) |
| **MED-U2** | this repo | **prose, deferred** | The per-app amendments: each adopter's declared pane/stage ids + census delta + fallback nodes + its published work-state event + its `sessionRef`/wrap gesture. **Runestone first** (its 8-pane/1-stage census is frozen, RSC-10). | MED-U1 | MC-19 per-app |
| **MED-A-R1 / MED-A-E1 / MED-A-A1** | `../Runestone`, `../Emerald`, `../Astrographer` | **deferred code** | The consumer halves; each gated on its own app unit + MED-U2. | MED-U2 | — |
| **MED-F1** | `../Provident-Electron` (+ Node twin) | **deferred code** | **GAP-43** — the operator-policy read door (AI-free named). | GAP-43 | MC-2 |
| **MED-F2** | (both hosts) | **deferred code** | **GAP-45** — a session id on the module envelope. Optional; the app publishes `sessionRef` in v1. | GAP-45 | MC-13 half |

**Sequencing:** `MED-U1 → MED-M1 → MED-M2 → MED-M3 → MED-M4` (serial, one repo). `MED-F1` ∥ any time after the go-ahead. `MED-U2` after MED-U1 and per app; **nothing in v1 is blocked on a foundation change** (the two deferred host units gate only the deferred duty set). **Critical path:** MED-U1 → MED-M1 → MED-M3, with MQ-5 the one gate inside it.

**Honest cost.** MED-U1 ≈ one full prose pass. **MED-M1** large-ish (no published-module precedent for a *second* occupant; the emitter pattern is now proven by `provident-model-catalog`, so smaller than `CAT-M1`). **MED-M2** medium (pure model + property layer — the one unit the suite can property-test hard: the closed state machine, the item-kind closure, the no-C8-datum schema sweep). **MED-M3** medium (a second store root per app, the wrap machine, the guardrail sizing — GAP-35's scope note already excludes Gnosis bytes). **MED-M4** medium-large (two host-shaped settings sections, and GAP-42's host plumbing is *not* the module's problem). **What slips if it slips:** MED-M3 → no wrap modes are exercisable (MQ-5); MED-M4 → nothing renders, so the module is invisible; MED-U2 → no app adopts it.

---

### 6.6 The amendment set (nothing enacted — this is the list a go-ahead authorizes)

**`docs/specs/unified-design-guide.md` — 20 edits, no renumbering (§4 preamble forbids it; new `UDG-C15..C18` are free):**
1. **§1.1 vocabulary** — add: **working session** (the app session a wrap governs) / **agent run** (an agent's execution); **anticipation mode** (`off < draft < assist < auto`, operator-owned); **presentation item**; **work-state event** (the derived event an app publishes); **attention signal** (never authority); the **state enum**. Ban: "chain-of-reasoning thoughts", "chat feed" as a noun, "presentation options", "new ground / graph connections", "subagent" as a suite noun. **`preset` stays reserved.**
2. **§4.2.3 UDG-L8** — the **effective-IP-policy seam**: a module reads the level, the flag, the debug-view state and the anticipation mode **only** through the host-composed policy and its named read door; absent ⇒ the UDG-L12 default.
3. **§4.2.3 UDG-L9** — Medium's home (the module's own operator settings section, both hosts); `ctx.storage('medium')` is a **third no-MCP-path module store**, `storage-unknown` to a sibling; the per-session **user** choice lives there keyed by `sessionRef` (the operator default lives in the settings section).
4. **§4.2.3 UDG-L13** — **no new ring record type** (the ring is at its "exactly one more" bound; that one was the override); the Medium interaction record lives in Medium's session store; a genuinely staged Medium-origin change writes to **the app's** review queue and audit path.
5. **§4.2.4 UDG-L2(d)** — reads "a tool absent from **the app's or the module's** declared tool catalog".
6. **§4.2.5 UDG-L14** — the family **stays four**; add that a presented summary item is not a member and creates no pending queue entry and no `reviewId`; the vocabulary is reused for its interactions.
7. **§4.2.8 UDG-L17 item 1** — add **the anticipation mode** to the AI-tooling-configuration group (item 2 and item 3 unchanged).
8. **§4.3.2 UDG-M12 / §4.7 UDG-C9 (catalog clause)** — a dated staging note: the middleman's `tierDefault: fast` + catalog-read clause is exercised **once the provider door lands**; v1 makes no model call.
9. **§4.4 UDG-C2** — a shared module has no *independent* surface authority: Electron's `tiles` tree is the one layout authority and refuses a zone/stage/lane it does not name, so **the app declares the node** and renders the module's projection.
10. **§4.4.3 UDG-C7** — a suite module MAY declare a **semantic state enumeration**; palette, motion, contrast and the solid/outline question stay the app's; state MUST be legible without colour and without motion.
11. **§4.7 UDG-C8** — the **module-boundary** sentence: no Medium bus projection, store document or `publicTools` answer carries the conversation log, the primary model output or reasoning; the derived work-state event is schema-checked.
12. **§4.7 UDG-C9** — the floor sentence: *"at **the floor of the tools it presents in that app** — resolved per app; a shared module declares no app-independent `minLevel`"*; the checkable *"every tool it presents has `minLevel ≥ support-only`"* is **replaced**.
13. **§4.7 UDG-C10** — the read seam is **a named scoped read the app declares** (the app's store + its agent tools); the module's root is `storage-unknown`; wiki content never rides the bus.
14. **§4.7 UDG-C11** — the item kinds are **the four**, with the brief's recent events / completed items as their members; the interaction record and its closed states are UDG-C16's.
15. **New §4.7 UDG-C15 — the work-state channel and session identity**: the app publishes the derived event + `sessionRef` + the wrap gesture; the module refuses `ValidationError {field:'sessionRef'}` without one.
16. **New §4.7 UDG-C16 — the presentation-item model and the interaction record**: the closed interaction states; explicit-vs-attention; attention never authority; the bounded record of every Medium→agent mutation.
17. **New §4.7 UDG-C17 — Medium's availability**: the UDG-L18 analogue for Medium itself (no hard `requires.modules` edge; absence degrades to the last committed summary or pre-authored panes; never a boot failure).
18. **New §4.7 UDG-C18 — the duty table**: name, declared inputs, outputs, refusal set, side-effect class, level (per app), approval status; no ambient reads — the checkable form of `RUNESTONE-GRAPH-CONVERSION`.
19. **§6.2 register** — **UDR-65..UDR-83** (19 new rows) + the **13 amended rows** (UDR-01, 06, 07, 08, 13, 19, 31, 32, 33, 34, 35, 36, 37) with Medium as the co-home on 31..37; **§6.3.2** a Medium dismissal block (7 rows); **§6.4** the counts (41 candidates → 31 merged → 19 new + 13 amended + 2 out-of-scope + 7 dismissals); the two-part `home` note.
20. **§5 shared-module note · §7.2 · §7.3 · §7.4 · §8** — Medium beside the catalog in the matrix note (**a module is not an app**; MAY adopt; absence degrades; **each adopter owes a declared pane/stage node**); the three new GAPs in §7.4; the `MED-` deferred units in §7.3; citations in §8.

**`docs/decisions.md`** — ACTIVE row **`MEDIUM-001`** (§6.7); the **`D4-CARVEOUT-SCOPE` item-1 replacement clause** (§6.7); **retire** the §SPECULATIVE / IN GATE listing for `MEDIUM-PROPOSAL-001`.

**`docs/pending.md`** — **S4 → LANDED**; **D20** `MEDIUM-AGENT-CHANNEL`, **D21** `MEDIUM-ANTICIPATION`, **D22** `MEDIUM-BEHAVIOUR-PROFILE`, **D23** `MEDIUM-LOOP-DETECTION` (only if the user keeps the duty in-house; otherwise GAP-46 only), **D24** `MEDIUM-MODEL-CALL`.

**`docs/defects.md` + `docs/HANDOFF.md` (a new Round):**
- **GAP-43** *(new, MUST for the deferred duty units — not a v1 blocker)* — no door by which a generic module reads the app's operator-owned AI policy; `MainHalfCtx`'s eleven keys carry no such member and `auth` is the role view only (verified `module-contract.ts:346-382`). Owner `../Provident-Electron`, twin `../Provident-Node`; the door must be AI-free named (UDR-11).
- **GAP-44** *(new, SHOULD, re-scoped by this review)* — Node/Electron *admission parity* for a module-declared surface: both hosts admit `panes/zones/templates/tiles` (verified `types.ts:558-617`; `manifest.ts:136-153`) but Electron's `tiles` is the single layout authority, so a module-declared pane is unreachable until the app's tree names it. Owner both hosts. **No v1 dependency.**
- **GAP-45** *(new, optional)* — no session identity on the module envelope; `ctx.storage` is per module per app. Owner both hosts.
- **GAP-46** *(new, this repo)* — `architecture-overview.md:203-207` attributes "stagnation alerts" to Runestone while `runestone.md` has 0 `stagnat|loop|stall` occurrences.
- **Touched, not closed:** GAP-33 (the context-menu surface), GAP-34 (the review-state read a staged Medium-origin change would need), GAP-35 (the archival guardrail still sizes the app-local archive), GAP-42 (the module's settings section content is its own; the host plumbing is not).

**`docs/specs/*.md` contracts gaining a Medium clause:** new **`docs/specs/medium.md`**; **`runestone.md`** (§4.5.3 gains the declared node ids + the census delta + the published work-state event + `sessionRef`/wrap; §4.7.3 item 7's floor **confirmed as `full`**; new `RSC` rows; a new `MED-A-R1` unit); **`emerald.md`** (the `approve|revise|reject` + comment precedent Medium reuses; its nodes + work-state event); **`astrographer.md`**, **`zodiac.md`** (MAY adopt Medium; absence degrades); **`familiar.md`** (**U7** gains the Augur-side presentation obligation + the middleman-format clause naming Medium as its implementation + the profile-vs-immediate-wipe rule); **`horoscope.md`** (the run/execution owner for the deferred stop + loop-duties). Plus `docs/architecture-overview.md` §4 registry row + §6.7 pointer, `docs/integration-matrix.md` §5 note, `docs/next-steps.md` pass record.

---

### 6.7 The paste-ready decision block

```
| **DECIDED: MEDIUM-001 — the `Medium` module v1 is the guide §4.7 presentation layer (the presentation-item model, the session-scoped mini-wiki, the three wrap modes, the archival guardrails, the derived work-state channel, the bus projection, one operator settings section); the bidirectional agent-facing family, anticipation, the behaviour profile and loop detection are split out as parked decisions with named owners** | 2026-12-29 | **Amends `UNIFIED-DESIGN-GUIDE-001` (20 changes — guide §1.1, §4.2.3, §4.2.4, §4.2.5, §4.2.8, §4.3.2, §4.4, §4.4.3, §4.7, §5, §6, §7, §8), and `D4-CARVEOUT-SCOPE` item 1; it does NOT supersede the guide — the guide remains the contract of record for the AI setting, the document-flow criterion, the tiers, the approval family and the §4.7 middleman.** **The module:** `@auspicion/provident-medium` in `Provident Modules/Medium/` (`MEDIUM-MODULE`, `PROVIDENT-MODULES-HOME`), one package with **two per-host manifest emitters**, capabilities `{settings, storage, tools, publicTools}` + Node `eventSubscriptions`, `requires.modules: []` (absence degrades, UDR-19 analogue; UDG-C17), AGPL-3.0-only (D1), local-first (D2), **no credentials**. **v1 makes no model call and ships no surface**: the summary is **app-derived** (the app publishes a **derived work-state event** `{schemaVersion, sessionRef, itemKind, itemId, state, status, seq?, counters?}` — **never** the conversation log, the primary model output or reasoning, which UDG-C8 withholds at the **module boundary**); the **app declares the pane/stage node** (Electron's `tiles` tree is the one layout authority) and renders Medium's projection; Medium's `ctx.storage('medium')` is a **third no-MCP-path module store**, `storage-unknown` to a sibling, keyed by the app-published **`sessionRef`** (without one it refuses `ValidationError {field:'sessionRef'}`, UDG-C15). **Register:** UDR-31..UDR-37 keep `per-app presentation unit` as their `home` and gain `@auspicion/provident-medium` as the shared **implementation** (two-part home); **UDR-65..UDR-83** are net-new; UDR-01/06/07/08/13/19 gain clauses (§6.2). **Seams:** a **presented summary item is not an approval-family member** (the family stays four — UDG-L14 unchanged; the `approve|revise|reject` vocabulary is reused; no pending queue, no `reviewId`); **attention signals are never authority** and count only in a managed close-out of user-presented-and-uncorrected items (UDG-C13 mode 2, UDR-36); the interaction record lives in Medium's **session store**, not the §4.2.3 ring; a forwarded request is a **message** whose effect the receiving app classifies and gates (Medium neither gains `full` nor launders one); every Medium-origin message carries a **user-origin record** (UDR-71). **Level:** the floor is **the presented tool set's floor in that app** (UDG-C9 amended; UDG-L2(d) reads "the app's or the module's declared tool catalog"); **no app-independent `minLevel`** is declared by a shared module. **Policy:** the host composes an **effective AI policy** and exposes one read-only door (**GAP-43**); absent it the **UDG-L12 default** applies (`ai-disabled` + `approvalRequired:false`, debug view off) and the module presents the last committed summary only, refusing `AiLevelDenied`. **Presentation:** the five-state scheme is a **semantic state enum** (`immediate|blocking|running|pending|done`), legible without colour and without motion; the module mandates no palette, token or motion (UDG-C7). **Design-for-conversion (`RUNESTONE-GRAPH-CONVERSION`, post-V1):** the checkable form is a **duty table** (name, declared inputs, outputs, refusal set, side-effect class, level, approval status) + "no duty reads ambient state outside its declared ports"; **no** graph runtime, per-flow customization or Runestone dependency is owed in v1. **Cut out of v1 and parked:** the agent-facing mutation set — auto-answer, forced interjection, stop/run-control (the run-state owner), session seeding and context refresh (each app's own agent tool surface) — `MEDIUM-AGENT-CHANNEL` (**D20**); **anticipation** as an operator-owned per-app **mode** in the AI-policy record, carved out at item 1, never MCP-settable — `MEDIUM-ANTICIPATION` (**D21**); the **behaviour profile** (a durable profile is a backing record under the confirmed immediate-wipe default) — `MEDIUM-BEHAVIOUR-PROFILE` (**D22**); **loop/stall detection** — handed to the run-state owner, **GAP-46** / `MEDIUM-LOOP-DETECTION` (**D23**); the **provider door + `fast` model call** — `MEDIUM-MODEL-CALL` (**D24**). **Not v1 obligations:** the context-menu append (**GAP-33**), the Emerald review-state read (**GAP-34**), the Gnosis per-wiki size read (**GAP-35**), the Augur→Familiar interface (a **Familiar** app edge, guide unit **U7**), and the graph conversion. **Units:** `MED-U1` (prose) + `MED-M1..M4` (TDD code, `Provident Modules/Medium/`) — the `CAT-M1..M4` shape, **4 code units**, not the proposal's ~14 — plus the deferred `MED-M5` (the provider door) and the per-app `MED-U2`/`MED-A-*` amendments. | user go-ahead (2026-12-29), `docs/specs/medium-review.md` §6; `docs/specs/medium-proposal.md`; guide §4.7 UDG-C8..C18, §6.2 UDR-31..UDR-83; `MEDIUM-MODULE`; `MODEL-CATALOG-001`; `PROVIDENT-MODULES-HOME`; `RUNESTONE-GRAPH-CONVERSION`; `docs/pending.md` S4, D20..D24 |
```

**Second row — the `D4-CARVEOUT-SCOPE` item-1 replacement clause** (the only carve-out change Medium makes):

```
| **DECIDED: D4-CARVEOUT-SCOPE — item 1 gains the anticipation mode** (amended 2026-12-29 by `MEDIUM-001`) | 2026-12-29 | Item 1's AI-tooling-configuration group gains **the anticipation mode** — the operator's per-app setting gating how proactive the middleman `Medium` module is (`off < draft < assist < auto`), `ValidationError {field:'anticipationMode'}` for an unknown mode, audited in the §4.2.3 ring, **never readable and never settable over MCP**, and **narrowing only** — no mode may lower `approvalRequired` (UDG-L14, UDR-06). **Not in this carve-out, and not a Medium obligation:** the presentation-item read (item metadata + the semantic state enum) is MCP-readable read-only as a `publicTools` alias, because it carries no conversation log, no primary model output and no reasoning (UDG-C8); every Medium setting other than the anticipation mode stays where item 1 already puts it. Items 2 and 3 are unchanged by `MEDIUM-001`. | user go-ahead (2026-12-29), `docs/specs/medium-review.md` §6.2 S-5/§6.7; guide §4.2.8 UDG-L17 item 1, §6.2 UDR-68 |
```

---

### 6.8 Open questions for the user (`MQ-1..MQ-18`)

*Deduplicated from §4.2 (M-1..M-7 + the 14 Qs), §5's questions (C24's four missing), and this review's own. Answer "take recommended on all except …".*

| # | Question | Recommended answer | Leans on |
| --- | --- | --- | --- |
| **MQ-1** | One `Medium` per app instance, or one across the suite? (V-10 / M-1) | **Per app instance** — the suite has no shared-module root; inter-app is Augur only; so cross-app reach is **Augur→Familiar** and the profile is per app-instance. | `MODEL-CATALOG-001` sharing-unit ruling; UDG-A3; UDR-19 |
| **MQ-2** | Does v1 need a provider door at all? | **No** — v1 makes **zero** model calls; the summary is app-derived. Park the provider door + the `fast` tier + the catalog-read clause as `MEDIUM-MODEL-CALL` (D24). | UDG-C9 + its catalog clause; C1; UDG-L18 |
| **MQ-3** | Who declares the presentation node? | **The app**; Medium ships no surface in v1; each adopter owes its declared ids + census delta. Withdraw C7's capability claim — both hosts admit `panes/zones/templates/tiles`; Electron's `tiles` tree still refuses an unnamed node. | UDG-C2; `types.ts:612-617`; UDR-34; RSC-10 |
| **MQ-4** | How does a module learn the effective AI policy? | **Host-composed at activation + one read-only AI-free-named door**; absent ⇒ the UDG-L12 default; file **GAP-43**. Not a v1 blocker. | UDG-L8/L9; UDR-01/UDR-10/UDR-11 |
| **MQ-5** | Session identity + the wrap event? | **App-published `sessionRef` + wrap gesture** in v1; file **GAP-45** for a host envelope id. **MED-M3 is gated on this.** | UDG-C13; UDR-47; UDG-C15 (§6.6 item 15) |
| **MQ-6** | Anticipation: owner, home, carve-out, shape? | **Operator, per app, in the AI-policy record; item 1 gains it; never MCP; closed set `off<draft<assist<auto`; narrows only; v1 ships none (D21).** | UDG-L8, UDG-L16, UDG-L17 item 1 |
| **MQ-7** | The agent-facing mutations in v1? | **Cut** into `MEDIUM-AGENT-CHANNEL` (D20), owners named: stop/run-control → the run-state owner; seeding/refresh → each app's agent tools. | `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`; UDG-L14/UDR-06; carve-out item 2 |
| **MQ-8** | "All-stop does not stop Medium" — keep the rule? | **Defer with D20** (no v1 answer). If ever adopted, the invariant is "an all-stop leaves no AI-bearing component able to act; a Medium exemption is not a licence to interject afterwards" (UDR-77). | carve-out item 2; **the guide is silent** |
| **MQ-9** | The behaviour profile? | **Defer behind its own decision (D22)**; if it exists it is per-app, user-visible, user-deletable, deleted with the session under immediate wipe, never default-MCP-readable. | UDG-C13 mode 1; §7.1 item 1; D4 |
| **MQ-10** | Who owns loop/stall detection? | **The run-state owner (Runestone)**; delete the forced interjection; file **GAP-46** for the registry-vs-contract discrepancy. | C13; `architecture-overview.md:203-207`; `runestone.md` 0 hits; UDG-M6 |
| **MQ-11** | The five-state colour scheme? | **A semantic enum** (`immediate\|blocking\|running\|pending\|done`) emitted by the module; the app maps it to its own tokens and owns motion; legible without colour or motion. The solid-vs-outline question is an **app-side** theming question — no contract rule. | UDG-C7 (MUST NOT) |
| **MQ-12** | Are summary-item decisions approval-family members? | **No** — the family stays four; no pending queue, no `reviewId`; the vocabulary is reused; the interaction record lives in Medium's session store; attention is never authority. | UDG-L14, UDG-C11, UDG-C13, UDG-L13 |
| **MQ-13** | May C8 material leave the machine for a Medium model call? | **Add the bound**: no unbounded window, and C8 material never leaves the machine without the operator's recorded hosted opt-in (UDR-73). **The guide is silent today** — UDG-C8 withholds it from the *user*, nothing withholds it from a *provider*. | UDG-C8; UDG-M4/UDR-28 |
| **MQ-14** | The Augur→Familiar interface? | **Cut from this module** — an app-level edge owed by **U7** (Familiar), which names the emitting namespace; "presentation options" has no referent in `familiar.md`'s 21-tool MCP surface. | UDG-A3 / UDR-19; `familiar.md` |
| **MQ-15** | The brief's item kinds vs UDG-C11's four? | **UDG-C11's four**; recent events / completed items / current plans are members of `state` and `goals/TODOs` — no new kind. | UDG-C11 |
| **MQ-16** | The `minLevel` declaration home + the floor? | **`docs/specs/medium.md` is the module's tool catalog**; UDG-L2(d) reads "the app's **or the module's**"; **no app-independent `minLevel`**; the floor is the presented tool set's floor per app (Runestone's = `full`). | UDG-L2(d); UDG-C9; `runestone.md` §4.5.3/§4.7.3 item 7 |
| **MQ-17** | The v1 cut: ~14 units or 4? | **4 code units + 1 prose unit** (the `CAT-M1..M4` shape) + 1 parked provider door; the rest parked with owners. | C5, C21; `CAT-M1..M4` |
| **MQ-18** | The parked-decision names, the D-numbers and the unit-id prefix? | **D20..D24** as named in §6.6 (parked items live in `docs/pending.md`, per D18/D19's precedent), and the **`MED-`** unit-id prefix so guide §1.3 stays one table. | C-8/C-9 precedent; `docs/pending.md` D18/D19 |

---

### 6.9 Unverified / caveats

- **The adjacent corpora WERE readable this pass** (`../Provident-Electron`, `../Provident-Node`) — so §6's four corrections are direct reads, not inferences. I did **not** open `../Runestone`, `../Emerald`, `../Gnosis` or `../Astrographer`; every Runestone fact above comes from `docs/specs/runestone.md` (`RUNESTONE-001`), and every Emerald fact from `docs/specs/emerald.md`'s §4.6.3 citation in the proposal (unre-read here).
- **Not verified:** whether a module-declared pane admitted by `ModuleCapabilities.panes` in fact paints in the app shell absent a `tiles` tree naming it — the type comment (`types.ts:612-617`) is the evidence and it is a *documentation* claim, not a test. It does not change the ruling (the app declares the node either way) but it is the one place a later `MED-` unit could reopen MQ-3.
- **Not verified:** whether either host admits a `ctx.storage` write when no `sessionRef` is published (i.e. whether a single app-scoped document is reachable at all) — `MED-M3`'s degradation arm assumes it is and refuses only the *wrap* verbs.
- **Costs are unpriced in units of work:** this review prices scope and sequencing only; the change analysis (step 3) prices the bill. The **one number that changed the price** is MQ-2 — v1 without a provider door removes the suite's first model-call unit from v1 entirely.
- **The guide is silent in four places** and each is marked a user question rather than ruled: the egress bound on a middleman model call (MQ-13), the all-stop rule (MQ-8), the solid-vs-outline theming question (S-10), and whether a durable behaviour profile may exist at all (MQ-9).

---

## 7. Step 3 — change analysis

- **Verdict: PROCEED-WITH-RESHAPES** (step 3 of 3; the gate-1 terminal verdict).
- **Evidence base this pass (read-only):** §4/§5/§6 of this record; `docs/specs/medium-proposal.md`; `docs/specs/unified-design-guide.md` (§1.1, §1.3, §4.2.3 UDG-L8/L9/L10/L12/L13/L18, §4.2.4 UDG-L2, §4.2.5 UDG-L14, §4.2.8 UDG-L17, §4.3.2 UDG-M2/M12/M13, §4.3.7 UDG-M14, §4.4 UDG-C2/C6, §4.4.3 UDG-C7, §4.7 UDG-C8–C14 and the `MEDIUM-MODULE` clarification block, §5 matrix + shared-module note, §6.2 UDR-01..UDR-64, §6.3/§6.3.1, §6.4, §7.1–§7.4, §8); `docs/decisions.md` (D1–D4, `D4-CARVEOUT-SCOPE`, `PROVIDENT-MODULES-HOME`, `MEDIUM-MODULE`, `MODEL-CATALOG-001`, `UNIFIED-DESIGN-GUIDE-001`, `RUNESTONE-GRAPH-CONVERSION`, `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, the §SPECULATIVE/IN GATE listing); `docs/pending.md` (S4, D18/D19); `docs/defects.md` (GAP-33..GAP-42); `docs/HANDOFF.md` (Round 7–11); `docs/next-steps.md` (Pass 79, the OPEN/DONE tables); `docs/architecture-overview.md` §4.3/§6.7; `docs/integration-matrix.md` §5; `docs/specs/centralized-model-catalog-review.md` §5.5/§6/§7; `Provident Modules/README.md`; `Provident Modules/provident-model-catalog/{package.json,src/manifest.ts,test/}`; `docs/specs/runestone.md` §2.2/§4.4.3/§4.5.3/§7.3 item 7/RSC-10; `docs/specs/emerald.md` §4.6.3; `AGENTS.md`.
- **Adjacent corpora WERE readable this pass** (`../Provident-Electron`, `../Provident-Node`): §6's four corrections are re-verified directly (§7.8), plus three new direct reads (§7.5 R-3, §7.6 CMQ-2).

**Headline.** The go-ahead authorizes **one prose unit — `MED-U1`** — and nothing else. It lands `docs/specs/medium.md` (new), **24** guide edits (not 20 — §7.2 finds four omissions), the `MEDIUM-001` row and the `D4-CARVEOUT-SCOPE` item-1 clause, six tracker files, and the register's 19 new rows. The deferred obligation is **4 TDD code units in a new package, 1 parked provider door, 6 per-app contract amendments, 3 foundation defects and 5 parked decisions** — priced at ≈ the catalog's bill, unit-for-unit. **Four things changed the price** (all verified this pass): the guide's own §1.3 is where deferred unit rows live and §6.6 never names it (§7.2 M-3); the anticipation mode's audit home contradicts itself between §6.6 item 4 and §6.7 (§7.6 CMQ-2); `InvocationCaller.sessionId` exists on Electron and is **not** the working session (§7.5 R-3); and §6.5's critical path skips `MED-M2`, which its own table makes `MED-M3`'s dependency (§7.3).

---

### 7.1 The change inventory

`P` = prose only; `C` = code + tests (full TDD cycle). "Gate" = the unit that lands it.

| Repo / file | Change | P/C | Trace | Gate |
| --- | --- | --- | --- | --- |
| this repo — `docs/specs/medium-review.md` | this §7 + §8; status header → **GATE 1 COMPLETE — PAUSED for go-ahead** | P | gate topology | **this pass** |
| this repo — **`docs/specs/medium.md` (NEW)** | the module contract, `MEDIUM-001`: §1 status; §2 what the proposal asks (cite the brief, do not restate); §3 feasibility verdict; **§4 the contract** — the S-11 **duty table** (name · declared inputs · outputs · refusal set · side-effect class · level (per app) · approval status · **no ambient reads**), the presentation-item model (UDG-C11's four kinds + schema + the **presentation-state enum** + the closed **interaction-state** machine + the attention record + the user-origin record), the derived work-state event payload, the `sessionRef`-keyed store + three wrap modes + archival guardrails, the projection + read-only `publicTools` leaf, the operator settings section, the availability rule, **S-9's surface-by-surface D4 parity table + the two sweeps**, the effective-policy seam, the per-app floor, the vocabulary; §5 the per-app amendment matrix; **§6 the fail-state table + the Property register** (UDR-65..83 + the 13 amended rows + the 7 dismissals, **no `FS-n` duplication**); §7 gaps + costs (GAP-43..46, the deferred units, D20..D24); §8 citations | P | all 31 MC rows; R1–R25; S-1..S-11 | **MED-U1** |
| this repo — `docs/specs/unified-design-guide.md` | **24 edits** (§7.2) — §1.1, §1.3, §4.2.3 ×3, §4.2.4, §4.2.5, §4.2.8, §4.3.2, §4.4, §4.4.3, §4.7 ×8 (incl. new `UDG-C15..C18`), §5, §6.2/§6.3.2/§6.4, §7.2/§7.3/§7.4, §8, + status line + `Companion docs` header | P | MC-1..MC-31 | MED-U1 |
| this repo — `docs/decisions.md` | ACTIVE row **`MEDIUM-001`** (§6.7, 4-column house style — *count fixed to the final edit total*, §7.2 M-8); the **`D4-CARVEOUT-SCOPE` item-1 replacement clause** (§6.7 — *audit home fixed per* CMQ-2); **retire** the `MEDIUM-PROPOSAL-001` §SPECULATIVE / IN GATE listing (`:63-70`) | P | §6.7; CMQ-2 | MED-U1 |
| this repo — `docs/pending.md` | **S4 → LANDED** (rewrite the constraint column: go-ahead, landed artifacts, deferred units); **D20** `MEDIUM-AGENT-CHANNEL`, **D21** `MEDIUM-ANTICIPATION`, **D22** `MEDIUM-BEHAVIOUR-PROFILE`, **D23** `MEDIUM-LOOP-DETECTION` *(only if the user keeps the duty in-house)*, **D24** `MEDIUM-MODEL-CALL` — last D-number is **D19** (`:88`), so D20..D24 are free | P | §6.6; MQ-18 | MED-U1 |
| this repo — `docs/defects.md` | new heading group `### GAP-43..GAP-46 — Medium handoffs` after GAP-42 (`:892-898`): **GAP-43** (no operator-policy read door; verified: `MainHalfCtx` 11 keys `store, node, declare, tool, service, storage, dialogue, events, auth, content, log` — `module-contract.ts:346-382`; `tier\|model\|llm\|aiLevel\|provider` → **0** files in both hosts' `src/`), **GAP-44** (module-declared-surface admission parity, SHOULD), **GAP-45** (no working-session id on the activation envelope / bus event, optional), **GAP-46** (this repo — registry-vs-contract "stagnation alerts"). Four fields each per AGENTS.md item 3 | P | V-1, C7, C10, C13 | MED-U1 |
| this repo — `docs/HANDOFF.md` | **Round 12** (last is Round 11, `:267`) — one bullet per GAP, owner + fix shape + "not a v1 blocker" | P | §6.6 | MED-U1 |
| this repo — `docs/architecture-overview.md` | **§4.3 PLANNED** row for `@auspicion/provident-medium` beside the catalog row (`:153`); **§6.7** occupant line (`:341-342`) — "no spec unit opened yet" → the spec + decision pointer | P | §6.5; `MODEL-CATALOG-001` row precedent | MED-U1 |
| this repo — `docs/integration-matrix.md` §5 | one Medium paragraph after the shared-module note (`:233-240`): a module is not an app; **v1 ships no surface**; each adopter owes a declared pane/stage node + a published work-state event + `sessionRef`; absence degrades (UDG-C17); cite `UDG-L17`, never re-enumerate | P | V-9, C7, V-13 | MED-U1 |
| this repo — `docs/next-steps.md` | **Pass 80** record (last is Pass 79, `:218`); the OPEN table's Medium row (`:537`) → gate-1 result / LANDED — *and fix the blank line that currently breaks that table at `:536`*; a `MED-U1` DONE row in the 7-column shape (`n/a (prose unit)` where the columns do not apply) | P | AGENTS.md item 2 | MED-U1 |
| this repo — `Provident Modules/README.md` | the `Medium/` row (`:14`) → spec unit + deferred units, **package name reconciled** (README says `@auspicion/medium`; §6.5/§6.7 say `@auspicion/provident-medium` — CMQ-4); a contract-obligations paragraph beside the catalog's (`:19-21`) | P | `PROVIDENT-MODULES-HOME` | MED-U1 |
| **6 per-app contracts** — `runestone.md`, `emerald.md`, `familiar.md`, `horoscope.md`, `astrographer.md`, `zodiac.md` | (§7.4 order) `runestone.md` first: §4.5.3 node ids + census delta (RSC-10's 8 panes/1 stage) + work-state event + `sessionRef`/wrap; §7.3 item 7's floor confirmed `full`; new `RSC` rows. `emerald.md`: the `approve\|revise\|reject` + comment precedent (§4.6.3), its nodes + event. `familiar.md`: U7 gains the Augur-side presentation obligation + names Medium as the middleman format's implementation + the profile-vs-immediate-wipe rule. `horoscope.md`: the run/execution owner for the deferred stop + loop duties. `astrographer.md`/`zodiac.md`: bare **MAY adopt; absence degrades** (Zodiac has no GUI — a MAY with no surface) | P | §6.6 tail; MQ-3/14 | **MED-U2** (deferred) |
| `Provident Modules/Medium/` | **MED-M1..M4** (§7.3) — `@auspicion/provident-medium` | **C** | §6.5 | spec → red → green |
| `../Provident-Electron` (+ Node twin) | **MED-F1** (GAP-43 read door, AI-free named), **MED-F2** (GAP-45 session id), GAP-44 parity | C | V-1, C10 | deferred |

---

### 7.2 The guide amendment set — §6.6's 20 items, verified against the guide

Every clause id §6.6 cites **exists and says what §6.6 says it says**. Verified locators: §1.1 `:95-128`; UDG-L8 `:700-715`; UDG-L9 `:717-752` (the "second no-MCP-path store" is UDG-M14, `:1279-1280`); UDG-L13 `:772-797` (the ring "gains exactly one more record type" `:779-782` — the override — and the debug-view toggle is already listed `:777-779`); UDG-L2(d) `:589-590`; UDG-L14's family of four `:858-866`; UDG-L17 item 1 `:949-954`, item 2 `:955-958`, item 3 `:959-971`; UDG-M12 `:1030`, M13 `:1085`, M14 `:1279`; UDG-C2 `:1384-1392`; UDG-C7 `:1454-1463`; UDG-C8 `:1608-1620`; UDG-C9 `:1622-1647` (floor sentence `:1629-1633`, catalog clause `:1635-1641`, checkable "every tool it presents has `minLevel ≥ support-only`" `:1647`); UDG-C10 `:1649-1657`; UDG-C11 `:1659-1671`; UDG-C12 `:1673-1682`; UDG-C13 `:1684-1708`; UDG-C14 `:1710-1726`; §5 note `:1754-1765`; §7.2 `:2039`; §7.3 `:2084`; §7.4 `:2111`; §8 `:2146`. **Id headroom confirmed:** `UDG-C15..C18` are free (highest is C14); `UDR-65+` free (highest 64); **`ACP-38+` free (highest ACP-37)**.

**Four omissions — the list is 24 edits, not 20:**

- **M-1 · the status line (`:6`) and the `Companion docs` header (`:8-44`).** Item 20 names §8 but not the two places the amendment is *recorded*: `:6` reads "amended 2026-12-28 by `MODEL-CATALOG-001` (17 edits …)", and the header's citations list (`docs/decisions.md` rows, `docs/pending.md` "(S2, S3 landed, D18/D19)", `docs/defects.md` GAP list, Rounds) must gain `MEDIUM-001`, `MEDIUM-MODULE`, `RUNESTONE-GRAPH-CONVERSION`, S4, D20..D24, GAP-43..46, Round 12, `docs/specs/medium.md`. `MODEL-CATALOG-001`'s row counted "+ header `Companion docs`" as its 17th; Medium's must too.
- **M-2 · §1.3 "Deferred per-app units".** That table (`:152-180`) is where the `CAT-` rows live (`:169-180`). The `MED-` rows (MED-M1..M4, MED-F1, MED-F2, MED-U2, MED-A-*) belong there, and MQ-18 *says so* ("the `MED-` unit-id prefix so guide §1.3 stays one table") — but no §6.6 item edits §1.3.
- **M-3 · the §4.7 register note (`:1601-1602`).** It reads "`UDR-31..UDR-37` keep `per-app presentation unit` as their `home` **until a `MEDIUM-*` spec unit opens**". Gate 2 *is* that unit; the sentence must be superseded by a dated note (and note the three spellings in the `home` column today: `per-app presentation unit` ×5, `per-app session/presentation unit` UDR-36, `per-app session/archival unit` UDR-37 — the two-part home lands on all three).
- **M-4 · UDG-C9's *first* sentence.** Item 8 stages the catalog clause (`:1635-1641`); it does not stage **"reads the main model's output, reasoning and actions"** (`:1623`). In v1 Medium reads **nothing** from the model — the summary is app-derived (S-3) — so that sentence is also a v1 non-obligation and needs the same dated staging note (see CMQ-3).

**Eight corrections to §6.6's own wording:**

| # | §6.6 says | Correct |
| --- | --- | --- |
| G-1 | item 20: "the **three** new GAPs in §7.4" | **four** — GAP-43, 44, 45, 46 |
| G-2 | "20 edits" / the §6.7 row's "**20 changes**" | item 20 bundles **five** sections (§5, §7.2, §7.3, §7.4, §8) and items 8 and 19 bundle three each; the count is **24 numbered items** once M-1..M-4 are added. The decision row's number **must equal the final edit total** — the catalog's own residual risk #9 |
| G-3 | item 3: "`ctx.storage('medium')` is a **third** no-MCP-path module store" | the guide's only ordinal is UDG-M14's "**the second** no-MCP-path store" (`:1279`) — the operator storeroom then the vault. A module-owned root is separately established (§7.2 `:2045-2046`, `UDG-L9` `:736-737` for `ctx.storage('catalog')`). Write "**the second module-owned** no-MCP-path store" and drop the ordinal |
| G-4 | item 8 stages "UDG-M12 / UDG-C9 (catalog clause)" | it must also stage UDG-C9's **read** sentence (M-4), and UDR-32's checkable "its calls record `tier` and its role" (`:1854`) is **vacuously** satisfied by zero calls |
| G-5 | R23: "§2.2 lists **eleven** export entries under the words 'ten subpaths'" | **false positive.** The proposal says "eleven keys (`.` + ten subpaths)" — 1 + 10 = 11, and the enumeration is exactly ten subpaths. Verified against `package.json`'s 11-key `exports` map. Drop that clause; R23 keeps only the AGPL wording ("published under AGPL-3.0-only (D1)") |
| G-6 | item 12 amends "UDG-C9's floor sentence"; MC-3 "amends UDR-32" | say **which** sentence: UDG-C9 `:1629-1633` (floor) + `:1647` (checkable). UDR-32's "**never `full`**" clause (`:1854`) is about *its own writes* and **stands** — only its floor clause ("works at `support-only` or higher") changes. Note `runestone.md` §4.5.3 (`:655-657`) already reads the per-app floor — this amendment is the guide catching up with it |
| G-7 | — | the guide **§7.1 (second list) item 3** records the confirmed floor as "`support-only` or higher (the tools' floor)" (`:2018-2020`). Add a one-line consistency pointer to the amended UDG-C9 (same document — no §1.2 override rule applies) |
| G-8 | — | the new §6.2 rows need **`ACP-38..ACP-56`** in the "ACP / candidate ids" column (§6.4 opens "All 37 candidate properties (ACP-01..ACP-37) map one-to-one"; the Medium amendment extends that chain 37 → 64 → **83**) |

**One internal contradiction to fix before pasting (CMQ-2):** §6.6 item 4 says "**no new ring record type**", while the §6.7 `D4-CARVEOUT-SCOPE` clause says the anticipation mode is "**audited in the §4.2.3 ring**". UDG-L13's ring audits level changes, `approvalRequired` toggles, review decisions, the `ultra` promotion, the `debug-view` toggle and the `tier-default-override` — not an anticipation mode. One of the two must move.

---

### 7.3 The unit table with costs

**Verdict on the cut: 4 code units + 1 prose unit is right** — unit-for-unit with the only evidence the suite has. Sizes are stated as a multiple of the catalog unit they mirror (`CAT-M1` 113 tests / 16 `dist` files; `CAT-M2` +109 / 20; `CAT-M3` +145 / 28; `CAT-M4` +91 / 40; **458 total, 21 test files**).

| Unit | Repo | Kind | Scope | Depends | Closes | Cost |
| --- | --- | --- | --- | --- | --- | --- |
| **MED-U1** | this repo | **prose** | `docs/specs/medium.md` + the **24** guide edits + `MEDIUM-001` + the carve-out clause + S4/D20..D24 + GAP-43..46 + Round 12 + overview/matrix/README/next-steps | go-ahead | R1–R25; all 31 MC rows | **1 full prose pass + the read-only reviewer loop to EMPTY + doc-review + tracker gate.** `U-CAT-1`'s precedent (Pass 19u): a gate-2 loop pass-1 recorded 5 MINOR. **+1 item the catalog had no analogue for:** the §4 duty table (MC-27) must be *enumerable* at gate 2, not deferred |
| **MED-M1** | `Provident Modules/Medium/` | **TDD** | Package skeleton (`@auspicion/provident-medium`, AGPL-3.0-only, `publishConfig.access: public`); **two per-host emitters**; capabilities `{settings, storage, tools, publicTools}` + Node `eventSubscriptions`; `requires.modules: []`; the Electron `entry` + **`client`** + **`coeffects`** members; the Node seven required members + `storage[{name,modes}]` + **`exports: {addresses:[],storageRoots:[]}`**; **GAP-41's ruling inherited** (no `exports` datum on Node, no `capabilities.events` on Electron) | MED-U1 | MC-20 (availability half), MC-3 (no-app-independent-floor half), the UDR-31..37 co-home | **≈0.6–0.8 × `CAT-M1`** (~60–90 tests). *Second-occupant risk* (§7.5 R-1) is the reason it is not smaller: the toolchain is now copyable, the second-occupant behaviour is not yet proven |
| **MED-M2** | `"` | **TDD** | The presentation-item model: UDG-C11's four kinds + the brief's members (§6.4 R25), schema, the **presentation-state enum** (`immediate\|blocking\|running\|pending\|done`), the closed **interaction-state** machine (`presented → answered\|corrected\|dismissed\|superseded`), the attention record (explicit vs hover/dwell/focus), the user-origin record (`{itemId, sessionRef, actorGesture, at}`) | MED-M1 | MC-7, MC-8, MC-9, MC-12, MC-18, MC-26 | **≈1.0–1.3 × `CAT-M2`** (~110–150 tests) — **the largest MED unit**, and the one place to split (M2a kinds+schema+enum / M2b interactions+attention+user-origin) *if* the context budget demands it — not before a TestWriter's red set shows it (RCA-5) |
| **MED-M3** | `"` | **TDD** | `ctx.storage('medium')` keyed by `sessionRef`; the three wrap modes as a closed state machine; archival guardrails sizing the **app-local** archive (GAP-35's scope note); retention/wipe; `storage-unknown` to a sibling | MED-M2 | MC-11, MC-13, MC-16, MC-22 | **≈0.8–1.0 × `CAT-M3`** (~100–140 tests). **Gated on MQ-5**; `CAT-M3` lost an atomicity line item because `ctx.storage` is atomic (`storage.ts:146-170`) — M3 inherits that |
| **MED-M4** | `"` | **TDD** | Bus projection emitter (`quiet: true`) + the read-only `publicTools` **leaf** (a bare leaf — a dotted name refuses `public-tool-malformed`, `src/manifest.ts:368-369`) + the two host-shaped settings sections + the boundary schema sweep | MED-M3 | MC-1, MC-14, MC-19, MC-21, MC-28; the D4 parity sweep | **≈1.0 × `CAT-M4`** (~80–110 tests) — glue over pure shapers, but two host-shaped sections. GAP-42's host plumbing is **not** its problem. Depends on the **MQ-4/MQ-6 rulings**, not on `MED-F1` |
| **MED-M5** | `"` | **deferred code** | The provider door: the catalog reader, the `fast` tier declaration, the per-call record naming tier + role | MQ-2, GAP-43 | MC-15 (the call half) | parked `MEDIUM-MODEL-CALL` (D24). **Removes the suite's first model-call unit from v1 entirely** — the one number that changed the price |
| **MED-U2** | this repo | **prose, deferred** | The per-app amendments (§7.1's 6 contracts). **Runestone first** (RSC-10's frozen 8/1 census) | MED-U1 | MC-19 per-app | 6 contracts |
| **MED-A-R1 / -E1 / -A1** | `../Runestone`, `../Emerald`, `../Astrographer` | **deferred code** | The consumer halves | MED-U2 | — | each gated on its own app unit |
| **MED-F1** | `../Provident-Electron` (+ Node twin) | **deferred code** | **GAP-43** — the operator-policy read door (AI-free named) | GAP-43 | MC-2 | **not a v1 blocker** |
| **MED-F2** | both hosts | **deferred code** | **GAP-45** — a working-session id on the activation envelope / bus event | GAP-45 | MC-13 half | optional |

**Re-cut ruling (three refinements to §6.5):**
1. **Keep the four code units.** Splitting M2 into M2a/M2b would produce a unit whose test surface is a strict subset — against RCA-5's purpose. Record it as the *fallback* cut only.
2. **M3's fallback is a merge into M4**, not a split: if MQ-5 answers "no app publishes `sessionRef` in v1", M3 degenerates to "store + `ValidationError {field:'sessionRef'}` refusal + an inert wrap machine" and should fold into M4 rather than stand as a unit.
3. **M4 does not depend on `MED-F1`.** It is written to the UDG-L12 default arm (S-1's absence-is-not-a-refusal ruling), which already verified clean.

**Critical path — §6.5's stated path skips a unit.** §6.5 says "MED-U1 → MED-M1 → MED-M3", while its own table lists M3's dependency as **MED-M2**. The correct serial chain is **MED-U1 → MED-M1 → MED-M2 → MED-M3 → MED-M4** (one repo, serial), with **MQ-5 the one gate inside it** (at M3). `MED-F1` may run in parallel any time after the go-ahead. **Nothing in v1 is blocked on a foundation change.**

**Honest total:** v1's four MED units ≈ **350–490 tests** — the same order as the catalog's 458. The brief as dictated (the family) would be **~3–4× that** (the critique's "~14 units").

---

### 7.4 The landing order, the go-ahead's blast radius, and the register tally

```
[this pass] review §7 + §8 · status header → GATE 1 COMPLETE · pending S4 (gate-1 result)
             · next-steps Pass 80 (CURRENT WORK + OPEN row) · decisions in-gate listing unchanged
   │
   ▼  ⏸ PAUSE — user go-ahead + the 18 MQ answers (+ CMQ-1..CMQ-4, §7.6)
MED-U1   docs/specs/medium.md  ·  guide ×24  ·  MEDIUM-001 + carve-out item-1 clause
         ·  S4→LANDED + D20..D24  ·  GAP-43..46 + Round 12  ·  overview §4/§6.7
         ·  matrix §5 note  ·  README Medium row  ·  next-steps pass record
   │
   ├── SERIAL (one repo):  MED-M1 → MED-M2 → MED-M3 ⛔MQ-5 → MED-M4
   ├── PARALLEL:           MED-F1 (GAP-43) ‖ MED-F2 (GAP-45, optional)
   ├── PER APP (after U1): Runestone → Emerald → Familiar → Horoscope → Astrographer/Zodiac
   └── PARKED:             D20..D24 · MED-M5 (D24) · MED-A-* (gated on MED-U2)
```

**What the go-ahead authorizes.** Gate 2 — the **prose unit `MED-U1` only**: `docs/specs/medium.md`, the guide's 24 edits, the `MEDIUM-001` row and the `D4-CARVEOUT-SCOPE` item-1 clause, and the tracker rows of §7.1. **It authorizes no code unit.** By the delegation gate, `MED-M1` is delegable only once `docs/specs/medium.md` exists **and** the read-only reviewer loop has returned EMPTY. The code units then run the full cycle in their repo (red → green → adversarial → blind-greens (parked, no consumer) → doc-review → trio), exactly as `CAT-M1..M4` did.

**The 7 open register rows `UDR-31..UDR-37`.** Their `home` **stays** the per-app presentation/session unit; `@auspicion/provident-medium` is added as the shared **implementation** (two-part home, C6/R13). Their `checkable-status` stays `intent/parked` — no code exists. The three `home` spellings (§7.2 M-3) each gain the second half; the §4.7 register note (`:1601-1602`) is superseded by a dated note. This is **not** a wholesale re-home.

**The register tally, verified against the guide's current §6.4 (`:1959-1963`).** Today: **64 rows** — **52 `intent/parked` · 3 part-parked (UDR-14, UDR-16, UDR-54) · 9 `deterministic-checkable` (UDR-01/02/03/04/06/07/15/19/22)**; growth chain **28 → 29 → 30 → 35 → 37 → 64**. §6.3's tally reconciles exactly: **41 candidates (19 `MPC1..19` + 22 `MPC-01..22`) → 31 MC rows → 19 net-new rows (`UDR-65..UDR-83` = 19 ✓) + 13 amended rows + 2 out-of-scope rows + 7 dismissals**. The 34 attributions over 31 rows resolve as: **19 MC rows produce the 19 new rows** (MC-2, 4, 5, 6, 7, 8, 12, 14, 15, 18, 19, 20, 23, 24, 25, 26, 27, 28, 29); **10 MC rows are amendment-only**; **2 are out-of-scope** (MC-30, MC-31); the **13 distinct amended rows** (UDR-01, 06, 07, 08, 13, 19 + UDR-31..37) come from those 10 plus MC-7 (→UDR-34), MC-28 (→UDR-19) and MC-2's implicit UDR-01 clause. The 7 dismissals match §6.3's own list: **3 dismissed** (a Medium-owned palette/token set — UDG-C7; a module-declared pane/stage as the v1 route; the Augur→Familiar interface as a *Medium* obligation) + **4 dismissed-with-rationale** (a fifth approval-family member; anticipation as a user-settable autonomy lever; the loop-breaker's forced interjection; token/cost accounting — reuses §6.3's existing row, `:1892`).

**After Medium: 83 rows (UDR-01..UDR-83), growth 37 → 64 → 83.** The guide's §6.4 must be re-stated in the same pass (its "the tally, explicitly (64 rows)" sentence). Expected split — **proposed, the SpecWriter owns the status column**: **67 `intent/parked` · 7 part-parked · 9 `deterministic-checkable`** (the 9 pre-catalog deterministic rows stay the only full-deterministic set). The four new rows that should carry a **part-parked** deterministic half: **UDR-68** (the "no MCP tool reads or raises it" sweep), **UDR-76** (the `requires.modules` manifest sweep), **UDR-81** (the duty-table enumeration), **UDR-82** (the one-Medium-per-app-instance sweep). Deferred-with-decision: UDR-73 (D24), UDR-77/79/80 (D20), UDR-78 (the run-state owner), UDR-83 (D22). **Co-homes: 7** (UDR-31..37). **New ACP ids: ACP-38..ACP-56** (19). A new **§6.3.2** Medium dismissal block (7 rows); §6.3 and §6.3.1 stay untouched. **No candidate is left unmapped** (GW-PBT-R1/R2/R12).

---

### 7.5 Risks, and what slips if it slips

**R-1 · Second-occupant risk.** `@auspicion/provident-medium` is the suite's **second** shared module and the first *presentation-layer* one. Verified this pass: its doors all exist (`MainHalfCtx` 11 keys; Electron `ModuleCapabilities` admits `panes|zones|templates|tiles` `:561/569/573/617`; Node `CAPABILITY_KEYS` 16 incl. `settings` `manifest.ts:136-151`), and `ctx.storage` **is** a no-MCP-path durable store (§7.2 `:2045-2046`). What is *not* proven: a second package's build-time inclusion beside the catalog's in one app's `modulesDir`, and a second bus projection co-existing on the same bus. **Mitigation:** the catalog is now the template (same folder, toolchain, 11-key exports map, two emitters, `ELECTRON_ENTRY` invariants). **What slips:** `MED-M1` is MED-U2's and every consumer unit's precondition — if it slips, nothing downstream starts.

**R-2 · The `MED-M3` gate on MQ-5.** §6.2 S-4 rules `sessionRef` app-published and refuses the write `ValidationError {field:'sessionRef'}` without one — so **the three wrap modes are not exercisable until an app publishes it**. MQ-5 is therefore load-bearing for a *unit*, not just a clause. *Correction to GAP-45's scope (verified this pass):* `InvocationCaller.sessionId?: string` **does** exist (`module-contract.ts:145-151` — "the live session (omitted for an agent/non-session connection)"), but it is the **auth** session, visible only inside a tool handler's second argument, and absent for a non-session connection — it **cannot** carry the working session UDG-C13's wrap governs. GAP-45 and `MED-F2` must say so, or a reviewer will "fix" the defect by reusing `sessionId`. **What slips if MQ-5 is late/negative:** M3 collapses into M4 (see the re-cut ruling).

**R-3 · "Nothing renders until an app adopts" (`MED-M4` + `MED-U2`).** v1 ships **no surface** (S-2: the app declares the node). So the module is invisible until an adopter declares a pane/stage id, a census delta, pre-authored fallback nodes, the work-state event and `sessionRef`. The blind-greens and live-scenario gates will record **"parked (no consumer)"** for all four code units, as `CAT-M1..M4` did — the module's first *demonstrable* behaviour is `MED-U2`'s Runestone unit, not v1. **What slips:** M4 → nothing renders at all; U2 → no app adopts it and v1 stays a library.

**R-4 · Does v1 without a model call still honour UDG-C9's catalog clause?** **Yes — but two sentences, not one, are staged.** The tier/catalog clause (`:1635-1641`) is honoured *latently*: `tierDefault: fast` stays declared, the checkable "its calls record `tier` and its role" (`:1646`) is satisfied by **zero calls**, and the clause is exercised when `MED-M5`/D24 lands. But UDG-C9's *first* sentence — "reads the main model's output, reasoning and actions" (`:1623`) — is **also** not v1 behaviour: the summary is app-derived (S-3). §6.6 item 8 stages only the first. **Fix:** one dated staging note covering both, plus the register note on UDR-32 (G-4). **What slips if it is not staged:** a later reader sees a MUST the v1 code openly breaches, and `MED-M2`/`M4` carry an unimplementable checkable — a gate-8 finding.

**R-5 · The per-app amendment bill — 6 contracts, in order.** Verified against the guide §5 matrix (`:1736-1752`): **Runestone** (first adopter, `MED-A-R1`; its §4.5.3 already carries UDG-C8..C14 — it gains the declared node ids, the RSC-10 census delta, the event and `sessionRef`; §7.3 item 7's floor confirmed `full`), **Emerald** (the `approve|revise|reject` + comment precedent is Emerald's `§4.6.3`, `emerald.md:565`; blocked on E2/U4), **Familiar** (U7 gains the Augur-side presentation obligation; `familiar.md` has 0 "middleman" today), **Horoscope** (the run/execution owner for the deferred stop + loop duties — a pointer, not a surface), **Astrographer** and **Zodiac** (bare MAY adopt; absence degrades — Zodiac has **no GUI**, so its clause is a MAY with no surface). **Gnosis** (no GUI, headless), **Astral/Augur/Firmament/Solomon** (EXEMPT) and **Mystery** (DEFERRED) owe nothing. **What slips:** an app that adopts Medium without its amendment has an undeclared presentation node → `pane-zone-undeclared` / `template-stage-not-a-page` (UDG-C2).

**R-6 · Design-for-conversion risk.** `RUNESTONE-GRAPH-CONVERSION` is **already ACTIVE** (`decisions.md:55`) and asks v1 for one checkable thing: the **duty table** (`MED-U1` §4 — MC-27 → UDR-81). If `docs/specs/medium.md` does not carry it, the constraint is unfalsifiable again (C23's original finding). **Honest scope:** contract-level enumerability only — an Electron module's runtime *is* an opaque function-string by host construction, so "no opaque imperative logic" is unachievable in code and is correctly scoped out (S-11). **What slips:** the post-V1 Runestone unit becomes a redesign, not a conversion — the one cost the standing constraint exists to prevent.

**R-7 · The CMQ-2 audit contradiction.** §6.6 item 4 ("no new ring record type") vs §6.7 ("audited in the §4.2.3 ring"). MC-6/UDR-68 says "every change is audited" — the spec cannot write that sentence without choosing a home. **What slips:** the `D4-CARVEOUT-SCOPE` row and the §6.2 row assert two different things; gate-8 mapping breaks.

---

### 7.6 The user decisions the change analysis needs

**Cross-check of §6.8's `MQ-1..MQ-18`.** Thirteen are **genuine user rulings** (a contract does not settle them: a funding call, a constitutional carve-out amendment, a new app obligation, or a place where the guide is silent): **MQ-1** (per-app or suite-wide), **MQ-2** (v1 provider door), **MQ-3** (node owner + the app obligation), **MQ-4** (the host-composed seam = a foundation change), **MQ-5** (`sessionRef` = an app obligation), **MQ-6** (anticipation's owner **and** carve-out item 1), **MQ-7** (cut the agent-facing duties), **MQ-8** (the all-stop rule — **the guide is silent**), **MQ-9** (a durable profile's privacy class), **MQ-10** (loop-detection owner + GAP-46), **MQ-13** (the egress bound — **the guide is silent**), **MQ-14** (the Augur→Familiar cut — hands an obligation to U7), **MQ-17** (the unit cut). Five are **confirmations, not open questions** — the contract already answers them: **MQ-11** (UDG-C7 forbids the palette; the enum follows), **MQ-12** (UDG-L14 stays four), **MQ-15** (UDG-C11's four kinds), **MQ-16** (UDG-L2(d) as amended), **MQ-18** (housekeeping — D-numbers and the `MED-` prefix).

**Four the change analysis adds:**

| # | Question | Recommended answer | Leans on |
| --- | --- | --- | --- |
| **CMQ-1** | **The gate-2 landing set's shape:** one prose unit at once (guide ×24 + `MEDIUM-001` + carve-out + trackers + `docs/specs/medium.md`), or split — e.g. the guide amendments + decision row first, the spec second? | **One unit, all at once** — the `U-CAT-1` precedent. Splitting leaves the guide asserting rules with no contract of record, and the §6.2 mapping check vacuous | `centralized-model-catalog-review.md` §7.5; AGENTS.md gate 2 |
| **CMQ-2** | **The anticipation mode's audit home:** a **fourth** ring record type (amending UDG-L13's "exactly one more" bound, `:779-782`), or the module's own store/audit path? | **A fourth ring record type** — UDG-L13's ring *is* the operator-settings audit and anticipation is an operator setting; it costs a UDG-L13 amendment (§6.6 item 4 rewritten) and one new record shape. **This resolves R-7 before the row is pasted** | guide UDG-L13 `:772-797`; §6.6 item 4 vs §6.7; MC-6 |
| **CMQ-3** | **v1 stages UDG-C9's read sentence too** — confirm that v1 Medium reads nothing from the model (the summary is app-derived), so "reads the main model's output, reasoning and actions" carries the same dated staging note as the tier/catalog clause | **Yes** — one staging note covering both sentences; UDR-32's `tierDefault: fast` text stays with a dated note and its call-record checkable is vacuously satisfied | UDG-C9 `:1623`, `:1635-1647`; S-3; §6.6 item 8 |
| **CMQ-4** | **The package name:** `@auspicion/provident-medium` (§6.5/§6.7) or `@auspicion/medium` (`Provident Modules/README.md:14`)? | **`@auspicion/provident-medium`** — it matches the `provident-*` convention, the catalog precedent and the folder; **fix the README row in the same pass** | `Provident Modules/README.md:13-14`; `PROVIDENT-MODULES-HOME` |

**Prerequisites for the go-ahead** (the prose unit cannot be written without them): **MQ-1, 2, 3, 4, 5, 6, 7, 9, 10, 13, 17, 18** and **CMQ-1, 2, 3, 4**. Each maps to a guide item or a row the landing writes (MQ-1 → UDG-C15/MC-28; MQ-3 → item 9/C7; MQ-4 → item 2/UDG-L8; MQ-5 → item 15/UDG-C15; MQ-6 → item 7/UDG-L17 item 1 **and the carve-out row**; MQ-7/9/10 → D20/D22/D23 + GAP-46; MQ-13 → UDR-73; MQ-17 → the §6.5 table the go-ahead authorizes; MQ-18 → the D-numbers in `pending.md`).

**Can be answered later** (nothing in `MED-U1` turns on them): **MQ-8** (deferred with D20), **MQ-11, MQ-12, MQ-15, MQ-16** (confirmations; the amendments are written from the clauses as they stand), **MQ-14** (the Familiar obligation is U7's, later).

---

### 7.7 Gate-1 close-out checklist

**For gate 1 to close and gate 2 to open, all of these must be true:**

1. **§7 + §8 written** in this record; the status header flipped to **GATE 1 COMPLETE — PAUSED for go-ahead**; the §6.8 questions consolidated (with CMQ-1..CMQ-4 and the prerequisite split) into §8.
2. **The decision row drafted** — §6.7's `MEDIUM-001` in the register's 4-column `DECIDED:` house style (`Decision | Date | What it pins | Source`), with its edit count **equal to the final guide edit total** (24 after §7.2's M-1..M-4; G-2).
3. **The amendment set enumerated and reconciled against the guide** — 24 items, every clause id located, G-1..G-8 corrected, **CMQ-2 resolved**, and **ACP-38..ACP-56 reserved** for the 19 new rows.
4. **The trackers ready** — `docs/pending.md` S4 records the gate-1 result and the pause; `docs/next-steps.md` carries the **Pass 80** record and the OPEN row's state *(and the table break at `:536` fixed)*; `docs/decisions.md` §SPECULATIVE / IN GATE still reads "IN GATE 1" (nothing enacted) until the go-ahead.
5. **The candidate properties mapped** — 41 → 31 MC rows → 19 new + 13 amended + 2 out-of-scope + 7 dismissals, with ACP-38..56 assigned (GW-PBT-R1/R2/R12).
6. **The go-ahead recorded** — the user's answers to §8 (the 16 prerequisites) written into the record **before** gate 2 opens, in the `MODEL-CATALOG-001` §7.7 form.
7. **Gate 2's entry condition stated**: `MED-U1` only; **`MED-M1` is not delegable** until `docs/specs/medium.md` exists and the read-only reviewer loop returns EMPTY.

**Explicitly NOT enacted by this review:** `MEDIUM-001`; the `D4-CARVEOUT-SCOPE` item-1 clause; any of the 24 guide edits; `docs/specs/medium.md`; the guide's §6.2 rows **UDR-65..UDR-83**, the 13 amendments, the §6.3.2 dismissals or the §6.4 tally; S4 → LANDED; **D20..D24**; **GAP-43..GAP-46**; **Round 12**; the overview §4 row / §6.7 pointer; the matrix §5 note; the README Medium row; the Pass 80 record; **any code unit, any test, any per-app amendment, and any change to a host corpus**; and `RUNESTONE-GRAPH-CONVERSION`'s obligation (the duty table is a *gate-2* deliverable, not this review's).

---

### 7.8 Evidence base, and what was verified vs. not

- **Verified by direct read this pass:** the guide's every clause id, register row, status tally and count cited above; `package.json`'s 11 export keys; 21 catalog test files; `MainHalfCtx`'s 11 keys and the absence of any AI/policy member (`module-contract.ts:346-382`); `tier|model|llm|aiLevel|provider` → **0** files in `Provident-Electron/src` and `Provident-Node/src`; Electron `ModuleCapabilities` `panes|zones|templates|tiles` (`types.ts:561,569,573,617`) and `tiles` as "the ONE layout authority" (`:612-617`); Node `CAPABILITY_KEYS` 16 (`manifest.ts:136-151`); `InvocationCaller.sessionId` (`module-contract.ts:145-151`); `ctx.service` = an HTTP-endpoint door (`src/main/modules/services.ts:1-40`) and `ctx.content` = the hosted-content door (`astral-contracts.ts:426-435`) — **neither** is an operator-policy read; `sessionId`/`sessionRef` absent from the module activation envelope; last pass **79**, last Round **11**, highest GAP **42**, last D-number **19**, highest ACP **37**, highest UDR **64**, highest UDG-C **14**.
- **Carried unverified:** whether a module-declared pane admitted by `ModuleCapabilities.panes` in fact paints absent a `tiles` tree naming it (a type comment, not a test — the one place MQ-3 could reopen); whether either host admits a `ctx.storage` write with no `sessionRef` published (`MED-M3`'s degradation arm assumes it does); the catalog's 458-green test tally was **not** re-run this pass (read-only mandate) — 21 test files confirmed; `../Runestone`, `../Emerald`, `../Gnosis`, `../Astrographer` were **not** opened — every Runestone fact comes from `docs/specs/runestone.md`, every Emerald fact from `docs/specs/emerald.md` §4.6.3.
- **Costs are now priced in units of work** (§7.3): 1 prose unit, 4 code units ≈ 350–490 tests, 1 deferred conditional, 6 per-app contracts, 5 parked decisions, 4 foundation defects of which **only GAP-46 is this repo's**.

---

*End of §7. Gate 1 closes on the go-ahead. Nothing in this section is enacted.*

---

## 8. Open questions for the user (consolidated at the gate-1 pause)

The gate stops here. `MQ-1..MQ-18` are §6.8's list; `CMQ-1..CMQ-4` are the change
analysis's additions (§7.6). Answer "take recommended on all except …" — each row
carries the recommended answer and the clause it leans on.

### 8.1 Prerequisites (the prose unit cannot be written without these)

| # | Question | Recommended answer | Leans on |
| --- | --- | --- | --- |
| **MQ-1** | One `Medium` per app instance, or one across the suite? | **Per app instance** — the suite has no shared-module root; cross-app reach is Augur→Familiar; the profile is per app-instance. | `MODEL-CATALOG-001` sharing-unit ruling; UDG-A3; UDR-19 |
| **MQ-2** | Does v1 need a provider door? | **No** — v1 makes zero model calls; the summary is app-derived. Park the provider door + the `fast` tier + the catalog-read clause as `MEDIUM-MODEL-CALL` (D24). | UDG-C9 + its catalog clause; C1; UDG-L18 |
| **MQ-3** | Who declares the presentation node? | **The app**; Medium ships no surface in v1; each adopter owes its declared ids + census delta + fallback nodes. | UDG-C2; Electron `types.ts:612-617` (the `tiles` tree is the one layout authority); UDR-34; RSC-10 |
| **MQ-4** | How does a module learn the effective AI policy? | **Host-composed at activation + one read-only, AI-free-named door**; absent ⇒ the UDG-L12 default (`ai-disabled` + `approvalRequired:false`, debug view off) and the last committed summary only; file **GAP-43**. Not a v1 blocker. | UDG-L8/L9; UDR-01/UDR-10/UDR-11 |
| **MQ-5** | Session identity + the wrap event? | **App-published `sessionRef` + wrap gesture** in v1; file **GAP-45** for a host envelope id. **`MED-M3` is gated on this**; a negative answer folds M3 into M4. | UDG-C13; UDR-47; UDG-C15 |
| **MQ-6** | Anticipation: owner, home, carve-out, shape? | **Operator, per app, in the AI-policy record; `D4-CARVEOUT-SCOPE` item 1 gains it; never MCP-readable or settable; closed set `off < draft < assist < auto`; narrows only (`approvalRequired` always wins); v1 ships none (D21).** | UDG-L8, UDG-L16, UDG-L17 item 1, UDG-L14/UDR-06 |
| **MQ-7** | The agent-facing mutations in v1? | **Cut** into `MEDIUM-AGENT-CHANNEL` (D20), owners named: stop/run-control → the run-state owner; seeding/refresh → each app's own agent tool surface; Medium may only request and report. | `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`; UDG-L14/UDR-06; carve-out item 2 |
| **MQ-9** | The behaviour profile? | **Defer behind its own decision (D22)**; if it exists it is per-app, user-visible, user-deletable, deleted with the session under immediate wipe, never default-MCP-readable. | UDG-C13 mode 1; §7.1 item 1; D4 |
| **MQ-10** | Who owns loop/stall detection? | **The run-state owner (Runestone)**; delete the forced interjection; file **GAP-46** for the registry-vs-contract discrepancy. | C13; `architecture-overview.md:203-207`; `runestone.md` 0 hits; UDG-M6 |
| **MQ-13** | May C8 material leave the machine for a Medium model call? | **Add the bound** (UDR-73): no unbounded window, and C8 material never leaves the machine without the operator's recorded hosted opt-in. **The guide is silent today** — UDG-C8 withholds it from the *user*, nothing withholds it from a *provider*. | UDG-C8; UDG-M4/UDR-28 |
| **MQ-17** | The v1 cut: ~14 units or 4? | **4 code units + 1 prose unit** (the `CAT-M1..M4` shape) + 1 parked provider door; the rest parked with owners. | C5, C21; `CAT-M1..M4` |
| **MQ-18** | The parked-decision names, D-numbers and the unit-id prefix? | **D20..D24** as named in §6.6 (D18/D19 precedent) and the **`MED-`** unit-id prefix. | C-8/C-9 precedent; `docs/pending.md` D18/D19 |
| **CMQ-1** | The gate-2 landing set's shape: one prose unit at once (guide ×24 + `MEDIUM-001` + carve-out + trackers + `docs/specs/medium.md`), or split? | **One unit, all at once** — the `U-CAT-1` precedent; splitting leaves the guide asserting rules with no contract of record. | `centralized-model-catalog-review.md` §7.5; AGENTS.md gate 2 |
| **CMQ-2** | The anticipation mode's audit home: a **fourth** ring record type (amending UDG-L13's "exactly one more" bound) or the module's own store? | **A fourth ring record type** — the ring IS the operator-settings audit; it costs a UDG-L13 amendment + one record shape. Resolves the §6.6-item-4 vs §6.7 contradiction before the row is pasted. | guide UDG-L13 `:772-797`; §6.6 item 4 vs §6.7; MC-6 |
| **CMQ-3** | v1 stages UDG-C9's **read** sentence too (v1 Medium reads nothing from the model; the summary is app-derived)? | **Yes** — one dated staging note covering both the read sentence and the tier/catalog clause; UDR-32's `tierDefault: fast` stays with a dated note, its call-record checkable vacuously satisfied by zero calls. | UDG-C9 `:1623`, `:1635-1647`; S-3; §6.6 item 8 |
| **CMQ-4** | The package name: `@auspicion/provident-medium` or `@auspicion/medium`? | **`@auspicion/provident-medium`** — the `provident-*` convention, the catalog precedent and the folder; fix the README row in the same pass. | `Provident Modules/README.md:13-14`; `PROVIDENT-MODULES-HOME` |

### 8.2 Can be answered later (nothing in `MED-U1` turns on them)

| # | Question | Recommended answer | Leans on |
| --- | --- | --- | --- |
| **MQ-8** | "All-stop does not stop Medium" — keep the rule? | **Defer with D20** (no v1 answer). If ever adopted: an all-stop leaves no AI-bearing component able to act; a Medium exemption is not a licence to interject afterwards (MC-23 → UDR-77). **The guide is silent.** | carve-out item 2 |
| **MQ-11** | The five-state colour scheme? | **A semantic enum** (`immediate|blocking|running|pending|done`) emitted by the module; the app maps it to its own tokens and owns motion; legible without colour or motion. The solid-vs-outline question is an **app-side** theming question. | UDG-C7 (MUST NOT) |
| **MQ-12** | Are summary-item decisions approval-family members? | **No** — the family stays four; no pending queue, no `reviewId`; the `approve|revise|reject` vocabulary is reused; the interaction record lives in Medium's session store; attention is never authority. | UDG-L14, UDG-C11, UDG-C13, UDG-L13 |
| **MQ-14** | The Augur→Familiar interface? | **Cut from this module** — an app-level edge owed by guide unit **U7** (Familiar), which names the emitting namespace; "presentation options" has no referent in `familiar.md`. | UDG-A3 / UDR-19; `familiar.md` |
| **MQ-15** | The brief's item kinds vs UDG-C11's four? | **UDG-C11's four**; recent events / completed items / current plans are members of `state` and `goals/TODOs` — no new kind. | UDG-C11 |
| **MQ-16** | The `minLevel` declaration home + the floor? | **`docs/specs/medium.md` is the module's tool catalog**; UDG-L2(d) reads "the app's **or the module's**"; **no app-independent `minLevel`**; the floor is the presented tool set's floor per app (Runestone's = `full`). | UDG-L2(d); UDG-C9; `runestone.md` §4.5.3 |

---

## 9. Gate-1 close-out (what is owed before gate 2 opens)

Per §7.7. **Outstanding:** the go-ahead + the §8.1 answers written into this record
(in the `MODEL-CATALOG-001` §7.7 form); the tracker edits (`docs/pending.md` S4
gate-1 result; `docs/next-steps.md` Pass 80 — the Pass 79 row's Medium OPEN row
stays OPEN-IN-GATE-1 until the go-ahead). **Not enacted by this review:**
`MEDIUM-001`; the `D4-CARVEOUT-SCOPE` item-1 clause; the 24 guide edits;
`docs/specs/medium.md`; UDR-65..UDR-83; the 13 amendments; the §6.3.2 dismissals;
the §6.4 tally; S4 → LANDED; D20..D24; GAP-43..GAP-46; Round 12; the overview §4
row / §6.7 pointer; the matrix §5 note; the README Medium row; the Pass 80 record;
any code unit, test, per-app amendment or host-corpus change; and the duty table
`RUNESTONE-GRAPH-CONVERSION` asks gate 2 to carry.

**Next:** the user's answers + go-ahead → **gate 2** (`MED-U1`: `docs/specs/medium.md`
+ the guide amendments + `MEDIUM-001` + the trackers) → the read-only reviewer loop
to EMPTY → `MED-M1..M4` (TDD).

---

## 10. User rulings on the parked decisions D20–D24 (2026-12-29) — the gate re-opens for a delta pass

The user ruled the five parked decisions of §6.8/§7.6. The rulings **change the gate-1
shape** (D20 restores the agent-facing set to Medium's purpose; D21 re-homes the
anticipation setting; D23 corrects a finding's rationale). Recorded verbatim; the
delta they force is listed under each. **Nothing here is a guide edit yet** — the
delta pass must re-cut §6/§7 and the amendment set before the go-ahead.

### 10.1 D20 — the agent-facing channel is Medium's point (ruling verbatim)

> Approval-Required only blocks changes to artifacts, not agent-internal workflows. The
> point of Medium is to be the proxy for execution control, and it presents its actions
> to the user for override as its D4 compliance. Add Horoscope to the applications that
> listen in on Medium activity.

**What it overturns / changes:**

| Affected gate-1 item | Effect of the ruling |
| --- | --- |
| **C2 / V-2** ("auto-answer and auto-interjection are illegal under `approvalRequired`") | **Overruled.** `approvalRequired` gates **artifact** (output-artifact) changes, not **agent-internal workflows**. The rule's scope must be stated: UDR-06 / UDG-L14's "no AI- or MCP-origin mutation becomes authoritative before a human approve" is scoped to **artifact mutations**; execution-internal control (answer an agent, interject, seed, refresh, stop) is not an artifact change and is not blocked by the flag. |
| **C3 / V-11 / S-7 / MQ-7** ("no chartered execution owner — cut the five duties") | **Overruled.** **Medium is the proxy for execution control** — stop/run-control, interception-and-answer, interjection, session seeding and context refresh are Medium's duties, in scope, on the user's word; the "request-and-report only" posture is withdrawn as the recommended shape. |
| **D4 compliance of the channel** | Medium's compliance mechanism is **presenting its actions to the user for override** (it is not a pre-approval gate). So the channel is D4-exposed with an **override presentation** — the carve-out item 2 wording ("the agent-execution authorization those decisions guard") must be read as the pre-approval decision on **staged artifact changes**, not as a blanket GUI-only lock on execution control. |
| **D4 parity of Medium's surfaces** (V-15, S-9) | The override presentation is the parity story for the execution-control actions; the debug view stays GUI-only (UDG-C8/UDR-31). |
| **UDG-M6 / UDR-13 ("never changes authority")** | Restated: Medium changes **no artifact authority** and no level/ceiling/approval state; as execution-control proxy it **directs** agents and presents its actions for override. The refusal set stays tier-invariant. |
| **"Add Horoscope to the applications that listen in on Medium activity"** | **New listener:** **Horoscope** subscribes to Medium's activity (Medium's actions/activity are published for listening). Added to the listener set beside the app that hosts Medium; the publishing channel and the inter-app leg (Augur) must be named. |
| **D23's loop-detection "force it to address the to-do list"** | Still deferred with D23 (below); Medium's interjection duty is in scope, the forced-TODO variant remains tied to Runestone's agent-loop capability. |

**New questions this ruling raises (for the delta pass):** the exact scope boundary
of "artifact" vs "agent-internal workflow" as a **guide-level** rule (it is not
Medium-only — every app's approval family is affected); the override presentation's
shape (post-hoc for override, or a staged "will do / undo" presentation); whether
Horoscope's activity feed is an Augur leg (inter-app) or an in-app bus event; and how
"Medium is the execution-control proxy" sits with `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`
(which delegated execution to Horoscope).

### 10.2 D21 — anticipation is orthogonal to the AI settings (ruling verbatim)

> Anticipation settings are orthogonal to the general AI settings (as long as Medium is
> active at all, i.e. level >= Support-only), because Medium doesn't (and should not be
> allowed to) make direct changes to output artifacts.

**What it overturns / changes:**

| Affected gate-1 item | Effect of the ruling |
| --- | --- |
| **S-5 / MQ-6 recommendation** (anticipation lives in the operator AI-policy record; `D4-CARVEOUT-SCOPE` item 1 gains it) | **Withdrawn.** Anticipation is **orthogonal** to the general AI settings: it is **not** part of the `level` / `approvalRequired` / tier record and is **not** an item-1 carve-out entry. Its only gate is **Medium being active at all** — `level ≥ support-only`. |
| **D21's parked status** | Un-parked in shape: the setting exists beside Medium, gated only on Medium's activity. What the *modes* do (`off < draft < assist < auto` — the closed ordered set of §6.2 S-5) still waits on D24 (a model call) for the drafting rungs and on D20 for the agent-facing ones. |
| **CMQ-2 (audit home)** | Re-opened: an orthogonal setting is no longer an "operator AI setting", so the §4.2.3 ring (`UDG-L13`) is the wrong home by the same argument; the audit home is Medium's own record/settings section (to be ruled). |
| **UDR-66 / UDR-67 / UDR-68 wording** | Retained in substance (a mode never lowers an operator gate; the set is closed; no agent-origin change) — re-worded to the orthogonal-setting home. |
| **V-2 / C17's "no per-user override without a new decision"** | This ruling **is** that decision for anticipation: the setting is Medium's own, orthogonal, and not an AI-configuration override. Whether it is **user**- or **operator**-owned, and whether an MCP principal may set it, is still open. |

### 10.3 D22 — the behaviour profile: review after the other decisions

> review after other decisions

**Status:** **stays parked** (D22). The profile ruling waits until D20/D21/D23/D24 and
the remaining §8.1 questions are settled.

### 10.4 D23 — loop detection and the tier/authority question (ruling verbatim)

> Runestone has stagnation alerts as a tool that can be added to an agent in a Runestone
> graph. That does not make them applicable to external applications, at least until
> Runestone is ready for creating custom agent loops to use as Medium's workflow.
> Fast/Mid/Heavy are model cost tiers, and while that has implications for what tier
> should be responsible for what actions, it does not explicitly translate to authority.

**What it overturns / changes:**

| Affected gate-1 item | Effect of the ruling |
| --- | --- |
| **C14's rationale** ("a `fast`-tier model forcing a `heavy`-tier run is cross-tier authority — UDG-M6/UDR-13") | **Corrected.** Fast/Mid/Heavy are **model cost tiers**; they imply **which tier should be responsible for which action** (cost-appropriateness), and **do not translate to authority**. UDG-M6/UDR-13 ("a tier never changes authority") is therefore satisfied, not breached, by a tier-differentiated decision. The loop-detection concern is re-stated as cost-appropriateness, not authority. |
| **C13 / GAP-46** (Runestone's "stagnation alerts") | Clarified: Runestone **has** stagnation alerts as a **tool** that can be added to an agent in a Runestone graph. That does **not** make them applicable to external applications — **until Runestone is ready for creating custom agent loops to use as Medium's workflow**. So the discrepancy is a *scope* boundary, not a missing tool; GAP-46 is re-scoped to a one-line reconciliation in `runestone.md` (the tool exists; outside apps cannot use it yet). |
| **D23's status** | **Stays parked** — tied to Runestone's custom-agent-loop capability and to `RUNESTONE-GRAPH-CONVERSION`. |
| **The token/cost signal** (V-6, §6.3 dismissal) | Still the open question: the user's framing makes the cost tier the organising fact, so whether a cost/threshold read is admitted becomes a live question for the delta pass (tier-responsibility, not authority). |

### 10.5 D24 — the provider door: review after the other decisions

> review after other decisions

**Status:** **stays parked** (D24). The provider door / `fast` call / catalog-read
clause waits for the delta pass.

### 10.6 The delta this forces (the gate re-opens)

1. **Re-cut the v1 shape** under D20 (the agent-facing set is now Medium's purpose,
   not deferred) and D21 (anticipation is an orthogonal setting, not an AI-policy /
   carve-out field).
2. **Re-state the guide amendments** the rulings imply — UDR-06 / UDG-L14's scope
   ("artifact, not agent-internal workflow"), UDG-M6/UDR-13 (tier ≠ authority; execution
   control is directed, not authority), the `D4-CARVEOUT-SCOPE` item-2 wording (the
   override presentation as Medium's D4 compliance), the anticipation setting's home
   (orthogonal; its audit home re-decided), Horoscope as a listener, and the D23
   scope note.
3. **Re-ask the remaining §8.1 questions** (MQ-1..MQ-5, MQ-13, MQ-17, MQ-18, CMQ-1,
   CMQ-3, CMQ-4) plus the new ones this pass raises, before the go-ahead.
4. **The decision row `MEDIUM-001`** must be rewritten to the ruled shape.

---

## 11. Delta architecture review — under the D20–D24 rulings (2026-12-29)

> **Errata (from §12.5/§12.2, read before using the paste-ready blocks in §11.6/§11.7):**
> **F-1** the `MEDIUM-001` row cites *§4.2.8 items 1–2* — item 1 gains nothing; read **§4.2.8 item 2** and add **§1.3**. **F-2** §7.2's G-7 pointer is **§7.1 first list item 3 (`:2016-2019`)**; item 23 must read §5 · **§7.1** · §7.2 · §7.3 · §7.4 · §8. **F-3** the "6a's floor" note belongs to item 14 (UDG-C9 `:1629-1633`); the 27 items are one numbered list in §12.2. **F-4** the test bracket is **≈680–980**, not ≈690–1000. **F-5** the activity-item record shape + its closed state machine move into **M2** (M8 keeps the projection + the override act), so M8 no longer inverts on M5. **F-6** the six new candidates take the ids **MC-32..MC-37**.

- **Verdict of the delta: PROCEED-WITH-RESHAPES.** Step 2 (architecture) re-run over §10's rulings; step 3's §7 shape is re-cut below.
- **Evidence read this pass (read-only):** §4/§5/§6/§7/§10 of this record; `docs/specs/medium-proposal.md`; guide §1.1 (`:95-128`), §4.2.1.1 (`:598-640`, the document-flow criterion + **UDG-L3**), §4.2.3 **UDG-L8/L9/L10/L12/L13** (`:700-797`), §4.2.4 **UDG-L2** (`:584-596`), §4.2.5 **UDG-L14** (`:858-897` — the four members + the shared minimum), §4.2.6 **UDG-L15**, §4.2.7 **UDG-L16**, §4.2.8 **UDG-L17** (`:946-987` — items 1/2/3 verbatim), §4.3.6 **UDG-M6** (`:1244-1248`), §4.4 **UDG-C2/C7**, §4.7 **UDG-C8..C14** (`:1608-1726`), §6.2 **UDR-01, 06, 07, 08, 10, 13, 19, 20, 31..37** (`:1823-1859`), §6.3 (`:1888-1896`), §6.4 (`:1959-1963`), §7.1 (`:2000-2037`); `docs/decisions.md` (**D1–D4**, `D4-CARVEOUT-SCOPE`, `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, `MEDIUM-MODULE`, `MODEL-CATALOG-001`, `PROVIDENT-MODULES-HOME`, `RUNESTONE-GRAPH-CONVERSION`); `docs/specs/runestone.md` §2.2 items 1–3 (`:130-158`), §4.5.3 (`:639-683`), §7.3 item 7 (`:1017`), RSC-10 (`:911`); `docs/specs/horoscope.md` §4.3 (`:363-401` — the opt-in carve-out + family-membership), §4.3.4 (`:512-553` — Horoscope's declared document flow), §4.4 (`:635-691` — the data-source model, `source_type:'augur'` + `channels`), §4.6 (`:803-877` — its own middleman layer); `docs/specs/emerald.md` §4.6.3 (`:565-609`); `docs/specs/familiar.md` (`:66-70`, `:463-470`, `:637-650`); `docs/defects.md` (`:821-850`, GAP-33..42 — **GAP-43..46 remain unfiled, as §6.6 only proposed them**); `docs/pending.md` (S4 `:47`, D18 `:87`, D19 `:88`).
- **Not readable from this scope:** no shell was available, so `../Provident-Electron`, `../Provident-Node`, `../Runestone`, `../Emerald` were **not** re-opened. Every foundation fact below is §6/§7's verified read, carried forward; nothing new is inferred from them.

---

### 11.1 What the `Medium` v1 shape becomes

**One paragraph.** The v1 cut of §6.5/§7.3 — *the guide §4.7 model-and-store, no agent-facing mutation, no model call* — **no longer stands**: D20 makes the agent-facing channel Medium's *point*, so the directed execution-control set (stop/run-control, interception-and-answer, interjection, session seeding, context refresh, the grounding-request) moves **into v1**; it is legal there because `approvalRequired` gates **artifact** changes — a document-flow write (UDG-L3/§4.2.1.1) or a commit that becomes an authoritative project record (UDG-C13 mode 2) — and **not** agent-internal workflow, and because Medium's D4 compliance for those acts is **presentation-for-override** rather than a pre-approval gate. D21 makes anticipation an **orthogonal Medium-owned setting** whose only gate is `level ≥ support-only`, so it leaves the AI-policy record, leaves `D4-CARVEOUT-SCOPE` item 1, and ships in v1 as a setting; D23 makes Fast/Mid/Heavy **cost** tiers (not authority), which withdraws C14's rationale while leaving loop/stall detection **out** of v1 on a *scope* ground (Runestone's stagnation alert is a tool inside a Runestone graph, not an external-app capability, until Runestone can author custom agent loops as Medium's workflow); D22 and D24 stay parked, so **anything needing Medium's own model call** (drafting a clarifying question, researching an answer, drafting pros/cons grounding) **waits on D24**, and the behaviour profile waits on D22. The module **owns no run and no execution** — it is the user's *directed* control proxy over a run its hosting app already authorised — and the landing set grows from 4 code units to **8** (≈690–1000 tests, ≈1.5–2.2× the catalog's 458).

**The re-cut split (what is v1 / what waits, duty by duty):**

| Brief duty (§2.1) | Disposition under the rulings |
| --- | --- |
| Reads chat feeds / CoT / actions | **Not v1, unchanged** — reads the app-published *derived work-state event* (S-3); the raw feed stays the debug view's data (UDG-C8) |
| Maintains the running summary (recent events, to-do/completed, plans) | **v1** — `MED-M1..M4`, unchanged |
| Anticipates / **drafts** a clarifying question | **waits on D24** (a Medium model call) |
| Detects stalling / looping | **Runestone, D23** — out of v1; §6.3's counter-only fallback is not revived (no cost surface, §6.3 `:1892`) |
| Interjects (a bounded directive into a running agent) | **v1** — the *duty*; the "force it to address the to-do list" variant stays with D23 |
| Presents grounding (pros/cons, motivations) | **the grounding-request: v1** (bounded, MC-25 re-worded); **the drafting of the grounding: D24** |
| Researches an answer the agent didn't find | **D24** |
| Intercepted question presented **with the answer** for validation | **v1** — the record; the answer is the user's own (no model call) |
| Forwards corrections / comments / revision requests / rejections | **v1** |
| Follows user actions / anticipates next steps | **v1 only as present-on-summary-change** (the brief's own "not Clippy" rule); the gesture-triggered half waits on **GAP-33** |
| Context refresh (tell an agent to re-read a file) | **v1** |
| Behaviour profile | **D22, parked** |
| Seeds a new session's starting context | **v1** |
| Stop any / all sessions, incl. Medium | **v1** — stop, all-stop, Medium's own explicit stop, the report |
| Pane · Stage · Context menu · Augur→Familiar | **pane content via the app's declared node only**; Stage with the app's declared page; Context menu **GAP-33**; Augur→Familiar **cut to U7**; **Augur→Horoscope is new** (§11.3 S-9) |
| Presentation guidelines | **v1** as pinned in S-6/S-10 + the **override** (§11.3 S-6) |

---

### 11.2 What "execution-control proxy" means at the module boundary

**Ruling (four parts, each grounded):**
1. **The state Medium reads is the hosting app's**, never its own: the app-published derived work-state event (S-3) plus the app's declared named targets. Medium holds **no run record, no session identity of its own** (`sessionRef` is app-published, S-4), and no execution runtime (C3 stands on the *ownership* point; D20 overturns only the *cut*).
2. **The act Medium issues is a *message or a request*, not a write** — the C19 ruling stands: a forwarded request's *effect* is classified and gated by the receiving app (UDG-L3). Medium thus **neither gains `full` nor launders a `full` write**.
3. **The delivery path already exists in the guide and needs no new door.** UDG-C11 (`:1663-1665`) makes every summary-item interaction *"visible to the middleman and to the main model — so the user steers through the summary, not through a chat log"*. A directed act is therefore a **named-target interaction on Medium's projection** that the hosting app's main model / sub-agent consumes; the app's own agent tool surface performs it and applies its own gate. `ctx.call` still never leaves the module (UDG-A2) and the module bus stays in-app (UDG-A1) — so **no foundation door is owed for the channel** (no new GAP), and every adopter instead owes a **consumer** unit in its own repo (`MED-A-*`).
4. **Against whose state, per duty:** stop/run-control → **the app's run-control target** (Runestone's run-control transitions, `runestone.md:151`; Horoscope's opt-in per-widget execution, `horoscope.md` §4.3); interception-and-answer, interjection, forward, refresh, seed, grounding-request → **each app's own agent tool surface**. When the hosting app declares no run-control target, the duty **refuses `ValidationError {field:'target'}`** (the named-target refusal pattern of UDG-C1/C11, extended; mirrors S-4's `ValidationError {field:'sessionRef'}` — **no new refusal name**).

**The `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` tension — flagged, not decided (→ DMQ-6).** That row delegates **execution** to Horoscope's opt-in path and states *"the shared suite-wide agent-execution contract is a DEFERRED question"* (`familiar.md:470`). D20 gives Medium *execution control* — **directing and stopping** — which is not performing. **Recommended reading (no supersession):** a dated clause — *"execution ≠ execution control: `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` governs who **performs** a task; `Medium` is the user's **directed control** over an already-authorised run, owns no execution and no run state."* Two consequences to record: (a) Horoscope is now **both** the execution owner and Medium's named listener — the activity leg is the natural input to its dashboard, which is the reconciliation, not a conflict; (b) the deferred suite-wide contract **acquires a named consumer** and becomes a hard **prerequisite for the stop/run-control and all-stop duties** (`MED-M5`), not a Medium design question. *The guide is silent on who may direct a running agent and on stop semantics* — hence a ruling, not a review decision.

---

### 11.3 The seam rulings, revised (S-5 · S-6 · S-7 · S-8 · S-9 · S-10 · S-11)

**S-5 · Anticipation — re-stated under D21 (supersedes §6.2 S-5).**
- **Owner/home:** **a user setting with an operator default**, per app, in **Medium's own operator settings section** on both hosts (UDG-L9's home), **not** in the AI-policy record and **not** a `D4-CARVEOUT-SCOPE` item-1 entry. Precedent in terms: UDG-C13's close-out mode is *"a user setting (an operator default applies)"* (`:1700`).
- **Gate:** **`level ≥ support-only` only** — Medium active at all (D21, verbatim). `approvalRequired` is not consulted (Medium makes no artifact change).
- **Shape: confirmed** — the closed ordered set **`off < draft < assist < auto`** (§6.2 S-5), unknown mode refuses `ValidationError {field:'anticipationMode'}`; **narrowing only**; raising a mode **resurrects no dropped or stale item** (UDR-08). "Preset" stays reserved (§1.1 `:104`).
- **MCP reachability: reversed from §6.2 — flag as DMQ-2.** Under D4 the default is exposure; anticipation is no longer AI-tooling configuration, so it is **not** in the carve-out → **an MCP principal MAY set it**, audited, level-gated. The override-presentation argument supports this: every act a mode widens is a **directed** act presented for override, so a mode grants no authority (UDG-M6 as restated below). Refusing MCP here would cost a carve-out addition that contradicts D21's orthogonality.
- **Audit home: re-opens CMQ-2 and answers it the other way.** Not the §4.2.3 ring (UDG-L13's ring is the **operator AI-settings** audit; `:772-782` closes it at "exactly one more record type" — the catalog's `tier-default-override`). → **Medium's own bounded record** in `ctx.storage('medium')`. This resolves §6.6 item 4 vs §6.7 in favour of item 4.
- **What v1 ships (recommended, → DMQ-3):** the **setting** with the full closed set pinned, and only the **model-free** behaviours live — `off` (present-and-hold) and `assist`'s *forward-after-the-user-answered* arm. `draft` **waits on D24**; `auto`'s loop-driven arm **waits on D23**; "open the Stage" waits on the app's declared stage page; "build a profile" waits on D22.

**S-6 · The approval family, the artifact boundary, and the override presentation — re-stated under D20 (supersedes §6.2 S-6).**

**(a) The artifact-vs-agent-internal-workflow boundary — a *suite-level* rule (not Medium-only; every member's shared minimum is affected).** The guide's noun for the level boundary is **document flow** (§1.1 `:117` already bans "output artifact" there); the ruling's *scope* noun is new. Proposed edit to **UDG-L14's shared-minimum bullet** and **UDR-06**:

> **Artifact scope (added 2026-12-29 by `MEDIUM-001`, D20).** `approvalRequired` gates **artifact changes** only. An **artifact change** is (i) a write inside the app's declared **document flow** (UDG-L3, §4.2.1.1: `content` nodes, the structural edges `doc-head`/`next-section`/`doc-end`/`doc-child`, document metadata) **or** (ii) a commit that becomes an **authoritative project record** (the managed close-out fact commit, UDG-C13 mode 2 — the one non-document-flow mutation the guide already gates). **Not an artifact change, and never gated by the flag:** an **agent-internal workflow** step — an agent-facing message or request (an answer, an interjection, a forwarded correction/comment/revision/rejection, a context refresh, a session seed, a grounding request) and a **run-control or stop** request. **Checkable:** a per-tool/per-duty classification sweep — every mutation whose effect lands in (i) or (ii) stages under the flag; every agent-facing message or run-control request is executable while the flag is on, with the pre-approval state unchanged in both directions.

Retained unchanged: the family **is four** (UDG-L14 `:858-866`); a presented summary item and an activity item are **not** members — no pending queue entry, no `reviewId`, no `StagedAwaitingApproval`; the `approve | revise | reject` + comment vocabulary is reused (Emerald §4.6.3); attention signals (hover/dwell/focus) **never** satisfy an approval, a close-out commit, an **override**, or any authorization (UDR-06/UDR-36, extended).

**(b) Medium's D4 compliance — the override presentation, a checkable property (new MC-32 → UDR-84).** *"It presents its actions to the user for override."* Pinned as: every Medium-origin execution-control act is recorded as an **activity item** — `{activityId, sessionRef, duty, target, state, at, trigger, userOrigin, retractable}` — in Medium's session-scoped store, **rendered as a named-target item in the presentation layer the app declares** (UDG-C11/C2) **in the same session**, carrying the duty, the target (the agent run or the item), the trigger (`explicit user act | anticipation mode`) and the user-origin record — and **no C8 material** (UDG-C8/UDR-31; MC-14 sweep extended to it). **State machine (closed):** `presented → overridden | retracted | superseded`; terminal states never reusable (`ConflictError`, zero mutation). **The override is a user-origin act, available on both surfaces (D4 — the override is out of the carve-out, §11.3 S-6(d))**; it either **retracts** an act whose effect has not landed, or **re-issues** with a corrected payload as a new forwarded act carrying the corrected user-origin record. Where the receiving owner offers no retraction path, the record is marked **`non-retractable`** — a property of the record, never a promise. **Checkable:** every Medium-origin act has exactly one activity item within the session; a terminal-state override refuses `ConflictError` with zero mutation; an MCP-origin override succeeds while an MCP-origin **review decision** refuses `NotAuthorized`; the activity presentation carries none of the C8 triad. **Is the presentation pre-emptive or post-hoc → DMQ-4.** Recommended **post-hoc**, on the brief's own words — *"it will continue and report on the stop and the current state"* — plus UDG-L15's "an answer, not a hang" and UDG-L11 ("the deterministic gate is not an approval gate").

**(c) The `D4-CARVEOUT-SCOPE` item-2 replacement clause (replaces the bracketed half of the current row and UDG-L17 item 2's second clause):**

> **Item 2 (replaced, 2026-12-29 by `MEDIUM-001`, on D20) — review-action authority = the pre-approval decision on staged *artifact* changes.** Still carved out (GUI-only, never MCP): the **approve / revise / reject** decision and its bulk forms on a staged AI/MCP change **to an artifact** (a document-flow write, §4.2.1.1, or a commit that becomes an authoritative project record, UDG-C13 mode 2); and the **authorization that admits an agent to execute at all** — Horoscope's opt-in per-widget execution scope and its "simple enough" threshold (`horoscope.md` §4.3; `familiar.md` §4.4.1). The review queue's **state** stays MCP-readable; the **decision** does not. **No longer covered, and not carved out:** the **directed** execution-control acts the middleman `Medium` issues against an agent already authorised to run — an answer, an interjection, a forwarded correction/comment/revision/rejection, a context refresh, a session seed, a grounding request, and a stop/run-control request. Those are **messages and requests** whose effect the receiving app classifies and gates (UDG-L3); they are **MCP-exposed** (D4) and their compliance mechanism is the **override presentation** (UDR-84), on both surfaces.

**(d) Surfaces/D4 parity (S-9's table, two rows changed):** the **activity item + override** is **MCP-exposed** (read the activity metadata; perform the override) — a non-carve-out datum; the **debug view** stays GUI-only by carve-out (UDG-C8/UDR-31); the **review decision** on a staged artifact change stays GUI-only. Sweeps: the tool-catalog sweep now proves *no MCP tool performs a review decision and no MCP tool is a debug view*, and **proves an MCP tool DOES exist for the override** (a D4 finding if absent). Horizon: see **S-9** below for the listener leg.

**S-7 · The agent-facing duties — re-stated under D20 (supersedes §6.2 S-7's "none in v1").** All six duties are **v1**, in `MED-M5..M7`, as **directed messages/requests** delivered on the app's own consumption of Medium's projection (§11.2). Retained from §6.2 S-7 and now load-bearing: the **C19 classification** (Medium's own write is session/derived at the app-resolved floor, never a document-flow write; a forwarded request is a message); the **C11 user-origin record** on every Medium-origin message (`{itemId, sessionRef, actorGesture, at}` — MC-12 → UDR-71, now v1); **Medium's own model output is never forwarded as free-text instruction**; the **settle-before-answer barrier extended to stops** (MC-22). **Newly in v1 → needing its own ruling:** the **all-stop rule** (DMQ-7) and the **run-control target declaration** (§11.2.4).

**S-8 · Availability — unchanged.** `requires.modules: []` in both emitters; §2.2's miscitation re-worded; Medium's own absence rule (MC-20 → UDR-76). One addition: a missing run-control target does **not** break the module — the *stop/run-control* duty refuses `ValidationError {field:'target'}` and the rest of v1 is unaffected.

**S-9 · The listener: Horoscope on Medium activity (new).** "Medium activity" as a **datum** is the **activity item** of UDR-84 — `{schemaVersion, appId, sessionRef, activityId, duty, target, state, at, trigger, outcome}`, **no free text of any kind** (the same rule S-3 applied to the work-state event, for the same UDG-C8 reason; the *content* of an override stays in Medium's own store). **The channel is a two-part edge, not a module-level one:** (i) **in-app** — Medium emits an activity projection on the module bus (`quiet: true`); the module bus **MUST NOT** be an inter-app transport (**UDR-19** stands — a module has no Augur door and `ctx.call` never leaves the module); (ii) **inter-app** — the **hosting app** re-publishes the activity on **Augur** under a channel of the form **`<hosting-app>.medium.activity`** (the namespace question V-13 raised; **recommended, → DMQ-8**). **On the Horoscope side no new data-source kind is owed:** `horoscope.md` §4.4 already pins `source_type:'augur'` with a `channels` list consumed by a widget, and §4.2.1/§4.2.2 the per-channel detection rule — so the **Horoscope amendment is content, not a new mechanism**: a named suite channel convention, an activity detection/rendering rule beside the TODO rule, the no-free-text payload clause, and the widget type bound to it. **The owed amendments therefore split:** `horoscope.md` (its collation contract, §4.4/§4.2) + **each adopter** (the relay + the channel) — a `MED-U2` per-app obligation, not a Medium module unit. **Horoscope's own middleman layer (§4.6) is untouched**: it presents *its* work, not Medium's.

**S-10 · The five-state scheme — unchanged.** Semantic enum carried as text in the read answer; the app maps it to its own validated tokens; no palette, no motion, no contrast mandate (UDG-C7). The brief's solid-vs-outline question stays an app-side theming question. The **activity item** carries its own `state` set (§11.3 S-6(b)) — distinct from the five summary states, and likewise legible without colour or motion.

**S-11 · The duty table — extended.** The §6.2 S-11 duty table is still the checkable form of `RUNESTONE-GRAPH-CONVERSION` (no Runestone dependency, no graph runtime in v1; code-shape scoped to contract-level enumerability). Two changes: the table **grows to the agent-facing duties**, and its **approval-status column** now reads *not artifact-gated · presented-for-override* (or *artifact-gated* for the managed close-out commit), with a **new `target` column** naming the receiving owner. The table must also record **which duties have no v1 body** (`draft`, `auto`'s loop arm, the profile) and why — D24, D23, D22.

---

### 11.4 The re-cut unit table (the landing set for gate 2)

**Honest answer to "4, 7 or 10": 8 code units + 1 prose unit**, plus 1 parked conditional and the per-app halves. §7.3's 4-unit cut is **superseded**; the four surviving units are re-scoped, and four agent-facing units are added.

| Unit | Repo | Kind | Scope | Depends | Closes | Cost (vs `CAT-M1..M4` = 458 tests) |
| --- | --- | --- | --- | --- | --- | --- |
| **MED-U1** | this repo | **prose** | `docs/specs/medium.md` + the **27** guide edits (§11.6) + `MEDIUM-001` + `APPROVAL-SCOPE-ARTIFACT` + `TIER-IS-COST` + the `D4-CARVEOUT-SCOPE` item-2 replacement + the tracker rows | go-ahead | R1–R25 + the delta's 6 MC rows | 1 full prose pass + the reviewer loop to EMPTY; **+4 items the catalog had no analogue for**: MC-27's enumerable duty table, the artifact boundary, the activity/override model, the listener clause |
| **MED-M1** | `Provident Modules/Medium/` | **TDD** | Package skeleton, two per-host emitters, capabilities `{settings, storage, tools, publicTools}` + Node `eventSubscriptions`, `requires.modules: []`, the Electron `entry`/`client`/`coeffects`, the Node seven members | MED-U1 | MC-20, MC-3 (half), the UDR-31..37 co-home | ≈0.6–0.8 × `CAT-M1` (~60–90) |
| **MED-M2** | `"` | **TDD** | The presentation-item model: UDG-C11's four kinds + members, schema, the state enum, the closed interaction machine, the attention record, the **user-origin record** (now load-bearing) | MED-M1 | MC-7, MC-8, MC-9, MC-12, MC-18, MC-26, MC-33 (the item half) | ≈1.0–1.3 × `CAT-M2` (~110–150) |
| **MED-M3** | `"` | **TDD** | `ctx.storage('medium')` keyed by `sessionRef`; three wrap modes; archival guardrails; retention/wipe; `storage-unknown` to a sibling; **+ the Medium-owned anticipation + activity audit record** | MED-M2 | MC-11, MC-13, MC-16, MC-22 | ≈0.8–1.0 × `CAT-M3` (~100–140). **Gated on MQ-5** |
| **MED-M4** | `"` | **TDD** | Bus projection emitter (`quiet: true`) + read-only `publicTools` leaf + the two host-shaped settings sections **+ the anticipation setting** (closed set, refusal, level gate, both surfaces) + the boundary schema sweep | MED-M3 | MC-1, MC-14, MC-19, MC-21, MC-28, MC-35; the D4 parity sweep | ≈1.0–1.2 × `CAT-M4` (~90–130) |
| **MED-M5** | `"` | **TDD** | **Session/run-control + stop**: the stop and all-stop rules, Medium's own explicit stop, the run-control request shape, the `ValidationError {field:'target'}` refusal, the stopped-state report, MC-22's barrier extended to stops | MED-M2, MED-M3 | MC-22, MC-23 (→UDR-77), MC-37 | ≈0.7–0.9 × `CAT-M2` (~80–120). **Gated on DMQ-6/DMQ-7 + the run-control target declaration** |
| **MED-M6** | `"` | **TDD** | **Interception-and-answer + interjection + the grounding-request**: the `open-question` interception path, the present-with-answer record, the forward-without-waiting arm, the bounded interjection, the bounded grounding-request (per item, per session) | MED-M2, MED-M5 | MC-4, MC-25 (re-worded), MC-26, MC-12 | **≈1.0–1.2 × `CAT-M2` (~110–150) — the largest new unit** |
| **MED-M7** | `"` | **TDD** | **Forward / refresh / seed**: corrections, comments, revision requests, rejections → the appropriate agent; context refresh; session seeding. Each a message with a user-origin record, classified by the receiver | MED-M6 | MC-12, MC-17 (the directed half) | ≈0.6–0.8 × `CAT-M3` (~60–100) |
| **MED-M8** | `"` | **TDD** | **The override presentation + the activity projection**: the activity item, its closed state machine, the override act on both surfaces, the `non-retractable` marker, the in-app activity projection (`quiet: true`), the C8-free payload sweep | MED-M2, MED-M5 | **MC-32 (→UDR-84)**, MC-36 (→UDR-85), MC-9 (override half) | ≈0.8–1.0 × `CAT-M4` (~70–100) |
| **MED-M9** | `"` | **deferred code** | **The provider door** — catalog reader, `fast` tier declaration, per-call record. **D24**; gates `draft`, "research the answer", the grounding drafting | MQ-2, GAP-43, D24 | MC-15 | parked `MEDIUM-MODEL-CALL` (D24) |
| **MED-U2** | this repo | **prose, deferred** | The per-app amendments: declared pane/stage ids + census delta + fallback nodes + the work-state event + `sessionRef`/wrap + **the run-control target declaration + the Augur activity relay** | MED-U1 | MC-19, MC-36 per-app | 6 contracts (now each with a *consumer* duty) |
| **MED-A-R1 / -E1 / -A1 / -H1** | `../Runestone`, `../Emerald`, `../Astrographer`, `../Horoscope` | **deferred code** | The consumer halves — **`-H1` is new** (the activity collation source in Horoscope) | MED-U2 | — | each on its own app unit |
| **MED-F1 / F2** | hosts | **deferred code** | GAP-43 (operator-policy read door), GAP-45 (session id) | — | MC-2, MC-13 half | unchanged |

**Critical path:** `MED-U1 → MED-M1 → MED-M2 → MED-M3 → MED-M5 → {MED-M6 → MED-M7 ∥ MED-M8} → MED-M4` — i.e. **M5 moves onto the critical path** (it was absent from §6.5's path and behind §7.3's correction of it). **Gates inside it:** (1) **MQ-5** (`sessionRef` — at M3, as before); (2) **the execution-control seam** — the hosting app's run-control target declaration and the relay (§11.2.4; at M5, and it is a **per-app** gate so M5 lands against a test double); (3) **D24** — not on the critical path, it gates M9 and the three `draft` duties. `MED-F1` ∥ any time. **Nothing in v1 is blocked on a foundation change — still true**, and no new foundation GAP is opened: the channel rides the app's own consumption of the presentation layer.

**Honest total:** v1 ≈ **690–1000 tests over 8 code units**, ≈**1.5–2.2×** the catalog's 458 — a *doubling*, not an order of magnitude. **The brief as dictated (the family) was ~3–4× that** (§7.3); the rulings recover the middle, because they remove the provider door *and* the model-call duties while restoring the model-free agent channel. **Fallback cut if the context budget binds (RCA-5, per unit only, never before a red set):** merge M6+M7 (one message envelope, two duty tables) → 7 code units.

---

### 11.5 The merged candidate set delta

**Rows from §6.3 that change** (31 → 37 MC rows; 41 → 47 candidates):

| MC | Disposition under the rulings |
| --- | --- |
| **MC-2 → UDR-65** | **Re-worded** — the policy record carries `{level, approvalRequired, debugViewOn}`; **anticipation is not in it** (D21) |
| **MC-4 → UDR-66** | **Re-worded** — "anticipation never lowers an operator gate" → **"no anticipation mode can produce an artifact change** (document flow or authoritative-record commit); a mode only widens or bounds *directed* acts, each presented for override"; narrowing-only and no-resurrection kept |
| **MC-5 → UDR-67** | **Re-worded** — the closed set `off<draft<assist<auto>` in the **orthogonal Medium-owned settings section** (user setting, operator default), refused below `support-only`, audited in Medium's own record |
| **MC-6 → UDR-68** | **Re-purposed** (id kept, claim replaced) — the original "no MCP surface may read or raise it" is **withdrawn under DMQ-2**; its surviving half (no agent-origin change to an AI setting) is already UDR-01/UDG-L16; **UDR-68 now carries MC-33 (below)**. *Alternative if the register prefers a clean trail: drop UDR-68 and end at 86 — same rules, one reserved id* |
| **MC-7 → UDR-69** | **Re-worded** — family stays four; **neither** a summary item **nor an activity item** is a member; the override is not a family decision |
| **MC-9** | **Extended** — attention signals never satisfy an approval, a close-out commit, **an override**, or any authorization |
| **MC-12 → UDR-71** | **Promoted into v1** (was deferred) — the user-origin record on every Medium-origin message |
| **MC-14 → UDR-72** | **Extended** — the sweep now covers the **activity projection** and the **inter-app activity datum** |
| **MC-17** | **Re-worded** — "never changes **artifact** authority; as execution-control proxy it **directs** agents and presents its actions for override"; the refusal set stays tier-invariant |
| **MC-23 → UDR-77** | **Reinstated into v1** (was deferred with D20) — the all-stop rule, wording subject to **DMQ-7** |
| **MC-24 → UDR-78** | **Stays deferred** — re-scoped: Runestone's stagnation alert is a tool inside a Runestone graph, not available to external apps until Runestone can author custom agent loops as Medium's workflow (D23). GAP-46 re-scoped to a one-line reconciliation in `runestone.md` |
| **MC-25 → UDR-79** | **Re-worded + promoted** — the grounding-request is **not** staged under `approvalRequired` (not an artifact change); bounded per item and per session, recorded, presented for override |
| **MC-26 → UDR-80** | **Promoted into v1** — the bounded record of every Medium→agent act (now also the activity item's substrate) |
| **MC-28 → UDR-82** | **Re-worded** — one `Medium` per app instance stands; **the listener is an app-level Augur leg**, never the module bus (UDR-19); Horoscope named as the listener |
| **MC-29 → UDR-83** | **Unchanged** — deferred (D22) |
| **MC-31** | **Re-worded** — out-of-scope list shrinks: the agent-facing duties, the all-stop, the override and the anticipation setting leave it; GAP-33/34/35, the Familiar centralization, the provider door and the graph conversion stay |

**New MC rows the rulings add (6 → 37 MC rows):**

| MC | Claim (always-true, one line) | Tag | Disposition |
| --- | --- | --- | --- |
| **MC-32** | Every Medium-origin execution-control act is recorded as an **activity item** (`{activityId, sessionRef, duty, target, state, at, trigger, userOrigin, retractable}`), presented to the user in the same session in a declared named-target node, and **overridable on both surfaces**; its state machine is closed (`presented → overridden \| retracted \| superseded`); a `non-retractable` act says so; no C8 datum rides it. | SM/TP | **net-new UDR-84** (the **override presentation** — Medium's D4 compliance) |
| **MC-33** | `approvalRequired` gates **artifact changes only** — a document-flow write (UDG-L3) or a commit that becomes an authoritative project record (UDG-C13 mode 2) — and **never** an agent-internal workflow step: an agent-facing message (answer, interjection, forwarded correction, context refresh, session seed, grounding request) or a run-control/stop request. | IM | **net-new UDR-68 (re-purposed)** + **amends UDG-L14 / UDR-06** for all four family members |
| **MC-34** | `fast`/`mid`/`heavy`/`ultra` are **model cost tiers**: a tier is selected for cost-appropriateness (what it *should* be responsible for) and **confers or removes no authority** — a decision at `fast` is as authoritative as the same decision at `heavy`; execution control is **directed**, not authority; the refusal set stays tier-invariant. | IM | **amendment to UDG-M6 + UDR-13, no new row** (the `MODEL-CATALOG-001` clause-amendment precedent, UDR-14/UDR-28). Corrects **C14**'s rationale |
| **MC-35** | Anticipation is **orthogonal to the AI settings** — its own Medium-owned setting, a user setting with an operator default, gated only on `level ≥ support-only`, never a `D4-CARVEOUT-SCOPE` item-1 entry, reachable on both surfaces and audited in Medium's record; raising it confers no authority and makes no artifact change. | IM | **amendment to UDG-L8 / UDG-L17 item 1 / UDR-67, no new row**; **withdraws** the §6.3.2 dismissal of anticipation as an autonomy lever |
| **MC-36** | The hosting app **re-publishes Medium's activity on Augur** for listening apps (Horoscope); the payload is the activity datum with **no free text** and nothing C8-protected; the module bus is **never** an inter-app transport (UDR-19); Horoscope consumes it as an existing `augur` data source — no new data-source kind. | IM | **net-new UDR-85** (the **Horoscope listener**) |
| **MC-37** | `Medium` **owns no run and no execution**: `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` governs who *performs* a task; Medium is the user's **directed control** over an already-authorised run, refuses `ValidationError {field:'target'}` where the app declares no run-control target, and its acts are messages whose effect the receiving app classifies and gates (UDG-L3). | IM | **amendment to UDR-32 + a dated clause against `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, no new row** (DMQ-6) |

**Register arithmetic (the new tally).** **47 candidates → 37 MC rows → 21 net-new rows (`UDR-65..UDR-85`) + 15 amended existing rows + 2 out-of-scope rows + 8 dismissals.** Guide today **64 rows** (`:1959-1963`: 52 `intent/parked` · 3 part-parked · 9 `deterministic-checkable`) → **85 rows**, growth **37 → 64 → 85**; **ACP-38..ACP-58** (21) reserved. Amended: **UDR-01, 06, 07, 08, 10, 13, 19, 20, 31, 32, 33, 34, 35, 36, 37** (was 13; **UDR-10** gains "the anticipation mode is *not* GUI-only", **UDR-20** gains the artifact pointer). Dismissals: 3 dismissed (a Medium-owned palette/token set — UDG-C7; a module-declared pane/stage as the v1 route; the Augur→Familiar interface as a *Medium* obligation) + **5 dismissed-with-rationale** — a fifth approval-family member (stays); **anticipation as an AI-configuration field / a carve-out item-1 entry** (re-worded by D21); **the loop-breaker's forced interjection** (the *authority* ground is withdrawn by D23, the duty stays out on a *scope* ground); token/cost accounting (re-uses §6.3 `:1892`, pending DMQ-10); **Medium as an execution owner** (new). Co-homes: 7 (UDR-31..37, two-part home unchanged). Expected split is the SpecWriter's to set; the rows that should carry a part-parked deterministic half grow by **UDR-84** (the override sweep) and **UDR-85** (the no-free-text payload sweep). **No candidate left unmapped.**

---

### 11.6 The guide-amendment delta (from §7.2's 24 edits to **27**)

**Changed in place (content, not count):** item 1 §1.1 vocabulary — gains **artifact change** (the `approvalRequired` scope noun; "output artifact" stays banned for the *level* boundary, §1.1 `:117`), **activity item**, **override**, **directed execution control**, **listener app**; item 2 UDG-L8 — the effective-policy seam carries `{level, approvalRequired, debugViewOn}` and **explicitly not** anticipation; item 3 UDG-L9 — Medium's own settings section carries the close-out mode, the guardrail config **and the anticipation mode (user setting, operator default)**; item 4 UDG-L13 — **no new ring record type**, and the Medium activity/anticipation audit lives in Medium's own store (CMQ-2 closed, §6.7's "audited in the §4.2.3 ring" **corrected to match item 4**); item 11 UDG-C8 — the boundary sweep extends to the activity projection and the inter-app activity datum; item 12 UDG-C9 — "writes only session/derived state" gains *"its agent-facing acts are **messages**, not writes"* and *"directed, not authority"*; item 14 UDG-C11 — the presentation layer also renders the **activity item** (a declared named-target control); item 16 new UDG-C16 — gains **the activity state machine and the override act**; item 18 new UDG-C18 — the duty table grows and gains a **`target`** column and the *not artifact-gated · presented-for-override* status; item 19 §6.2 — the 21 new rows, the 15 amendments, the 8 dismissals, the 85 tally; item 20 — counts and the `MED-` units.

**Dropped (−1):** **old item 7** — *"UDG-L17 item 1 gains the anticipation mode"*. D21 makes anticipation **not** AI-tooling configuration; the item-1 carve-out gain is withdrawn.

**Added (+4):**
1. **§4.2.8 UDG-L17 item 2 — the replacement clause** (§11.3 S-6(c)): the pre-approval decision on staged **artifact** changes + the execution **authorization** stay carved out; the **directed** execution-control acts are **not** carved out and are MCP-exposed with the override as their compliance.
2. **§4.2.5 UDG-L14 — split from old item 6** into *(6a)* the family stays four, neither a summary nor an activity item is a member, the override is not a family decision; and *(6b)* **the artifact scope of the shared minimum's "no authority mutation before approve"** (§11.3 S-6(a)).
3. **§4.3.6 UDG-M6** — the cost-tier clause: a tier is a *cost* tier with responsibility implications and **no** authority; execution control is *directed*.
4. **New §4.7 UDG-C19 — the listener clause**: the middleman's activity is published in-app and **re-published by the hosting app on Augur** for listening apps (Horoscope); the module bus is never an inter-app transport (UDR-19); the datum carries no free text.

**Unchanged:** M-1 (status line + `Companion docs`), M-2 (§1.3 `MED-` rows), M-3 (§4.7 register note / the two-part home), M-4 (UDG-C9's read sentence staging — now staged **as** "the read is the app-published derived work-state event; the raw feed is the debug view's"), items 5, 6a's floor, 8, 9, 10, 13, 15, 17.

**Corrected total: 24 − 1 + 4 = 27 guide edits.** The `MEDIUM-001` row must state **27** (G-2's rule: the row's number equals the final edit total). `docs/decisions.md`: `MEDIUM-001` + **`APPROVAL-SCOPE-ARTIFACT`** + **`TIER-IS-COST`** + the `D4-CARVEOUT-SCOPE` item-2 replacement; `docs/pending.md`: **D20/D21/D23 recorded as RULED**, **D22 and D24 stay parked**, the loop-detection item parked with a Runestone dependency; **GAP-46 re-scoped** (one-line reconciliation); `docs/specs/horoscope.md` gains the activity collation source; `docs/specs/runestone.md` gains the node/census/`sessionRef` amendment **and** the D23 scope note; `docs/specs/familiar.md` U7 keeps the Augur-side centralization **and** gains the execution≠execution-control clause.

---

### 11.7 The rewritten paste-ready decision block

```
| **DECIDED: MEDIUM-001 — the `Medium` module v1 is the guide §4.7 presentation layer *plus* the directed execution-control proxy: the presentation-item model, the session-scoped mini-wiki, the three wrap modes, the archival guardrails, the derived work-state channel, the bus projection, the operator settings section with the orthogonal anticipation setting, the six agent-facing duties (stop/run-control, interception-and-answer, interjection, session seeding, context refresh, the grounding-request) and the override presentation** | 2026-12-29 | **Amends `UNIFIED-DESIGN-GUIDE-001` (27 changes — guide §1.1, §4.2.3, §4.2.4, §4.2.5, §4.2.8 items 1–2, §4.3.2, §4.3.6, §4.4, §4.4.3, §4.7, §5, §6, §7, §8 + status line + `Companion docs`), and `D4-CARVEOUT-SCOPE` item 2 (item 1 is NOT amended); it records `APPROVAL-SCOPE-ARTIFACT` and `TIER-IS-COST`, adds a dated clause against `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, and does NOT supersede the guide — the guide remains the contract of record for the AI setting, the document-flow criterion, the tiers, the approval family and the §4.7 middleman.** **The module:** `@auspicion/provident-medium` in `Provident Modules/Medium/` (`MEDIUM-MODULE`, `PROVIDENT-MODULES-HOME`), one package, two per-host manifest emitters, capabilities `{settings, storage, tools, publicTools}` + Node `eventSubscriptions`, `requires.modules: []` (absence degrades, UDG-C17), AGPL-3.0-only (D1), local-first (D2), no credentials. **v1 makes no model call and ships no surface:** the summary is app-derived via the app-published derived work-state event `{schemaVersion, sessionRef, itemKind, itemId, state, status, seq?, counters?}` (never the conversation log, the primary model output or reasoning — UDG-C8 at the module boundary); the app declares the pane/stage node and renders Medium's projection; `ctx.storage('medium')` is the second module-owned no-MCP-path store, `storage-unknown` to a sibling, keyed by the app-published `sessionRef` (without one it refuses `ValidationError {field:'sessionRef'}`). **D20 (the agent-facing channel is the point):** `approvalRequired` gates **artifact** changes only — a document-flow write (UDG-L3) or a commit to an authoritative project record (UDG-C13 mode 2) — never an agent-internal workflow step; Medium's six duties are **directed messages and requests** delivered through the app's own consumption of the presentation layer (UDG-C11), each carrying a user-origin record, each a **named-target interaction** the receiving app classifies and gates; Medium **owns no run and no execution** (`FAMILIAR-AGENT-EXECUTION-OWNERSHIP` governs performance), refuses `ValidationError {field:'target'}` where the app declares no run-control target, and its D4 compliance is the **override presentation**: an activity item `{activityId, sessionRef, duty, target, state, at, trigger, userOrigin, retractable}`, closed state machine `presented → overridden | retracted | superseded`, overridable on both surfaces, never C8 material. **D21:** the anticipation mode (`off < draft < assist < auto`, user setting with an operator default, Medium's own settings section) is **orthogonal** to the AI settings and gated only on `level ≥ support-only`; it is **not** a `D4-CARVEOUT-SCOPE` item-1 entry, is settable on both surfaces, is audited in Medium's own record (not the §4.2.3 ring), and no mode makes an artifact change; v1 ships the setting and the model-free modes (`draft` waits on D24, `auto`'s loop arm on D23). **D23:** `fast`/`mid`/`heavy` are **cost** tiers, not authority; loop/stall detection stays out of v1 — Runestone's stagnation alert is a tool inside a Runestone graph, not available to external apps until Runestone can author custom agent loops as Medium's workflow; the token/cost signal stays dismissed (§6.3). **D22/D24:** the behaviour profile stays parked; the provider door, the `fast` call and the catalog-read clause are parked as `MEDIUM-MODEL-CALL`, gating the drafting/drafting-grounding/research duties (`MED-M9`). **Horoscope:** the hosting app **re-publishes Medium's activity on Augur** (`<hosting-app>.medium.activity`) for listening apps; Horoscope consumes it as an existing `augur` data source; the module bus is never an inter-app transport (UDR-19); the datum carries no free text. **Register:** 47 candidates → 37 MC rows → **21 net-new rows (UDR-65..UDR-85, UDR-68 re-purposed to the artifact boundary)** + 15 amended (UDR-01, 06, 07, 08, 10, 13, 19, 20, 31..37) + 2 out-of-scope + 8 dismissals; **64 → 85 rows**, ACP-38..ACP-58; UDR-31..37 keep `per-app presentation unit` as their `home` with `@auspicion/provident-medium` as the shared implementation. **v1 unit cut: `MED-U1` + 8 TDD code units (`MED-M1..M8`) + 1 parked (`MED-M9`), ≈690–1000 tests (≈1.5–2.2× `CAT-M1..M4`'s 458)**; critical path `MED-U1 → M1 → M2 → M3 → M5 → {M6 → M7 ∥ M8} → M4`, gated at MQ-5, the execution-control seam, and D24. **The go-ahead authorizes `MED-U1` only, not code.** | user rulings D20–D24 (2026-12-29, verbatim `docs/specs/medium-review.md` §10); `docs/specs/medium-review.md` §11 (this delta), §6.2 S-5..S-11, §6.7, §7.2; guide §4.2.1.1 UDG-L3, §4.2.5 UDG-L14, §4.2.8 UDG-L17, §4.3.6 UDG-M6, §4.7 UDG-C8..C14; `D4-CARVEOUT-SCOPE`; `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`; `horoscope.md` §4.3/§4.4/§4.6 |
```

**Two new `DECIDED:` rows the rulings imply (both recommended for their own row, not folded in):**

```
| **DECIDED: APPROVAL-SCOPE-ARTIFACT — `approvalRequired` gates artifact changes only, never agent-internal workflow** | 2026-12-29 | A **suite-level** rule binding every approval-family member and every AI-bearing app (UGD-L14's shared minimum + UDR-06): **an artifact change** is a write inside the app's declared document flow (UDG-L3, §4.2.1.1: `content` nodes, the structural edges `doc-head`/`next-section`/`doc-end`/`doc-child`, document metadata) **or** a commit that becomes an authoritative project record (UDG-C13 mode 2); it stages under `approvalRequired` and is decided GUI-only. **Not an artifact change, and never gated by the flag:** an agent-internal workflow step — an agent-facing message or request (an answer, an interjection, a forwarded correction/comment/revision/rejection, a context refresh, a session seed, a grounding request) or a run-control/stop request. Those are **directed** acts, whose effect the receiving app classifies and gates (UDG-L3) and whose compliance mechanism is the **presentation-for-override** (a closed-set activity item overridable on both surfaces, D4). The approval family **stays four**; neither a summary item nor an activity item is a member; attention signals never satisfy an approval, a close-out commit, an override or an authorization. | user ruling D20 (2026-12-29, verbatim); `docs/specs/medium-review.md` §11.3 S-6(a)/S-6(b); guide §4.2.5 UDG-L14, §4.2.1.1 UDG-L3, §6.2 UDR-06 |
```

```
| **DECIDED: TIER-IS-COST — `fast`/`mid`/`heavy`/`ultra` are *cost* tiers with responsibility implications, not authority** | 2026-12-29 | A model tier is selected for **cost-appropriateness** — which tier *should* be responsible for which action — and **confers or removes no authority**: a decision taken at `fast` is as authoritative as the same decision taken at `heavy`, and no tier may be used as a proxy for permission. The `fast`-tier middleman's **execution control** is therefore **directed, not authority**, and UDG-M6/UDR-13 ("a tier never changes authority; the refusal set is tier-invariant") is satisfied by tier-differentiated responsibility rather than breached by it. **Corrects the gate-1 rationale** (the Medium review's C14: "a `fast`-tier model forcing a `heavy`-tier run is cross-tier authority") — that objection is withdrawn; what remains of C14 is cost-appropriateness and D23's scope (loop/stall detection belongs to Runestone). No register row is added: the clause amends UDG-M6 and UDR-13 in place (the `MODEL-CATALOG-001` clause-amendment precedent); no per-tier measurement or accounting surface is created (§6.3's token/cost dismissal stands). | user ruling D23 (2026-12-29, verbatim); `docs/specs/medium-review.md` §11.3 S-6/S-11, §11.5 MC-34; guide §4.3.6 UDG-M6, §6.2 UDR-13, §6.3 |
```

**The `D4-CARVEOUT-SCOPE` replacement row** — item 1 **gains nothing** (the §6.7 clause is withdrawn); the row's amendment is **item 2 only**, per §11.3 S-6(c). Items 1 and 3 are unchanged by `MEDIUM-001`.

---

### 11.8 Questions still owed before the go-ahead

**§8.1 prerequisites, re-checked against the rulings (12 of 16 still stand; 4 are re-scoped):**

| # | Status after the rulings |
| --- | --- |
| **MQ-1** | **Stands, sharpened.** Per app instance — D20's Horoscope listener makes the point: cross-app visibility is **Augur → Horoscope**, never a shared Medium. **Prerequisite** (writes UDG-C15/MC-28) |
| **MQ-2** | **Stands, now load-bearing.** v1 still needs no provider door (the six duties are model-free), **but** `draft`, the answer-research and the grounding-drafting are now *named v1-scope duties* parked on D24 — the answer shapes how the spec writes them. **Prerequisite** |
| **MQ-3** | **Stands, sharpened.** The app declares the node — **the activity item and the override render in that same declared node**. **Prerequisite** |
| **MQ-4** | **Stands, more load-bearing.** The level is now the *only* gate anticipation has (D21) and the gate on every agent-facing duty — so the module must read the effective policy. GAP-43 stands; not a v1 code gate (the UDG-L12 default arm is written). **Prerequisite** |
| **MQ-5** | **Stands.** `sessionRef` gates `MED-M3` **and** the activity/override record (session-scoped). Negative answer still folds M3 into M4. **Prerequisite** |
| **MQ-13** | **Stands, de-urgentised.** No v1 model call, so the egress bound is a row wording (UDR-73), not a v1 code gate. **Prerequisite for the row**; a gate only for `MED-M9` |
| **MQ-17** | **Changed — must be re-asked.** The cut is **8 code units**, not 4; the cost is ≈690–1000 tests. **Prerequisite** |
| **MQ-18** | **Shrinks.** D20–D24 are **ruled**, so `pending.md` records rulings (D22/D24 stay parked) rather than creating D-rows; only the `MED-` prefix and the `MED-M1..M9` naming remain. **Prerequisite (trivial)** |
| **CMQ-1** | **Stands.** One prose unit, all at once — now **27** guide edits + 3 decision rows. **Prerequisite** |
| **CMQ-2** | **Re-opened and re-answered** (§11.3 S-5): **no** ring record — Medium's own bounded record. **Prerequisite** |
| **CMQ-3** | **Stands, re-worded.** v1 reads nothing from the model — the read **is** the app-published work-state event; UDG-C9's read sentence and its tier/catalog clause carry one dated staging note. **Prerequisite** |
| **CMQ-4** | **Stands, unchanged.** `@auspicion/provident-medium`; fix the README row. **Prerequisite** |

*(MQ-8, MQ-11, MQ-12, MQ-15, MQ-16 were "answerable later"; **MQ-8 is now in scope** → DMQ-7; the other four stay confirmations.)*

**The new questions the rulings raise (`DMQ-1..DMQ-10`):**

| # | Question | Recommended answer | Leans on |
| --- | --- | --- | --- |
| **DMQ-1** | **Anticipation's home, owner and audit.** Medium's own settings section, or a Medium-owned store? Operator- or user-owned? Which audit home? | **Medium's own settings section on both hosts (UGD-L9), a *user* setting with an *operator default*, per app; audited in Medium's own bounded record — NOT the §4.2.3 ring** (closes CMQ-2). **Prerequisite** | UDG-L9; UDG-C13 `:1700` ("a user setting (an operator default applies)"); UDG-L13 `:779-782`; D21 |
| **DMQ-2** | **May an MCP principal set the anticipation mode?** (D4 parity default vs the override-presentation argument) | **Yes** — audited, level-gated; it is not AI-tooling configuration, so it is not carved out; every act a mode widens is a *directed* act presented for override, so a mode grants no authority. Refusing costs a carve-out addition that contradicts D21. **Prerequisite** | D4; UDG-L17's closed list ("gains **exactly**"); MC-34 |
| **DMQ-3** | **Which anticipation modes are live in v1?** | The closed set `off < draft < assist < auto` is pinned; v1 ships **`off` and `assist`'s forward-after-the-user-answered arm** only. `draft` → D24; the loop arm of `auto` → D23; "open the Stage" → the app's declared page; "build a profile" → D22. **Prerequisite** | D21, D23, D24; UDG-C2; UDG-C13; brief §2.1 |
| **DMQ-4** | **Is the override presentation pre-emptive (a hold window) or post-hoc?** | **Post-hoc** — the act lands, the activity item is presented in the same session, the override retracts (where the owner offers it) or re-issues. The brief's own *"it will continue and report on the stop and the current state"*. **Prerequisite** | brief §2.1; UDG-L15 ("an answer, not a hang"); UDG-L11 |
| **DMQ-5** | **May an MCP principal perform an override?** | **Yes (D4)** — an override is not the approval-family review decision; that stays GUI-only under the re-worded item 2. **Prerequisite** | D4; UDG-L15; §11.3 S-6(c) |
| **DMQ-6** | **Does `MEDIUM-001` supersede `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`?** | **No supersession — a dated clause**: execution ≠ execution control; Horoscope owns performance, Medium owns the user's *directed* control and no run; the deferred suite-wide contract gains a named consumer and becomes the prerequisite for the stop/all-stop duties. **Prerequisite** | `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`; `familiar.md:463-470`; `horoscope.md` §4.3 |
| **DMQ-7** | **Adopt "all-stop does not stop Medium" now?** | **Yes**, with the invariant: an all-stop leaves no AI-bearing component able to act *on an agent's behalf*; Medium's exemption is a licence to **report**, never to interject afterwards. **Prerequisite** | brief §2.1; the guide is silent; MC-23 → UDR-77 |
| **DMQ-8** | **Horoscope's leg: channel, namespace, payload — and does Horoscope get free text?** | The hosting app re-publishes on Augur under **`<hosting-app>.medium.activity`**; Horoscope consumes it as an existing `augur` source (§4.4 `channels`), **no new data-source kind**; the payload carries **IDs, duty, state, counters, timestamps only — no free text** (the same rule as the work-state event, for the same UDG-C8 reason). **Prerequisite** | `horoscope.md` §4.2.1/§4.2.2/§4.4; UDG-A1/A3; UDR-19; UDG-C8 |
| **DMQ-9** | **Does loop/stall detection return to Medium once Runestone can author custom agent loops?** | **No commitment now** — a post-V1 re-open tied to `RUNESTONE-GRAPH-CONVERSION`; GAP-46 is re-scoped to a one-line reconciliation in `runestone.md` (the tool exists; outside apps cannot use it yet). **Answerable later** | D23; `RUNESTONE-GRAPH-CONVERSION`; `runestone.md` (0 `stagnat\|loop` hits) |
| **DMQ-10** | **Does the token/cost signal become admissible now that tiers are cost tiers?** | **No** without a cost surface — the §6.3 dismissal (`:1892`) stands; D23 makes a *responsibility* question live, not a *measurement* surface. **Answerable later** | §6.3 `:1892`; D23 |

**Prerequisites for the go-ahead (now 20):** **MQ-1, 2, 3, 4, 5, 13, 17, 18** · **CMQ-1, 2, 3, 4** · **DMQ-1..DMQ-8**. Answerable later: **DMQ-9, DMQ-10**, plus the four confirmations **MQ-11, MQ-12, MQ-15, MQ-16**.

**Nothing in this delta is enacted.** Not: `MEDIUM-001`, `APPROVAL-SCOPE-ARTIFACT`, `TIER-IS-COST`, the `D4-CARVEOUT-SCOPE` item-2 replacement, any of the 27 guide edits, `docs/specs/medium.md`, UDR-65..UDR-85, the 15 amendments, the 8 dismissals, the 85 tally, S4 → LANDED, GAP-43..46, Round 12, any `MED-` code unit or test, any per-app amendment (incl. the Horoscope collation source and the Augur activity relay), or any host-corpus change.

---

## 12. Delta change analysis — under the D20–D24 rulings (2026-12-29)

- **Step:** gate 1, re-run — **step 3 (change analysis)** over `docs/specs/medium-review.md` §10–§11 (`MEDIUM-REVIEW-001`). Read-only; **nothing enacted by this section.**
- **Verdict of this delta: PROCEED-WITH-RESHAPES** — reconciles with §11's step-2 verdict of the same name (validity NOT VALID AS STATED ∥ critique REWORK → architecture **PROCEED-WITH-RESHAPES** → change analysis **PROCEED-WITH-RESHAPES**).
- **Verified by direct read this pass:** every clause id, row id, count, D/GAP/Round/Pass number below; guide `:1-48`, `:95-128`, `:514-820`, `:856-893`, `:944-988`, `:1242-1248`, `:1594-1778`, `:1819-1980`, `:2000-2037`; `docs/decisions.md` (whole); `docs/pending.md` (whole); `docs/defects.md` tail; `docs/HANDOFF.md` `:265-270`; `docs/next-steps.md` `:530-561`; `docs/architecture-overview.md` `:203-210, :335-345`; `docs/integration-matrix.md` §5; `Provident Modules/README.md`; `horoscope.md` §4.2.1/§4.2.2/§4.3/§4.3.4/§4.4; `runestone.md` `:639-660`, RSC-10 `:911`; `familiar.md` `:463-471`; `emerald.md` `:565-609`.
- **Limits:** no host corpus was opened (`read-only`, no build). Every foundation fact is §6/§7's verified read, carried forward; none is re-inferred.

**Verdict, in one paragraph.** The delta **holds**. D20 restores six duties to Medium's purpose, and §11.2–§11.3 ground them at the module boundary without a new door (the act is a *message* delivered on the app's own consumption of the UDG-C11 presentation layer, `:1663-1665`), without granting `full` (UDG-L3 `:635-640`), and without a fifth approval-family member (UDG-L14 `:858-866`); D21's orthogonality argument is forced by D21's own words and correctly withdraws the item-1 carve-out gain; D23's cost-tier ruling is satisfied by UDG-M6's existing text (`:1244-1248`), so it costs an amendment, not a row; D22/D24 stay parked and gate `MED-M9`. The register arithmetic **closes exactly** (47 → 37 MC → 21 net-new + 15 amended + 2 out-of-scope + 8 dismissals; 64 → 85 rows), the guide's own tally verifies at `:1959-1963` (52/3/9), and the 27-edit count reconciles (24 − 1 + 4). **What blocks a clean paste is prose-level, not structural:** seven defects (F-1..F-7, §12.3/§12.4/§12.5 below) — one mis-cited clause range in the decision row, one mis-cited pointer, a mis-summed test bracket, an M8→M5 ordering inversion, an unassigned per-app amendment split, unnamed candidate ids, and two stale tracker locators. **Gate 1 is ready to close on the user's remaining answers + go-ahead**, provided F-1..F-7 are fixed inside `MED-U1` and the **CMQ-2 reversal** is put back to the user (it is one of the 20 prerequisites and its recommended answer has flipped).

---

### 12.1 The delta change inventory (what the landing now touches)

| File | Delta change | P/C | Gate |
| --- | --- | --- | --- |
| `docs/specs/medium.md` **(NEW)** | `MEDIUM-001`, the ruled shape: §1 status; §2 cite the brief; §3 feasibility; **§4 the contract** — the S-11 **duty table** now with **`target`** (the receiving owner) and **approval-status** (*not artifact-gated · presented-for-override* / *artifact-gated*) columns + "no ambient reads", the **artifact-boundary clause** (UDG-L3 + UDG-C13 mode 2, the two-branch definition), the presentation-item model, the **activity/override model** (activity item `{activityId, sessionRef, duty, target, state, at, trigger, userOrigin, retractable}`, closed `presented → overridden\|retracted\|superseded`, `non-retractable` marker), the **anticipation setting** (Medium-owned, orthogonal, `off<draft<assist<auto`, gated on `level ≥ support-only`), the **listener clause** (in-app activity projection `quiet:true` + the hosting app's Augur re-publish), the effective-policy seam, the per-app floor, the vocabulary, **the duties with no v1 body named as such** (`draft`, `auto`'s loop arm, the profile — D24/D23/D22); §5 the amendment matrix; **§6 the fail-state table + the Property register**: **UDR-65..UDR-85** (21 net-new) + the 15 amended rows + the 8 dismissals, **ACP-38..ACP-58**, no `FS-n` duplication; §7 gaps/costs (GAP-43..46, `MED-M9`, D22/D24); §8 citations. **+4 items the catalog had no analogue for**: MC-27's enumerable duty table, the artifact boundary, the activity/override model, the listener clause | P | **MED-U1** |
| `docs/specs/unified-design-guide.md` | **27 edits** — verified count and itemisation in §12.3 | P | MED-U1 |
| `docs/decisions.md` | **four** rows: **`MEDIUM-001`** rewritten (§11.7), **`APPROVAL-SCOPE-ARTIFACT`**, **`TIER-IS-COST`**, the **`D4-CARVEOUT-SCOPE` item-2 replacement** (§11.3 S-6(c)); **item 1 gains nothing** — the §6.7 item-1 clause is withdrawn; plus the **retirement of the §SPECULATIVE / IN GATE listing** (now `:63-88`, **not** `:63-70` as §7.1 `:550` says) | P | MED-U1 |
| `docs/pending.md` | S4 (`:47`) → **LANDED**; **D22 `MEDIUM-BEHAVIOUR-PROFILE` + D24 `MEDIUM-MODEL-CALL` as PARKED rows** (D18 `:87` / D19 `:88` shape; last D-number is **D19**, so D20..D24 are free). **Recommendation on the "RULED" recording:** keep **D20/D21/D23** as rows in the DEFERRED table stamped **RULED**, *not* deleted — the table already carries resolved rows (D5 "SUPERSEDED 2026-09-08", D12 "RESOLVED — the go-ahead was recorded"), and their *substance* lives in the three decision rows, which is where a reader must be sent; **D23's residual** (loop/stall detection blocked on Runestone's custom-agent-loop capability) is the one genuinely parked half and is the D23 row's real content | P | MED-U1 |
| `docs/defects.md` + `docs/HANDOFF.md` | new heading group after GAP-42 (`:892-898`): **GAP-43** (no operator-policy read door — `MainHalfCtx` 11 keys, no policy/AI member), **GAP-44** (module-surface admission parity, SHOULD), **GAP-45** (no working-session id on the envelope), **GAP-46** **re-scoped** — a one-line reconciliation: Runestone *has* stagnation alerts as a **tool inside a Runestone graph**; external apps cannot use them until Runestone can author custom agent loops as Medium's workflow. **Next free GAP = 43** (highest filed is 42). **HANDOFF: Round 12** (last is Round 11, `:267`) | P | MED-U1 |
| `docs/architecture-overview.md` | §4.3 PLANNED row beside the catalog (`:153`) for `@auspicion/provident-medium`; §6.7 (`:340-342`) occupant line → spec + decision pointer (it now reads "no spec unit opened yet") | P | MED-U1 |
| `docs/integration-matrix.md` §5 | one Medium paragraph after the shared-module note: a module is not an app; **v1 ships no surface**; each adopter owes a declared pane/stage node + the work-state event + `sessionRef` + **the run-control target declaration + the Augur activity relay**; absence degrades; **new Horoscope↔Medium activity edge** (the hosting app re-publishes `<hosting-app>.medium.activity`; Horoscope consumes it as an existing `augur` source — no new data-source kind, `horoscope.md` §4.4); cite `UDG-L17`, never re-enumerate | P | MED-U1 |
| `docs/next-steps.md` | **Pass 81** record (last is **Pass 80**, `:221`); the OPEN table's Medium row is **`:539`** (not `:537`; the "blank line at `:536`" §7.1 flagged no longer exists — `:536` is the per-component-specs row); a `MED-U1` DONE row in the **7-column** shape (`:543`), `n/a (prose unit)` where the columns do not apply | P | MED-U1 |
| `Provident Modules/README.md` | the `Medium/` row (`:14`) → spec unit + deferred units; **package name reconciled `@auspicion/medium` → `@auspicion/provident-medium`** (CMQ-4; the row reads `@auspicion/medium` today); a contract-obligations paragraph beside the catalog's; the `Medium/` row's "no spec unit opened yet" removed | P | MED-U1 |
| **Per-app contracts (6)** | **v1 landing vs `MED-U2` — resolve the split, §12.4 F-6.** §11.4 puts all six in **`MED-U2` (deferred)** and §11.8 says no per-app amendment is enacted; but §11.6's landing paragraph names three as part of the delta. **Recommended:** `MED-U1` lands only **suite-side** words — `defects.md` GAP-46's re-scope + `MEDIUM-001`'s dated clause **against** `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` (execution ≠ execution-control) and its D23 scope sentence. **`MED-U2` (deferred)** carries every app-contract edit: `runestone.md` (node ids + RSC-10's 8/1 census delta + `sessionRef`/wrap + the D23 scope note + §4.5.3's floor re-confirmed `full`, `:655-657`), `horoscope.md` (the activity collation source — content, not a new mechanism: §4.2.1 `:265` / §4.2.2 `:281` detection rule + §4.4 `:635` `channels` + the widget type + the no-free-text payload clause), `familiar.md` (U7 keeps the Augur-side centralization **and** mirrors the execution≠execution-control clause; 0 "middleman" hits today), `emerald.md` (the `approve\|revise\|reject`+comment precedent, §4.6.3 `:565`; its nodes + work-state event), `astrographer.md` / `zodiac.md` (bare MAY adopt; absence degrades — Zodiac authors no editorial document flow, UDG-L7) | P | **MED-U2** (deferred) |

---

### 12.2 The 27 guide edits, itemised (the count verified)

**Arithmetic: 24 (§7.2's 20 + M-1..M-4) − 1 dropped + 4 added = 27. It closes.** 11 items change in place, 12 are unchanged, 1 dropped, 4 added (11+12+1 = 24). Verified: §6.6's **old item 7** (`medium-review.md:450`) reads verbatim *"§4.2.8 UDG-L17 item 1 — add the anticipation mode to the AI-tooling-configuration group"* — the drop is correct, because UDG-L17 item 1's closed list (`:949-954`) names the level, flag, `tierCeiling`, mapping, audit view and debug view and **not** anticipation, and D21 keeps it out.

| # | Guide clause (corrected id) | Delta |
| --- | --- | --- |
| 1 | §1.1 vocabulary (`:95-128`) | **in place** — gains **artifact change**, **activity item**, **override**, **directed execution control**, **listener app**; "output artifact" stays banned for the *level* boundary (`:117`); **preset** stays reserved (`:104`) |
| 2 | §4.2.3 **UDG-L8** (`:700-715`) | in place — the effective-policy seam carries `{level, approvalRequired, debugViewOn}` and **explicitly not** anticipation |
| 3 | §4.2.3 **UDG-L9** (`:717-752`) | in place — Medium's own settings section carries the close-out mode, the guardrail config **and the anticipation mode** (user setting, operator default) |
| 4 | §4.2.3 **UDG-L13** (`:772-797`) | in place — **no new ring record type** (the ring closes at "exactly one more", `:779-782`); Medium's activity/anticipation audit is Medium's own record |
| 5 | §4.2.4 **UDG-L2(d)** (`:589-590`) | unchanged — "the app's **or the module's** declared tool catalog" |
| 6 | §4.2.5 **UDG-L14** (`:858-866`) **= 6a** | unchanged half — the family **stays four**; neither a summary item nor an activity item is a member |
| 7 | §4.2.5 **UDG-L14** shared minimum + §6.2 **UDR-06** **= 6b (ADDED)** | the artifact scope, on the "No authority mutation before approve" bullet (`:885-887`) |
| 8 | §4.2.8 **UDG-L17 item 2** (`:955-958`) **(ADDED)** | the replacement clause — review-action authority = the pre-approval decision on staged **artifact** changes; directed execution-control acts **not** carved out |
| 9 | §4.3.2 **UDG-M12** + §4.7 **UDG-C9** catalog clause (`:1635-1641`) | unchanged — the tier/catalog staging note |
| 10 | §4.3.6 **UDG-M6** (`:1244-1248`) **(ADDED)** | the cost-tier clause (no new row; the `MODEL-CATALOG-001` clause-amendment precedent) |
| 11 | §4.4 **UDG-C2** (`:1384-1392`) | unchanged — the app declares the node |
| 12 | §4.4.3 **UDG-C7** (`:1454-1463`) | unchanged — semantic enum, no palette/motion |
| 13 | §4.7 **UDG-C8** (`:1608-1620`) | in place — the boundary sweep extends to the activity projection and the inter-app datum |
| 14 | §4.7 **UDG-C9** (`:1622-1647`) | in place — *"its agent-facing acts are **messages**, not writes"* + *"directed, not authority"* (note: the §6.6 item-12 floor sentence also lands here; one item, two sentences) |
| 15 | §4.7 **UDG-C10** (`:1649-1657`) | unchanged — the named scoped read |
| 16 | §4.7 **UDG-C11** (`:1659-1671`) | in place — the presentation layer also renders the **activity item** |
| 17 | new §4.7 **UDG-C15** | unchanged — work-state channel + `sessionRef` + the wrap gesture |
| 18 | new §4.7 **UDG-C16** | in place — gains the **activity state machine and the override act** |
| 19 | new §4.7 **UDG-C17** | unchanged — Medium's availability |
| 20 | new §4.7 **UDG-C18** | in place — the duty table grows, gains the **`target`** column and the *not artifact-gated · presented-for-override* status |
| 21 | **new §4.7 UDG-C19** **(ADDED)** | the listener clause (in-app publish + the hosting app's Augur re-publish; UDR-19 stands; no free text) |
| 22 | §6.2 register | in place — **21** new rows, **15** amendments, **8** dismissals (§6.3.2 Medium block), the **85** tally |
| 23 | **§5 note · §7.2 · §7.3 · §7.4 · §8** | in place — counts, the `MED-` units, GAP-43..46, `MEDIUM-001` citations |
| 24 | status line (`:6`) + `Companion docs` (`:8-44`) **= M-1** | unchanged |
| 25 | **§1.3** `MED-` deferred unit rows **= M-2** | unchanged |
| 26 | §4.7 register note (`:1596-1602`, the two-part `home`) **= M-3** | unchanged |
| 27 | **UDG-C9's read sentence** (`:1623`) staging **= M-4** | unchanged — the read *is* the app-published work-state event |

**Where §11.6's own wording is wrong (fix before pasting):**
- **F-1 (clause range).** The §11.7 `MEDIUM-001` row cites *"guide … §4.2.8 items **1–2**"*. Item 1 gains **nothing** (the drop, above). The row's own note (`:1053`) says *"item 2 only"*. Correct the row to **`§4.2.8 item 2`**, and add **`§1.3`** (M-2) to its section list — §1.3 is in the 27 but absent from the row's parenthetical, as is the new `UDG-C19` (the list says "§4.7" generically, which covers it).
- **F-2 (locator).** §7.2's **G-7** cites *"§7.1 (**second list**) item 3 … `:2018-2020`"*. The middleman floor sentence is **§7.1 first list item 3, `:2016-2019`**; the second list's item 3 (`:2032-2033`) is the `approvalRequired` gating of the managed close-out commit. Under the delta §7.1 needs **two** one-line pointers (the floor pointer, and the new artifact-scope pointer to that same second-list item 3) — and neither has a numbered home: item 23 bundles §5/§7.2/§7.3/§7.4/§8, **not §7.1**. Fix: read item 23 as **§5 · §7.1 · §7.2 · §7.3 · §7.4 · §8** (count stays 27) — otherwise the true count is 29.
- **F-3 (wording slips).** §11.6's unchanged list says "**6a's floor**" — 6a is the *family-stays-four* half; the floor sentence is item 14 (UDG-C9 `:1629-1633`). And §11.6 heads its "changed in place" list with *"item 1 §1.1 … item 16 new UDG-C16"* — item **16** is the *new UDG-C16* clause (correct) but "item 19 §6.2" and "item 20" are cited by their §6.6 numbers, while items 21–27 have no numbers at all; the spec must carry one consistent numbered list (the 27 above).
- Guide headroom confirmed: highest `UDG-C` is **C14** (`:1710-1726`) → **C15..C19 free**; `UDR-65+` free (highest 64); `ACP-38+` free (highest `ACP-37`, `:1912-1913`).

---

### 12.3 The unit table, verified

**The count is right: 8 code units + 1 prose + `MED-M9` parked.** §7.3's 4-unit cut is superseded; with the agent-facing channel in v1 the added surface is genuine work, not padding. **Keep 8**; adopt the fallback merge (M6+M7, one message envelope, two duty tables → 7) only if a TestWriter's red set shows it (RCA-5).

| Unit | Verified | Notes |
| --- | --- | --- |
| `MED-U1` (prose) | ✓ | `docs/specs/medium.md` + 27 guide edits + 4 decision rows + trackers |
| `MED-M1` | ✓ | ≈60–90 (`~0.6–0.8 × CAT-M1`) |
| `MED-M2` | ✓ | ≈110–150 — the largest MED unit; now also load-bearing (user-origin record) |
| `MED-M3` | ✓ | ≈100–140; **gated on MQ-5**; negative answer merges it into M4 |
| `MED-M4` | ✓ | ≈90–130; written to the **UDG-L12 default arm** — **not** blocked on GAP-43 |
| `MED-M5` (stop/run-control) | ✓ | ≈80–120; **blocked** — see below |
| `MED-M6` (interception/interjection/grounding) | ✓ | ≈110–150 |
| `MED-M7` (forward/refresh/seed) | ✓ | ≈60–100 |
| `MED-M8` (override + activity projection) | ✓ | ≈70–100 |
| `MED-M9` (provider door) | ✓ | parked `MEDIUM-MODEL-CALL` (D24) |

- **Cost — one correction (F-4).** The brackets sum to **680–980** (60+110+100+90+80+110+60+70 / 90+150+140+130+120+150+100+100), not §11.4's "≈690–1000". The multiple holds either way (**1.48–2.14×** vs the catalog's 458; "≈1.5–2.2×" is right); state the bracket as `≈680–980` and let the red sets re-bracket.
- **Critical path — confirm as *sequencing*, correct as *dependency*.** `MED-U1 → M1 → M2 → M3 → M5 → {M6 → M7 ∥ M8} → M4` is a valid *schedule*, and M5 does move onto the serial chain. But it is **not** the dependency longest path: M4's only listed dependency is **M3**, so from M3 onward the true longest chain is `… M3 → M5 → M6 → M7` and **M4 floats** (it could land right after M3 and retire the D4 parity sweep early). Say so, or M4's placement will read as an error. **Gates inside the path:** MQ-5 (at M3); the run-control target declaration + the deferred suite-wide contract (at M5, a *per-app* gate — M5 lands against a test double); D24 (off the path, at M9).
- **Ordering defect (F-5).** The table makes **M8 depend on M5**, yet M5, M6 and M7 each produce the **activity item** whose record shape, closed state machine and C8-free sweep are M8's scope (MC-32 → UDR-84; MC-26 → UDR-80 "now also the activity item's substrate"). The substrate is a **precondition**, not a successor. **Fix:** move the **activity-item record shape + its closed state machine** into **M2** (the presentation-item model), leaving M8 the *activity projection* and the *override act on both surfaces*; M5/M6/M7 then depend on M2 and M8 on M2+M5, with no inversion, and the unit count stays 8.
- **Blocked vs writable:** **writable now (default arm)** — M1, M2, M3, M4, M7, and M6 (its duties are messages to each app's own agent tool surface; nothing needs a run-control target). **Blocked** — **M5** (the run-control target declaration, DMQ-6's dated clause, DMQ-7's all-stop rule, and the deferred suite-wide agent-execution contract that now has a named consumer) and **M9** (D24). **GAP-43 blocks nothing in v1** — M4 is written to the UDG-L12 default.
- **Deferred seams named:** **GAP-43** (operator-policy read door — not a v1 code gate; `MED-F1` ∥ any time); the **run-control target declaration** (a per-app obligation, `MED-U2`; absent ⇒ `ValidationError {field:'target'}`, a reused name under UDG-C11's named-target refusal); the **suite-wide agent-execution contract** (familiar.md `:470`, `FAMILIAR-AGENT-EXECUTION-OWNERSHIP`, decisions.md `:35`) — now a hard prerequisite for M5's stop/all-stop duties, and **no new foundation GAP is opened** for the channel (verified: the delivery path is UDG-C11 `:1663-1665`).

---

### 12.4 The register arithmetic, verified

**It closes, exactly.** 41 candidates + 6 = **47**; 31 MC rows + 6 (MC-32..MC-37) = **37**; net-new rows **19 (UDR-65..UDR-83) + UDR-84 (MC-32) + UDR-85 (MC-36) = 21** (`UDR-65..UDR-85` = 21 ids ✓, no collision — highest today is UDR-64); **15** amended; **2** out-of-scope (MC-30, MC-31); **7 + 1 = 8** dismissals. **64 → 85 rows**; `ACP-38..ACP-58` = 21 ✓ (guide reserves one-to-one at `:1912-1913`). Guide today: **64 rows · 52 `intent/parked` · 3 part-parked (UDR-14/16/54) · 9 `deterministic-checkable` (UDR-01/02/03/04/06/07/15/19/22)**, growth **28 → 29 → 30 → 35 → 37 → 64** — **verified verbatim at `:1959-1963` and `:1920-1923`.**

- **The 21 net-new**: MC-2→65, MC-4→66, MC-5→67, **MC-6→68 (re-purposed — the one re-used id; its original claim is withdrawn under DMQ-2 and the id now carries MC-33)**, MC-7→69, MC-8→70, MC-12→71, MC-14→72, MC-15→73, MC-18→74, MC-19→75, MC-20→76, MC-23→77, MC-24→78, MC-25→79, MC-26→80, MC-27→81, MC-28→82, MC-29→83, **MC-32→84**, **MC-36→85**. Every id verified distinct; nothing collides.
- **The 15 amended**, each checked against the guide's actual row: **UDR-01** (`:1823`, "read **only** from operator-maintained settings" — gains that the anticipation mode is not in that record), **UDR-06** (`:1828`, "no AI- or MCP-origin mutation becomes authoritative" — takes the artifact scope), **UDR-07** (`:1829`), **UDR-08** (`:1830`), **UDR-10** (`:1832`, GUI-only list — gains *anticipation is **not** GUI-only*), **UDR-13** (`:1835`, cost-tier restatement), **UDR-19** (`:1841`, the listener never rides the module bus), **UDR-20** (`:1842`, gains the artifact pointer), **UDR-31..UDR-37** (`:1853-1859`, the two-part `home` + the activity/override clauses). All 15 exist and say what the amendment assumes. **No mis-citation found.**
- **One gap (F-6):** the six new **candidates** have no candidate ids — §11.5 records six new *MC rows* (MC-32..MC-37) and the candidate count 41 → 47 without naming the six candidates. Per GW-PBT-R1/R12 the mapping must be enumerable: record one candidate id per new row (i.e. the six candidate ids *are* MC-32..MC-37) or name them.
- **Dismissals: 8 = 3 dismissed** (a Medium-owned palette/token set — UDG-C7; a module-declared pane/stage as the v1 route; the Augur→Familiar interface as a *Medium* obligation) **+ 5 dismissed-with-rationale** (a fifth family member; anticipation as an **AI-configuration field / carve-out item-1 entry**; the loop-breaker's forced interjection — the *authority* ground withdrawn by D23, the duty out on a *scope* ground; token/cost accounting — re-uses §6.3 `:1892`; **Medium as an execution owner**, new). The token/cost dismissal **does** stand (`:1892`, "no cost surface exists in any corpus"), and DMQ-10 keeps it parked. ✓
- §6.4's `home` changes: the **seven** co-homes are unchanged in count (UDR-31..37, the three spellings each gain the second half), and the §4.7 register note (`:1601-1602`, "until a `MEDIUM-*` spec unit opens") is superseded by a dated note — gate 2 **is** that unit.

---

### 12.5 Risks, and what slips

1. **The bigger v1 (8 units, ≈680–980 tests, ≈1.5–2.2× the catalog).** A *doubling*, not an order of magnitude, and the rulings recover the middle — but this is now the largest unit set the suite has attempted, and `MED-M1` is still every downstream unit's precondition (second-occupant risk, §7.5 R-1, unchanged). **Slips:** M1 → nothing starts.
2. **Second-occupant behaviour is still unproven.** The toolchain is copyable from the catalog; a *second* package in one app's `modulesDir` and a *second* co-existing bus projection are not. **Mitigation:** the catalog is the template (same folder, 11-key exports map, two emitters, GAP-41's ruling inherited).
3. **The execution-control seam — the deferred suite-wide contract.** Medium owns no run and no execution (MC-37 → UDR-32 clause); it is the user's *directed* control over a run its hosting app authorised. The **run-control target declaration** is a per-app obligation that does not exist; when absent, the duty refuses `ValidationError {field:'target'}`. **The `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` tension is flagged, not decided (DMQ-6)** and must be a **dated clause, not a supersession** — otherwise M5's stop/all-stop duties rest on an unruled seam. **Slips:** M5.
4. **The override presentation is a new compliance surface to build and test.** UDR-84 is the *whole* D4 story for the execution-control channel: one activity item per act, a closed state machine, an override on **both** surfaces, a `non-retractable` marker that is a property of the record and never a promise, and a tool-catalog sweep that must *prove an MCP override tool exists* (a D4 finding if absent) while proving no MCP tool performs a review decision and none is a debug view. Pre-emptive vs post-hoc is **DMQ-4 (recommended post-hoc)**; if the ruling flips to a hold window, M8's state machine changes shape after M5/M6 have landed.
5. **The Horoscope relay: every adopter must re-publish on Augur.** A module has no Augur door (UDR-19 stands), so the edge is two-part — in-app projection + a **hosting-app** re-publish under `<hosting-app>.medium.activity` (DMQ-8). The failure mode is silent: adopt Medium without the relay and Horoscope sees nothing, with no refusal anywhere. `horoscope.md` owes **content, not a mechanism** (§4.4 `:635` already admits `source_type:'augur'` + `channels`; §4.2.1/§4.2.2 the per-channel detection rule) — and Horoscope's own middleman layer (§4.6) is untouched: it presents *its* work, not Medium's.
6. **D24's park: the duty table must write the bodiless duties honestly.** `draft`, the answer-research and the grounding **drafting** are named v1-scope duties with **no body in v1**; the interjection's loop arm waits on D23; the profile waits on D22. If `docs/specs/medium.md` lists them as obligations, gate 8 finds an unimplementable checkable; if it omits them, the brief is silently truncated. S-11 requires the table to carry a *"no v1 body — D24/D23/D22"* column value.
7. **The anticipation setting ships with one mode live.** The closed set `off < draft < assist < auto` is pinned but v1 ships `off` and `assist`'s forward-after-the-user-answered arm only (DMQ-3). A setting whose upper three quarters are inert is a UX and an audit question — and **DMQ-2** (`an MCP principal MAY set it`) is the one place the delta's D4 reasoning carries real privilege weight: a mode widens what Medium does *on its own*, and the only thing standing between that and authority is the override presentation.
8. **The CMQ-2 reversal, audited in Medium's own record.** §8.1 asked the user for a **fourth ring record type**; §11.3 S-5 now answers the other way — **not** the §4.2.3 ring (UDG-L13 closes at "exactly one more", `:779-782`), but **Medium's own bounded record** in `ctx.storage('medium')`. That is the right answer under D21's orthogonality, but it **contradicts the recommended answer the user was given** and it resolves §6.6 item 4 vs §6.7's "audited in the §4.2.3 ring" in favour of item 4. Record the reversal *in* `MEDIUM-001` with its reason, and re-ask CMQ-2 explicitly (it is already one of the 20 prerequisites).

---

### 12.6 The go-ahead's blast radius, restated — and the close-out checklist

**The go-ahead authorizes:** gate 2 — **one prose unit, `MED-U1`**: `docs/specs/medium.md`, the **27** guide edits (§12.2), **four** decision rows (`MEDIUM-001` rewritten + `APPROVAL-SCOPE-ARTIFACT` + `TIER-IS-COST` + the `D4-CARVEOUT-SCOPE` **item-2** replacement) and the retirement of the §SPECULATIVE / IN GATE listing, the trackers (pending S4 → LANDED + the D22/D24 parked rows + D20/D21/D23 RULED rows; GAP-43..46; Round 12; Pass 81; the overview §4 row + §6.7; the matrix §5 note; the README row), and the **v1 landing-set amendments** of §12.1 — which, on the recommended split, is suite-side prose only.
**It does not authorize:** any `MED-` **code** unit; by the delegation gate `MED-M1` is not delegable until `docs/specs/medium.md` exists **and** the read-only reviewer loop returns **EMPTY**; **no** per-app contract amendment (`MED-U2`: runestone/horoscope/familiar/emerald/astrographer/zodiac); **no** host-corpus change (`MED-F1`/`MED-F2` are their own host units); no `MED-M9`.

**Prerequisites — verified identical to §11.8, and complete: 20.** **MQ-1, 2, 3, 4, 5, 13, 17, 18** · **CMQ-1, 2, 3, 4** · **DMQ-1..DMQ-8** (8+4+8 = 20 ✓). Answerable later: **DMQ-9, DMQ-10** and the four confirmations **MQ-11, MQ-12, MQ-15, MQ-16**. Nothing else is owed — with one note: **CMQ-2's recommended answer has reversed** (§12.5 #8), so its answer must be taken afresh, not assumed from §8.1.

**Gate-1 close-out checklist** (all must be true before gate 2 opens):

1. The §8.1 prerequisite set **as re-cut by §11.8** (20 items) is answered in this record, in the `MODEL-CATALOG-001` §7.7 form — CMQ-2 answered *to the reversal*.
2. **F-1..F-6 fixed in the paste-ready blocks**: the row's `§4.2.8 item 2` + `§1.3`; G-7's `§7.1 first list item 3, :2016-2019`; item 23 read as §5 · **§7.1** · §7.2 · §7.3 · §7.4 · §8; the test bracket `≈680–980`; the M8/M5 substrate moved into M2; the six new candidate ids named.
3. The **27-item guide list** carried as one numbered list (`MEDIUM-001`'s "27" equals the final total — G-2's rule).
4. The **register reserve** fixed: `UDR-65..UDR-85` and `ACP-38..ACP-58`, with UDR-68's re-purposing stated in the register note, not only in this review.
5. The **per-app amendment split** decided (§12.1 row 10) so §11.4 and §11.6 stop disagreeing; §11.8's "no per-app amendment enacted" governs.
6. The **trackers ready**: `pending.md` S4 records the delta pass and the pause; `next-steps.md` carries **Pass 80** and the Medium OPEN row (`:539`) as gate-1-complete; `decisions.md` §SPECULATIVE / IN GATE still reads "IN GATE 1" until the go-ahead; the `:63-70` locator corrected to `:63-88`.
7. The **go-ahead recorded**, then gate 2's entry condition stated: `MED-U1` only; `MED-M1` not delegable until the spec exists and the loop is EMPTY.

**Explicitly not enacted by this section:** `MEDIUM-001`; `APPROVAL-SCOPE-ARTIFACT`; `TIER-IS-COST`; the `D4-CARVEOUT-SCOPE` item-2 replacement; any of the 27 guide edits; `docs/specs/medium.md`; `UDG-C19`; UDR-65..UDR-85, the 15 amendments, the 8 dismissals or the 85 tally; S4 → LANDED; the D20..D24 rows; GAP-43..46; Round 12; Pass 81; the overview/matrix/README edits; **any `MED-` code unit or test; any per-app amendment; any host-corpus change.**

---

### 12.7 What changed since §7 — the trackers' pass record (five bullets)

1. **The v1 cut: 4 → 8 code units** (`MED-M1..M8` + the parked `MED-M9`), ≈350–490 → **≈680–980 tests** (≈1.5–2.1× the catalog's 458); the critical path becomes `MED-U1 → M1 → M2 → M3 → M5 → {M6 → M7 ∥ M8}` with **M4 floating** and **M5 newly serial**; the deferred set shrinks to `MED-M9` + `MED-U2` + `MED-A-*` + `MED-F1/F2`.
2. **The guide edits: 24 → 27** (one dropped — old item 7, UDG-L17 item 1 gains nothing; four added — UDG-L17 item 2's replacement, the UDG-L14 6b artifact scope, the UDG-M6 cost-tier clause, the new **UDG-C19** listener clause); **UDG-C15..C19** now used, `MEDIUM-001` states **27**.
3. **The register: 83 → 85 rows** (`UDR-65..UDR-85`; UDR-68 re-purposed, UDR-84 the override, UDR-85 the listener); amendments **13 → 15** (UDR-10, UDR-20 join); dismissals **7 → 8** (anticipation re-worded, the loop-breaker re-grounded on *scope*, "Medium as an execution owner" added); `ACP-38..ACP-56` → **`ACP-38..ACP-58`**; §6.4's tally re-stated 64 → 85.
4. **The decision rows: 1 → 4** — `MEDIUM-001` rewritten to the ruled shape, **`APPROVAL-SCOPE-ARTIFACT`** (a suite-level rule binding every approval-family member), **`TIER-IS-COST`** (corrects C14's rationale; no register row — the clause lands in UDG-M6/UDR-13), and the **`D4-CARVEOUT-SCOPE` item-2 replacement**; **item 1 gains nothing** and the §6.7 item-1 clause is withdrawn.
5. **The new listener / override / anticipation shape** — `approvalRequired` gates **artifact** changes only, never agent-internal workflow; the six directed execution-control duties are v1 and their D4 compliance is the **override presentation** (activity item + closed `presented → overridden|retracted|superseded` machine, overridable on both surfaces, `non-retractable` marked); **Horoscope** becomes a named listener via the hosting app's Augur re-publish under `<hosting-app>.medium.activity` (no free text, no new data-source kind — and no change to UDG-M6/UDR-13 since tiers are **cost**, not authority); **anticipation** becomes an orthogonal Medium-owned user setting with an operator default, gated only on `level ≥ support-only`, out of the carve-out and therefore **MCP-settable**, audited in **Medium's own record** (CMQ-2 reversed); **D22 and D24 stay parked** and **D23 defers to Runestone's custom agent loops**.

*End of §12. Gate 1 closes on the user's answers + go-ahead. Nothing in this section is enacted.*
---

## 13. User rulings on DMQ-1..DMQ-8 (2026-12-29)

The user answered the eight new questions §11.8 raised under the D20–D24 rulings.
Recorded verbatim; the design delta each forces is listed under it. **Nothing here is
a guide edit yet** — `MED-U1` (gate 2) lands it.

### 13.1 DMQ-1 — anticipation's home: the secure window's module settings pane

> Anticipation settings live in the secure window as a module settings pane

**Pins:** the anticipation settings are **operator-origin**, on the **secure window**
(the GUI-only operator settings surface, UDG-L8/L9), presented as a **Medium module
settings pane** — i.e. the module's host-shaped settings section (Electron
`capabilities.settings[]`, Node's `settings` capability, both hosts — the
`provident-model-catalog` `settings.ts` precedent). It is **not** a user-facing pane
item and **not** a field of the AI-level record.

**Changes §11.3 S-5:** the "user setting with an operator default, MCP-settable"
recommendation is **withdrawn**. Being GUI-only, the setting falls **inside the D4
carve-out** → the closed carve-out list gains it: **UDG-L17 item 1 gains the Medium
anticipation settings** (the §11.3 S-5 "item 1 gains nothing" is reversed; the dropped
old item 7 returns, re-worded). **Guide edits: 27 → 28.**

### 13.2 DMQ-2 — no MCP principal sets the anticipation settings

> No (see above)

**Pins:** the anticipation settings are **never MCP-readable and never MCP-settable**;
no agent-origin call changes them (UDR-68 reverts to its §6.2 wording, re-homed to the
secure-window settings section). Consistent with DMQ-1: the pane is on the secure
window, which is GUI-only.

### 13.3 DMQ-3 — per-activity toggles, prerequisite-locked

> have separate toggles for each indicated activity (lock in ones that have disabled
> prereqs)

**Pins:** the ordered mode set of §11.3 S-5 (`off < draft < assist < auto`) is
**withdrawn**. Anticipation is a **set of per-activity toggles** — one per activity
Medium can perform on its own (the activity list is enumerated in the spec: e.g.
drafting a clarifying question, answering an intercepted question, interjecting on a
stall/loop, seeding a session, refreshing a session's context, proactive next-steps,
drafting grounding, behaviour profiling). Each toggle names its **prerequisite**, and
a toggle whose prerequisite is **disabled is locked** (shown, not enableable). Known
locks at the gate-2 landing: **D24** (the model call — drafting, answer-research,
grounding drafting), **D23** (loop/stall interjection), **D22** (profiling), an app's
declared **Stage** page, and **GAP-33** (the context-menu append).

**Changes MC-5/UDR-67** (a closed per-activity toggle set with prerequisite locks,
each change audited, no toggle resurrects a dropped or stale item) and the **duty
table** (MC-27/UDR-81 gains each activity's prerequisite + lock state).

### 13.4 DMQ-4 — the override presentation's timing is set by the anticipation settings

> Depending on anticipation settings

**Pins:** the **override presentation** has **two arms** and the anticipation settings
select which applies to an activity: **pre-emptive** (the act is presented and *held*
before it lands) and **post-hoc** (the act lands and is presented for override —
retract where the owner offers it, or re-issue). The activity item's state machine
covers both: `held → released | overridden` (pre-emptive) and
`presented → overridden | retracted | superseded` (post-hoc); terminal states never
reusable; the `non-retractable` marker stays a property of the record.

**Changes MC-32/UDR-84** and `MED-M8`'s scope (both arms).

### 13.5 DMQ-5 — an MCP principal may perform an override

> Yes

**Pins:** the **override is MCP-exposed** (D4) — an override is not the
approval-family review decision, which stays GUI-only under the re-worded carve-out
item 2. The D4 sweep must prove an MCP override tool exists.

### 13.6 DMQ-6 — the execution-ownership clause, as recommended

> As recommended

**Pins:** **no supersession** of `FAMILIAR-AGENT-EXECUTION-OWNERSHIP` — a **dated
clause** against it: *execution ≠ execution control*; Horoscope owns performance,
Medium is the user's directed control and owns no run. The deferred suite-wide
agent-execution contract gains a named consumer and gates `MED-M5` (stop/run-control).

### 13.7 DMQ-7 — the all-stop rule, with the idle report

> Yes. Medium will report on the cleanup state and then idle (since it has nothing to
> report on)

**Pins MC-23/UDR-77:** an all-stop leaves no AI-bearing component able to act *on an
agent's behalf*, and **does not stop Medium**; Medium **reports the cleanup state and
then idles** (it has nothing left to report on), and never interjects afterwards. The
idle state is itself a presentation state (the summary/activity items read "nothing
to report").

### 13.8 DMQ-8 — the Horoscope activity leg, as recommended

> As recommended

**Pins MC-36/UDR-85:** the **hosting app** re-publishes Medium's activity on **Augur**
under **`<hosting-app>.medium.activity`**; the payload carries IDs, duty, state,
counters and timestamps only — **no free text**, nothing C8-protected; Horoscope
consumes it as an existing `augur` data source (`horoscope.md` §4.4) — no new
data-source kind; the module bus is never an inter-app transport (UDR-19).

### 13.9 What this changes in §11/§12

| Item | Change |
| --- | --- |
| Guide edits | **27 → 28** — UDG-L17 item 1 gains the Medium anticipation settings (the DMQ-1/2 carve-out entry); the rest of §12.2 stands |
| S-5 (anticipation) | **rewritten**: operator-origin, secure-window module settings pane, GUI-only, never MCP; **per-activity toggles with prerequisite locks** (not an ordered mode) |
| MC-5/UDR-67 | re-worded to the toggle set + locks |
| MC-32/UDR-84 (override) | re-worded: **two arms** (pre-emptive hold / post-hoc), selected by the anticipation settings |
| MC-35 (anticipation orthogonality) | re-worded: still **orthogonal to the AI-level record**, but now an operator secure-window settings pane (not MCP-settable) |
| MC-23/UDR-77 (all-stop) | re-worded: report the cleanup state, then idle |
| `MED-M4` / `MED-M8` scope | carry the settings pane (toggles + locks) and the two-arm override |
| **CMQ-2 re-opened a third time** | the audit home: now that anticipation is an operator setting, the recommended answer flips back to **the §4.2.3 ring (a fourth new record type)** — **to confirm** (§14.1) |
| Register | `UDR-65..UDR-85` and `ACP-38..ACP-58` stand; the 15 amendments and 8 dismissals stand except the anticipation wording |

---

## 14. The 12 answers still owed before the go-ahead (2026-12-29)

`MQ-1, 2, 3, 4, 5, 13, 17, 18` · `CMQ-1, 2, 3, 4` — the recommendations stand as given in
§8.1 / §11.8 except **CMQ-2**, which is re-posed in §14.1.

### 14.1 CMQ-2, re-posed

> **The audit home of the anticipation settings (now an operator setting in the secure
> window).** §11.3 S-5 answered "Medium's own bounded record" when anticipation was a
> user setting orthogonal to the AI settings. DMQ-1/DMQ-2 make it an **operator**
> setting on the GUI-only secure window, so the §4.2.3 ring (UDG-L13, *the* operator
> settings audit) becomes the natural home again — at the cost of amending UDG-L13's
> "the ring gains **exactly one more** record type" to admit a fourth (the override is
> the third). **Recommended: the §4.2.3 ring, a fourth record type** (amending UDG-L13);
> the alternative is Medium's own bounded record, which keeps UDG-L13 untouched but
> puts an operator-settings change outside the operator audit view.


---

## 15. User ruling — D24 opened: the `fast`-tier model call is in v1 (2026-12-29)

> Open D24 and take the fast-tier model in V1

**What it changes:** `MEDIUM-MODEL-CALL` (D24) is **un-parked** — the `Medium`
module's **own model call at the `fast` tier** becomes part of v1, which means in v1:
- Medium is a **catalog reader** (UDG-M12): `tierDefault: fast` resolved from the
  catalog's `tierDefaults.fast`, gated by the host's recorded opt-in
  (`host opt-in ∧ tierFloor ≤ t ≤ tierCeiling`, UDG-M4/UDR-28), degrading per
  UDG-C12/UDG-L18 when no catalog entry or no opt-in resolves it;
- **a provider call path** for a *shared module* (the suite's first — the catalog
  precedent never covered it): the host resolves the credential at egress and
  injects a host-set header (UDG-M7/UDR-57), **no module holds a value** (UDG-M14),
  the single caller-visible refusal `ModelTierUnavailable {reason:'no-provider-configured'}`
  (UDG-M5/UDR-46), no silent cross-tier fallback (UDR-14);
- the **egress bound** (UDR-73) becomes a **v1 checkable**, not a deferred row;
- the **tier is a cost tier** (D23's `TIER-IS-COST`): `fast` is selected for
  cost-appropriateness, not authority;
- the **DMQ-3 toggles whose prerequisite was D24 are unlocked** (drafting a
  clarifying question, the answer-research, the grounding drafting).

**The question this opens for the architecture pass:** *through which seam does a
shared module make a model call* — the foundation has no AI concept (UDR-11), so the
door must be AI-free named, or the hosting app must supply the provider call, or the
module does its own egress with a host-resolved credential. The delta review (§16)
settles that against the host corpora or files a GAP.

---

## 16. Delta architecture review — D24 opened: the fast-tier model in v1 (2026-12-29)

> **Errata from §17 (read before using §16's paste-ready blocks):**
> **F-8** three existing decision rows go stale on landing and must be touched in the same pass — `MODEL-CATALOG-001` ("first consumer Runestone" → first *app* consumer; Medium the first *module* reader), `MEDIUM-MODULE` ("no spec unit opened yet"), `PROVIDENT-MODULES-HOME` (second occupant, first model-calling module). **F-9** UDR-73 must be written to the *absolute* (Medium never holds the C8 triad; the opt-in gates the endpoint, not a release of the triad). **F-10** the service-door refusal collapse also covers `service-malformed`/`service-method-refused`/`service-path-refused` (treated as `no-provider-configured`). **F-11** "a module declares no provider endpoint" is false today (the manifest declares it, with an operator override) — write "declares no credential and no operator-approved endpoint". **F-12** three floaters (M4, M8, M9), not two; M10's cost ratio is ≈1.0–1.3×. **F-13** "three rows non-vacuous" is two guide rows (UDR-32, UDR-44) plus the promoted UDR-73; the read alias is the 4 bus keys + five more (nine total); the decisions listing at `:63-88` must be **updated**, not merely retired; the next-steps Medium OPEN row is at `:543`.

- **Step:** gate 1, re-run — **step 2 (architecture)** over `docs/specs/medium-review.md` §10–§15 (the D24 ruling, §15). Read-only; **nothing in this section is enacted.**
- **Verdict of this delta: PROCEED-WITH-RESHAPES.**
- **Evidence read directly this pass (the two prior passes could not open the hosts):** §6–§15 of this record; `docs/specs/medium-proposal.md`; guide §4.2.3 (`UDG-L8/L9/L10/L12/L13/L18`), §4.2.8 `UDG-L17`, §4.3.1–§4.3.9 (`UDG-M1..M14`), §4.7 `UDG-C8..C14`, §6.2 (`UDR-14/28/32/40/41/44/46/57/64`), §6.3; `docs/decisions.md`; `docs/defects.md` (GAP-37/38/40/41/42); `Provident Modules/provident-model-catalog/{package.json,src/manifest.ts,src/projection.ts,src/document.ts}`; **`../Provident-Electron` `src/shared/module-contract.ts:110-382`, `src/main/modules/{services,service-lifecycle,service-config}.ts`**; **`../Provident-Node` `src/host/modules/{ctx,manifest,service-door}.ts`**.
- **Not readable / not opened:** `../Runestone`, `../Emerald`, `../Gnosis`, `../Astrographer` (no shell, out of scope this pass); every Runestone/Emerald fact is the §6/§7/§11 verified read, carried forward. `../Provident-Node`'s vault internals were read as GAP-38 describes them, not re-audited.

---

### 16.1 The verdict, and what D24 adds to the v1 shape

**PROCEED-WITH-RESHAPES.** D24 does **not** re-open the guide: `UDG-C9` already contemplates a middleman that *has* a model — it declares `tierDefault: fast`, is "a model-selection-visible component (UDG-M11 applies to its model)", and its checkable already reads *"its calls record `tier` and its role"* (`:1634`, `:1646`), and `UDG-M12` already carries the clause **"The middleman is a catalog reader"** with the opt-in gate and the UDG-C12 degradation (`:1065-1069`). v1 omitted the call as a **scope** cut, not because the clauses were missing. What the ruling adds is therefore **four things, and one of them is structural**: (i) Medium becomes a **catalog reader** whose `tierDefault: fast` resolves from `tierDefaults.fast`; (ii) the suite's **first module-originated model call** — a *seam* the catalog precedent never covered, settled in §16.2 as **S-12**; (iii) the **egress bound** (`UDR-73`) promoted from a deferred wording to a **v1 checkable** (§16.4); and (iv) the **three model-backed duty bodies** that were named-but-bodiless in v1 now get bodies (§16.5). The cost is **two code units** (the provider door splits — §16.6), **+1 guide edit** (28 → 29), **no new register row** (the register holds at 85; three existing rows become non-vacuous), and **one new foundation defect** (`GAP-47`, the egress door) that blocks the **live** call but not the landing. **The v1 landing set becomes `MED-U1` + 10 code units, ≈840–1200 tests.**

---

### 16.2 **S-12 · The seam: through which door does a shared module make a model call?**

**The corpus answer (verified, both hosts).** `MainHalfCtx` is **eleven keys on both hosts** — `store, node, declare, tool, service, storage, dialogue, events, auth, content, log` (`Provident-Electron/src/shared/module-contract.ts:346-382`; `Provident-Node/src/host/modules/ctx.ts:25-37`) — and **there is no `fetch`, no socket and no network member on either**. `auth` is the session's role view; `content` is the hosted-content door; neither is egress. **The only egress member either host admits is `ctx.service(name)`**, and it is deliberately AI-free named *and* URL-free: the module names a service, its manifest declares the endpoint, the module sends a **relative path** and a text body, and the host joins, refuses an origin move (`service-path-refused`), follows no redirect, bounds body and time, and aborts on withdrawal (`module-contract.ts:129-136, 197-203`; `services.ts:72-118`). The catalog `ELECTRON_ENTRY`'s own limits confirm it: a function-string with **no module system**, no `node:crypto`, host-API tokens refused — a module cannot import an HTTP client.

| Option | Clause | Cost |
| --- | --- | --- |
| **(a) the host composes the egress** — realised as the **declared-service door** (`ctx.service`), with the endpoint and credential in the app's operator-owned service record and the host injecting the header at egress | `UDG-M14` **already reads verbatim**: "the credential is resolved only by the host process, only after the operator's approved-endpoint check (and the app's DNS pin), and injected into the request as a host-set header; **no module holds a value**… no module reaches the vault directly" (`:1302-1306`) — the clause *is* a module-caller clause. `UDG-M7` `:1252-1277` (the endpoint allowlist stays per app; the foundation gains no AI concept) | Electron already has the header-injection half: an operator `auth: {header, scheme, secretRef}` in `provident-services.json` (a module never writes it), resolved by `readSecret(secretRef)` and set as `headers[auth.header]` (`service-lifecycle.ts:636-646`). **Three verified holes:** Electron forces `content-type: text/plain` on *any* request with a body, overwriting an operator header (`:636-637`) — **no JSON provider API is reachable**; **no DNS pin** on Electron (`GAP-37(d)`); **no credential seal path** (`GAP-37(a)`). Node is closer — `application/json` admitted (`service-door.ts:238-247`), DNS pin present (`:536-599`), `operator-auth` `secretRef` + `secretHeaders` resolved host-side (`:801-828`) — but the vault-backed resolver is unwired and a module-originated `host:operator/*` resolve is refused (`GAP-38(a)/(b)`) |
| **(b) the hosting app supplies the call** — Medium asks the app's own provider surface (Runestone's registry) and the app makes the call | `UDG-C11` `:1663-1665` (the app's main model consumes Medium's projection) — *if* the app volunteers | **Delivers no call path of Medium's own.** The tier resolution, the call record (`UDR-32/44`) and the egress bound (`UDR-73`) would all become the *app's* obligations, Medium's rows stay vacuously satisfied by a call it did not make, and each adopter owes a bespoke provider-answering relay — the same cost as a host unit, **repeated per adopter**, with no shared contract. **Rejected as the suite seam** |
| **(c) the module does its own egress with a host-resolved credential** | **Not admitted by either host grammar** — no egress member but `service`, and `service` refuses a URL position | Refusal by construction. Under D2 it would also put a network client inside a module and break the DNS-pin ordering invariant outright. **Not an option** |

**Ruling — (a).** A suite module's model call is issued **through the host's declared-service door**; the **tier→model choice** comes from the **catalog** (§16.3), and the **origin, the credential, the DNS pin and the bounds** are the **host's**, from the app's per-app operator record. Medium therefore **declares no provider endpoint and no credential**, holds no value, and reaches no vault — the split that the shipped catalog *already* forces on a reader: `allowed` carries `tierDefaults` and provider models with `credentialAliasName`, and **never** an endpoint origin or a secret (`document.ts:6-7`; `UDG-M12`'s `CatalogAllowed` / `CatalogEndpoints` split, `:1052-1060`). **The two halves meet exactly at the seam**: the module learns *which* model, the host learns *where* and *with what*.

- **The ordering invariant (as the ruling names it).** The credential is attached **only after** the operator's approved-endpoint check **and** the app's DNS pin — `UDR-57` (`:1879`), `UDG-M7`'s "the DNS pin stays an obligation" (`:1269-1272`). On today's grammar that invariant is **unmeetable on Electron** and **unwired on Node** — hence the GAP below.
- **The refusal names — one caller-visible object, and the service door is collapsed into it.** `ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}` (`UDG-M5` `:1217-1240`, `UDR-46`) when the mapping, the credential, the vault, the operator's entry or the door itself is absent; `{…, reason:'tier-not-permitted'}` when the resolved tier is outside `[tierFloor, tierCeiling]` (e.g. an override below `fast`); `{…, reason:'provider-unreachable'}` for a transport failure. **The module boundary collapses the whole declared-service refusal family** (`service-unknown` / `service-disabled` / `service-approval-required` / `service-not-ready` / `service-exited` / `service-start-failed` / `service-auth-unavailable`) **into `no-provider-configured`** — every one of those names is a service/vault-existence oracle if it reaches a caller (§4.3.5's anti-oracle ground); they stay in the host audit and the module's own log. `service-aborted` is not a caller-visible call at all (the module was withdrawn). No new refusal name; `UDG-M5`'s reason enum is unchanged. **`AiLevelDenied {configured:'ai-disabled'}`** remains the level gate (`UDG-C9`'s `support-only` floor, `:1629-1633`) — a *different* refusal, and the only one that precedes the tier question.
- **The opt-in gate — and it is enforced at egress, not read by the module.** `UDG-M4` (`:1198-1213`): consumer hardware is not expected to run models **above** `fast`, so **`fast` is the tier local hardware can carry** — a **local** `fast` (loopback Ollama, the guide's own precedent) needs **no** opt-in. A **hosted** `fast` needs the operator's **recorded hosted opt-in**: `UDG-M4`'s blanket sentence ("**No tier default resolves to a hosted provider without explicit opt-in**") plus `UDG-C9`'s catalog clause ("**a hosted `fast` default requires the opt-in**", `:1637-1638`). The gate is `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` on **both** sources (`UDG-M12`'s `gate(source)`). **Who tells the module?** Nobody — and nobody needs to: **`tierFloor` defaults to `fast` and an absent `tierCeiling` resolves to `ultra`** (`UDG-M1`, `:998-1002`), so `fast` sits inside the bounds by default and the module never has to read the opt-in; **the host refuses at the egress** when no opt-in is recorded, and the module sees only the one caller-visible refusal. That is the `UDR-46` anti-oracle rule doing double duty, and it means **D24 opens no new dependency on `GAP-43`** — Medium degrades to the refusal arm exactly as `MED-M4` already degrades to the `UDG-L12` default arm.
- **New GAP owed — `GAP-47`** *(the next free number once the landing files the proposed `GAP-43..GAP-46`; highest filed today is `GAP-42`)*: **no provider-egress door for a shared module.** (a) Electron's declared-service door forces `content-type: text/plain` on any request body (`service-lifecycle.ts:636-637`), so no JSON provider API is reachable through the only egress door either host admits; (b) the endpoint is **manifest-declared**, not the app's **operator-approved endpoint allowlist** (`UDG-M7`), so a module-originated call has no approved-endpoint check of the kind `UDR-57`'s ordering invariant presumes; (c) no host composes a tier→model call at all — the tier, the call record and the refusal are the module's and the wire is the host's, with no seam named between them. **Owner: both hosts, twin units `MED-F3-E` / `MED-F3-N`.** *Not* a duplicate of `GAP-37/38`: those are the **vault** (seal, shared root, lock, DNS pin, the module-originated `host:operator/*` ownership rule); **`GAP-47` is the door, not the vault** — and `GAP-37(d)`/`GAP-38(b)` are its preconditions. **Not a v1 blocker of the landing**: `MED-M10` lands against the refusal arm and the deterministic provider (§16.6); **it is a blocker of the live hosted call**, and it is a *twin-host* pair the landing can ship without — the `MED-M4`/`GAP-43` precedent, exactly.

---

### 16.3 **S-13 · The catalog read — Medium as a catalog reader (`UDG-M12`)**

- **What it reads, and the shipped shape (corrected against the package).** Medium subscribes to the bus projection **`module:model-catalog.projection`**, emitted `quiet: true`. **The bus payload is four keys — `{schemaVersion, revision, digest, allowed}`** (`projection.ts:71-77, 236-245`; `UDG-M12` `:1055-1056`); the nine-key `{schemaVersion, revision, digest, origin, approvedAt, approvedBy, sourceRevision?, correlationId?, allowed}` is the **`publicTools` read answer**, not the bus payload (`projection.ts:59-69`). A reader on the bus gets `revision` + `digest` + `allowed` and **no** approval provenance. `allowed` is the `CatalogDocument` `{schemaVersion, revision, digest, providers, tierDefaults}` (`document.ts:6-7`). The node manifest declares it (`eventSubscriptions: ['module:model-catalog.projection']`, `manifest.ts:403`; Node admits explicit cross-module subscriptions, `manifest.ts:594-641`); Electron has no `capabilities.events` (`GAP-41`'s ruling) so the subscription is runtime-only. **No `requires.modules` edge** (`UDG-L18`).
- **What a reader can resolve — and what it cannot.** `tierDefaults.fast` → a **catalog id** (`providerId/modelId`); the model's `tier`; the provider's `kind`, label, `needsCredential` and `credentialAliasName` — **a name, nothing more**. It **cannot** resolve an endpoint origin, a base URL or a secret: those are `CatalogEndpoints`, per app, never in the shared document (`UDG-M12` `:1058-1060`). **The seam falls out of the shipped schema**: the catalog decides *which* model; the host decides *where* and *with what*.
- **Precedence and the gate.** `per-app operator override › catalog tierDefaults › ModelTierUnavailable` — an **order, not a merge** (`UDG-L8` `:706-709`, `UDR-40`) — with `gate(source) := host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` applied to **both** sources. Medium declares `tierDefault: fast` and `tierFloor: fast` in its own tool catalog (`docs/specs/medium.md`, `UDG-L2(d)` as amended, MQ-16); `tierCeiling` is the app's operator record (absent = `ultra`). **The `ultra` rule** stands untouched: no tool's `tierDefault` may be `ultra`, a `tierDefaults.ultra` entry is a *recorded* promotion's target only, and an override or import naming an `ultra` model without a promotion refuses `tier-not-permitted` (`UDR-41`) — Medium's `fast` default makes it a non-participant.
- **No cross-tier fallback (`UDR-14`).** If `tierDefaults.fast` does not resolve, Medium does **not** fall to `mid`, does **not** fall to its own spec tier, and does **not** silently re-tier — it refuses `ModelTierUnavailable {reason:'no-provider-configured'}` (`UDG-L18` `:806-807`: "a tier with no per-app mapping refuses `no-provider-configured`").
- **Degradation (`UDG-L18` / `UDG-C12`).** Catalog absent, no entry, no opt-in, or no host door ⇒ **no model call** ⇒ **the model-dependent anticipation toggles lock again** (§16.5) and the presentation layer falls back to its last committed summary or the app's pre-authored panes; the app stays usable and **no AI-only surface** exists (`UDG-C12` `:1673-1682`). A removed catalog id fails closed (`dangling`), never a silent re-tier (`UDG-M12` `:1063-1065`).
- **The call record (`UDR-32` / `UDR-44`) — and its home.** Every call leaves **`{tier, role:'middleman', source:'catalog-default' | 'override' | 'tool-spec', catalogRevision, catalogDigest, at, sessionRef, correlationId, inputSet, truncated}`**, plus `promotedFrom` never (no promotion). **Its home is Medium's own bounded session record in `ctx.storage('medium')`, keyed by `sessionRef`** — the same home the activity record (`UDR-80`), the anticipation audit (`CMQ-2`, §14.1) and the user-origin record (`UDR-71`) already have. **Not** the §4.2.3 ring: `UDG-L13` closes at "exactly one more record type" and a model call is not an operator-settings change; **not** the app's audit ring: the call is Medium's. `UDR-32`'s checkable ("record its `tier` and role on its calls") and `UDR-44`'s ("names the effective mapping's source plus the catalog revision and digest") **stop being vacuously satisfied by zero calls** — this is the register's one real change of *status*, not of *content*.

---

### 16.4 The egress bound (`UDR-73` / MC-15) as a **v1 checkable**

**What is bounded, exactly four things — and one structural fact that makes the bound strong.** Medium's call **cannot carry the `UDG-C8` triad**: in v1 the summary is the app-published derived work-state event (§11.3 S-3), the raw feed is the operator-gated debug view's data and no one else's, and the module-boundary sweep (`MC-1`/`MC-14` → `UDR-72`) already forbids a `Medium` projection, store document or `publicTools` answer from carrying the conversation log, the primary model output or the reasoning. **Medium does not hold the triad, so it cannot leak it.** On top of that:

1. **The input is the declared set, never a window.** Every call's input is exactly the duty's declared input set (`MC-27` → `UDR-81`'s "no ambient reads"): the derived work-state items in scope plus the addressed mini-wiki documents. No conversation log, no reasoning, no model output of another component, no `ctx.store` read outside the declaration.
2. **A declared per-call cap, in items/bytes.** Over-cap **deterministically truncates**, and the truncation is recorded in the call record (`truncated: true`). **No token accounting and no cost surface** — §6.3's dismissal (`:1892`) stands and DMQ-10 stays parked; a *tier* is a cost designation, not a metering surface (D23's `TIER-IS-COST`).
3. **A pre-egress schema sweep.** The payload passes the same name-and-value sweep the module boundary applies (the catalog's `F-01` precedent, `manifest.ts:104-112`) **before** it leaves: any triad-shaped datum, endpoint datum or secret-shape refuses the call at the module boundary. Checkable as a pure function over the payload.
4. **The hosted-opt-in gate, on the wire.** With **no recorded hosted opt-in, no non-loopback endpoint resolves**: the refusal is `ModelTierUnavailable {reason:'no-provider-configured'}` and **zero provider requests appear on the wire**. The **D2 local-first default** is the loopback local provider; `fake-deterministic` satisfies the default in deterministic tests (`UDG-M4`).

**The checkable, one sentence:** *with no recorded hosted opt-in, no Medium model call leaves the machine (zero requests on the wire, the refusal named); with it, the payload is exactly the duty's declared input set under the declared cap and passes the triad/secret schema sweep, and the call record names tier, role, source, catalog revision and digest.* **MQ-13 is confirmed as recommended and strengthened**: the guide's silence on *providers* is closed by `UDR-73`, and the module's own no-triad boundary makes the bound deterministic rather than a promise.

---

### 16.5 What the call unlocks, what stays locked, and which duties get a body

**The DMQ-3 per-activity toggle set (§13.3), re-read under D24** — each toggle names its prerequisite and locks when the prerequisite is disabled:

| Activity | State after D24 | Prerequisite |
| --- | --- | --- |
| **Drafting a clarifying question** (anticipation) | **UNLOCKED — gains a body** | D24 |
| **Answering an intercepted question — the answer-research** | **UNLOCKED — gains a body** | D24 |
| **Drafting the grounding** (pros/cons, motivations) | **UNLOCKED — gains a body** | D24 |
| Seeding a session · refreshing a session's context · proactive next-steps | live, **model-free** (unchanged) | — |
| Interjecting on a stall/loop (and `auto`'s loop arm, and "force it to address the to-do list") | **locked** | D23 |
| Behaviour profiling | **locked** | D22 |
| An app's declared **Stage** page | **locked** | the app's declaration |
| Context-menu append | **locked** | **GAP-33** |

**The boundary, stated once.** **The model drafts text *for the user*; it never drafts a message *to an agent*.** The three bodied duties produce a **draft that becomes a summary item the user answers or accepts** (`UDG-C11`'s four kinds) — the drafted clarifying question is an `open-question` item, the researched answer is presented **with** the intercepted question *for validation*, the grounding draft is presented with the grounding-request. **Nothing model-origin is forwarded**: `MC-12` → `UDR-71` ("Medium's own model output is never forwarded as free-text instruction") stops being a hypothetical the moment this call exists, and the user-origin record (`{itemId, sessionRef, actorGesture, at}`) rides every message that goes on. **No other duty changes.** Stop/run-control, all-stop, the interception *record*, the interjection, forwarding (corrections/comments/revision requests/rejections), context refresh and session seeding **stay model-free** — a forwarded correction, a refresh or a seed is the user's own words or a bounded template, and a model-authored instruction to an agent would breach `MC-12` for no gain in the brief. `MC-17`/`MC-34` are untouched: the call **directs nothing** and confers no authority; a draft at `fast` is as authoritative as one at `heavy` (`TIER-IS-COST`). **The duty table (`MC-27` → `UDR-81`, `UDG-C18`) updates in three rows** — each of the three now carries an `inputSet` declaration, a `call` side-effect class, `ModelTierUnavailable` in its refusal set, and a **prerequisite `D24`** on its toggle; the table's "no v1 body" column loses three entries and keeps D23/D22/an app's Stage.

---

### 16.6 The re-cut unit table — the provider door **splits in two**

**The provider door does not move as one unit.** It is two, for the reason the ruling itself gives: **the tier decision is pure and the call is not.** `MED-M9` (resolution) has no egress and no store and can property-test hard; `MED-M10` (the call + the three bodied duties) is the one unit that touches a host door, the egress bound and the refusal collapse. **New count: `MED-U1` + 10 code units** (`MED-M1..M8`, `MED-M9`, `MED-M10`), the parked slot `MED-M9` now filled.

| Unit | Repo | Kind | Scope | Depends | Closes | Cost (vs `CAT-M2` 109 / `CAT-M4` 91) |
| --- | --- | --- | --- | --- | --- | --- |
| **MED-M9** | `Provident Modules/Medium/` | **TDD** | **The catalog reader and the tier gate** — subscribe to `module:model-catalog.projection` (`quiet:true`, the 4-key payload), the `allowed`-scope schema guard, `tierDefaults.fast` resolution, precedence `override › catalog-default › (none)`, `gate(source)`, the `ultra` rule, `ModelTierUnavailable {no-provider-configured | tier-not-permitted}`, the `UDG-L18` absence arm, the **call record** shape (`tier`, `role`, `source`, `revision`, `digest`, `inputSet`, `truncated`) | MED-M1 | MC-15 (the record half), MC-34's reader half, `UDR-32/44` made non-vacuous | **≈50–80** (`≈0.5–0.7 × CAT-M2`) — pure, no I/O, the property layer lives here |
| **MED-M10** | `"` | **TDD** | **The provider call and the three model-backed duty bodies** — the declared-service egress call (`ctx.service`): no URL, no credential, no vault; the **refusal collapse** of the service-door family into the one `ModelTierUnavailable`; the **pre-egress schema sweep** + the declared input set + the cap/truncation; the **deterministic provider port** (`fake-deterministic`); the bodies of *draft-a-clarifying-question*, *answer-research*, *grounding-draft* — each producing a **draft item for the user**, never a forwarded instruction | MED-M9, MED-M2, MED-M6 (the duty records), MED-M4 (the `draft` toggle) | MC-15 **promoted** (→`UDR-73`), MC-12/UDR-71's application, MC-25/MC-4's model-backed arms, `UDR-57`'s module half | **≈110–140** (`≈1.0–1.2 × CAT-M2`) — the largest new unit, and the only one touching a host door |

**Unchanged units, with two small scope notes.** `MED-M4` keeps the anticipation **setting** (the toggles and their locks — three of them now unlocked); `MED-M6` keeps the model-free duty records and the grounding-**request**; **`MED-M8`** keeps the activity projection and the override. **No unit inverts** (§12.3's F-5 fix holds).

- **Critical path — the reader floats, the call lands on the chain.** `MED-U1 → M1 → M2 → M3 → M5 → M6 → {M7 ∥ MED-M10}`; **`MED-M9` floats** (its only dependency is `M1` — it needs no store and no item model), and `MED-M4` floats after `M3` (unchanged). **The provider door therefore sits off the serial chain as the reader and joins it at the end as the call**, gating only the three unlocked duty bodies. **Gates inside the path:** MQ-5 at M3; the run-control target declaration + the deferred suite-wide contract at M5; **`MED-M10`'s gate is `GAP-47` — and it is a *per-host* gate, so M10 lands against the deterministic provider + the refusal arm and is not blocked** (the `MED-M4`/`GAP-43` precedent, §12.3).
- **Blocked vs writable.** **Writable now (default arm):** M1, M2, M3, M4, M6, M7, M8, **M9**, and **M10 written to the refusal arm**. **Blocked:** **M5** alone (unchanged: the run-control target declaration, DMQ-6's dated clause, DMQ-7's all-stop rule, the suite-wide execution contract). **`GAP-43` blocks nothing** (M4 is written to the `UDG-L12` default); **`GAP-47` blocks the live hosted call, not the unit**.
- **Testing strategy, named.** **`fake-deterministic`** — the guide's own deterministic **test** provider at every tier (`UDG-M3` `:1169`; `UDG-M4` `:1205-1206`, "`fake-deterministic` satisfies the default in deterministic tests"). It is a **provider *kind* in the app's per-app registry**, not a module-shipped fake: `MED-M10`'s call port is **injected**, and the module's tests bind `fake-deterministic` through it. **No shipped Medium default resolves to it** — a default that fabricated a call would be a fabricated draft, so the production default stays the loopback local provider, and its absence is the refusal arm. The red set therefore needs **no egress, no credential, no provider and no network**; the adversarial gate attempts the bound's violations (input-set escape, cap exceedance, a triad-shaped payload, a non-loopback endpoint with no opt-in, a raw service-door refusal name leaking to a caller). **Blind-greens stay parked (no consumer)**, as `CAT-M1..M4`'s did.
- **Honest new total: `≈840–1200` tests over 10 code units** (680+50+110 → 980+80+140), **≈1.8–2.6×** the catalog's 458 — a doubling-and-a-half, still not an order of magnitude. `MED-U1` stays **one full prose pass** (+1 guide edit, +`GAP-47`, +the register amendments). **Fallback cut if the context budget binds (RCA-5, per unit only):** merge M6+M7 → 9 code units; **do not** merge M9+M10 (two surfaces: resolution vs egress).

---

### 16.7 The register and amendment delta

**MC rows that change** (37 → **37**; no new row):

| MC | Delta |
| --- | --- |
| **MC-15 → UDR-73** | **Promoted from a deferred wording to a v1 checkable** — part-parked deterministic: the input-set clause, the cap/truncation record, the pre-egress sweep and the hosted-opt-in refusal are all checkable; the "no unredacted window" half rides the declared input set |
| **MC-34** (`TIER-IS-COST`) | **Unchanged in substance, exercised** — `fast` is selected for cost-appropriateness and confers no authority; the correction to C14's rationale stands |
| **MC-17** (never changes authority) | **Unchanged** — the call directs nothing; the refusal set stays tier-invariant |
| **MC-1 / MC-14 → UDR-72** | **Unchanged, extended in application** — the boundary sweep is now also the **pre-egress** sweep |
| **MC-12 → UDR-71** | **Unchanged, now load-bearing** — "never forwarded as free-text instruction" binds a model output that exists |
| **MC-27 → UDR-81** | **Extended** — three duty rows gain an `inputSet`, a `call` side-effect class and the `D24` prerequisite; three "no v1 body" entries clear |
| **MC-5 → UDR-67** | **Extended** — three toggles' prerequisite lock clears; each remains a closed-set toggle, still never a resurrection |

**UDR rows that change** (**no new row; the register holds at 85**): **UDR-57 is amended — the one addition to the amended list, 15 → 16** — its claim already covers a module caller verbatim ("no module holds a value… no module reaches the vault directly"), and it gains **Medium as the first module caller and the declared-service door as the seam** plus the checkable *"a module declares no provider endpoint and no credential"*. **UDR-32 and UDR-44** are re-worded for the module's own call record and its home (`ctx.storage('medium')`, Medium's bounded session record). **UDR-28**'s catalog clause is confirmed to govern a **hosted `fast`** identically. **UDR-14** unchanged. **A dedicated row is not owed** — the SpecWriter may not duplicate an existing row (GW-PBT-R2); if the register would rather carry a dedicated row, it is **MC-38 → UDR-86** (`ACP-59`), same rules, one reserved id, and the count becomes 38 MC / 86 rows.

**Guide edits: 28 → 29.** Three moves, one of them a net addition:

1. **Item 9 changes in place (§4.3.2 `UDG-M12` + §4.7 `UDG-C9` catalog clause) — the tier/catalog staging note DROPS.** D24 exercises the clause in v1, so the note is not written; `UDG-M12` instead gains the **module-reader** sentence: *a suite module is a dependent that reads the same bus projection, declares no `requires.modules` edge and declares no endpoint or credential; absence degrades per `UDG-L18`.* (`UDG-M12` already carried the middleman-is-a-catalog-reader clause at `:1065-1069` — nothing to add there.)
2. **The read sentence staging STAYS** (§12.2 item 27 / M-4, `UDG-C9` `:1623`). D24 opens the middleman's **call**, not its **read**: v1's summary is still the app-published derived work-state event and Medium still reads nothing from the main model. `CMQ-3` is re-worded to *"stage the read sentence only"*.
3. **+1, new — §4.3.7 `UDG-M7`** (a section the 27/28-item list never touched): the checkable *"a sibling app reads the catalog from the bus"* widens to **"a sibling app **or a suite module**"**, and the DNS-pin paragraph gains the egress sentence: *a suite module's own model call is issued through the host's declared-service door — the endpoint and the credential are the app's operator record's, resolved by the host at egress after the approved-endpoint check and the DNS pin, injected as a host-set header; the module declares no provider endpoint, holds no value and reaches no vault.*

Items 22 (§6.2 register: 85 rows, **16** amendments, 21 net-new, `ACP-38..58`), 23 (§5 · **§7.1** · §7.2 · §7.3 · §7.4 · §8 — **+ `GAP-47`** in §7.4), 25 (§1.3 — `MED-M9`/`MED-M10` are v1, not deferred) change content with the count unchanged; items 24, 26 and the rest stand. **`MEDIUM-001`'s number must read 29** (G-2's rule: the row's number equals the final edit total).

**The `MEDIUM-001` row — the delta** (four sentences; the row is otherwise §11.7's, with F-1's `§4.2.8 item 2` + `§1.3` and `§4.3.7` now in the section list):

- "`AGPL-3.0-only (D1), local-first (D2), **no credentials**`" → "`…, **no credentials** (a module holds no value, `UDG-M14`)`".
- "**`v1 makes no model call and ships no surface`**" → "**`v1 makes one model call — its own, at the fast tier, through the host's declared-service door — and ships no surface of its own`**".
- **Insert the provider clause:** *"Medium is a **catalog reader** (`UDG-M12`): it subscribes to `module:model-catalog.projection` (`{schemaVersion, revision, digest, allowed}` — the bus payload; the nine-key `{origin, approvedAt, approvedBy, sourceRevision?, correlationId?}` answer is the `publicTools` read alias) and resolves `tierDefaults.fast` under `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` with the precedence `per-app operator override › catalog tierDefaults › ModelTierUnavailable`. Its endpoint and its credential are the host's (`UDG-M7`/`UDR-57`), injected as a host-set header at egress; the module declares no provider endpoint, holds no value and reaches no vault. The single caller-visible refusal is `ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}`, identical on GUI and MCP, the whole declared-service refusal family collapsed into it; never a cross-tier fallback (`UDR-14`). Every call leaves a call record naming `tier`, `role:'middleman'`, the effective mapping's `source`, the catalog `revision` and `digest` (`UDR-32`/`UDR-44`), held in Medium's own bounded session record. The egress bound (`UDR-73`) is a v1 checkable: the payload is the duty's declared input set under a declared cap, post-cap truncation recorded, swept before egress for the `UDG-C8` triad and secrets; no non-loopback endpoint resolves without the operator's recorded hosted opt-in. With no catalog entry, no opt-in or no host door it degrades per `UDG-C12`/`UDG-L18` and the model-dependent toggles lock again. The tier is a **cost** tier and confers no authority (`TIER-IS-COST`)."*
- "`27 changes`" → "`29 changes`"; the section parenthetical gains `§4.3.7`.

**`docs/pending.md`:** **D24 `MEDIUM-MODEL-CALL` is RULED, not parked** (the §12.1 row's instruction to file D24 as PARKED is superseded; the D23 residual and D22 stay parked). **`docs/defects.md` + `docs/HANDOFF.md`:** the landing files `GAP-43..46` **and** `GAP-47` (Round 12).

---

### 16.8 The remaining questions — §14's twelve, re-checked

| # | Status after D24 |
| --- | --- |
| **MQ-2** | **ANSWERED by this ruling** — the provider door **is** in v1; it splits into `MED-M9` (the reader/gate/record) and `MED-M10` (the call + the three bodied duties). The old "No — park D24" answer is withdrawn |
| **MQ-13** | **Became a v1 checkable; confirm as recommended** — the bound is `UDR-73` (§16.4), strengthened: the triad never leaves because Medium never holds it, plus the declared input set, the cap, the pre-egress sweep and the hosted-opt-in gate |
| **MQ-17** | **Changed again — must be re-asked:** the cut is now **10 code units + 1 prose unit** (`MED-M1..M10`), **≈840–1200 tests** (≈1.8–2.6× the catalog) |
| **MQ-18** | **Changes** — `MED-M1..M10`; D24 is **RULED**, so `pending.md` records a ruling rather than a parked row. *Trivial* |
| **CMQ-1** | **Stands, re-counted** — one prose unit, all at once; now **29** guide edits + 4 decision rows |
| **CMQ-3** | **Re-worded** — stage `UDG-C9`'s **read** sentence only; the tier/catalog clause is **live** |
| **MQ-1, MQ-3, MQ-4, MQ-5, CMQ-2, CMQ-4** | **Stand unchanged** (MQ-4 is sharper: the opt-in gate is enforced at egress, so D24 adds no dependency on `GAP-43`) |

**New questions the ruling raises — both prerequisites:**

| # | Question | Recommended answer | Leans on |
| --- | --- | --- | --- |
| **DMQ-11** | **The egress seam:** (a) the host's declared-service door — the only egress member either host admits, AI-free named — with `GAP-47`'s twin-host composition (`MED-F3-E`/`MED-F3-N`) as a **parallel deferred pair**, or (b) each hosting app supplies the provider call? | **(a)**, on the corpus: no host admits module egress otherwise (`MainHalfCtx` eleven keys, no `fetch`; `service` refuses a URL), and (b) delivers no call path, no Medium call record and no Medium egress bound at a cost repeated per adopter. **(c) the module's own egress is refused by the grammar.** And the module **ships to the refusal arm**: `MED-M10` lands against `fake-deterministic` + `ModelTierUnavailable {no-provider-configured}`; the live hosted call waits on `GAP-47` | `UDG-M14` `:1302-1306`; `UDG-M7` `:1252-1277`; `UDR-57`; module-contract `:346-382`; `services.ts:72-118`; `service-lifecycle.ts:636-646`; `service-door.ts:238-247, 536-599, 801-828`; `GAP-37/38` |
| **DMQ-12** | **The call record's home:** Medium's own bounded session record, the §4.2.3 ring, or the app's audit ring? | **Medium's own bounded session record** in `ctx.storage('medium')`, keyed by `sessionRef` — the home the activity record, the anticipation audit (`CMQ-2`, §14.1) and the user-origin record already have. The ring is closed at "exactly one more" and a call is not an operator-settings change; the app's ring is the app's | `UDG-L13` `:772-797`; `UDR-32/44`; `UDR-80`; §14.1 |

**Answers that are NOT questions** (settled by the guide, recorded so nobody re-asks): **the hosted-`fast` opt-in** — a *local* `fast` needs no opt-in, a *hosted* `fast` needs the operator's recorded opt-in (`UDG-M4` `:1203-1204` + `UDG-C9` `:1637-1638`); **the testing provider** — `fake-deterministic` (`UDG-M3` `:1169`, `UDG-M4` `:1205-1206`); **whether a drafted string may be forwarded** — no (`MC-12` → `UDR-71`).

**Prerequisites, final: 13 — `MQ-1, 3, 4, 5, 13, 17, 18` · `CMQ-1, 2, 3, 4` · `DMQ-11, 12`.** Answerable later: `DMQ-9, DMQ-10` and the four confirmations `MQ-11, 12, 15, 16`. **Nothing else is owed.**

**Explicitly not enacted by this section:** anything at all. Not `MEDIUM-001`, `APPROVAL-SCOPE-ARTIFACT`, `TIER-IS-COST`, the `D4-CARVEOUT-SCOPE` item-2 replacement, any of the 29 guide edits, `docs/specs/medium.md`, `UDG-C19`, `UDR-65..85`, the 16 amendments, the 85 tally, `S4 → LANDED`, the D20/D21/D23/D24 rows, `GAP-43..47`, Round 12, the overview/matrix/README edits, **any `MED-` code unit or test, any per-app amendment, any host-corpus change.** Gate 1 closes on the 13 answers + the go-ahead; **gate 2 is `MED-U1` only**, and `MED-M1` is not delegable until `docs/specs/medium.md` exists and the read-only reviewer loop returns **EMPTY**.

*End of §16.*

---

## 17. Delta change analysis — D24 opened: the fast-tier model in v1 (2026-12-29)

- **Step:** gate 1, re-run — **step 3 (change analysis)** over `docs/specs/medium-review.md` §13–§16 (`MEDIUM-REVIEW-001`). Read-only; **nothing in this section is enacted.**
- **Verdict of this delta: PROCEED-WITH-RESHAPES** — reconciles with §16's step-2 verdict of the same name (validity NOT VALID AS STATED ∥ critique REWORK → architecture PROCEED-WITH-RESHAPES → change analysis PROCEED-WITH-RESHAPES).
- **Verified by direct read this pass:** guide `:944-960`, `:994-1081`, `:1160-1240`, `:1240-1310`, `:1594-1693`, `:1845-1890`, `:1910-1975`, `:2032-2037`; `docs/decisions.md` (whole); `docs/pending.md` (whole); `docs/defects.md` `:821-902`; `docs/HANDOFF.md` `:267-285`; `docs/next-steps.md` `:536-565`; `docs/architecture-overview.md` `:153`, `:335-342`; `docs/integration-matrix.md` `:239`; `Provident Modules/README.md` `:14`; `Provident Modules/provident-model-catalog/{package.json,src/projection.ts,src/manifest.ts}`; **`../Provident-Electron` `src/shared/module-contract.ts:126-206,340-382`, `src/main/modules/{services.service-lifecycle,service-config}.ts`**; **`../Provident-Node` `src/host/modules/{ctx,service-door,manifest}.ts`**.
- **Not verified / limits:** no test run, no build (read-only) — the catalog's **458** is taken from the guide's own §6.4 note (`:1971`); I confirmed only **21** test files and **eleven** export keys in `package.json`. `../Runestone` (repo), `../Emerald`, `../Horoscope` were not opened; every Runestone fact is `docs/specs/runestone.md` + the §6/§11 read carried forward.

**Verdict, in one paragraph.** The D24 delta **holds and costs what §16 says it costs.** The seam is the right one on the corpus — `MainHalfCtx` enumerates **eleven** keys on both hosts with no `fetch`/socket member (Electron `module-contract.ts:346-382`; Node `ctx.ts:25-37`), and the only egress member is `ctx.service`, whose request type **has no URL position** (`module-contract.ts:130-136`) and whose door already holds the header-injection half (`service-lifecycle.ts:638-646`) — so S-12 is not a preference, it is the grammar. The catalog read is exactly as §16.3 states it: the shipped bus projection is the **four-key** `{schemaVersion, revision, digest, allowed}` (`projection.ts:71-77`, built at `:236-245`), the **nine-key** answer is the `publicTools` `read` alias (`CatalogReadAnswer`, `:59-69`), and the guide's own UDG-M12 clause (`:1055-1056`) states the same four keys — **the claim is right against both the guide and the package**. The arithmetic closes: the two new brackets sum the eight existing ones to **exactly 840–1200** (680+50+110 / 980+80+140), 1.83–2.62× the catalog's 458, and the register holds at **85** rows with **16** amendments. What blocks a clean paste is again **prose, not structure**: six defects (F-8..F-13 below) — the go-ahead's decision-row blast radius omits **three existing rows that go stale** in the same pass, the promoted egress row as worded is *weaker* than the architecture it promotes, the refusal collapse is not enumerated against the shipped family, one new checkable is **false against today's grammar**, and two locators/ratios are off. **Gate 1 is ready to close on the 13 answers + the go-ahead**, provided F-8..F-13 are fixed inside `MED-U1`.

---

### 17.1 §16's numbers, verified

| Claim in §16 | Verified | Note |
| --- | --- | --- |
| test bracket ≈840–1200 | **exact** | 8-unit sum 60+110+100+90+80+110+60+70 = **680**, 90+150+140+130+120+150+100+100 = **980** (§12.3 `:1179-1187`); + M9 50–80 + M10 110–140 = **840–1200**. 840/458 = 1.83, 1200/458 = 2.62 → "≈1.8–2.6×" ✓ |
| **10 code units**, M9/M10 split | **correct** | M1..M8 + M9 + M10 = 10; the parked slot `MED-M9` (was "the provider door, parked", §12.3 `:1187`; §6.2 `:603`) is filled, M10 is new. The split reason holds (resolution is pure/store-free, the call touches the door). One consequence to write down: **MC-15 → UDR-73 is one register row whose halves land in two units** (record half M9 / egress half M10) — its `home` must name both or gate 8's one-to-one check reads a split row as drift (GW-PBT-R2) |
| **guide edits 28 → 29** | **correct**; both moves named | **Added item (the 29th):** a new **§4.3.7 UDG-M7** item — a section the 24/27/28-item list never touched (the §12.2 table has no §4.3.7 row; item 10 is UDG-M6 at §4.3.6). **Dropped staging note:** *inside* item 9 — the tier/catalog staging note **drops** (D24 exercises the clause in v1) and UDG-M12 instead gains the module-reader sentence. Item 9 keeps its slot, so 28 + 1 = **29** closes; the `UDG-C9` **read**-sentence staging (item 27 / M-4, `:1623`) **stays** ✓ (the read *is* the app-published event; CMQ-3 re-worded to "read sentence only") |
| register **85 rows / 16 amendments** | **correct** | UDR-57 joins → 15 → **16**; the guide today has exactly **64** `UDR-` rows, highest **UDR-64** (`:1886`), highest `ACP-` **ACP-37** (`:1912`), tally **52/3/9** at `:1959-1963`; `UDR-65..85` = 21 ids, `ACP-38..ACP-58` = 21 ids ✓ one-to-one at `:1912-1913`. UDR-57's verbatim claim ("**no module holds a value** … no module reaches the vault directly", `:1879`) already covers a module caller — the amendment adds Medium as the first, not a new rule |
| **GAP-47** | **correct** | highest *filed* GAP is **42** (`defects.md:892`); **no GAP-43..47 exists anywhere** in `defects.md`/`HANDOFF.md` (grep 0) — 43..46 are the landing's own proposals, so **47 is the next free number after 43–46 are filed**, as stated |
| **Round 12** | **correct** | last is **Round 11** (`HANDOFF.md:267`) |
| **13 prerequisites** | **correct** | MQ-1, 3, 4, 5, 13, 17, 18 (7) · CMQ-1..4 (4) · DMQ-11, 12 (2) = **13**; MQ-2 is answered by the ruling (§16.8), so §14's 12 − 1 + 2 = 13 closes |

**Where §16 is wrong (fix in `MED-U1`; **F-8..F-13**, continuing §11/§12's F-1..F-7):**

- **F-8 (blast radius under-stated).** §16.7 gives `MEDIUM-001`'s four sentences correctly, but names **no existing decision row** — and three go stale the moment `MED-U1` lands: **(a) `MODEL-CATALOG-001`** (`:53`) — "**no sibling reads the store**" **stays true** (Medium reads the bus projection; UDG-M7's checkable at `:1276-1277` already forbids reading another module's `ctx.storage`), but "**first consumer Runestone**" **does not**: Medium is the first *module* reader, Runestone the first *app* consumer; **(b) `MEDIUM-MODULE`** (`:50`) — "the Medium module has **no spec unit opened yet**" flips, and its clause "the catalog stays a **named reader** of the middleman's `tierDefault: fast`" describes a one-way naming relationship that D24 makes two-way; **(c) `PROVIDENT-MODULES-HOME`** (`:49`) — "First occupant … future: `provident-hostconfig/` …" should gain the second occupant and the fact it is the first model-calling module (its "no credentials in any module (the host resolves `host:operator/<alias>`)" rule already covers the egress). **`PROVIDENT-WEBHOST-0.1.2-PUBLICATION` needs no touch** — its pin, the shared grammar and the convergent `host:operator/<alias>` spelling are unchanged by a module caller.
- **F-9 (the promoted row is weaker than the architecture).** MC-15's candidate reads *"C8-protected material never leaves the machine through the middleman **without** the operator's recorded hosted opt-in"* (`:360`) — the opt-in as a *release permission* for the triad. §16.4 promotes something strictly stronger: Medium **never holds** the triad (the boundary sweep, MC-1/MC-14 → UDR-72), the opt-in gates only the **endpoint**, and the payload is the declared input set. As drafted, the register would carry the weaker claim. Write UDR-73 to the absolute.
- **F-10 (incomplete refusal collapse).** §16.2 enumerates seven `service-*` names; the shipped Electron door also answers **`service-malformed`**, **`service-method-refused`**, **`service-path-refused`** (`services.ts:76-84`) and `service-aborted` (`:75`) at the module caller. The spec must state the treatment of the three authoring faults (recommend: they are the module's own bugs, refused with the same `no-provider-configured` name, never a distinct caller-visible name) — gate 8's grep will find them otherwise.
- **F-11 (one new checkable is false today).** "**a module declares no provider endpoint** and no credential" is unachievable as worded: Electron's manifest *does* declare the service endpoint (`service-config.ts:205`, `override?.endpoint ?? declaration.endpoint`) with a field-wise operator override (`:24-28`, `provident-services.json`) — which is exactly GAP-47(b). Correct form: *a module declares no credential (a name at most) and no operator-approved endpoint; the effective endpoint and auth are the app's per-app operator service record, applied by the host at egress.* The new UDG-M7 sentence needs the same correction.
- **F-12 (two slips in §16.6).** The critical path omits **`MED-M8`**: after §12.3's F-5 fix M8 depends on M2+M5, so it floats off the longest chain alongside M4 — there are **three** floaters (M4, M8, M9), not two; name them or M8's placement reads as an error. And M10's cost ratio: 140/109 = **1.28**, so "≈1.0–1.2 × `CAT-M2`" should read **≈1.0–1.3 ×**.
- **F-13 (wording + stale locators).** §16.1's "**three existing** rows become non-vacuous" is **two** existing guide rows (UDR-32 `:1854`, UDR-44 `:1866`) plus the **proposed** UDR-73 promoted out of a deferred wording. The `MEDIUM-001` provider clause calls the read alias "the nine-key `{origin, approvedAt, approvedBy, sourceRevision?, correlationId?}` answer" — five names for a nine-key object; name it (`CatalogReadAnswer`: the four bus keys **plus** those five). And two trackers are already stale: the §SPECULATIVE / IN GATE listing (`decisions.md:63-88`) still reads "guide edits **28**", "**12** owed", "8 code units", "**no model call**" — it must be **updated** in the landing pass, not merely retired; `docs/next-steps.md`'s Medium OPEN row is at **`:543`**, not §12.1's `:539`.

---

### 17.2 The delta change inventory — what landing touches *because of D24*

| File | D24 delta | Gate |
| --- | --- | --- |
| `docs/specs/medium.md` **(NEW)** | a **catalog-read / provider section**: Medium as catalog reader (`module:model-catalog.projection`, `quiet:true`, the **4-key** payload, **no `requires.modules` edge**, UDG-L18 absence arm), `tierDefault: fast` + `tierFloor: fast` in its own tool catalog, precedence `override › catalog-default › (none)`, `gate(source)`, the `ultra` rule, no cross-tier fallback; the **call record** (`tier`, `role:'middleman'`, `source`, `revision`, `digest`, `inputSet`, `truncated`, `sessionRef`, `at`) in Medium's own bounded session record; the **egress bound** as a v1 checkable (declared input set, per-call cap + recorded truncation, pre-egress triad/secret sweep, hosted-opt-in gate, zero provider requests without it); the **duty table** with three rows gaining `inputSet` + a `call` side-effect class + `ModelTierUnavailable` in the refusal set + the `D24` prerequisite, and three "no v1 body" entries clearing; the **DMQ-3 toggle locks clearing** for those three; register rows **MC-15 → UDR-73 promoted**, UDR-32/UDR-44 re-worded + re-homed, **UDR-57 amended** (16th); §7 gains **GAP-47** and the twin host units; the `MED-` unit rows now read **10 code units** (`MED-M9`, `MED-M10` v1, not deferred) | **MED-U1** |
| `docs/specs/unified-design-guide.md` | **29 edits, not 28**: item **9** in place — UDG-M12 gains the **module-reader** sentence, the tier/catalog staging note drops; item **27/M-4** keeps the `UDG-C9` `:1623` read-sentence staging; **new item 3/29 — §4.3.7 UDG-M7**: its checkable widens to "a sibling app **or a suite module**" (`:1276-1277`) and the DNS-pin paragraph (`:1269-1272`) gains the egress sentence (re-word per **F-11**); items 22 (85 rows / **16** amendments / `ACP-38..58`), 23 (+`GAP-47` in §7.4) and 25 (§1.3 — M9/M10 are v1) change content, count unchanged; `MEDIUM-001` reads **29** | **MED-U1** |
| `docs/decisions.md` | `MEDIUM-001`'s **four sentences confirmed** (D1/D2/"no credentials" + UDG-M14; "one model call … ships no surface of its own"; the provider clause; `27 → 29`) + F-13's alias naming; **new/rewritten set: 4 rows** (`MEDIUM-001`, `APPROVAL-SCOPE-ARTIFACT`, `TIER-IS-COST`, the `D4-CARVEOUT-SCOPE` item-2 replacement) **+ F-8's three existing-row one-clause touches** (`MODEL-CATALOG-001`, `MEDIUM-MODULE`, `PROVIDENT-MODULES-HOME`); the §SPECULATIVE listing (`:63-88`) updated to 13 owed / 29 edits / M9+M10 | **MED-U1** |
| `docs/pending.md` | **D24 `MEDIUM-MODEL-CALL` is RULED — not a parked row** (this corrects §12.1's instruction to file it PARKED; §12's own recommendation was to keep D20/21/23 as RULED rows in the DEFERRED table, and D24 joins them — the substance lives in `MEDIUM-001`). **D22 and the D23 residual stay PARKED**; D18 `:87` / D19 `:88` untouched (last D-number is **D19**, so D20..D24 are free); **S4 `:47` → LANDED** and its text corrected (it still says "no model call") | **MED-U1** |
| `docs/defects.md` + `docs/HANDOFF.md` | **GAP-43..46 as proposed + GAP-47 (D24)** — the door, not the vault (a: `text/plain` forced on any body; b: manifest endpoint vs the operator-approved allowlist; c: no host composes a tier→model call); **Round 12** (`:267` is Round 11); owners **twin units `MED-F3-E` / `MED-F3-N`** (naming free — the `MED-F*` line is empty past `MED-F1`/`MED-F2`, §12.1) | **MED-U1** |
| Per-app contracts (**`MED-U2`, deferred**) | **The `CAT-A-R1a`/`CAT-A-R1b` relationship does not change** — their scope (Runestone's alias mapping; credential resolution + refusals) is untouched, and Medium adds **no** per-app obligation (it is a module reader of the same projection, not a second declaration). What is owed later: `runestone.md` §4.1.1's "**It is the first consumer**" → *first **app** consumer* (Medium the first module reader), plus §4.5.3's middleman clause re-homed to the module while its `full` floor (`:655-657`) stands; the `home` columns of the catalog rows (UDR-40/44/46/57/64) gain the module as a third home | **MED-U2** |
| `docs/architecture-overview.md` | §4.3 (`:153`) **PLANNED row for `@auspicion/provident-medium`** beside the catalog, carrying the catalog-read edge; §6.7 (`:339-342`) occupant line (`"no spec unit opened yet"` → spec + decision); the catalog row's "Runestone is the first consumer" gets the same F-8(a) one-clause touch | **MED-U1** |
| `docs/integration-matrix.md` §5 (`:239`) | the shared-module note: a module is not an app; v1 ships no surface; the new **`model-catalog` → `Medium`** read edge (a module-to-module bus edge, the suite's first) + the same "first consumer" qualification; cite `UDG-L17`, never re-enumerate | **MED-U1** |
| `Provident Modules/README.md` (`:14`) | the `Medium/` row: **no spec unit opened yet** removed, package name reconciled `@auspicion/medium` → **`@auspicion/provident-medium`** (CMQ-4), + the reader/call clause and the `MED-` unit list | **MED-U1** |
| `docs/next-steps.md` | **Pass 83** record (last is **Pass 82**, `:225`); the Medium OPEN row (`:543`, not `:539`) → the D24 shape (10 code units, 840–1200, 29 edits, 85/16, 13 owed); a `MED-U1` DONE row in the **7-column** shape (`Unit · Red · Green · Adversarial · Blind-greens · Doc-review · Trio`), `n/a (prose unit)` where the columns do not apply | **MED-U1** |

---

### 17.3 Risks — what matters now

1. **The second occupant is also the first model call.** A second package in one `modulesDir` is still unproven (§12.5 #2), and D24 adds the suite's **first module-originated provider call** through `ctx.service`. Electron's door forces `content-type: text/plain` on any body (`service-lifecycle.ts:637`) and has no pin (GAP-37(d)) and no seal path (GAP-37(a)); Node admits `application/json` and pins (`service-door.ts:238-247, 536`). **Slips:** the *live hosted* call only — `MED-M10` lands against `fake-deterministic` + the refusal arm, so the red set proves the seam's shape, not the wire.
2. **GAP-47 blocks the wire, not the unit.** The promotion of UDR-73 to a v1 checkable is honest *because* the bound is provable with no egress: the input set, the cap, the sweep and the zero-request refusal are all pure. **Slips:** if the spec writes the egress checkable against a real endpoint, M10 becomes unbuildable and gate 8 finds an unimplementable row (the §12.5 #6 failure mode, re-entered).
3. **The hosted-`fast` opt-in lives at egress, and Medium never reads it.** `tierFloor` defaults to `fast` and an absent `tierCeiling` resolves to `ultra` (UDG-M1 `:998-1002`), so `fast` sits inside the bounds by default and the module only ever sees one refusal — **D24 opens no dependency on GAP-43**, and M4 stays written to the UDG-L12 default. **The risk is the operator's:** an app with an opt-in and no `fast` mapping gets `no-provider-configured` with no caller-visible cause (anti-oracle by design, UDR-46) — the cause belongs in the host audit and the secure-window settings pane, and the spec must say so or the setting is undebuggable.
4. **The call record's home, and CMQ-2's third answer.** `ctx.storage('medium')` keyed by `sessionRef` — the same home as the activity record (UDR-80), the user-origin record (UDR-71) and the anticipation audit. The ring is closed at "exactly one more" (`:779-782`); an **override write** still owes its app-ring record (UDR-44), a **call** does not. If CMQ-2 flips to the ring, the UDG-L13 amendment lands in the same `MED-U1` — and the call record must stay out of it (DMQ-12). **Slips:** a spec that says "audited in the ring" for both.
5. **UDR-57 gains its first module to test.** Its home today is the host (`CAT-F-E1a`/`CAT-F-N1`) + the consuming app (`CAT-A-R1b`, `:1879`); Medium is the first *module* that would want a credential, so "attempt a module-originated direct vault read" stops being hypothetical. The amendment is a real change of *status* (as UDR-32/44's are), not of content.
6. **"Middleman never changes authority" against a model that now produces text.** The boundary is one sentence and must be written as a **checkable**, not a promise: the drafted clarifying question, the researched answer and the grounding draft become **items the user answers or accepts** (UDG-C11's four kinds); **nothing model-origin is forwarded** — MC-12 → UDR-71 ("never forwarded as free-text instruction") and the user-origin record on every Medium-origin message. A draft at `fast` is as authoritative as one at `heavy` (`TIER-IS-COST`); stop/run-control, all-stop, interception, interjection, forwarding, refresh and seeding **stay model-free**.

---

### 17.4 The go-ahead's blast radius — and the close-out checklist

**The go-ahead authorizes** gate 2 — **one prose unit, `MED-U1`**: `docs/specs/medium.md` (the ruled shape **with** the D24 catalog-read/provider section, the call record, the egress bound, the three newly-bodied duties, the cleared toggle locks); the **29** guide edits (§17.1); **four** drafted/rewritten decision rows **plus F-8's three existing-row touches**; the trackers (`pending.md` S4 → LANDED + D24 **RULED** + D22/D23-residual parked; `defects.md` **GAP-43..47**; `HANDOFF.md` **Round 12**; `architecture-overview.md` §4.3 + §6.7; `integration-matrix.md` §5; `Provident Modules/README.md`; `next-steps.md` **Pass 83** + the OPEN row + the 7-column DONE row); the `MED-` unit rows naming **10** v1 code units; the §SPECULATIVE / IN GATE listing updated and retired.
**It does not authorize:** any `MED-` **code** unit (`MED-M1` is delegable only once `docs/specs/medium.md` exists **and** the read-only reviewer loop returns **EMPTY**); **no** per-app contract amendment (`MED-U2`); **no** host-corpus change — **`MED-F3-E` / `MED-F3-N` are their own host units**; no `MED-M9`/`MED-M10` code; no `MED-M5`.

**Checklist to open gate 2 (all true):** 1. the **13** answers recorded here (`MQ-1, 3, 4, 5, 13, 17, 18 · CMQ-1..4 · DMQ-11, 12`) — **CMQ-2 to the re-posed form**; 2. **F-1..F-13** fixed in the paste-ready blocks (incl. UDR-73's absolute wording, the collapse list, the endpoint clause, M8's floater status); 3. the **29-item** guide list as **one numbered list** (`MEDIUM-001`'s number = the total); 4. the reserve fixed (`UDR-65..85`, `ACP-38..58`, **16** amendments, UDR-68's re-purposing, no new row); 5. the per-app split decided (`MED-U2` carries every app edit); 6. the trackers ready (`pending.md` S4 records the ruling; `decisions.md`'s listing at `:63-88` updated, not merely retired; `next-steps.md` OPEN row at `:543`); 7. the go-ahead recorded, with gate 2's entry condition stated.

---

### 17.5 What changed since §12 — the trackers' Pass 83 record

1. **D24 is ruled, and the v1 cut grows: 8 → 10 code units** (`MED-M1..M10`, the parked `MED-M9` filled, `MED-M10` new), **≈680–980 → ≈840–1200 tests** (exact sum verified; **≈1.8–2.6×** the catalog's 458) — a doubling-and-a-half, not an order of magnitude; `MED-M9` floats off the chain (dep M1 only) and the call joins it at the end, gating only three duty bodies.
2. **The seam is the host's declared-service door (`ctx.service`)** — the only egress member either host admits (11-key `MainHalfCtx`, no URL position on the request) — with the **catalog** choosing *which* model and the **host** holding *where* and *with what*; **`GAP-47`** opens for the door (twin units **`MED-F3-E`/`MED-F3-N`**), blocking the **live** hosted call, not the landing.
3. **The guide edits: 28 → 29** — item 9 changes in place (the tier/catalog staging note drops, UDG-M12 gains the module-reader sentence), the `UDG-C9` read-sentence staging **stays**, and **one item is added** (§4.3.7 `UDG-M7`).
4. **The register holds at 85 rows, amendments 15 → 16 (UDR-57)** — **MC-15 → UDR-73 is promoted from a deferred wording to a v1 checkable**; UDR-32/UDR-44 re-worded and re-homed; **UDR-14 unchanged, no cross-tier fallback**; no new row, `ACP-38..58` stand.
5. **Three duties get bodies and three toggle locks clear** (draft-a-clarifying-question, answer-research, grounding-draft), while **D23, D22, an app's Stage page and GAP-33 stay locked**; **`pending.md` records D24 as RULED, not parked** (§12.1's instruction corrected), **GAP-43..47 + Round 12**, and the prerequisites settle at **13**.

*End of §17. Gate 1 closes on the 13 answers + the go-ahead. Nothing in this section is enacted.*

---

## 18. User rulings on the 13 prerequisites (2026-12-29)

**Answered as recommended (9):** **MQ-1** (one `Medium` per app instance) · **MQ-4** (host-composed
effective AI policy `{level, approvalRequired, debugViewOn}` + one AI-free read door, GAP-43) ·
**MQ-5** (app-published `sessionRef` + wrap gesture; gates `MED-M3`) · **MQ-17** (the v1 cut:
`MED-U1` + **10** code units) · **MQ-18** (D24 recorded RULED; `MED-M1..M10`) · **CMQ-1** (one prose
unit at once: 29 guide edits + 4 decision rows) · **CMQ-2** (the anticipation audit goes to the
**§4.2.3 ring as a fourth record type**, amending UDG-L13) · **CMQ-3** (stage the UDG-C9 **read**
sentence only; the tier/catalog clause is live) · **DMQ-12** (the call record lives in **Medium's
own bounded session record**, not the ring, not the app's ring).

**Ruled otherwise / parked:**

> **MQ-3 —** Module owns the settings pane, the main presentation pane, and the stage. If the
> module has no surface for adding to the context menu, file as gap

*Effect:* the app-declares-the-node ruling of §11.3 S-2/S-9 is **superseded for three surfaces** —
the **settings pane** (the DMQ-1 secure-window module settings pane), the **main presentation
pane**, and the **stage** are **declared by the module** itself (its host-shaped manifest
surfaces), not by the consuming app. The **context-menu append** stays out: if no module surface
exists for it, **file a gap**. Delta analysis owed (§19).

> **CMQ-4 —** park the publish

*Effect:* the package name stands as **`@auspicion/provident-medium`** (the CMQ-4 recommendation),
but the **npm publication is parked** — no `publishConfig: {access: public}` field, no publication
unit, no registry release in the v1 landing (the catalog's `PROVIDENT-WEBHOST-…`-style
publication-row precedent is **not** followed for Medium until a later decision). The package
lives in `Provident Modules/Medium/` as a source package.

> **MQ-13 —** elaborate
> **DMQ-11 —** elaborate

Both are elaborated in the reply; they stay open (not recorded as answered here).

---

## 19. Delta architecture review — MQ-3 (module-owned pane + stage) and CMQ-4 (park the publish) (2026-12-29)

- **Step:** gate 1, re-run — **step 2 (architecture)** over §18's two folded rulings. Read-only; **nothing in this section is enacted.**
- **Verdict of this delta: PROCEED-WITH-RESHAPES.**
- **Verified by direct read this pass — BOTH host corpora were readable** (the §11/§12 limitation no longer applies): `Provident-Electron` `src/shared/types.ts:549-702`, `src/shared/registry/index.ts:170-235`, `src/renderer/renderer.ts:505-549, 5868-5869, 7657-7800`, `src/shared/tiles.ts:15-41, 124-126, 216-222`, `src/shared/module-contract.ts:346-382`, `src/main/mcp-server.ts:404, 659-681`; `Provident-Node` `src/host/modules/manifest.ts:109-169, 191-192, 1823-2090, 2196-2199`, `src/host/modules/ctx.ts:25-37`, `src/modules/common/foundation-admission.ts:277-296, 446-457`; guide §1.1 `:126-127`, §4.2.3 `UDG-L9` `:717-752`, §4.2.8 `UDG-L17` `:946-987`, §4.4 `UDG-C2` `:1384-1392` / `UDG-C7` `:1454-1463`, §4.7 `UDG-C8..C14` `:1608-1726`, §5 `:1734-1776`, §6.2 `UDR-31..37` `:1853-1859`, §6.4 `:1959-1963`; `docs/decisions.md` (whole); `docs/defects.md` (`GAP-33`, `GAP-41`, `GAP-42`); `Provident Modules/provident-model-catalog/{package.json, src/manifest.ts:340-407}`; `Provident Modules/README.md`; `runestone.md` RSC-10 `:911`; `emerald.md` §4.6 `:640-648, :1217-1223`.
- **One carried-unverified item is discharged.** §7.8's *"whether a module-declared pane admitted by `ModuleCapabilities.panes` in fact paints absent a `tiles` tree naming it"* — **it paints**: `composePaneTemplates` contributes the host template into the pane's own declared zone (`renderer.ts:7798`), no tile tree required. MQ-3's one reopen is closed.

### 19.1 Verdict

**PROCEED-WITH-RESHAPES.** MQ-3 is *satisfiable on the corpus, on one host of two*: `Provident-Electron` admits a module-declared pane (`capabilities.panes[]`) and a module-declared stage (`capabilities.templates[]` with a `stage` action name) and paints both without the app naming them (`types.ts:623-677`; `renderer.ts:7657-7800`; `renderer.ts:506-545`), while `Provident-Node` admits `panes`/`zones`/`templates` **only as boolean flags with no declaration slot** (`manifest.ts:136-153`, `:495-504`), its declarations living under a closed foundation artifact set (`foundation-admission.ts:446-457`) — so **GAP-44 stops being a SHOULD and becomes the hard prerequisite for the Node half**, and the Node manifest must declare **none** of those flags. Three reshapes are forced and none needs a new user ruling: (i) Medium must **not** declare `tiles` (the last loaded module declaring tiles replaces the app's whole layout, `types.ts:612-617`, `tiles.ts:124-126`) nor `zones`; (ii) the **stage half on Electron additionally depends on GAP-42** — a template's `stage` must resolve in the realm's action table (`renderer.ts:524`) and the `ctx.action` door the host's own guide documents is absent from the 11-key `MainHalfCtx` (`module-contract.ts:346-382`); (iii) the **settings pane is already the corpus position** (§13.1, `UDG-L9` `:717-720` — a module-contributed `capabilities.settings[]` on Electron, the `settings` capability on Node, which the catalog already declares at `manifest.ts:400`) and needs **no gap and no gap-closure**. The context-menu append has **no module surface in either grammar** → **GAP-48** (below), a v1 non-blocker. CMQ-4 costs nothing structural — it removes one `package.json` field from `MED-M1` and re-words one clause. **The guide edit count stays 29**; the register holds at **85 rows / 16 amendments**.

### 19.2 What the module now declares — and what each host does with it

**Answer to the standing question, in one line each:** *Electron* — yes, a module declares its own pane and its own stage template and the host paints them, **without the app naming them**; *Node* — **no**, not today.

| Surface | Electron (module-declared) | Host behaviour | Node |
| --- | --- | --- | --- |
| **Settings pane** (the DMQ-1 secure-window section: the anticipation toggles, the close-out mode, the guardrail config) | `capabilities.settings[]` — `{id, label}` (`UDG-L9` `:717-720`; catalog precedent `manifest.ts:342-344`) | painted as the operator settings section `settings-medium-<id>` / `settings-section-medium-<id>`; one setting refusal `settings-malformed` | **`settings`** — already admitted and already used by the catalog (`manifest.ts:400`) — **available today, no gap** |
| **Main presentation pane** (the running summary's four item kinds + the activity items) | `capabilities.panes[]`: `paneId`, `zone?`, `width?`, `height?`, `order?`, `head`, `body`, `constraints?`, `listeners?` (`types.ts:651-677`) | the host composes the container/head/body/resize template under derived ids and contributes it with `runtime.contribute([{parent: pane.zone, nodes}])` (`renderer.ts:7663-7679, 7798`); `head`/`body` are node ids **the module's own contribution mints** (`types.ts:668-671`). A pane whose `zone` is outside `DECLARED_ZONE_IDS` (`top|bottom|left|right`, `view-shape.ts:286`) ∪ loaded carriers' zones is **dropped silently, logged `pane-zone-undeclared`, and the module still installs** (`registry/index.ts:214-232`; `main.ts:1100`) | **no declaration slot** — `panes` is a boolean flag only (`manifest.ts:144-146`, `:495-504`) |
| **Stage** (the deep-review page) | `capabilities.templates[]`: `label`, `target`, `key`, `constraint?`, `listener?`, **`stage`** — "an action the realm publishes; **a name and never a body**" (`types.ts:623-644`); a **zone-less pane is the stage pane** (`types.ts:655-657`) | the `stage` name is resolved **once at composition** in the realm's action table; a miss refuses `template-stage-unresolved`, a non-page answer `template-stage-not-a-page`, and the template drops while the key stands (`renderer.ts:506-545`) | **no declaration slot, and no stage/page notion at all** (Node templates are `{id, layout: JsonValue}`, `manifest.ts:1969-1986`) |

**The layout-authority question, answered from the corpus, not guessed.** *The app does not name the pane and does not have to allow it.* The pane declaration domain is **separate** from the tile tree: a pane is judged against the foundation's four zones plus carriers' own zones (`registry/index.ts:175-179`) — **not** against the app's tree. The one thing the app *does* hold is the **tile tree**, and `capabilities.tiles` is *"the ONE layout authority the host paints from"* (`types.ts:612-617`), with the **last loaded module in census order that declares tiles winning** (`tiles.ts:124-126`). **Ruling (corpus-forced): Medium declares `panes[]` + `templates[]` and MUST NOT declare `tiles` or `zones`** — a `tiles`-declaring module would silently replace the hosting app's layout and re-open V-9's ground (iii); a `zones`-declaring module would need a `size` (`types.ts:403-417`) and add a zone the app's tree does not name. With `panes` + `templates` only, the app's tree and census are untouched. **Flagged, not decided:** whether a pane naming one of the foundation's four paints when the app's authored forest has no node for it — **not verified in the code**; it is the first thing `MED-M1`'s red set must prove.

**What changes in §11.3 S-2 / S-9.** §6.2 S-2's ruling ("the app declares the node; Medium ships no surface in v1") is **superseded for three surfaces**; its three grounds are corrected, not merely overturned — ground (i) **misread the tile-tree refusal** (`types.ts:612-617`/`tiles.ts:216-222` is about *tiles*, not panes; the pane failure is a logged drop), ground (ii) `UDG-C2`'s "a node id the app's layout declares" **is amended** (item 11), ground (iii) stands and is answered by the MUST-NOT on `tiles`. **S-9's parity table flips two rows and gains one:** *Pane* — node **module-declared**; *Stage* — **module-declared** (no longer "deferred with the app's declared stage page"), *Settings pane* — **new row**, module-declared, **GUI-only carve-out** (`UDG-L17` item 1 gains it per §13.1; never MCP-readable, never MCP-settable per §13.2). **What the app still owes is unchanged and stands:** the published derived **work-state event** (S-3), the **`sessionRef` + wrap gesture** (S-4), the **run-control target declaration** (§11.2.4), and the **Augur activity relay** under `<hosting-app>.medium.activity` (S-9). It no longer owes declared pane/stage ids, a census delta, or fallback nodes.

### 19.3 The census question — does a module-declared pane count against RSC-10's 8 / 1?

**No — and only because Medium declares no `tiles`.** RSC-10's checkable is *"assert the layout census is 8 panes / 1 stage"* against `strata/canonical/layout.json:10-68` (`runestone.md:911`) — the app's **authored** layout census. A module-declared pane is a declaration painted into a zone at runtime; it is never authored into that tree, so it does not enter the count. **What the adopter owes is therefore one line, not a census change:** `runestone.md` RSC-10 (and each adopter's equivalent) gains *"the census counts the app's authored panes and stage only; module-declared panes are painted at runtime into a declared zone and are not counted"* — and `MED-U2`'s *"census delta + fallback nodes"* obligation **drops**. **The contrast is the load-bearing half:** the same module declaring `tiles` **would** have replaced the census outright (`tiles.ts:124-126`), which is why the MUST-NOT is a rule and not a preference.

### 19.4 The context menu — **no module surface exists; file GAP-48**

- **The observed fact.** Neither grammar admits a module-declared **context-menu** entry: `contextmenu` / `context menu` / `context-menu` has **zero hits** across `Provident-Electron/src/**` and `Provident-Node/src/**`; Electron's capability projection enumerates **21 keys and none is a menu surface** (`mcp-server.ts:404, 659-681`, mirroring `types.ts:549-621`); Node's top-level manifest key set is **closed and refused** as `manifest contains an unknown key` (`manifest.ts:109-134, 2196-2199`). The only *menu* surfaces in the corpus are **not** context menus and **not** generic: Electron's `menus` **module-to-module graph contribution** into in-window menu-bar slots, gated on declaring the `menus` dependency (`types.ts:692-702`; `renderer.ts`/`extensions.ts:46-50`); Node's `foundation.menuItems`, read **only** from the `menus` foundation module (`foundation-admission.ts:504-512`).
- **GAP-48** *(next free number after the unfiled 43–47; highest filed is **GAP-42**)* — **A shared module has no manifest surface for contributing an entry to the app's context menu.** **Owner:** twin hosts (`../Provident-Electron` + `../Provident-Node`), twin units `MED-F4-E` / `MED-F4-N` (the `MED-F*` line is empty past `MED-F1`/`MED-F2`). **Fix shape:** a declared context-menu contribution capability (entry id, label, named target, order) admitted by both capability grammars, with the host's own refusal for an undeclared target, plus the Electron parity of Node's `menuItems` role rule (`module-tool` role must name the declaring module's own tool, `manifest.ts:1644`).
- **Distinct from GAP-33, and downstream of it.** GAP-33 is the **foundation primitive** gap — the foundation constructs no selection-anchored `contextmenu` gesture at all (`defects.md:823`, guide `UDG-C6` `:1444-1447`; `F1` in guide §1.3 `:167`). GAP-48 is the **module-surface** gap — even once the gesture exists, a module has no manifest key to add an entry to it. Neither subsumes the other; fixing GAP-33 without GAP-48 leaves Medium able to *ask* for a selection but unable to *appear* in the menu.
- **Not a v1 blocker.** The context-menu append stays **out of v1** and its toggle stays **locked** (`§16.5`, `MED-M4`'s locked set); the summary pane, the stage and the settings section are unaffected (MC-19 → UDR-75 re-worded). Filed in `MED-U1` alongside GAP-43..47.

### 19.5 CMQ-4 — park the publish

- **Drops from the v1 landing:** the **`publishConfig: {access: public}`** field — today written into `MED-M1`'s package skeleton (`§6.5`/`§12.3` `:965`; catalog precedent `package.json:75-77`); any registry release; and the README/`C25` **public-availability wording** — C25's recommended *"published under AGPL-3.0-only (D1)"* is itself inaccurate under the park and the catalog's own state (§19.5 note); write **"source package under AGPL-3.0-only (D1); npm publication parked (`CMQ-4`)"**. **There is no publication unit to drop** — the 10-unit landing contains none; the park bites on `MED-M1`'s `package.json` only (so `MED-U1`/`MED-M1` scope shrinks, the counts do not).
- **`repository` — keep.** It is metadata, not a publication act, and the repo exists: `git@github.com:Auspicion-ai/Medium.git` at `7932147` (`MEDIUM-MODULE`; `Provident Modules/README.md:14`), the catalog's parallel being `package.json:71-74`.
- **Stays:** the package name **`@auspicion/provident-medium`** (CMQ-4's recommendation, unchanged); the `files`/`exports` shape for **local inclusion** (`files: ["dist"]` + the `exports` map, `package.json:9-57`); **`license: AGPL-3.0-only`** (D1); `PROVIDENT-MODULES-HOME`'s build-time inclusion into each app's `modulesDir` (inclusion is by path, not by registry).
- **The precedent question — honest answer: there is no published *module*.** The only publication rows in `docs/decisions.md` are `PROVIDENT-WEBHOST-0.1.0/0.1.1/0.1.2-PUBLICATION`, and `provident-webhost` is a **host**, not a module. The catalog `@auspicion/provident-model-catalog` carries `publishConfig` + `repository` but **no publication decision row exists** and it was pushed to GitHub only (Pass 51/76–77 record) — so it is **de-facto publish-parked already**, and Medium is the first module where the park is an explicit ruling, with the catalog at parity.
- **One line for `PROVIDENT-MODULES-HOME`:** *"npm publication of a shared module is parked until a publication decision row exists — Medium carries no `publishConfig` (`CMQ-4`); the catalog is at parity (source package, GitHub-hosted only)."*

### 19.6 The D4 parity table, re-stated after MQ-3

| Surface | Declared by | Painted where | D4 status |
| --- | --- | --- | --- |
| **Settings pane** — anticipation toggles, close-out mode, guardrail config | **module** (`capabilities.settings[]` / Node `settings`) | the operator settings surface (Electron `settings-medium-<id>`; Node operator-origin admin panel) | **GUI-only carve-out** — `UDG-L17` item 1 gains it (§13.1); no MCP read, no MCP write (§13.2) |
| **Main presentation pane** — the four item kinds + the activity items | **module** (`capabilities.panes[]`; Node: **gated on GAP-44**) | the pane's declared zone (`top|bottom|left|right`) | **MCP-exposed** — the read-only `publicTools` alias: item metadata + the semantic `state`, never a C8 datum; the **override** act is MCP-reachable (§13.5) |
| **Stage** — the deep-review page | **module** (`capabilities.templates[]` + a resolvable `stage` action; Node: **gated on GAP-44**; Electron action: **gated on GAP-42**) | the stage table, resolved once at composition | **MCP-exposed through the same read alias** — the page renders the datum; the mini-wiki's agent read is the app's named-target tool (`UDG-C10`), unchanged |
| **Context-menu append** | **neither** — absent from both grammars | — | **absent**; **GAP-48** + **GAP-33**; toggle locked |
| **Debug view** | **the app's** (unchanged) | the app's operator-gated affordance | **carve-out** — no MCP tool, at the module boundary too (`UDG-C8`/`UDR-31`); Medium never holds the C8 triad (§16.4), so the debug view is not Medium's to host |
| **The override / activity item** | **module** (pane content) | the module's pane, same session | **MCP-exposed** — metadata read + the override act (both surfaces) |
| **The state enum** | **module** (a datum on the read answer) | rendered by the app with its own tokens | **MCP-exposed** — a non-carve-out datum; no palette, no motion (`UDG-C7`) |
| **Augur → Familiar / Horoscope** | **the hosting app** (relay) | Augur | n/a — an app-level edge (`UDR-19` stands) |

**Sweeps.** The tool-catalog sweep still proves *no MCP tool reads or writes a Medium setting, no debug view, no review decision*; it now **also proves the pane and stage carry no C8 datum** (the existing boundary sweep, extended) and that the **override tool exists**. New: a **manifest sweep** proving Medium declares **no `tiles` and no `zones`**, and — on Node — **no `panes`/`templates` flags** until GAP-44.

### 19.7 What changes in §11/§12/§16's numbers

- **`MED-U2` shrinks** (the per-app amendments): drops *"declared pane/stage ids + census delta + fallback nodes"*; keeps the **work-state event**, **`sessionRef`/wrap**, the **run-control target declaration**, the **Augur activity relay**, and gains one line — the **RSC-10 census note** (§19.3). The six contracts stand.
- **`MED-M1`** — the Electron emitter's `capabilities` gains **`panes[]` + `templates[]`**; the **`publishConfig` field drops** (CMQ-4); the Node emitter gains **nothing** (no flags). `MED-M4` becomes the surfaces unit (the pane's `head`/`body` authored nodes, the stage template, the settings section, the read alias, the two sweeps). **Unit count stays 10** (`MED-U1` + `MED-M1..M10`); the bracket stays ≈840–1200. If a red set shows the surface work is larger, RCA-5's existing fallback (merge M6+M7 → 9) applies — **do not** add an 11th unit.
- **Guide edits: the count stays 29.** Item **11** (§4.4 `UDG-C2` `:1384-1392`) flips from *unchanged* to **in place** — "a node id the app's layout **or a module's manifest** declares", checkable likewise; its refusals stand (recorded honestly: on Electron `pane-zone-undeclared` is a **log label on a silent drop**, not a typed refusal — `registry/index.ts:214-232`, `main.ts:1100` — so the checkable reads *"the drop is logged and the app still shows its pre-authored panes"*, not *"a refusal is raised"*). Item **23**'s §5 shared-module note changes content: *"a module is not an app; **it ships two surfaces**, declared by its own host-shaped manifest and painted into a zone the foundation declares; the app's tile tree and census are untouched"*. Item **26** (the §4.7 register note / the two-part `home`) changes content: **`UDR-31..UDR-37`'s `home` becomes `module manifest (Electron) + per-app presentation unit (Node, GAP-44)`** — **UDR-34 is re-homed**, inside the existing item, not a new row. **No new item is owed:** `UDG-C12` needs no edit (a module-declared pane is simply absent when the module is absent; the app's pre-authored panes stand). **The register holds at 85 rows / 16 amendments** (UDR-31..37 are already among them) — `MC-19 → UDR-75` is **re-worded** before it lands, so it costs nothing: *"no context-menu surface in either grammar (GAP-48) ⇒ no append; no resolvable stage action (GAP-42) ⇒ no stage; no host pane/template admission on Node (GAP-44) ⇒ no pane, no stage; the summary pane on Electron and the settings section are unaffected."* **`MEDIUM-001`'s row** keeps **29** and swaps *"ships no surface of its own"* → **"ships three surfaces of its own on Electron — the presentation pane, the stage, the settings section — and none on Node until GAP-44"**; `docs/specs/medium.md` §4 gains a surfaces subsection, §7 gains **GAP-48**; `docs/integration-matrix.md` §5's *"v1 ships no surface"* and `docs/architecture-overview.md` §4.3 follow.

### 19.8 The final question list

**Two, and only two, are still owed before the go-ahead:** **MQ-13** (the egress bound, §16.4 — confirm the bound as recommended: the declared input set, the per-call cap with recorded truncation, the pre-egress triad/secret sweep, the hosted-opt-in gate with zero provider requests absent it) and **DMQ-11** (the egress seam — the host's declared-service door, `GAP-47`'s twin-host composition as a parallel deferred pair, and the module shipping to the refusal arm). Everything else folds in as ruled. **Two items are not questions but red-set facts for `MED-M1`/`MED-M4`** and are flagged, not decided: whether a pane naming one of the foundation's four zones paints when the app's authored forest has no node for it (§19.2), and whether a shared module can register the stage-builder action the template's `stage` name must resolve to (§19.2, GAP-42). If the user wants a say on one more thing it is this: **whether Medium's Node half ships surface-less in v1** — recommended **yes** (Electron surfaces in v1, the Node emitter declares no `panes`/`templates` flags, and the surfaces arrive with `MED-F4`/GAP-44), which keeps the v1 cut at 10 units and opens no new unit.

*End of §19. Nothing in this section is enacted: no `MEDIUM-001` edit, no guide edit, no GAP row, no `MED-` code, no host-corpus change.*

---

## 20. Final answers and the foundation filing (2026-12-29)

**The last two prerequisites, as recommended.** The user answered *"Take recommended"* — **MQ-13** and
**DMQ-11** confirmed per recommendation (and the optional Node-surface-less line with them):

| # | Answer recorded |
| --- | --- |
| **MQ-13** | **The egress bound as §16.4, with option B of the elaboration for what may travel under the recorded opt-in**: the payload is the duty's declared input set under a declared cap (over-cap truncates deterministically and is recorded), swept before egress for the `UDG-C8` triad and secret shapes; a non-loopback endpoint resolves **only** after the operator's recorded hosted opt-in, and with none **zero provider requests** appear on the wire. Under the opt-in the derived work-state items **and the addressed mini-wiki documents** may travel; the raw triad never (Medium never holds it). |
| **DMQ-11** | **(a) the host's declared-service door (`ctx.service`)**, with **GAP-47**'s twin-host pair (`MED-F3-E`/`MED-F3-N`) as a parallel deferred pair; `MED-M10` lands against the deterministic provider (`fake-deterministic`) and the refusal arm (`ModelTierUnavailable {reason:'no-provider-configured'}`). |
| (optional line) | **Medium's Node half ships surface-less in v1** — Electron surfaces in v1 (`capabilities.panes[]` + `capabilities.templates[]`); the Node emitter declares no `panes`/`templates` flags until **GAP-44**. |

**Gate-1 close-out.** All 13 prerequisites are answered (§11.8/§12.6/§14.1 as amended by §13/§18/§20); the review
loop's record is this document; the paste-ready blocks carry their errata (F-1..F-13, at §11's and §16's heads).
**The gate pauses at the explicit go-ahead for gate 2 (`MED-U1`).**

**The foundation filing (user direction, 2026-12-29).** The user directed: *"gather any outstanding gap/foundation
requests for Provident-Electron and file directly to the repo. Local implementation will wait on that."* The
outstanding Provident-Electron-directed requests were gathered from this record (§16.7, §19.4, §19.7) and
`docs/defects.md` and filed **directly in the Provident-Electron repo**:

- `../Provident-Electron/strata/records/suite-gap-requests-2026-12-29.md` — the **nine** requests, each with the suite
  id, priority, the symptom measured at 0.7.0 (`012821a`), the fix shape and the suite unit: **GAP-37** (MUST;
  `CAT-F-E1a`/`CAT-F-E1b`), **GAP-42** (MUST), **GAP-47** (MUST for the live hosted call; `MED-F3-E`), **GAP-43** (MUST
  for the deferred units; `MED-F1`), **GAP-33** (SHOULD), **GAP-48** (SHOULD; `MED-F4-E`), **GAP-45** (optional;
  `MED-F2`), **GAP-10** and **GAP-13** (research).
- `../Provident-Electron/strata/decisions.md` **D-648** — the filing row (requests only; no unit opened).
- Commit **`88b00ff`** (`CH-383`). The Electron strata lint: the new record passes ceiling 34/40, citations, exemplar
  and provenance; the repo's pre-existing 219 failing checks are unchanged.

**GAP-44 needs no Electron action** (Node admits only the boolean flags; Electron already admits the declarations);
GAP-38/39/41/46 belong to other owners. **The suite's own `docs/defects.md` rows GAP-43..48 still land at `MED-U1`**.

**What waits on what.** The **local implementation** (`MED-M1..M10`, `Provident Modules/Medium/`) waits on the filed
foundation requests — most concretely **GAP-47** for the live hosted call, **GAP-42** for the stage on Electron, and
**GAP-44** for the Node surfaces. `MED-U1` (the prose spec + the 29 guide edits + the 4 decision rows + the trackers)
is ready to open on the go-ahead.
