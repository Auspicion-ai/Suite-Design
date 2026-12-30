# Medium — Proposal: The Bidirectional Middleman (presentation-layer) Module

- **Document ID**: `MEDIUM-PROPOSAL-001`
- **Component**: suite-wide shared module — **`Medium`** (`Provident Modules/Medium/`,
  `git@github.com:Auspicion-ai/Medium.git`, initial commit `7932147`) — the
  interpreter / presentation-layer agent interface for the Provident foundation
  that `MEDIUM-MODULE` (2026-12-29) named. It is the implementation home of the
  guide §4.7 middleman interface (UDG-C8..UDG-C14).
- **Status**: **PROPOSAL — in the proposal-review gate, 2026-12-29.** Documentation
  deliverable only — no code, no tests. This is the record of the user's brief
  (verbatim §2.1) plus the constraints it inherits; it is **not** a decision row or
  a contract until the gate passes and the user gives the go-ahead.
- **Related docs**: `docs/specs/unified-design-guide.md` §4.7 (UDG-C8..C14, the
  middleman contract of record), §4.2 (AI capability level), §4.3 (model tiers),
  §4.4 (no-context-chatbox), §6.2 (register **UDR-31..UDR-37**), §6.4 (register
  notes); `docs/specs/centralized-model-catalog-review.md` **CR-26** (the middleman
  is a named catalog reader); `docs/specs/runestone.md` (`RUNESTONE-001` — the
  post-V1 graph-conversion direction); `docs/decisions.md` (**`MEDIUM-MODULE`**,
  `MODEL-CATALOG-001`, `PROVIDENT-MODULES-HOME`, `UNIFIED-DESIGN-GUIDE-001`,
  `D4-CARVEOUT-SCOPE`); `docs/defects.md` (GAP-33, GAP-34, GAP-35); `docs/pending.md`
  **S4**; `docs/next-steps.md` (Pass 77–79); `Provident Modules/README.md`.

---

## 1. Status

**PROPOSAL — in the proposal-review gate, 2026-12-29.** The user opened design work
on the `Medium` module (recorded `MEDIUM-MODULE`, deferral lifted 2026-12-29) and
dictated its duties, interfaces and presentation guidelines. This document is the
compilation of that brief into one design input for gate 1 (validity ∥ critique →
architecture review → change analysis), the first step of the gate topology that
**S4** reserved for a `MEDIUM-*` unit.

**What it proposes, in one line:** the `Medium` module — a suite-wide Provident
module (its own package, two host-shaped manifests, the guide §4.7 middleman
contract made concrete) that is a **bidirectional middleman**: it reads the
app-internal LLM work (chat feeds, chain-of-reasoning thoughts, actions, and
MCP-driven events off the app event channel) and presents a summary + drafted
clarifications + loop/stall alerts + grounded question context to the user
(agents → user), and it researches/forwards user answers, corrections, revisions,
rejections, direct actions and a behaviour profile back into the sessions, seeds
new sessions, and honours an explicit stop (user → agents).

**Not in this document:** the module's code units, the per-app amendments it will
eventually owe every consuming app, and any decision row. Those follow gate 2.

---

## 2. What the proposal asks

### 2.1 The user's brief (verbatim — 2026-12-29)

