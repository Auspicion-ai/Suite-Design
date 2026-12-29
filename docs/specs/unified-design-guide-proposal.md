# Unified Design Guide — Proposal: Suite-Wide App Pattern, AI-Tooling Levels, and Model-Tier Presets

- **Document ID**: `UNIFIED-DESIGN-GUIDE-PROPOSAL-001`
- **Component**: Suite-wide (top-level architecture) — every UI-bearing app and
  every app with built-in AI tooling
- **Status**: **GATE 1 CLOSED — go-ahead given 2026-12-28; LANDED as `UNIFIED-DESIGN-GUIDE-001`** (gate-2 spec `docs/specs/unified-design-guide.md`, ACTIVE; reviewer loop EMPTY on pass 3). This document remains the proposal of record (guide verbatim §2 + answers §3 + rulings §3.2/§3.3).
- **Related docs**: `docs/architecture-overview.md` (§4 component registry, §5
  layering, §6 cross-cutting principles); `docs/decisions.md` (D1–D4, and the
  rows naming Provident-Electron/Node, Augur, Emerald, Runestone);
  `docs/integration-matrix.md` (§5 MCP-GUI parity); `docs/specs/*.md` (all
  UI/AI-bearing tool contracts); `docs/pending.md`.

---

## 1. Status

**GATE 1 CLOSED — go-ahead given 2026-12-28; landED as `UNIFIED-DESIGN-GUIDE-001`.**

This document captures a user-dictated **Unified Design Guide** for the suite.
It is a documentation deliverable only — no code, no tests. It is the input to
the proposal-review gate (validity ∥ critique → architecture review →
change-analysis), and it is the basis for a suite-level decision row plus
per-tool amendments only after the gate passes and the user gives go-ahead.

The guide is captured **verbatim** in §2 so the review is against the user's
own words, not a paraphrase. §3 records the three scoping answers the user gave
at intake (2026-12-28), and §3.1 a further clarification given during the gate-1
pause (the document-flow criterion for `support-only` vs `full`); they narrow
but do not replace §2.

---

## 2. What the proposal asks (user's Unified Design Guide, verbatim)

