# Horoscope — Per-Component Behavior Contract

- **Document ID**: `HOROSCOPE-SPEC-001`
- **Component**: Horoscope (PLANNED) — configurable dashboard app collating
  information from other apps and services for central management
- **Status**: DRAFT — per-component contract, 2026-09-01; **amended 2026-12-29 by
  `UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U8)**
- **Related docs**: `docs/architecture-overview.md` (§4.3 registry, §5.2 Layer 2,
  §6 cross-cutting, §7 integration summary, §8 open questions);
  `docs/integration-matrix.md` (§3.2 edges #30/#31/#32, §4.2 interconnection
  layers, §5 MCP-GUI parity, §7 open questions);
  `docs/decisions.md` (D1–D4, NEW-COMPONENTS-3, MCP-SURFACE-DEFERRED,
  D4-CARVEOUT-SCOPE, **`UNIFIED-DESIGN-GUIDE-001`**, **`MODEL-CATALOG-001`**,
  FAMILIAR-AGENT-EXECUTION-OWNERSHIP);
  **`docs/specs/unified-design-guide.md`** (`UNIFIED-DESIGN-GUIDE-001` — the
  suite-level contract of record for the AI capability level and
  `approvalRequired`, the document-flow criterion, model tiers, the
  no-context-chatbox rule and the presentation layer in place of a chat log, and
  the approval family; **this amendment is its deferred unit U8**, guide §1.3 +
  §5);
  **`docs/specs/centralized-model-catalog-review.md`** +
  `docs/specs/centralized-model-catalog-proposal.md` (`MODEL-CATALOG-001` — the
  shared model catalog and the per-host provider-credential vault; Horoscope
  `MAY` read the catalog, absence degrades, and no catalog unit is required of
  it, guide §5 note);
  `docs/specs/familiar.md` (§4.4.1 — the agent-execution-authorization carve-out
  this contract's §4.3/§4.5 now match, user decision UD-4);
  `docs/pending.md` (open items #2, #13).

---

## 1. Status

**DRAFT — per-component contract, 2026-09-01; amended 2026-12-29 by
`UNIFIED-DESIGN-GUIDE-001` + `MODEL-CATALOG-001` (unit U8).**

Horoscope is a **PLANNED** component (registry §4.3; matrix §3.1), added to the
suite by decision **NEW-COMPONENTS-3** (2026-09-01). This contract is the
top-level behavior contract that the Horoscope project's own repo must honor. It
is a documentation deliverable only — no code, no tests. It pins the dashboard
model, the Augur-event-driven TODO capture, the agent-based task grading +
execution, the data-source model, and the MCP surface, and it enumerates every
documented fail-state so a TestWriter can derive all states and fail-states from
it.

Two items remain OPEN and block finalization; this contract pins a **provisional
shape** for each and flags it (see §7): the **data-source model** (pending #13)
and the **exact MCP surface** (pending #2, decision MCP-SURFACE-DEFERRED). The D4
security-configuration carve-out scope (pending #10) is RESOLVED (decision
D4-CARVEOUT-SCOPE; **amended 2026-12-28 by `UNIFIED-DESIGN-GUIDE-001` and again by
`MODEL-CATALOG-001`**).

**The 2026-12-29 amendment (unit U8 — `UNIFIED-DESIGN-GUIDE-001` +
`MODEL-CATALOG-001`).** This is the guide's deferred per-app unit **U8**
(guide §1.3, §5 matrix, §7.3). It changes **four** things and nothing else:

1. **The UD-4 reversal — agent-execution authorization is GUI-only on both
   surfaces.** Enabling the agent (grading and/or execution) and its "simple
   enough" threshold is a **D4 carve-out** (operator-gated, audited, never
   MCP-settable and never MCP-readable). The pre-amendment sentence at §4.3 that
   the opt-in "is reachable through both the GUI and MCP" **is reversed** (§4.3),
   and `horoscope_set_todo_agent` is **split into a read tool and a set tool**
   (§4.5): the read tool is MCP-exposed, the set operation has no MCP tool. The
   reversal **edits exactly two of the pre-existing pinned claims** (the §4.3
   opt-in paragraph and the §4.5 table row — `:306-309` and `:464` of this
   contract as it stood on 2026-12-28); the **§4.1 layout-configuration sentence
   is untouched** — it is a non-security feature and stays MCP-reachable (guide
   review §6.1 / §6.7: the `:172` site named in an earlier correction is the
   layout-configuration sentence, not an agent-opt-in site). Everything else the
   amendment adds is a **new** clause, not a reversal.
2. **The AI capability level, `approvalRequired`, the tier bounds, and the
   catalog read** (§4.3.4) — new.
3. **The presentation and interaction obligations** — P-1/P-2/P-3, the middleman
   presentation layer, and the no-AI-only-surface rule (§4.6) — new.
4. **The §6 fail-states** — `AiLevelDenied` (§6.10), `ModelTierUnavailable`
   (§6.11), the extended carve-out condition (§6.8), and the Property-register
   obligations inherited from the guide's §6.2 (§6.10/§6.11 closing notes).

The two OPEN items above are **not** closed by this amendment.

---

## 2. What the proposal asks

Horoscope is a **configurable dashboard app collating information from other
apps and services for central management** (registry §4.3). Its design goals, per
the registry, the integration summary (architecture-overview §7), and decision
NEW-COMPONENTS-3:

1. **Central-management dashboard.** Horoscope is the suite's central
   management surface: it collates information from other apps and services so a
   user can manage the suite from one place.
2. **Configurable.** The dashboard is configurable — the user chooses which
   widgets to display, which data sources feed them, and the layout.
3. **Value realized through the interconnection layer.** Horoscope is a Layer-2
   application whose value is realized through the interconnection layer: it
   **collates via Augur** (registry §4.3; architecture-overview §5.2). Its core
   is a user-facing dashboard (D2 local-first), but its data comes from other
   tools through the event backbone and data-source edges.
4. **Local-first (D2).** Horoscope must run fully self-hosted (local and/or
   intranet) with no cloud dependency for its core dashboard function. It works
   standalone and gains utility when connected (D3).
5. **MCP-GUI parity (D4).** All non-security design features must be reachable
   through both the GUI and optionally exposable MCP endpoints. Security
   configuration is a carve-out and is GUI-only: **data-source credentials**
   (§4.5) and — as amended 2026-12-29 — **the AI tooling configuration and the
   agent-execution authorization** (the agent opt-in, `approvalRequired`, the
   tier bounds and mapping, the per-tool default override, and the audit view;
   §4.3, §4.5, guide §4.2.8 `UDG-L17` items 1 and 2). The parity rule is
   **qualified for AI features and never for the rest**: at `ai-disabled` no
   AI-backed tool is reachable on either surface, at `non-generative-only` no
   generative AI-backed tool is reachable while embedding/decision tooling stays
   reachable on both, and **every non-AI feature of Horoscope stays reachable on
   both surfaces at every level** (guide §4.2.7 `UDG-L16`).

**The example use case (authoritative — pins Horoscope's core behavior,
`docs/pending.md` #13):**

> Horoscope can be configured to listen to Augur events for a TODO entry (e.g.
> a user taking notes using Astrographer entering `TODO: Research Apache
> Iceberg`) and cache it to a displayed to-do list and/or run agents to grade
> task difficulty and address it immediately if simple enough.

This pins three core behaviors, each a distinct contract section:

1. **Augur-event-driven TODO capture** (§4.2) — Horoscope subscribes to Augur
   events and detects TODO entries (e.g. a `TODO:` prefix in a note/event from
   Astrographer or another tool). It caches these to a displayed to-do list.
2. **To-do-list widget** (§4.2.4) — a dashboard widget that displays the cached
   TODO items.
3. **Agent-based task grading + execution** (§4.3) — Horoscope can optionally
   run agents to grade a task's difficulty; if a task is simple enough, an agent
   addresses it immediately (executes it), rather than leaving it on the list.

**What this contract does NOT cover.** Horoscope's own source, tests, or
implementation. The agent runtime that grades/executes tasks is owned by
Horoscope's own repo (the suite has no shared agent-execution contract); this
contract pins Horoscope's grading/execution behavior and its fail-states at the
boundary. Augur's event transport is owned by the Augur contract
(`docs/specs/augur.md`); this contract pins Horoscope's subscribe/detect/cache
side. The data-source tools' (Astral, Astrographer, Alchemist) query surfaces are
owned by their own contracts; this contract pins Horoscope's collation side.
The suite-level **AI capability level**, **`approvalRequired`**, the **model
tiers**, the **approval family** and the **presentation layer** are governed by
`UNIFIED-DESIGN-GUIDE-001`; this contract cites them and pins only what binds
Horoscope (§4.3.4, §4.6).

---

## 3. Feasibility verdict

**Verdict: FEASIBLE — PLANNED, with two OPEN items that must resolve before the
contract is final.**

Horoscope is architecturally well-scoped and consistent with the ACTIVE
decisions. The local-first core (D2) is straightforward: a Layer-2 dashboard app
that collates data from other tools and displays configurable widgets. The
interconnection edges are all PLANNED and their mechanisms are already pinned in
the matrix (`docs/integration-matrix.md` §3.2): Augur events (#30), MCP/HTTP
data sources (#31), and Alchemist plugin-repository status (#32).

**Feasibility risks / conditions:**

1. **Data-source model is OPEN** (`docs/pending.md` #13). How Horoscope
   configures and collates data from other apps/services (which sources, what
   query/event surface, the dashboard widget model) is unspecified. This is the
   largest design gap. The example use case pins the TODO-capture behavior, but
   the general data-source model (beyond TODO capture) is not yet pinned. This
   contract pins a **provisional** data-source model (§4.4) to be reconciled when
   #13 resolves.
2. **MCP surface is OPEN** (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED).
   D4 requires parity, but the exact MCP tool set is not enumerated. This
   contract enumerates a **PROVISIONAL** MCP surface (§4.5) to be reconciled when
   #2 resolves.
3. **D4 carve-out scope is RESOLVED** (decision D4-CARVEOUT-SCOPE). The precise
   set of "security configuration features" blocked from MCP is the minimum set
   (Firmament auth, Augur broker creds, TLS/secret management) + per-tool
   additions. This contract pins the minimum set for Horoscope (§4.5) per the
   matrix §5 minimum: **data-source credentials** (the credentials used to reach
   a collated data source) are GUI-only.
4. **Agent-based execution is a design risk.** The suite has no shared
   agent-execution contract; Horoscope's "run agents to grade and execute tasks"
   behavior (§4.3) is novel and carries safety/authorization risk. It is
   feasible as an opt-in, per-widget capability, but the execution safety model
   (what an agent may do, under what authorization) is a design gap (§7.3). The
   grading-only path (no execution) is low-risk and fully feasible. **Amended
   2026-12-29 (U8):** the **authorization position** is settled — enabling the
   agent is a **D4 carve-out, GUI-only on both surfaces** (§4.3, §4.5; guide
   `UDG-L17` item 2), and Horoscope's opt-in per-widget execution is a **member
   of the guide's approval family** (§4.2.5 `UDG-L14`) and carries the shared
   minimum (§4.3.3). What remains open is the rubric and the execution
   credentials, not the D4 class of the act.
5. **Dependency on Augur.** Horoscope's TODO-capture core depends on Augur being
   available (edge #30). Per D2, Horoscope must still function standalone (the
   dashboard and manual data sources work without Augur); the Augur-driven TODO
   capture is an additive, connected capability. This is consistent with D3
   (interconnection is additive).

**Conclusion.** Horoscope is feasible as specified. The two OPEN items
(data-source model #13, MCP surface #2) are design-completion gaps, not
architectural blockers; the PROVISIONAL pins in this contract keep the TestWriter
unblocked. The agent-execution safety model (§7.3) is the highest-risk open item
and should be resolved before the execution path is built.

---

## 4. Behavior contract

This is the concrete contract a TestWriter can derive states and fail-states
from. Section numbering is referenced throughout the rest of this document.

### 4.1 The dashboard model

Horoscope is a **configurable dashboard**. A dashboard is a collection of
**widgets** arranged in a **layout**, each widget bound to a **data source**.

**Dashboard identity.** A Horoscope instance has one or more **dashboards**.
Each dashboard has a stable **dashboard id** (a string, unique within the
instance) and a **name**. A dashboard is in exactly one of:
- **ACTIVE** — displayed and live (widgets render and refresh).
- **DISABLED** — configured but not displayed; widgets do not render or refresh.

**Widget.** A widget is a display unit bound to a data source. Each widget has a
stable **widget id** (unique within its dashboard), a **type** (e.g.
`todo-list`, `data-table`, `status`, `metric`), a **title**, a **data-source
reference** (which data source feeds it, §4.4), and a **refresh policy** (how
often it refreshes; see below). A widget is in exactly one of:
- **ACTIVE** — rendering and refreshing.
- **PAUSED** — configured but not refreshing (retains last-rendered data).
- **ERROR** — its data source is unreachable or returned an error (§6.5); the
  widget shows its last-good data (if any) plus an error indicator.

**Layout.** The layout is a grid of widget placements. Each placement has a
**position** (row, column) and a **size** (width, height). Layout is
configurable: the user can add, remove, move, and resize widgets. Layout
configuration is a non-security feature and is reachable through both the GUI
and MCP (D4, §4.5).

**Refresh policy.** Each widget has a refresh policy: `manual` (refresh only on
explicit request) or `interval` (refresh every N seconds, configurable, default
60). A widget with an `interval` policy refreshes by re-querying its data source
(§4.4) or by consuming new events (for event-driven widgets, §4.2).

**Dashboard operations (each with a GUI and MCP form, §4.5):**
- **List dashboards** — return all dashboards with their state.
- **Get dashboard** — return a dashboard's widgets, layout, and state.
- **Create dashboard** — create a new dashboard (ACTIVE by default).
- **Delete dashboard** — remove a dashboard and its widgets.
- **Enable/disable dashboard** — transition ACTIVE↔DISABLED.
- **Add/remove widget** — add a widget bound to a data source, or remove one.
- **Move/resize widget** — change a widget's layout placement.
- **Pause/resume widget** — transition ACTIVE↔PAUSED.
- **Refresh widget** — force a refresh of a widget's data.

**State-transition validity.** The valid dashboard transitions are exactly
ACTIVE→DISABLED and DISABLED→ACTIVE. The valid widget transitions are exactly
ACTIVE→PAUSED, PAUSED→ACTIVE, and (any)→ERROR. Any other transition is invalid
and rejected (§6.6).

### 4.2 Augur-event-driven TODO capture

This is the first pinned core behavior (use case, §2). Horoscope subscribes to
Augur events, detects TODO entries, and caches them to a displayed to-do list.

#### 4.2.1 Event subscription

Horoscope subscribes to Augur channels to receive events that may contain TODO
entries. The subscription is **configurable**: the user configures which
channels Horoscope listens to (e.g. `astrographer.note.created`,
`astrographer.document.updated`, or a wildcard over a source namespace). The
default subscription is **provisional**: Horoscope subscribes to all channels
whose first segment is a registered suite tool id (per the Augur source-tool id
list, `augur.md` §4.2.1) and whose event `type` is a note/document content event.
The exact default channel set is a design gap (§7.1) and is flagged.

**Subscription contract (Horoscope side).** Horoscope uses Augur's subscribe
mechanism (`augur.md` §4.5.1 `augur_subscribe`). It MUST be idempotent with
respect to `event_id` (Augur delivery is at-least-once, `augur.md` §4.1): a
duplicate `event_id` MUST NOT create a duplicate TODO item (§4.2.3).

#### 4.2.2 TODO-detection rule

Horoscope detects a TODO entry in an event's `payload` by a **detection rule**.
The canonical rule is **provisional** and configurable:

- **Default rule:** a TODO entry is detected when the event `payload` contains a
  text field (e.g. `text`, `content`, `body`, `note`) whose value contains a
  line matching the prefix `TODO:` (case-insensitive) at the start of a line. The
  TODO text is the remainder of that line after the `TODO:` prefix (trimmed).
  Example: a note containing `TODO: Research Apache Iceberg` yields a TODO item
  with text `Research Apache Iceberg`.
- **Configurability:** the detection rule (the prefix, the field(s) scanned, and
  case sensitivity) is configurable per subscription. The default prefix is
  `TODO:`.

**Detection output.** A detected TODO entry yields a **TODO item** with:
- `item_id` — a stable id (derived from the source `event_id` + a per-event
  occurrence index, so multiple TODOs in one event are distinct items).
- `text` — the TODO text (the remainder after the prefix).
- `source_event_id` — the `event_id` of the originating Augur event.
- `source_tool` — the event `source` (e.g. `astrographer`).
- `source_channel` — the event `channel`.
- `created_at` — the event `timestamp`.
- `status` — one of `OPEN`, `IN_PROGRESS`, `DONE`, `DISMISSED` (§4.2.3).

**Non-detection.** An event whose payload has no matching line is NOT a TODO
entry; it produces no item and is not cached (§6.2).

#### 4.2.3 The TODO cache

Detected TODO items are stored in a **TODO cache** (persistent within the
Horoscope instance). The cache is the backing store for the to-do-list widget
(§4.2.4).

**Cache semantics.**
- **Create:** a detected TODO item is added to the cache with status `OPEN`.
- **Idempotency:** processing the same `event_id` twice MUST NOT create a
  duplicate item. The cache is keyed by `item_id` (derived from `event_id` +
  occurrence index, §4.2.2); a re-processed `event_id` is a no-op for already-
  cached items (§6.2).
- **Update:** a re-detected TODO with the same `item_id` but different `text`
  (e.g. the note was edited) updates the cached item's `text` and bumps a
  `last_modified_at`; it does NOT reset `status` (§6.2).
- **Status transitions:** the valid transitions are exactly OPEN→IN_PROGRESS,
  OPEN→DONE, OPEN→DISMISSED, IN_PROGRESS→DONE, IN_PROGRESS→OPEN,
  IN_PROGRESS→DISMISSED, DONE→OPEN, DISMISSED→OPEN. Any other transition is
  invalid and rejected (§6.6). A task that is executed immediately (§4.3) is
  transitioned to `DONE` (or `DISMISSED` if the agent declines) rather than left
  `OPEN`.
- **Retention:** cached items are retained until explicitly deleted or
  transitioned to `DONE`/`DISMISSED`. There is no automatic purge by default
  (retention is a design gap, §7.1).

**Cache operations (each with a GUI and MCP form, §4.5):**
- **List items** — return cached TODO items, optionally filtered by `status`.
- **Get item** — return a single item by `item_id`.
- **Update item status** — transition an item's `status` (subject to §4.2.3
  validity).
- **Delete item** — remove an item from the cache.
- **Clear done/dismissed** — remove all `DONE`/`DISMISSED` items.

#### 4.2.4 The to-do-list widget

The **to-do-list widget** is a dashboard widget (type `todo-list`, §4.1) that
displays the cached TODO items. It is the second pinned core behavior (use case,
§2).

**Widget behavior.**
- The widget renders the cached TODO items, grouped or filtered by `status`
  (configurable; default shows `OPEN` and `IN_PROGRESS`).
- The widget refreshes per its refresh policy (§4.1): on an `interval` policy it
  re-reads the cache; on a `manual` policy it refreshes on explicit request. It
  also updates immediately when a new TODO item is cached (§4.2.3) or when an
  item's status changes.
- The widget exposes the cache operations (§4.2.3) through its GUI form and the
  corresponding MCP tools (§4.5).

**Widget states.** The widget is in exactly one of the widget states (§4.1):
ACTIVE, PAUSED, or ERROR. A to-do-list widget is in ERROR only if its backing
cache is unavailable (§6.5); the cache is local to the Horoscope instance, so
this is a rare fail-state.

### 4.3 Agent-based task grading + execution

This is the third pinned core behavior (use case, §2). Horoscope can optionally
run agents to grade a task's difficulty; if a task is simple enough, an agent
addresses it immediately (executes it), rather than leaving it on the list.

**Opt-in.** Agent-based grading and execution are **opt-in per widget** (or per
dashboard). A to-do-list widget with agent grading enabled runs the grading
agent on newly cached `OPEN` items; a widget with agent execution enabled may
execute simple tasks. Both are OFF by default. **Amended 2026-12-29 (U8, user
decision UD-4) — this reverses the pre-amendment sentence that called the opt-in
a non-security feature "reachable through both the GUI and MCP":** the opt-in —
enabling agent grading and/or execution, and setting the "simple enough"
threshold (§4.3.2) — is a **D4 carve-out** (guide §4.2.8 `UDG-L17` item 2: "the
agent-execution authorization those decisions guard"). It is an
**operator-gated, audited, GUI-only** act: reachable on the **GUI only**, and
**never MCP-settable and never MCP-readable**. No MCP tool enables, disables,
edits, or reads the opt-in or the threshold (§4.5, §6.8). Whether a widget's
grading/execution is enabled, and which threshold applies, is disclosed to an
MCP caller only through the **read** tool `horoscope_get_todo_agent` (§4.5).
This is the **same D4 class** `docs/specs/familiar.md` §4.4.1 pins for the
agent-execution authorization Familiar delegates to this contract (decision
FAMILIAR-AGENT-EXECUTION-OWNERSHIP); the suite now holds one position for one
class of act.

**Approval-family membership.** Horoscope's opt-in per-widget execution is a
**member of the guide's approval family** (§4.2.5 `UDG-L14`, member three of
four): **not a queue** — an operator opt-in scope plus a per-execution audit
trail — and it carries the **family's shared minimum** as that minimum applies to
a non-queue member (§4.3.3). The opt-in is a **setting**, not a staged change:
Horoscope **declares its gated-tool set and review queue as empty** (guide
§4.2.1's declaration duty, discharged here) — there is no staged write to review
— and it **carries no exemption**, because an exemption would make an inert
`approvalRequired` flag legal, which is what guide `UDG-L2(c)` forbids. The
consequence, stated in §4.3.4: `StagedAwaitingApproval` (guide §4.2.6 `UDG-L15`)
is **not** a Horoscope fail-state, and **`approvalRequired: true` refuses at the
settings write** (`ValidationError {field:'approvalRequired'}`) until Horoscope
declares a gated write and a review queue (guide §4.2.1 — "not a permanent
refusal").

#### 4.3.1 Difficulty-grading model

When enabled, Horoscope runs a **grading agent** on a newly cached `OPEN` TODO
item. The grading agent produces a **difficulty grade** for the item.

**Grade model (provisional).** A difficulty grade is one of:
- `SIMPLE` — the task is simple enough to address immediately.
- `MODERATE` — the task is addressable but not trivially simple.
- `COMPLEX` — the task is complex and should remain on the list.

The grading agent returns a grade plus an optional **rationale** (a short
string). The exact grading rubric (what makes a task SIMPLE vs MODERATE vs
COMPLEX) is a design gap (§7.3) and is flagged; the grade model above is the
provisional contract.

**Grading states.** A TODO item's grading state is one of:
- `UNGRADED` — not yet graded (default for a newly cached item when grading is
  enabled but not yet run).
- `GRADED` — graded; the grade is recorded on the item.
- `GRADING_FAILED` — the grading agent failed (§6.3); the item remains `OPEN` and
  ungraded.

**Grading trigger.** Grading runs when a new `OPEN` item is cached (§4.2.3) and
the widget has grading enabled. Grading is asynchronous: the item is cached as
`OPEN`/`UNGRADED` immediately, and the grade is recorded when the agent returns.

#### 4.3.2 The "simple enough" threshold

The **"simple enough" threshold** is the rule that decides whether a graded task
is addressed immediately. The provisional threshold: a task is addressed
immediately if and only if its grade is `SIMPLE`. The threshold is **configurable
per widget** (e.g. a widget may be configured to also execute `MODERATE` tasks,
or to execute nothing). The default threshold is `SIMPLE`-only. **Amended
2026-12-29 (U8):** setting or changing the threshold is part of the **agent
opt-in act** — a GUI-only D4 carve-out, never MCP-settable (§4.3, §4.5); an MCP
caller may only **read** the resulting threshold through
`horoscope_get_todo_agent`.

**Threshold states.** A graded item is in exactly one of:
- `PENDING` — graded but not yet decided (transient; the decision is made when
  the grade is recorded).
- `ADDRESSED` — the item met the threshold and was executed (§4.3.3).
- `KEPT` — the item did not meet the threshold (or execution is disabled) and
  remains on the list.

#### 4.3.3 Immediate-execution path

When a graded item meets the threshold (§4.3.2) and execution is enabled, an
**execution agent** addresses the task immediately.

**Execution contract (provisional).** The execution agent performs the task and
reports a result. The result is one of:
- `SUCCESS` — the task was completed; the item is transitioned to `DONE`.
- `DECLINED` — the agent declined to execute (e.g. insufficient authorization or
  context); the item is transitioned to `DISMISSED` (or left `OPEN` per
  configuration).
- `FAILED` — the agent attempted but failed; the item is transitioned back to
  `OPEN` (or `IN_PROGRESS` per configuration) and the failure is recorded
  (§6.4).

**Execution authorization.** Execution is a **privileged** operation: an agent
executing a task acts on behalf of the user. The exact authorization model (what
an agent may do, under what credentials, with what audit trail) is a design gap
(§7.3) and is flagged. The minimum requirement is that execution is opt-in
(§4.3) and that every execution attempt is recorded in an **audit log** (which
agent, which item, which result, when).

**Amended 2026-12-29 (U8) — the D4 class of the authorization act, and the
family's shared minimum.** The **authorization act** (enabling grading and/or
execution, setting the threshold) is a **D4 carve-out, GUI-only on both surfaces**
(§4.3, §4.5, §6.8; guide §4.2.8 `UDG-L17` item 2). As a member of the guide's
approval family (guide §4.2.5 `UDG-L14`), Horoscope carries the **shared
minimum** as it applies to a **non-queue** member:

- **State machine** — *not applicable to this member*: no `pending` state exists
  (the opt-in is a scope; an execution is immediate, §4.3.3's execution states
  are the member's own machine). Nothing is staged, so nothing expires into
  `stale`.
- **Vocabulary** `approve | revise | reject` — *not applicable*: there is no
  review decision. `retry` is not an action anywhere in the suite: a re-run of a
  failed execution is a **new** execution with a new audit record, never a retry
  of a staged item.
- **No self-approval** — **binds**: an agent, LLM or MCP principal may never
  enable, widen, or read the opt-in; it is an operator-origin, admin-gated,
  GUI-only act. The principal that produced a task can never authorize its own
  execution.
- **No authority mutation before approve** — **binds in its analogue**: the
  opt-in scope creates no authority beyond itself; a disabled opt-in is no
  authority at all (both are OFF by default, §4.3); a failed or declined
  execution leaves the item as §6.4 states and grants nothing.
- **Expiry + bounded queue** — *not applicable*: there is no queue to bound.
- **Audit** — **binds**: every execution attempt writes one record to Horoscope's
  own **execution audit log** (which agent, which item, which result, when). That
  log is the app's own audit path and is **cited, not replaced** by the guide's
  level-audit ring (guide §4.2.3 `UDG-L13`). The opt-in change itself is an
  operator act and is audited as a level/settings change.
- **Metadata-only rendering** — **binds**: the opt-in/execution surface renders
  no candidate payload and no source text (metadata only); the audit view is
  GUI-only under the same carve-out (guide §4.2.8 item 1).

**Execution states.** A TODO item's execution state is one of:
- `NOT_EXECUTED` — no execution attempted.
- `EXECUTING` — an execution agent is running.
- `EXECUTED_SUCCESS` — execution succeeded (item → `DONE`).
- `EXECUTED_DECLINED` — execution declined (item → `DISMISSED` or `OPEN`).
- `EXECUTED_FAILED` — execution failed (item → `OPEN` or `IN_PROGRESS`).

**Fail-states of the execution path** are enumerated in §6.4.

#### 4.3.4 AI capability level, `approvalRequired`, model tiers, and the catalog read

**Added 2026-12-29 (U8; guide §4.2, §4.3).** Horoscope is an **AI-bearing app**:
its grading agent, its execution agent, and (once it has one) its middleman
(§4.6) make LLM calls. This contract is the suite's **PLANNED** per-component
contract — Horoscope has only a README today, so nothing below is implemented and
the host is not pinned; the rules are restated here only as they bind Horoscope,
and `UNIFIED-DESIGN-GUIDE-001` remains the contract of record.

**The two axes (guide §4.2.1 `UDG-L1`).** Horoscope exposes the ordered **AI
capability level** (`ai-disabled` < `non-generative-only` < `support-only` <
`full`) and the independent boolean **`approvalRequired`**, over the guide's
**five-preset menu** (AI Disabled, Non-Generative Only, Support Only, Approval
Required, Full); the three unnamed grid cells stay expressible as advanced
controls. All eight cells are legal for an app that has declared its gated-tool
set + review queue **or** carries a recorded exemption — **Horoscope declares
both empty and carries no exemption** (§4.3), so **`approvalRequired: true` is
refused at the settings write** (`ValidationError {field:'approvalRequired'}`,
guide `UDG-L2(c)`; fail-closed, **not** a permanent refusal). No per-user
override exists and none may be added without a new decision (guide §4.2.3
`UDG-L8`).

**Which level Horoscope's tools need (guide §4.2.1.1).** Horoscope's
**document flow** is the dashboard definitions the operator authors and the
to-do items (guide §4.2.2, Horoscope row); grading results and the execution
audit log are **derived and outside** it. Applying the criterion (guide `UDG-L3`
— a tool that can write inside the document flow requires `full`):

- **the grading agent (§4.3.1) writes only a derived grade + rationale** →
  outside the document flow → **`support-only`**;
- **the execution agent (§4.3.3) mutates a to-do item** (its `status`
  transition, and it can author an item's grade/execution record onto the item)
  — a write to an object Horoscope's declaration places **inside** the document
  flow → **provisionally `minLevel: full`**, the conservative, fail-closed
  classification, flagged as provisional (§7.3 — the same open item as the rubric).
  A per-tool `minLevel` **stricter than the floor is legal and not a finding**
  (guide `UDG-L5`), so the conservative classification stands until the rubric
  pins otherwise.

This contract **pins no `tierDefault`** (the agent runtime is owned by Horoscope's
own repo, §2): whichever tool declares a `tierDefault` in the app's tool catalog
(guide `UDG-M2`, required) is subject to the tier bounds and the override below.

**Home, ownership, audit (guide §4.2.3 `UDG-L8`/`UDG-L9`/`UDG-L13`).** The level,
`approvalRequired`, the per-tool `tierCeiling` and the tier→model mapping are
**operator-owned, admin-gated, audited, per-app** settings, living in a
**no-MCP-path operator storeroom** (the D-18 precedent) on Horoscope's own
operator settings surface. The surface is the host's operator settings surface
(guide `UDG-L9`): on **Provident-Electron** a module-contributed
`capabilities.settings[]` section whose own settings refusal is
**`settings-malformed`**; on **Provident-Node** an operator-origin admin panel
whose settings refusals are the realm-runtime **`settings-frame-invalid`,
`settings-handler-unknown`, `settings-handler-ambiguous`** — each host's names
are used for that host only and neither host's names are cited for the other.
**The level is not a foundation feature** (no foundation package reads, stores or
exposes an AI level). Every level change and `approvalRequired` toggle writes one
redacted audit record in the same storeroom; the audit view is GUI-only (guide
§4.2.8 item 1).

**Fresh install (guide §4.2.3 `UDG-L12`, §4.6).** A fresh Horoscope install has
**no AI settings record** (`absent` / `unconfigured`); the **effective default**
is **`ai-disabled` + `approvalRequired: false`** until the guide's fresh-install
setup flow populates the record — the flow is the only path that populates a
non-default level, and it is operator-owned, admin-gated, audited and **GUI-only**.

**The refusal — `AiLevelDenied` (guide §4.2.4 `UDG-L4`).** A below-`minLevel` call
refuses **`AiLevelDenied`** — one name, suite-wide,
`{code, tool, required, configured, surface, message}` — **before argument
validation** (the pin "before `args`") and before any provider, store or egress
call. The refusal is **identical on GUI and MCP**; MCP returns it as a
**structured error result, not a throw**; the tool stays **listed in
`tools/list`** (present-and-refused, never delisted). At a denial there is zero
provider call, zero store read, zero egress. The ordering is: principal/auth →
**level check** → approval gating → argument validation → provider/store/egress.
At `ai-disabled` no AI-backed tool is reachable on either surface; at
`non-generative-only` no generative AI-backed tool is reachable while
embedding/decision tooling stays reachable on both; **every non-AI feature stays
reachable on both surfaces at every level** (§4.6).

**Model tiers (guide §4.3).** The tier vocabulary is `fast` < `mid` < `heavy` <
`ultra` and nothing else; `ultra` is a **special promotion tier**, reached **only
by a recorded per-call promotion** (guide `UDG-M10`) — **no Horoscope tool may
default to `ultra`**. A tier changes **which** model is called, never authority,
citations, validation or approval gates: **the refusal set is tier-invariant**
(guide `UDG-M6`). An unconfigured, unavailable or unknown tier or model refuses
**`ModelTierUnavailable`** — never a silent cross-tier fallback (guide `UDG-M5`).

**The catalog read (guide §4.3.2 `UDG-M12`/`UDG-M13`, §4.2.3 `UDG-L18`).** Horoscope
**`MAY`** read the suite model catalog as a `module:model-catalog.projection` bus
projection (`{schemaVersion, revision, digest, allowed}` — `CatalogAllowed` only:
no endpoint origin/alias/base URL, no secret), **subscription-based**, with
**absence treated as "no catalog"**: no Horoscope manifest declares a hard
`requires.modules` edge on `model-catalog`, a missing or disabled catalog **never**
fails boot, and the degradation is the pre-catalog behaviour — Horoscope's own
per-app operator mapping applies, and a tier with no per-app mapping refuses
`ModelTierUnavailable {reason:'no-provider-configured'}`. The catalog is
**never MCP-settable** by Horoscope (no Horoscope tool imports, approves, edits or
seals a catalog). **The per-tool default override** (guide `UDG-M13`) is a field
of **Horoscope's own per-tool operator settings record** — **GUI-only, neither
settable nor readable over MCP** (carve-out, guide §4.2.8 item 1), names a **catalog
id** (`providerId/modelId`, never an endpoint or a credential), is bounds-checked
at the write (`candidate ∈ approved catalog`, `tierFloor ≤ t ≤ tierCeiling`, not
`ultra` unless a promotion, `minLevel`/`approvalRequired` untouched), is audited
(`tier-default-override`, guide §4.2.3 `UDG-L13`), and **fails closed** when a
later catalog revision removes the id (`no-provider-configured`, surfaced to the
operator as `dangling` — never a silent re-tier). Precedence is an **order**, not
a merge: `per-app operator override › catalog tierDefaults › ModelTierUnavailable`,
gated by `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` on **both** sources.

**One caller-visible refusal for the credential/vault family (guide §4.3.5
`UDG-M5`, `MODEL-CATALOG-001`).** Horoscope's provider credentials live in the
**per-host provider-credential vault** (guide `UDG-M14`), entered on the host's own
isolated operator surface and never in a Horoscope store; **Horoscope holds no
credential value** and no MCP tool of Horoscope reads or writes the vault or the
credential alias map. An absent, invalid, locked or unavailable credential/vault
**all** answer the **same** caller-visible object —
`ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}`
— **identical on GUI and MCP**. The internal causes (`CredentialMissing`,
`CredentialInvalid`, `vault-locked`, `vault-unavailable`) are **never
caller-visible**; they appear in the host audit and Horoscope's own logs only
(§6.11, guide §6.1 internal rows). The reason enum is the guide's four names and
gains no store-outage reason.

### 4.4 Data-source model (open question #13)

This is the OPEN data-source model (`docs/pending.md` #13): how Horoscope
configures and collates data from other apps/services (which sources, what
query/event surface, the dashboard widget model). The following is the
**provisional** model this contract pins until #13 resolves. It is flagged and
MUST be revisited when #13 lands.

**Data source.** A **data source** is a configured connection to another app or
service that Horoscope collates. Each data source has:
- `source_id` — a unique name within the instance.
- `source_type` — the kind of source: `augur` (event-driven, §4.2), `mcp`
  (an MCP endpoint of another tool, e.g. Astral, Astrographer, Alchemist), or
  `http` (an HTTP/REST endpoint of another tool).
- `endpoint` — the address of the source (for `mcp`/`http` types).
- `credentials_ref` — a reference to stored credentials for the source (see
  §4.5.3; GUI-only).
- `channels` — the Augur channels subscribed for an `augur` source (§4.2.1).

**Collation.** A widget (§4.1) is bound to a data source via its `data-source
reference`. The widget queries the source (for `mcp`/`http`) or consumes its
events (for `augur`) and renders the result. The **query/event surface** per
source type:
- `augur` — the widget consumes events from the source's subscribed channels
  (§4.2.1) and applies the widget's detection/rendering rule (§4.2.2).
- `mcp` — the widget calls the source tool's MCP tools (e.g. `astral_list_units`
  for an Astral source, `alchemist_*` for an Alchemist source) and renders the
  result.
- `http` — the widget calls the source tool's HTTP/REST endpoint and renders the
  result.

**Widget model.** The widget model is §4.1 (type, title, data-source reference,
refresh policy, states). The set of widget types is extensible; the pinned types
are `todo-list` (§4.2.4), `data-table` (renders a tabular result from a data
source), `status` (renders a status/health indicator from a data source), and
`metric` (renders a single numeric value from a data source). The exact widget
type set is a design gap (§7.1) and is flagged.

**Data-source operations (each with a GUI and MCP form, §4.5):**
- **List sources** — return all configured data sources.
- **Get source** — return a single data source by `source_id`.
- **Create source** — configure a new data source (endpoint, type, channels).
- **Update source** — change a data source's configuration.
- **Delete source** — remove a data source; widgets bound to it enter ERROR
  (§6.5).
- **Test source** — probe the source to verify it is reachable and returns valid
  data.

**Data-source states.** A data source is in exactly one of:
- **CONNECTED** — reachable and returning valid data.
- **UNREACHABLE** — the endpoint is unreachable or the query failed (§6.5).
- **UNAUTHORIZED** — the stored credentials are invalid or insufficient (§6.5).
- **DISABLED** — configured but not queried.

**Data-source configuration is a security-adjacent operation** (it references
credentials). Creating/editing a source is available in the GUI; the credential
fields are GUI-only (D4 carve-out, §4.5.3).

### 4.5 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security feature. The exact MCP surface
is OPEN (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED).

#### 4.5.1 The provisional MCP tool table

**PROVISIONAL MCP surface** (to be reconciled when #2 resolves):

| MCP tool | Signature (provisional) | Maps to (§4) | Carve-out |
| --- | --- | --- | --- |
| `horoscope_list_dashboards` | `() → Dashboard[]` | List dashboards (§4.1) | — |
| `horoscope_get_dashboard` | `(dashboard_id: string) → Dashboard` | Get dashboard (§4.1) | — |
| `horoscope_create_dashboard` | `(name: string) → Dashboard` | Create dashboard (§4.1) | — |
| `horoscope_delete_dashboard` | `(dashboard_id: string) → { deleted: boolean }` | Delete dashboard (§4.1) | — |
| `horoscope_set_dashboard_state` | `(dashboard_id: string, state: "active"\|"disabled") → Dashboard` | Enable/disable (§4.1) | — |
| `horoscope_add_widget` | `(dashboard_id: string, type: string, title: string, source_id: string, refresh?: string) → Widget` | Add widget (§4.1) | — |
| `horoscope_remove_widget` | `(widget_id: string) → { removed: boolean }` | Remove widget (§4.1) | — |
| `horoscope_move_widget` | `(widget_id: string, row: number, col: number, width?: number, height?: number) → Widget` | Move/resize (§4.1) | — |
| `horoscope_set_widget_state` | `(widget_id: string, state: "active"\|"paused") → Widget` | Pause/resume (§4.1) | — |
| `horoscope_refresh_widget` | `(widget_id: string) → Widget` | Refresh widget (§4.1) | — |
| `horoscope_list_todos` | `(status?: string) → TodoItem[]` | List items (§4.2.3) | — |
| `horoscope_get_todo` | `(item_id: string) → TodoItem` | Get item (§4.2.3) | — |
| `horoscope_set_todo_status` | `(item_id: string, status: string) → TodoItem` | Update item status (§4.2.3) | — |
| `horoscope_delete_todo` | `(item_id: string) → { deleted: boolean }` | Delete item (§4.2.3) | — |
| `horoscope_clear_todos` | `(status: "done"\|"dismissed") → { cleared: number }` | Clear done/dismissed (§4.2.3) | — |
| `horoscope_get_todo_agent` | `(widget_id: string) → { widget_id: string, grading: boolean, execution: boolean, threshold: string }` | Read the agent opt-in state + threshold (§4.3) — **read only** | — |
| `horoscope_list_sources` | `() → DataSource[]` | List sources (§4.4) | — |
| `horoscope_get_source` | `(source_id: string) → DataSource` | Get source (§4.4) | — |
| `horoscope_create_source` | `(source_id: string, source_type: string, endpoint?: string, channels?: string[]) → DataSource` | Create source (§4.4) | — |
| `horoscope_update_source` | `(source_id: string, endpoint?: string, channels?: string[]) → DataSource` | Update source (§4.4) | — |
| `horoscope_delete_source` | `(source_id: string) → { deleted: boolean }` | Delete source (§4.4) | — |
| `horoscope_test_source` | `(source_id: string) → { reachable: boolean, state: string }` | Test source (§4.4) | — |

#### 4.5.2 MCP-surface notes — throw patterns and the GUI-only carve-out

**MCP-surface note — the agent opt-in is a GUI-only carve-out (amended 2026-12-29,
U8, user decision UD-4).** `horoscope_set_todo_agent` is **withdrawn from this
MCP surface** and **split into a read tool and a set operation**:

- **Read — MCP-exposed:** `horoscope_get_todo_agent` (in the table above) returns
  a widget's opt-in state and threshold. Read-only: it neither enables nor
  disables anything.
- **Set — GUI-only, no MCP tool:** enabling/disabling agent grading and
  execution and setting the "simple enough" threshold is a **D4 carve-out**
  (guide §4.2.8 `UDG-L17` item 2 — the agent-execution authorization), reachable
  on the **GUI only**, operator-gated and audited. **No MCP tool enables,
  disables, edits, or reads it beyond `horoscope_get_todo_agent`**; an MCP call
  that names it fails with a "not available via MCP" error (§6.8), which is the
  carve-out and not a defect.

This supersedes the pre-amendment `horoscope_set_todo_agent` row, which exposed
the opt-in, the execution flag and the threshold over MCP — the opposite D4
position to `docs/specs/familiar.md` §4.4.1 for the same class of act. The table
above therefore carries **22 rows — the same count as before the split — with no
agent-setting write tool** (one row replaced: `horoscope_set_todo_agent` →
`horoscope_get_todo_agent`). Every
other row is unchanged: the **§4.1 layout-configuration** operations
(`horoscope_add_widget`, `horoscope_remove_widget`, `horoscope_move_widget`,
`horoscope_set_widget_state`) remain **MCP-exposed** — layout configuration is a
non-security feature and is **not** a reversal site.

**Throw patterns (MCP).** Each tool returns a structured error result (not a
throw) on fail-state, with an `error` field carrying the fail-state code from
§6. The MCP tool MUST NOT expose data-source credentials or credential fields
(D4 carve-out, §4.5.3). An AI-backed tool below its `minLevel` returns the
**`AiLevelDenied`** object of guide §4.2.4 as a structured error result and stays
listed in `tools/list` (§6.10); the credential/vault family returns the one
caller-visible `ModelTierUnavailable {reason:'no-provider-configured'}` (§6.11).

#### 4.5.3 The security-configuration carve-out and the parity rule

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE; amended
2026-12-28 by `UNIFIED-DESIGN-GUIDE-001` and `MODEL-CATALOG-001`, and 2026-12-29 by
unit U8).** The following are **GUI-only** and have **no MCP tool**:

- **data-source credential management** (creating/editing the `credentials_ref`
  for a source, §4.4) and any **TLS/secret management** for source connections,
  plus the **Augur broker credentials** of edge #30 (owned by the Augur contract,
  §5.1) and the **provider-credential vault** and **credential alias map** of the
  host (guide `UDG-M14`; §4.3.4);
- **the GUI-only carve-out for AI tooling and agent-execution authorization** — the
  **AI capability level**, **`approvalRequired`**, the per-tool **`tierCeiling`**,
  the **tier→provider/model mapping**, the **per-tool default override** and the
  **audit view** (guide §4.2.8 `UDG-L17` item 1), and the **agent-execution
  authorization** — enabling/disabling Horoscope's agent grading and execution and
  setting the "simple enough" threshold (§4.3, guide `UDG-L17` item 2). None of
  these is settable **or** readable over MCP. The **read** of a widget's opt-in
  state is the single disclosed fact and is exposed read-only as
  `horoscope_get_todo_agent` (see the MCP-surface note above).

This is the minimum carve-out set for Horoscope per `docs/integration-matrix.md`
§5 (Firmament auth, Augur broker creds, TLS/secret management) + per-tool
additions + the guide's §4.2.8 list. The carve-out **narrows D4 for AI features
and never for the rest** (guide §4.2.7 `UDG-L16`).

**Parity rule (qualified for AI features — guide §4.2.7 `UDG-L16`).** Every
non-security feature in §4.1–§4.6 has a GUI form and an MCP form. A feature
reachable through only one surface is a D4 violation and a review finding
(`docs/integration-matrix.md` §5) — **except** an item in the carve-out list
above, which is GUI-only by decision. The qualification is narrow: at
`ai-disabled` **no AI-backed tool** is reachable on either surface; at
`non-generative-only` **no generative AI-backed tool** is reachable while
embedding/decision tooling stays reachable on both; and **every non-AI Horoscope
feature** (dashboards, widgets, layout configuration — including §4.1's
layout-configuration sentence — the TODO cache, data sources) **stays reachable on
both surfaces at every level**.

---

### 4.6 Presentation and interaction (added 2026-12-29, U8; guide §4.4 + §4.7)

Horoscope is an **AI-bearing, UI-bearing app** (guide §4.1.3 app-classity registry,
Horoscope row: interactive). The guide's no-context-chatbox predicates and its
presentation layer bind Horoscope as follows. `UNIFIED-DESIGN-GUIDE-001` is the
contract of record; this section pins only Horoscope's declarations.

**P-1 — no unaddressed primary AI input (guide §4.4 `UDG-C1`).** Horoscope's
primary AI interaction surface is the **dashboard**. It MUST carry **no free-text
input whose submission has no named target**: every user AI input attaches to a
**contextual action with an identified object** — a widget (`widget_id`), a
dashboard (`dashboard_id`), or a to-do item (`item_id`). Horoscope **needs no
carve-out** (guide §4.4.1 `UDG-C5`: its agent opt-in is a widget setting — a named
target), so the P-1 check is an **inspection predicate** over the request shape
and the authored forest, not a runtime refusal name (the guide's
`ValidationError {field:'anchor'}` applies only where a carve-out applies).

**P-2 — AI output is pane/stage output (guide §4.4 `UDG-C2`).** Every AI-produced
artifact Horoscope renders — a difficulty grade and its rationale (§4.3.1), an
execution result (§4.3.3), the middleman's running summary (below, in this
section) — renders
as **pane/stage output** into a node id Horoscope's layout declares, authored via
`ctx.render.pane(id).author(forest)` / `ctx.render.stage(pageId).author(forest)`
and announced by `pane-rendered` / `stage-rendered`. **Never an appended artifact
mutation.** Refusals: `pane-zone-undeclared` (an undeclared pane zone),
`template-stage-not-a-page` (a stage builder that does not return a page id).

**P-3 — the deliverable form (guide §4.4 `UDG-C3`).** Horoscope declares its
deliverable form as **the dashboard + the to-do list** (guide §4.4's working
declaration: "Horoscope = the dashboard + to-do list"). This is what the user
ultimately receives: the configured dashboards (§4.1) and the cached to-do items
(§4.2.3/§4.2.4). AI output is intermediate and never itself the deliverable.

**The presentation layer — the middleman (guide §4.7 `UDG-C8`–`UDG-C14`).** Where
Horoscope has an AI interaction surface, the **standard user-facing UI in place
of a chat log** applies: a **presentation layer** = a **running summary** of
**current state, assumptions, open questions, and goals/TODOs**, maintained by a
**middleman**, renderable as pane/stage output (P-2) with each item a contextual
action (P-1), and **interactable by the user** (answer a question, confirm or
correct an assumption, edit a TODO — those interactions visible to the middleman
and the main model). The middleman:

- **defaults to the `fast` tier** (`tierDefault: fast`, shiftable within the tier
  bounds; an `ultra` promotion is permitted like any other tier) and is a
  **catalog reader** — its `tierDefault: fast` may come from
  `tierDefaults.fast`, gated by the host's recorded opt-in like any other reader;
- works at **`support-only` or higher** — the same floor as the LLM tools it
  presents — adding **no extra level requirement of its own**, refusing
  `AiLevelDenied` at `non-generative-only` exactly as those tools do;
- writes only **session/derived state** — a per-session **mini-wiki** and the
  running summary, both **not Horoscope's document flow** (guide §4.2.2, Horoscope
  row) — a `support-only` classification, never `full`, and **never changes
  authority**;
- is **never** given view access by default to the conversation log, the primary
  model output, or reasoning: a **debug view** exists only as an
  **operator-gated, GUI-only, audited** affordance, **off by default**, never
  settable through MCP (guide `UDG-C8`; carve-out, §4.5);
- at **session wrap** — an explicit user gesture, **not** closing the app —
  follows one of the three user-configurable persistence modes: **immediate
  wipe**, **managed close-out** (commit only user-presented-and-uncorrected items
  and their backing records as project facts, gated by `approvalRequired` — a
  gate that **cannot engage in Horoscope today**, because `approvalRequired: true`
  is refused at the write while Horoscope declares no review queue; **flagged**
  with §7.3, §4.3.4), or **archival** under the size guardrails (guide
  `UDG-C13`/`UDG-C14`).

**No AI-only surface (guide §4.7 `UDG-C12`) — a widget with the agent off still
works.** When **no AI-backed tool is running** — any level below `support-only`,
`ai-disabled`, `non-generative-only`, or no provider configured — the middleman
has nothing to present and **Horoscope MUST stay usable**: the presentation layer
degrades to its **last committed summary** (read-only) or to **pre-authored
panes**; the stored summary and the mini-wiki stay readable; dashboards, widgets,
layout, the to-do-list widget, and the TODO cache all keep working from the cache.
No screen is blank because AI is off, and **no Horoscope surface exists only when
AI is on**.

---

## 5. Integration contract

Each of Horoscope's directed edges from `docs/integration-matrix.md` §3.2, with
mechanism and value. Direction is as recorded in the matrix.

### 5.1 Edge #30 — Augur → Horoscope (event, `AUGUR`, PLANNED)

**Mechanism.** Horoscope collates events from all tools for central management
(`docs/integration-matrix.md` §3.2 #30). Horoscope subscribes to Augur channels
(§4.2.1) and consumes suite-native events (`augur.md` §4.2). The TODO-capture
behavior (§4.2) is the flagship use of this edge.

**Value.** Horoscope gains a live, event-driven view of the suite's activity
without bespoke point-to-point wiring; the suite's event backbone (Augur) feeds
the central-management dashboard. This is the edge through which Horoscope's
value is realized (registry §4.3).

**Parity.** Event bus dashboard on the GUI; publish/subscribe MCP tools on the
MCP surface (`docs/integration-matrix.md` §5). **Carve-out:** Augur broker
credentials are GUI-only (owned by the Augur contract, `augur.md` §4.5.3).

### 5.2 Edge #31 — Horoscope ← {Astral, Astrographer, ...} (data, `MCP` / `HTTP`,
PLANNED)

**Mechanism.** Horoscope collates information from other apps and services (via
MCP/HTTP data sources + Augur events) for a central-management dashboard
(`docs/integration-matrix.md` §3.2 #31). Horoscope's side is the data-source
model (§4.4): it configures `mcp`/`http` sources pointing at Astral,
Astrographer, and other suite tools, and renders their data in widgets.

**Value.** Horoscope becomes the central-management surface for the suite: a
user manages Astral-hosted pages, Astrographer documents, and other tools' data
from one dashboard. The collated tools gain a management/visibility surface.

**Parity.** Data-source configuration + widget rendering on the GUI; the
corresponding MCP tools on the MCP surface (§4.5). **Carve-out:** data-source
credentials are GUI-only (§4.5.3).

### 5.3 Edge #32 — Horoscope ↔ Alchemist (data, `MCP` / `HTTP`, PLANNED)

**Mechanism.** Horoscope can surface plugin-repository status (installed/
available plugins) for central management (`docs/integration-matrix.md` §3.2
#32). Horoscope configures an Alchemist data source (§4.4) and renders
plugin-repository status in a widget.

**Value.** Horoscope gives the user a central view of the plugin repository
(installed/available plugins) alongside the rest of the suite's status.

**Parity.** Plugin-repository status widget on the GUI; the corresponding MCP
tools on the MCP surface (§4.5). **Carve-out:** none on this edge beyond the
general data-source-credential carve-out (§4.5.3).

### 5.4 Augur fan-out (edges #5/#6)

Horoscope participates in the Augur event backbone (edges #5/#6,
`docs/integration-matrix.md` §3.2). The per-tool publish/subscribe edges are
enumerated here per `docs/integration-matrix.md` §3.3 note. **Provisional:**
Horoscope subscribes to suite-tool channels for TODO detection (§4.2.1); it
publishes `horoscope.todo.captured`, `horoscope.todo.status_changed`, and
`horoscope.todo.executed` events so other tools can react to the central
management surface. The exact event schema is owned by the Augur contract
(FLAG F1, §7.1).

### 5.5 Edge summary

| Edge | Direction | Mechanism | Horoscope's side | Carve-out |
| --- | --- | --- | --- | --- |
| #30 | Augur→Horoscope | `AUGUR` | §4.2 TODO capture | Augur broker creds GUI-only |
| #31 | Horoscope←{Astral, Astrographer,...} | `MCP`/`HTTP` | §4.4 data-source model | data-source creds GUI-only |
| #32 | Horoscope↔Alchemist | `MCP`/`HTTP` | §4.4 data-source model | data-source creds GUI-only |

---

## 6. Fail-states

Every documented fail-state, with the condition and the resulting behavior. A
TestWriter can derive a test per row.

### 6.1 Augur unavailable
**Condition:** Augur is not running, or Horoscope cannot reach the broker
(edge #30; `augur.md` §6.1 `BROKER_UNAVAILABLE`).
**Result:** event subscription fails; no new TODO items are captured (§4.2). The
dashboard and manual data sources continue to work (D2 preserved). The to-do-list
widget shows its cached items (last-good data) plus an error indicator. MCP tools
return `error` code `AUGUR_UNAVAILABLE`.

### 6.2 Malformed / non-detecting TODO event
**Condition:** an event is received but its `payload` is malformed (non-object,
or no scannable text field), or contains no `TODO:`-prefixed line (§4.2.2).
**Result:** no TODO item is created; the event is not cached. A malformed event
is logged and skipped. A duplicate `event_id` (§4.2.3) is a no-op (idempotent).

### 6.3 Agent grading failure
**Condition:** the grading agent (§4.3.1) fails to return a grade (agent
unavailable, timeout, or error).
**Result:** the item's grading state is `GRADING_FAILED`; the item remains `OPEN`
and `UNGRADED`; it is NOT executed. The failure is recorded on the item. The
widget shows the item as ungraded with a grading-failure indicator.

### 6.4 Agent execution failure
**Condition:** the execution agent (§4.3.3) fails to complete the task, or
declines to execute.
**Result:** the item's execution state is `EXECUTED_FAILED` (or
`EXECUTED_DECLINED`); the item is transitioned to `OPEN` (or `IN_PROGRESS` /
`DISMISSED` per configuration); the failure/decline is recorded in the audit log
(§4.3.3). The item remains on the list (unless `DISMISSED`).

### 6.5 Data source unreachable / unauthorized
**Condition:** a widget's data source (§4.4) is unreachable, returns an error,
or the stored credentials are invalid/insufficient.
**Result:** the source enters `UNREACHABLE` or `UNAUTHORIZED`; the widget enters
ERROR (§4.1) and shows its last-good data (if any) plus an error indicator. A
`test_source` call returns the source's state. MCP tools return `error` code
`SOURCE_UNREACHABLE` or `SOURCE_UNAUTHORIZED`.

### 6.6 Invalid state transition
**Condition:** an operation requests a transition outside the valid sets
(dashboard ACTIVE↔DISABLED; widget ACTIVE↔PAUSED, (any)→ERROR; TODO item
OPEN/IN_PROGRESS/DONE/DISMISSED per §4.2.3) (§4.1, §4.2.3).
**Result:** operation rejected; no state change; error returned.

### 6.7 Unknown resource
**Condition:** an operation references a nonexistent `dashboard_id`, `widget_id`,
`item_id`, or `source_id` (§4.1, §4.2.3, §4.4).
**Result:** operation rejected; error returned; no state change.

### 6.8 MCP access to security configuration
**Condition:** an MCP call attempts to reach a security-configuration feature
(data-source credential management, TLS/secret management) (§4.5) — **amended
2026-12-29 (U8):** and, as the same carve-out class, the **AI tooling
configuration** (the AI capability level, `approvalRequired`, the per-tool
`tierCeiling`, the tier→model mapping, the per-tool default override, the audit
view, the debug view) and the **agent-execution authorization**
(`horoscope_set_todo_agent` — enabling/disabling agent grading and execution and
setting the "simple enough" threshold), the **provider-credential vault** and the
**credential alias map** (§4.3, §4.3.4, §4.5; guide §4.2.8 `UDG-L17` items 1–3).
**Result:** the MCP tool does not exist / is not exposed; the call fails with a
"not available via MCP" error. This is the D4 carve-out, not a defect. The single
disclosed fact — a widget's opt-in state and threshold — is readable through the
exposed **read-only** tool `horoscope_get_todo_agent` (§4.5); no MCP tool of any
kind enables, disables, edits, or audits the opt-in.

### 6.9 Invalid input
**Condition:** a client passes a malformed argument (e.g. an invalid `status`
value, a non-numeric layout position, an invalid refresh policy) — **amended
2026-12-29 (U8):** and, at the operator settings write, an unknown level
identifier, a non-boolean `approvalRequired`, a per-tool `minLevel` on a tool
absent from Horoscope's declared tool catalog, a `minLevel` above `full`, or
out-of-order tier bounds (`tierFloor > tierCeiling`, or a `tierDefault` outside the
bounds) (guide §4.2.1 `UDG-L2`, §4.3.2 `UDG-M2`).
**Result:** operation rejected; error returned; no state change. The settings
write refuses **`ValidationError`** with `{field: 'aiLevel' | 'approvalRequired' |
'minLevel' | 'tierCeiling'}` — the canonical suite name, no new name — and the
record is unchanged. A **`minLevel` above the operator's level** is *not* an
illegal setting: it is the runtime refusal `AiLevelDenied` (§6.10).

### 6.10 `AiLevelDenied` — the AI capability level refusal
**Added 2026-12-29 (U8; guide §4.2.4 `UDG-L4`).** Every AI-bearing app carries
this row; the guide's `UNIFIED-DESIGN-GUIDE-001` §6.2 register rows **UDR-01**,
**UDR-02**, **UDR-03**, **UDR-04**, **UDR-10** (`ACP-01`–`ACP-04`, `ACP-10`) are the
suite-side checks, and **UDR-06** (`ACP-06`) names Horoscope in its `home` column
("Emerald E3; Runestone/Horoscope members at their contracts").
**Condition:** an AI-backed Horoscope tool (the grading agent §4.3.1, the
execution agent §4.3.3, a middleman call §4.6) is invoked below its declared
`minLevel` — including at the fresh-install effective default
`ai-disabled` + `approvalRequired: false` before the setup flow populates the
record, and at `non-generative-only` for a generative tool.
**Result:** the call refuses **`AiLevelDenied`** — one name, suite-wide:
`{code:'AiLevelDenied', tool, required, configured, surface:'gui'|'mcp', message}` —
**before argument validation** (the pin "before `args`") and before any provider,
store or egress call: a call that is *both* level-denied and argument-invalid
refuses `AiLevelDenied`, not `ValidationError`. The refusal is **identical on GUI
and MCP**; on MCP it is a **structured error result, not a throw**; on the GUI it
renders on the pane/stage that hosted the control. The tool **stays listed in
`tools/list`** (present-and-refused, never delisted). At a denial: **zero provider
call, zero store read, zero egress**. Ordering (MUST): principal/auth → **level
check** → approval gating → argument validation → provider/store/egress.
**Also refused here (not a separate row):** the **`approvalRequired: true`**
settings write, which Horoscope refuses with
`ValidationError {field:'approvalRequired'}` because it declares no gated-tool set
and no review queue (guide `UDG-L2(c)`; §4.3, §4.3.4) — **not** a permanent
refusal, and the reason `StagedAwaitingApproval` (guide §4.2.6 `UDG-L15`) does
**not** appear in this contract: Horoscope's approval-family member is **not a
queue**, so nothing is staged for review (§4.3.3).

### 6.11 `ModelTierUnavailable` — the tier/credential/vault refusal
**Added 2026-12-29 (U8; guide §4.3.5 `UDG-M5`, §4.3.2 `UDG-M12`/`UDG-M13`, §4.3.7
`UDG-M14`, `MODEL-CATALOG-001`).** Register rows **UDR-14**, **UDR-40**, **UDR-45**,
**UDR-46**, **UDR-51**, **UDR-64** (`ACP-14` + the catalog set) are the suite-side
checks.
**Condition:** a tier, model or provider Horoscope needs cannot be resolved —
there is no per-app operator mapping and no resolving catalog default; the
operator's `tierCeiling`/`tierFloor` bounds or the host's hosted-provider opt-in
gate the resolution; an override or catalog revision removed the catalog id; or
the provider credential/vault is absent, invalid, locked or unavailable.
**Result:** the call refuses **`ModelTierUnavailable {tier, providerId?, modelId?,
reason}`** with `reason` one of the guide's four names —
`no-provider-configured` (unconfigured, or any credential/vault cause),
`provider-unreachable`, `model-not-found`, `tier-not-permitted` (a per-call request
outside `[tierFloor, tierCeiling]`, e.g. a promotion above the operator's ceiling).
**Never a silent cross-tier fallback** — no downgrade, no upgrade, and no
substitution after a removed catalog id (surfaced to the operator as `dangling`).
**One caller-visible refusal for the whole credential/vault family:** an absent,
invalid, locked or unavailable credential/vault **all** answer the same object
`ModelTierUnavailable {reason:'no-provider-configured'}`, **identical on GUI and
MCP**; the internal causes (`CredentialMissing`, `CredentialInvalid`,
`vault-locked`, `vault-unavailable`) are **never caller-visible** — host audit and
Horoscope's own logs only (guide §6.1 internal rows). The reason enum is the
guide's four names: it gains **no** store-outage reason. A refusal is
**tier-invariant** in the refusal set (guide `UDG-M6`), and **`ultra` is reachable
only by a recorded per-call promotion** (guide `UDG-M10`) — no Horoscope tool
defaults to `ultra`.

**Fail-state completeness note (amended 2026-12-29, U8).** The amendment **adds**
§6.10 and §6.11 and **extends the condition of §6.8 and §6.9**; no other `§6.n`
row is changed and none is renumbered. Where a canonical name is reused
(`ValidationError`, `ConflictError`, `UnknownField`, `NotAuthorized`), the owning
contract is cited, not redefined (guide §6.1). Absence of the model catalog is
**not** a Horoscope fail-state: it degrades to `ModelTierUnavailable
{reason:'no-provider-configured'}` only where no per-app mapping resolves (guide
`UDG-L18`, row UDR-64).

**Property-register obligations inherited from `UNIFIED-DESIGN-GUIDE-001` §6.2
(amended 2026-12-29, U8).** The suite-level Property register
(`docs/specs/unified-design-guide.md` §6.2) is authoritative; **Horoscope adds no
new register row** and duplicates no existing row. Exactly **one** register row
names Horoscope in its `home` column:

- **UDR-06** (`ACP-06`, **IM**; `home` = *"Emerald E3; Runestone/Horoscope members
  at their contracts"*) — no AI- or MCP-origin mutation becomes authoritative
  before a human approve; the pre-approval state has zero authority mutation; the
  staging principal cannot approve its own change. **Horoscope's half of this row
  is §4.3 + §4.3.3**: its member is **not a queue** (an operator opt-in scope + a
  per-execution audit trail), so the `pending → approved | rejected | stale` state
  machine and the staging clauses are *not applicable* to it, while **no
  self-approval** (agent/MCP principals never enable or widen the opt-in), **no
  authority mutation before approve** and the **audit** clause bind. Status:
  **intent/parked** (Horoscope is PLANNED; README only).

The remaining Horoscope-relevant rows are homed elsewhere and are **cited, not
claimed**: **UDR-01**/**UDR-10** (operator-owned settings, GUI-only —
§4.3.4/§4.5); **UDR-02**/**UDR-03**/**UDR-04** (monotone lockout, the reachability
sweeps, the `AiLevelDenied` ordering and present-and-refused listing — §6.10);
**UDR-13** (tier-invariance), **UDR-14**, **UDR-40**, **UDR-45**, **UDR-46**
(one caller-visible refusal), **UDR-51** (`dangling`), **UDR-64** (catalog
availability), **UDR-42**/**UDR-43**/**UDR-44** (the per-tool default override —
§4.3.4) — all **intent/parked**; **UDR-17** (P-1/P-2/P-3 — §4.6),
**UDR-20** (the document-flow criterion — §4.3.4/§4.6), **UDR-31**–**UDR-37**
(the debug view, the middleman, the mini-wiki, the running summary, the
no-AI-only-surface rule, the session wrap and the archival guardrails — §4.6),
**UDR-21**/**UDR-23**–**UDR-27** (the fresh-install record and the setup flow —
§4.3.4), **UDR-28**/**UDR-29**/**UDR-30** (local-by-default and the hosted
opt-in, the Ultra promotion, the pricing warning — §4.3.4). Status:
**intent/parked** throughout (PLANNED app; no repo, no tests).

---

## 7. Gaps + costs-benefits

The OPEN top-level questions that block finalization of this contract, and the
cost/benefit of resolving each.

### 7.1 Data-source model (`docs/pending.md` #13)
**Gap.** How Horoscope configures and collates data from other apps/services
(which sources, what query/event surface, the dashboard widget model) is
unspecified. This contract pins a **provisional** model (§4.4) and the
TODO-capture behavior (§4.2) from the example use case, but the general
data-source model, the default Augur subscription set (§4.2.1), the widget type
set (§4.4), and the TODO-cache retention policy (§4.2.3) are not final.
**Cost of resolving.** Designing the final data-source model (source types,
query/event surface per source, widget type set, default subscription set,
retention policy). Moderate.
**Benefit.** Finalizes §4.2 and §4.4; makes edges #30/#31/#32 (§5) stable
contracts; lets a TestWriter derive the full data-source and TODO-capture
fail-state set (§6.1, §6.2, §6.5).
**Cost of NOT resolving.** The provisional model may drift from the actual
collation surface; the default subscription set and widget type set are
unpinned; D4 parity for the data-source surface cannot be verified.

### 7.2 MCP surface (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED)
**Gap.** The exact MCP tool set per tool is not enumerated. This contract pins a
PROVISIONAL MCP surface (§4.5) for D4 parity.
**Cost of resolving.** Enumerating the final MCP tool set and signatures across
all tools; reconciling the provisional names in §4.5. Low.
**Benefit.** Makes D4 parity verifiable; lets a TestWriter derive the MCP
fail-states (§6.8) and the parity rule (§4.5) against a stable surface.
**Narrowed 2026-12-29 (U8, decision UD-4).** The tool set is now fixed on one
point regardless of how #2 resolves: the **agent opt-in is a GUI-only carve-out**,
so the surface carries a **read-only** `horoscope_get_todo_agent` and **no**
agent-setting write tool (§4.5, §6.8). Reconciling the remaining provisional names
is unaffected.

### 7.3 Agent-execution safety
**Gap.** The suite has no shared agent-execution contract. Horoscope's
agent-based grading + execution (§4.3) is novel and carries safety/authorization
risk: what an agent may do, under what credentials, with what audit trail, and
what the "simple enough" threshold means in practice are unspecified. The grade
model (§4.3.1), the threshold (§4.3.2), and the execution authorization model
(§4.3.3) are provisional.
**Amended 2026-12-29 (U8) — what is now settled and what remains.**
*Settled:* the **D4 class of the act** (enabling agent grading/execution and
setting the threshold is an operator-gated, audited, **GUI-only carve-out**, never
MCP-settable/readable — §4.3, §4.5, §6.8, guide `UDG-L17` item 2), the **approval
family membership** and its shared minimum as it applies to a non-queue member
(§4.3.3, guide `UDG-L14`), the **AI capability level** gate and its refusal
(`AiLevelDenied`, §4.3.4, §6.10), and the **credential/vault refusal**
(`ModelTierUnavailable`, §6.11). *Still open:* the **grading rubric** (what makes
a task `SIMPLE`/`MODERATE`/`COMPLEX`, §4.3.1), what an agent may actually do
under what credentials (the execution authorization model's scope and credential
handling), and the **`tierDefault`** of the agent tools (this contract pins none
— §4.3.4). All of it remains **PLANNED** (Horoscope has only a README).
**Cost of resolving.** Designing the execution authorization model (opt-in
scope, credential handling, audit trail) and the grading rubric. Moderate-to-high
(execution is a privileged operation); **reduced** by the U8 amendment, which
settles the D4 class and the family minimum without a shared agent-execution
contract.
**Benefit.** Makes the execution path (§4.3.3) safe and final; removes the
highest-risk open item; lets a TestWriter derive the grading/execution fail-state
set (§6.3, §6.4, §6.10, §6.11).
**Cost of NOT resolving.** The execution path cannot be built safely; the
grading-only path (no execution) is unaffected and fully feasible.

### 7.4 Other deferred items (not blocking this contract)
- **D4 security-configuration carve-out scope** — **RESOLVED** (decision
  D4-CARVEOUT-SCOPE; **amended 2026-12-28 by `UNIFIED-DESIGN-GUIDE-001` and
  `MODEL-CATALOG-001`**). The Horoscope-specific set (data-source credentials,
  TLS/secret management) is pinned in §4.5.3; the guide's §4.2.8 items 1–3 (AI
  tooling configuration, the agent-execution authorization, model-provider
  credentials and endpoints) are pinned in §4.5.
- **Augur event schema** — owned by the Augur contract (`augur.md`); Horoscope's
  publish/subscribe edges (§5.4) are provisional until the schema is final.
- **The model catalog and the per-host provider-credential vault** —
  `MODEL-CATALOG-001` (guide §4.3.2 `UDG-M12`/`UDG-M13`, §4.3.7 `UDG-M14`,
  §4.2.3 `UDG-L18`). Horoscope **`MAY`** read the catalog projection and
  **degrades** on its absence; this contract declares **no** hard
  `requires.modules` edge and no catalog unit is required of Horoscope (guide §5
  shared-module note). No Horoscope code unit is opened by this amendment:
  Horoscope is PLANNED (README only), so every U8 clause is **intent/parked**
  until a Horoscope repo exists.

---

## 8. Cross-reference index

- Component registry: `docs/architecture-overview.md` §4.3 (Horoscope row), §5.2
  (Layer 2), §7 (integration summary), §8 (open questions #1–#4).
- Layering: `docs/architecture-overview.md` §5.2 (Horoscope in Layer 2, value
  realized through the interconnection layer).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Directed edges: `docs/integration-matrix.md` §3.2 #30/#31/#32.
- Interconnection design: `docs/integration-matrix.md` §4.2 (Augur as the event
  backbone).
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md`
  §7 (#4 Horoscope data-source model); `docs/pending.md` #2, #13.
- Decisions: `docs/decisions.md` D1–D4, NEW-COMPONENTS-3, MCP-SURFACE-DEFERRED,
  D4-CARVEOUT-SCOPE, **`UNIFIED-DESIGN-GUIDE-001`**, **`MODEL-CATALOG-001`**,
  FAMILIAR-AGENT-EXECUTION-OWNERSHIP.
- Augur contract: `docs/specs/augur.md` §4.1 (delivery semantics), §4.2
  (suite-native format), §4.5 (MCP surface), §6 (fail-states).
- **Unified Design Guide (`UNIFIED-DESIGN-GUIDE-001`)** — `docs/specs/unified-design-guide.md`:
  §1.1 (vocabulary discipline), §4.2.1/§4.2.1.1 (the two axes, the five presets,
  the document-flow criterion), §4.2.2 (per-app document-flow declarations —
  Horoscope row), §4.2.3 (`UDG-L8`/`UDG-L9`/`UDG-L13`/`UDG-L18`), §4.2.4
  (`AiLevelDenied`), §4.2.5 (the approval family — Horoscope is member three),
  §4.2.7/§4.2.8 (`UDG-L16`/`UDG-L17`), §4.3 (`UDG-M5`/`UDG-M12`/`UDG-M13`/`UDG-M14`),
  §4.4 (`UDG-C1`–`UDG-C3`, `UDG-C5`), §4.6 (the fresh-install setup flow), §4.7
  (the middleman, `UDG-C8`–`UDG-C14`), §5 (the amendment matrix — Horoscope **U8**),
  §6.1 (refusal names), §6.2 (the Property register — **UDR-06** names Horoscope in
  its `home` column), §7.3/§7.4. The guide review records the UD-4 reversal as a
  **two-site** reversal (`:306-309` and `:464` of this contract at 2026-12-28;
  `:172` — the layout-configuration sentence — is **not** a reversal site) at
  §6.1 (change inventory) and §6.7 item 2; the user decision is UD-4,
  `docs/specs/unified-design-guide-proposal.md` §3.2 and guide §2.4.
- **Centralized Model/Provider Catalog (`MODEL-CATALOG-001`)** —
  `docs/specs/centralized-model-catalog-review.md` §5/§6/§7.7 (the split document,
  the read API, the alias grammar, the catalog availability contract); the
  proposal `docs/specs/centralized-model-catalog-proposal.md`; the parked rows
  `MODEL-CATALOG-HOST-LEVEL-RECORD` (D18) / `MODEL-CATALOG-ALTERNATE-STORE` (D19).
- **Familiar's competing pin (resolved by UD-4)** — `docs/specs/familiar.md` §4.4.1
  and §4.5 (the agent-execution-authorization carve-out this contract now matches);
  decision FAMILIAR-AGENT-EXECUTION-OWNERSHIP (Familiar delegates agent-execution
  to Horoscope and inherits this contract's safety model).