> Starting design work on Medium
>
> As an LLM tool, Medium will follow the design constraints applied to other LLM
> tools, ex. permissions must be at least Support-only or higher, sources models
> off of the catalog module as a dependency, etc.
> Also add new constraint - after Runestone is production-ready, existing LLM flows
> will be converted to Runestone graphs for user customizability (not a V1 feature,
> but to be kept in mind)
>
> Medium is a bidirectional middleman with the following duties:
>
> Agents --> User:
> - Reads app-internal LLM chat feeds, chain-of-reasoning thoughts, and actions, and
>   external MCP-driven events (tapped from the app event channel) and maintains a
>   summary of ongoing work state, including recent events, to-do/completed items,
>   and current plans.
> - Anticipates questions to user based on above and prompts user for clarification
>   (ex. reads "User said 'Use external database'" but did they mean the Postgres or
>   Redis instance", and Medium can immediately draft the clarifying question instead
>   of the working model interrupting its design pass to draft)
> - Detects stalling/looping work. If a session or subagent continues significant
>   token churn without making any new ground or graph connections, or gets caught in
>   a repeat phrase loop, Medium can alert the user with a prompt to intervene, or,
>   depending on its configured anticipation, automatically interject and force it to
>   address the to-do list.
> - Presents and supplies relevant information for agent questions to the user, ex.
>   grab pros/cons, technical motivations, and grounding of a choice out of the
>   session wiki to contextualize the agent question for the user's decision.
>
> User --> Agents:
> - Researches anticipated or actual agent questions to see if they already have an
>   unambiguous answer that the agent didn't find/look for (Medium *must* present user
>   questions it intercepted, with the answer provided, for user validation, but can
>   send answer without waiting based on anticipation settings)
> - forwards user corrections, comments, revision requests, or rejections to the
>   appropriate agent (ex. if the user comments on a to-do list item and marks it for
>   revision, Medium forwards to the agent that planned the list and/or is currently
>   executing the step)
> - Follows current user actions and anticipates possible next steps (Note: Medium
>   *should not* be Clippy and pop-up with suggestions. If the user has chosen to use
>   an AI-native app and also intentionally turned on the AI-powered features, it is to
>   be assumed they will use the AI features unprompted. The contextual next steps will
>   be presented either when there is an unrelated update (ex. ongoing work summary
>   changes) or when the user performs a gesture that indicates their attention is
>   already moving to the Medium tool, such as mousing over the pane or right-clicking
>   to open the context menu)
> - Updates ongoing sessions with related direct user actions (ex. informs a coding
>   agent in Emerald to refresh a file in its context after the user makes a manual
>   code change)
> - Takes notes on user behavior and builds profile to assist in anticipating user
>   behavior and responses (on high anticipation)
> - Seeds the starting context of a new agent session
> - Allows user to directly stop any or all running sessions, including Medium itself.
>   Medium requires an explicit stop outside of the all-stop; otherwise, it will
>   continue and report on the stop and the current state.
>
> Interfaces:
> - Pane - Medium will primarily live in a pane that it uses for smaller-scope
>   interation such as to-do lists, user questions, recent actions, etc.
> - Stage - Medium can open and maintain a full stage when prompted for deeper review,
>   either as part of a user gesture or automatically under high anticipation settings,
>   if it believes it has too many high-priority updates to fit in the pane.
> - Context menu - Right-clicking on an app location will open the normal context
>   window, but then Medium can append its context-specific suggestions, ex. selecting
>   a code block in Emerald that is linked to tests with poor performance should insert
>   a suggestion to queue for refactor
> - Augur - if Augur is present, can post its presentation options to Familiar,
>   allowing Familiar to centralize agent work across multiple apps
>
> Presentation guidelines:
> - All presented items should have expandable sections for the above-mentioned
>   grounding/context to show the user. If there is currently no provided
>   grounding/context, expanding the section is a direct request to Medium and the agent
>   it is playing secretary for to provide it.
> - All presented items should have the approve/reject/revise + comment interface
>   currently used by Emerald. User interaction should be filed for future reference as
>   above (note that the user viewing a presented item without interaction, ex.
>   mouseover, pane/stage focus over time, etc. can be viewed as implicit approval but
>   should be low-priority and distinct from explicit)
> - Color scheme - Immediate, time-sensitive priority actions (ex. anticipated questions
>   from or loop-detection safeguards on a still-running process) pulse red, blocking
>   actions (ex. Agent waiting on explicit user question) are amber, running work is
>   soft-pulse blue pending work is solid blue, and completed work is green. Consider
>   design styling options for solid vs. outline color in terms of how well it blends in.

### 2.2 The constraints the brief names (and where they already live)