> Unified design guide
> - Interactive apps and admin consoles for backend apps should use the
>   Provident Electron/Node foundation apps, following the design pattern for
>   that system - inter-module communication happens by way of the event
>   broker, present to the user in the form of panes/stage templates, and drive
>   application logic by making writes to the storerooms and imposing
>   constraints to cascade changes appropriately, driving updates to UI/event
>   channel with listeners.
> - Apps with built-in AI tooling will have the following settings: AI Disabled
>   (no tooling), Non-Generative Only (embedding models, decision models, etc.,
>   but no LLM-driven tools), Support Only (non-generative + LLM tools that do
>   not add output to the output artifacts, ex. building the background Gnosis
>   graph surrounding Astrographer docs, Emerald code, etc.), Approval Required
>   (full tool access, but AI/MCP-driven changes have the
>   approve/reject/retry semantics Emerald currently implements), and Full (no
>   approval required)
> - Apps with AI-driven tooling should have multi-level presets: a 'fast' model
>   (ex. Haiku/Luna/DS Flash Low), a mid-grade (ex. Sonnet/Terra/DS Flash High),
>   and a heavy (ex. Opus/Sol/Kimi). Different tools should default to an
>   appropriate level (i.e. don't burn Fable tokens on routine entity extraction
>   for a doc --> graph buildout), with the user being able to manually shift up
>   or down, or select a custom model.
> - The no-context chatbox interface (ex. the 'Ask anything'/'Describe what you
>   want to build'/'What are we building today?") is a deliberately avoided
>   interaction format as a styling/branding decision. User message inputs will
>   be attached to contextual actions (ex. select text --> right-click --> input
>   change request for selected section. Intermediate AI output or requests for
>   user information will take the form of rendered pane/stage output for
>   visualized presentation, ex. html-rendered graphs/diagrams/flowcharts, and
>   final output will be in deliverable form.

---

## 3. Scoping answers (user, 2026-12-28)

| # | Question | Answer |
| --- | --- | --- |
| 1 | Does the no-context-chatbox rule reach conversation-centric apps (Familiar, Runestone)? | **All apps.** The rule is suite-wide; the proposal reviews are to propose explicit carve-outs where a conversation-centric contract genuinely conflicts, rather than exempting any app up front. |
| 2 | Are the named models (Haiku/Luna/DS Flash Low, Sonnet/Terra/DS Flash High, Opus/Sol/Kimi) binding or illustrative? | **Illustrative**, but the guide must include **defaults for providers with multiple tiers** (e.g. OpenAI, Anthropic, Google) — the tier vocabulary is the contract; concrete models are defaults/config. |
| 3 | Which apps carry the five-level AI setting, and does the level govern MCP-exposed AI tool calls? | **Every app with built-in AI tooling**; the level governs **both GUI and MCP**. MCP exposure inherently locks out on the **AI Disabled** and **Non-Generative Only** tiers. |

---

### 3.1 Additional user clarification (2026-12-28, during the gate-1 pause)

Recorded verbatim:

> For clarification: The difference between a 'full' vs. a 'support' option in
> Gnosis-stored data is whether the altered node/edge is part of a document
> flow. A node that is not part of the document flow (ex. entity extraction and
> interlinking) defaults to being a support function, and one that is part of
> the document flow (ex. Astrographer doc paragraph, Emerald code line) requires
> full permission (with or without approval)

**Meaning recorded (not a paraphrase of intent — the operational reading):** the
`support-only` / `full` boundary is **document-flow membership of the written
node/edge**, not a generic "derived vs authoritative" split:

- a write of a node/edge **outside the document flow** (entity extraction,
  interlinking, graph/relation writes, derived state) **defaults to a support
  function** (`support-only`);
- a write of a node/edge **inside the document flow** (an Astrographer document
  paragraph, an Emerald code line) **requires `full`** — with or without
  `approvalRequired` (the approval flag stays the orthogonal axis).

"Document flow" is an existing concept in the suite contract:
`docs/specs/gnosis.md` §4.2.2 defines the structural edge kinds (`doc-head`,
`next-section`, `doc-end`, `doc-child`) that carry a document's reading order and
containment, distinct from the `fact`/`relation` graph (§4.2.6–4.2.7.2) and the
`link`/`embed`/`crosslink` reference edges. This clarification is the input to
the gate-2 definition (review §7.7).

---

### 3.2 Gate-2 rulings and additions (user, 2026-12-28, after the gate-1 pause)

Answers to the review's §7.6 (user's own wording; "take recommended on above"
where quoted below):

| UD | User ruling |
| --- | --- |
| UD-1 | **two axes** (ordered capability level × independent `approvalRequired`; the five names are presets) |
| UD-2 | **align** — `non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied`, one Emerald decision row; **`aiTier`/`minAiTier` grandfathered** as Emerald-internal aliases |
| UD-3 | **carve-out** — review-action authority joins the D4 carve-out: review **state** readable over MCP, the **decision** GUI-only, an MCP-origin gated call answers `StagedAwaitingApproval` |
| UD-4 | **take the recommendation** — `horoscope_set_todo_agent` becomes GUI-only on both surfaces (split into a read tool + a set tool) |
| UD-5 | **`ai-disabled`** fresh-install default (per recommendation) — delivered through the setup flow below |
| UD-6 | **yes** — the level's audit view is inside the GUI-only carve-out |
| UD-7 | **provider default table** (new direction 2, below) |
| UD-8 | **local default policy** (new direction 3, below) |
| UD-9 | **build the suite contract** — author `docs/specs/runestone.md` |
| UD-10 | **cite by path** — `../Augur/docs/specs/augur-console.md`; it exists as auxiliary to the existing Augur spec |
| UD-11 | **handoff** — the selection-anchor/`contextmenu` primitive is a foundation handoff/defect |
| UD-12 | **yes** — Zodiac's pre-graph/enrichments are derived → `zodiac_enrich` is `support-only` |
| gate-2 rulings | **yes to both** — Emerald's fact store declared derived/rebuildable (keeps `non-code`→`support-only`, no Emerald semantic edit), and `aiTier`/`minAiTier` grandfathered as Emerald-internal aliases |
| boundary defaults | **take the recommendation** — a reference node authored into a document body is a document-flow write (`full`); document metadata/structure edits are document flow; the document-flow criterion generalizes to every AI-bearing app's own declared flow |

**New direction 1 — fresh-install setup flow (verbatim):**

> Plan a fresh-install setup flow that populates the config and prompts for user
> decision. AI-disabled resolves config and exits, permissive settings proceed
> to request provider details

**New direction 2 — provider default table (verbatim):**

> Provider default table: Anthropic Haiku/Sonnet/Opus, OpenAI uses
> Luna/Terra/Sol/Astra since 5.6/6, Google currently uses Gemini 4
> Carbon/Argon/Neon

**New direction 3 — local defaults (verbatim):**

> A local default for every tier (no cloud-only tier default)? Expect local for
> embedding/decision - consumer local hardware won't support the models expected
> above fast tier

These three directions amend the pre-ruling readings: the provider table names
are now **user-supplied** (no longer "illustrative unknowns"); the local-default
rule is **embedding/decision local always; generative local where hardware
supports it, explicitly opted into a hosted provider above the fast tier**; and
the fresh-install default `ai-disabled` is delivered by a **setup flow** that the
gate-2 spec must plan (with its own candidate properties, review §7.8).

---

### 3.3 Boundary-default confirmation (user, 2026-12-28, gate 2)

The user adopted the three proposed boundary defaults verbatim ("Take recommended
on above"):

1. **A reference node written into a document body** (`link`/`embed`/`crosslink` —
   a wiki link inserted in a paragraph): **document-flow write (`full`)** —
   classify by what is authored; *resolving/re-syncing existing reference edges
   and cross-links* is interlinking (`support-only`).
2. **Document metadata and structure** — title/tags/author properties and
   re-ordering (`doc-head`/`next-section`/`doc-child`) edits: **document flow**.
3. **Generalization** — the document-flow criterion applies to **every
   AI-bearing app** (each declares its own document flow: Runestone ecosystem
   graph / run records, Emerald source files, Horoscope dashboard definitions,
   Familiar facts table vs task list, …), not only Gnosis-stored data.

These are folded into the gate-2 spec (`docs/specs/unified-design-guide.md`
§4.2.1.1 and §4.2.2) and no longer open items.

---

### 3.4 Ultra-tier ruling (user, 2026-12-28, post-landing amendment)

Recorded verbatim:

> Place Astra/Fable into a special 'Ultra' tier - while they would presumably be
> perfectly capable in the 'heavy' role and the user should have the quick
> ability to 'promote' a heavy task to that level, leveraging the capability
> difference between Opus/Fable or Sol/Astra is not a current design
> consideration and it is likely the SotA will have moved on by the time
> implementation has progressed that far. For the non-Claude/Google/ChatGPT
> models the current plan is to view the open-weight community as a collective -
> few of the smaller labs have enough different models to fill all three
> designations.

**Operational reading folded into the spec (§4.3, amendment 2026-12-28):**

- The model-tier vocabulary gains a fourth, **special** rung: **`fast < mid < heavy < ultra`**.
  `ultra` holds **Anthropic Fable** and **OpenAI Astra**; the three primary
  designations keep the default heavy-role models (Anthropic Opus, OpenAI Sol,
  Google Neon, the open-weight collective's Kimi).
- **The user can quickly "promote" a heavy task to `ultra`** (per-call, explicit,
  recorded). The suite does **not** design around the capability difference
  between a heavy model and an ultra model (Opus/Fable, Sol/Astra) — no task
  classification, routing, or evaluation may depend on it. Ultra is not
  automatic (no silent upgrade); promotion never changes authority.
- **Open-weight collective:** the non-Anthropic / non-Google / non-OpenAI models
  (DeepSeek, Moonshot and other open-weight labs) are viewed as **one collective
  filling the three primary designations** (fast / mid / heavy) — few of the
  smaller labs have enough different models to fill all three individually. The
  guide's examples are per-designation config: DS Flash Low → fast, DS Flash
  High → mid, Kimi → heavy. The collective's `ultra` designation is not
  designated (open).
- **Google's `ultra` designation is unnamed** (Gemini 4 Carbon / Argon / Neon =
  fast / mid / heavy) — carried as an open item.
**Supervisor design choices under the ruling (not stated in it — confirm or correct):**
`tierCeiling` absent now resolves to `ultra` (was `heavy`); the operator may cap lower (e.g.
`heavy`) to forbid promotion; a shift outside the bounds refuses `ModelTierUnavailable` with
reason `tier-not-permitted`; `ValidationError {field:'tierCeiling'}` for out-of-order bounds; a
promotion records `tier`/`promotedFrom` on the call record and appends an audit-ring entry
(UDG-L13 extended); a tier request is available on both surfaces within the bounds; and the
ruling's "not a *current* design consideration" is written as a standing prohibition.

---

### 3.5 Provider-slate correction and the pricing sanity check (user, 2026-12-28)

Recorded verbatim:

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

**Operational reading folded into the spec (§4.3, amendment 2026-12-28):**

- **Google slate (revised):** `fast` = **Gemini 3.X Flash** (the older Flash series fills the
  fast tier); `mid` = **Hydrogen**, **Helium** (~$1.50/1M); `heavy` = **Carbon** ($4.00/1M),
  **Neon** ($3.00/1M); **`ultra` = none** — Google does not release an Ultra-tier model
  currently. (The pre-amendment "Gemini 4 Carbon/Argon/Neon" mapping is superseded; Argon is
  not in the supplied slate.)
- **Open-weight collective's `ultra`:** **none currently** — no open-weight model benchmarks in
  the ultra tier.
- **New SHOULD rule (UDG-M11): pricing sanity warning at model selection** — the app SHOULD look
  up the selected model's quoted API price (per 1M tokens, input rate) where the provider
  exposes one, and surface a **non-blocking warning** when the price is out of line with the
  tier's expected band: **fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A**. Best-effort
  only: no network / no price quote ⇒ no warning; the selection is never blocked; local models
  have no API price and are never warned; the operator may disable the lookup. New candidate
  **ACP-30 → register row UDR-30** (register 29 → 30 rows).
- **Supersedes:** the Google bullet and the "(unnamed — open)" / "(not designated — open)" cells
  of §4.3.3; §7.1 open items 1–2 (both resolved: none currently).

**Supervisor design choices and readings under the ruling (not stated in it — confirm or
correct):** the warning identifier `ModelPricingOutOfBand {tier, model, pricePerMillion, band}`;
reading the compared quote as the **input rate per 1M tokens**; the check being
model-selection-time only, best-effort (no network / no quote ⇒ no warning), operator-disableable,
telemetry-free, and never a refusal; local models never warned; `ultra` never band-warned; and the
note that **Argon is not in the supplied Google slate**.

---

### 3.6 The middleman presentation layer (user, 2026-12-28)

Recorded verbatim:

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

**Operational reading folded into the spec (§4.7, amendment 2026-12-28):**

- **Default non-exposure (UDG-C8):** the user is **not**, by default, given direct view access to
  the **conversation log**, the **primary model's output**, or **chain-of-thought reasoning**.
  The user sees the **presentation layer** (UDG-C9–C11). A **debug view** exists only as an
  **operator-gated, GUI-only (D4 carve-out), audited** affordance, **off by default**.
- **The middleman (UDG-C9):** a per-app component that **reads the main model's output,
  reasoning and actions** and writes (a) a **per-session mini-wiki** and (b) the **running
  summary** (the presentation layer: current state, assumptions, open questions, goals/TODOs).
  It **defaults to the `fast` tier** (`tierDefault: fast`), user/operator shiftable within the
  tier bounds (UDG-M2). Its writes are **session/derived state, not the app's document flow** →
  `support-only` (never `full`); it never changes authority (UDG-M6).
- **The mini-wiki (UDG-C10):** per-session, session-scoped, stored locally (D2), **referenceable
  by the main model or sub-agents** through the app's store/agent tools; not the app's document
  flow.
- **The running summary (UDG-C11):** **interactable by the user** — answering open questions,
  confirming/correcting assumptions, editing goals/TODOs — with the user's interactions visible
  to the middleman and the main model; rendered as pane/stage output (P-2) into declared nodes;
  it replaces the chat-log as the default UI.
- **No AI-only surface (UDG-C12):** when **no AI-backed tool is running** (any level below
  `support-only`, `ai-disabled`, or no provider) the middleman **has nothing to present** — it
  works at `support-only` or higher, the floor of the tools it presents (see the user correction
  below); the presentation layer degrades to its last committed summary (read-only) or to
  pre-authored panes; the stored summary stays readable; the app stays usable.

**User correction (2026-12-28, same day — verbatim):**

> Note that the middleman only working at Support-only or higher tiers is irrelevant
> because the LLM tools it is middlemanning *for* would inherently be support-only
> too

**Reading folded in (with the user's clarification "* support-only or higher"):** **the
middleman works at `support-only` or higher** — that is the same floor as the LLM tools it
presents (they are inherently `support-only` or above), so it adds **no extra level requirement
of its own** (its floor is the tools' floor, not an independent gate). At a level below
`support-only` it does not run, and neither do the tools it would present; the app-side
consequence is the no-AI-only-surface degradation (UDG-C12). Its writes are session/derived
state — a `support-only` classification, never `full`.

**Supervisor design choices under the ruling (not stated in it — confirm or correct):**
`tierDefault: fast` as a spec-level component default; the debug view being **operator-gated,
GUI-only, audited, off by default** (the ruling says only "may have debug access"); the
mini-wiki's session lifetime and local store; the middleman's audit/record; the "no AI-only
surface" degradation rule; and the open question of **Familiar** (its pinned conversation
surface is carved out — U7 must settle whether Familiar's chat GUI remains primary or becomes a
middleman-presented summary).

---

### 3.7 Familiar's exception status and the business-case rationale for the chatbox ban (user, 2026-12-28)

Recorded verbatim:

> Whether Familiar will end up being an exception to the 'no-context chatbox' rule
> is TBD, but whatever interaction-start presentation is chosen it will still be
> using this middleman presentation format.
> For clarification, part of the business case ideation for the 'do anything'
> chatbox ban is that the user implicitly *already has one* via the MCP ports and
> this being the standard UI for the model providers themselves, which the user
> implicitly can use instead. A user entering one of the relatively specialized
> Auspicion Suite apps can be presumed to already want a more concretely
> sandboxed/structured UX

**Operational reading folded into the spec (§4.4, §4.7, amendment 2026-12-28):**

- **Familiar:** whether it is an exception to the no-context-chatbox rule (P-1) is **TBD** —
  its interaction-start presentation is undecided; **whatever is chosen, Familiar uses the
  middleman presentation format (UDG-C9–C11)**. The anchored-conversation shape recorded in
  UDG-C4 is now a **conditional candidate**, not a decided exemption.
- **Rationale for P-1 (recorded, not a new rule):** the generalized "do-anything" chatbox is
  already available to the user through the **MCP ports** and through the model providers' own
  standard UIs; a user entering a specialized Auspicion Suite app is presumed to want a more
  concretely **sandboxed / structured** UX.

---

### 3.8 Mini-wiki persistence modes + confirmation of the open items (user, 2026-12-28)

Recorded verbatim:

> Mini-wiki persistence should have user config options: immediate wipe when user
> wraps the session (as a specific gesture, not ex. closing the app), managed
> close-out where the middleman takes user-presented and uncorrected (i.e.
> implicit/explicitly approved) information and commits it and its relevant
> backing records as main project facts, and archival, where the entire mini-wiki
> is left alive in the background for later reference (set configurable
> guardrails for total size that prompt user for cleanup or auto-discard by date).
> Confirm all other listed opens

**Operational reading folded into the spec (§4.7, amendment 2026-12-28):**

- **UDG-C13 — session close-out persistence, user-configurable, three modes:**
  1. **immediate wipe** — at the user's **session-wrap gesture** (a specific gesture; **not** closing
     the app) the mini-wiki and its backing records are deleted at once;
  2. **managed close-out** — at the wrap gesture the middleman commits the **user-presented and
     uncorrected** information (explicitly or implicitly approved) **and its relevant backing
     records as main project facts** (a fact-store write — outside the document flow, so
     `support-only`; gated by `approvalRequired` like any AI-origin write);
  3. **archival** — the entire mini-wiki stays alive in the background for later reference, under
     the guardrails of UDG-C14.
  Closing/exiting the app is **not** a session wrap and never triggers a wipe or commit.
- **UDG-C14 — archival guardrails:** configurable guardrails on the **total archived mini-wiki
  size** — on crossing the cap, **prompt the user for cleanup** or **auto-discard by date** (the
  policy is configurable).
- **"Confirm all other listed opens":** the §7.1 supervisor design choices are **CONFIRMED** (all of
  Ultra's derivations, all of the pricing ruling's derivations, all of the middleman's
  derivations, and the Familiar TBD + middleman-format rule).

**Supervisor design choices under this ruling (not stated in it — confirm or correct):** the
**default mode** (proposed: **immediate wipe** — fail-safe, data-minimising); a **default archival
cap and policy** (proposed: a configurable cap with **prompt-for-cleanup** as the default policy);
`approvalRequired` gating of the managed close-out commit; the commit **record + provenance**
(which items were committed, from which session); and the mini-wiki's **archived-listing +
user-deletable** surface.

---

## 4. Why this is a gate-1 proposal

The guide pins behavior that is (a) suite-wide and cross-tool — it changes the
UX/AI contract of every UI-bearing app — and (b) not yet present in
`docs/decisions.md` or `docs/specs/*.md` (the existing trackers carry the
Provident foundation pattern, the Augur broker, MCP-GUI parity D4, and
per-tool AI features such as Gnosis's "light LLM proposes, deterministic code
disposes" and Emerald's export semantics, but none of them pins AI-tooling
levels, model-tier presets, or the no-chatbox rule). It therefore runs the
proposal-review gate before any decision row is written or any tool spec is
amended.

---

## 5. Inputs for the review

- `AGENTS.md` — D1–D4 constitution, gate topology, doc conventions.
- `docs/specs/unified-design-guide-proposal.md` — this document (§2 verbatim,
  §3 scoping answers).
- `docs/architecture-overview.md`, `docs/decisions.md`,
  `docs/integration-matrix.md`, `docs/pending.md`.
- Tool contracts: `docs/specs/astrographer.md`, `docs/specs/emerald.md`,
  `docs/specs/gnosis.md`, `docs/specs/familiar.md`, `docs/specs/astral.md`,
  `docs/specs/firmament.md`, `docs/specs/augur.md`, `docs/specs/solomon.md`,
  `docs/specs/horoscope.md`, `docs/specs/zodiac.md`,
  `docs/specs/provident-cordis.md`, `docs/specs/provident-dsl.md`.
- Adjacent tool repos under `/media/ryanr/Shared Files/Projects/`:
  `Provident-Electron`, `Provident-Node`, `Provident-Storeroom`, `Emerald`,
  `Augur`, `Runestone`, `Astrographer`, `Gnosis`.
