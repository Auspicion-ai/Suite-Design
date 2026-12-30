# Unified Design Guide — Suite Behavior Contract

- **Document ID**: `UNIFIED-DESIGN-GUIDE-001`
- **Component**: Suite-wide (top-level architecture) — every UI-bearing app and
  every app with built-in AI tooling
- **Status**: ACTIVE — gate-2 spec, 2026-12-28; **amended 2026-12-28 by `MODEL-CATALOG-001`** (17 edits — review §5.3 items 1–16 + §8)
- **Date**: 2026-12-28
- **Companion docs**: `docs/specs/unified-design-guide-proposal.md`
  (`UNIFIED-DESIGN-GUIDE-PROPOSAL-001`, the guide verbatim §2 + scoping answers
  §3 + gate-2 rulings §3.2 + boundary defaults §3.3 + Ultra-tier ruling §3.4 +
  provider-slate correction + pricing check §3.5 + the middleman presentation layer
  §3.6 + mini-wiki persistence modes §3.8);
  `docs/specs/unified-design-guide-review.md`
  (`UNIFIED-DESIGN-GUIDE-REVIEW-001`, the gate-1 record: validity §3, critique
  §4, architecture review §5, change analysis §6, §7.7 document-flow ruling,
  §7.8 go-ahead + new directions + ACP-23..ACP-28, §7.9 boundary confirmation,
  §7.10 Ultra-tier ruling + ACP-29, §7.11 provider-slate correction + pricing check +
  ACP-30, §7.12 the middleman presentation layer + ACP-31..ACP-35, §7.13 the middleman level-gate correction,
  §7.14 Familiar TBD + P-1 rationale, §7.15 mini-wiki persistence modes + archival guardrails +
  ACP-36..ACP-37);
  `docs/research/2026-12-28-unified-design-guide-prior-art.md`;
  **the Centralized Model/Provider Catalog** — `docs/specs/centralized-model-catalog-proposal.md`
  (`CENTRALIZED-MODEL-CATALOG-PROPOSAL-001`, `RESHAPED by review §5`),
  `docs/specs/centralized-model-catalog-review.md`
  (`CENTRALIZED-MODEL-CATALOG-REVIEW-001`, the gate-1 record: validity §3,
  critique §4, architecture review §5, change analysis §6, §7.7 go-ahead +
  the two clarifications), the three research notes
  (`docs/research/2026-12-28-centralized-model-provider-lookup.md`,
  `-model-catalog-as-a-shared-module.md`, `-per-host-credential-store.md`), the
  package **`@auspicion/provident-model-catalog`** (PROPOSED — a generic
  Provident module), and the parked rows `MODEL-CATALOG-HOST-LEVEL-RECORD`
  (D18) / `MODEL-CATALOG-ALTERNATE-STORE` (D19);
  `AGENTS.md`
  (D1–D4 constitution, gate topology, GW-PBT-R1/R2/R12, doc conventions);
  `docs/decisions.md` (D1–D4, `D4-CARVEOUT-SCOPE` (+ the §4.2.8 amendment),
  `MCP-SURFACE-DEFERRED`, `GNOSIS-ENGINE`, `GW-PBT-PRESET`,
  `AUGUR-SOLOMON-BOUNDARY`, `BROKER-MAPPING`, `BRAND-BANNER-THEMING`,
  `PROVIDENT-WEBHOST-0.1.2-PUBLICATION` (supersedes the 0.1.1 pin), `MODEL-CATALOG-001`);
  `docs/integration-matrix.md` §5
  (MCP-GUI parity); `docs/architecture-overview.md` §4 (registry), §5
  (layering), §6 (cross-cutting principles), §6.6 (catalog pointer);
  `docs/pending.md` (S2, S3 landed, D18/D19, DEFERRED);
  `docs/defects.md` + `docs/HANDOFF.md` (GAP-28, GAP-33, GAP-34, GAP-37,
  GAP-38, GAP-39, GAP-40; Round 7, Round 10).

---

## 1. Status

**ACTIVE — gate-2 spec, 2026-12-28.**

This document is the single **suite-level behavior contract** that lands the
user's Unified Design Guide (`docs/specs/unified-design-guide-proposal.md` §2,
verbatim). It governs **every UI-bearing app and every app with built-in AI
tooling** in the Auspicion Suite, and it lands as the named suite-level ACTIVE
decision `UNIFIED-DESIGN-GUIDE-001` plus the `D4-CARVEOUT-SCOPE` amendment
(§4.2.8). Gate 1 ran in full and returned **PROCEED-WITH-RESHAPES** with the
user's go-ahead and rulings (`docs/specs/unified-design-guide-review.md` §7.8);
this contract is the reshaped guide. It sits **under** D1–D4, is reviewed
*through* them, and is **not** a fifth constitutional constraint.

**What this contract is.** The net-new suite rules only — the app pattern
(§4.1), the AI capability level + `approvalRequired` (§4.2), the level-change
transition table (§4.5), model tiers (§4.3), the no-context-chatbox
prohibition (§4.4), and the fresh-install setup flow (§4.6) — each stated as a
MUST / MUST NOT with its refusal name and its checkable form, plus the
amendment/exemption matrix (§5), the **Property register** folded into the
fail-state table (§6), gaps + costs-benefits (§7), and the pins it builds on
(§8).

**What this contract does NOT do.**

- **No code, no tests, no tool source.** This repo is the top-level
  architecture project (`TOP-LEVEL-ARCH`); it holds no tool source. Nothing in
  §4 is implemented here, and no red/green/adversarial/blind-greens/live/trio
  gate applies to this prose unit (review §6.2, U1).
- **It does not edit the per-tool contracts.** The amendment/exemption matrix
  (§5) assigns each app's amendment to a **deferred per-app unit** (U2–U9);
  each tool's own spec is changed in its own unit, not here.
- **It does not restate cited pins** — the foundation pattern, the storeroom
  binding, Augur, Emerald's per-app half, Runestone's provider registry, Gnosis
  FS-1..FS-26, D1–D4, `D4-CARVEOUT-SCOPE`, `MCP-SURFACE-DEFERRED`,
  `GNOSIS-ENGINE`, `GW-PBT-PRESET`, `AUGUR-SOLOMON-BOUNDARY`,
  `BROKER-MAPPING`, `BRAND-BANNER-THEMING` — all cited in §8 (single-source,
  review S-13).
- **It does not lift the foundation or the Augur Console.** The foundation
  contracts stay the authority for internals; the Augur Console worked example
  is cited by path as `../Augur/docs/specs/augur-console.md` (UD-10).
- **It does not make vendor model names contract.** The provider default table
  (§4.3.3) is **operator configuration defaults**; the tier vocabulary is the
  contract.
- **It does not create a D5.** `UNIFIED-DESIGN-GUIDE-001` is a named suite row
  under D1–D4 (review E.1).

### 1.1 Vocabulary discipline (normative)

One noun per concept. The vocabulary in this table is the **only** suite
vocabulary; the banned terms are banned in suite docs and per-app specs.