| Constraint (brief) | Contract of record | Note for the review |
| --- | --- | --- |
| "As an LLM tool, Medium will follow the design constraints applied to other LLM tools" | guide §4.2 (the AI capability level + `approvalRequired`), §4.2.3 UDG-L18 (availability), §4.2.8 UDG-L17 + `D4-CARVEOUT-SCOPE`, §4.3 (tiers), §6.2 UDR-01..UDR-37 (esp. UDR-31..UDR-37, whose `home` becomes this module) | the module is an AI-bearing module, so the level gate, the carve-out, the approval family, UDR-01 (level only from operator settings, never from tool args) and UDR-10 (GUI-only level/audit) all bind it |
| "permissions must be at least Support-only or higher" | UDG-C9: the middleman **works at `support-only` or higher** — the same floor as the LLM tools it presents, so it adds no extra level requirement of its own; its writes are session/derived state (`support-only`, never `full`); UDG-M6 (never authority-changing) | the brief restates the guide's floor; the review must reconcile "at least Support-only" with the **per-tool `minLevel`** mechanism (a `minLevel: support-only` declaration on every Medium tool) — the guide's floor is a run-condition, not yet a `minLevel` declaration |
| "sources models off of the catalog module as a dependency" | **UDG-M12** (the catalog reader + the `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` gate on both sources) and **CR-26** (`MODEL-CATALOG-001`: the middleman is a **named reader**; `tierDefault: fast` may come from the catalog's `tierDefaults.fast`, gated by the host's recorded opt-in; when no entry or no opt-in resolves it degrades per UDG-C12) | the dependency is **soft** (`requires.modules` — absence degrades, UDG-L18, never a boot failure); the published package already exports **eleven** keys (`.` + ten subpaths: `./manifest`, `./digest`, `./alias`, `./build`, `./document`, `./approval`, `./store`, `./projection`, `./settings`, `./module` — `MODEL-CATALOG-001`, `Provident Modules/provident-model-catalog/`) |
| new standing constraint (post-V1) | §2.3 below | a **design-for-conversion** constraint, not a V1 feature |

### 2.3 The new standing constraint (verbatim, 2026-12-29)

> Also add new constraint - after Runestone is production-ready, existing LLM flows
> will be converted to Runestone graphs for user customizability (not a V1 feature,
> but to be kept in mind)

Proposed as an ACTIVE decision row (`RUNESTONE-GRAPH-CONVERSION`) in this pass;
what it asks of **this** proposal is a *design-for-conversion* property: Medium's
duties must be expressed so the flows that drive them can later be re-authored as
Runestone graphs without redesign — i.e. no duty's behaviour may be buried in
opaque imperative code that a graph could not express, and the duty surface should
already be enumerable/step-shaped. The review must say what that costs in v1 and
what it can honestly defer.

### 2.4 What is already decided (no re-litigation) and what is new

**Already decided — cite, do not restate:**
- `MEDIUM-MODULE` (2026-12-29): this interface is the **`Medium`** module; the catalog
  is its reader, not its home.
- guide **UDG-C8..C14** — the middleman contract of record: default non-exposure +
  the operator-gated debug view (C8); the middleman — floor `support-only`,
  `tierDefault: fast`, catalog reader, writes are session/derived state (C9); the
  per-session mini-wiki (C10); the interactable running summary — state, assumptions,
  open questions, goals/TODOs (C11); the no-AI-only-surface degradation (C12); the
  three session-wrap persistence modes (C13); the archival guardrails (C14).
- **UDR-31..UDR-37** — the seven register rows whose `home` is the per-app
  presentation unit today and which the first `MEDIUM-*` spec unit re-homes.
- **`PROVIDENT-MODULES-HOME`** — the module lives in `Provident Modules/Medium/`, a
  subfolder package; **one package per host-shaped manifest**; no credentials in any
  module (the host resolves `host:operator/<alias>`); AGPL-3.0-only; local-first.
- The **catalog's** decisions (UDG-M12/M13/M14, UDG-L8/L9/L18, the approval family,
  the D4 carve-out item 3 including the **debug view** and **review-action
  authority**).

**New in this brief (the delta the review must price):**
1. **Bidirectional duties** — the guide's §4.7 names the middleman's *writes*
   (mini-wiki, summary); the brief adds **actions toward agents** (interception and
   answering of agent questions, forwarding corrections/revisions/rejections, session
   context refreshes, session seeding, stop controls, loop-breaking interjections).
   Each of these is an **agent-facing mutation**, so the document-flow criterion and
   the approval family must be applied to them one by one.
