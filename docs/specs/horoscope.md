# Horoscope — Per-Component Behavior Contract

- **Document ID**: `HOROSCOPE-SPEC-001`
- **Component**: Horoscope (PLANNED) — configurable dashboard app collating
  information from other apps and services for central management
- **Status**: DRAFT — per-component contract, 2026-09-01
- **Related docs**: `docs/architecture-overview.md` (§4.3 registry, §5.2 Layer 2,
  §6 cross-cutting, §7 integration summary, §8 open questions);
  `docs/integration-matrix.md` (§3.2 edges #30/#31/#32, §4.2 interconnection
  layers, §5 MCP-GUI parity, §7 open questions);
  `docs/decisions.md` (D1–D4, NEW-COMPONENTS-3, MCP-SURFACE-DEFERRED,
  D4-CARVEOUT-SCOPE);
  `docs/pending.md` (open items #2, #13).

---

## 1. Status

**DRAFT — per-component contract, 2026-09-01.**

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
D4-CARVEOUT-SCOPE).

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
   configuration (data-source credentials) is a carve-out and is GUI-only.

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
   grading-only path (no execution) is low-risk and fully feasible.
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
execute simple tasks. Both are OFF by default. This is a non-security feature and
is reachable through both the GUI and MCP (D4, §4.5).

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
or to execute nothing). The default threshold is `SIMPLE`-only.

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

**Execution states.** A TODO item's execution state is one of:
- `NOT_EXECUTED` — no execution attempted.
- `EXECUTING` — an execution agent is running.
- `EXECUTED_SUCCESS` — execution succeeded (item → `DONE`).
- `EXECUTED_DECLINED` — execution declined (item → `DISMISSED` or `OPEN`).
- `EXECUTED_FAILED` — execution failed (item → `OPEN` or `IN_PROGRESS`).

**Fail-states of the execution path** are enumerated in §6.4.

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
is OPEN (`docs/pending.md` #2, decision MCP-SURFACE-DEFERRED). **PROVISIONAL MCP
surface** (to be reconciled when #2 resolves):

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
| `horoscope_set_todo_agent` | `(widget_id: string, grading: boolean, execution: boolean, threshold?: string) → Widget` | Agent opt-in + threshold (§4.3) | — |
| `horoscope_list_sources` | `() → DataSource[]` | List sources (§4.4) | — |
| `horoscope_get_source` | `(source_id: string) → DataSource` | Get source (§4.4) | — |
| `horoscope_create_source` | `(source_id: string, source_type: string, endpoint?: string, channels?: string[]) → DataSource` | Create source (§4.4) | — |
| `horoscope_update_source` | `(source_id: string, endpoint?: string, channels?: string[]) → DataSource` | Update source (§4.4) | — |
| `horoscope_delete_source` | `(source_id: string) → { deleted: boolean }` | Delete source (§4.4) | — |
| `horoscope_test_source` | `(source_id: string) → { reachable: boolean, state: string }` | Test source (§4.4) | — |

**Throw patterns (MCP).** Each tool returns a structured error result (not a
throw) on fail-state, with an `error` field carrying the fail-state code from
§6. The MCP tool MUST NOT expose data-source credentials or credential fields
(D4 carve-out, §4.5.3).

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE).**
The following are **GUI-only** and have **no MCP tool**: data-source credential
management (creating/editing the `credentials_ref` for a source, §4.4) and any
TLS/secret management for source connections. This is the minimum carve-out set
for Horoscope per `docs/integration-matrix.md` §5 (Firmament auth, Augur broker
creds, TLS/secret management) + per-tool additions.

**Parity rule.** Every non-security feature in §4.1–§4.4 has a GUI form and an
MCP form. A feature reachable through only one surface is a D4 violation and a
review finding (`docs/integration-matrix.md` §5).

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
(data-source credential management, TLS/secret management) (§4.5).
**Result:** the MCP tool does not exist / is not exposed; the call fails with a
"not available via MCP" error. This is the D4 carve-out, not a defect.

### 6.9 Invalid input
**Condition:** a client passes a malformed argument (e.g. an invalid `status`
value, a non-numeric layout position, an invalid refresh policy).
**Result:** operation rejected; error returned; no state change.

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

### 7.3 Agent-execution safety
**Gap.** The suite has no shared agent-execution contract. Horoscope's
agent-based grading + execution (§4.3) is novel and carries safety/authorization
risk: what an agent may do, under what credentials, with what audit trail, and
what the "simple enough" threshold means in practice are unspecified. The grade
model (§4.3.1), the threshold (§4.3.2), and the execution authorization model
(§4.3.3) are provisional.
**Cost of resolving.** Designing the execution authorization model (opt-in
scope, credential handling, audit trail) and the grading rubric. Moderate-to-high
(execution is a privileged operation).
**Benefit.** Makes the execution path (§4.3.3) safe and final; removes the
highest-risk open item; lets a TestWriter derive the grading/execution fail-state
set (§6.3, §6.4).
**Cost of NOT resolving.** The execution path cannot be built safely; the
grading-only path (no execution) is unaffected and fully feasible.

### 7.4 Other deferred items (not blocking this contract)
- **D4 security-configuration carve-out scope** — **RESOLVED** (decision
  D4-CARVEOUT-SCOPE). The Horoscope-specific set (data-source credentials,
  TLS/secret management) is pinned in §4.5.3.
- **Augur event schema** — owned by the Augur contract (`augur.md`); Horoscope's
  publish/subscribe edges (§5.4) are provisional until the schema is final.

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
  D4-CARVEOUT-SCOPE.
- Augur contract: `docs/specs/augur.md` §4.1 (delivery semantics), §4.2
  (suite-native format), §4.5 (MCP surface), §6 (fail-states).