| Concept | Suite term | Banned |
| --- | --- | --- |
| The ordered capability setting | **AI level** (`ai-disabled` < `non-generative-only` < `support-only` < `full`) | "AI tier", "tier", "ladder rung" for the level |
| The orthogonal review flag | **`approvalRequired`** (boolean) | "reviewRequired" outside Emerald's alias row; "review policy" as a level |
| The five dictated names | **preset** — AI Disabled, Non-Generative Only, Support Only, Approval Required, Full | "preset" for a single level identifier |
| The model-size setting | **model tier** (`fast` < `mid` < `heavy` < `ultra`; `ultra` is a special promotion tier — §4.3.1) | "mid-grade"; "tier" for the AI level |
| A per-call raise of a heavy task to `ultra` | **promotion** ("promote to Ultra", §4.3.2) | "upgrade" *as the name of a promotion* (it implies an automatic path); "ultra-tier routing" |
| The standard user-facing UI in place of a chat log | **presentation layer** = the **running summary** (state · assumptions · open questions · goals/TODOs), maintained by the **middleman** (§4.7) | "chat log" / "conversation view" as the default UI |
| The presentation-layer component | **middleman** (reads the main model's output, reasoning and actions; defaults to the `fast` tier; §4.7) | "summarizer", "UI agent" |
| The per-session store the middleman writes | **mini-wiki** (per-session, local, agent-referenceable; §4.7) | "session notes", "scratchpad" |
| The raw model material withheld by default | **conversation log** · **primary model output** · **reasoning** (visible only through the **debug view**, §4.7) | exposing the "chain-of-thought" to the user by default |
| The explicit end of a working session | **session wrap** (a dedicated user gesture — **not** closing the app, §4.7) | "session end" meaning app exit |
| Persist-the-summary close-out | **managed close-out** (commit user-presented, uncorrected items + backing records as main project facts; §4.7) | "auto-save" |
| Keep-the-wiki-alive close-out | **archival** (whole mini-wiki kept for later reference under size guardrails; §4.7) | "cache" |
| The per-tool level floor | **`minLevel`** | `minAiTier`, `aiTier`, `minTier` as **suite** vocabulary (`aiTier`/`minAiTier` are **grandfathered Emerald-internal aliases only** — §4.2.1.2) |
| The tier bounds | **`tierDefault`**, **`tierFloor`**, **`tierCeiling`** | "default tier", "max tier" |
| An explicit vendor model pick | **custom model** = `{providerId, modelId}` | "custom tier" |
| The `support-only` / `full` boundary | **document flow** (§4.2.1.1) | "output artifact" (pre-ruling wording; superseded) |
| A store-constraint → listener chain | **cascade** = the three foundation primitives + the depth bound (§4.1.2) | "the event broker" unqualified; "stage templates" as a literal foundation term |
| The shared non-secret provider/model record | **model catalog** / **catalog document** (§4.3.2 UDG-M12) | "shared config", "provider list" as the record name |
| The operator-to-operator export/import file | **catalog bundle** | "catalog file", "export file" as the noun |
| A stable reference to one catalog entry | **catalog id** = `providerId/modelId` | "model ref", "provider key" |
| A name that stands for a vault entry | **credential alias** (`credentialAliasId`) · **credential alias map** (the operator-owned record) | "alias → key mapping" as a noun; "vault alias" outside Runestone's own registry |
| The credential store of record | **provider-credential vault** (suite and app specs) · **credential vault** / **operator credential namespace** (the foundation API) | "credential-alias vault"; "provider-credential vault" as the *foundation* API name |
| An operator's per-tool tier→model pin | **per-tool default override** (`tierDefaultOverride`) | "tier override"; "default tier" |

The guide's phrase "panes/stage templates" is written as **"panes and zones,
tab `templates` with a `stage` builder action, and stage pages"** (review B.4).

### 1.2 The gate-2 landing set (this unit — suite docs only)

| Item | Where |
| --- | --- |
| This contract | `docs/specs/unified-design-guide.md` |
| ACTIVE decision row `UNIFIED-DESIGN-GUIDE-001` | `docs/decisions.md` (paste-ready row, review §5.4.1 — FINAL, post-rulings (2026-12-28)) |
| Retire the `docs/decisions.md` §SPECULATIVE / IN GATE listing (`UNIFIED-DESIGN-GUIDE-PROPOSAL-001` row) | `docs/decisions.md` |
| `D4-CARVEOUT-SCOPE` amendment (the exact §4.2.8 list) | `docs/decisions.md` (replacement row, review §5.4.2) |
| Parity note (level-refusal parity; qualify the §5 absolute rule) | `docs/integration-matrix.md` §5 |
| Pointer subsection (points, does not restate) | `docs/architecture-overview.md` §6 |
| `S2` tracker retirement | `docs/pending.md` |
| Handoff rows **GAP-33** (foundation selection-anchor/`contextmenu` primitive, `../Provident-Electron` + twin `../Provident-Node`) and **GAP-34** (Emerald review-state MCP-readable absence, `../Emerald`) | `docs/defects.md`; `docs/HANDOFF.md` Round 7 |
| Path-prefix fix (`../Augur/docs/specs/augur-console.md`, `../Augur/docs/context/suite-design/`) | the **`Augur — GAP-27`** bullet in `docs/next-steps.md` |
| Pass record for this landing pass | `docs/next-steps.md` (alongside the **`Augur — GAP-27`** bullet path-prefix fix) |

**The row reproduces this contract.** The `UNIFIED-DESIGN-GUIDE-001` row pasted
from review §5.4.1 — FINAL, post-rulings (2026-12-28) reproduces §4.2.1–§4.2.8
of this contract; single-source: the row lives in the review (and lands in
`docs/decisions.md`), the rules live here — where the two word a rule
differently, this contract governs and the row is corrected in the same pass.
The same holds for the `D4-CARVEOUT-SCOPE` replacement row (review §5.4.2), whose
narrowing sentence is the §4.2.7 wording.

### 1.3 Deferred per-app units (not this unit)

| Unit | What | Repo | Blocked by |
| --- | --- | --- | --- |
| U2 | `astrographer.md` resync (Incanter → `GNOSIS-ENGINE`, R17 precondition) | this repo | — |
| U3 | `gnosis.md` amendment (level → permitted `ragQuery`/`ragStream` params; document-flow declarations; launch-time identity) | this repo | — |
| U4 — **LANDED 2026-12-29** | `emerald.md` amendment (B-3: author the missing AI-tooling + review contract; fix the `emerald_*` → `emerald.*` drift (14/14)) | this repo | U1 |
| U5 — **LANDED 2026-12-29** | `astrographer.md` AI-level amendment (new §4.7 — the shell-side contract; FS-19..FS-26) | this repo | U2 |
| U6 — **LANDED 2026-12-29** | `zodiac.md` amendment (`zodiac_enrich` = `support-only`; the document-flow + document-flow/AI-gate declarations; §4.6/§4.7; rows 6.17..6.19) | this repo | U1 |
| U7 | `familiar.md` amendment — settles the **P-1 exception (TBD)**; **the middleman presentation format applies regardless** (the anchor is conditional on the exception being granted) | this repo | U1 |
| U8 — **LANDED 2026-12-29** | `horoscope.md` amendment (UD-4 reversal at `:306-309` and `:464`; `horoscope_get_todo_agent` read tool + GUI-only set; §4.3.4/§4.6/§6.10/§6.11) | this repo | U1 |
| U9 | new `docs/specs/runestone.md` (UD-9 — Runestone **amends via a new contract**) | this repo | U1 |
| E1–E4 | Emerald code units: D-33 vocabulary alignment; settings section + no-MCP-path record + resolver wiring; `StagedAwaitingApproval` answer + MCP-readable review-state tool; ordering pin | Emerald | U4; UD-1/2/3 |
| A1 | Astrographer shell level gate + settings section | Astrographer | U5 |
| R1 | Runestone tier mapping (conditional) | Runestone | U9 |
| F1 | foundation selection-anchor/`contextmenu` primitive | Provident-Electron (+ Node twin) | UD-11 (handoff) |
| F2 | foundation no-MCP-path record extension point (conditional — review §6.6 (a)); the **v1 catalog needs no F2** (the read is a bus projection, §7.2) | Provident-Electron | open item (§7) |
| **CAT-M1** | new package `@auspicion/provident-model-catalog`, in this repo's `Provident Modules/` subfolder — `PROVIDENT-MODULES-HOME`: package skeleton; **two per-host manifest emitters** (`model-catalog.electron.json`, `model-catalog.node.json`); the capability sets (`storage`, `settings`, `dialogues`, `publicTools`; Node `eventSubscriptions`); build-time inclusion into each app's `modulesDir` | new repo | `MODEL-CATALOG-001` (U-CAT-1; landed) |
| **CAT-M2** | schema + validation + canonical-JSON digest + the alias grammar + the no-secret/no-endpoint sweeps + the embedding-role refusal | new repo | CAT-M1 |
| **CAT-M3** | `ctx.storage('catalog')` layout (`catalog.json` + `approval.json`); the 4-state import/approval machine; digest binding; removed-id marking | new repo | CAT-M2 |
| **CAT-M4** | the bus projection emitter (`module:model-catalog.projection`, `quiet:true`); the `publicTools` read alias; the operator settings sections for both hosts | new repo | CAT-M3 |
| **CAT-F-E1a** | `../Provident-Electron` **GAP-37**: `sealCredential`/`clearCredential`/`credentialSealed` beside `setProviderSecret`; the isolated panel section; `credential-alias-invalid`; the audit act kinds; the alias-map file; **+ the DNS pin (C-2)** | Provident-Electron | GAP-37; `MODEL-CATALOG-001` |
| **CAT-F-E1b** | `../Provident-Electron` **GAP-37**: `--provident-shared-root`; force the passphrase arm for the shared vault; **lock + generation CAS + `vault-conflict`**; the opt-in boot-env passphrase | Provident-Electron | CAT-F-E1a |
| **CAT-F-N1** | `../Provident-Node` **GAP-38**: `secretResolver` composition in `compose.ts`; the bounded `host:operator/*` ownership rule for a module-originated host-resolved call; the host-level shared root + key file; the operator-origin panel section; **+ lock/generation (C-4)** | Provident-Node | GAP-38 |
| **CAT-A-R1a** | `../Runestone`: read the catalog projection; map `vault:mp-*` alias ids to catalog aliases; the tier mapping; the `foundation.hostRange` bump | Runestone | U9 **landed** (2026-12-28, `docs/specs/runestone.md`) |
| **CAT-A-R1b** | `../Runestone`: replace the secret-returning credential door with the host-injected-header seam (the MP adapter holds no secret) | Runestone | CAT-F-E1a/b, CAT-F-N1 |
| **CAT-A-E1** | `../Emerald`: read the projection; add the per-tool default override to its operator settings record | Emerald | **blocked on E2 + U4 + GAP-28 + a `>=0.7.0` bump (C-5)** |
| **CAT-F4** | `hostConfig` — a host-level shared catalog record (host store path + a module-accessible read door; Electron `exports.storageRoots`-shaped) | both hosts | **not funded** — `MODEL-CATALOG-HOST-LEVEL-RECORD` (D18) |
| **CAT-ALT** | the alternate-store backend seam (`passphrase-file \| external-db`), the store-config datum, the reserved key + bootstrap order, the per-user record model | both hosts | **not funded** — `MODEL-CATALOG-ALTERNATE-STORE` (D19); **when funded it is a Node-side feature — an accepted Node/Electron parity break** (decision 4) |

---

## 2. What the proposal asks

### 2.1 In one paragraph

The user dictated a four-part **Unified Design Guide**: (1) interactive apps
and admin consoles for backend apps use the Provident Electron/Node foundation
— an event broker for inter-module communication, panes/stage templates for
presentation, storeroom writes with constraints that cascade, listeners driving
UI/event-channel updates; (2) apps with built-in AI tooling expose five AI
settings (AI Disabled, Non-Generative Only, Support Only, Approval Required,
Full); (3) apps with AI-driven tooling expose `fast` / `mid` / `heavy` model
presets with a per-tool default, a user shift and a custom model; (4) the
no-context chatbox ("Ask anything" / "Describe what you want to build") is a
deliberately avoided interaction format — inputs attach to contextual actions,
intermediate AI output renders as pane/stage output, final output is in
deliverable form.

### 2.2 The user's Unified Design Guide (verbatim — proposal §2)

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
>   want'/'What are we building today?") is a deliberately avoided
>   interaction format as a styling/branding decision. User message inputs will
>   be attached to contextual actions (ex. select text --> right-click --> input
>   change request for selected section. Intermediate AI output or requests for
>   user information will take the form of rendered pane/stage output for
>   visualized presentation, ex. html-rendered graphs/diagrams/flowcharts, and
>   final output will be in deliverable form.

### 2.3 Intake scoping answers (user, 2026-12-28 — proposal §3)

| # | Question | Answer |
| --- | --- | --- |
| 1 | Does the no-context-chatbox rule reach conversation-centric apps (Familiar, Runestone)? | **All apps.** The rule is suite-wide; the reviews propose explicit carve-outs where a conversation-centric contract genuinely conflicts rather than exempting any app up front. |
| 2 | Are the named models binding or illustrative? | **Illustrative**, but the guide must include **defaults for providers with multiple tiers** (OpenAI, Anthropic, Google) — the tier vocabulary is the contract; concrete models are defaults/config. |
| 3 | Which apps carry the five-level AI setting, and does the level govern MCP-exposed AI tool calls? | **Every app with built-in AI tooling**; the level governs **both GUI and MCP**. MCP exposure inherently locks out on **AI Disabled** and **Non-Generative Only**. |

### 2.4 Gate-1 rulings, boundary defaults, and the three new directions (proposal §3.2 / review §7.8)

| UD | Ruling |
| --- | --- |
| UD-1 | **Two axes** — ordered capability level × independent `approvalRequired`; the five names are presets. |
| UD-2 | **Align** — `non-code`→`support-only`, `reviewRequired`→`approvalRequired`, `AiTierDenied`→`AiLevelDenied`; one Emerald decision row; **`aiTier`/`minAiTier` grandfathered** as Emerald-internal aliases. |
| UD-3 | **Carve-out** — review-action authority joins the D4 carve-out: review **state** readable over MCP, the **decision** GUI-only, an MCP-origin gated call answers `StagedAwaitingApproval`. |
| UD-4 | **Take the recommendation** — `horoscope_set_todo_agent` becomes GUI-only on both surfaces (split into a read tool + a set tool). |
| UD-5 | **`ai-disabled`** fresh-install default, delivered through the setup flow (§4.6). |
| UD-6 | **Yes** — the level's audit view is inside the GUI-only carve-out. |
| UD-7 | **Provider default table** (direction 2 below). |
| UD-8 | **Local default policy** (direction 3 below). |
| UD-9 | **Build the suite contract** — author `docs/specs/runestone.md` (U9); Runestone **amends**. |
| UD-10 | **Cite by path** — `../Augur/docs/specs/augur-console.md`. |
| UD-11 | **Handoff** — the selection-anchor/`contextmenu` primitive is a foundation handoff/defect (GAP-33). |
| UD-12 | **Yes** — Zodiac's pre-graph/enrichments are derived → `zodiac_enrich` is `support-only`. |
| gate-2 rulings | **Yes to both** — Emerald's fact store is declared derived/rebuildable (keeps `non-code`→`support-only`, no Emerald semantic edit), and `aiTier`/`minAiTier` are grandfathered as Emerald-internal aliases. |
| boundary defaults | **Take the recommendation** — a reference node authored into a document body is a document-flow write (`full`); document metadata/structure edits are document flow; the document-flow criterion generalizes to every AI-bearing app's own declared flow. |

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

### 2.5 Input inventory (exists / absent — MINOR-1, R18)

| In this repo (`docs/specs/`) | State |
| --- | --- |
| `astrographer.md`, `emerald.md`, `gnosis.md`, `zodiac.md`, `familiar.md`, `horoscope.md`, `astral.md`, `augur.md`, `firmament.md`, `solomon.md`, `incanter.md`, `astral-mvp-design.md`, `linkedin-banner.md`, `provident-dsl.md`, `provident-cordis.md`, `familiar-proposal.md`, `familiar-review.md`, `gate-workflows-pbt-proposal.md`, `gate-workflows-pbt-review.md`, `unified-design-guide-proposal.md`, `unified-design-guide-review.md` | present |
| `runestone.md` | **absent** → authored as U9 (UD-9) |
| `mystery.md` | **absent** → Mystery's carve-out is parked (§4.4.1) |
| `augur-console.md` | **absent here**; lives at `../Augur/docs/specs/augur-console.md` (cited by path, UD-10) |

`docs/specs/emerald.md` carries none of Emerald's AI-tooling/review behavior
today (review B-3); the per-app half is cited from
`Emerald/strata/L2/ai-tooling/` and `Emerald/strata/canonical/contracts.json`
(§8), and the suite-side sync is U4.

---

## 3. Feasibility verdict

**Verdict: PROCEED-WITH-RESHAPES** (folded — review §5, §6, §7.2).

Part 1 is **substantively true of the foundation as built** — module bus
(`ctx.events` over `BrokerEvent`), panes/zones/tiles, tab `templates` with a
`stage` builder action and stage pages, the `provident-storeroom`
store-with-constraints/listeners, the author→intercept→apply render pipeline
reporting `pane-rendered`/`stage-rendered`. Parts 2 and 3 are **net-new in every
repo**; part 4 has no chatbox to remove but collides with Familiar's pinned
conversation surface. The guide does **not** work as written — each defect has a
concrete reshape, folded below — and none is fatal.

### 3.1 The reshape set (R1–R18), folded

| R | Reshape | Folded in |
| --- | --- | --- |
| R1 | Two axes: ordered AI level × independent `approvalRequired`; the five names are presets; `ai-disabled × approvalRequired=true` is legal; illegal cells refused at the settings write | §4.2.1 |
| R2 | Emerald landing is **additive** (D-09/D-19 stand); the level is a **floor predicate**; an app's `minLevel` may be stricter; identifier alignment is one Emerald decision row + `docs-generate` | §4.2.1.1 (UDG-L5), §4.2.1.2 |
| R3 | Author Emerald's AI-tooling + review contract into `docs/specs/emerald.md` (U4) and fix the `emerald_*` vs `emerald.*` drift; cite `Emerald/strata/L2/ai-tooling/` + `contracts.json` as the normative per-app source meanwhile | §1.3 (U4), §5, §8 |
| R4 | Review-action authority is GUI-only and joins `D4-CARVEOUT-SCOPE`; an MCP-origin gated call answers `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`; review state MCP-readable, decision not | §4.2.6, §4.2.8, UDG-L15 |
| R5 | Home / owner / precedence / default: operator-owned, admin-gated, audited, per-app, on the host operator settings surface, record in a no-MCP-path operator storeroom; precedence operator level (ceiling) > per-tool `minLevel` (narrows only) > per-call tier; fresh install has **no record** (unconfigured) with the **effective default** `ai-disabled` + `approvalRequired: false` until the setup flow populates it | §4.2.3 |
| R6 | The level-change transition table with the settle-before-answer barrier; no background repair writer; `reentrant-call` respected | §4.5 |
| R7 | `AiLevelDenied` — one name, suite-wide; the ordering pin; present-and-refused (never delisted from `tools/list`) | §4.2.4 |
| R8 | **RULED (document-flow criterion)** — outside the document flow → defaults to `support-only`; inside → requires `full`; per-app declaration = what its document flow is; the deterministic validation gate is a data-integrity control and `approvalRequired` adds a human gate on top, never replaces it | §4.2.1.1 (UDG-L3, UDG-L5, UDG-L11), §4.2.2 |
| R9 | Approval family + shared minimum: `pending → approved \| rejected \| stale`; `approve \| revise \| reject` (**`retry` is not an action**); no self-approval (one named human-origin exception); no authority mutation before approve; expiry; bounded queue; audit; metadata-only rendering | §4.2.5 |
| R10 | `horoscope_set_todo_agent` vs Familiar's GUI-only agent-execution authorization — one class, one D4 position: enabling = carve-out (GUI-only) on both; Horoscope's tool splits into read (MCP) + set (GUI) | §4.2.8, U8 |
| R11 | Model tiers: `fast < mid < heavy < ultra` (`ultra` = special promotion tier, UDG-M10); `tierDefault` + optional `tierFloor` + optional operator `tierCeiling`; per-call shift + custom model; fail-closed `ModelTierUnavailable`; a local default per tier; provider table labelled config-not-contract; registry and credentials stay per app | §4.3 |
| R12 | The `D4-CARVEOUT-SCOPE` additions; D4 **narrowed for AI features and never for the rest** | §4.2.8, §4.2.7 (UDG-L16) |
| R13 | Gnosis scoping: levels govern *whether* via a closed set of permitted `ragQuery`/`ragStream` parameter combinations at the shell; tiers govern *which* for the shell's own calls; embedding/reranker identity is launch-time | §4.3.9 |
| R14 | Part 1 pinned: the two buses named; "cascade" = the three foundation primitives + the net-new depth bound | §4.1.1, §4.1.2 |
| R15 | App-classity registry + admin-console definition; cite Augur Console by `../Augur/...` path (do not lift); fix the `Augur — GAP-27` bullet in `docs/next-steps.md` | §4.1.3, §4.1.4, §1.2 |
| R16 | Part 4: P-1 / P-2 / P-3 predicates; carve-outs (Familiar — **TBD**; Mystery parked; none for Runestone); theming boundary | §4.4 |
| R17 | **Do not write the AI amendment onto a stale RAG contract** — resync `astrographer.md` (Incanter → `GNOSIS-ENGINE`) first | §5, §7 (U2 → U5) |
| R18 | Housekeeping: missing specs, naming drift, the `Augur — GAP-27` bullet in `docs/next-steps.md`, MINOR-1/2/3, the defects row for the missing context-input primitive | §1.2, §2.5, §7 |

### 3.2 Amendment/exemption at a glance

**AMEND (7):** Astrographer, Gnosis (bounded), Emerald, Zodiac, Runestone (via a
new `docs/specs/runestone.md`, UD-9), Familiar, Horoscope. **DEFERRED (1):**
Mystery (no spec). **EXEMPT (6 + substrate):** Astral, Augur, Augur Console
(bound by the admin-console definition, cited by path), Firmament, Solomon,
Provident-DSL/Cordis, and the Provident foundation substrate (the **home** of
the settings surface, not an AI feature). The full matrix is **§5**. **A shared
module is not an app**: `@auspicion/provident-model-catalog` (PROPOSED) has no
row — it is a dependency the apps that choose to read **MAY** adopt (see the
shared-module note in §5 and §4.2.3 UDG-L18).

Every **AMEND** app's unit (U3–U9) MUST also declare that app's **gated-tool set
+ review queue**, **or** carry an explicit, recorded exemption naming the reason
(e.g. "no gated tools"); UDG-L2(c) fails closed on `approvalRequired: true` only
**before** that declaration lands (§4.2.1).

### 3.3 Landing order

```
U0  trackers armed (pending S2 + decisions SPECULATIVE + 0.1.1 pin)          [DONE]
      │
      ▼  GO-AHEAD GIVEN 2026-12-28
U1  docs/specs/unified-design-guide.md (this contract, §4 + §6 register)
    + UNIFIED-DESIGN-GUIDE-001 + D4-CARVEOUT-SCOPE + matrix §5 + overview §6
    + S2 retirement + GAP-33/34 + the `Augur — GAP-27` bullet in `docs/next-steps.md` fix                        [THIS UNIT]
      │
      ├──► U2 astrographer resync (R17) ──► U5 astrographer AI amendment ──► A1 shell level gate
      ├──► U3 gnosis amendment                  (U2 ∥ U3 in one pass)
      ├──► U4 emerald.md amendment (B-3) ──► E1 rename ──► E2 settings + record ─┐
      │                                                    └─► E3 staged answer + read tool ──► E4 ordering pin
      ├──► U6 zodiac amendment   [UD-12]
      ├──► U7 familiar amendment (P-1 exception TBD; middleman format regardless)
      ├──► U8 horoscope amendment [UD-4]
      └──► U9 runestone.md [UD-9] ──► R1 runestone tier mapping (conditional)
Independent, any time: F1 foundation selection-anchor primitive (GAP-33)
                        F2 foundation no-MCP-path record extension point [conditional, §7]
```

Critical path: U0 → U1 → U4 → E1 → E2/E3; U2 → U5 → A1 the other long pole.

---

## 4. The contract (the net-new rules)

Every rule below is a MUST, a MUST NOT, or (UDG-M11 only) a SHOULD, with its
**refusal** and its **checkable** form. Where no runtime refusal exists, the rule states `—` and
names the inspection/build check that carries it. Rule IDs are stable
(`UDG-*`); the Property register (§6) maps the candidate properties (ACP-01..ACP-37
for the guide's own ruling set, and the catalog candidates **CMC-01..27,
CPC-01..22, M-01..18** merged from the gate-1 review of `MODEL-CATALOG-001`) to
these rules and to the catalog rules UDG-M12/M13/M14 and UDG-L18.

**Rule IDs are stable labels, not a sequence.** The numbering is historical and
the IDs do **not** read in numeric order (e.g. `UDG-L5` and `UDG-L11` sit in
§4.2.1.1 beside `UDG-L3`, and `UDG-L4` is in §4.2.4); the order of the rules
below, not the order of their numbers, is the reading order. IDs are referenced
across this contract, the review and the per-app units and MUST NOT be
renumbered.

### 4.1 The app pattern

#### 4.1.1 The two buses, named

**UDG-A1 (MUST).** Inter-module (in-app) communication goes through the
**Provident foundation module bus** — `ctx.events.emit(name, data, {quiet?})` /
`ctx.events.on(name, fn)` on both halves, over the `BrokerEvent` envelope,
namespaced to the emitter, `module:*` subscribable, `provident.*` reserved,
broadcast to every listener on both sides.
**Refusal:** — (the foundation's own broker refusals apply). **Checkable:**
every module→module message in an app is an `ctx.events` emit/on pair; no
module-qualified call route exists in the module manifest.

**UDG-A2 (MUST NOT).** `ctx.call` MUST NOT leave the caller's module — "the
event bus is the only inter-module channel" (foundation ruling; a second
inter-module channel was explicitly refused, `CH-182`/`D-446`).
**Refusal:** — (structure; a review finding). **Checkable:** inspection of
`ctx.call` targets in each module's source; no cross-module `ctx.call`.

**UDG-A3 (MUST).** Inter-app communication goes through **Augur** — suite-native
channel grammar `<app>.<module>.<event>` / `<app>.host.<event>` /
`connector.<id>.<event>`, principal/grant-scoped, topic-per-channel
(`BROKER-MAPPING`). The module bus MUST NOT be used as an inter-app transport.
**Refusal:** Augur principal/grant refusal (`Augur/src/lib.rs` principal-scoped
grants). **Checkable:** each inter-app event's channel validates against the
three-segment grammar (≤249 chars).

**UDG-A4 (MUST NOT).** No app may require Augur for core local function (D2).
**Refusal:** — (review finding). **Checkable:** run the app's core local
workflow with Augur stopped; it completes.

The written contract MUST say "the foundation module bus" or "Augur" — never
"the event broker" unqualified.

#### 4.1.2 "Cascade" = three foundation primitives + the depth bound

**UDG-A5 (MUST).** "Imposing constraints to cascade changes appropriately" is
the three named foundation primitives and nothing else:

1. **Store value constraint + repair** — `addConstraint({id, address}, fn)`;
   outcomes `true` / `{message, repair}` / `{message}`; a constraint is a
   **guard, not a transform** — it cannot rewrite the value; constraints
   evaluate before listeners are delivered; a repair's own writes merge into the
   delivered set; listeners settle before `write`/`delete` answers.
   **Refusal:** `ConstraintPassRefused`, `ConstraintRefusedAtRegistration`,
   `ConstraintBodyThrew`.
2. **Broker ordering declarations** — `ConstraintDeclaration` is **one edge,
   `after` XOR `transform`** (`after` rows fold into
   `wait|ready|blocked|skipped` on `onMissing`/`onFailure`; a `transform`
   replaces the target value and is never itself a delivered entry).
   **Refusal:** `constraint-ambiguous` (an unordered pair of transformers on
   one target).
3. **The reentrancy boundary** — a listener's further write is a new commit with
   its own message log (`reentrant-call` for re-entering the store during its
   own delivery). **Refusal:** `reentrant-call`.

**Checkable:** a cascade in an app is expressed only by these three (a store
constraint with `repair`, a broker `after`/`transform` declaration, or a
listener's fresh commit); a background repair writer is a finding.

**UDG-A6 (MUST — net-new cascade-depth bound).** A cascade MUST produce **at
most one dependent commit per operator-visible act**. Deeper chains MUST be
expressed as an event `after` graph, never as nested writes.
**Refusal:** `reentrant-call` where a write re-enters; otherwise a review
finding. **Checkable:** count dependent commits per operator act (≤ 1); the
second dependent commit is a finding; an `after` chain is an event graph, not a
nested write.

#### 4.1.3 App-classity registry

**UDG-A7 (MUST).** Every UI-bearing app MUST be classified in the registry
below as **interactive**, **admin-console-of-backend**, or **headless-engine**.
A headless **engine** (Gnosis) has no GUI and no MCP surface of its own; its AI level is
**hosted and enforced by its shell**, and the shell — not the engine — owns the
refusal. A headless **service** (Zodiac) has no GUI of its own but exposes its own MCP
tools; its AI level is **enforced at its own tool boundary**, with the operator surface a
host-registered admin panel (U6, 2026-12-29). **Refusal:** — (registry row is the checkable). **Checkable:** the
registry row exists and matches the app's declared surfaces.

| App | Class | Note |
| --- | --- | --- |
| Astrographer | interactive | Provident-Electron shell; hosts the AI level for its RAG surface; proxies the Gnosis engine |
| Emerald | interactive | Provident-Electron module app; the review-queue precedent (§4.2.5) |
| Runestone | interactive | Electron/Node pair; provider registry of record; suite contract authored as U9 (UD-9) |
| Familiar | interactive (PLANNED) | conversation + orchestration front-end; **P-1 exception status TBD** — middleman presentation format regardless (UDG-C4, §4.4.1) |
| Horoscope | interactive (PLANNED) | dashboard; opt-in per-widget execution member of the approval family |
| Mystery | interactive (PLANNED) | message board; no spec; carve-out parked (§4.4.1) |
| Astral | interactive | Provident-Node (`provident-webhost`) web-host product: app + operator + public origins |
| Augur Console | admin-console-of-backend | worked example, `../Augur/docs/specs/augur-console.md` (cited, not lifted) |
| Zodiac | headless-engine | backend/remote service; no GUI of its own; operator surface = a host-registered admin panel; **exposes its own MCP tools** (query/crawl) — its AI level is enforced at its own tool boundary (U6, 2026-12-29: `zodiac_enrich` `minLevel: support-only`, gated-tool set + review queue declared) |
| Gnosis | headless-engine | Rust engine; no GUI, no MCP surface of its own; level hosted by Astrographer |
| Augur | headless-engine | event-broker service; operator surface = Augur Console |
| Firmament | headless-engine | bridge service; operator panels registered in the Node host |
| Solomon | headless-engine | peer search service; no GUI |
| Alchemist | headless-engine (PLANNED) | shared plugin-repository backend |
| Incanter | archived prototype — out of scope | archived by `GNOSIS-ENGINE`; its spec file lingers (§7) |
| Provident-Electron / -Node (`provident-webhost`) / -SSR / -Editable / -Storeroom / -DSL / -Cordis | foundation substrate — exempt | not a suite app class; the settings surface the AI level lives on (§4.2.3) |

#### 4.1.4 The admin-console definition

**UDG-A8 (MUST).** A backend app's admin console MUST be **either** (a) its own
Provident-Electron / Provident-Node app, **or** (b) panels registered in the
host's operator admin registry (`AdminPanelRegistration` over
`AdminRoutePanelPort`, distinct-origin operator container). Nothing else — no
bespoke non-Provident admin UI.
**Refusal:** `admin-origin-required`, `admin-forbidden`, `admin-auth-required`,
`admin-required`, `re-auth-required`. **Checkable:** the console is a Provident
surface; its panels register over `AdminRoutePanelPort` or it is its own app.

**UDG-A9 (MUST).** An admin console is an operator-origin, admin-gated,
audited, **panes-only** Provident GUI whose only role is operating a backend
service, and it is **no LLM by default** — therefore it has **no AI level
setting** unless its own spec declares AI tooling.
**Refusal:** the `admin-*` family above; `pane-zone-undeclared` for an
undeclared pane zone. **Checkable:** the console authors panes/zones/tabs and
`capabilities.settings[]` only (no bespoke UI framework); its spec declares no
AI tooling and it carries no AI level section.

The Augur Console is the worked example: `../Augur/docs/specs/augur-console.md`
(cited by path per UD-10; not lifted).

---

### 4.2 The AI capability level and `approvalRequired`

#### 4.2.1 The two axes, the five presets, and the legal grid

**UDG-L1 (MUST).** An app with built-in AI tooling MUST expose **two
independent settings**: **axis 1**, an ordered **AI capability level**
(`ai-disabled` < `non-generative-only` < `support-only` < `full`); **axis 2**,
a boolean **`approvalRequired`**, legal at every rung. The five names the user
dictated are the **preset menu** over the grid — not a one-dimensional ladder.
**Refusal:** — (see UDG-L2). **Checkable:** the settings record holds two
fields; `ai-disabled × approvalRequired=true` is accepted.

**Axis 1 — level identifiers (suite vocabulary; ordered).**

| # | Identifier | Suite meaning |
| --- | --- | --- |
| 1 | `ai-disabled` | no LLM, embedding, or decision-model call; no AI-backed tool reachable |
| 2 | `non-generative-only` | embedding and decision models only; no generative LLM call |
| 3 | `support-only` | adds generative LLM tools whose writes land **outside the document flow** (entity extraction, interlinking, fact/relation graph writes, derived state) — §4.2.1.1 |
| 4 | `full` | adds generative tools that write **inside the document flow** (an Astrographer document paragraph, an Emerald code line) |

**Axis 2:** `approvalRequired: boolean` — independent, legal at every rung.

**Tool terms (normative — defined once here, used in §4.2.7 and §6.2 UDR-03).**
An **AI-backed tool** is a tool that makes any LLM, embedding, or
decision-model call. A **generative AI-backed tool** is an AI-backed tool that
makes a **generative LLM** call. A tool that only embeds, ranks, or
classifies/decides is an AI-backed tool but **not** a generative one. At
`ai-disabled` **no AI-backed tool** is reachable; at `non-generative-only` **no
generative AI-backed tool** is reachable while embedding/decision tooling stays
reachable on both surfaces.

**The five presets (the UI MUST keep showing exactly five preset names):**

| Preset name | → axis 1 | → axis 2 |
| --- | --- | --- |
| AI Disabled | `ai-disabled` | `false` |
| Non-Generative Only | `non-generative-only` | `false` |
| Support Only | `support-only` | `false` |
| **Approval Required** | `full` | **`true`** |
| **Full** | `full` | `false` |

**The legal grid (4 × 2 = 8 cells; all legal for an app that has declared its
gated-tool set + review queue or carries a recorded exemption — see below):**

| # | Level | `approvalRequired` | Preset | Legal |
| --- | --- | --- | --- | --- |
| 1 | `ai-disabled` | `false` | AI Disabled | legal |
| 2 | `ai-disabled` | `true` | *(no preset)* | legal — the conservative combination; Emerald pins `none + reviewRequired` legal in a test |
| 3 | `non-generative-only` | `false` | Non-Generative Only | legal |
| 4 | `non-generative-only` | `true` | *(no preset)* | legal |
| 5 | `support-only` | `false` | Support Only | legal |
| 6 | `support-only` | `true` | *(no preset)* | legal |
| 7 | `full` | `true` | Approval Required | legal |
| 8 | `full` | `false` | Full | legal |

Cells 2, 4 and 6 are **legal and unnamed by the preset menu**: for an app that
has declared a **gated-tool set + review queue** (or a recorded exemption), the
settings record MUST be able to express them; the UI MUST show the five presets,
and MAY expose the other three as advanced controls. Making any of them illegal
is a security regression (it removes the most conservative policy combinations).
The "all eight cells legal" absolute is scoped to such an app: **every AI-bearing
app's amendment (U3–U9) MUST declare its gated-tool set + review queue, or carry
an explicit, recorded exemption naming the reason (e.g. no gated tools)** —
Astrographer and Familiar declare no review queue today (Zodiac declared one — `zodiac_enrich`, unit U6, 2026-12-29), so
UDG-L2(c) fails closed on `approvalRequired: true` for them **until** that
declaration lands, and is not a permanent refusal.

**Illegal states — refused at the settings write (never silently inert):**

**UDG-L2 (MUST NOT accept).** The settings write MUST refuse: (a) an unknown
level identifier; (b) a non-boolean `approvalRequired`; (c)
`approvalRequired: true` on an app whose contract declares no review queue / no
declared gated-tool set **and carries no recorded exemption** — **fail-closed
until that declaration lands** (never a silently inert flag; the declaration is
the amendment's duty, §4.2.1); (d) a
per-tool `minLevel` on a tool absent from the app's declared tool catalog; (e) a
`minLevel` above `full`.
**Refusal:** `ValidationError` with `{field: 'aiLevel' | 'approvalRequired' |
'minLevel'}` (reuse of the canonical suite `ValidationError`; no new name).
**Checkable:** each of (a)–(e) is refused at the write and the record is
unchanged. A `minLevel` **above the operator's level** is not an illegal
setting — it is a runtime `AiLevelDenied` (UDG-L4).

##### 4.2.1.1 The document-flow criterion (the `support-only` / `full` boundary)

> **Document-flow criterion (user ruling, 2026-12-28 — proposal §3.1, review
> §7.7).** The `support-only` / `full` boundary is **whether the written
> node/edge is part of the document flow**.
> - **Outside the document flow** (entity extraction, interlinking,
>   fact/relation graph writes, embeddings, derived state) → the write
>   **defaults to a support function** (`support-only`).
> - **Inside the document flow** (an Astrographer document paragraph, an Emerald
>   code line) → the write **requires `full`** — with or without
>   `approvalRequired` (the approval flag remains the orthogonal axis).
> - Each app declares **what its document flow is** (§4.2.2); a per-tool
>   `minLevel` may be stricter than the floor.

**Contract home of "document flow" (existing vocabulary, not net-new).**
`docs/specs/gnosis.md` §4.2.1 defines the node kinds `content` / `fact` /
`reference`; §4.2.2 defines the edge kinds. **Document flow = `content` nodes +
the structural edges `doc-head`, `next-section`, `doc-end`, `doc-child`**
(the document's entry, linear reading order, terminal sentinel and
containment). **Outside the document flow = `fact` nodes, `relation` edges, the
reference edges (`link`/`embed`/`crosslink`), embeddings and derived indexes.**

**Boundary defaults adopted at gate 2:** a `reference` node **authored into a
document body** is a document-flow write (`full`) — resolving or re-syncing
reference edges and cross-links is interlinking (`support-only`); document
**metadata and structure** edits (title/tags/author; `doc-head`/
`next-section`/`doc-child` ordering) are document flow; the criterion
generalizes to every AI-bearing app's own declared flow.

**The two guide examples, as ruled.** "building the background Gnosis graph
surrounding Astrographer docs" = entity extraction / interlinking, outside the
document flow → **`support-only`** (confirmed as written; the pre-ruling
"proposal = support-only / commit = full" split is dropped for
non-document-flow nodes). "Emerald code" = code/comment **proposals**, inside
the document flow → **`full`** — which is Emerald's own classification and is
at the floor.

**UDG-L3 (MUST).** A generative tool whose every write lands outside the
document flow is `support-only`; a tool that can write inside the document flow
requires `full`.
**Refusal:** `AiLevelDenied`. **Checkable:** per-tool classification against
the app's declared document flow (§4.2.2); a `support-only`-declared tool never
writes `content` nodes, structural edges, or document metadata.

**UDG-L5 (MUST — floor predicate).** The suite level is a **floor** over the
app's declared document flow: a per-tool `minLevel` MAY be **stricter** than the
floor and that is legal, not a finding. An app's existing, stricter per-tool
classification stands untouched.
**Refusal:** `AiLevelDenied`. **Checkable:** a tool declared `minLevel: 'full'`
refuses at `support-only`; a stricter-than-floor tool is not a finding.

**UDG-L11 (MUST — the deterministic gate is not an approval gate).** A
deterministic validation gate (e.g. Gnosis candidate-fact validation "light LLM
proposes, deterministic code disposes") is a **data-integrity** control, not an
approval gate; `approvalRequired` adds a **human** gate **on top of** deterministic
validation and never replaces it. Both may exist in one tool.
**Refusal:** the deterministic gate's own rejection; `AiLevelDenied` for the
level. **Checkable:** a candidate that fails validation is rejected, not
committed, whatever the level; with `approvalRequired` the human gate is
additional.

##### 4.2.1.2 Relationship to Emerald — additive (the identifier map)

| Emerald (its per-app half) | Suite vocabulary | Delta |
| --- | --- | --- |
| `none` | `ai-disabled` | name only |
| `non-generative` | `non-generative-only` | name only |
| `non-code` | `support-only` | name + one `allows`-sentence restatement |
| `full` | `full` | none |
| `reviewRequired` | `approvalRequired` | name only |
| `AiTierDenied` | `AiLevelDenied` | name only |

**UDG-L6 (MUST).** Emerald's D-09 and D-19 **stand** and are cited as the
per-app half; the suite generalizes from them rather than superseding them.
Emerald owes **one decision row** recording the identifier alignment (a pure
vocabulary change; `docs-generate` run). Emerald's fact store is declared
**derived/rebuildable**, so `non-code` maps to `support-only` with **no Emerald
semantic edit**. `aiTier` and `minAiTier` are **grandfathered Emerald-internal
aliases**; they are not suite vocabulary and no new code may adopt them.
**Refusal:** — (vocabulary; `AiLevelDenied` is the runtime name).
**Checkable:** the alignment row exists; suite docs never use `aiTier`/
`minAiTier`; Emerald-internal sites are labelled as aliases.

#### 4.2.2 Per-app document-flow declarations

**UDG-L7 (MUST).** Each AI-bearing app MUST declare what its document flow is
in its own contract. A draft declaration follows; **PLANNED** apps confirm at
their first spec.

| App | What its document flow is |
| --- | --- |
| **Astrographer** | The body of a document/wiki page — its `content` nodes and the `doc-head`/`next-section`/`doc-end`/`doc-child` structure, document metadata (title, tags, author, ordering), and any `reference` node authored into a paragraph; facts, relations, resolved/re-synced reference edges, embeddings and indexes are outside. |
| **Gnosis** | The document store's `content` nodes and structural edges; `fact`/`relation` nodes and edges, reference resolution/re-sync, and derived indexes are outside (the user clarification addresses Gnosis-stored data). |
| **Emerald** | The text of source files (code lines and comments) and the body of committed authored documents; its fact store, attribution, project-graph indices and review-queue state are derived/rebuildable and outside. |
| **Zodiac** | Zodiac authors no editorial document flow: its product (catalog membership, crawl records, private/public tier assignment) is written by operator-invoked ingest, not generative AI; the pre-graph, embeddings and enrichments are derived/rebuildable and outside — `zodiac_enrich` is `support-only`. |
| **Runestone** | The run state a user authors and reads — run records, work items, and ecosystem-graph content (`user-chat` entries are inputs on an ecosystem-graph node); route/routing decisions, model caches and graph-studio projections are derived and outside. |
| **Familiar** *(PLANNED — confirmed at its first spec)* | Its facts table (the user's authored memory entries) and any deliverable it delegates (e.g. a document created in Astrographer); conversation working state, the task-state mirror (a projection of Horoscope's TODO cache) and the profile summary are derived and outside. |
| **Horoscope** *(PLANNED — confirmed at its first spec)* | The dashboard definitions the operator authors and the to-do items; grading results and the execution audit log are derived and outside. |
| **Mystery** *(PLANNED — declared at first spec; `docs/specs/mystery.md` absent)* | Working reading: a post's body and its subject linkage are its document flow; cross-linked references and topic projections are outside. |

#### 4.2.3 Ownership, home, precedence, default, audit

**UDG-L8 (MUST).** The level, the `approvalRequired` flag, the per-tool
`tierCeiling` and the tier→model mapping are **operator-owned, admin-gated,
audited, per-app** settings — one value per app instance per profile; not
per-user, not per-deployment, not suite-wide. **The tier→model mapping gains a
suite default read from the model catalog** (§4.3.2 UDG-M12), with the app's own
operator record as the **override**; both are operator-owned, admin-gated,
audited and per-app. **Precedence is an order, not a merge:**
`per-app operator override › catalog tierDefaults › ModelTierUnavailable`, and
the `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` gate applies to **both**
sources (§4.3.2 UDG-M12). A **per-tool default override** (UDG-M13) is a field of
that same per-app operator record. No per-user override exists and none may be
added without a new decision.
**Refusal:** the `admin-*` family (operator origin / admin auth). **Checkable:**
the settings record is app-scoped; a non-operator principal cannot change it; a
catalog default never resolves a tier outside the bounds or a hosted provider
without the opt-in.

**UDG-L9 (MUST).** The setting's **home** is the host's operator settings
surface: on **Provident-Electron** a module-contributed `capabilities.settings[]`
section (`settings-<module>-<id>` / `settings-section-<module>-<id>`), whose own
settings refusal is **`settings-malformed`**
(`Provident-Electron/src/shared/refusal.ts:122`); on **Provident-Node** an
**operator-origin admin panel** on the
`AdminRoutePanelPort`/`AdminPanelRegistration` registry, rendered in the
distinct-origin operator container, whose settings refusals are the
realm-runtime **`settings-frame-invalid`, `settings-handler-unknown`,
`settings-handler-ambiguous`** (`Provident-Node/strata/**`; 0 occurrences in
`Provident-Electron/src`) — each surface uses its own host's names, and neither
host's names are cited for the other. The record lives in a **no-MCP-path
operator storeroom** (the D-18 precedent: its own store instance, its own
lifetime, no MCP path resolving into it). The level is **not a foundation
feature**: no foundation package reads, stores, or exposes an AI level.
**The model catalog's home** is the catalog module's own operator settings
section on both hosts (§4.3.2 UDG-M12 — Electron `capabilities.settings[]`,
Node the `settings` capability whose surface is operator-origin with the agent
closed out, `Provident-Node/docs/guides/settings.md:44`); the module's
`ctx.storage('catalog')` holds exactly `catalog.json` and `approval.json`, per
app, and **no sibling reads it** — dependents read the bus projection (§4.3.2
UDG-M12). **The second no-MCP-path store** is the **per-host provider-credential
vault** (§4.3.7 UDG-M14): entered in the host's own isolated operator surface
(Electron's auth panel; Node's operator-origin admin panel), distinct from the
D-18 operator storeroom, never a module store, with its **credential alias map**
in a host-owned operator record beside it (never MCP-readable). The
**configurable alternate store** is deferred (`MODEL-CATALOG-ALTERNATE-STORE`,
D19).
**Refusal:** `admin-origin-required`; `settings-malformed` (Provident-Electron);
`settings-frame-invalid` / `settings-handler-unknown` / `settings-handler-ambiguous`
(Provident-Node / realm-runtime). **Checkable:**
no MCP tool resolves into the record store — nor into the catalog **approval** store, the
vault or the alias map (the catalog's allowed content is the **UDG-L17** exception: a read-only
projection tool — F-10); the foundation packages contain no
level/LLM token (grep → 0); the catalog's two store documents are the only
contents of `ctx.storage('catalog')`.

**UDG-L10 (MUST).** **Precedence** is: the operator's level (**the ceiling**) >
the per-tool `minLevel` declared by the tool's spec (**narrows only, never
widens**) > the per-call model tier (never a level). The level is the ceiling
on *whether*; the tier bounds are the range of *which*.
**Refusal:** `AiLevelDenied`. **Checkable:** a tool whose `minLevel` is below
the operator's level is not widened by it; no per-call argument raises the
level.

**UDG-L12 (MUST).** A fresh install has **no AI settings record** — the record is
**absent / `unconfigured`**; the **effective default** is **`ai-disabled` +
`approvalRequired: false`** until the setup flow (§4.6) **populates** the record
(the flow is what populates it, not what seeds it). No app ships an effective
level above the default without the operator's explicit act.
**Refusal:** — (the absent record and the effective default are the checkable).
**Checkable:** on a fresh install the record reads `unconfigured`, and every
AI-backed tool refuses `AiLevelDenied` under the effective default before any
setup decision; no call succeeds above `ai-disabled` without setup.

**UDG-L13 (MUST).** Every level change, every `approvalRequired` toggle, and
every review decision writes an **audit record** `{at, actor, from, to,
approvalRequiredFrom, approvalRequiredTo, correlationId}` — redacted, bounded
ring — in the same no-MCP-path operator storeroom. The ring also carries the
`ultra` **promotion** record type of UDG-M10
(`{at, actor, surface, tierFrom, tierTo, correlationId}`), and the **`debug-view`
toggle** record type of UDG-C8 (`{at, actor, surface, debugViewOn,
correlationId}` — the operator's enable/disable of the debug view). **The ring
gains exactly one more record type — the per-tool default override**
(UDG-M13): `tier-default-override {at, actor, surface, tool, tierDefaultFrom,
tierDefaultTo, catalogId, catalogRevision, catalogDigest, correlationId}`. The audit **view** is
GUI-only under the same carve-out (§4.2.8). App-level review events (Emerald's
`emerald.review.*`, Horoscope's execution audit log) remain the app's own audit
path and are cited, not replaced. **Two audit homes sit outside this ring and do
not enter it:** the **catalog import approval / refusal / supersession** appends
to the catalog module's own `approval.json` ring (its store is itself a
no-MCP-path operator store and is the single source of truth for the import
state machine, §4.2.5 UDG-L14), and **vault seal / clear** append to the host's
auth audit (`auth/audit.jsonl`, `Provident-Electron/docs/guides/auth.md:84-90`;
Node's ref-only vault audit, `Provident-Node/src/host/auth/vault/index.ts:127-158`)
with the generic act kinds `credential.seal` / `credential.clear`.
**Refusal:** — (the ring is the checkable). **Checkable:** each change appends
exactly one redacted record; no secret or candidate payload appears in it; no
MCP tool reads the ring; a vault seal/clear writes **zero** entries to this ring
and one to the host auth audit; a catalog approval writes to `approval.json`,
never to this ring.

**UDG-L18 (MUST).** **Catalog availability — a missing or disabled
`model-catalog` degrades, never breaks.** No app declares a hard
`requires.modules` edge on `model-catalog`: a hard edge would make a disabled
catalog `dependency-unsatisfied` at the resolver and take every non-AI feature of
that app down with it (a D2/D4 finding). Dependents subscribe to the bus
projection (§4.3.2 UDG-M12) and treat **absence as "no catalog"** — the
degradation is the pre-catalog behaviour: each app's own per-app operator mapping
applies, and a tier with no per-app mapping refuses `ModelTierUnavailable
{reason:'no-provider-configured'}`. The catalog is **not required for non-AI
function**; a fresh install with no catalog import runs (`ai-disabled` +
`approvalRequired: false`, UDG-L12). The operator's disable is a **recorded
act** (Electron's module census row, never re-seeded over,
`Provident-Electron/docs/guides/forking.md:120-121`, reported by `module.list`
with `status:{loaded:false}`; Node's `provident-module-state.json` operator
overlay, `Provident-Node/strata/L2/module-system/interface.md:67`).
**Refusal:** **none** (absence is not a refusal) — a dependent with no catalog
refuses `ModelTierUnavailable` only when it cannot resolve a tier.
**Checkable:** no app manifest carries `requires.modules: [{name:
'model-catalog'}]` (manifest sweep); with the catalog module disabled, boot
succeeds and every non-AI tool sweep passes on both surfaces; a tier with no
per-app mapping refuses `no-provider-configured`; a fresh install with no import
runs.

#### 4.2.4 `AiLevelDenied` — the canonical refusal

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

**UDG-L4 (MUST).** A tool below its `minLevel` MUST refuse **`AiLevelDenied`**
— one name, suite-wide (PascalCase; Emerald's `AiTierDenied` is renamed to it).
**Ordering (MUST):** principal/auth → **level check** → approval gating (stage
vs. commit) → argument validation → provider/store/egress; the pin is
**"before `args`"** — the level check precedes argument validation, while
`uiAction` is resolved earlier **by design** (Emerald's ordering exception is
not a violation of the pin). A call that is
*both* level-denied and argument-invalid MUST refuse **`AiLevelDenied`**
(deterministic, testable). At a denial there is **zero provider call, zero
store read, zero egress**. The refusal is **identical on GUI and MCP**
(identical code, identical field set, identical ordering); MCP returns it as a
**structured error result, not a throw**; the GUI renders it on the pane/stage
that hosted the control. The tool stays **listed in `tools/list`**
(present-and-refused; never delisted — exposure metadata is a static
declaration, and making discovery a function of a runtime-mutable security
setting would leak the level over MCP).
**Refusal:** `AiLevelDenied`. **Checkable:** below-floor call with a malformed
argument refuses `AiLevelDenied`, not `ValidationError`; provider/store/egress
counters read zero; `tools/list` still contains the tool. Every AI-bearing
app carries an `AiLevelDenied` row in its §6 fail-state table.

#### 4.2.5 The approval family and the shared minimum

**UDG-L14 (MUST).** The suite's approval semantics are a **family of four**
members with one **shared minimum** — not one semantic:

| Member | Shape |
| --- | --- |
| **Emerald review queue** | staging approval; actions `approve \| revise \| reject`; bulk snapshot revalidation; expiry; in-memory non-authoritative pending store |
| **Runestone privilege-approval** | version-snapshot revalidation at decision time |
| **Horoscope opt-in per-widget execution** | not a queue: an operator opt-in scope + a per-execution audit trail |
| **Catalog import approval** (4th — `MODEL-CATALOG-001`, §4.3.2 UDG-M12) | `imported → approved \| refused \| superseded` (all three terminal, never reusable); **the approval binds to a canonical-JSON content digest** — `revision` is provenance only; a same-revision-different-digest import refuses `ConflictError` with zero mutation; the commit is an **atomic whole-document replacement**; the previously approved revision stays in force until the commit; no field-wise merge; a local edit supersedes any pending import |

**Shared minimum (every member MUST satisfy; each app's §6 carries it):**

- **State machine:** `pending → approved | rejected | stale`. All three are
  terminal; `stale` is entered on (a) expiry, (b) a level lowering below the
  tool's `minLevel`, (c) a version/snapshot mismatch at decision time.
  Terminal states are never reusable.
  **Refusal:** `ConflictError` (late action, zero mutation). **Checkable:**
  model-based transition legality over the closed state set.
- **Vocabulary:** `approve | revise | reject`. **`retry` is not an action** — a
  retry is a **new request with a new reviewId**. (The guide's word "retry" is
  corrected here; `revise` is the agent-directed re-do.)
  **Checkable:** the action set is closed; no action named `retry`.
- **No self-approval.** The principal that produced a staged change cannot
  approve it. **One named exception:** a **human window-admin** may approve
  their **own human-origin** staged Git import; agent/LLM/MCP self-approval is
  always denied. **Refusal:** `NotAuthorized`. **Checkable:** self-approve as an
  agent/MCP principal → refused; the human-origin import exception accepted.
- **No authority mutation before approve.** Staging creates no authority; a
  pending item is not authority. A rejected item leaves authority unchanged.
  **Checkable:** read-after-stage shows the prior authority.
- **Expiry + bounded queue.** Every pending item has a max age; the queue has a
  max size; a full queue refuses **`OversizeInput`**; an expired entry becomes
  `stale` and a late action refuses **`ConflictError`** with zero mutation.
  **Checkable:** fill the queue → `OversizeInput`; expire then decide →
  `ConflictError`.
- **Audit.** Every decision is audited; a non-empty comment is logged and
  returned to the agent, bounded. **Checkable:** one audit record per decision.
- **Metadata-only rendering.** Candidate payloads and source text are never
  rendered — metadata only. **Checkable:** the review pane's authored forest
  carries no payload/source text.

**The fourth member's conformance.** The catalog import approval inherits the
whole shared minimum without new vocabulary: **one pending at a time** (a newer
import or a local edit supersedes it — the bounded queue), **no self-approval**
(the import is operator-origin and the module cannot approve its own import —
`NotAuthorized` for any non-operator principal), **no authority mutation before
approve** (the previously approved revision resolves until the commit),
**audit** to the module's own `approval.json` ring (§4.2.3 UDG-L13), and
**metadata-only rendering** in the operator settings section. Terminal-state
reuse refuses `ConflictError` with zero mutation. The digest binding and the
whole-document replacement are stated in §4.3.2 UDG-M12.

#### 4.2.6 MCP behaviour under `approvalRequired`

**UDG-L15 (MUST).** The **decision** (approve / revise / reject, and its bulk
forms) is **GUI-only** — window/operator origin, admin role, live session,
`origin === 'human'` — and is part of the `D4-CARVEOUT-SCOPE` (§4.2.8). Review
**state** is **MCP-readable** per `reviewId` (so an agent has visibility without
authority). An **MCP-origin gated call answers** — it does not hang:
**`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`**. Staging
succeeded; the commit is a separate object the caller cannot perform. The expiry
bound means a stalled caller is never a silent hang.
**Refusal:** `StagedAwaitingApproval` (the answer); `ConflictError` on a late
action; `NotAuthorized` on an MCP decision attempt. **Checkable:** the answer
carries the three fields; `expiresAt` is bounded; the decision tool does not
exist on MCP; a state read tool exists per `reviewId` (Emerald **GAP-34** where
absent).

#### 4.2.7 D4 semantics

**UDG-L16 (MUST).** The level **applies to** both surfaces (GUI and MCP) and is
**not settable through MCP** (nor the flag, ceiling, mapping, audit view, or
the setup flow). **At `ai-disabled` no AI-backed tool is reachable on either
surface.** **At `non-generative-only` no generative AI-backed tool is reachable**
(§4.2.1 — "generative AI-backed tool" is defined there), **while
embedding/decision tooling stays reachable on both surfaces.** In both cases
**every non-AI feature stays reachable on both** — D4 is **narrowed for AI
features and never for the rest**. The
absolute rule in `docs/integration-matrix.md` §5 is qualified accordingly in the
same landing pass.
**Refusal:** `AiLevelDenied`; the `admin-*` family for settings writes.
**Checkable:** at `ai-disabled` an **AI-backed** tool sweep on GUI and MCP
refuses; at `non-generative-only` a **generative AI-backed** tool sweep refuses
while an embedding/decision sweep passes on both surfaces; a non-AI tool sweep
passes on both; no MCP tool writes the level.

#### 4.2.8 The `D4-CARVEOUT-SCOPE` additions (exact list)

**UDG-L17 (MUST).** The D4 security-configuration carve-out (features blocked
from MCP, GUI-only) gains exactly:

1. **AI tooling configuration** — an app's **AI capability level**, its
   **`approvalRequired`** flag, its operator per-tool **`tierCeiling`**, its
   **tier→provider/model mapping** (including the **per-tool default override**,
   a tier→provider/model mapping change, UDG-M13), the **operator audit view** of level
   changes, and the **debug view** of the conversation log, the primary model
   output, and reasoning (UDG-C8 — operator-gated, off by default, audited);
2. **review-action authority** — the **approve / revise / reject** decision and
   its bulk forms on a staged AI/MCP change, together with the **agent-execution
   authorization** those decisions guard (the review queue's **state** remains
   MCP-readable; the **decision** does not);
3. **model-provider credentials and endpoints** — provider API keys; **the
   credential alias map** (the alias→vault-key mapping) and each alias's **seal
   state** (sealed / not sealed); **the provider-credential vault's
   configuration** (which backing store, and the store's own credential
   reference); the operator-approved **endpoint/origin allowlists** and
   **local-provider base URLs**; the **catalog bundle** (the operator-to-operator
   export/import file, which carries the endpoints); the **per-tool default
   override** (a tier→provider/model mapping change, group 1) and its audit view.
   **Not in this carve-out:** the catalog's **allowed content** — provider ids,
   provider kinds, labels, model ids, labels, model tiers, catalog
   credential-alias **names**, and the `fast`/`mid`/`heavy`/`ultra` tier defaults
   — which is **MCP-readable (read-only) and never MCP-settable** (a read-only
   projection tool; no MCP tool imports, approves, edits or seals).

**Also carved out (new clause).** The **catalog import-approval decision** and
the **vault seal/clear** acts are operator-origin settings acts and are never
MCP-settable; the vault seal/clear audit lives in the host auth audit
(`credential.seal` / `credential.clear`), the catalog approval in the module's
own `approval.json` ring, and the override write in the audit ring of §4.2.3
UDG-L13.

Everything else stays MCP-exposed. The AI carve-out narrows D4 **for AI
features and never for the rest** (§4.2.7).
**Refusal:** the `admin-*` family; absence of an MCP tool for each named item.
**Checkable:** a tool-catalog sweep finds no MCP tool for any of the three
groups (nor for the bundle, the alias map, the seal state, the vault
configuration or the override), and finds **no MCP tool that imports, approves,
edits or seals a catalog**; the allowed-content projection contains no endpoint
origin, alias or base URL and no secret.

---

### 4.3 Model tiers

#### 4.3.1 Vocabulary

**UDG-M1 (MUST).** The model-tier vocabulary is **`fast` < `mid` < `heavy` <
`ultra`** and nothing else. `ultra` is a **special promotion tier** above the three primary
designations (UDG-M10, §4.3.2) — the three primary designations keep the default heavy-role
models (UDG-M3). Per-tool bounds are `tierDefault` (required),
`tierFloor` (optional, default `fast`) and the operator's `tierCeiling`
(absent = **`ultra`**; the operator may cap it lower — e.g. `heavy` — to forbid
promotion — **supervisor design choice under the Ultra ruling**; the ruling sets the
promotion affordance, not the ceiling default, and the pre-ruling default was `heavy`).
A **custom model** is an explicit `{providerId, modelId}`.
The banned synonyms (§1.1) MUST NOT appear: "mid-grade"; "tier" for the AI
level; **`minAiTier`/`aiTier` as suite vocabulary** (grandfathered
Emerald-internal aliases only); "custom tier".
**Checkable:** vocabulary sweep over suite docs and per-app tool catalogs.

#### 4.3.2 The knobs and the decider

**UDG-M2 (MUST).** The **tool's own spec** declares `tierDefault` (required) and
`tierFloor` (optional), in its tool catalog next to `minLevel`. The **operator**
pins a per-tool `tierCeiling`. The **user's manual shift** is per-call and
bounded by `[tierFloor, tierCeiling]` **and** by the operator's **approved
catalog** (UDG-M12/M13); a **custom model** is bounded only by the
operator's approved-provider set. The granularity is **per tool**; an app whose
shipped routing is per call (Runestone's `routeKey`s + `ModelProviderPort.classify`)
reconciles through its own tier mapping (R1). **Pointer:** the catalog-supplied
tier defaults and the gate are **UDG-M12**; the per-tool default override is
**UDG-M13**; the credential store is **UDG-M14**.
**Refusal:** `ValidationError {field: 'tierCeiling'}` for out-of-order bounds
(`tierFloor > tierCeiling`, or `tierDefault` outside the bounds);
`ModelTierUnavailable` with reason **`tier-not-permitted`** for a per-call request above
`tierCeiling` or below `tierFloor` (**supervisor design choice under the Ultra ruling** — the
ruling sets the promotion affordance, not the refusal name).
**Checkable:** a per-call shift outside the bounds refuses `tier-not-permitted`; an absent
`tierCeiling` resolves to **`ultra`**; a catalog default outside the bounds never
resolves.

**UDG-M12 (MUST).** **Shared catalog defaults and the gate.** A suite-wide,
non-secret **model catalog** — delivered as the generic Provident module
`model-catalog` and owned by **`@auspicion/provident-model-catalog`** —
carries the provider/model entries and the **`tierDefaults`** mapping
(`fast`, `mid`, `heavy`, `ultra`). **The catalog MAY supply `ultra`**: a
`tierDefaults.ultra` entry is the model a **recorded promotion** resolves to,
and no tool may **default** to `ultra`. The `tierDefaults` mapping is
**config, not contract** (UDG-M3), and it never widens what an app may do.
**The gate applies to both sources:**
```
effective tier→model mapping for (app, tool) =
  gate( per-app operator override  ›  catalog tierDefaults  ›  (none) )
  where gate(source) :=  host hosted-opt-in satisfied (UDG-M4/UDR-28)
                      ∧  tierFloor ≤ tier(source) ≤ tierCeiling
  (none) or a failed gate ⇒ ModelTierUnavailable {reason:'no-provider-configured' | 'tier-not-permitted'}
```
A catalog default **never** resolves a hosted provider on a host whose operator
has not recorded the opt-in (UDG-M4/UDR-28 unchanged), and an override never
escapes the ceiling. **The `ultra` invariant:** a tool's `tierDefault` CANNOT be
`ultra`, and a per-tool default override or import naming an `ultra` model
refuses **`ModelTierUnavailable {reason:'tier-not-permitted'}`** unless the write
records a promotion; `ultra` is reached only by a recorded per-call promotion
(UDG-M10 unchanged). **The document is split in two scopes:** `CatalogAllowed`
(provider ids, kinds, labels, model ids, labels, tiers, catalog credential-alias
**names**, `tierDefaults` — no endpoint origin, alias or base URL, no secret) is
read by dependents on the **module bus** (`module:model-catalog.projection`,
`{schemaVersion, revision, digest, allowed}`, `quiet:true`) and projected
**read-only** to agents as a `publicTools` alias (D4 parity; **never
MCP-settable**); `CatalogEndpoints` (the operator-approved endpoint/origin
allowlist and local-provider base URLs) stays **per app** in that app's own
operator record and is **never** in the shared document. **The catalog carries
generative entries only** — an entry with `role:'embedding'` or
`role:'decision'` refuses `ValidationError {field:'role'}` at import
(UDG-M4/M8/M9 unchanged). **A removed catalog id fails closed**: an existing
override naming it refuses `no-provider-configured` at the next call and is
surfaced to the operator as `dangling` — never a silent re-tier. **The middleman
is a catalog reader** (UDG-C9's `tierDefault: fast` may come from
`tierDefaults.fast`): gated by the host's recorded opt-in like any other reader,
remaining `support-only` and never authority-changing (UDG-M6), and degrading
per **UDG-C12** when no catalog entry or no opt-in resolves. **Import is the
fourth approval-family member** (UDG-L14): `imported → approved | refused |
superseded`, approval bound to a canonical-JSON **digest**, whole-document
replacement, the prior approved in force until the commit. **No app declares a
hard `requires.modules` edge** (UDG-L18).
**Refusal:** `ModelTierUnavailable` (`no-provider-configured`,
`tier-not-permitted`); `ValidationError {field:'role'}`; `ConflictError`
(same-revision-different-digest); `admin-*` for any catalog write.
**Checkable:** a catalog default outside `[tierFloor, tierCeiling]` or without
the host opt-in never resolves; a tool whose spec declares `tierDefault: 'ultra'`
is refused; an override or import naming an `ultra` model without a promotion
refuses `tier-not-permitted`; the bus projection parses as `CatalogAllowed` and
a schema sweep finds no endpoint/secret field in it; an MCP tool sweep finds the
read alias and no write tool; an embedding-role entry refuses at import; a
removed id turns the override `dangling` and fails closed.

**UDG-M13 (MUST).** **The per-tool default override.** An operator may pin one
tool's tier→model mapping, per app, as a field of the **app's own per-tool
operator settings record** (the record that already holds `tierCeiling`,
§4.2.3 UDG-L8 — not the catalog module's store). It names a **catalog id**
(`providerId/modelId`) — never a raw endpoint, never a credential — and is
recorded as `{tool, tierDefaultOverride, catalogRevision, catalogDigest, at,
actor, surface, correlationId}`. **Write-time bounds check** — (i) and (ii) refuse `ValidationError
{field:'tierDefaultOverride'}`; (iii) and (iv) refuse as named in their clause:
(i) the candidate is in the approved catalog's allowed set; (ii) `tierFloor ≤
tier(candidate) ≤ tierCeiling`; (iii) `tier(candidate) ≠ 'ultra'` unless the
write records a promotion (a non-promotion override naming an `ultra` model
refuses `ModelTierUnavailable {reason:'tier-not-permitted'}`); (iv) `minLevel`
and `approvalRequired` are untouched (`UnknownField` for either in the same
write).
An **unknown or removed** catalog id refuses at the write; a **later** removal
fails closed at the next call (`no-provider-configured`, `dangling`).
**The override is operator-owned, per-app, admin-gated, audited, GUI-only** —
neither settable nor readable over MCP (carve-out, §4.2.8 item 1). Every write
appends one `tier-default-override` ring record (§4.2.3 UDG-L13) and fires the
pricing warning (§4.3.3 UDG-M11 — an override write is a model selection).
**Every call record names the effective mapping's source** (`'override' |
'catalog-default' | 'tool-spec'`) **plus the catalog revision and digest**
(UDG-M12). The override never changes authority (UDG-M6). **No user-facing
override exists in v1** (UDG-L8: a per-user override needs a new decision).
**Refusal:** `ValidationError {field:'tierDefaultOverride'}`; `UnknownField`;
`ModelTierUnavailable` (`tier-not-permitted`, `no-provider-configured`);
`admin-*`; absence of an MCP tool.
**Checkable:** an out-of-catalog, out-of-bounds, `ultra` (non-promotion) or
`minLevel`-touching write refuses; the override applies only to its own tool and
app; the call record carries the source + revision + digest; an MCP sweep finds
no tool that reads or writes it; an audit record appears per write.

**UDG-M10 (MUST — promote to Ultra; **the tier, the two models, the promotion affordance and
the non-routing rule are the user's ruling of 2026-12-28** (proposal §3.4; review §7.10); the
ceiling default, the refusal reason and the record are **supervisor design choices under it**).**
`ultra` is an opt-in **promotion** above the three primary designations: the user MAY **promote
a `heavy` task to `ultra`** for that call with a quick, explicit, **recorded** action (a per-call
shift to `ultra`, bounded by `[tierFloor, tierCeiling]` — UDG-M2's shift mechanism at the `ultra`
rung). Promotion is **never automatic** — no silent upgrade (UDG-M5) — and **never changes
authority** (UDG-M6). A tier request is a per-call argument available on **both surfaces** (a GUI
action, or an MCP tool argument — tiers are not an authority control, UDG-M6); an MCP-origin
call may request a tier within the bounds and refuses `tier-not-permitted` above the ceiling.
**The record:** every call's record carries the resolved `tier` (and `promotedFrom: 'heavy'` when
promoted); an `ultra` promotion ALSO writes an audit-ring entry
`{at, actor, surface, tierFrom: 'heavy', tierTo: 'ultra', correlationId}` in the operator
storeroom — UDG-L13's ring extended with this record type; the audit view stays GUI-only
(§4.2.8). **The suite does not design around the capability difference** between a heavy model
and an ultra model (Opus vs Fable, Sol vs Astra): no task classification, routing, evaluation, or
default may depend on that difference — Ultra exists so a user can reach a stronger model on
demand, not as a routing axis. (The ruling's wording is "not a *current* design consideration";
this contract writes it as a standing prohibition — reopening it, e.g. routing on the
heavy-versus-ultra difference, is a decision, not drift.)
**Refusal:** `ModelTierUnavailable` (`tier-not-permitted`) when `tierCeiling` forbids `ultra`.
**Checkable:** a promoted call records `tier: 'ultra'` + `promotedFrom: 'heavy'` and appends one
redacted audit-ring entry; a shift above `tierCeiling` refuses `tier-not-permitted`; no automatic
promotion path exists; grep for any classification/router term that distinguishes `heavy` from
`ultra` (none permitted).

#### 4.3.3 Provider default table — user-supplied; **config, not contract**

**UDG-M3 (MUST).** These are **operator configuration defaults**, not contract.
No tier name resolves to a vendor model by contract; the tier vocabulary is the
contract.

| Tier | Anthropic | OpenAI | Google | Open-weight collective |
| --- | --- | --- | --- | --- |
| **fast** | **Haiku** | **Luna** | **Gemini 3.X Flash** *(older Flash series)* | DS Flash Low *(guide example)* |
| **mid** | **Sonnet** | **Terra** | **Hydrogen**, **Helium** *(~$1.50/1M)* | DS Flash High *(guide example)* |
| **heavy** | **Opus** | **Sol** | **Carbon** *($4.00/1M)*, **Neon** *($3.00/1M)* | **Kimi** *(guide example)* |
| **ultra** *(promotion)* | **Fable** | **Astra** | **none** *(no Ultra-tier model)* | **none currently** *(no open-weight model benchmarks in ultra)* |

- **Anthropic** Haiku / Sonnet / Opus, **plus Fable at `ultra`** (user, UD-7 + Ultra ruling).
- **OpenAI** Luna / Terra / Sol, with **Astra** at `ultra` (since 5.6/6, user).
- **Google** (user, 2026-12-28 correction): **no Ultra-tier model currently**; current-gen slate
  **Hydrogen / Helium** (mid, ~$1.50/1M) and **Carbon** ($4.00/1M) / **Neon** ($3.00/1M) (heavy);
  the **older Gemini 3.X Flash series fills the `fast` tier**. (The earlier
  "Gemini 4 Carbon/Argon/Neon" mapping is superseded; Argon is not in the supplied slate.)
- **Open-weight collective** — the **non-Anthropic / non-Google / non-OpenAI** models
  (DeepSeek, Moonshot and the other open-weight labs) are viewed as **one collective filling the
  three primary designations** (DS Flash Low → fast, DS Flash High → mid, Kimi → heavy, per the
  guide's examples); **no open-weight model benchmarks in the `ultra` tier currently**.
- **Ultra is a special promotion tier, not a design axis** (UDG-M10): the three primary
  designations keep their default heavy-role models; a `heavy` task can be promoted to `ultra`
  per call; no routing, classification, or evaluation depends on Opus-vs-Fable or Sol-vs-Astra.
- **`fake-deterministic`** remains the deterministic **test** provider at every tier.

**Checkable:** an unknown provider/model refuses (UDG-M5); the table is labelled
config in every app's settings surface.

**UDG-M11 (SHOULD — pricing sanity warning at model selection; **the lookup-and-warn idea, the
tier bands and the Google/open-weight slate are the user's ruling of 2026-12-28** (proposal §3.5;
review §7.11); the warning identifier, the "input rate per 1M tokens" reading, the
best-effort/disableable/telemetry-free form and "warning, never a refusal" are **supervisor
design choices under it**).** Where a
provider exposes a machine-readable price for a model, the app SHOULD look up the selected
model's quoted API price (**per 1M tokens, input rate**) at **model selection** and surface a
**non-blocking warning** when the price is out of line with the tier's expected band:
**fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A** (no expected band — Ultra is not
priced by the band). It is a **warning, never a refusal**: the selection is allowed, nothing
blocks, and the check is best-effort — **no network, no quote, or an unparseable quote ⇒ no
warning** (D2: the lookup is optional, must be disableable by the operator, and is telemetry-free).
Local providers (Ollama) have no API price and are never warned. The warning names the tier, the
model, the quoted price and the band: **`ModelPricingOutOfBand {tier, model, pricePerMillion,
band}`** (a warning identifier, not a refusal — §6.1). This is a **model-selection-time** check
on the operator settings surface (and in an in-app model picker); it does not re-price existing
configurations and never changes a tier or a ceiling.
**Refusal:** — (a warning only). **Checkable:** select a model whose quoted price exceeds its
tier's band → the warning appears and the selection still succeeds; sever the network → no
warning, no failure; a local model → no lookup; a promotion to `ultra` → no band warning
(`ultra N/A`).

#### 4.3.4 The local-default rule (user ruling, UD-8)

**UDG-M4 (MUST).** **Embedding/decision (non-generative) AI is local by default
in every app.** For **generative** tiers a local default holds **where the
deployment's hardware supports it** — consumer local hardware is not expected
to support the models above the **`fast`** tier — and above `fast` the operator
MUST **explicitly opt in** to a hosted provider (all the more for `ultra`, whose
designated models are hosted). **No tier default resolves to
a hosted provider without explicit opt-in.** The local endpoint precedent is
Ollama on loopback (`127.0.0.1:11434`); `fake-deterministic` satisfies the
default in deterministic tests.
**Refusal:** `ModelTierUnavailable`; — (mapping inspection). **Checkable:** a
deployment with no cloud credentials runs embedding/decision locally and no
generative tier above `fast` resolves to a hosted endpoint; a hosted endpoint
requires a recorded opt-in. **Catalog clause (`MODEL-CATALOG-001`, §4.3.2
UDG-M12):** no **catalog** default resolves to a hosted provider without the
host's recorded opt-in — the gate applies to both sources — and the catalog's
tier→model table is labelled **config, not contract**.

#### 4.3.5 Fail-closed — `ModelTierUnavailable`

**UDG-M5 (MUST).** An unconfigured, unavailable or unknown tier or model
MUST refuse **`ModelTierUnavailable {tier, providerId?, modelId?, reason:
'no-provider-configured' | 'provider-unreachable' | 'model-not-found' |
'tier-not-permitted'}`** (`tier-not-permitted` = the request was outside
`[tierFloor, tierCeiling]`, e.g. a promotion above the operator's ceiling) —
**never a silent cross-tier fallback** (no downgrade, no upgrade), matching
Runestone's shipped no-fallback rule (its `fallbackRouteKey` is refused).
**One caller-visible refusal for the whole credential/vault family**
(`MODEL-CATALOG-001`, §4.3.7 UDG-M14): an absent, invalid, locked or
unavailable credential/vault **all** answer the **same** caller-visible object —
`ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}`
— identical on **GUI and MCP**. The internal causes (`CredentialMissing`,
`CredentialInvalid`, `vault-locked`, `vault-unavailable`) are **never
caller-visible**: they appear in the host audit and the app's own logs only
(§6.1 internal rows), because anything finer is a vault-existence oracle over
MCP and leaks a carved-out datum. **The `ModelTierUnavailable` reason enum is
unchanged** — it gains **no** store-outage reason (a recorded
dismissal-with-rationale, §6.3).
**Refusal:** `ModelTierUnavailable`. **Checkable:** unconfigure tier → the
refusal carries the reason; no call resolves to another tier or model; an
unknown `{providerId, modelId}` refuses `model-not-found`; an absent, invalid,
locked or unavailable credential produces byte-identical caller-visible answers
on GUI and MCP, naming no internal cause; the reason enum in §6.1 is the four
names.

#### 4.3.6 A tier never changes authority

**UDG-M6 (MUST).** A model tier changes **which** model is called — never
citations, validation, or approval gates; the **refusal set is tier-invariant**.
**Refusal:** — (tier-invariance of the same refusal set). **Checkable:** the
same failing and passing call set at every tier yields identical refusal codes;
approval gating varies only with `approvalRequired`.

#### 4.3.7 Provider registry, shared catalog, and credentials

**UDG-M7 (MUST).** **The provider/model registry and the endpoint allowlist stay
per app** — the suite decision is naming only; **a foundation registry is
rejected, and the rejection is sharpened: the foundation gains no AI concept at
all** (§1.1 vocabulary; `tier`/`model`/`llm`/`aiLevel`/`provider` occur 0 times
in `Provident-Electron/src` and `Provident-Node/src`, and the credential vault is
a generic **operator credential namespace** whose API carries no provider/model
noun — "provider-credential" vocabulary lives in suite and app specs only).
**A shared, non-secret model catalog** MAY be read from the generic
`model-catalog` module, **per app**, via the module bus (§4.3.2 UDG-M12) — it
sits **beside** the per-app registry and never replaces it. **Credential aliases
name entries in the per-host provider-credential vault** (§4.3.7 UDG-M14), not
in a per-app store. Runestone's registry
is the record: its `ModelSelection` (`providerId`, `modelId`,
`credentialAliasId?`, masked projections), the provider kinds
`openai-compatible | anthropic | ollama | fake-deterministic`, the operator
settings door, operator-approved endpoints, DNS pin, loopback-only `http`, and
**vault credential aliases only** — cited, never restated. Credentials and
endpoints are in the carve-out (§4.2.8 item 3). **The DNS pin stays an
obligation**: an app's own pin check runs **before** it issues the call; on
Provident-Electron the foundation's service door applies no pin today (**GAP-37**,
unit `CAT-F-E1a`).
**Refusal:** the `admin-*` family; `UnknownField` for a credential-shaped
argument. **Checkable:** no raw credential enters arguments, results, logs, or
artifacts; no MCP tool exposes endpoint/credential config; the foundation grep
returns 0 for the AI nouns; a sibling app reads the catalog from the bus, never
from another module's `ctx.storage`.

**UDG-M14 (MUST).** **The per-host provider-credential vault** (the second
no-MCP-path store, §4.2.3 UDG-L9). **Narrow:** it holds **provider credentials
only** — no session refresh token, no control key, no service credential; the
catalog module holds **no credentials** at all. **Passphrase-arm only:** where no
passphrase is supplied the vault is `unavailable` and resolution fails closed —
**never a silent per-app `safeStorage` fallback**. **One vault per OS user**
(the packaged app name is the OS identity, so the passphrase arm is the only
app-independent arm); the vault root is **shared by every app of that OS account
on that machine** (Electron: `--provident-shared-root` / `PROVIDENT_SHARED_ROOT`,
deliberately not `--provident-user-data`; Node: a host-level root outside every
per-profile root; both units are `CAT-F-E1b` / `CAT-F-N1`). **The credential alias grammar:**
`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, length **3..48**, and the alias MUST NOT
contain `constructor`, `prototype` or `__`. **One convergent spelling, carried by
the operator-owned credential alias map:** **`host:operator/<alias>` on both hosts** — after **GAP-40's closure**
(`provident-webhost@0.1.2`, `D-12`) the two hosts share **one vault-ref grammar**
(`^(module|provider|host):(<owner>)/(<name>)`); the form `credential-alias:<alias>`
and the colon keys are not legal convergent refs and are **withdrawn** (the Electron
twin's key migration is GAP-37's half / `D-12`); the map is **injective** (one alias → one
key) and is identity on the convergent grammar; stored in a host-owned operator record beside the vault, and written by
the same admin-gated act that seals the value. **Refusal at import / approval /
seal time, never at call time:** an alias outside the grammar refuses
`ValidationError {field:'credentialAliasId'}` at catalog import/approval, and at
the vault door with each host's own name (Node `secret-ref-invalid`; Electron
`credential-alias-invalid` — **GAP-37**). **The host resolves at egress:** the
credential is resolved only by the host process, only after the operator's
approved-endpoint check (and the app's DNS pin), and injected into the request
as a host-set header; **no module holds a value, no value returns to a module,
renderer or MCP caller**, and no module reaches the vault directly. **The vault
is a host/foundation feature and never a module store**; every write is
admin-gated and audited (`credential.seal` / `credential.clear` in the host
auth audit), and a read answers **sealed / not-sealed only**. **No cross-call
caching of a resolved value**; the shared vault is **single-writer-safe** (a
lock plus a monotonic generation; a stale write refuses `vault-conflict`).
**The alternate store is deferred** (`MODEL-CATALOG-ALTERNATE-STORE`, D19) — when
funded it is a **Node-side feature and an accepted Node/Electron parity break**.
**Refusal:** `credential-alias-invalid` / `secret-ref-invalid`; `vault-conflict`;
`ModelTierUnavailable {reason:'no-provider-configured'}` at the app boundary;
`admin-*`. **Checkable:** a key outside the alias namespace refuses a write; an
out-of-grammar alias refuses at import/approval/seal; the alias map is injective;
a module-originated resolve returns no value; a vault read answers
sealed/not-sealed only; an MCP sweep finds no tool that reads or writes the vault
or the alias map; with no passphrase the resolution fails closed with no
`safeStorage` fallback; a stale-generation write refuses `vault-conflict`.

#### 4.3.8 A tier/model identity change forces a rebuild

**UDG-M8 (MUST).** A tier/model change that alters the **provider/model
identity** invalidates derived caches and forces a rebuild — **never a silent
reuse or silent mismatch** (the `ENGINE-DURABLE-INDEX-PERSISTENCE` bound). For a
headless engine the identity is **launch-time** and the rebuild cost is named in
its contract.
**Refusal:** `ModelTierUnavailable` (or the index validation refusal).
**Checkable:** an index built under identity A is not reused under identity B; a
launch-time identity is not runtime-selectable.

#### 4.3.9 Gnosis scoping — the level maps onto a closed parameter set

**UDG-M9 (MUST).** For a headless engine the **level** governs *whether* via a
**closed set of permitted `ragQuery`/`ragStream` parameter combinations at the
shell**; the **tier** governs *which* only for the **shell's own** generative
calls; the **embedding / reranker / compressor model identity is launch-time**
(its change is an operator act whose cost is a full derived-index rebuild,
named in the `gnosis.md` amendment). The shell — not the engine — owns the
refusal. No Gnosis code change is required.

| Level | Shell-admitted `ragQuery`/`ragStream` combinations |
| --- | --- |
| `ai-disabled` | `mode ∈ {flat, graph}` only; `hyde: false`; `compression ∈ {none, filter}`; `multiQuery.enabled: false`; `subTaskDag.enabled: false`; no reranker; no candidate-fact proposal; no fact commit |
| `non-generative-only` | adds the embedding leg (`mode ∈ {vector, hybrid}`); **no** generative leg (`hyde`, `compression: extract\|graph`, `multiQuery`, `subTaskDag`, candidate proposal, fact commit) |
| `support-only` | adds the generative support surface: candidate-fact proposal **and** the commit of `fact`/`relation` nodes and interlinking (outside the document flow, §4.2.1.1) |
| `full` | adds writes **inside the document flow**: `content` nodes, `doc-head`/`next-section`/`doc-end`/`doc-child` structure edges, document metadata |

**Refusal:** `AiLevelDenied` at the shell. **Checkable:** the admitted set ⊆
the permitted set per level; the engine is never called with a forbidden
combination. *(This table supersedes the pre-ruling "proposal = support-only /
commit = full" mapping of review §5.1 C.6 for non-document-flow nodes: under
the user's criterion, fact/relation writes are outside the document flow and
are `support-only`; "full adds the fact commit" is withdrawn.)*

---

### 4.4 No-context-chatbox — the three predicates and the carve-outs

**Why P-1 exists (user rationale, business case — recorded, not a rule).** The generalized
"do-anything" chatbox is **already available to the user** — through the **MCP ports** and through
the **model providers' own standard UIs** — so a suite app does not need to re-create it; a user
entering one of the relatively specialized Auspicion Suite apps can be presumed to already want a
more concretely **sandboxed / structured** UX. (This is the *reasoning* behind UDG-C1; the
normative content is the predicate itself.)

**UDG-C1 (MUST — P-1, the prohibition predicate).** No suite app's **primary AI
interaction surface** may contain a free-text input whose submission carries **no
named target** — i.e. a submit whose request object does not identify an object
the user selected (a **selection, document, node, run, page, widget,
conversation, or board/topic**). The *primary AI interaction surface* is the
app's landing surface and the surface that first accepts a user AI request.
Every user AI input MUST attach to a **contextual action with an identified
object**.
**Refusal:** `ValidationError {field: 'anchor'}` where a carve-out applies
(Familiar — TBD, UDG-C4); otherwise — (inspection). **Checkable:** a predicate over
the **request shape** (a required non-empty target field) and over the authored
forest (a text-input node whose action carries no target prop). The existing
precedent has exactly that shape: Emerald's per-row review controls with a
per-row comment input carrying `{reviewId, action}`.

**UDG-C2 (MUST — P-2).** AI output and AI requests for user information render
as **pane/stage output** — a node id the app's layout declares — authored via
`ctx.render.pane(id).author(forest)` / `ctx.render.stage(pageId).author(forest)`
and announced by `pane-rendered`/`stage-rendered`. **Never an appended artifact
mutation.**
**Refusal:** `pane-zone-undeclared` (an undeclared pane zone);
`template-stage-not-a-page` (a stage builder that does not return a page id).
**Checkable:** every AI output node id is declared in the app's layout; no AI
output is an artifact write outside the render pipeline.

**UDG-C3 (MUST — P-3).** Each app declares its **deliverable form(s)** in its
contract. Working declarations: Emerald = committed source files in the project
+ staged review items; Astrographer = published documents/wiki pages pushed to
Astral as `provident-graph/1`; Gnosis = fact/graph state + `RagResult` with
citations; Zodiac = query replies; Runestone = run records / work items /
ecosystem graph; Horoscope = the dashboard + to-do list; Familiar = the facts
table + task list (plus deliverables it delegates).
**Checkable:** each app's contract carries a deliverable-form sentence.

#### 4.4.1 Carve-outs

> **Familiar (user, 2026-12-28):** whether Familiar is an exception to P-1 is **TBD** — its
> interaction-start presentation is undecided; **whatever is chosen, Familiar uses the middleman
> presentation format** (§4.7, UDG-C9–C11). The anchored-conversation shape in UDG-C4 is a
> **conditional candidate**, not a decided exemption (§7.1 item 5; U7 settles it).

**UDG-C4 (MUST — Familiar: exception status TBD; the middleman format applies regardless; user,
2026-12-28).** Whether Familiar is an exception to P-1 is **TBD** — its interaction-start
presentation is undecided. **Whatever presentation is chosen, Familiar uses the middleman
presentation format** (UDG-C9–C11: a running summary of current state, assumptions, open
questions and goals/TODOs that is interactable by the user). **If** an anchored conversation
surface is adopted, each turn is anchored: `sendMessage(conversationId, {content, anchor?})`
(MCP: `familiar_send_message(conversation_id, content, anchor?)`) accepts an optional object
anchor, the **UI MUST require an anchor for a turn that would otherwise be unaddressed**, and an
unanchored landing input with no conversation is in violation; the refusal **reuses
`ValidationError`** with `{field: 'anchor'}` (no new name). Familiar's conversation model and
its 1:1 MCP mapping are otherwise unchanged. The anchored shape is a **conditional candidate**,
not a decided exemption.
**Refusal:** `ValidationError {field: 'anchor'}` (if the anchored shape is adopted).
**Checkable:** whatever the interaction-start presentation, Familiar's presentation layer is the
middleman format (UDG-C11's four item kinds, interactable); if an anchored conversation is
adopted, an unanchored turn with no conversation refuses with `field: 'anchor'`, an anchored turn
proceeds, and the MCP tool list stays 1:1 with the GUI screens.

**UDG-C5 (MUST — Mystery, parked; no carve-out for Runestone).** Mystery's post
composer is a **subject-addressed** input (a board/topic/reference is the
object); it is carved out **once `docs/specs/mystery.md` exists** — until then it
is a parked candidate, not an exemption. **No carve-out for Runestone**:
Runestone's frozen layout declares 8 panes and 1 stage and **no conversation
surface**; its `user-chat` entry type is a bounded prompt on an ecosystem-graph
node — a named target, not a chatbox UI. Emerald and Horoscope need no
carve-out (Horoscope's agent opt-in is a widget setting — a named target).
**Checkable:** the carve-out list is closed (Familiar — TBD, UDG-C4; Mystery — parked); an app
without a recorded carve-out carries no unanchored primary input.

#### 4.4.2 Ownership, the request shape, and the foundation handoff

**UDG-C6 (MUST).** The rule is **suite-wide**; its enforcement home is
**per-app** (the primary surface and the deliverable form are app-level
properties). The requirement is on the **request shape, not a gesture**: the
foundation constructs **no right-click (`contextmenu`) gesture at all** (0
occurrences in `Provident-Electron/src`; the 2 `tests/` occurrences are comments
asserting the absence) — that is a **handoff (GAP-33, owner
`../Provident-Electron`, twin `../Provident-Node`)**, not a suite rule. The two
existing context-attached precedents are Emerald's per-row review controls +
comment input and Runestone's sender work input.
**Checkable:** the request-shape predicate (UDG-C1); the GAP-33 row exists.

#### 4.4.3 Theming boundary

**UDG-C7 (MUST NOT).** This rule authorizes **no** palette or theme-token
mandate. Theme tokens remain **app-scoped**, validated CSS variables applied to
the app root / Shadow DOM and never overriding shell/trust/panel styles
(`render-style-refused`, `view-theme-refused`). The 11-token
**`BRAND-BANNER-THEMING`** palette is the **LinkedIn banner asset** contract, not
in-app chrome, and MUST NOT be read as a UI-theme mandate. Nothing in this
contract overrides `render-style-refused` or `view-theme-refused`.
**Refusal:** `render-style-refused`; `view-theme-refused`. **Checkable:** no
theme token from the banner palette appears in an app's authored theme
declaration; no rule here touches the theme pipeline.

---

### 4.5 The level-change transition table (the settle-before-answer barrier)

The foundation constraint that forbids the obvious design: the store fires every
listener **synchronously inside the verb**, a main half re-entering the store
during its own delivery is refused **`reentrant-call`**, and since
`provident-storeroom@2.0.0` the package **settles listeners before the write
answers**; a listener's own write opens a **fresh message log**. So "cascade"
cannot mean a background repair writer — and it does not have to.

| Event | Effect | Timing / barrier | Refusal | Authority mutation |
| --- | --- | --- | --- | --- |
| Operator lowers level L→L′, L′<L | 1. the AI-settings record commits L′ | the write itself | — | the record only |
| | 2. every pending approval item whose tool `minLevel` > L′ → **`stale`** | the review store's listener issues these as **one dependent commit** (its own message log); because the listener returns a thenable, **the level write does not answer until that commit has settled** | — | none (`candidateCleared`; tombstone retained) |
| | 3. any later approve/revise/reject on a stale item | — | `ConflictError`, **zero mutation**, never returns the item to `pending` | none |
| | 4. the next call to any tool with `minLevel` > L′ | evaluated at call time | `AiLevelDenied` | none |
| | 5. a provider call **in flight** at the lowering | cancelled at its own abort point; its settlement is **discarded** | a would-be stage refuses `AiLevelDenied` and stages nothing | none |
| | 6. queued derived-index / enrichment work (e.g. `zodiac_enrich`) | queue entry → `dropped`, reason `AiLevelDenied`, **retained as a record** (never silently deleted) | — | none |
| Operator raises level L→L′, L′>L | capability widens; **nothing is resurrected** — dropped entries stay dropped, stale items stay stale | the next call | — | the record only |
| `approvalRequired` toggled | the flag changes; pending items are re-evaluated against the **current** level | same commit | — | the record only |
| Fresh install | the record is **absent / `unconfigured`**; the **effective default** is `ai-disabled` + `approvalRequired: false` until the setup flow **populates** the record (§4.6) | boot | — | none until the flow writes the record |

**UDG-X1 (MUST — the barrier).** When the operator's level-lowering write
returns, **every pending approval item no longer permitted is already `stale`
and no provider call can begin**. The stale-ing is **one dependent commit** that
must settle before the level write answers — **no background repair writer**;
`reentrant-call` is respected. **Refusal:** `ConflictError` on a late action.
**Checkable:** race an approve attempt against the write's return; the approve
refuses and no mutation lands.

**UDG-X2 (MUST).** A provider call **in flight** at the lowering is cancelled at
its own abort point; its settlement is **discarded** — no late emission,
mutation, or event. A would-be stage refuses `AiLevelDenied` and stages nothing.
**Refusal:** `AiLevelDenied`. **Checkable:** no late write, event, or row after
the abort point.

**UDG-X3 (MUST).** A queued derived-index / enrichment entry is **`dropped`**
with reason `AiLevelDenied`, **retained as a record** (never silently deleted),
never resumed, and **never resurrected** by a later raise.
**Refusal:** — (the queue record is the checkable). **Checkable:** queue entry
state `dropped`; a raise leaves it `dropped`.

**UDG-X4 (MUST).** Raising the level **resurrects nothing**; every level change,
every `approvalRequired` toggle and every review decision is **audited**
(§4.2.3, UDG-L13). **Checkable:** the audit ring; dropped/stale records
unchanged by a raise.

**UDG-X5 (MUST).** An `approvalRequired` toggle re-evaluates pending items
against the **current** level in the same commit. **Checkable:** toggle under a
pending item and observe its state against the current level.

---

### 4.6 The fresh-install setup flow (ACP-23..ACP-27)

**UDG-S1 (MUST).** On a fresh install / an unconfigured AI settings record the
app MUST run a **setup flow** that (a) **populates the app's AI settings record**
and (b) **prompts the operator for the level decision**, showing the **five
named presets** and the two-axis meaning (axis 1 ladder × independent
`approvalRequired`, legal at every rung). On a fresh install the record is
**absent / `unconfigured`** and the **effective default** is `ai-disabled` +
`approvalRequired: false` (UDG-L12); the flow is the **only path that populates
the record with a non-default level**.
**Refusal:** `SetupAlreadyConfigured` (see **UDG-S5**). **Checkable:** a fresh
record is `unconfigured`; no other path sets a non-default level.

**UDG-S2 (MUST).** If the operator selects **`ai-disabled`**, the flow **resolves
the config and exits**: **no provider details are requested**; the recorded
state is `ai-disabled` + `approvalRequired: false` + every other default.
**Refusal:** — (the resolved record is the checkable). **Checkable:** zero
provider-detail prompts; the exact resolved record; the flow is terminal.

**UDG-S3 (MUST).** If the operator selects **any permissive level** (any level
above `ai-disabled`), the flow **proceeds to request provider details** —
provider kind (`openai-compatible | anthropic | ollama | fake-deterministic`),
endpoint, credential alias, and tier→model mapping — and **does not resolve that
level** until a provider for the selected tiers is configured **or** the
operator explicitly accepts the refusal (`ModelTierUnavailable` at call time).
**Refusal:** `SetupProviderRequired` (the level is not resolved without provider
details); `ModelTierUnavailable` (at call time). **Checkable:** abandoning at
provider details leaves the level unresolved and calls refusing; an explicit
acceptance is recorded and produces `ModelTierUnavailable` at call time.

**UDG-S4 (MUST).** The setup flow is **operator-owned, admin-gated, audited and
GUI-only** — never settable through MCP (the same carve-out as the level
itself, §4.2.8).
**Refusal:** the `admin-*` family; the MCP surface has no setup tool.
**Checkable:** no MCP tool starts or completes the flow; each step is audited.

**UDG-S5 (MUST).** The flow runs **only on a fresh install / unconfigured
record**; it **never silently changes an existing configured level**, and
re-running it is an **explicit operator act**.
**Refusal:** `SetupAlreadyConfigured`. **Checkable:** re-running on a configured
record without an explicit operator act refuses `SetupAlreadyConfigured`; an
upgrade leaves the configured level untouched.

**The flow's states:**

```
unconfigured
   │ (first run / unconfigured record)
   ▼
prompting ──(operator selects ai-disabled)──► resolved-and-exited   [terminal]
   │
   └──(operator selects any permissive level)──► requesting-provider-details
                                                        │
                                                        ▼
                                                    validating ──(provider configured
                                                        │          or refusal accepted)
                                                        ▼
                                                    resolved              [terminal]
```

| State | Observable |
| --- | --- |
| `unconfigured` | the AI settings record is absent or empty; `ai-disabled` + `approvalRequired: false` is the **effective default** until the flow populates the record |
| `prompting` | the five presets and the two-axis meaning are shown; the operator's decision is the only input |
| `requesting-provider-details` | provider kind / endpoint / credential alias / tier→model mapping requested; level not yet resolved |
| `validating` | the provider details are validated; an invalid/absent provider keeps the flow here |
| `resolved-and-exited` | `ai-disabled` + `approvalRequired: false` + defaults recorded; terminal |
| `resolved` | the chosen level + provider mapping recorded; terminal |

**Refusals of the flow:** `SetupProviderRequired`, `SetupAlreadyConfigured`,
plus reuse of `AiLevelDenied`, `ModelTierUnavailable`, `ValidationError`, and
the `admin-*` family.

---

### 4.7 The middleman presentation layer (the standard UI that replaces the chat log)

> **Clarification (2026-12-29, `MEDIUM-MODULE`):** this interface is the **`Medium` module** — a
> suite-wide shared module in `Provident Modules/Medium/` (interpreter / presentation-layer agent
> interface for the Provident foundation), **not** the model-catalog module. The catalog covers
> model management and storage only (its document, store + import-approval machine, bus projection,
> read alias and settings sections) and is a named reader of the middleman's `tierDefault: fast`.
> **Register note:** `UDR-31..UDR-37` keep `per-app presentation unit` as their `home` until a
> `MEDIUM-*` spec unit opens.

The no-context-chatbox rules (§4.4) prohibit an unaddressed free-text landing prompt; this
section names **what the user sees instead**. The C prefix covers the interaction/presentation
layer.

**UDG-C8 (MUST — default non-exposure; user ruling 2026-12-28).** By default the user is **not**
given direct view access to the **conversation log**, the **primary model's output**, or
**chain-of-thought reasoning**. The user sees the **presentation layer** (UDG-C9–C11). A
**debug view** exposing any of the three exists only as an **operator-gated, GUI-only (D4
carve-out, §4.2.8), audited** affordance, **off by default** — enabling it is an explicit
operator act recorded in the audit ring (UDG-L13 gains a `debug-view` toggle record); the debug
view is never settable through MCP and never on by default in any distribution. (Supervisor
design choices under the ruling: operator-gated, GUI-only, audited, off by default — the ruling
says "may have debug access".)
**Refusal:** the `admin-*` family; absence of any MCP tool for the debug view.
**Checkable:** no default user-facing surface renders the conversation log, the primary model
output or reasoning; an MCP tool sweep finds no debug-view tool; a fresh install's debug view is
off; toggling it appends an audit-ring entry.

**UDG-C9 (MUST — the middleman; user ruling 2026-12-28).** The presentation layer is maintained
by a **middleman** component that **reads the main model's output, reasoning and actions** and
writes (a) a **per-session mini-wiki** (UDG-C10) and (b) the **running summary** (UDG-C11). The
middleman **defaults to the `fast` model tier** (`tierDefault: fast`; the user/operator may shift
it within the tier bounds, UDG-M2 — the `ultra` promotion is permitted like any other tier). Its
writes are **session/derived state — NOT the app's document flow** — so its own writes are a
`support-only` function (never `full`, §4.2.1.1); it **never changes authority** (UDG-M6). **The
middleman works at `support-only` or higher** (user correction, 2026-12-28): that is **the same
floor as the LLM tools it presents** — they are inherently `support-only` or above — so the
middleman adds **no extra level requirement of its own** (its floor is the tools' floor, not an
independent gate). At a level below `support-only` it does not run, and neither do the tools it
would present (the app-side consequence is UDG-C12).
It is a model-selection-visible component (UDG-M11 applies to its model).
**Catalog clause (`MODEL-CATALOG-001`, §4.3.2 UDG-M12):** the middleman is a
**catalog reader** — its `tierDefault: fast` may come from the catalog's
`tierDefaults.fast`, **gated by the host's recorded opt-in like any other
reader** (a hosted `fast` default requires the opt-in), and where no catalog
entry or no opt-in resolves it **degrades per UDG-C12** (no AI-backed tool is
running; the presentation layer falls back to its last committed summary or
pre-authored panes; no AI-only surface).
**Refusal:** `AiLevelDenied` (the same refusal that denies the tools it presents — the level is
below `support-only`); `ModelTierUnavailable` (its tier unavailable).
**Checkable:** the middleman runs only at `support-only` or above (the floor of the tools it
presents); it refuses `AiLevelDenied` at `non-generative-only` exactly as those tools do; its
calls record `tier` and its role; its writes land only in the session store (mini-wiki +
summary), never a document-flow node; every tool it presents has `minLevel ≥ support-only`.

**UDG-C10 (MUST — the per-session mini-wiki; user ruling 2026-12-28).** The middleman writes a
**per-session mini-wiki**: a local (D2) store **scoped to the session**, **referenceable by the
main model or sub-agents** (read/write through the app's store and its agent tools — a named
target, so it is not a no-context surface), and **not the app's document flow** (no document-flow
write, no `full` permission needed). Its **persistence at session close is user-configurable** —
three modes: **immediate wipe**, **managed close-out**, or **archival** (UDG-C13/UDG-C14).
**Refusal:** the app's store refusals (`ValidationError` for an unscoped address).
**Checkable:** the mini-wiki's addresses are session-scoped; the main model and sub-agents can
read it through an agent tool; no document-flow node is written by it.

**UDG-C11 (MUST — the running summary, interactable by the user; user ruling 2026-12-28).** The
**presentation layer** is a **running summary** of **current state, assumptions, open
questions, goals/TODOs** — rebuilt/updated as the main model acts — and it is **interactable by
the user**: the user answers open questions, confirms or corrects assumptions, edits goals/TODOs
(and any other named-target control the app declares); **those interactions are visible to the
middleman and to the main model** (so the user steers through the summary, not through a chat
log). It renders as **pane/stage output** (UDG-C2) into nodes the app's layout declares, with
each item a **contextual action** (UDG-C1 — a question item, an assumption item, a TODO item are
named targets). This is the suite's **default standard UI** in place of the chat-log conversation.
**Refusal:** `ValidationError` for an interaction without a named target.
**Checkable:** the summary contains the four item kinds (state, assumptions, open questions,
goals/TODOs); a user interaction on an item is recorded and readable by the middleman/main
model; no chat-log view is the default surface.

**UDG-C12 (MUST — no AI-only surface; supervisor design choice under the ruling).** When **no
AI-backed tool is running** — any level below `support-only`, `ai-disabled`, or no provider
configured — the middleman **has nothing to present** (it works at `support-only` or higher, the
floor of the tools it presents — UDG-C9), and the app **MUST stay usable**: the presentation
layer degrades to its **last committed summary** (read-only) or to **pre-authored panes**; the
stored summary and the mini-wiki stay readable; **no AI-only surface** exists (D4: non-AI
features remain reachable on both surfaces at every level).
**Refusal:** the app's normal non-AI refusals (the middleman does not run below `support-only`).
**Checkable:** at `ai-disabled`, `non-generative-only`, and with the provider removed, the app's
non-AI surfaces work and the last summary is readable; no screen is blank because AI is off.

**UDG-C13 (MUST — session close-out persistence, three user-configurable modes; user ruling,
2026-12-28).** The mini-wiki's persistence at **session wrap** is **user-configurable**:

1. **Immediate wipe** — the user wraps the session with a **specific gesture** (a dedicated
   wrap-session action — **not** closing the app); on that gesture the mini-wiki **and its
   backing records** are **deleted immediately**.
2. **Managed close-out** — on the wrap gesture the middleman takes the **user-presented and
   uncorrected** information — items shown to the user in the running summary and **not corrected**
   (implicit or explicit approval) — and **commits it, together with its relevant backing
   records, as main project facts** (a fact-store write: **outside the document flow**, so a
   `support-only` function, and **gated by `approvalRequired`** like any AI-origin write). Nothing
   that was not user-presented, and nothing the user corrected, is committed.
3. **Archival** — the entire mini-wiki is **left alive in the background** for later reference
   (still referenceable by the main model or sub-agents), under the guardrails of UDG-C14.

**Closing/exiting the app is NOT a session wrap** and MUST NOT by itself trigger a wipe or a
commit. The three modes are a user setting (an operator default applies; supervisor design
choice). The wrap is an explicit gesture, and a managed close-out records what it committed and
its provenance (source session).
**Refusal:** `ValidationError` for an invalid mode; the `admin-*` family for an operator-only mode
change.
**Checkable:** the wrap gesture is distinct from app exit; each mode behaves as stated (wipe
deletes the mini-wiki + backing records at once; managed close-out commits only
user-presented-and-uncorrected items + backing records, with provenance, under `approvalRequired`
when that flag is on; archival leaves the wiki alive under UDG-C14).

**UDG-C14 (MUST — archival guardrails; user ruling 2026-12-28).** In **archival** mode the app
enforces **configurable guardrails on the total archived mini-wiki size**: on crossing the
configured cap it MUST either **prompt the user for cleanup** or **auto-discard by date**
(age-based expiry) — which policy applies is configurable. Every archived entry carries its date;
archived mini-wikis are **listed and user-deletable**; a discard is recorded. (Supervisor design
choices under the ruling: a default cap and default policy — proposed **prompt-for-cleanup** —
confirm.)
**Size source.** The guardrail sizes the **app-local** archived mini-wiki store (the app measures
its own store — no engine dependency, D2). Where archived content or the app's facts are
**Gnosis-backed**, a per-wiki byte read is **not exposed by Gnosis today** (its status read has no
size field; `ExportCounts` is counts only) — recorded as feature request **GAP-35**
(`../Gnosis`; §7.4).
**Refusal:** `ValidationError` for an invalid guardrail configuration (a non-positive cap, an
unknown policy).
**Checkable:** exceed the cap → the configured policy fires (a prompt for cleanup, or an
auto-discard of entries older than the configured age); every archived entry has a date; a user
delete works; the discard is recorded.

---

## 5. The amendment/exemption matrix

The per-app half. **AMEND** = an in-repo contract changes in a deferred unit;
**EXEMPT** = no contract change; **DEFERRED** = no contract exists yet.
Runestone **AMENDS via a new `docs/specs/runestone.md`** (UD-9).

| App | UI-bearing | AI tooling today | Level home | Amend / exempt / deferred | In-repo contract to change (unit) |
| --- | --- | --- | --- | --- | --- |
| **Astrographer** | yes (Provident-Electron shell) | yes — embeddings (Ollama-local or allowlisted remote), RAG query surface proxying the engine | Astrographer operator settings section (`capabilities.settings[]`) | **AMEND** | `docs/specs/astrographer.md` — §4.3 (RAG surface — **resynced to `GNOSIS-ENGINE` 2026-12-28, U2**), §4.5 (MCP table: presence-and-refused, `AiLevelDenied`), §6 (new fail-states), new §4.7 (AI level, tier), §4.2 deliverable form (**U5 landed 2026-12-29**) |
| **Gnosis** | **no** (headless Rust engine; no GUI, no MCP surface of its own) | yes — light-LLM candidate-fact proposal; embedding/rerank/compress/HyDE/multiQuery/subTaskDag legs | **none of its own — hosted and enforced by Astrographer** | **AMEND (bounded)** | `docs/specs/gnosis.md` — §4.6.1 `ragQuery`/`ragStream`, §4.7 (the level→permitted-parameter map, UDG-M9), §4.8 (document-flow declaration; deterministic validation ≠ approval), §4.9 (launch-time identity; rebuild cost), §6 (**U3 landed 2026-12-28**) |
| **Emerald** | yes (Provident-Electron module app) | yes — embeddings, attribution proposals; **no AI-level UI** (only `agent-fence`) | Emerald operator settings section (host operator-settings storeroom) | **AMEND** | `docs/specs/emerald.md` — **§4.5 gains the AI-tooling + review contract (B-3)** and the `emerald_*` → `emerald.*` drift is fixed; §6; deliverable form (**U4**). **Plus Emerald repo:** the D-33 vocabulary alignment row (UD-2, E1) |
| **Zodiac** | no (backend/remote Node service, no GUI) | yes at spec level — `zodiac_enrich` (local LLM, D2 cost budget); embeddings as data | its own operator surface via `provident-webhost`'s operator admin panel registry | **AMEND** | `docs/specs/zodiac.md` — §4.2.2 (level gate on enrichment; budget unchanged), §4.2.1 (document-flow declaration: pre-graph derived), §4.5 (`zodiac_enrich` presence-and-refusal), §6 + new rows (**U6**, UD-12) |
| **Runestone** | yes (Electron/Node parity app) | **yes — richest** (provider registry, `generate`/`stream`/`classify`) | operator settings door + a new AI section (operator-settings storeroom) | **AMEND — via a NEW contract** | **`docs/specs/runestone.md` (new, U9, UD-9)** — AI level, `approvalRequired`, the tier mapping (`tierDefault`/`tierFloor`/`tierCeiling` onto `ModelSelection`), document-flow declaration, deliverable form; the Runestone provider registry is cited, never restated; §6 rows |
| **Familiar** | yes (PLANNED; no repo) | yes at spec level (light-LLM candidate facts) | its own operator settings (PLANNED) | **AMEND** | `docs/specs/familiar.md` — §4.1.1 (`sendMessage` + `anchor`), §4.1.3/§4.2 (level → proposal only; deterministic validation unchanged), §4.4/§4.5 (parity; anchor conditional on the P-1 exception, TBD), §6, deliverable form (**U7**) |
| **Horoscope** | yes (PLANNED; README only) | agent grading/execution (PLANNED) | its own operator settings (PLANNED) | **AMEND** | `docs/specs/horoscope.md` — §4.3 (level + opt-in scope), §4.5 (`horoscope_set_todo_agent` splits into read + set, UD-4; the reversal sites `:306-309` and `:464`), §6, deliverable form (**U8**, blocked by UD-4) |
| **Mystery** | yes (PLANNED; no spec) | none yet | n/a | **DEFERRED** | `docs/specs/mystery.md` does not exist; the subject-addressed-post carve-out lands with it |
| **Astral** | yes (Provident-Node webhost: app + operator + public origins) | **none** | n/a | **EXEMPT** | none |
| **Augur** | no GUI (service) | **none** | n/a | **EXEMPT** | none (its broker credentials are already carved out) |
| **Augur Console** | yes (own admin console, in `../Augur`) | **none today** | n/a | **EXEMPT today; bound by the admin-console definition (§4.1.4)** | none in-repo — cite `../Augur/docs/specs/augur-console.md` |
| **Firmament** | operator panels (Node) | none | n/a | **EXEMPT** | none (auth panels already carved out) |
| **Solomon** | no GUI | none | n/a | **EXEMPT** | none |
| **Provident-Electron / -Node (`provident-webhost`) / -SSR / -Editable / -Storeroom** | substrate | **none** — no AI/tier/LLM concept | **not a foundation feature** | **EXEMPT** (framework substrate) — but it is the **home** of the settings surface the level lives on | none (the `contextmenu` primitive is a **defect handoff**, GAP-33, not an amendment) |
| **Provident-DSL / -Cordis** | substrate (PLANNED) | none | n/a | **EXEMPT** | none |

**Shared-module note (the model catalog, `MODEL-CATALOG-001`).** This matrix is
**per app**; **a module is not an app**. `@auspicion/provident-model-catalog`
(PROPOSED — a generic Provident module, provisioned at build time into each
consuming app's `modulesDir`) has **no row above** and gets none: it is not
AMEND, EXEMPT or DEFERRED — it is a **dependency of the apps that choose to read
it**. Every AI-bearing app **above in the matrix** **MAY** read the catalog (§4.3.2 UDG-M12) and
implement the per-tool default override (UDG-M13); **absence degrades** to
`ModelTierUnavailable` and is never a boot failure (§4.2.3 UDG-L18), so no app
is *required* to adopt it. **Runestone is the first consumer** (its unit
`CAT-A-R1a`), Emerald second (`CAT-A-E1`, blocked on E2); Gnosis (env Ollama
provider; embeddings out of the catalog), Zodiac (`zodiac_enrich` lands in U6)
and the EXEMPT apps are unaffected.

**Also to change in this repo (not per-app):** this spec;
`docs/decisions.md` (`UNIFIED-DESIGN-GUIDE-001` + the `D4-CARVEOUT-SCOPE`
amendment, and **retirement of the §SPECULATIVE / IN GATE listing**
(`UNIFIED-DESIGN-GUIDE-PROPOSAL-001` row) on landing);
`docs/integration-matrix.md` §5 (level-refusal parity note + qualify
the §5 absolute rule); `docs/architecture-overview.md` §6 (a pointer, not a
restatement); `docs/pending.md` (S2 retirement); `docs/defects.md` +
`docs/HANDOFF.md` (GAP-33, GAP-34; the `astrographer.md` Incanter staleness);
`docs/next-steps.md` (**the `Augur — GAP-27` bullet** path-prefix fix + this landing pass's pass
record).

---

## 6. Fail-state table = the Property register (`GW-PBT-PRESET`)

This §6 is both the **fail-state catalogue** for the suite-level rules and the
**Property register** required by `GW-PBT-PRESET` (one row per invariant /
state-machine / temporal bound, tagged `IM` / `SM` / `TP`, with an
always-true claim, a violation-attempt hint, provenance (§ref, verbatim), a
checkable-status, a `home` for the check, and the mapping to the gate-1
candidate properties). **Every candidate property ACP-01..ACP-37 is mapped to a
row below; ACP-O1 is a dismissal block (§6.3). Every catalog candidate
(CMC-01..27, CPC-01..22, M-01..18 — 67 candidates from `MODEL-CATALOG-001`'s
gate-1 review) is mapped to a row in this register or is a logged dismissal
(§6.3); the register is 64 rows (UDR-01..UDR-64).**

### 6.1 Refusal and warning names introduced or touched by this contract

| Name | Status | Surface |
| --- | --- | --- |
| `AiLevelDenied` | **new canonical suite name** (Emerald's `AiTierDenied` renamed; fields `{code, tool, required, configured, surface, message}`) | GUI + MCP (structured error result on MCP) |
| `ModelTierUnavailable` | **new** (`{tier, providerId?, modelId?, reason: 'no-provider-configured' \| 'provider-unreachable' \| 'model-not-found' \| 'tier-not-permitted'}` — `tier-not-permitted` = a per-call tier request outside `[tierFloor, tierCeiling]`, e.g. a promotion above the operator's ceiling, §4.3.2) | GUI + MCP |
| `ModelPricingOutOfBand` | **warning, not a refusal** (`{tier, model, pricePerMillion, band}` — a model-selection-time warning when the quoted API price is out of line with the tier band: fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A; UDG-M11) | GUI (model selector / operator settings surface) |
| `StagedAwaitingApproval` | **new** — the MCP answer to a gated call (`{reviewId, expiresAt, queueDepth}`) | MCP |
| `SetupProviderRequired` | **new** — the setup flow cannot resolve a permissive level without provider details | GUI |
| `SetupAlreadyConfigured` | **new** — the setup flow re-run guard (§4.6) | GUI |
| `ConflictError`, `OversizeInput`, `ValidationError`, `UnknownField`, `NotAuthorized` | **reused canonical suite names** (cited, not redefined) | GUI + MCP |
| `reentrant-call`, `constraint-ambiguous`, `ConstraintPassRefused`, `ConstraintRefusedAtRegistration`, `ConstraintBodyThrew` | **reused foundation / storeroom names** (cited) | foundation |
| `admin-origin-required`, `admin-forbidden`, `admin-auth-required`, `admin-required`, `re-auth-required` | **reused Provident-Node (`shared-contracts`) names** (cited; the `admin-*` family) | operator settings surface (Node admin panel; the admin-gated writes on either host) |
| `settings-frame-invalid`, `settings-handler-unknown`, `settings-handler-ambiguous` | **reused Provident-Node / realm-runtime settings names** (cited — 13–15 files under `Provident-Node/strata/**`, 0 in `Provident-Electron`) | operator settings surface, **Provident-Node** only (§4.2.3 UDG-L9) |
| `settings-malformed` | **reused Provident-Electron name** (cited — `Provident-Electron/src/shared/refusal.ts:122`) | operator settings surface, **Provident-Electron** only (a malformed `capabilities.settings[]` contribution, §4.2.3 UDG-L9) |
| `pane-zone-undeclared`, `template-stage-not-a-page`, `render-style-refused`, `view-theme-refused` | **reused foundation names** (cited) | render pipeline |
| `CredentialMissing` | **internal cause — NOT caller-visible** (Runestone MP `strata/L2/model-provider/interface.md:404`): alias absent/empty, or no entry in this host's vault. Caller-visible form: `ModelTierUnavailable {reason:'no-provider-configured'}` (§4.3.5 UDG-M5) | host audit + the app's own logs only (never an MCP result) |
| `CredentialInvalid` | **internal cause — NOT caller-visible** (Runestone MP `:405`): door denies, decrypt fails, material malformed, provider 401/403. Caller-visible form: the same `ModelTierUnavailable {reason:'no-provider-configured'}` | host audit + the app's own logs only |
| `vault-locked` | **internal cause — NOT caller-visible** (the host vault): arm `passphrase`, no passphrase supplied / locked. Caller-visible form: the same `ModelTierUnavailable {reason:'no-provider-configured'}` | host audit + host operator surface only |
| `vault-unavailable` | **internal cause — NOT caller-visible** (the host vault): arm unavailable (`basic_text` refused, no passphrase, store unreachable). Caller-visible form: the same `ModelTierUnavailable {reason:'no-provider-configured'}` | host audit + host operator surface only |
| `vault-conflict` | **new host-level refusal, retryable** — a vault write whose read generation is stale (lock + generation CAS, §4.3.7 UDG-M14); never a silent overwrite, **never caller-visible** | host operator surface only |
| `credential-alias-invalid` | **new Provident-Electron auth-family refusal** (host-only — a key outside the alias grammar/namespace; **GAP-37**, unit `CAT-F-E1a`); Node's equivalent is the reused `secret-ref-invalid` (`Provident-Node/src/host/auth/vault/index.ts:30-31, 55-63`) | host operator surface only |

No row below duplicates an existing `FS-n` from a per-tool spec: where a refusal
is reused, the row cites the owning contract rather than redefining it.

### 6.2 The Property register (UDR-01..UDR-64 — one row per candidate property)

| Register ID | Tag | Fail-state / refusal | The always-true claim | Violation-attempt hint | Provenance (§ref, verbatim) | Checkable-status | Home | ACP / candidate ids |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **UDR-01** | IM | `AiLevelDenied`; `UnknownField` | The AI level, `approvalRequired`, the tier ceiling and the tier→model mapping are read **only** from operator-maintained settings — never from tool arguments, tokens, renderer state, or an MCP request body. | Send `aiLevel` / `approvalRequired` / `minLevel` / `tierCeiling` as a tool argument; mutate renderer state to change the level; assert refusal and unchanged behaviour. | Emerald D-09: `contracts.json:679` — "configuredBy: operator/workspace AI permission settings (never tool args)"; reserved-arg lists `Emerald/src/mcp/parity.ts:72-75` | deterministic-checkable (arg-sweep against each tool schema today; full unit at E2/A1) | each AI-bearing app (Emerald E2, Astrographer A1; Runestone U9/R1) | ACP-01 |
| **UDR-02** | IM | `AiLevelDenied` | Lockout is monotone: the set of AI tools reachable at level L is a subset of those reachable at every higher level; a per-tool `minLevel` can only **narrow**, never widen, the operator's level. | Enumerate reachable tools at each of the four levels; assert reachable(L) ⊆ reachable(L+1); declare a `minLevel` below the operator level and assert it does not widen. | Proposal §2, §3 answer 3; Emerald `src/shared/emerald/ai-tier.ts:19-37` | deterministic-checkable (model-based over the 4-rung × tool-catalog grid, once an app's level lands) | app units (Emerald E1/E2, Astrographer A1) | ACP-02 |
| **UDR-03** | IM | `AiLevelDenied` | At `ai-disabled` no LLM, embedding, or decision-model call occurs and **no AI-backed tool** is reachable on either surface; at `non-generative-only` **no generative AI-backed tool** is reachable while embedding/decision tooling stays reachable on both surfaces; in both, **every non-AI feature stays reachable on both surfaces** (D4 narrowed for AI, never for the rest; "generative AI-backed tool" defined once at §4.2.1). | At `ai-disabled` sweep every AI-backed tool on GUI and MCP and assert refusal; at `non-generative-only` sweep every generative AI-backed tool and assert refusal while an embedding/decision sweep passes on both surfaces; spy the provider/engine and assert zero disallowed calls; then sweep every non-AI tool and assert reachability on both surfaces. | Proposal §2 bullet 2, §3 answer 3; `contracts.json:654-664`; D4 | deterministic-checkable | each app unit + the suite parity sweep (`integration-matrix.md` §5) | ACP-03 |
| **UDR-04** | IM | `AiLevelDenied` | A tool below its `minLevel` refuses **`AiLevelDenied`** identically on GUI and MCP, **before argument inspection** and before any provider/store/egress call; a call that is both level-denied and argument-invalid refuses `AiLevelDenied`; the tool remains in `tools/list`. | Call a below-floor tool with a malformed argument and assert `AiLevelDenied` (not `ValidationError`); assert the tool is still in `tools/list`; assert provider/store/egress counters are zero. | Emerald `ai-tier.ts:19-37` (`AiTierDenied`), `src/mcp/gate.ts:257-265` (tier check Step 2 before `args` Step 3; exception `rawInput.uiAction`); research open question #8 | deterministic-checkable | Emerald E4 (ordering pin test) + each app unit | ACP-04 |
| **UDR-05** | IM | `AiLevelDenied` | The level is a **closed-set parameter mapping** at the shell for a headless engine: at `ai-disabled` the shell admits only `mode ∈ {flat, graph}`, `hyde: false`, `compression ∈ {none, filter}`, `multiQuery.enabled: false`, `subTaskDag.enabled: false`, no candidate proposal and no fact commit; the engine is never called with a forbidden combination. | Generate every `ragQuery`/`ragStream` parameter combination; assert the admitted set ⊆ the permitted set per level; spy the shell→engine call. | `docs/specs/gnosis.md:924-925` (FS-13/16/18/19/26); `:163,724` (§4.3.9 table) | **intent/parked** — no owning test; blocked by U2 resync | Astrographer A1 shell unit (owner `../Astrographer`) | ACP-05 |
| **UDR-06** | IM | `NotAuthorized`; staging answer **`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`** (Emerald's **pre-E3** staging shape is `{status:'review-required', reviewId, …}`; at E3 the answer is renamed/reshaped to the suite shape and its extra fields — diff highlights/targets — do **not** survive in the answer: they move to the MCP-readable review-**state** read keyed by `reviewId`, UDG-L15 / UDR-12) | When `approvalRequired` is set, no AI- or MCP-origin mutation becomes authoritative before a human approve; the pre-approval state has zero authority mutation; the principal that produced a staged change cannot approve it (sole exception: a human window-admin approving their own human-origin staged Git import). | Attempt to approve the change as its staging principal (agent/LLM/MCP) and assert refusal + zero authority mutation; read-after-stage shows the prior authority; then approve as a human window-admin (legal) and as a human for an agent-origin change (refused). | Emerald `contracts.json:706, 830-834, 848-858`; FR-EMERALD-01:77 | deterministic-checkable (Emerald's `tests/unit/ai-tooling/review.test.ts` exists today) | Emerald E3; Runestone/Horoscope members at their contracts | ACP-06 |
| **UDR-07** | SM | `ConflictError` | A staged review item's state machine is closed: `pending → approved \| rejected \| stale`; terminal states are not reusable; `stale` is entered on expiry, on a level lowering below the tool's `minLevel`, and on a snapshot/version mismatch; a late action on a stale item refuses `ConflictError` with zero mutation and never returns it to `pending`. | Model-based legality: attempt every action from every terminal state; expire an item; lower the level under a pending item; mutate the snapshot then decide; assert `ConflictError` + no state change. | `contracts.json:806-823`; `FR-EMERALD-01:58` | deterministic-checkable | Emerald E2/E3; each approval-family member | ACP-07 |
| **UDR-08** | TP | `AiLevelDenied`; `ConflictError` | **The level write is the barrier:** when the operator's level-lowering write returns, every pending item no longer permitted is already `stale`, and no provider call can begin. An in-flight provider call is cancelled at its own abort point with no late emission, mutation, or event; a queued derived-index/enrichment entry is `dropped` (retained as a record, never resumed, never resurrected by a later raise). | Start a provider call and a queued enrichment, lower the level, and race the write's return against (a) an approve attempt, (b) the provider settlement, (c) the queue drain; assert the approve refuses and no late mutation lands. | `Provident-Electron/docs/L1/modularity.md:106` (H-4 settle-before-answer), `:62` (in-verb firing); `Provident-Storeroom/bindings/js/index.d.ts:546-555` (D-53 fresh log); `contracts.json:806-823`; `docs/specs/zodiac.md:539-544` | **intent/parked** — no owning test; owner = the review store's listener at Emerald E2/E3 + each app's queue | Emerald E2/E3; Zodiac queue when it lands | ACP-08 |
| **UDR-09** | IM | `reentrant-call`; `constraint-ambiguous` | No AI-origin write drives a constraint cascade that produces a second unapproved AI-origin write — cascade is never an approval bypass; no level permits background automatic writes; a cascade is **bounded to one dependent commit per operator-visible act**, deeper chains being an event `after` graph, never nested writes. | Author a staged write whose constraint repair attempts a second write (assert `reentrant-call`); count dependent commits per operator act; assert an `after` chain is an event graph, not a nested write. | `Emerald/strata/L2/ai-tooling/interface.md:53,49` (`INV-AI-7`); `modularity.md:62` (`reentrant-call`, D-105); `docs/L3/module-channel/design.md:35,64-65` (D-373) | **intent/parked** — foundation semantics; the check rides the first gated cascade (Emerald E2) | foundation (cited) + Emerald E2 (check owner) | ACP-09 |
| **UDR-10** | IM | `NotAuthorized`; `admin-*`; absent MCP tool | The AI level, the `approvalRequired` flag, the tier ceiling, the tier→model mapping and the level audit view are **GUI-only** (not writable, not readable, over MCP); every level change and every review decision is audited and GUI-resolvable. | Attempt to read/write the level, flag, ceiling, mapping or audit over MCP; assert absent or refused; assert one audit record per change. | `D4-CARVEOUT-SCOPE` (+ §4.2.8); `contracts.json:771-789` (`mcpExposed:false`, `allowedTransports:['window']`); `docs/decisions.md:28` | **intent/parked** until the settings unit lands (the "no MCP tool exists" half is a catalog sweep) | Emerald E2, Astrographer A1, Runestone; suite sweep `integration-matrix.md` §5 | ACP-10 |
| **UDR-11** | SM/IM | `admin-*`; — | The level is **not a foundation feature**: no foundation package reads, stores, or exposes an AI level; the level is a per-app operator setting on the foundation's settings surface; and the AI level is a **total order** in which any jump is a legal set-transition that no non-operator principal can perform. | Grep the foundation packages for level/LLM tokens (assert 0); attempt every jump between levels as an operator (legal) and as an MCP/agent principal (refused); attempt a partial-order move. | foundation grep → 0 (review L0-V7); `contracts.json:647-653` | **intent/parked** — the foundation grep is deterministic-checkable today; the total-order model check at the first settings unit | foundation (inspection) + first settings unit (Emerald E2 / Astrographer A1) | ACP-11 |
| **UDR-12** | IM/TP | `StagedAwaitingApproval`; `ConflictError`; `NotAuthorized` | An MCP-origin gated call **answers** `StagedAwaitingApproval {reviewId, expiresAt, queueDepth}` — an answer, not a hang; the review **state** is MCP-readable per `reviewId` while the **decision** is not; an expired item cannot be approved. | Make an MCP-origin gated call under `approvalRequired`; assert the answer shape and a bounded `expiresAt`; read state per `reviewId` over MCP; attempt the decision over MCP (refused); expire then retry (`ConflictError`). | Emerald D-20 (`mcpExposed:false`); `MAX_PENDING_REVIEW_AGE_MS` → `ConflictError`; review B-2 | **intent/parked** — no MCP-readable state tool exists today (**GAP-34**); E3 is the new unit | Emerald E3 (owner `../Emerald`); each future member | ACP-12 |
| **UDR-13** | IM | — (tier-invariance of the refusal set) | A model tier never changes authority: a tier changes which model is called, never citations, validation, or approval gates; the refusal set is **tier-invariant**. | Run the same failing + passing call set at every tier; assert identical refusal codes; assert approval gating varies only with `approvalRequired`. | Proposal §3 answer 2; `INV-AI-1`, `INV-AI-3` | **intent/parked** — owner = the first app with ≥2 configured tiers | Runestone R1 (conditional) / app units | ACP-13 |
| **UDR-14** | IM | `ModelTierUnavailable` | An unknown/unconfigured/unavailable tier or model **refuses `ModelTierUnavailable`** — never a silent cross-tier fallback (no downgrade, no upgrade); and no tier default resolves to a hosted provider without explicit opt-in (the local-default wording is UDR-28). The **catalog clause** (`MODEL-CATALOG-001`): the whole credential/vault family — absent, invalid, locked, unavailable — collapses to **one** caller-visible name, `ModelTierUnavailable {reason:'no-provider-configured'}`, identical on GUI and MCP, with the reason enum unchanged (UDR-46). | Unconfigure a tier → the refusal carries its reason; assert no call resolves to another tier or model; pass an unknown `{providerId, modelId}` → `model-not-found`; grep for a fallback route key (refused); drive each credential/vault cause and assert byte-identical caller-visible answers on both surfaces. | D2, D2-CLARIFICATION; `Runestone/strata/L2/model-provider/interface.md:87` (`fallbackRouteKey` refused); `docs/specs/gnosis.md §4.9.1/§4.9.3 (2026-12-28 U3 amendment) | deterministic-checkable for the refusal + no-fallback (Runestone today; R1 for tiers); the default-mapping clause is intent/parked | Runestone R1; each app's provider config | ACP-14 |
| **UDR-15** | IM | `admin-*`; `UnknownField` | Provider credentials and endpoints (API keys, vault credential aliases, approved endpoint allowlists, local-provider base URLs) are operator-admin-only and never MCP-reachable; no raw credential enters arguments, results, logs, or artifacts. | Pass a credential-shaped argument and assert refusal; grep logs/results/artifacts for the secret; assert no MCP tool exposes endpoint/credential config. | `model-provider/interface.md:15,19,452-453`; `Astrographer/src/main/embeddings.ts:76-79,97-99`; `D4-CARVEOUT-SCOPE` (§4.2.8 item 3) | deterministic-checkable (Runestone's vault-alias shape ships today) | Runestone; Astrographer A1 | ACP-15 |
| **UDR-16** | TP | `ModelTierUnavailable` / index-validation refusal | A tier/model change that alters the provider/model identity invalidates derived caches and forces a rebuild — never a silent reuse or silent mismatch; for a headless engine the identity is **launch-time** and the rebuild cost is named in its contract (no persisted derived artifact today — `RELATE-CUTOVER-D-3-LANDED`; FS-14 reserved). | Build the derived index under identity A, change the configured identity to B, assert no reuse and a forced rebuild; assert the launch-time identity is not runtime-selectable. | `ENGINE-DURABLE-INDEX-PERSISTENCE`; `docs/specs/gnosis.md` §4.9.1/§4.9.3 (U3 amendment, 2026-12-28) + `../Gnosis/docs/decisions.md:126` `ENGINE-DURABLE-INDEX-PERSISTENCE` (superseded in content by `RELATE-CUTOVER-D-3-LANDED` — no persisted derived artifact; FS-14 reserved) | deterministic-checkable on the engine (existing behaviour); the shell clause intent/parked until A1 | Gnosis engine + Astrographer A1 | ACP-16 |
| **UDR-17** | IM | `ValidationError {field:'anchor'}`; `pane-zone-undeclared` | No suite app's primary AI interaction surface exposes a free-text input whose submission carries no named target; every user AI input is attached to a contextual action with an identified object, and a recorded carve-out names the conflicting pinned contract; intermediate AI output renders as pane/stage output into a node the app's layout declares; each app declares its deliverable form. | Enumerate the app's authored forests for a text-input node whose action carries no target prop; submit a request without a target and assert refusal; assert every AI output node id is declared in the app's layout. | Proposal §2 bullet 4, §3 answer 1; `Emerald/src/modules/emerald-editor/review-pane.ts:104-118`; `Provident-Electron/docs/guides/modules.md:173-240,259-265` | **intent/parked** — per-app unit; Familiar U7 is the first | each UI-bearing app unit (U7 first; `../Familiar` absent) | ACP-17 |
| **UDR-18** | IM | `admin-*`; — | A carve-out app's conversation contract is otherwise unchanged — Familiar's conversation model and its 1:1 MCP mapping remain intact (its exception status is **TBD**; regardless it uses the middleman presentation format, UDG-C4); no GUI shape creates a D4 asymmetry (the same information is reachable on MCP or the feature is a recorded carve-out); and every admin console is a Provident-foundation surface (own app or a registered operator panel). | Diff Familiar's MCP tool list against its GUI screens (1:1); assert every GUI-only surface appears in `D4-CARVEOUT-SCOPE`; assert an admin console registers over `AdminRoutePanelPort` or is its own app. | `docs/specs/familiar.md:177-218, 661-664`; D4; `docs/architecture-overview.md:176`; `Provident-Node/strata/L1/module-map.md:17` | **intent/parked** — Familiar U7; console owners | Familiar U7; Augur Console (cited) | ACP-18 |
| **UDR-19** | IM | — (boundary; Augur grant refusal) | Inter-module (in-app) communication goes through the foundation module bus and inter-app communication through Augur; neither crosses the other boundary, and no app requires Augur for core local function. | Assert no `ctx.call` crosses a module boundary and no module-bus event is consumed by another app; run an app's core workflow with Augur stopped. | `Provident-Electron/docs/L1/modularity.md:84` (S-33; the bus is the only inter-module channel, `CH-182`/`D-446`); `AUGUR-SOLOMON-BOUNDARY`; `docs/architecture-overview.md:249-253` | deterministic-checkable for the "no Augur required" half; inspection for the boundary | each app unit; the foundation's own tests | ACP-19 |
| **UDR-20** | IM | `AiLevelDenied` | **Document-flow criterion:** a tool is `support-only` iff every write it can make lands on nodes/edges **outside** the document flow (entity extraction, interlinking, fact/relation graph writes, derived state); a write **inside** the document flow (`content` nodes + `doc-head`/`next-section`/`doc-end`/`doc-child` structure, document metadata) requires `full`; each app declares what its document flow is (§4.2.2); a stricter-than-floor classification is legal. | For each generative tool, classify its written node/edge kinds against the declared flow and assert a `support-only` tool writes none inside; assert a `minLevel: full` tool refuses at `support-only`; assert a stricter-than-floor tool is not a finding. | `contracts.json:666-674` (Emerald `non-code`); `docs/specs/gnosis.md §4.3.2a (:557–, 2026-12-28 U3 amendment); the user clarification (proposal §3.1; review §7.7) | **intent/parked** — owner = each app's spec unit; the declarations are §4.2.2 | per-app spec units U2–U9 | ACP-20 |
| **UDR-21** | IM | — (the absent record + the effective default) | A fresh install has **no AI settings record** (absent / `unconfigured`); the **effective default** is the pinned AI level `ai-disabled` with `approvalRequired: false` until the **fresh-install setup flow** (§4.6) **populates** the record; no app has an effective level above the default without that explicit operator act. | Install fresh; assert the record reads `unconfigured` and the effective default is `ai-disabled` / `false` before any tool call; assert no call succeeds at a higher level without setup. | Proposal §3 answer 3 (implicit); UD-5; GAP-UDG-3 | **intent/parked** — the setup-flow rows are UDR-23..UDR-27 | first settings unit per app (Emerald E2, Astrographer A1) | ACP-21 |
| **UDR-22** | TP (process) | n/a | Any app whose repo has a frozen corpus is either mapped 1:1 onto the suite vocabulary or carries a dated supersession row (process bound). | Process check over the decision registers: an Emerald row records the alignment (UD-2); Runestone's corpus is delta-only. | `Emerald/README.md:5`; `docs/pending.md` D16 (next free id D-33); review S-12 | deterministic-checkable **as a decision-row check** (not a runtime test) | `docs/decisions.md`; Emerald's decision register; Runestone's corpus | ACP-22 |
| **UDR-23** | SM | `SetupAlreadyConfigured`; `admin-*` | A fresh install runs a setup flow that **populates** the app's AI settings record (absent/`unconfigured` until then, with the effective default `ai-disabled` + `approvalRequired: false`) and prompts the operator for a level decision; the flow is the only path that populates a non-default level. | Model-based over the flow states; assert the record is `unconfigured` before the flow and populated by it; assert no other path sets a non-default level. | Proposal §3.2 direction 1; review §7.8 | **intent/parked** | first settings unit (Emerald E2 / Astrographer A1) | ACP-23 |
| **UDR-24** | SM | — (the resolved record) | If the operator selects `ai-disabled` in the setup flow, the flow resolves the config and exits — no provider details are requested; the recorded state is `ai-disabled` + `approvalRequired: false` + every other default. | Run the flow to `ai-disabled`; assert zero provider-detail prompts and the exact resolved record; assert the flow is terminal. | Proposal §3.2 direction 1 (verbatim) | **intent/parked** | first settings unit | ACP-24 |
| **UDR-25** | SM/IM | `SetupProviderRequired`; `ModelTierUnavailable` | If the operator selects a permissive level, the flow proceeds to request provider details (provider kind, endpoint, credential alias, tier→model mapping) and does not resolve that level until a provider for the selected tiers is configured or the operator explicitly accepts the refusal (`ModelTierUnavailable` at call time). | Run the flow to a permissive level, abandon at provider details, assert the level is unresolved and calls refuse; assert the explicit acceptance is recorded. | Proposal §3.2 direction 1 (verbatim) | **intent/parked** | first settings unit | ACP-25 |
| **UDR-26** | IM | `admin-*`; absent MCP tool | The setup flow is operator-owned, admin-gated, **audited**, and **GUI-only** (never settable through MCP) — the same carve-out as the level itself. | Attempt to start/complete the setup flow over MCP; assert absent/refused; assert each step audited. | Proposal §3.2; UD-6; ACP-10; §4.2.8 | **intent/parked** (the "no MCP tool" half is a catalog sweep) | first settings unit | ACP-26 |
| **UDR-27** | IM/TP | `SetupAlreadyConfigured` | The setup flow runs **only** on a fresh install / unconfigured record; it never silently changes an existing configured level, and re-running it is an explicit operator act. | Run the flow on a configured record without an explicit operator act and assert `SetupAlreadyConfigured`; upgrade an installation and assert the level is untouched. | Proposal §3.2 direction 1 ("fresh-install") | **intent/parked** | first settings unit | ACP-27 |
| **UDR-28** | IM | `ModelTierUnavailable` | Embedding/decision (non-generative) AI is **local by default** in every app; generative tiers default to a local provider only where the deployment's hardware supports it (consumer hardware is not expected to support models above `fast`); above `fast` the operator must **explicitly opt in** to a hosted provider; **no tier default resolves to a hosted provider without explicit opt-in** — and **a catalog default is gated identically** (`MODEL-CATALOG-001` clause: the `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` gate applies to both sources, §4.3.2 UDG-M12). | Install with no cloud credentials and assert embedding/decision runs locally and no generative tier above `fast` resolves to a hosted URL; assert a hosted endpoint requires a recorded opt-in; configure a hosted **catalog** default with no opt-in and assert `no-provider-configured`; inspect the default mapping tables. | Proposal §3.2 direction 3 (verbatim); D2, D2-CLARIFICATION | **intent/parked** — config defaults; shape-assertable once Runestone's provider config lands (R1) | Runestone R1 / each app's provider config | ACP-28 |
| **UDR-29** | IM/SM | `ModelTierUnavailable` (`tier-not-permitted`); `ValidationError {field:'tierCeiling'}` | `ultra` is a special **promotion** tier above the three primary designations: the user may promote a `heavy` task to `ultra` per call with a quick, explicit, recorded action, bounded by `[tierFloor, tierCeiling]` (absent `tierCeiling` = `ultra`); promotion is never automatic and never changes authority; and **no** task classification, routing, evaluation, or default may depend on the capability difference between a heavy and an ultra model (Opus/Fable, Sol/Astra). | Promote a heavy call to `ultra` and assert `tier:'ultra'` is recorded; cap `tierCeiling` at `heavy` and assert `tier-not-permitted`; assert no automatic promotion path exists; grep for any router/classification term distinguishing `heavy` from `ultra` (none permitted). | User Ultra ruling (proposal §3.4; review §7.10); UDG-M10 | **intent/parked** — owner = the tier/settings unit (Emerald E2, Astrographer A1); no promote affordance exists today | tier/settings unit per app (E2/A1); Runestone R1 | ACP-29 |
| **UDR-30** | IM | warning `ModelPricingOutOfBand` (not a refusal); `ModelTierUnavailable` only if the selection is later unusable | At **model selection** the app SHOULD look up the selected model's quoted API price (per 1M tokens, input rate) where the provider exposes one and surface a **non-blocking warning** when the price is out of line with the tier's expected band (fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A); the selection is never blocked; no network / no quote / an unparseable quote ⇒ no warning; local models are never warned; the operator may disable the lookup; a promotion to `ultra` is never band-warned (`ultra N/A`). | Select a model whose quoted price exceeds its band and assert the warning appears while the selection succeeds; sever the network and assert no warning/failure; a local model → no lookup; a promotion to `ultra` → no warning. | User ruling (proposal §3.5; review §7.11); UDG-M11 | **intent/parked** — owner = the model-selection / operator-settings unit; no pricing lookup exists today | operator settings / model picker per app (E2/A1; Runestone R1) | ACP-30 |
| **UDR-31** | IM | `admin-*`; absent MCP tool | By default no user-facing surface exposes the conversation log, the primary model output, or chain-of-thought reasoning; the **debug view** exists only as an operator-gated, GUI-only, audited affordance, off by default, never settable through MCP. | Assert no default surface renders the three; an MCP tool sweep finds no debug-view tool; a fresh install's debug view is off; toggling appends an audit-ring entry. | User ruling (proposal §3.6; review §7.12); UDG-C8 | **intent/parked** — owner = each AI-bearing app's presentation unit; no debug view exists today | per-app presentation unit (U7 first; `../Familiar` absent) | ACP-31 |
| **UDR-32** | IM | `AiLevelDenied`; `ModelTierUnavailable` | The **middleman** works at **`support-only` or higher** — the same floor as the LLM tools it presents (they are inherently `support-only` or above), adding **no extra level requirement of its own**; it reads the main model's output, reasoning and actions and writes only session/derived state (mini-wiki + running summary) — a `support-only` classification, never `full`; defaults to the `fast` tier (`tierDefault: fast`, shiftable within the tier bounds); never changes authority. | Assert it runs at `support-only` and above and refuses `AiLevelDenied` at `non-generative-only` exactly as the tools it presents do; record its `tier` and role on its calls; assert its writes never land in a document-flow node. | User ruling (proposal §3.6; review §7.12) + user correction (proposal §3.6 note; review §7.13); UDG-C9 | **intent/parked** — owner = the app presentation unit | per-app presentation unit | ACP-32 |
| **UDR-33** | IM | app store refusals (`ValidationError`) | The per-session **mini-wiki** is session-scoped, local (D2), and **referenceable by the main model or sub-agents** through the app's store/agent tools; it is not the app's document flow; retaining it past the session is an explicit user act. | Assert the mini-wiki's addresses are session-scoped; read it from the main model and a sub-agent; assert no document-flow node is written. | User ruling (proposal §3.6; review §7.12); UDG-C10 | **intent/parked** | per-app presentation unit | ACP-33 |
| **UDR-34** | IM | `ValidationError` (no named target) | The **presentation layer** is a running summary of current state, assumptions, open questions and goals/TODOs, **interactable by the user** (answer a question, confirm/correct an assumption, edit a TODO), with those interactions visible to the middleman and the main model; it renders as pane/stage output into declared nodes and is the default UI in place of a chat log (including for an app whose conversation exception is TBD — Familiar uses this format regardless, UDG-C4). | Assert the four item kinds are present; assert a user interaction on an item is recorded and readable by the middleman/main model; assert no chat-log view is the default surface. | User ruling (proposal §3.6; review §7.12); UDG-C11 | **intent/parked** | per-app presentation unit | ACP-34 |
| **UDR-35** | IM | app non-AI refusals (the middleman does not run below `support-only`) | When **no AI-backed tool is running** (any level below `support-only`, `ai-disabled`, or no provider configured) the middleman has nothing to present and the app **stays usable**: the presentation layer degrades to its last committed summary (read-only) or pre-authored panes; the summary and mini-wiki stay readable; **no AI-only surface** exists. | At `ai-disabled`, `non-generative-only` and with the provider removed, assert the app's non-AI surfaces work and the last summary is readable; assert no screen is blank because AI is off. | Supervisor design choice under the ruling (proposal §3.6; review §7.12) + user correction (review §7.13); UDG-C12 | **intent/parked** | per-app presentation unit | ACP-35 |
| **UDR-36** | SM | `ValidationError` (invalid mode); `admin-*` (operator-only mode change) | At **session wrap** — an explicit user gesture that is **not** closing the app — the mini-wiki's persistence follows one of three **user-configurable modes**: **immediate wipe** (delete the mini-wiki + its backing records at once); **managed close-out** (commit the **user-presented and uncorrected** items + their relevant backing records as **main project facts**, a `support-only` fact-store write gated by `approvalRequired`, with provenance — nothing unshown and nothing corrected is committed); **archival** (the whole mini-wiki stays alive for later reference under UDG-C14). Closing the app never triggers a wipe or a commit. | Wrap and exit a session under each mode; assert the wrap gesture is distinct from app exit; assert wipe deletes wiki + backing records; assert managed close-out commits only user-presented-uncorrected items with provenance (and goes through the review queue when `approvalRequired` is on); assert archival leaves the wiki alive. | User ruling (proposal §3.8; review §7.15); UDG-C13 | **intent/parked** — owner = the app presentation/session unit; no close-out affordance exists today | per-app session/presentation unit | ACP-36 |
| **UDR-37** | IM/TP | `ValidationError` (invalid guardrail config) | In **archival** mode the app enforces configurable **total-size guardrails** on archived mini-wikis: on crossing the cap it **prompts the user for cleanup** or **auto-discards by date** (configurable policy); archived entries carry dates; archived wikis are listed and user-deletable; a discard is recorded. | Exceed the cap under each policy and assert the prompt / the date-based auto-discard; assert every archived entry has a date; assert a user delete works and the discard is recorded. | User ruling (proposal §3.8; review §7.15); UDG-C14 | **intent/parked** — owner = the app session/archival unit | per-app session/archival unit | ACP-37 |
| **UDR-38** | IM | `ValidationError {field:'role'}`; `admin-*`; absent MCP write tool | The catalog document's **allowed** scope carries **no secret value and no endpoint** — provider ids, kinds, labels, model ids, labels, tiers, catalog credential-alias **names** and `tierDefaults` only — and **generative entries only** (an `embedding`/`decision` role refuses at import). It is projectable **read-only** to an agent (D4 parity), **never MCP-writable**, and no MCP-exposed projection contains an endpoint origin, alias or base URL. | Import an entry with `role:'embedding'`; sweep the bus payload and the MCP read answer for `endpointOrigin` / `endpointAlias` / base-URL / secret-shaped fields; attempt an MCP write of any catalog field. | Review §5.1.2 (`CatalogAllowed` shape), §5.1.9 (`role` refusal), §5.6 M-02/M-16; proposal CMC-01, CMC-02, CPC-17 | **intent/parked** | `@auspicion/provident-model-catalog` (CAT-M2, CAT-M4) | CMC-01, CMC-02 (M-02 half), CPC-17, M-02, M-16 |
| **UDR-39** | IM | `admin-*`; `ValidationError`; absent MCP tool for the bundle | The **catalog bundle** and every endpoint/allowlist/base-URL datum is **carve-out**: never MCP-readable, never MCP-settable, never in an artifact, log or bus event; `CatalogEndpoints` stays in each app's own operator record, and **an import never widens the receiving host's endpoint allowlist** without that host's operator act. | Author a bundle carrying the endpoint section and inspect the bus payload + MCP answers for it; import a bundle whose endpoints differ and assert the receiving allowlist is unchanged until the operator approves; grep logs/artifacts for the endpoint datums. | Review §5.1.2 (Scope B), §5.6 M-01; proposal CMC-02, CMC-05; §4.2.8 item 3 | **intent/parked** | `@auspicion/provident-model-catalog` + each consuming app's operator record (CAT-M2, CAT-A-R1a, CAT-A-E1) | CMC-02 (M-01 half), CMC-05, M-01 |
| **UDR-40** | IM | `ModelTierUnavailable` (`no-provider-configured` / `tier-not-permitted`) | Precedence is an **order, not a merge** — `per-app operator override › catalog tierDefaults › ModelTierUnavailable` — and the `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling` gate applies to **both** sources: a catalog default never resolves outside the bounds or to a hosted provider without the host's recorded opt-in (UDG-M4/UDR-28 unchanged). | Configure a catalog default above the ceiling / below the floor and assert refusal; configure a hosted catalog default with no recorded opt-in and assert `no-provider-configured`; assert the per-app override wins deterministically. | Review §5.1.6 (the order + `gate(source)`), §5.6 M-03; proposal CMC-06, CMC-08; UDG-M4, UDG-M12 | **intent/parked** | `@auspicion/provident-model-catalog` + each consuming app's settings record (CAT-M4, CAT-A-R1a, CAT-A-E1) | CMC-06, CMC-08, M-03 |
| **UDR-41** | IM | `ModelTierUnavailable` (`tier-not-permitted`) | `tierDefaults` **keeps** the `ultra` key (a `tierDefaults.ultra` model mapping is what a recorded promotion resolves to), but **no tool's `tierDefault` may be `ultra`**: a per-tool default override or import naming an `ultra` model refuses `tier-not-permitted` unless the write records a promotion; `ultra` is reached only by a recorded per-call promotion (UDG-M10 unchanged). The promotion, the pricing warning and the tier-invariance of refusals are unchanged by the catalog. | Declare a tool with `tierDefault: 'ultra'`; write an override naming an `ultra` catalog id without a promotion record and assert `tier-not-permitted`; import a catalog whose `fast`/`mid`/`heavy` default names an `ultra` model; assert promotion still records `tier:'ultra'` + the audit entry; re-run the pricing-warning and tier-invariance checks. | User decision 2 (review §7.7: *"there should not be tools that default to running on the Ultra tier"*); review §5.6 M-04 (restated); proposal CMC-09; UDG-M10 | **intent/parked** | `@auspicion/provident-model-catalog` + each consuming app's tool catalog (CAT-M2, CAT-A-R1a, CAT-A-E1) | M-04, CMC-09 |
| **UDR-42** | IM | `admin-*`; absent MCP tool | The **per-tool default override** is operator-owned, per-app, admin-gated, audited, and lives in the app's own per-tool operator settings record — **GUI-only: neither settable nor readable over MCP** (D4 carve-out). | Attempt to read or write the override over MCP and assert absence; attempt the write as a non-operator principal and assert `admin-*`; assert one audit record per write. | Review §5.1.5 (owner + home), §5.6 M-17; proposal CMC-18, CPC-16; UDG-M13, §4.2.8 item 1 | **intent/parked** | each AI-bearing app's operator settings record (CAT-A-R1a, CAT-A-E1) | CMC-18, CPC-16, M-17 |
| **UDR-43** | IM | `ValidationError {field:'tierDefaultOverride'}`; `UnknownField` | An override **names a catalog id** (`providerId/modelId`) — never a raw endpoint or a credential — and the write is bounds-checked: candidate ∈ the approved catalog's allowed set, `tierFloor ≤ t ≤ tierCeiling`, not `ultra` (unless a promotion), and `minLevel`/`approvalRequired` untouched in the same write. | Write an override naming an unknown id, an endpoint string, a credential-shaped value, an out-of-bounds tier, or with `minLevel` in the same payload — each refuses; assert the four bounds individually. | Review §5.1.5 (the four write-time bounds); proposal CMC-03; UDG-M13 | **intent/parked** | each AI-bearing app's operator settings record (CAT-A-R1a, CAT-A-E1) | CMC-03 |
| **UDR-44** | IM | — (the call record + the audit ring) | The **effective** tier→model mapping is audited like the level, including its **source**, and **every call record names the effective mapping's source** (`'override' \| 'catalog-default' \| 'tool-spec'`) **plus the catalog revision and digest** — so a per-app catalog divergence is visible and auditable. | Apply a catalog default and an override in turn and assert each call record's source/revision/digest; assert one `tier-default-override` ring record per override write; assert no record claims a source it did not use. | Review §5.1.5/§5.1.8 (audit + call record), §5.6 M-18; proposal CMC-07, CPC-18; UDG-L13, UDG-M13 | **intent/parked** | `@auspicion/provident-model-catalog` + each consuming app's audit ring (CAT-M4, CAT-A-R1a, CAT-A-E1) | CMC-07, CPC-18, M-18 |
| **UDR-45** | TP | `ModelTierUnavailable` (`no-provider-configured`) | A host without the credential or the approval for the selected/overridden model **fails closed** `no-provider-configured` and **never** falls back to another tier or model — an override never launders an unusable model. | Write an override naming an approved catalog id with no sealed credential on this host; call and assert `no-provider-configured`, zero provider requests on the wire, and no other tier/model resolved. | Proposal CMC-04; UDG-M5, UDG-M12 (the gate) | **intent/parked** | `@auspicion/provident-model-catalog` + each consuming app (CAT-A-R1a, CAT-A-E1) | CMC-04 |
| **UDR-46** | IM | `ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}` | **One** caller-visible refusal covers the whole credential/vault family — absent, invalid, locked and unavailable all answer the same object, **identical on GUI and MCP**; the internal cause set (`CredentialMissing`, `CredentialInvalid`, `vault-locked`, `vault-unavailable`) is never caller-visible; the reason enum is **unchanged** (no store-outage reason, §6.3). | Drive each of the four internal causes and diff the caller-visible answers on both surfaces (byte-identical expected); grep every MCP result and log for an internal cause name; assert the reason enum is the four names. | Review §5.1.7 (the mapping table + the anti-oracle ruling), §5.6 M-05; proposal CMC-12, CMC-22; UDG-M5 | **intent/parked** | each consuming app boundary + the host (CAT-A-R1b, CAT-F-E1a, CAT-F-N1) | CMC-12, CMC-22, M-05 |
| **UDR-47** | IM/TP | `storage-unknown`; `ConflictError` | The catalog **at rest is per app, never per host**: `ctx.storage('catalog')` holds exactly `catalog.json` + `approval.json`, is per module per app and `storage-unknown` to a sibling — **no sibling ever reads it**; the sharing unit is the app (the suite has no shared-module root). | Read another module's `ctx.storage('catalog')` as a sibling and assert `storage-unknown`; assert the store holds exactly two documents; assert a dependent's path is the **bus projection**, not a store read. | Review §5.1.1 (sharing unit); proposal CPC-03; `Provident-Electron/src/main/modules/storage.ts:6, 91-94` | **intent/parked** | `@auspicion/provident-model-catalog` (CAT-M3) | CPC-03 |
| **UDR-48** | IM/TP | `ConflictError`; `NotAuthorized` | **Only an operator-approved revision resolves**, and the **previously approved revision stays in force until the new approval commits** — a pending import never takes effect, and approval is an operator-origin act (the module cannot approve its own import). | Import a new revision and assert the prior approved still resolves until the commit; assert a pending revision never resolves; attempt approval as the module/MCP principal and assert `NotAuthorized`. | Review §5.1.8 (prior approved in force), §5.6 M-09; proposal CMC-16; UDG-L14 (4th member) | **intent/parked** | `@auspicion/provident-model-catalog` (CAT-M3) | CMC-16 |
| **UDR-49** | SM | `ConflictError` | The catalog import/approval machine is **closed**: `imported → approved \| refused \| superseded`; all three terminal states are never reusable; the commit is an **atomic whole-document replacement**; there is no field-wise merge. | Model-based legality: attempt every action from every terminal state; re-approve an approved revision; import while a pending exists (`superseded`); assert zero mutation on every refusal. | Review §5.1.8 (the state machine), §5.6 M-09; proposal CMC-17, CPC-02; UDG-L14 (4th member) | **intent/parked** | `@auspicion/provident-model-catalog` (CAT-M3) | CMC-17, CPC-02, M-09 |
| **UDR-50** | IM | `ConflictError` | Approval binds to a **canonical-JSON content digest** — `revision` is provenance only; the same revision with different content refuses `ConflictError` with zero mutation; a local edit produces a new `origin:'local'` revision and supersedes any pending import. | Submit two documents with the same revision and different content and assert `ConflictError` + an unchanged approved state; edit locally while an import is pending and assert supersession. | Review §5.1.8 (digest binding); proposal CPC-01 | **intent/parked** | `@auspicion/provident-model-catalog` (CAT-M2, CAT-M3) | CPC-01 |
| **UDR-51** | TP | `ModelTierUnavailable` (`no-provider-configured`); `dangling` in the settings section | A **removed catalog id fails closed**: an existing override naming it refuses at the next call and is surfaced to the operator as `dangling`, and a removed provider removes its tier default the same way — **never a silent re-tier**. | Approve a catalog, write an override, then approve a revision that removes the id; assert the next call refuses `no-provider-configured` and the settings UI reads `dangling`, with no substitution. | Review §5.1.8 (removed id ⇒ fail closed), §5.6 M-10; proposal CPC-15 | **intent/parked** | `@auspicion/provident-model-catalog` + the app's settings record (CAT-M3, CAT-A-E1) | CPC-15, M-10 |
| **UDR-52** | IM | `ValidationError {field:'credentialAliasId'}`; `secret-ref-invalid` (the shared grammar's refusal — both hosts after the Electron twin migration, GAP-37) | One admitted alias grammar (`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, 3–48, no `constructor`/`prototype`/`__`), every alias maps to **exactly one** host key — the convergent ref **`host:operator/<alias>` on both hosts** (GAP-40 closed by `provident-webhost@0.1.2`/`D-12`; the former `credential-alias:<alias>` is withdrawn) — through an **injective** operator-owned map (identity on the convergent grammar), and an out-of-grammar or colliding alias refuses at **import / approval / seal time — never at call time**; a vault write is refused unless the key is in the alias namespace. | Import an alias outside the grammar and assert `ValidationError {field:'credentialAliasId'}`; map two aliases to one key and assert refusal; seal a key outside the namespace and assert refusal; assert no call-time refusal path exists for a malformed alias. | Review §5.1.3 (grammar, spellings, injectivity, refusal time), §5.6 M-06; proposal CPC-10, CPC-21; **GAP-40** | **intent/parked** | the host vault + the alias map (`../Provident-Electron` CAT-F-E1a, `../Provident-Node` CAT-F-N1) | CPC-10, CPC-21, M-06 |
| **UDR-53** | IM | `admin-*`; absent MCP tool | The **credential alias map**, each alias's **seal state** and the **vault store configuration** are carve-out datums with named host-owned homes (0700/0600 beside the vault): never MCP-readable, never MCP-settable, never in an artifact, log or bundle. | Sweep the MCP tool catalog for the alias map / seal state / store config; grep logs, artifacts and bundles for them; attempt a read over MCP and assert absence. | Review §5.1.3 (the map's home), §5.6 M-12; proposal CMC-21, CPC-11; §4.2.8 item 3 | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1a, `../Provident-Node` CAT-F-N1) | CMC-21, CPC-11, M-12 |
| **UDR-54** | IM | `admin-*`; grep → 0 | The provider-credential vault holds **provider credentials only** (no session refresh token, control key or service credential) and the **catalog module holds no credentials**; the foundation gains **no AI concept** — its credential vault is a generic operator credential namespace, so `tier`/`model`/`llm`/`aiLevel`/`provider` occur 0 times in `Provident-Electron/src` and `Provident-Node/src` (the UDR-11 restatement). | Seal a refresh token / control key / service credential into the vault and assert refusal; grep the foundation `src/` for the five AI nouns (assert 0); inspect the catalog module's store for any credential-shaped field. | Review §5.1.10 (generic naming, UDR-11 restated), §5.6 M-07; proposal CMC-10, CMC-13 | **part-parked** — the foundation grep is deterministic-checkable today; the namespace-narrowness half is intent/parked | the foundation (`../Provident-Electron`, `../Provident-Node`) + `@auspicion/provident-model-catalog` | CMC-10, CMC-13, M-07 |
| **UDR-55** | IM | `admin-*`; absent MCP tool | Every vault **write** is admin-gated and audited (act kinds `credential.seal` / `credential.clear` in the host auth audit, **never** the §4.2.3 ring); a **read** answers sealed / not-sealed only; **no MCP tool** writes or reads the vault. | Attempt a seal as a non-operator principal; assert one host-auth-audit entry and zero §4.2.3 ring entries; assert a read returns seal state only; sweep MCP for a vault tool. | Review §5.1.8 (audit homes), §5.1.4 (read-side threat model); proposal CMC-11; UDG-L13 | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1a, `../Provident-Node` CAT-F-N1) | CMC-11 |
| **UDR-56** | IM/SM | internal `vault-unavailable` / `vault-locked` → `ModelTierUnavailable {reason:'no-provider-configured'}` | The shared vault is **passphrase-arm only**; where no passphrase is supplied it is `unavailable` and resolution **fails closed** — **never a silent per-app `safeStorage` fallback**; the vault failure classes are distinct host-side and never silent to the operator, while the caller sees the one refusal (UDR-46). | Arm the vault with no passphrase and assert fail-closed with no `safeStorage` read; assert each failure class is distinguishable in the host audit; assert the caller answer is unchanged. | Review §5.1.4 (passphrase arm, no fallback); proposal CMC-15, CPC-06 | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1b, `../Provident-Node` CAT-F-N1) | CMC-15, CPC-06 |
| **UDR-57** | TP | `ModelTierUnavailable` (`no-provider-configured`) | A provider credential is resolved **only by the host**, at **egress**, after the operator's approved-endpoint check (and the app's DNS pin), and injected into the request as a host-set header; **no module holds a value**, no value returns to a module, renderer or MCP caller, and **no module reaches the vault directly** — the catalog's alias is a name, nothing more. | Interpose an unapproved endpoint and assert the credential is never attached; instrument the host resolve and assert the value never enters module memory, an argument, a result or a log; attempt a module-originated direct vault read. | Review §5.1.7 (the resolving side + the ordering invariant), §5.6 M-08; proposal CMC-26, CPC-19; UDG-M7 (DNS pin) | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1a, `../Provident-Node` CAT-F-N1) + the consuming app (`../Runestone` CAT-A-R1b) | CMC-26, CPC-19, M-08 |
| **UDR-58** | TP | `ValidationError` on an import carrying a vault write | **No credential crosses a host boundary**, and the **import path cannot write to the vault**: the catalog import and the vault seal are two disjoint write paths — an imported bundle naming an alias creates at most a *name*. | Import a bundle naming a new alias and assert zero vault mutation; attempt a cross-host resolve and assert refusal; assert no exported bundle ever carries a value. | Review §5.1.3/§5.1.4; proposal CMC-20, CPC-20 | **intent/parked** | the host + `@auspicion/provident-model-catalog` (CAT-M2, CAT-F-E1a, CAT-F-N1) | CMC-20, CPC-20 |
| **UDR-59** | TP | `ModelTierUnavailable` | **No cross-call caching of a resolved model or credential**, no retro-active resolution for an in-flight call, and **rotation is total**: re-sealing takes effect at the next egress and never serves a stale value after the seal commits. | Resolve, re-seal, then resolve again in a fresh call and assert the new value; assert an in-flight call keeps the value it resolved and dies with it; assert no cache holds a resolved value across calls. | Review §5.1.13 (rotation, no caching), §5.6 M-13; proposal CMC-19, CMC-25, CPC-09 | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1b, `../Provident-Node` CAT-F-N1) | CMC-19, CMC-25, CPC-09 |
| **UDR-60** | SM/TP | `vault-conflict` | The shared vault is **single-writer-safe**: a concurrent `seal`/`clear`/rotation either commits or refuses `vault-conflict` (advisory lock + monotonic generation CAS) — never a lost update and never a silent overwrite. | Two writers race on one vault from two processes; assert one commits and the other refuses `vault-conflict` with the file uncorrupted; assert a stale-generation write never overwrites. | Review §5.1.13 (lock + generation CAS), §5.6 M-13; proposal CPC-08; `Provident-Electron/src/main/auth/vault.ts:175-190` | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1b, `../Provident-Node` CAT-F-N1) | CPC-08, M-13 |
| **UDR-61** | IM | — (scan) | The vault **passphrase** never appears in an argument, result, log or artifact, and never in the environment of a process that did not receive it deliberately (the boot-env arm is an explicit opt-in flag, never a default). | Scan arguments, results, logs, artifacts and child-process environments for the passphrase; assert the env arm requires the explicit opt-in flag and is off by default. | Review §5.1.4 (residual risk; boot-env ruling); proposal CPC-12 | **intent/parked** | the host (`../Provident-Electron` CAT-F-E1b, `../Provident-Node` CAT-F-N1) | CPC-12 |
| **UDR-62** | IM/TP | `ModelTierUnavailable` (`no-provider-configured`); internal `vault-unavailable` | **Alternate store, when funded (deferred, D19):** its own credential is **one reserved key** of the narrow local vault (`credential-store:<storeId>` Electron / `host:store/<storeId>` Node), excluded from the alias namespace, resolved by the vault backend composition only, never returned and never in an argument/result/log/artifact; the **bootstrap order** is local vault → reserved key → alternate store, so an unavailable local vault makes the alternate unavailable and resolution **fails closed** — **no silent fallback in either direction**; when funded it is a **Node-side feature and an accepted Node/Electron parity break** (decision 4). | Configure an alternate store and make the local vault unavailable; assert fail-closed with no fallback to either backend; assert the reserved key is outside the alias namespace and unresolvable by a module; scan arguments/results/logs/artifacts for the store credential. | Review §5.1.4 (CR-01/CR-14 answers), §5.6 M-14; user decision 4 (review §7.7); proposal CMC-14 (M-14 half), CMC-23, CPC-04, CPC-07 | **intent/parked — deferred with ALT** (`MODEL-CATALOG-ALTERNATE-STORE`, D19) | both hosts, alternate-store backend seam (CAT-ALT — not funded) | CMC-14 (M-14 half), CMC-23, CPC-04, CPC-07, M-14 |
| **UDR-63** | IM | `secret-ref-refused` → `ModelTierUnavailable` (`no-provider-configured`) | **Per-user separation in a multi-user store** (when funded): a resolve under user scope A never returns user B's value and never reveals its existence; the record key stays owner-scoped and the app's settings record stays **per-app**, not per-user. | Resolve as user A with only user B's entry present and assert a refusal identical to the not-found case (no existence leak); assert scope is derived from the invoking principal. | Review §5.1.4 (CR-04 answer), §5.6 M-15; proposal CMC-14 (M-15 half), CMC-24, CPC-05; `Provident-Node/src/host/auth/vault/index.ts:81-101, 282-287` | **intent/parked — deferred with ALT** (`MODEL-CATALOG-ALTERNATE-STORE`, D19) | both hosts, alternate-store backend seam (CAT-ALT — not funded) | CMC-14 (M-15 half), CMC-24, CPC-05, M-15 |
| **UDR-64** | IM | **none** (absence is not a refusal); `ModelTierUnavailable` only when a tier cannot resolve | A **missing or disabled `model-catalog` never fails boot and never makes a non-AI feature unreachable**: no app declares a hard `requires.modules` edge on it, dependents treat absence as "no catalog" (the pre-catalog per-app mapping applies), the operator's disable is a recorded census act, and a **fresh install with no import** runs. | Disable/remove the catalog module and assert boot succeeds, every non-AI tool sweep passes on both surfaces, and a tier with no per-app mapping refuses `no-provider-configured`; manifest-sweep for a hard `requires.modules` edge; run a fresh install with no import. | Review §5.1.12 (availability contract), §5.6 M-11; proposal CPC-13, CPC-14; UDG-L18, UDG-L12 | **intent/parked** | `@auspicion/provident-model-catalog` + every consuming app's manifest (CAT-M1, CAT-A-R1a, CAT-A-E1) | CPC-13, CPC-14, M-11 |

### 6.3 Dismissal block — ACP-O1 (out of scope, parked)

| Candidate | Disposition | Rationale |
| --- | --- | --- |
| Token/cost accounting | **Dismissed — parked** | No cost surface exists in any corpus; the guide's "don't burn Fable tokens" is a tier-default intent, not an accounting requirement (§4.3.2). |
| Provider-tier equivalence tables (which vendor model "equals" which) | **Dismissed — parked** | Provider defaults are operator configuration, not contract (§4.3.3); the tier vocabulary is the contract. |
| An in-app theme/palette mandate derived from the banner contract | **Dismissed** | `BRAND-BANNER-THEMING` is the LinkedIn banner-asset contract, not in-app chrome; this contract issues no palette/theme rule (§4.4.3). |
| The foundation `contextmenu` / selection-anchor primitive | **Dismissed as a suite rule — handed off** | A foundation defect/handoff (**GAP-33**, owner `../Provident-Electron`, twin `../Provident-Node`); the rule constrains the request shape, not a gesture (§4.4.2). |

### 6.3.1 Catalog candidate dismissals (`MODEL-CATALOG-001` — gate-1 review §5.6/§7.4)

Every catalog candidate (CMC-01..27, CPC-01..22, M-01..18 — 67) maps to a §6.2 row
or is dismissed here. **Two** dismissals (CPC-22; CMC-27 → GAP-39) plus **one dismissal-with-rationale** (the `ModelTierUnavailable` store-outage reason — anti-oracle) and one merge-note are recorded.

| Candidate | Disposition | Rationale |
| --- | --- | --- |
| **CPC-22** — signed-bundle install; cached price quotes | **Dismissed** (out of v1) | No bundle signing in v1 (Q-11 answered per recommendation; the catalog bundle is an operator-to-operator file picked through a `dialogues` `file` handle, and the approval binds to a content digest, UDG-M12); price quotes are never cached — a model-selection lookup is best-effort and no-quote ⇒ no warning (UDG-M11). |
| **CMC-27** — two suite apps on one OS account never share a packaged app name | **Dismissed as a register row — handed off** | It is an app-packaging property, not a suite rule: **GAP-39** (`docs/defects.md`, owner `../Astrographer` — its packaged name is `provident-electron`; a `userData` migration; `docs/HANDOFF.md` Round 10). |
| **A new `ModelTierUnavailable` store-outage reason** (the "vault unavailable" reason the proposal implied) | **Dismissed-with-rationale** (anti-oracle) | Anything finer than `no-provider-configured` is a vault-existence/state oracle over MCP and leaks a carved-out datum; the closed reason enum is unchanged (§4.3.5 UDG-M5, UDR-46), and the internal causes live in the host audit and the app's logs only (§6.1). |
| **Merge records (not dismissals):** `CMC-02` splits (M-01 carve-out bundle / M-02 projectable allowed content → UDR-39 / UDR-38); `CMC-06` **retagged `IM`** (precedence is an order, not a state machine) and merged with `CMC-08` into M-03 → UDR-40; `CMC-12` collapses into the single-name rule M-05 → UDR-46; `CMC-14` splits (M-14 store credential → UDR-62 / M-15 per-user separation → UDR-63). | — | The gate-2 mapping is one-to-one or a logged dismissal; an unmapped candidate would be a gate-2 finding (GW-PBT-R1/R2/R12). |
| **Unchanged-by-the-catalog note:** UDR-13 (tier-invariance), UDR-29 (the Ultra promotion), UDR-30 (the pricing warning) | **No new row — UDR-41 names them** | The catalog adds no rule to the tier vocabulary, the promotion act or the pricing warning (proposal CMC-09); UDR-41 restates that they are unchanged. UDR-28 (local-by-default / hosted opt-in) and UDR-14 (fail-closed) each gain a **catalog clause** in their own rows rather than a new row. |

### 6.4 Register notes

- **Mapping completeness.** All 37 candidate properties (ACP-01..ACP-37)
  map one-to-one to UDR-01..UDR-37; ACP-O1 is the §6.3 dismissal block. An
  unmapped candidate would be a gate-2 finding (GW-PBT-R1/R2/R12). ACP-29 (the
  Ultra promotion, UDR-29) was added by the 2026-12-28 post-landing Ultra ruling
  (review §7.10), and ACP-30 (the pricing sanity warning, UDR-30) by the same
  day's provider-slate correction (review §7.11), and ACP-31..ACP-35 (the middleman
  presentation layer, UDR-31..UDR-35) by the same day's middleman ruling (review §7.12), and
  ACP-36..ACP-37 (mini-wiki persistence modes + archival guardrails, UDR-36..UDR-37) by the same
  day's persistence ruling (review §7.15) — the register grew 28 → 29 → 30 → 35 → 37 rows
  across those four amendments. **The catalog amendment (`MODEL-CATALOG-001`,
  2026-12-28) grows it 37 → 64:** the gate-1 review's merged candidate set —
  **67 candidates** (CMC-01..27, CPC-01..22, M-01..18) — maps to **UDR-38..UDR-64**
  (27 new rows), with 2 dismissals in §6.3.1 (CPC-22; CMC-27 → GAP-39), 1
  dismissal-with-rationale (a `ModelTierUnavailable` store-outage reason —
  anti-oracle), 2 documented candidate splits (CMC-02 → UDR-38/UDR-39; CMC-14 →
  UDR-62/UDR-63), the CMC-06 retag to `IM` (UDR-40), the CMC-12 collapse into
  UDR-46, 2 clause amendments to existing rows (**UDR-28**, **UDR-14**), and the
  unchanged-by-the-catalog note (UDR-13/29/30, restated in UDR-41). **No candidate
  is left unmapped.**
- **What is honestly `intent/parked`.** **Fifty-two of the 64 rows** carry
  `intent/parked` in the status column of §6.2: the **eight architecture-level
  net-new rows** — ACP-05 (UDR-05), ACP-08 (UDR-08), ACP-09 (UDR-09), ACP-11
  (UDR-11), ACP-12 (UDR-12), ACP-17 (UDR-17), ACP-20's floor clause (UDR-20),
  ACP-21 (UDR-21) — plus **ACP-10 (UDR-10)**, **ACP-13 (UDR-13)**, **ACP-18
  (UDR-18)**, the **setup-flow rows** ACP-23..ACP-27 (UDR-23..UDR-27), the
  config-default row ACP-28 (UDR-28), the Ultra-promotion row ACP-29
  (UDR-29), and the pricing-warning row ACP-30 (UDR-30), and the middleman rows ACP-31..ACP-35
  (UDR-31..UDR-35), and the persistence rows ACP-36..ACP-37 (UDR-36..UDR-37) — and
  **26 of the 27 catalog rows** (all of UDR-38..UDR-64 except UDR-54). **Three rows
  are part-parked:** the
  default-mapping clause of ACP-14 (UDR-14) and the shell clause of ACP-16
  (UDR-16), whose deterministic halves are checkable today, and UDR-54, whose
  foundation-grep half (`tier`/`model`/`llm`/`aiLevel`/`provider` → 0 in
  `Provident-Electron/src` and `Provident-Node/src`) is checkable today. UDR-54's catalog-side clause ("the catalog module holds no credentials") IS exercised today by
  `Provident Modules/provident-model-catalog/test/**`; the foundation grep half still awaits
  `CAT-F-E1a`/`CAT-F-N1`. UDR-14 and UDR-16 have no owning test anywhere in the suite today (each each names its owner repo/unit in the
  `home` column and is checkable once the named per-app units land. **Every
  catalog-package row is `intent/parked` today with `home =
  @auspicion/provident-model-catalog`** (units `CAT-M1..M4`); the foundation rows
  are `intent/parked` with the host units as their home (`CAT-F-E1a/E1b`,
  `CAT-F-N1`); **UDR-62/UDR-63 are deferred-with-ALT** (`MODEL-CATALOG-ALTERNATE-STORE`,
  D19 — not funded). **The status
  column of §6.2 is the authority for the full list**; any row not named here is
  `deterministic-checkable` (as is UDR-19's boundary half, by inspection).
  Gate-8's register↔spec↔test mapping check stays vacuous for the catalog rows
  until `CAT-M1..M4` and the host units land — the `home` column carries it.

  **The tally, explicitly (64 rows): 52 `intent/parked` · 3 part-parked
  (UDR-14, UDR-16, UDR-54) · 9 `deterministic-checkable`** (UDR-01, UDR-02,
  UDR-03, UDR-04, UDR-06, UDR-07, UDR-15, UDR-19, UDR-22 — the nine pre-catalog
  deterministic rows; the catalog adds no deterministic-checkable row beyond
  UDR-54's part-parked grep half).
- **First Property register in a suite-level behavior contract.** A register already exists in a
  tool-design spec: `docs/specs/astral-mvp-design.md` §5.10 carries `P-IM-001..005`,
  `P-SM-001..002`, `P-TP-001` under decision `D-GP-PBT-1` (2026-09-09) — that is the precedent.
  This is the first register carried by a **suite-level** contract; `GW-PBT-PRESET`
  Phase-3 mandatory-for-new-specs is itself deferred (`docs/pending.md` D11). The register
  is by choice here; **the gate-8 register↔spec↔test mapping check is vacuous until the
  per-app units land**, which is why every row carries a `home`.
- **CAT-M1 + CAT-M2 + CAT-M3 + CAT-M4 landed (2026-12-29):** the **fourteen rows whose `home` names the package** have their **catalog-side halves** exercised by `Provident Modules/provident-model-catalog/test/**` (**458 green**, 21 files, **40 `dist/` files**, **42 pack paths**, **eleven exports keys** — `.` + `./manifest|./digest|./alias|./build|./document|./approval|./store|./projection|./settings|./module`, F-16 discharged): **CAT-M4 = the module runtime** — `src/{projection,module,settings}.ts` + the `ELECTRON_ENTRY` upgrade (the bus projection `module:model-catalog.projection` with `quiet: true`, the read-only `publicTools` leaf `read`, the two host-shaped settings sections, the identity-keyed emit rule). `test/**` cites **sixteen** register rows: **12** of those fourteen plus UDR-42, UDR-46, UDR-52 and UDR-53; **UDR-40 and UDR-45** are exercised through their candidates (M-03 and the settings section) rather than by row id. **Not yet covered:** UDR-52/UDR-53's **host** halves and UDR-54's foundation grep await `CAT-F-E1a`/`CAT-F-N1`; the app/audit halves of UDR-39/44/58/64 await `CAT-A-R1a`/`CAT-A-E1`; the **status column stays `intent/parked`** until the CAT-M4 commit (CAT-M1 + CAT-M2 committed at `1035cc8`, CAT-M3 at `4876eb5`; **CAT-M4 committed `6b572f8`**) (DR-19/DR-38/DR-47). **UDR-50 is recovered** — the five FIND-3 tests (`store.test.ts`), the property P9 and the ring clause in `assertStoreInvariants` settle the same-revision/different-digest refusal (DR-46). The alias **grammar** shipped with `CAT-M1` (`src/alias.ts`); `CAT-M2` exercises it as a document field (DR-15).
- **No `FS-n` duplication.** Where a refusal is reused (`ConflictError`,
  `OversizeInput`, `ValidationError`, `NotAuthorized`, the foundation and
  `admin-*` names), the row cites the owning contract (§6.1) rather than
  defining a parallel fail-state. Each per-app amendment (U3–U9) adds the
  `AiLevelDenied` row and any app-specific row to that app's own §6.
- **Process bound.** UDR-22 (ACP-22) is checkable only by the decision rows
  (an Emerald D-33 alignment row exists; Runestone's corpus is delta-only),
  not by a runtime test.

---

## 7. Gaps + costs-benefits

**Costs-benefits.** **Cost at gate 2:** one **prose unit** (this contract — no
code, no tests, no trio) plus the suite tracker rows in §1.2. **Deferred cost:**
**seven code-bearing units in tool repos** — Emerald **E1–E4**, Astrographer
**A1**, Runestone **R1** (conditional), and the foundation **F1** (plus the
conditional F2 extension point) — each owned in §1.3 / §7.3. **Benefit:** one
suite-wide setting vocabulary (two axes, five presets), one canonical refusal
name (`AiLevelDenied`), one document-flow boundary that makes `support-only`
decidable, and one fresh-install default (`ai-disabled` + `approvalRequired:
false`, effective until the setup flow populates the record) that holds on both
GUI and MCP. **Long poles:** Emerald **E1–E4** (the review-store listener barrier
and the MCP-readable review state, GAP-34) and the foundation **F1**
selection-anchor / `contextmenu` primitive (GAP-33) — both on §3.3's critical
path. The gaps below are what is still open; none blocks the contract's
structure.

### 7.1 Confirmed design choices + the standing TBD

**CONFIRMED (user, 2026-12-28: "Confirm all other listed opens")** — every supervisor design
choice and reading recorded in §7.10 (Ultra), §7.11 (pricing) and §7.12 (middleman), plus the
Familiar TBD + middleman-format rule (§7.14):

1. **Ultra ruling derivations — CONFIRMED:** `tierCeiling` absent = `ultra` (was `heavy`); the
   `ModelTierUnavailable` reason `tier-not-permitted`; `ValidationError {field:'tierCeiling'}` for
   out-of-order bounds; the call-record + audit-ring promotion record; the tier request available on
   both surfaces within the bounds; the "not a *current* design consideration" written as a standing
   prohibition.
2. **Pricing ruling derivations — CONFIRMED:** the warning identifier
   `ModelPricingOutOfBand {tier, model, pricePerMillion, band}`; the compared quote read as the
   **input rate per 1M tokens**; model-selection-time-only, best-effort, operator-disableable,
   telemetry-free, never a refusal; local models never warned; `ultra` never band-warned; "Argon
   is not in the supplied Google slate".
3. **Middleman ruling derivations — CONFIRMED:** `tierDefault: fast` for the middleman; the debug
   view operator-gated, GUI-only, audited, off by default; the mini-wiki's local store; the
   middleman's call record (tier + role); the no-AI-only-surface degradation (UDG-C12); and the
   middleman's floor of **`support-only` or higher** (the tools' floor).
4. **Provider slate (resolved):** Google `ultra` = **none**; the open-weight collective's
   `ultra` = **none currently**.
5. **Familiar (STILL TBD — a standing open question, not a design choice):** whether Familiar is an
   exception to P-1 is **TBD**; whatever interaction-start presentation is chosen, **Familiar uses
   the middleman presentation format** (UDG-C4); U7 settles it.

**CONFIRMED (user, 2026-12-28: "Take recommended on new open questions") — the supervisor
design choices under the mini-wiki persistence ruling (§7.15):**

1. **Default close-out mode** — **immediate wipe** (fail-safe, data-minimising).
2. **Default archival guardrail** — a configurable **total-size cap** with **prompt-for-cleanup**
   as the default policy (auto-discard-by-date is the other policy).
3. **`approvalRequired` gating of the managed close-out commit** — the fact-store commit is an
   AI-origin write and goes through the review queue when that flag is on.
4. **Commit record + provenance** — a managed close-out records which items it committed and the
   source session.
5. **Archived listing + user delete** — archived mini-wikis are listed and user-deletable; a
   discard is recorded.

### 7.2 Unverified items carried forward (from review §6.6)

- **The record home for a downstream app's no-MCP-path store** — the biggest
  remaining cost lever: `capabilities.settings[]` says the host pins no value
  store, while the no-MCP-path record is host-owned
  (`src/main/operator-settings`, D-18). **Partially answered** (model-catalog
  research, 2026-12-28): a module's **own** declared `ctx.storage` root **is** a
  no-MCP-path durable store (so a module-owned record is fine); what is **not**
  established is a no-MCP-path record **shared with a sibling module** on
  Electron (no `exports` — Node has `exports.storageRoots` + modes). If siblings
  must read it live on Electron, UDG-L9 needs the foundation extension point
  **F2** (reopening the Provident-Electron corpus). **Re-scoped by the model
  catalog (`MODEL-CATALOG-001`, review §5.1.2 / §6.6 #5):** v1 needs **no F2** —
  the shared read is the **module-bus projection** (`module:model-catalog.projection`,
  §4.3.2 UDG-M12), and the module's own `ctx.storage('catalog')` is the
  no-MCP-path store (a module-owned record is answered). **F2's remaining half is
  F4** — a generic host-level shared **catalog** record (`hostConfig`: an
  app-name-independent host store path plus a module-accessible **read-only** door,
  twin Electron `exports.storageRoots`-shaped scope + Node modes) — **named and
  deferred** as `MODEL-CATALOG-HOST-LEVEL-RECORD` (D18, `CAT-F4`, not funded).
- **F-24 (Node settings frame/fill) — RESOLVED 2026-12-28** via `docs/defects.md` **GAP-36**
  (parity violation, owner `../Provident-Node`; `docs/HANDOFF.md` Round 9): Node's decision `D-11`
  / unit `gap-36-settings-capability` landed the `settings` capability key (closed `CAPABILITY_KEYS`
  15 → 16), the host-composed `SettingsSectionProducer`, bodyless named-handler resolution and the
  agent-stays-out gate, with `docs/guides/settings.md` shipping the consumer contract. A generic
  module (the model-catalog module) now has an operator-origin settings surface on the Node host.
  No ctx key was added (`MainHalfCtx` 11 / `ClientHalfCtx` 12, `D-11`); the module fills its pinned
  region through the existing render door and keeps its own store.
- `Provident-Node/strata/L2/realm-runtime` (`AdminRoutePanelPort`, D-40) and
  `shared-contracts` refusals — cited, not opened.
- **Augur Console** details beyond §1–§2 of `../Augur/docs/specs/augur-console.md`.
- **Runestone's** `fallbackRouteKey` refusal, provider kinds and vault-alias
  mechanics — cited through the intake research.
- Whether Emerald's `docs-lint` / `docs-generate` can run from the space-path
  repo at all (the 2026-12-27 pass ran them on a copy).
- Emerald's `uiAction` ordering exception (`gate.ts` inspects `rawInput.uiAction`
  before the tier check) — **resolved 2026-12-28 (catalog Q-14, per
  recommendation):** the ordering pin (UDG-L4) reads **"before `args`"**;
  `uiAction` is resolved earlier **by design**, so the exception is not a
  violation.
- The `ModelProviderSelection` name: the verified Runestone symbol is
  `ModelSelection {providerId, modelId, credentialAliasId?}` (with
  `maskModelSelection` projections) behind the `ProviderOperatorSettingsDoor`
  operator door; cited as such (§4.3.7, §8).

### 7.3 Deferred per-app units

U2–U9 (suite-side prose), E1–E4 (Emerald), A1 (Astrographer), R1 (Runestone,
conditional), F1 (foundation selection-anchor primitive), F2 (foundation
no-MCP-path record extension point, conditional) — see §1.3 for the table and
§3.3 for the dependency graph.

**Catalog deferred units (`MODEL-CATALOG-001`, review §5 unit table — re-prefixed
`CAT-` per C-9 so §1.3 stays one table):** `CAT-M1..M4` (**CAT-M1 + CAT-M2 + CAT-M3 + CAT-M4 landed 2026-12-29**; CAT-M4 committed `6b572f8` — the package lives in this repo's `Provident Modules/` subfolder, `PROVIDENT-MODULES-HOME`) (new package
`@auspicion/provident-model-catalog` — package + per-host manifest emitters, schema
+ digest + alias grammar, store + approval machine, bus projection + settings
sections), `CAT-F-E1a` / `CAT-F-E1b` (`../Provident-Electron`, **GAP-37** — the
generic credential door + the DNS pin; the shared root, passphrase forcing, lock +
generation CAS), `CAT-F-N1` (`../Provident-Node`, **GAP-38** — `secretResolver`
composition, the bounded `host:operator/*` ownership rule, the shared root + key
file, lock/generation), `CAT-A-R1a` / `CAT-A-R1b` (`../Runestone` — projection
read + alias/tier mapping; the host-injected-header credential seam),
`CAT-A-E1` (`../Emerald` — blocked on E2 + U4 + GAP-28 + a `>=0.7.0` bump, C-5).
**Not funded:** `CAT-F4` (`hostConfig`, D18) and `CAT-ALT` (the alternate store,
D19 — when funded a **Node-side feature and an accepted Node/Electron parity
break**). **Sequencing:** catalog first (CAT-M1..M4 + the read halves), vault second
(CAT-F-E1a/CAT-F-E1b/CAT-F-N1 — the only part that reopens a foundation corpus). **U9 — LANDED 2026-12-28** (`docs/specs/runestone.md`, `RUNESTONE-001`) — the
catalog read + the alias-naming clause; **`CAT-A-R1a` is unblocked**;
U4/U5/U6/U7/U8 gain the catalog-read clause
worded **"MAY read; absence degrades"** (U7 is the middleman, whose
`tierDefault: fast` now comes from `tierDefaults.fast` and degrades per UDG-C12).

### 7.4 Handoff rows

| Row | Owner | What |
| --- | --- | --- |
| **GAP-33** | `../Provident-Electron` (+ Node twin `../Provident-Node`) | The missing selection-anchor / `contextmenu` primitive: the foundation constructs no right-click gesture (`contextmenu` 0 in `src/`; 2 in `tests/`, both comments asserting the absence). Fix shape: a foundation-declared selection-anchor binding + a declared prompt-in-place pane/stage node. |
| **GAP-34** | `../Emerald` | Emerald exposes no MCP-readable review-**state** tool today (the review entries are the four actions only; state lives in `pane-emerald-review`). The suite requires state readable per `reviewId` (UDG-L15) — a new Emerald code unit (E3). |
| **GAP-36** — **RESOLVED 2026-12-28** (Node `D-11`, unit `gap-36-settings-capability`; walkthrough run 7 PASS; `docs/guides/settings.md` ships) | `../Provident-Node` | **Parity violation (fixed):** the Node host declares *contract-parity with provident-electron@0.7.0* yet has **no `settings` capability key**, **no settings door** on the `MainHalfCtx`, and no L2 owner for settings frame/fill (its own F-24) — so a generic module has **no operator-origin settings surface on Node** (app-origin panes only → non-conformant for endpoint/credential config). Blocks the model-catalog module on the Node host (`docs/defects.md` GAP-36; `docs/HANDOFF.md` Round 9; `docs/research/2026-12-28-model-catalog-as-a-shared-module.md` §4/§6). |
| **GAP-35** | `../Gnosis` | Gnosis exposes no per-wiki storage-size read (`getEngineStatus` has no size field; `ExportCounts` gives counts, not bytes; the store is a shared durable store with `wiki_id` as a logical scope). The archival guardrail (UDG-C14) measures the app-local mini-wiki archive itself; where archived content or the app's facts are **Gnosis-backed**, per-wiki bytes need this read — feature request (`docs/defects.md` GAP-35; `docs/HANDOFF.md` Round 8). |
| **GAP-37** | `../Provident-Electron` | **No generic model-provider credential door**: `setProviderSecret` is OIDC/OAuth2-only (`src/main/auth/service.ts:198-223, 461-491`) and the vault is per app-profile; **no shared vault root** (`app.getPath('userData')` is per packaged app-name); `seal`/`remove` are read-all→mutate→rewrite with **no lock and no generation** (`src/main/auth/vault.ts:175-190`); the service door applies **no DNS pin** (`service-lifecycle.ts:600-680` — origin-equality only). Units `CAT-F-E1a` (door + panel section + `credential-alias-invalid` + alias map + **the pin**, C-2) and `CAT-F-E1b` (`--provident-shared-root`, passphrase-arm forcing, lock + generation CAS + `vault-conflict`, boot-env opt-in) (`docs/defects.md` GAP-37; `docs/HANDOFF.md` Round 10). |
| **GAP-38** | `../Provident-Node` | **No vault-backed `secretResolver` composition** in `compose.ts` (the module-services `secretResolver` is wired in tests only), **no ownership rule** for a module-originated `host:operator/*` resolve (`callerOwnsRef` refuses a principal-less module caller; `src/host/auth/vault/index.ts:81-101`), and the **passphrase-file adapter has no lock or generation** (`passphrase.ts:116-122`). Unit `CAT-F-N1` (`docs/defects.md` GAP-38; `docs/HANDOFF.md` Round 10). |
| **GAP-39** | `../Astrographer` | Astrographer's packaged name is still **`provident-electron`** (`Astrographer/package.json:2`) — two suite apps on one OS account would collide in the same `userData` (vault, operator record, services, profile, content store). A **migration**, not just a rename; a precondition for Astrographer's catalog units (`U2 → U5 → A1`). Filed 2026-12-28 (`docs/defects.md` GAP-39; `docs/HANDOFF.md` Round 10). |
| **GAP-40** — **RESOLVED 2026-12-29** (`provident-webhost@0.1.2`, `D-12`, unit `gap-40-vault-ref-grammar`; the Electron twin's key migration is GAP-37's half) | `../Provident-Node` + twin `../Provident-Electron` | **Parity violation (fixed):** the vault key/ref addressing grammar differs between the hosts (Electron free-form colon keys vs Node's `^(module\|provider\|host):([a-z][a-z0-9-]{0,63})/([A-Za-z0-9._-]{1,128})$` + prototype-segment refusal). A suite credential alias **cannot have one spelling on both hosts**; the catalog carries one alias grammar plus a per-host spelling (`credential-alias:<alias>` Electron / `host:operator/<alias>` Node) and an operator-owned alias map — a workaround, not parity (§4.3.7 UDG-M14). Fix shape: one shared vault-ref grammar with a migration, or a dated parity exception; add a cross-host naming battery. Filed 2026-12-28 (`docs/defects.md` GAP-40; `docs/HANDOFF.md` Round 10). |
| **R17** | this repo | `docs/specs/astrographer.md` resync from Incanter (`engine: 'incanter'`, `EngineUnavailable if Incanter is not CONNECTED`, **38 Incanter occurrences over 33 lines**, 0 Gnosis) to `GNOSIS-ENGINE` — a **hard precondition** to the Astrographer amendment (U2 → U5). |

### 7.5 Doc-hygiene items

- **`docs/specs/incanter.md` — ARCHIVED (2026-12-28, unit U2).** It was a DRAFT though `GNOSIS-ENGINE`
  said its spec is archived; the U2 resync re-stamped it **ARCHIVED** (the spec is archived, not
  deleted). The R17 resync of `astrographer.md` is done.
- **`provident-webhost` 0.1.2 is the current pin** in `docs/decisions.md` as
  `PROVIDENT-WEBHOST-0.1.2-PUBLICATION` (2026-12-29; it carries the settings capability `D-11`/GAP-36
  and the one shared vault-ref grammar `D-12`/GAP-40; supersedes the 0.1.1 pin clause) — every
  citation relying on `provident-webhost` reads `0.1.2`.
- Landing-pass prose fixes (not blockers): the `emerald_*` → `emerald.*` drift
  in `docs/specs/emerald.md` §4.5 (U4); the the **`Augur — GAP-27`** bullet in `docs/next-steps.md`
  path-prefix fix (`../Augur/...`) + this pass's pass record; the
  `docs/decisions.md` SPECULATIVE / IN GATE listing retired (above);
  `integration-matrix.md` §5's absolute rule
  qualified in the same pass; **GAP-28** (Emerald has no `docs/` tree — sequence
  the `docs/` shell before E1..E4); **D16** (Emerald's next free decision id
  D-33 is shared by the vocabulary-alignment row and a pending pin ruling — order
  them).

---

## 8. Citations (the pins this contract builds on — cite, do not restate)

**Constitution and suite decisions.**
- D1–D4 (`docs/decisions.md`); `D4-CARVEOUT-SCOPE` (+ this contract's amendment,
  §4.2.8); **`MODEL-CATALOG-001`** (the catalog amendment — §4.2.3 UDG-L8/L9/L13/L18,
  §4.2.5 UDG-L14, §4.2.8 item 3, §4.3.2 UDG-M12/M13, §4.3.4 UDG-M4, §4.3.5 UDG-M5,
  §4.3.7 UDG-M7/M14, §5 note, §6 register, §7); `MCP-SURFACE-DEFERRED`;
  `GNOSIS-ENGINE`; `GW-PBT-PRESET` (the
  Property-register obligation); `AUGUR-SOLOMON-BOUNDARY`; `BROKER-MAPPING`;
  `BRAND-BANNER-THEMING`; `TOP-LEVEL-ARCH`; `PROVIDENT-WEBHOST-0.1.0-PUBLICATION`
  `PROVIDENT-WEBHOST-0.1.1-PUBLICATION` and `PROVIDENT-WEBHOST-0.1.2-PUBLICATION` (the current pin).

**Foundation (the app pattern; authority for internals).**
- `Provident-Electron/docs/guides/modules.md` (modules, panes/zones/templates,
  `ctx.render`, `capabilities.settings[]`, `addConstraint` outcomes);
  `Provident-Electron/docs/L1/modularity.md` (`S-11`, `S-33`, `H-4`, D-105,
  D-377, `CH-182`/`D-446`); `Provident-Electron/docs/L2/module-channel/interface.md`;
  `Provident-Electron/docs/L3/module-channel/{design,signatures}.md`
  (`BrokerEvent`, `ConstraintDeclaration` `after` XOR `transform`, D-368/D-373);
  `Provident-Electron/src/main/operator-settings/index.ts:1-3` (D-18 — "no MCP
  path resolving into it"); `Provident-Electron/src/shared/refusal.ts:122`
  (`settings-malformed` — the Electron settings-section refusal, §4.2.3
  UDG-L9).
- `Provident-Node/strata/L2/**` (authority for internals; `provident-webhost@0.1.2`,
  parity target `provident-electron@0.7.0`) — `realm-runtime`
  (`AdminRoutePanelPort`/`AdminPanelRegistration`, D-40; its settings refusals
  `settings-frame-invalid`, `settings-handler-unknown`,
  `settings-handler-ambiguous`), `shared-contracts`
  (the `admin-*` refusals; `canonical/refusals.json:335-337`),
  `realm-store-records` (app-scoped theme tokens),
  `module-system` (tool-exposure metadata), `browser-shell-ui` (D-01
  distinct-origin operator container).
- `provident-storeroom` binding (`Provident-Storeroom/bindings/js/index.d.ts`):
  `storeCreate`; `write(address, tier, value, commit?)`;
  `addConstraint({id, address}, fn)`; `listen`/`register`/`onDelivery`; the
  refusal set (`ConstraintPassRefused`, `ConstraintListInvalid`,
  `ConstraintBodyThrew`, `ConstraintRefusedAtRegistration`, `ListenerBodyThrew`);
  one message log per commit and a fresh log for a listener's own write (D-53).

**Inter-app bus.** `Augur/src/lib.rs` — channel grammar
(`<app>.<module>.<event>` / `<app>.host.<event>` / `connector.<id>.<event>`),
principal-scoped grants, topic-per-channel (`BROKER-MAPPING`). The Admin Console
worked example: `../Augur/docs/specs/augur-console.md` (by path, UD-10).

**Emerald (the per-app half).** D-09, D-19, D-20, D-24;
`Emerald/strata/canonical/contracts.json` (`aiTiers`, `reviewPolicy`,
`toolCatalog`, review actions with `mcpExposed:false`/`allowedTransports:['window']`/
`selfApprovalDenied:true`, `MAX_PENDING_REVIEWS`/`MAX_PENDING_REVIEW_AGE_MS`,
`explicitHumanStaging`); `Emerald/strata/L2/ai-tooling/interface.md`
(`INV-AI-1/2/3/7/9/10`); `Emerald/strata/L1/feature-requests/FR-EMERALD-01-review-required.md`;
`Emerald/src/shared/emerald/ai-tier.ts`; `Emerald/src/mcp/{gate,review,principal,parity}.ts`;
`Emerald/src/modules/emerald-editor/{review-pane,review-actions,review-store}.ts`.

**Runestone (the provider registry of record).**
`Runestone/strata/L2/model-provider/**` — `ModelSelection {providerId, modelId,
credentialAliasId?}`, provider kinds
`openai-compatible | anthropic | ollama | fake-deterministic`, the operator
settings door, vault credential aliases only, operator-approved endpoints, the
`fallbackRouteKey` refusal; `Runestone/strata/canonical/layout.json`
(8 panes / 1 stage, no conversation surface); `Runestone/strata/L1/module-map.md`.

**Model/provider catalog (`MODEL-CATALOG-001` — the amendment's own pins).**
- The module: **`@auspicion/provident-model-catalog`** (PROPOSED — a generic
  Provident module; two per-host manifests; `ctx.storage('catalog')` =
  `catalog.json` + `approval.json`; bus event `module:model-catalog.projection`
  with `quiet:true`; a read-only `publicTools` alias; the operator settings
  section on both hosts). Gate record: `docs/specs/centralized-model-catalog-review.md`
  (validity §3 L0V-01..14; critique §4 CR-01..26; architecture §5 — the decision
  row §4.1, the carve-out text §4.2, the unit table §5, the merged candidate set
  §6; change analysis §6 C-2..C-11; the user's answers §7.7).
  Proposal: `docs/specs/centralized-model-catalog-proposal.md` (marked
  `RESHAPED by review §5`). Research: the three notes
  `docs/research/2026-12-28-{centralized-model-provider-lookup,model-catalog-as-a-shared-module,per-host-credential-store}.md`.
- **Host pins for the vault:** `Provident-Electron/src/main/auth/{service.ts:198-223,
  461-491; vault.ts:175-190, 204-219}` (`setProviderSecret` is OIDC/OAuth2-only;
  no generic credential door; no lock/generation on `seal`),
  `Provident-Electron/src/main/operator-settings/index.ts:1-18` (the D-18
  no-MCP-path storeroom), `Provident-Electron/docs/guides/{modules.md:411-413;
  forking.md:120-121; auth.md:84-90; services.md:81}` (the `dialogues` `file`
  grant; the census row; the auth audit; the service `auth.secretRef`),
  `Provident-Electron/src/shared/module-broker.ts:106-115` (the module-to-module
  bus), `Provident-Electron/src/main/modules/storage.ts:6, 91-94`
  (`storage-unknown` to a sibling), `Provident-Electron/src/main/modules/service-lifecycle.ts:600-680`
  (origin-equality only — **no DNS pin**).
  `Provident-Node/src/host/auth/vault/index.ts:30-31, 32, 55-63, 81-101, 127-158,
  282-287, 293-300` (the ref grammar + prototype refusal; `callerOwnsRef`; the
  ref-only audit; the `SecretValueRegistry` scrub),
  `Provident-Node/src/host/modules/service-door.ts:536-599, 646-693, 755-828`
  (the DNS pin; host-side `secretHeaders`), `Provident-Node/strata/L2/module-system/interface.md:59,
  65, 67, 95` (`eventSubscriptions`; the operator overlay),
  `Provident-Node/docs/guides/settings.md:44` (the settings surface is
  operator-origin, the agent origin closed out).
  Runestone's registry remains the per-app record of §4.3.7;
  `Runestone/tests/mp/helpers.ts:364` (`vault:mp-anthropic` — **not** a legal
  catalog alias; the app maps its own spelling) and
  `Runestone/strata/L2/model-provider/interface.md:19, 404-405, 452` are the
  app-side pins. Parked rows: `MODEL-CATALOG-HOST-LEVEL-RECORD` (D18) and
  `MODEL-CATALOG-ALTERNATE-STORE` (D19) in `docs/pending.md`; handoffs GAP-37..GAP-40.

**Suite contracts cited (not edited here).**
- `docs/specs/gnosis.md` — §4.2.1 (node kinds `content`/`fact`/`reference`),
  §4.2.2 (edge kinds `link`/`embed`/`crosslink`/`doc-head`/`next-section`/
  `doc-end`/`doc-child`), §4.2.7.2 (`relation` edges), §4.3.2a
  (propose → deterministic validate → commit), §4.6.1 (`ragQuery`/`ragStream`,
  amended lines `:924-925`, no model argument), §6 (FS-1..FS-27; FS-13/16/18/19/26),
  `:777`/`:1153` (Ollama default `http://127.0.0.1:11434`), §4.7–§4.9 (the U3
  amendment); `ENGINE-DURABLE-INDEX-PERSISTENCE` (a Gnosis-repo row —
  `../Gnosis/docs/decisions.md:126` — superseded in content by
  `RELATE-CUTOVER-D-3-LANDED`: no persisted derived artifact; FS-14 reserved).
- `docs/specs/familiar.md` — §4.1.1 (`sendMessage`), §4.4 (provisional MCP
  surface; agent-execution authorization carve-out), §4.5 (chat GUI 1:1).
- `docs/specs/horoscope.md` — §4.3 (opt-in per-widget execution), §4.5
  (`horoscope_set_todo_agent`; the reversal sites `:306-309` and `:464`).
- `docs/specs/zodiac.md` — §4.2.1/§4.2.2 (pre-graph/enrichments), §4.5
  (`zodiac_enrich`, PROVISIONAL), `:230`, `:539-544` (`EnrichmentBudgetExceeded` — **pre-U6 numbering**; the U6 amendment moved them — see `zodiac.md` §4.2.2.1 / §7.5),
  §6.
- `docs/specs/emerald.md` — §4.5 (provisional MCP table; `emerald_*` drift),
  §6; `docs/specs/astrographer.md` — §4.3/§4.5/§6/§7.4 (resynced to `GNOSIS-ENGINE` 2026-12-28, U2/R17).
- `docs/specs/astral.md`, `augur.md`, `firmament.md`, `solomon.md` — exempt
  (no AI tooling; exemptions recorded in §5).

**Suite trackers and gate records.** `docs/architecture-overview.md` §4, §5,
§6, §6.6; `docs/integration-matrix.md` §5; `docs/decisions.md`; `docs/pending.md`
(S2, S3 landed, D18, D19); `docs/defects.md` (GAP-28, GAP-33, GAP-34, GAP-37,
GAP-38, GAP-39, GAP-40); `docs/HANDOFF.md` Round 7, Round 10;
the **`Augur — GAP-27`** bullet in `docs/next-steps.md`; `docs/specs/unified-design-guide-proposal.md`;
`docs/specs/unified-design-guide-review.md` (§5.4.1 — FINAL, post-rulings
(2026-12-28); §5.4.2; §7.10 — the Ultra-tier amendment; §7.11 — the provider-slate
correction + pricing check; §7.12 — the middleman presentation layer; §7.13 — the middleman level-gate correction; §7.14 — Familiar TBD + P-1 rationale; §7.15 —
mini-wiki persistence modes + archival guardrails);
`docs/research/2026-12-28-unified-design-guide-prior-art.md`; `AGENTS.md`
(gate topology, GW-PBT-R1/R2/R12).

---

*End of `UNIFIED-DESIGN-GUIDE-001` — the gate-2 suite behavior contract.
Per-app amendments are U2–U9; the Property register (§6) is the first carried
by a suite-level behavior contract (precedent: `docs/specs/astral-mvp-design.md` §5.10) and
its gate-8 mapping check is vacuous until those units land.*