2. **Anticipation** — a **user-configurable anticipation setting** that gates how
   proactive Medium is (drafting questions unprompted, sending an answer without
   waiting, auto-interjecting on a loop, opening the Stage, building a user-behaviour
   profile). The guide has **no anticipation concept**; the brief presupposes one
   with at least a low → high range and a `support-only`-flavoured "on high
   anticipation" qualifier for profiling.
3. **User-behaviour profiling** — notes on user behaviour building a profile to
   anticipate behaviour/responses ("on high anticipation"). This is **user data about
   the user**, personal and durable — a new store with its own retention question;
   D2 local-first applies.
4. **Loop/stall detection** — token churn without new ground or graph connections, or
   a repeat-phrase loop, as a **detectable condition** with an intervention duty
   (notify the user, or auto-interject under high anticipation). Needs a definition
   (signals, thresholds, the "new ground / graph connection" notion) and a
   false-positive bound (it may **force** an agent to address its TODO list).
5. **Four presentation surfaces beyond the running summary** — **Pane** (the primary
   home), **Stage** (deep review), **Context menu** append (context-specific
   suggestions at a right-clicked location), and **Augur → Familiar** (posting
   presentation options to Familiar so Familiar can centralize agent work across
   apps). The guide's UDG-C2/C11 say "pane/stage output into nodes the app's layout
   declares"; the brief names **four** surfaces and leans on two things that do not
   exist yet: the foundation's **selection-anchor / `contextmenu` primitive**
   (**GAP-33**) and **Familiar** (PLANNED, no repo).
6. **The presentation-item contract** — expandable grounding/context sections (with
   "expand with no grounding = a direct request" semantics); the **Emerald
   approve/reject/revise + comment** interface on every presented item; explicit vs
   **implicit** (mouseover / dwell) approval as a distinct, low-priority record; and
   a **five-state colour scheme** (pulse red → amber → soft-pulse blue → solid blue →
   green) with an open design question on solid vs outline blending.
7. **Stop semantics** — the user may stop any or all running sessions, **including
   Medium itself**; **all-stop does not stop Medium** — Medium requires an explicit
   stop of its own; otherwise it continues and reports on the stop and the current
   state. (A new rule that touches the harness/agent-execution side, which the suite
   has not chartered.)

### 2.5 Input inventory (exists / absent)

| Input | State |
| --- | --- |
| `Provident Modules/Medium/` — repo, `LICENSE`, `README.md` | **exists** (`7932147`; "Interpreter/Presentation-layer agent interface module for the Provident foundation") |
| `docs/specs/unified-design-guide.md` §4.7 (UDG-C8..C14), §6.2 UDR-31..37 | **exists** — the contract of record |
| `@auspicion/provident-model-catalog` (the dependency) | **exists**, published source-available in `Provident Modules/provident-model-catalog/` (458 tests / ten exports) |
| A `Medium` spec, its manifests, its store layout, any code/tests | **absent** — owed after gate 2 |
| An **anticipation** setting / schema | **absent** — new |
| A **user-behaviour profile** store + retention rule | **absent** — new |
| A **loop/stall detector** definition | **absent** — new |
| A foundation **selection-anchor / `contextmenu`** primitive | **absent** — **GAP-33** (`../Provident-Electron`, twin `../Provident-Node`) |
| An MCP-readable Emerald **review-state** read (`reviewId`) | **absent** — **GAP-34** (`../Emerald`) |
| A per-wiki **size read** where archives are Gnosis-backed | **absent** — **GAP-35** (`../Gnosis`); the guardrail sizes the app-local archive instead |
| **Familiar** (the centralization target for the Augur interface) | **PLANNED, no repo** |
| **Runestone graphs** (the post-V1 conversion target) | **exists as a contract** (`docs/specs/runestone.md`, `RUNESTONE-001`) |

### 2.6 Questions the brief leaves open (the review must answer or refine)

1. **Package & manifest shape** — is `Medium` one package emitting two host-shaped
   manifests like the catalog (`module: medium`), and what are its capabilities
   (settings section? storage? tools? publicTools? dialogues?) on each host?
2. **Where the anticipation setting lives** — a Medium-owned settings section, or a
   host operator-settings record? (The D4 carve-out governs AI configuration; the
   guide's level/`approvalRequired` are operator-owned settings in a no-MCP-path
   store.)
3. **Anticipation's shape** — a scale (off/low/medium/high) or named presets? Which
   duties are gated at which rung, and which are **never** automatic?
4. **The level gate on each duty** — the brief says "at least Support-only"; the
   review must say whether a `minLevel: support-only` declaration is owed on Medium's
   tools, and whether any duty (the loop-breaker's forced interjection, the
   auto-answer, the session stop) needs a stricter gate or an approval.
5. **Document-flow classification of every agent-facing duty** — which are
   `support-only` (session/derived state) and which touch the document flow
   (`full`): forwarding a revision request to a coding agent, refreshing a file in an
   agent's context, seeding a session's starting context, stopping a session.
6. **Approval gating** — which duties stage under `approvalRequired` (the
   auto-interjection and the auto-answer plainly do; does the summary's implicit
   approval count?), and what the `StagedAwaitingApproval` answer is for each.
7. **Data sources** — what "app-internal LLM chat feeds, chain-of-reasoning thoughts,
   and actions" are, concretely, at the module boundary (which host/module bus events
   and which stores), and where "external MCP-driven events tapped from the app event
   channel" arrive (the bus? Augur?).
8. **The record of presented items** — the item kinds (state/assumptions/open
   questions/goals-TODOs per UDG-C11 vs the brief's recent events / to-do-completed
   items / current plans), the item schema, the interaction record (explicit vs
   implicit), and the audit home.
9. **The user-behaviour profile** — storage, retention, whether it is per-app or
   per-user, its relation to the mini-wiki archive (UDG-C14), and whether it is
   user-visible/deletable.
10. **Loop/stall detection** — the signals, thresholds and the "new ground / graph
    connection" notion; the false-positive bound; the evidence kept.
11. **The Augur → Familiar interface** — what "presentation options" are, and what
    Medium owes while Familiar does not exist (the guide's "absence degrades" rule).
12. **The stop semantics** — what "session" is at the module boundary, who owns
    agent execution (the suite has not chartered it; Familiar defers execution to
    Horoscope), and what "report on the stop and the current state" renders.
13. **The colour scheme's home** — whether the five-state palette is a Medium-owned
    presentation token set or the app's, and what the solid-vs-outline blending
    decision requires (a token contract and an accessibility contrast floor).
14. **Design-for-conversion** — what the post-V1 Runestone-graph conversion constraint
    obliges in v1 (duty enumeration, no opaque per-duty logic), and what may be
    honestly deferred.

---

## 3. Scope of this proposal (what gate 2 would land)

- **Prose only at gate 2:** `docs/specs/medium.md` (the module contract — duties,
  interfaces, presentation, the registers the module owns, with the §6 Property
  register), the amendment to the guide §4.7 (re-homing UDR-31..37 and the new
  rules), and the tracker edits (decisions, pending S4, next-steps, defects if the
  review finds any).
- **Code units (after gate 2, TDD, red → green → adversarial → …):** the
  `@auspicion/provident-*` package for Medium in `Provident Modules/Medium/` — the
  package skeleton + two per-host manifests (the catalog's `CAT-M1..M4` shape is the
  precedent), the summary/document model, the store, the projection, the settings
  section, the module runtime.
- **Deferred / blocked:** the Context-menu surface (**GAP-33**), the MCP-readable
  Emerald review-state read (**GAP-34**), the Gnosis per-wiki size read (**GAP-35**),
  the Augur → Familiar interface (Familiar is PLANNED), the per-app amendments the
  module will owe each consuming app, and the Runestone-graph conversion itself
  (post-V1 by the user's own constraint).

---

## 4. Gate state (this pass)

| Step | State |
| --- | --- |
| Intake (this document) | **written** — 2026-12-29 |
| Gate 1 step 1 — validity ∥ critique | **requested** (`docs/specs/medium-review.md`) |
| Gate 1 step 2 — architecture review | pending |
| Gate 1 step 3 — change analysis | pending |
| User go-ahead | **not given** |
| Gate 2 — spec | not started |

**Nothing in this document is enacted.**
