# Runestone — Suite Behavior Contract

- **Document ID**: `RUNESTONE-001`
- **Component**: **Runestone** — `IN DEVELOPMENT`; a module app on the
  Provident-Electron/Node foundation (`docs/architecture-overview.md` §4.2
  registry row, `:141`; §5.2, `:203-207`).
- **Status**: **ACTIVE — suite contract, 2026-12-28.** **Thin**: the
  suite-level behavior contract for Runestone only. The **frozen design corpus
  `Runestone/strata/**` is the authority for Runestone's internals** and is
  **cited, never restated**.
- **Date**: 2026-12-28
- **Unit**: **U9** (`docs/specs/unified-design-guide.md` §1.3; user ruling
  **UD-9**: "build the suite contract — Runestone **amends**"). Gate-2 prose
  only — **no code, no tests** (this repo holds no tool source).
- **Companion docs**: `docs/specs/unified-design-guide.md`
  (`UNIFIED-DESIGN-GUIDE-001` — the contract of record for the AI level, the
  document-flow criterion, the model tiers, the approval family, the
  no-context-chatbox rule and the middleman presentation layer);
  `docs/decisions.md` (`MODEL-CATALOG-001`, `UNIFIED-DESIGN-GUIDE-001`,
  `D4-CARVEOUT-SCOPE` (+ the §4.2.8 and `MODEL-CATALOG-001` amendments),
  `MCP-SURFACE-DEFERRED`, `GW-PBT-PRESET`, `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`,
  D1–D4); `docs/specs/centralized-model-catalog-review.md`
  (`CENTRALIZED-MODEL-CATALOG-REVIEW-001` — §5 architecture review, §6 change
  analysis, §5.5 unit table); `docs/specs/centralized-model-catalog-proposal.md`
  (RESHAPED by review §5); the three research notes
  `docs/research/2026-12-28-{centralized-model-provider-lookup,model-catalog-as-a-shared-module,per-host-credential-store}.md`;
  `docs/architecture-overview.md` §4.2 (Runestone row `:141`; the catalog
  module's row `:153`), §5.2; `docs/pending.md` (S2, S3 landed; D17, D18, D19);
  `docs/defects.md` (GAP-29, GAP-33, GAP-37, GAP-38, GAP-39, GAP-40);
  `docs/HANDOFF.md` Round 10; `docs/next-steps.md` Pass 20; **the frozen corpus**
  `Runestone/strata/**` (`L1/module-map.md`, `L1/implementation-plan.md`,
  `strata/canonical/{contracts,layout}.json`, `strata/L2/model-provider/interface.md`,
  `strata/README.md`).
- **Format**: compile-horizon-review (status / what the contract covers /
  feasibility verdict / behavior contract / integration contract / fail-states +
  Property register / gaps + costs-benefits / citations).

---

## 1. Status

**ACTIVE — suite contract, 2026-12-28.**

**What this contract is.** The **suite-level behavior contract for Runestone** —
the suite rules that bind a suite component which, until now, had **no suite
contract** (`docs/specs/runestone.md` was absent; guide §2.5 MINOR-1;
review §6.1) while it is a registry component **and the first consumer of the
model catalog** (`MODEL-CATALOG-001`). It states, as MUST / MUST NOT with
refusals and checkable forms:

1. the **model-catalog read** (§4.1) — the bus projection, the `CatalogAllowed`
   scope, and the absence degradation;
2. the **catalog credential alias mapping** (§4.2) — unit `CAT-A-R1a`;
3. **credential resolution and refusals** (§4.3) — unit `CAT-A-R1b`;
4. the **AI capability level, `approvalRequired`, `tierCeiling`, the tier
   mapping and the per-tool default override** (§4.4);
5. the **presentation and interaction rules** (§4.5);
6. the **host/foundation pin** (§4.6);
7. the **MCP surface** (§4.7, PROVISIONAL).

Plus the Runestone section of the suite's **Property register** (§6), the open
items + deferred units (§7), and the pins (§8).

**What this contract is NOT.**

- **Not the internals.** Runestone's 11 L2 subdivisions, 7 foundation modules,
  85 refusals, 92 limits, 34 fault points and 44 catalog tools are declared in
  `Runestone/strata/**` and are **cited by path** — never restated, never
  re-derived, never amended here.
- **Not the frozen corpus.** `Runestone/strata/**` is **FROZEN (approved
  2026-12-22)** (`strata/README.md:18`); post-freeze change is **delta-only
  under the contract-change gate** (`strata/L1/reviews/freeze-record.md:30`).
  This contract adds **no** corpus change: it names the corpus deltas its
  deferred units owe.
- **Not a code or test unit.** No red/green/adversarial/blind-greens/live/trio
  cycle applies to this prose unit; the code units it unblocks are §7's.
- **No new refusal names.** Every refusal named here is **reused** and cited
  (§6.1); no `FS-n` is duplicated and no `UDR-nn` is renumbered.
- **Not a D5.** Nothing here creates a fifth constitutional constraint;
  `UNIFIED-DESIGN-GUIDE-001` and `MODEL-CATALOG-001` sit **under** D1–D4.

**Why now (gate 2, unit `CAT-A-R1a`).** The catalog read + the alias/tier
mapping is a Runestone code unit **gated on this contract** ("gate 2: no spec →
no delegable code unit"; review §6.1 `docs/specs/runestone.md` row: *"U9 (owed)
now also carries the catalog read + the alias-naming clause; **blocks A-R1**"*).

---

## 2. What the contract covers

### 2.1 The registry facts (cited)

| Fact | Where |
| --- | --- |
| Studio application for **creating, configuring, running, and monitoring agent ecosystems** — general-purpose and with optional tooling for the Auspicion Suite | `docs/architecture-overview.md:141` |
| A **module app** on the Provident-Electron/Node foundation; Provident-Node/Provident-Electron **install parity** is required (no comparison oracle) | `docs/architecture-overview.md:141`; `Runestone/strata/L1/implementation-plan.md:61` (D-01/D-28) |
| The **ecosystem graph stage** starts from Astrographer's `provident-graph-view` | `docs/architecture-overview.md:141` |
| Tool access to **configured MCP servers, Auspicion Suite MCP, and A2A entry points** | `docs/architecture-overview.md:141`; `Runestone/strata/L1/module-map.md:14` |
| **8 panes / 1 stage**; no conversation surface | `Runestone/strata/canonical/layout.json:10-68`; `Runestone/strata/L1/module-map.md:79` (census: 44 catalog tools) |
| 11 L2 subdivisions; 7 foundation modules (`runestone-store`, `runestone-models`, `runestone-tools`, `runestone-state`, `runestone-a2a`, `runestone-runtime`, `runestone-studio`) | `Runestone/strata/L1/module-map.md:8-20, :39-47` |
| The **provider registry of record** (the suite's only provider registry) | `docs/specs/unified-design-guide.md` §4.3.7 UDG-M7; `Runestone/strata/L2/model-provider/interface.md` |
| `user-chat` is one of four entry types (`user-chat`, `jira-ticket`, `a2a-message`, `http-webhook`) and an **input on an ecosystem-graph node** | `Runestone/strata/L2/ecosystem-graph/interface.md:117, :138`; `Runestone/strata/L2/run-state/interface.md:396` |
| Package name `runestone` (distinct from the foundation's own name — GAP-39 is Astrographer's) | `Runestone/package.json:2`; `docs/defects.md:867` |
| **No `docs/` tree** in the Runestone repo (GAP-29) | `docs/defects.md:687`; `docs/pending.md:85` (D17) |

### 2.2 The suite rules that bind Runestone

Runestone is **interactive** in the app-classity registry (guide §4.1.3) and is
an **AI-bearing app** with **built-in AI tooling** (the richest in the suite —
guide §5 matrix: *"provider registry, `generate`/`stream`/`classify`"*). The
rules below bind it; **every rule ID is the guide's** and is cited, not
re-defined.

| Group | Rule IDs (guide §4) |
| --- | --- |
| The two buses, the cascade, the admin-console definition | UDG-A1..A9 |
| The two axes, the five presets, the legal grid, the document-flow criterion | UDG-L1, UDG-L2, UDG-L3, UDG-L5, UDG-L11, UDG-L12 |
| `AiLevelDenied` — one name, the ordering pin, present-and-refused | UDG-L4 |
| Ownership, home, precedence, audit | UDG-L8, UDG-L9, UDG-L10, UDG-L13, UDG-L18 |
| The approval family + shared minimum; MCP behaviour under the flag | UDG-L14, UDG-L15 |
| D4 semantics; the carve-out additions | UDG-L16, UDG-L17 |
| Model tiers, the knobs, the catalog, the override, promotion, the local default, fail-closed, authority-invariance, the vault | UDG-M1..M14 |
| No-context-chatbox; the middleman presentation layer; session close-out | UDG-C1..C14 |
| The level-change transition table; the fresh-install setup flow | UDG-X1..X5; UDG-S1..S5 |

**The three suite declarations this contract owes** (guide §3.2: *"Every AMEND
app's unit (U3–U9) MUST also declare that app's gated-tool set + review queue,
or carry an explicit, recorded exemption naming the reason"*):

1. **Document flow** (§4.2.2 Runestone row, the guide's working declaration):
   the run state a user authors and reads — **run records, work items, and
   ecosystem-graph content** (`user-chat` entries are inputs on an
   ecosystem-graph node); **route/routing decisions, model caches and
   graph-studio projections are derived and outside**.
2. **Gated-tool set + review queue** — **RUNESTONE DECLARES A REVIEW QUEUE, NOT
   AN EXEMPTION**: the **privilege-approval** queue is the second member of the
   suite's approval family (guide §4.2.5 — *"Runestone privilege-approval:
   version-snapshot revalidation at decision time"*), shipped as the bounded
   node-creation privilege (D-38: `userApprovalRequired`, `MAX_PRIVILEGE_APPROVALS`,
   an approval snapshot revalidated at decision time, stale → `ConflictError`
   `approval-stale-assembly-version`;
   `Runestone/strata/L1/implementation-plan.md:93`). Under
   `approvalRequired: true` the **gated-tool set** is the **agent-origin write
   path into Runestone's document flow** — the bounded node-creation privilege
   spawn and the assembly placement/cascade writes the shipped queue already
   stages (a pending approval spawns nothing until an explicit approve/reject).
   The **AI-bearing tool set** — the set that must declare `minLevel` and is
   bound by `AiLevelDenied` — is a wider set: **every catalog tool whose
   execution causes a `ModelProviderPort` call** (`generate` / `stream` /
   `classify`), i.e. the run/work execution tools (`runestone.work.submit`,
   `runestone.run.start` and the run-control transitions that resume execution).
   The authoring tools (`runestone.project.*`, `runestone.ecosystem.*`,
   `runestone.graph.*`, `runestone.role.*`), the read tool sets and the settings
   surfaces are **not** AI-backed. **The exact per-tool enumeration of both sets
   is a `CAT-A-R1a` deliverable** (the frozen 44-tool census is the authority,
   `strata/L1/module-map.md:79`); this contract states the criteria.
3. **Deliverable form** (UDG-C3): **run records / work items / ecosystem
   graph**.

---

## 3. Feasibility verdict

**Verdict: PROCEED — the contract is thin, additive and unblocked; two of its
five subsections are gated on host units that have not landed.**

- **Feasible now, no foundation change:** §4.1 (the catalog read), §4.2 (the
  alias mapping), §4.4 (the level / tiers / override home), §4.5 (the
  presentation rules) and §4.7 (the MCP surface) need **no** foundation change
  on either host — the module bus door, the settings surface (Node's `settings`
  capability shipped at GAP-36) and Runestone's own operator settings door all
  exist today (review §5.5 sequencing note).
- **Gated:** §4.3 (the host-injected-header credential seam) is **blocked** on
  `CAT-F-E1a` / `CAT-F-E1b` (Electron) and `CAT-F-N1` (Node); §4.6's bump is
  **unblocked** (`provident-electron@0.7.0` is published, 2026-12-24, `latest`,
  and the `module:model-catalog.projection` door is in the tarball — review
  §6 headline 1).
- **The honest cost:** `CAT-A-R1a` is **the largest app unit** of the catalog
  work — 5 code/test files, 7 strata contract files, a **118-file pin sweep**, a
  post-freeze delta and **115 regenerated documents** (review §6.3;
  `Runestone/strata/L1/reviews/freeze-record.md:50`). Nothing here reduces that.
- **One reading is priced as an open item, not hidden:** applied to Runestone's
  declared document flow, the document-flow criterion puts the **AI-bearing
  execution tool set at `full`** (§4.4.3) — a consequence of the declaration,
  flagged for `CAT-A-R1a` to confirm against the 44-tool catalog.

---

## 4. The behavior contract

**Every rule below is a MUST (or a MUST NOT), with its refusal and its
checkable form.** Where the guide already owns the rule, the rule ID is cited
and only the **Runestone binding** is stated. Where the row is Runestone's own,
it carries an `RSC-nn` register ID (§6.3).

### 4.1 The model-catalog read (UDG-M12, UDG-L18, UDG-M7)

**4.1.1 Runestone MAY read the catalog. It is the first consumer.** The suite
rule is a **MAY** (guide §5 shared-module note: *"Runestone is the first
consumer (its unit `CAT-A-R1a`), Emerald second"*). Runestone MUST NOT declare
a hard `requires.modules` edge on `model-catalog` (UDG-L18) and MUST NOT read
the catalog module's store.

- **The read shape (MUST):** the **foundation module bus** —
  `ctx.events.on('module:model-catalog.projection', fn)` on the Electron host
  (module-to-module subscription, verified `module-broker.ts:106-115`), and a
  manifest declaration `eventSubscriptions: ['module:model-catalog.projection']`
  on the Node host (closed union, payload validated/redacted,
  `event-payload-refused` — `Provident-Node/strata/L2/module-system/interface.md:59,
  65, 95`). Payload: **`{schemaVersion, revision, digest, allowed}`**, emitted
  with `quiet: true` (kept off the pane/stage re-emission).
- **`CatalogAllowed` only (MUST NOT):** the payload Runestone consumes carries
  provider ids, kinds, labels, model ids, labels, model tiers, catalog
  credential-alias **names** and `tierDefaults` — **no `endpointOrigin`, no
  `endpointAlias`, no base URL, no secret**. `CatalogEndpoints` (the
  operator-approved endpoint/origin allowlist and local-provider base URLs)
  **stays per app**, in **Runestone's own** operator record; it is never in the
  shared document (UDG-M7, UDG-M12, UDG-L17 item 3).
- **No sibling store read (MUST NOT):** the catalog module's
  `ctx.storage('catalog')` holds exactly `catalog.json` + `approval.json` and
  **no sibling ever reads it**; a sibling read refuses **`storage-unknown`**
  (`Provident-Electron/src/main/modules/storage.ts:6, 91-94`).
- **Absence degrades, never breaks (UDG-L18; MUST):** with the catalog module
  **missing or disabled**, Runestone boots, **every non-AI feature stays
  reachable on GUI and MCP**, Runestone's own per-app operator mapping applies,
  and a tier with no per-app mapping refuses
  **`ModelTierUnavailable {reason:'no-provider-configured'}`**. Absence is
  **not** a refusal. The operator's disable is a recorded act on the host
  (Electron's module census row; Node's `provident-module-state.json` operator
  overlay). A fresh install with **no catalog import** runs
  (`ai-disabled` + `approvalRequired: false` — UDG-L12).
- **Runestone's provider registry stays Runestone's own (UDG-M7; MUST):** the
  catalog sits **beside** the registry and **never replaces it**.
  Runestone's `ModelSelection {providerId, modelId, credentialAliasId?}`, the
  provider kinds `openai-compatible | anthropic | ollama | fake-deterministic`,
  the operator settings door (`ProviderOperatorSettingsDoor`), the
  operator-approved endpoints, the DNS pin and **credential aliases only** are
  **cited from `Runestone/strata/L2/model-provider/interface.md`** — never
  restated here (guide §4.3.7).
- **The catalog's own writes are not Runestone's:** the catalog import/approval
  decision, the catalog bundle and the vault seal/clear are **operator-origin
  acts on the catalog module's / host's own surfaces** (UDG-L17), never on
  Runestone's.

**Refusals:** `storage-unknown`; `ModelTierUnavailable`
(`no-provider-configured`); `event-payload-refused` (Node, a malformed
projection payload); `admin-*` for any catalog write.
**Checkable:** manifest sweep finds no `requires.modules` entry naming
`model-catalog`; the subscription parses the payload as `CatalogAllowed` and a
field sweep finds no endpoint/secret field; a sibling `ctx.storage('catalog')`
read refuses `storage-unknown`; with the module disabled, boot succeeds and the
non-AI tool sweep passes on both surfaces; a tier with no per-app mapping
refuses `no-provider-configured`.

### 4.2 The catalog credential alias mapping — unit `CAT-A-R1a` (UDG-M14)

**4.2.1 One admitted grammar; Runestone maps its own spelling.**
Runestone's registry keeps **its own** alias ids —
`Runestone/tests/mp/helpers.ts:364` (`vault:mp-anthropic`), `:395`
(`vault:mp-openai`), carried as `credentialAliasId` at
`Runestone/strata/L2/model-provider/interface.md:109, :133`. **Those ids are not
admissible catalog aliases.** The admitted grammar is
**`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`**, length **3..48**, and an alias MUST NOT
contain `constructor`, `prototype` or `__` as a substring (UDG-M14;
review §5.1.3). `vault:mp-anthropic` carries a `:` and is therefore not a
catalog alias — **the app maps its own alias id to a catalog alias app-side**
(review §5.1.3: *"the app keeps its own spelling in its registry and maps it to
a catalog alias"*).

**4.2.2 One spelling per host; the credential alias map carries the
difference (MUST, cited).** Every catalog alias maps to **exactly one** host
key, through an **injective**, operator-owned **credential alias map** stored
in a host-owned operator record beside the provider-credential vault
(0700/0600), written by the same admin-gated act that seals the value:

| Host | Vault key spelling | Host refusal for an out-of-grammar alias |
| --- | --- | --- |
| Provident-Electron | **`host:operator/<alias>`** (the convergent ref; the former `credential-alias:<alias>` is withdrawn after GAP-40's closure — `provident-webhost@0.1.2`/`D-12`) | `secret-ref-invalid` (the shared grammar's refusal) — Electron's current name is `credential-alias-invalid` until the twin migration (**GAP-37** / `CAT-F-E1a`); RSC-03 lists both |
| Provident-Node | `host:operator/<alias>` | `secret-ref-invalid` (reused) |

**GAP-40 is CLOSED (2026-12-29) — the mapping has converged.** Provident-Node's
**`D-12` / unit `gap-40-vault-ref-grammar`** shipped in **`provident-webhost@0.1.2`**:
one shared vault-ref grammar (`^(module|provider|host):([a-z][a-z0-9-]{0,63})/([A-Za-z0-9._-]{1,128})$`)
with the published Electron-twin migration table (the migration itself is
GAP-37's half). The catalog's **convergent alias spelling is `host:operator/<alias>`
on both hosts** (UDG-M14/UDR-52 amended); the alias map is **identity** on the
convergent grammar and is kept for legacy aliases (`Runestone/docs/decisions` n/a —
suite record: `docs/defects.md` GAP-40 RESOLVED; `docs/decisions.md`
`PROVIDENT-WEBHOST-0.1.2-PUBLICATION`).

**4.2.3 Refusal at seal/approval time, never at call time (MUST).** An alias
outside the grammar refuses **`ValidationError {field:'credentialAliasId'}`** at
catalog import/approval, and at the vault door with the host's own name
(§4.2.2's table). **No call-time refusal path exists for a malformed alias**;
a vault write is refused unless the key is in the alias namespace.

**Refusals:** `ValidationError {field:'credentialAliasId'}`;
`credential-alias-invalid`; `secret-ref-invalid`; `vault-conflict`;
`admin-*`.
**Checkable:** feed a 2-character alias, a 49-character alias, `constructor`,
`__proto__` and `vault:mp-anthropic` at import/approval/seal — each refuses;
map two catalog aliases to one host key — refused; assert no call-time alias
validation path exists.

### 4.3 Credential resolution and refusals — unit `CAT-A-R1b` (UDG-M14, UDG-M5, UDG-M6)

**4.3.1 The adapter holds no secret (MUST — a Runestone contract change).**
Runestone's shipped model-provider main half resolves the alias through the
foundation vault/auth doors and **holds the raw secret in adapter memory during
a provider call** (`Runestone/strata/L2/model-provider/interface.md:19`;
`:355`; `:452`). Under the suite contract that shape is **superseded**:

- the credential is resolved **only by the host process**, **only at egress**,
  and **only after** the operator's approved-endpoint check **and** Runestone's
  own **DNS pin**;
- it is injected into the request as a **host-set header** (the existing door
  on both hosts: Electron's service `auth: {header, scheme, secretRef}`; Node's
  host-side `secretHeaders`);
- **no module holds a value**, no value returns to a module, renderer or MCP
  caller, and **no module reaches the vault directly**; Runestone's
  `credentialAliasId` is a **name**, resolved host-side;
- **no cross-call caching** of a resolved value (rotation is total — re-sealing
  takes effect at the next egress).

**Blocked on the host units:** `CAT-F-E1a` + `CAT-F-E1b` (`../Provident-Electron`,
GAP-37 — the generic credential door, the shared root, the lock + generation
CAS) and `CAT-F-N1` (`../Provident-Node`, GAP-38 — the vault-backed
`secretResolver` composition and the bounded `host:operator/*` ownership rule).
**The DNS pin is an obligation, not a hope:** the Electron service door applies
**no** pin today (GAP-37; `CAT-F-E1a` funds it), so **Runestone's own pin check
runs before it issues the call** (UDG-M7; review §6 headline 2).

**4.3.2 One caller-visible refusal for the whole credential/vault family
(MUST — UDG-M5).** Runestone's internal causes — **`CredentialMissing`**
(`interface.md:404`: alias absent/empty, or no entry in this host's vault) and
**`CredentialInvalid`** (`:405`: door denies, decrypt fails, material malformed,
provider 401/403) — plus the host causes `vault-locked` and `vault-unavailable`
**never reach a caller**. Every one of them answers the **same** caller-visible
object, **identical on GUI and MCP**:

```
ModelTierUnavailable { tier, providerId?, modelId?, reason: 'no-provider-configured' }
```

The internal causes appear in the **host audit** and **Runestone's own logs**
only. The **reason enum is unchanged** — the four names
(`no-provider-configured`, `provider-unreachable`, `model-not-found`,
`tier-not-permitted`); it gains **no** store-outage reason (a
dismissal-with-rationale, guide §6.3.1 — anything finer is a vault-existence
oracle over MCP).

> **Open note flagged, not asserted:** under the host-injected-header seam
> Runestone's adapter no longer sees the credential, so the **provider 401/403**
> half of `CredentialInvalid` becomes a host-side classification. Which side
> classifies it after `CAT-A-R1b` is **unverified** and is listed in §7.

**4.3.3 No fallback (MUST — UDG-M5).** An unconfigured, unavailable or unknown
tier or model refuses `ModelTierUnavailable` — **never a silent cross-tier
fallback** (no downgrade, no upgrade). This matches Runestone's shipped
no-fallback rule: the closed `ClassifyRequest` **refuses `fallbackRouteKey` as
`UnknownField`**, the model-provider subdivision **never knows or applies a
fallback**, and `agent-runtime` maps only `ClassificationInvalid` /
`ProviderTimeout` / `ProviderError`
(`interface.md:65, :87`; `strata/L2/agent-runtime/interface.md:20`).
**Boundary reading (Runestone-specific, flagged in §7):** a gate's
author-declared `fallbackRouteKey` selects **another graph node** — a new
execution step with that node's own declared model — and is **not** a tier or
model substitution within one call; whether a gate fallback onto a node with a
**different** tier can breach UDG-M5 is an open question for `CAT-A-R1a`, not a
settled reading.

**4.3.4 Tier-invariance (MUST — UDG-M6).** A model tier changes **which** model
is called — never citations, validation, run outcomes or approval gates. The
**refusal set is tier-invariant**: the same failing and passing call set at
every tier yields identical refusal codes; approval gating varies only with
`approvalRequired`.

**Refusals:** `ModelTierUnavailable` (four reasons);
`ValidationError`/`UnknownField` for a credential-shaped or transport-shaped
argument (`UnknownField` field `fallbackRouteKey` in the closed
`ClassifyRequest`); `NotAuthorized`; `admin-*`; internal causes **not**
caller-visible.
**Checkable:** drive each of the four internal causes and diff the GUI and MCP
answers (byte-identical expected); grep every MCP result and log for an internal
cause name (none); assert the reason enum is the four names; unconfigure a tier
— no other tier or model resolves and zero provider requests reach the wire;
instrument a resolve — the value never enters module memory, an argument, a
result or a log; interpose an unapproved endpoint — no credential is attached.

### 4.4 The AI capability level, `approvalRequired`, `tierCeiling`, the tier mapping and the per-tool default override

**4.4.1 The home (UDG-L8, UDG-L9; MUST).** Runestone MUST declare an **AI
section** on the host's **operator settings surface**, as a new contribution
beside its existing `providers` section
(`Runestone/src/modules/runestone-models/manifest.json:8-10`):

- **Provident-Electron:** a module-contributed `capabilities.settings[]`
  section (`settings-<module>-<id>` / `settings-section-<module>-<id>`); its own
  settings refusal is **`settings-malformed`**
  (`Provident-Electron/src/shared/refusal.ts:122`).
- **Provident-Node:** an **operator-origin** settings section over the shipped
  `settings` capability (closed `CAPABILITY_KEYS` 15 → 16, host-composed
  `SettingsSectionProducer`, the agent origin closed out — **D-11 / GAP-36
  CLOSED 2026-12-28**, `Provident-Node/docs/guides/settings.md:44`); its
  refusals are the realm-runtime **`settings-frame-invalid`,
  `settings-handler-unknown`, `settings-handler-ambiguous`**.
- **One value per app instance per profile** — operator-owned, admin-gated,
  audited, per-app; not per-user, not per-deployment, not suite-wide (UDG-L8).
  **No per-user override exists and none may be added without a new decision.**
- **The record lives in a no-MCP-path store (MUST):** **no MCP tool resolves
  into it** — nor into the catalog store, the provider-credential vault, the
  credential alias map or the audit ring. The **level is not a foundation
  feature** (UDG-L9, UDG-L11).
- **Not decided here (§7):** whether the new record sits in the host operator
  storeroom or in `runestone-models`' own declared `ctx.storage('providers')`
  root. Both are no-MCP-path (guide §7.2: a module's own declared `ctx.storage`
  root **is** a no-MCP-path durable store); `CAT-A-R1a` records the choice.

**4.4.2 The vocabulary and the illegal states (UDG-L1, UDG-L2, UDG-L12).** Two
independent settings: the ordered **AI level**
(`ai-disabled` < `non-generative-only` < `support-only` < `full`) and the
boolean **`approvalRequired`**. The five dictated names are the **preset
menu** (AI Disabled · Non-Generative Only · Support Only · Approval Required =
`full` + the flag · Full = `full` without it); **all eight grid cells are
legal** — Runestone declares a gated-tool set + review queue (§2.2), so this
absolute applies to it. Refused at the settings write, never silently inert:

- an unknown level identifier · a non-boolean `approvalRequired` ·
  `approvalRequired: true` without a declared gated-tool set/review queue and
  without a recorded exemption · a per-tool `minLevel` on a tool absent from
  Runestone's declared tool catalog · a `minLevel` above `full`.
  **Refusal:** `ValidationError {field: 'aiLevel' | 'approvalRequired' | 'minLevel'}`. A
  `minLevel` **above the operator's level** is not an illegal setting — it is a
  runtime `AiLevelDenied`.
- **Fresh install (UDG-L12; MUST):** no AI settings record; the **effective
  default** is `ai-disabled` + `approvalRequired: false` until the **setup
  flow** (UDG-S1..S5) **populates** it. The flow is the only path that
  populates a non-default level; `ai-disabled` resolves and exits with **zero**
  provider-detail prompts; a permissive level proceeds to provider details (the
  four canonical provider kinds, endpoint, credential alias, tier→model
  mapping) and refuses **`SetupProviderRequired`** until a provider is
  configured or the operator accepts the refusal; re-running on a configured
  record refuses **`SetupAlreadyConfigured`**; the flow is operator-owned,
  admin-gated, audited, **GUI-only**.

**4.4.3 The document-flow declaration and `minLevel` (UDG-L3, UDG-L5,
UDG-L7).** Runestone's document flow is declared in §2.2 item 1. Applying the
criterion:

- **Outside the document flow** — route/routing decisions, model caches,
  graph-studio projections — defaults to **`support-only`**.
- **Inside the document flow** — run records, work items, ecosystem-graph
  content (including a bounded node-creation privilege spawn) — requires
  **`full`**. **Consequence, stated plainly:** Runestone's **AI-bearing
  execution tool set** (§2.2 item 2) writes run records / work items inside its
  own document flow and therefore sits at **`full`** under UDG-L3. The per-tool
  classification table is a `CAT-A-R1a` deliverable against the frozen 44-tool
  catalog; a per-tool `minLevel` **stricter** than the floor is legal, never a
  finding (UDG-L5).
- `minLevel` **narrows only, never widens** the operator's level (UDG-L10).
  Precedence: the operator's level (**the ceiling**) > per-tool `minLevel` >
  the per-call model tier (**never a level**).

**4.4.4 `AiLevelDenied` (UDG-L4; MUST).** One name, suite-wide:

```
AiLevelDenied { code:'AiLevelDenied', tool, required, configured,
                surface:'gui'|'mcp', message:'AI level below tool minimum' }
```

**Ordering (MUST):** principal/auth → **level check** → approval gating (stage
vs. commit) → argument validation → provider/store/egress; the pin is **"before
`args`"**. A call that is both level-denied and argument-invalid refuses
`AiLevelDenied` (not `ValidationError`). At a denial: **zero provider call, zero
store read, zero egress**. Identical on GUI and MCP; MCP returns it as a
**structured error result, not a throw**. The tool stays **listed in
`tools/list`** (present-and-refused; never delisted).

**4.4.5 The approval family at Runestone (UDG-L14, UDG-L15; MUST).** Runestone
is one of the four members (guide §4.2.5 — *version-snapshot revalidation at
decision time*). It inherits the whole **shared minimum**: the closed state
machine `pending → approved | rejected | stale` (all three terminal, never
reusable); the closed action vocabulary **`approve | revise | reject`**
(`retry` is **not** an action); **no self-approval**; **no authority mutation
before approve**; **expiry + a bounded queue** (a full queue refuses
`OversizeInput`, a late action on a stale item refuses `ConflictError` with
zero mutation); audit per decision; **metadata-only rendering**. Under
`approvalRequired: true` an **MCP-origin gated call answers**
**`StagedAwaitingApproval {reviewId, expiresAt, queueDepth}`** — an answer, not
a hang; the review **state** is MCP-readable per `reviewId`, the **decision** is
GUI-only. A level lowering below a pending item's tool `minLevel` makes it
`stale` in the same commit and the level write is the **barrier** (UDG-X1: the
listing is already `stale` and no provider call can begin when the write
returns); an in-flight provider call is cancelled at its own abort point with
no late emission (UDG-X2); a queued enrichment-style entry is `dropped` and
retained, never resurrected (UDG-X3).

**4.4.6 The tier vocabulary and the bounds (UDG-M1, UDG-M2, UDG-M9, UDG-M10;
MUST).** The model-tier vocabulary is **`fast` < `mid` < `heavy` < `ultra`** and
nothing else; `ultra` is a **special promotion tier above the three primary
designations** and is reached **only by a recorded per-call promotion** — never
a default, never automatic. Per-tool bounds: `tierDefault` (required; **a
tool's `tierDefault` CANNOT be `ultra`**), `tierFloor` (optional, default
`fast`), the operator's `tierCeiling` (**absent = `ultra`**). A **custom model**
is an explicit `{providerId, modelId}` and is bounded only by the operator's
approved-provider set. The user's manual shift is per-call, bounded by
`[tierFloor, tierCeiling]` **and** by the operator's approved catalog, and
available on **both surfaces** (a GUI action or an MCP argument — tiers are not
an authority control). Out-of-order bounds refuse
**`ValidationError {field:'tierCeiling'}`**; a per-call request outside the
bounds refuses **`ModelTierUnavailable {reason:'tier-not-permitted'}`**. The
suite **does not design around the heavy-vs-ultra capability difference**: no
routing, classification, evaluation or default may depend on it.

**4.4.7 The catalog's tier defaults and the gate (UDG-M12; MUST).** The
effective tier→model mapping is an **order, not a merge**:

```
effective mapping for (app, tool) =
  gate( per-app operator override  ›  catalog tierDefaults  ›  (none) )
  where gate(source) := host hosted-opt-in satisfied (UDG-M4)
                      ∧ tierFloor ≤ tier(source) ≤ tierCeiling
  (none) or a failed gate ⇒ ModelTierUnavailable {reason:'no-provider-configured'
                                                   | 'tier-not-permitted'}
```

`tierDefaults` keeps the `ultra` key (it is what a **recorded promotion**
resolves to); **no tool may default to `ultra`**. The gate applies to **both**
sources: a catalog default never resolves a **hosted** provider on a host whose
operator has not recorded the **opt-in** (UDG-M4), and an override never escapes
the ceiling. A **removed catalog id fails closed** — the next call refuses
`no-provider-configured` and the settings section surfaces it to the operator as
**`dangling`** — never a silent re-tier. **Every call record names the effective
mapping's source (`'override' | 'catalog-default' | 'tool-spec'`) plus the
catalog revision and digest.** The catalog's tier→model table is **config, not
contract** (UDG-M3): `fake-deterministic` remains the deterministic test provider
at every tier; local (`ollama`) endpoints are loopback-only.

**4.4.8 The R1 tier mapping (unit `R1`; conditional on this contract).**
Runestone's shipped routing is **per call**: `routeKey`s + closed-set gate
routing, and the classification router through `ModelProviderPort.classify`
(`Runestone/strata/L2/agent-runtime/interface.md:20`;
`Runestone/strata/L2/model-provider/interface.md:87`). The **tier mapping**
reconciles that onto the suite tier vocabulary:

- a `routeKey` is a **closed-set route label** — it is **not** a model tier, and
  mapping one onto a tier is a finding;
- `ModelProviderPort.classify` is a **decision-model call** (AI-backed, not
  generative) that selects a route key;
- each agent node's declared model config (`ModelSelection {providerId, modelId,
  credentialAliasId?}`) resolves **through the effective tier→model mapping**
  (§4.4.7), so a tier resolves to a **catalog id**, or to Runestone's own
  operator mapping when no catalog resolves (UDG-L18);
- **`ModelProviderPort.validateModelConfig`** remains the pre-run validation
  point and returns resolved effective limits without revealing credentials
  (`interface.md:82`).

**4.4.9 The per-tool default override (UDG-M13; MUST).** A **per-tool default
override** is a field of **Runestone's own per-tool operator settings record**
(the record that already holds `tierCeiling`) — **not** the catalog module's
store. It names a **catalog id** (`providerId/modelId`) — never a raw endpoint,
never a credential — and is recorded as
`{tool, tierDefaultOverride, catalogRevision, catalogDigest, at, actor, surface,
correlationId}`. **Write-time bounds check** — (i) and (ii) refuse `ValidationError {field:'tierDefaultOverride'}`; (iii) and (iv) refuse as named in their clause. The bounds: (i) the candidate is in the
approved catalog's allowed set; (ii) `tierFloor ≤ tier(candidate) ≤
tierCeiling`; (iii) `tier(candidate) ≠ 'ultra'` unless the write records a
promotion (a non-promotion override naming an `ultra` model refuses
`ModelTierUnavailable {reason:'tier-not-permitted'}`); (iv) `minLevel` and
`approvalRequired` are untouched (**`UnknownField`** for either in the same
write). An unknown or removed catalog id refuses at the write; a later removal
fails closed at the next call. The override is **operator-owned, per-app,
admin-gated, audited and GUI-only — neither settable nor readable over MCP**
(D4 carve-out, UDG-L17 item 1); every write appends one `tier-default-override`
audit-ring record; the override never changes authority; **no user-facing
override exists in v1**.

**4.4.10 The pricing sanity check (UDG-M11; SHOULD).** At **model selection** —
Runestone's operator settings surface and the in-app model picker
(`graph-studio-ui`'s config menu reads `listProviders`/`listModels` in the main
half, `interface.md:89`; the override write is a model selection too) —
Runestone SHOULD look up the selected model's quoted API price (**per 1M tokens,
input rate**), where the provider exposes one, and surface a **non-blocking
warning** when the price is out of line with the tier's expected band:
**fast < $0.50 · mid < $2.00 · heavy < $5.00 · ultra N/A**.
`ModelPricingOutOfBand {tier, model, pricePerMillion, band}` is a **warning,
never a refusal**: the selection succeeds, nothing blocks, the check is
best-effort (**no network, no quote, an unparseable quote ⇒ no warning**), it is
operator-disableable and telemetry-free (D2), **local `ollama` models are never
warned**, and a promotion to `ultra` is never band-warned.

**Refusals (§4.4):** `AiLevelDenied`; `ModelTierUnavailable`
(`no-provider-configured`, `tier-not-permitted`); `ValidationError`
(`aiLevel`/`approvalRequired`/`minLevel`/`tierCeiling`/`tierDefaultOverride`);
`UnknownField`; `ConflictError`; `OversizeInput`; `NotAuthorized`;
`SetupProviderRequired`; `SetupAlreadyConfigured`; the `admin-*` family;
`settings-malformed` (Electron) / `settings-frame-invalid` /
`settings-handler-unknown` / `settings-handler-ambiguous` (Node);
warning `ModelPricingOutOfBand`.
**Checkable:** each illegal setting refuses at the write with the record
unchanged; a fresh install reads `unconfigured` and every AI-backed tool
refuses `AiLevelDenied` under the effective default; a below-floor call with a
malformed argument refuses `AiLevelDenied` with zero provider/store/egress
counters and the tool still in `tools/list`; an out-of-order bound refuses
`ValidationError {field:'tierCeiling'}`; an absent `tierCeiling` resolves to
`ultra`; a catalog default outside the bounds or without the host opt-in never
resolves; an out-of-catalog / out-of-bounds / non-promotion-`ultra` /
`minLevel`-touching override refuses; the call record carries the source +
revision + digest; an MCP sweep finds no tool that reads or writes the level,
the flag, the ceiling, the mapping, the override, the audit view or the debug
view; a level write returns with every affected pending item already `stale`.

### 4.5 The presentation and interaction rules (UDG-C1..C5, UDG-C8..C14)

**4.5.1 The three predicates (MUST).**

- **P-1 (UDG-C1).** No Runestone **primary AI interaction surface** may contain
  a free-text input whose submission carries **no named target**; every user AI
  input attaches to a **contextual action with an identified object**. Runestone
  satisfies this structurally: **all four entry types** are inputs on an
  **ecosystem-graph node** (`strata/L2/ecosystem-graph/interface.md:117, :138`),
  a `user-chat` turn is a **bounded prompt** on that node
  (`MAX_PROMPT_CHARS`; `strata/L2/run-state/interface.md:396`), and a work item
  is addressed by `entryNodeId`/`workItemId`. **There is no conversation
  surface** (`strata/canonical/layout.json`; 8 panes / 1 stage).
- **P-2 (UDG-C2).** AI output and AI requests for user information render as
  **pane/stage output** — a node id the app's layout declares — authored via
  `ctx.render.pane(id).author(forest)` / `ctx.render.stage(pageId).author(forest)`
  and announced by `pane-rendered`/`stage-rendered`; **never an appended
  artifact mutation**. Refusals: `pane-zone-undeclared`;
  `template-stage-not-a-page`.
- **P-3 (UDG-C3).** Runestone's **deliverable form** is **run records / work
  items / ecosystem graph** — declared here, as UDG-C3 requires.

**4.5.2 No carve-out (UDG-C5; MUST).** The carve-out list is **closed**
(Familiar — TBD; Mystery — parked). **Runestone holds no carve-out**: its
`user-chat` entry type is a **named target** on an ecosystem-graph node, not a
chatbox UI, and its layout declares no conversation surface.

**4.5.3 The middleman presentation layer applies (UDG-C8..C14; MUST).**
Runestone is an AI-bearing app, so the suite's standard UI in place of a chat log
is mandatory:

- **Default non-exposure (UDG-C8):** by default the user is **not** given direct
  view access to the conversation log, the primary model's output or
  reasoning; a **debug view** exists only as an **operator-gated, GUI-only,
  audited** affordance **off by default**, recorded in the audit ring
  (`debug-view` toggle record), **never settable through MCP**.
- **The middleman (UDG-C9):** reads the main model's output, reasoning and
  actions and writes (a) a **per-session mini-wiki** and (b) the **running
  summary**. It **defaults to the `fast` model tier** (`tierDefault: fast`,
  shiftable within the tier bounds), is a **catalog reader** whose `fast` default
  may come from `tierDefaults.fast` **gated by the host's recorded opt-in**, and
  its **own** writes are session/derived state — a **`support-only`**
  classification, never `full`. It **runs at the floor of the tools it
  presents** and adds no extra level requirement of its own; **for Runestone
  that floor is the AI-bearing execution tool set's floor** (§4.4.3 — `full`
  under the declared document flow). It never changes authority.
- **The mini-wiki (UDG-C10):** per-session, **local** (D2), referenceable by the
  main model or sub-agents through Runestone's store and its agent tools, and
  **not** Runestone's document flow.
- **The running summary (UDG-C11):** the **presentation layer** — current state,
  assumptions, open questions, goals/TODOs — **interactable by the user**
  (answer an open question, correct an assumption, edit a TODO), the
  interactions visible to the middleman and the main model. It renders as
  **pane/stage output** into a node Runestone's layout declares; each item is a
  **contextual action** (a named target). An interaction without a named target
  refuses `ValidationError`.
- **No AI-only surface (UDG-C12):** when no AI-backed tool is running (any level
  below `support-only`, or no provider configured), the middleman has nothing to
  present and **Runestone stays usable**: the presentation layer degrades to the
  **last committed summary** (read-only) or to **pre-authored panes**; the
  stored summary and mini-wiki stay readable; **no screen is blank because AI is
  off**. Runestone's 8 panes are non-AI surfaces at every level (D4 narrowed for
  AI features and never for the rest — UDG-L16).
- **Session close-out (UDG-C13) and archival guardrails (UDG-C14):** at
  **session wrap** — a dedicated gesture that is **not** closing the app — the
  mini-wiki follows one of three user-configurable modes: **immediate wipe**
  (default), **managed close-out** (commit only the user-presented and
  uncorrected items + their backing records as main project facts — a
  `support-only` fact-store write, gated by `approvalRequired` when the flag is
  on, with provenance), or **archival** (the wiki stays alive under a
  configurable total-size guardrail, default policy **prompt-for-cleanup**;
  archived entries carry dates, are listed and user-deletable, and a discard is
  recorded).

**4.5.4 Theming boundary (UDG-C7; MUST NOT).** This contract authorizes **no**
palette or theme-token mandate: theme tokens stay app-scoped and validated
(`render-style-refused`, `view-theme-refused`), and the 11-token
`BRAND-BANNER-THEMING` palette is the LinkedIn banner asset contract, **not**
in-app chrome.

**Refusals:** `ValidationError {field:'anchor'}` (an interaction with no named
target); `pane-zone-undeclared`; `template-stage-not-a-page`;
`render-style-refused`; `view-theme-refused`; `AiLevelDenied`;
`ModelTierUnavailable`; `ValidationError` for an invalid close-out mode or
guardrail configuration; the `admin-*` family; absence of any MCP tool for the
debug view.
**Checkable:** enumerate Runestone's authored forests for a text-input node
whose action carries no target prop (none); assert the layout census is
**8 panes / 1 stage** with no chat-log node; assert the running summary carries
the four item kinds and a user interaction on an item is recorded and readable;
assert no default surface renders the conversation log, the primary model
output or reasoning; an MCP tool sweep finds no debug-view tool and no MCP tool
for a close-out mode; at `ai-disabled`/`non-generative-only`/provider-removed,
every pane works and the last summary is readable; the wrap gesture is distinct
from app exit.

### 4.6 The host/foundation pin (UDG-M7; unit `CAT-A-R1a`)

**4.6.1 The suite pin (MUST).** The catalog read and the credential seam require
the 0.7 foundation line:

- **`provident-electron ^0.7.0`** — published **2026-12-24** (`latest`); the
  module-to-module subscription door the catalog projection rides ships in the
  published tarball (D-375) — review §6 headline 1. The **module-manifest
  `requires.app` window is comparison-only** (a caret never activates,
  `Provident-Electron/docs/guides/modules.md:54-56`) — spell it **`>=0.7.0`**.
- **`provident-webhost ^0.1.2`** — the Node host publication
  (`PROVIDENT-WEBHOST-0.1.2-PUBLICATION`; `strata/L2/**` authority unchanged;
  parity target `provident-electron@0.7.0`; guide §7.5).

**4.6.2 Runestone's current pin and the bump it owes (MUST).** The frozen corpus
pins the 0.5 line: `foundation.host = "provident-electron"`,
`hostRange = "^0.5.0"` (`Runestone/strata/canonical/contracts.json:12-13`);
D-01 records `provident-electron ^0.5.0` with `provident-node ^0.1.0` as the
required install-parity host (`strata/L1/implementation-plan.md:61, :123`). The
**bump is a Runestone unit inside `CAT-A-R1a`** and is priced honestly:

- a **118-file pin sweep** (review §6.3);
- a **post-freeze delta** — the corpus is FROZEN (approved 2026-12-22) and
  post-freeze change is delta-only under the contract-change gate
  (`strata/README.md:18`; `freeze-record.md:30`);
- **115 generated documents** regenerated (`docs-generate`; the count at pass 19
  — `freeze-record.md:50`) with the generated views and the generated TS
  constants matching canonical JSON;
- **`docs-lint --freeze` exit 0** with 0 errors and 0 pending markers.

**4.6.3 The DNS pin stays an obligation.** Under the host-injected-header seam
the app's own **pin check runs before it issues the call** (UDG-M7; GAP-37,
`CAT-F-E1a`); it is not delegated to the foundation until the foundation
applies one.

**Refusals:** the foundation's own (module admissibility, `dependency-unsatisfied`
is **not** accepted for the catalog — UDG-L18); `docs-lint --freeze` non-zero;
`docs-generate --check` stale.
**Checkable:** a corpus-wide grep for a live `0.5.0` pin returns 0;
`docs-generate --check` clean; `docs-lint --freeze` 0 errors / 0 pending
markers; the generated constants deep-equal canonical JSON; the manifest window
reads `>=0.7.0`.

### 4.7 The MCP surface (PROVISIONAL — `MCP-SURFACE-DEFERRED`)

**4.7.1 Provisional (MUST be read as such).** The exact Runestone MCP tool set is
**not locked at the architecture level** (`docs/decisions.md:29`). Runestone's
own census is **44 catalog tools** (`strata/L1/module-map.md:79`), registered per
module namespace (`runestone.work.list`, `runestone.run.start`,
`runestone.ecosystem.*`, …) through the **shared authorized registration**
wrapper (`registerAuthorizedTool`, D-20 — `module-map.md:43-47, :51`); UI and MCP
enter the same wrapper. **No `FS-n` row in §6 depends on the final tool list.**

**4.7.2 What the MCP surface MUST NOT carry (UDG-L17; MUST).** No Runestone MCP
tool reads or writes: the **AI level**, `approvalRequired`, the per-tool
**`tierCeiling`**, the **tier→model mapping** (including the **per-tool default
override**), the operator **audit view**, the **debug view**, the **credential
alias map**, an alias's **seal state**, the **provider-credential vault's
configuration** (or the store's own credential reference), the operator-approved
**endpoint/origin allowlist** or **local-provider base URLs**, or the **catalog
bundle**. No MCP tool imports, approves, edits or seals a catalog. The provider
registry stays **read-only** through `ModelProviderPort` (`listProviders` /
`listModels`); there is **no catalog tool for a registry write**
(`interface.md:89`). The catalog's **allowed** content is the catalog module's
own read-only `publicTools` alias — **not** a Runestone tool.

**4.7.3 Present-and-refused (MUST).** At a level below a tool's `minLevel` the
tool **stays listed in `tools/list`** and refuses **`AiLevelDenied`** as a
**structured error result, not a throw** — identical code, identical field set,
identical ordering on GUI and MCP (UDG-L4). An MCP-origin gated call under
`approvalRequired: true` answers **`StagedAwaitingApproval {reviewId, expiresAt,
queueDepth}`**; the review **state** is MCP-readable per `reviewId`, the
**decision** is GUI-only (UDG-L15).

**4.7.4 Parity (MUST).** D4 is **narrowed for AI features and never for the
rest** (UDG-L16): at `ai-disabled` no **AI-backed** Runestone tool is reachable
on either surface; at `non-generative-only` no **generative AI-backed** tool is
reachable while embedding/decision tooling (e.g. `classify`) stays reachable on
both; **in both cases every non-AI Runestone tool stays reachable on both
surfaces**.

**Checkable:** a tool-catalog sweep over Runestone's 44 tools finds no tool for
any carved-out datum; every UI surface has an MCP counterpart or a recorded
carve-out; a below-floor call refuses `AiLevelDenied` and the tool is still
listed; the shared wrapper rejects an unwrapped `ctx.tool` registration.

---

## 5. Integration contract

| Edge | Contract |
| --- | --- |
| **model-catalog → Runestone** | **In-app** — the **foundation module bus**, `module:model-catalog.projection` (Electron `ctx.events.on`; Node `eventSubscriptions`), payload `{schemaVersion, revision, digest, allowed}`, `quiet: true`. **Not** Augur, **not** a store read. |
| **Runestone → model-catalog** | **None.** The read is one-way and read-only; the catalog's import/approval is the operator's act on the module's own section. |
| **Host → Runestone** | The host resolves the credential **at egress** into a host-set header; the provider-credential vault and the credential alias map are host-owned; the operator settings surface is the home of the AI section. |
| **Runestone → suite apps** | **Augur** — inter-app channels use the suite grammar `<app>.<module>.<event>` / `<app>.host.<event>` / `connector.<id>.<event>` (UDG-A3); the module bus MUST NOT be used as an inter-app transport. **Runestone requires no Augur for core local function** (UDG-A4, D2). |
| **Runestone ↔ A2A peers** | Same-instance routing plus **allowlisted remote** entry points (`strata/L1/module-map.md:16`); the remote-peer allowlist is an operator settings exception, never MCP-mutable. |
| **Runestone ↔ Astrographer** | The ecosystem-graph stage starts from Astrographer's `provident-graph-view` (`docs/architecture-overview.md:141`); a view/data dependency, not an AI dependency. |
| **Runestone ↔ Emerald / suite MCP** | Tool access to **Auspicion Suite MCP catalog entries** (`strata/L1/module-map.md:14`), permission-scoped by `tool-registry`. |

**In-app module-to-module messaging is `ctx.events` over `BrokerEvent`; `ctx.call`
never leaves its module** (UDG-A2). "Cascade" names only the three foundation
primitives — the store's `addConstraint` guard+repair, the broker's
`ConstraintDeclaration` `after` XOR `transform` ordering graph, and the
`reentrant-call` boundary — and is bounded to **one dependent commit per
operator-visible act** (UDG-A5, UDG-A6).

---

## 6. Fail-state table = the Property register (`GW-PBT-PRESET`)

This §6 is Runestone's section of the suite's Property register. **Two rules
govern it:** no row duplicates an existing `FS-n` from a per-tool contract (a
reused refusal cites the owning contract, §6.1), and no guide `UDR-nn` is
renumbered or re-defined here. Rows cited from the guide's register
(UDR-01..UDR-64) appear in §6.2 as a **binding map**; the **net-new Runestone
rows are `RSC-01..RSC-11`** (§6.3), following the guide's own instruction
(§6.4: *"Each per-app amendment (U3–U9) adds the `AiLevelDenied` row and any
app-specific row to that app's own §6"*).

### 6.1 Refusal and warning names (reused, cited — none redefined)

| Name | Status | Owner |
| --- | --- | --- |
| `AiLevelDenied` | suite canonical (guide §4.2.4) | the guide |
| `ModelTierUnavailable` | suite canonical, four reasons (guide §4.3.5) | the guide |
| `ModelPricingOutOfBand` | **warning, not a refusal** (guide §4.3.3) | the guide |
| `StagedAwaitingApproval` | suite canonical (guide §4.2.6) | the guide |
| `SetupProviderRequired`, `SetupAlreadyConfigured` | suite canonical (guide §4.6) | the guide |
| `ValidationError`, `UnknownField`, `ConflictError`, `OversizeInput`, `NotAuthorized` | reused canonical suite names | the suite |
| `admin-origin-required`, `admin-forbidden`, `admin-auth-required`, `admin-required`, `re-auth-required` | reused Provident-Node `shared-contracts` (`admin-*`) | the host |
| `settings-malformed` | reused Provident-Electron (`refusal.ts:122`) | Electron, Runestone's AI settings section |
| `settings-frame-invalid`, `settings-handler-unknown`, `settings-handler-ambiguous` | reused Provident-Node / realm-runtime | Node, Runestone's AI settings section |
| `storage-unknown` | reused Provident-Electron module storage | a sibling read of `ctx.storage('catalog')` |
| `pane-zone-undeclared`, `template-stage-not-a-page`, `render-style-refused`, `view-theme-refused` | reused foundation names | the render pipeline |
| `reentrant-call` | reused foundation/storeroom name | the store |
| `CredentialMissing` (`interface.md:404`), `CredentialInvalid` (`:405`) | **internal cause — NOT caller-visible** | Runestone `model-provider`; caller-visible form is `ModelTierUnavailable {reason:'no-provider-configured'}` |
| `vault-locked`, `vault-unavailable` | **internal cause — NOT caller-visible** | the host vault; same caller-visible form |
| `vault-conflict` | host-level, retryable, **never caller-visible** | the host vault |
| `credential-alias-invalid` (Electron) / `secret-ref-invalid` (Node) | host-only | the host vault door |
| `event-payload-refused` | reused Provident-Node | a malformed projection payload |
| `approval-stale-assembly-version` → `ConflictError` | Runestone's own (D-38) | the privilege-approval queue (a stale snapshot at decision time) |
| `fallbackRouteKey` → `UnknownField` | Runestone's own (closed `ClassifyRequest`) | `model-provider` (`interface.md:65`) |

### 6.2 Cited suite register rows that bind Runestone

Cited from `docs/specs/unified-design-guide.md` §6.2 — **the claim, the
violation-attempt hint, the provenance and the checkable-status live there**;
this table records only the binding and the Runestone home. Every row below
applies to Runestone; the unit named is the Runestone unit that owns the check.

| Register row | Tag | What it binds at Runestone | Runestone home |
| --- | --- | --- | --- |
| **UDR-01** | IM | The AI level, `approvalRequired`, `tierCeiling` and the tier→model mapping are read **only** from operator-maintained settings — never from tool arguments, tokens, renderer state or an MCP body | `CAT-A-R1a` |
| **UDR-02** | IM | Lockout is monotone: reachable(L) ⊆ reachable(L+1); a per-tool `minLevel` narrows only | `CAT-A-R1a` |
| **UDR-03** | IM | At `ai-disabled` no AI-backed Runestone tool is reachable on either surface; at `non-generative-only` no generative one (embedding/decision — `classify` — stays); non-AI tools stay reachable on both | `CAT-A-R1a` |
| **UDR-04** | IM | `AiLevelDenied` — one name, before `args`, present-and-refused, zero provider/store/egress | `CAT-A-R1a` |
| **UDR-06** | IM | No authority mutation before a human approve; no self-approval; the staging answer shape | privilege-approval queue (`CAT-A-R1a`) |
| **UDR-07** | SM | The closed review state machine `pending → approved \| rejected \| stale`, terminal states never reusable, `ConflictError` + zero mutation | privilege-approval queue (`CAT-A-R1a`) |
| **UDR-10** | IM | The level, the flag, the ceiling, the mapping and the audit view are **GUI-only** over MCP; every change audited | `CAT-A-R1a` |
| **UDR-13** | IM | The refusal set is **tier-invariant** | `R1` |
| **UDR-14** | IM | `ModelTierUnavailable`; **no silent cross-tier fallback**; the catalog clause on the gate | `CAT-A-R1a` / `R1` |
| **UDR-15** | IM | Provider credentials and endpoints are operator-admin-only, never MCP-reachable; no raw credential in arguments/results/logs/artifacts | `CAT-A-R1a` |
| **UDR-17** | IM | No-context-chatbox: the request-shape predicate, the pane/stage render, the deliverable form | `CAT-A-R1a` |
| **UDR-20** | IM | The document-flow criterion → `support-only` vs `full`; the per-app declaration is §2.2 item 1 | `CAT-A-R1a` |
| **UDR-21** | IM | A fresh install has no AI settings record; the effective default is `ai-disabled` + `approvalRequired: false` | `CAT-A-R1a` |
| **UDR-22** | TP (process) | The corpus process bound: Runestone's corpus is **delta-only** and its alignment is a dated record, not a runtime test | the Runestone corpus (`strata/**`) |
| **UDR-23..UDR-27** | SM/IM | The fresh-install setup flow: it **populates** the record; `ai-disabled` resolves and exits with zero provider prompts; a permissive level requests provider details (`SetupProviderRequired`); the flow is GUI-only and audited; `SetupAlreadyConfigured` on a re-run | `CAT-A-R1a` |
| **UDR-28** | IM | Local-by-default; **above `fast` the operator must opt in to a hosted provider**; a catalog default is gated identically | `CAT-A-R1a` / `R1` |
| **UDR-29** | IM/SM | `ultra` is a recorded per-call **promotion** bounded by the ceiling; never automatic; no router/classifier distinguishes heavy from ultra | `R1` |
| **UDR-30** | IM | The non-blocking pricing warning at model selection (`ModelPricingOutOfBand`), best-effort, disableable, ultra N/A, local never warned | `CAT-A-R1a` |
| **UDR-31..UDR-37** | IM/SM/TP | The middleman, the mini-wiki, the running summary, the no-AI-only-surface degradation, the three close-out modes and the archival guardrails | `CAT-A-R1a` (presentation declaration) |
| **UDR-39** | IM | The **catalog bundle** and every endpoint/allowlist/base-URL datum is carve-out; an import never widens the receiving host's allowlist without the operator's act | `CAT-A-R1a` |
| **UDR-40** | IM | Precedence is an order with the gate on both sources | `CAT-A-R1a` |
| **UDR-41** | IM | `tierDefaults` keeps `ultra`; **no tool's `tierDefault` may be `ultra`**; a non-promotion `ultra` override/import refuses `tier-not-permitted` | `CAT-A-R1a` |
| **UDR-42** | IM | The per-tool default override is operator-owned, per-app, audited, **GUI-only** | `CAT-A-R1a` |
| **UDR-43** | IM | The override names a **catalog id** and is bounds-checked at write time | `CAT-A-R1a` |
| **UDR-44** | IM | The call record names the effective mapping's source + the catalog revision and digest | `CAT-A-R1a` |
| **UDR-45** | TP | No credential on this host ⇒ `no-provider-configured`, zero wire requests, no other tier/model | `CAT-A-R1a` |
| **UDR-46** | IM | **One** caller-visible refusal for the whole credential/vault family, identical on GUI and MCP; internal causes never caller-visible | `CAT-A-R1b` |
| **UDR-52** | IM | One alias grammar, one host key per alias, an injective operator-owned map, refusal at **import/approval/seal, never at call time** | `CAT-A-R1a` (app-side mapping) + the host (`CAT-F-E1a`/`CAT-F-N1`) |
| **UDR-57** | TP | The credential is resolved **only by the host, at egress**, after the approved-endpoint check, and injected as a header; no module holds a value | `CAT-A-R1b` |
| **UDR-64** | IM | A missing or disabled catalog never fails boot and never makes a non-AI feature unreachable; no hard `requires.modules` edge; a fresh install with no import runs | `CAT-A-R1a` |

### 6.3 Runestone net-new register rows (`RSC-01..RSC-11`)

New rows only; each **cites** the guide row it particularises and duplicates
none. `intent/parked` is the honest status of every row: **no test anywhere in
the suite owns a Runestone suite-contract row** (the corpus's own tests — e.g.
`Runestone/tests/assemblies.test.ts` — own the shipped behaviour, not this
contract).

| ID | Tag | Fail-state / refusal | The always-true claim | Violation-attempt hint | Provenance | Checkable-status | Home | Cites |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **RSC-01** | IM | `storage-unknown`; `event-payload-refused` | Runestone reads the model catalog **only** as a `module:model-catalog.projection` bus subscription carrying `{schemaVersion, revision, digest, allowed}`; the payload it consumes carries no endpoint origin, endpoint alias, base URL or secret; Runestone never reads the catalog module's `ctx.storage('catalog')` | Subscribe; schema-sweep the payload for endpoint/secret fields; attempt a sibling `ctx.storage('catalog')` read → `storage-unknown`; feed a malformed payload on Node → `event-payload-refused` | guide UDG-M12/M7; review §5.1.2; `Provident-Electron/src/main/modules/storage.ts:6, 91-94` | `intent/parked` | `../Runestone` — `CAT-A-R1a` | UDR-38, UDR-47 |
| **RSC-02** | IM | **none** (absence is not a refusal); `ModelTierUnavailable {reason:'no-provider-configured'}` | Runestone declares **no** `requires.modules` edge on `model-catalog`; with the module absent or disabled, boot succeeds, every non-AI feature stays reachable on both surfaces, Runestone's own per-app operator mapping applies, and a tier with no per-app mapping refuses `no-provider-configured` | Manifest sweep for a hard edge; disable the module and boot; sweep the non-AI tools on GUI and MCP; configure no per-app mapping → refusal reason; run a fresh install with no import | guide UDG-L18; review §5.1.12; `docs/defects.md` GAP-37/38 scope note | `intent/parked` | `../Runestone` — `CAT-A-R1a` | UDR-64 |
| **RSC-03** | IM | `ValidationError {field:'credentialAliasId'}`; `credential-alias-invalid` / `secret-ref-invalid` | Runestone's own alias ids (`vault:mp-anthropic`, `vault:mp-openai`) are **not** admissible catalog aliases; the app maps each to a catalog alias **app-side**, through the injective operator-owned credential alias map, and an out-of-grammar or colliding alias refuses at **import / approval / seal** time — never at call time | Feed `vault:mp-anthropic`, `constructor`, `__proto__`, a 2-char and a 49-char alias at import/approval/seal; map two catalog aliases to one host key; assert no call-time alias validation path exists | guide UDG-M14; review §5.1.3; `Runestone/tests/mp/helpers.ts:364, 395`; **GAP-40** (`docs/defects.md:875`) | `intent/parked` | `../Runestone` — `CAT-A-R1a` | UDR-52 |
| **RSC-04** | IM | `ModelTierUnavailable {reason:'no-provider-configured'}` | After `CAT-A-R1b`, Runestone's model-provider main half **holds no credential value**: the alias is a name the host resolves at egress after the approved-endpoint check and Runestone's own DNS pin, injected as a host-set header; no value returns to a module, renderer or MCP caller; the shipped adapter-memory resolve (`interface.md:19, :355, :452`) is superseded | Instrument a resolve; grep module memory, arguments, results and logs for the value; interpose an unapproved endpoint and assert no credential is attached; attempt a module-originated direct vault read | guide UDG-M14; review §5.1.7; `Runestone/strata/L2/model-provider/interface.md:19, :355, :452` | `intent/parked` — **blocked** on `CAT-F-E1a` / `CAT-F-E1b` / `CAT-F-N1` | `../Runestone` — `CAT-A-R1b` | UDR-57 |
| **RSC-05** | IM | `ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}` | Runestone's `CredentialMissing` / `CredentialInvalid` and the host's `vault-locked` / `vault-unavailable` never reach a caller; every cause answers the **byte-identical** object on GUI and MCP; the reason enum stays the four names | Drive each of the four causes and diff the GUI and MCP answers; grep every MCP result and log for an internal cause name (none); assert the four-name enum | guide UDG-M5; review §5.1.7; `Runestone/strata/L2/model-provider/interface.md:404-405` | `intent/parked` | `../Runestone` — `CAT-A-R1b` (app boundary) | UDR-46 |
| **RSC-06** | IM | `ModelTierUnavailable`; `UnknownField` field `fallbackRouteKey` | No Runestone call silently resolves to another tier or model; a gate's author-declared `fallbackRouteKey` selects **another graph node** — a new execution step with that node's own declared model — and never substitutes a model or a tier within one call; `fallbackRouteKey` inside the closed `ClassifyRequest` stays refused `UnknownField` | Unconfigure the resolved tier → `no-provider-configured` with zero wire requests and no other tier/model resolved; carry `fallbackRouteKey` in a `ClassifyRequest` → `UnknownField`; author a gate fallback and assert the call record names the *target node's* own resolved model and tier source | guide UDG-M5; `interface.md:65, :87`; `strata/L2/agent-runtime/interface.md:20`; review §5.1.6 | `intent/parked` | `../Runestone` — `CAT-A-R1a` / `R1` | UDR-14 |
| **RSC-07** | IM | `ValidationError {field:'aiLevel' \| 'approvalRequired' \| 'minLevel' \| 'tierCeiling' \| 'tierDefaultOverride'}`; `admin-*`; absent MCP tool | Runestone's AI level, `approvalRequired`, per-tool `tierCeiling`, tier→model mapping (incl. the per-tool default override) and the audit/debug views live on the operator settings surface (Electron `capabilities.settings[]`; Node the `settings` capability, operator-origin) in a **no-MCP-path** store; **no Runestone MCP tool resolves into them**; every change appends one redacted audit-ring record; an illegal setting refuses at the write and leaves the record unchanged | Attempt each read and write over MCP (absent / `admin-*`); attempt each illegal setting (unknown level, non-boolean flag, `approvalRequired: true` without a gated-tool set, an unknown tool's `minLevel`, a `minLevel` above `full`) → named-field `ValidationError`, record unchanged; assert one audit record per change; grep the 44-tool catalog for a settings tool | guide UDG-L8/L9/L13/L16, UDG-M13; review §5.1.5; `Runestone/src/modules/runestone-models/manifest.json:8-10` | `intent/parked` | `../Runestone` — `CAT-A-R1a` | UDR-01, UDR-10, UDR-42, UDR-43 |
| **RSC-08** | IM | — (tier-invariance of the refusal set) | At every model tier the same failing and passing call set yields **identical refusal codes**; a tier changes which model is called — never validation, run outcomes or approval gates; approval gating varies only with `approvalRequired` | Run the same failing + passing call set at every configured tier (or over `fake-deterministic`); assert identical refusal codes; toggle `approvalRequired` and assert only gating changes | guide UDG-M6; `strata/L2/model-provider/interface.md:459` (invariant 9 — `fake-deterministic` is the deterministic test provider/classifier) | `intent/parked` | `../Runestone` — `R1` | UDR-13 |
| **RSC-09** | IM/TP | `docs-lint --freeze` non-zero; `docs-generate --check` stale | After `CAT-A-R1a` the corpus names the 0.7 foundation line (`provident-electron ^0.7.0`; the module-manifest `requires.app` window spelled `>=0.7.0`, **comparison-only**) and the Node host line (`provident-webhost ^0.1.2`) with **no live `0.5.0` pin**; the change is a **post-freeze delta**, the 115 generated documents are regenerated, and `docs-lint --freeze` exits 0 with 0 pending markers | Corpus-wide grep for a live `0.5.0` pin; run `docs-generate --check`; run `docs-lint --freeze`; deep-compare the generated constants to canonical JSON; assert the manifest window reads `>=0.7.0` | `strata/canonical/contracts.json:12-13`; `strata/L1/implementation-plan.md:61, :123`; `strata/README.md:18`; `freeze-record.md:50`; review §6 headline 1; `docs/HANDOFF.md:253-254` | `intent/parked` | `../Runestone` — `CAT-A-R1a` | UDR-22 (process) |
| **RSC-10** | IM | `ValidationError {field:'anchor'}`; `pane-zone-undeclared`; `template-stage-not-a-page` | Runestone holds **no no-context-chatbox carve-out**: it declares **8 panes and 1 stage** and **no conversation surface**; all four entry types are node-attached inputs (a `user-chat` turn is a bounded prompt on an ecosystem-graph node — a **named target**); every AI output renders as pane/stage output into a node the layout declares; the **deliverable form** is run records / work items / ecosystem graph; **no AI-only surface** exists at `ai-disabled` | Enumerate the authored forests for a text-input node whose action carries no target prop (none); assert the layout census is 8 panes / 1 stage with no chat-log node; submit a work item with no `entryNodeId` → refused; at `ai-disabled` assert every pane works and the last summary is readable | guide UDG-C1/C2/C3/C5/C12; `strata/canonical/layout.json:10-68`; `strata/L1/module-map.md:79`; `strata/L2/ecosystem-graph/interface.md:117, :138`; `strata/L2/run-state/interface.md:396` | `intent/parked` | `../Runestone` — `CAT-A-R1a` (declaration) + `R1` | UDR-17 |
| **RSC-11** | IM | `AiLevelDenied` | A Runestone tool called below its declared `minLevel` refuses `AiLevelDenied {code, tool, required, configured, surface, message}` **identically on GUI and MCP**, **before argument validation** ("before `args`"), with **zero provider call, zero store read, zero egress**; a call that is both level-denied and argument-invalid refuses `AiLevelDenied`; the tool **stays listed in `tools/list`** (present-and-refused) | Call a below-floor Runestone tool with a malformed argument and assert `AiLevelDenied`, not `ValidationError`; assert the tool is still in `tools/list`; assert provider/store/egress counters are zero; assert the MCP error is a structured result, not a throw | guide UDG-L4; `strata/L1/module-map.md:51` (the shared authorized wrapper, D-20); `strata/L2/mcp-contract/interface.md` | `intent/parked` | `../Runestone` — `CAT-A-R1a` | UDR-04 |

### 6.4 Register notes

- **No `FS-n` duplication, no `UDR-nn` renumbering.** Reused refusals cite their
  owner (§6.1); the guide's rows keep their IDs and their ownership (§6.2 is a
  binding map, not a second definition). Where the two word a rule differently,
  `UNIFIED-DESIGN-GUIDE-001` governs and this contract is corrected in the same
  pass.
- **Honest status.** All 11 `RSC` rows are `intent/parked`: no owning test exists
  anywhere in the suite for this contract, and the code units that would own the
  checks are §7's deferred units. The corpus's own tests own shipped behaviour
  (`Runestone/tests/**`), not the suite-contract rows.
- **Gate-8 mapping is vacuous until the units land** — each row names its
  `home` unit, which is what carries the mapping.
- **Candidate-property provenance.** This contract's rows derive from the
  guide's gate-1 candidate set (ACP-01..ACP-37) and the catalog's merged set
  (CMC/CPC/M), already mapped by the guide (§6.2, §6.3.1). No candidate is left
  unmapped by this contract; the `RSC` rows **particularise** an existing row for
  Runestone and claim no new candidate.
- **Dismissals carried, not re-litigated:** the `ModelTierUnavailable`
  store-outage reason (anti-oracle); provider-tier equivalence tables; an
  in-app theme mandate; the foundation `contextmenu` primitive (GAP-33 — a
  handoff, not a suite rule; Runestone's own context-attached precedent is its
  sender work input, `docs/defects.md:827`).

---

## 7. Open items / deferred units

### 7.1 Deferred units (this contract unblocks `CAT-A-R1a`)

| Unit | Repo | What | Gate / status |
| --- | --- | --- | --- |
| **`CAT-A-R1a`** | `../Runestone` | Read the catalog projection; map the app's alias ids to catalog aliases; the **R1** tier mapping; the `foundation.hostRange` bump | **unblocked by this contract** (U9); spec → red → green; post-freeze delta + 115 generated docs + `docs-lint --freeze` |
| **`CAT-A-R1b`** | `../Runestone` | Replace the secret-returning credential door with the **host-injected-header** seam (the model-provider adapter holds no secret) | **blocked** on `CAT-F-E1a` / `CAT-F-E1b` / `CAT-F-N1` |
| **`R1`** | `../Runestone` | The tier mapping — `tierDefault`/`tierFloor`/`tierCeiling` onto `ModelSelection`; the `routeKey` / `classify` reconciliation | conditional on U9; **whether R1 folds into `CAT-A-R1a` or stays separate is open** |
| **`CAT-F-E1a`** | `../Provident-Electron` | GAP-37: `sealCredential`/`clearCredential`/`credentialSealed`; the isolated panel section; `credential-alias-invalid`; the audit act kinds; the alias-map file; **+ the DNS pin** | the only unit that reopens a foundation corpus |
| **`CAT-F-E1b`** | `../Provident-Electron` | GAP-37: `--provident-shared-root`; passphrase-arm forcing; lock + generation CAS + `vault-conflict`; the opt-in boot-env passphrase | after `CAT-F-E1a` |
| **`CAT-F-N1`** | `../Provident-Node` | GAP-38: `secretResolver` composition; the bounded `host:operator/*` ownership rule; the shared root + key file; the operator-origin panel; lock/generation | after GAP-36 (closed) |
| **`CAT-M1..M4`** | new repo `@auspicion/provident-model-catalog` | The catalog module the read depends on | serial M1 → M2 → M3 → M4 |

### 7.2 Handoff rows that touch Runestone

- **GAP-38** (`../Provident-Node`) — no vault-backed `secretResolver`
  composition, no ownership rule for a module-originated `host:operator/*`
  resolve, no lock/generation on the passphrase-file adapter
  (`docs/defects.md:859`; `docs/HANDOFF.md:215-226`). Blocks `CAT-A-R1b`'s Node
  half.
- **GAP-40** (`../Provident-Node` + twin `../Provident-Electron`) — the vault
  key/ref addressing grammar differs between the hosts; a Runestone alias
  (`vault:mp-anthropic`) is **legal on neither** (`docs/defects.md:875`). **In
  repair:** Provident-Node's working tree carries **`D-12` /
  `gap-40-vault-ref-grammar`** (`docs/next-steps.md:58`). **On landing:** mark
  GAP-40 RESOLVED and revisit UDG-M14's per-host spellings — the credential
  alias map becomes a **no-op on convergence**.
- **GAP-37** (`../Provident-Electron`) — no generic credential door, no shared
  vault root, no lock on `seal`, **no service-door DNS pin** (`docs/defects.md:851`;
  `docs/HANDOFF.md:200-214`). Blocks `CAT-A-R1b`'s Electron half and the
  delegated pin.
- **GAP-29** (`../Runestone`) — Runestone has **no `docs/` tree**, and its
  release gate can report green on a missing artifact (`docs/defects.md:687`).
  This contract is a **suite-side** document; where Runestone records its side
  of these obligations is the app's own decision.
- **GAP-33** (`../Provident-Electron`, twin `../Provident-Node`) — the
  foundation builds no selection-anchor/`contextmenu` primitive
  (`docs/defects.md:827`). **Not** a blocker for Runestone: the rule constrains
  the request shape, and Runestone's sender work input is the existing
  context-attached precedent.
- **GAP-39** (`../Astrographer`) — the packaged-name collision. Runestone's own
  name is already distinct (`runestone`, `Runestone/package.json:2`); it is a
  precondition for Astrographer's units, not Runestone's.

### 7.3 Unverified items (stated, not assumed)

1. **The exact per-tool classification** — `minLevel`, `tierDefault`,
   `tierFloor` for each of Runestone's 44 catalog tools is **not** in this
   contract. The frozen census is the authority
   (`strata/L1/module-map.md:79`); the table is a `CAT-A-R1a` deliverable.
   **The default reading stated here (§4.4.3):** the AI-bearing execution tool
   set sits at `full` because its writes land in Runestone's declared document
   flow.
2. **The AI settings record's physical home** — the host operator storeroom vs
   `runestone-models`' own declared `ctx.storage('providers')` root. Both are
   no-MCP-path (guide §7.2); `CAT-A-R1a` records the choice. **The new settings
   section id is likewise not fixed here.**
3. **The provider 401/403 classification after `CAT-A-R1b`** — under the
   host-injected-header seam the adapter no longer sees the credential, so the
   "provider rejects the referenced credential" half of `CredentialInvalid`
   (`interface.md:405`) becomes a host-side classification. Which side owns it
   is **unverified**.
4. **A gate `fallbackRouteKey` vs UDG-M5** — whether a gate fallback onto a node
   whose agent carries a **different** model tier is a "silent cross-tier
   fallback" or an author-declared graph route (§4.3.3) is an **open question**
   for `CAT-A-R1a`; if it can change the effective tier, the graph must declare
   the target's tier explicitly and the finding is recorded here.
5. **The Node host pin spelling** — the corpus names `provident-node ^0.1.0`
   (`strata/L1/implementation-plan.md:61`); the suite cites
   `provident-webhost ^0.1.2` as the Node host publication and
   `provident-electron@0.7.0` as the parity target. **Which spelling the corpus
   should carry after the bump is unverified** — reconcile in `CAT-A-R1a`.
6. **Runestone's own `requires` window format** — the module-manifest
   `requires.app` window is comparison-only (`>=0.7.0`); whether Runestone's
   canonical `hostRange` should also be spelled `>=0.7.0` or keep a caret
   (`^0.7.0`) is a corpus decision for `CAT-A-R1a`, not settled here.
7. **The middleman's floor at Runestone** — the guide sets the middleman's floor
   at the floor of the tools it presents (UDG-C9). If Runestone's presented tool
   set resolves to `full` (§4.4.3), the middleman does not run below `full` and
   the presentation layer degrades per UDG-C12. **Confirm with the per-tool
   classification.**
8. **Whether any Runestone tool needs a recorded exemption** from
   `approvalRequired: true` — this contract declares a review queue (§2.2 item
   2), so none is claimed; if the `CAT-A-R1a` gated-tool enumeration finds no
   gated AI-origin write path, that finding changes §2.2 and is recorded as a
   dated amendment.

### 7.4 Costs-benefits

**Cost.** This unit is **prose only** — no code, no tests, no trio, no tracker
row beyond this file. The **deferred cost** is `CAT-A-R1a` (the largest app unit
of the catalog work: 5 code/test files, 7 strata contract files, the 118-file
pin sweep, the post-freeze delta, 115 regenerated documents) and `CAT-A-R1b`
(which waits on three foundation units). **Benefit.** Runestone gains its first
suite contract; the catalog's **first consumer** becomes delegable; the
level/tier/alias/vault vocabulary is fixed in one place for the app that owns the
suite's only provider registry; and the suite gains the `RSC` register rows that
make the app's catalog obligations checkable without restating the frozen corpus.
**Long poles.** `CAT-F-E1a` (the generic credential door **+ the DNS pin**) and
`CAT-M1..M4` (the catalog module itself). **What slips if it slips:** no `U9` ⇒
`CAT-A-R1a` is not delegable ⇒ no app consumes the catalog at all.

---

## 8. Citations

**Suite contracts and decisions (the authority for the rules).**
- `docs/specs/unified-design-guide.md` — `UNIFIED-DESIGN-GUIDE-001`: §1.1
  (vocabulary), §1.3 (the `U9` unit), §2.3 (intake scoping), §2.4 (UD-9),
  §3.1–§3.3 (the reshapes, the amendment matrix, the landing order), §4.1
  (UDG-A1..A9), §4.2.1 (UDG-L1/L2/L3/L5/L11), §4.2.2 (the per-app document-flow
  declarations — the Runestone row), §4.2.3 (UDG-L8/L9/L10/L12/L13/L18), §4.2.4
  (UDG-L4), §4.2.5 (UDG-L14 — the approval family), §4.2.6 (UDG-L15), §4.2.7
  (UDG-L16), §4.2.8 (UDG-L17), §4.3.1–§4.3.7 (UDG-M1..M14), §4.4 (UDG-C1..C7),
  §4.5 (UDG-X1..X5), §4.6 (UDG-S1..S5), §4.7 (UDG-C8..C14), §5 (the
  amendment/exemption matrix + the shared-module note — *"Runestone is the first
  consumer"*), §6.1 (the refusal names), §6.2 (UDR-01..UDR-64), §6.3.1 (the
  catalog dismissals), §6.4 (register notes), §7.2–§7.5, §8.
- `docs/decisions.md` — D1–D4; `UNIFIED-DESIGN-GUIDE-001`; **`MODEL-CATALOG-001`**;
  `D4-CARVEOUT-SCOPE` (`:28`, + the §4.2.8 and `MODEL-CATALOG-001` amendments);
  `MCP-SURFACE-DEFERRED` (`:29`); `GW-PBT-PRESET` (`:44`);
  `PROVIDENT-WEBHOST-0.1.2-PUBLICATION`; `EMERALD-CORDIS-GATE` (`:24` — read,
  not applicable to Runestone: it gates Emerald's self-customization).
- `docs/specs/centralized-model-catalog-review.md` —
  `CENTRALIZED-MODEL-CATALOG-REVIEW-001`: §5.1.2 (the split document, the read
  API), §5.1.3 (the alias grammar, the per-host spellings, the map), §5.1.5 (the
  per-tool default override), §5.1.6 (precedence), §5.1.7 (one caller-visible
  refusal; the host-injected-header shape), §5.1.12 (availability), §5.1.13
  (vault concurrency/rotation), §5.2 (R1..R18), §5.3 (the change set), §5.5
  (the unit table — **A-R1**, U9), §5.6 (M-01..M-18), §6 (change analysis —
  headline 1: `provident-electron@0.7.0` published; A-R1's 118 files / 115
  generated docs), §6.1 (the `docs/specs/runestone.md` row), §6.3 (cost).
- `docs/specs/centralized-model-catalog-proposal.md` (RESHAPED by review §5).
- `docs/research/2026-12-28-model-catalog-as-a-shared-module.md` (§2.3 per-host
  manifests; §4/§5 — `runestone-models` already declares `storage` + `settings`
  + provider service aliases; Runestone's host-parity discipline);
  `docs/research/2026-12-28-per-host-credential-store.md` (`:192`, `:221`,
  `:254` — the alias-mapping handoff);
  `docs/research/2026-12-28-centralized-model-provider-lookup.md`.
- `docs/architecture-overview.md` — §4.2 registry: the **Runestone** row
  (`:141`), the **`@auspicion/provident-model-catalog`** row (`:153`); §5.2
  (`:203-207`); §6 (cross-cutting principles).
- `docs/pending.md` — S2 (`:45`), **S3 LANDED** (`:46`), D17 (`:85`), **D18**
  (`:86`, `MODEL-CATALOG-HOST-LEVEL-RECORD`), **D19** (`:87`,
  `MODEL-CATALOG-ALTERNATE-STORE`).
- `docs/defects.md` — GAP-29 (`:687`), GAP-33 (`:827`, with Runestone's
  `applySenderWorkInput` precedent), GAP-37 (`:851`), GAP-38 (`:859`), GAP-39
  (`:867`), GAP-40 (`:875`).
- `docs/HANDOFF.md` — **Round 10** (`:194`), the **`../Runestone` row**
  (`:245-254`: alias→key mapping + `CredentialMissing` propagation, units
  `CAT-A-R1a`/`CAT-A-R1b`, *"gated on the owed suite spec unit U9"*);
  `docs/next-steps.md` **Pass 20** (`:58` — GAP-40 in repair; U9 opened).
- `docs/specs/gnosis.md`, `docs/specs/emerald.md`, `docs/specs/astrographer.md`,
  `docs/specs/zodiac.md`, `docs/specs/familiar.md`, `docs/specs/horoscope.md` —
  the sibling per-app contracts (format precedent; cited, not amended here).

**Runestone (the frozen corpus — the authority for internals; cited, never
restated).**
- `Runestone/strata/L1/module-map.md` — the 11 subdivisions (`:8-20`), the 7
  foundation modules and their tool namespaces (`:39-47`), the shared authorized
  registration wrapper (`:51`), the ownership/integration rules (`:57-69`), the
  census (`:79`: 85 refusals, 92 limits, 21 global vectors, 17 E2E batteries, 34
  fault points, **8 panes, 1 stage**, 44 catalog tools).
- `Runestone/strata/L1/implementation-plan.md` — D-01 (`:61`: `provident-electron
  ^0.5.0`, `provident-node ^0.1.0` install parity), D-38 (`:93`: the node-creation
  privilege, `userApprovalRequired`, `MAX_PRIVILEGE_APPROVALS`, approval snapshot
  revalidation), `:123` (the schema/foundation line).
- `Runestone/strata/canonical/contracts.json` — `foundation.host` /
  `foundation.hostRange` (`:12-13`), `providerPorts`, the refusal/limit census.
- `Runestone/strata/canonical/layout.json` — the 8 panes
  (`:10-52`) and the 1 stage (`:68`); **no conversation surface**.
- `Runestone/strata/L2/model-provider/interface.md` — the provider registry and
  kinds (`:15`), `ModelConfig`/`ModelSelection` (`:17`, `:105-109`, `:133`), the
  adapter-memory credential resolve (`:19`, `:355`, `:452`), the closed
  `ClassifyRequest` refusing `fallbackRouteKey` (`:65`, `:87`), read-only
  metadata + operator-only registry mutation (`:89`, `:461`), the refusal table
  (`:395-414`, incl. **`CredentialMissing` `:404` / `CredentialInvalid` `:405`**),
  the invariants (`:451-453`).
- `Runestone/strata/L2/agent-runtime/interface.md` — node execution, the
  classification router, the AR-owned `fallbackRouteKey` mapping (`:20`).
- `Runestone/strata/L2/ecosystem-graph/interface.md` — the four entry types
  (`:117`) and the canonical entry input rules (`:138`).
- `Runestone/strata/L2/run-state/interface.md` — the `user-chat` prompt rule
  (`:396`); `Runestone/strata/L2/mcp-contract/interface.md` — the tool gate.
- `Runestone/src/modules/runestone-models/manifest.json` (`:1-17`) — `storage`
  `providers`, `settings` `providers`, the `openai-compatible` / `anthropic` /
  `ollama` provider service aliases.
- `Runestone/tests/mp/helpers.ts:364, 395` — `vault:mp-anthropic` /
  `vault:mp-openai` (the app's own alias ids — **not** legal catalog aliases).
- `Runestone/strata/README.md` (`:8`, `:18`, `:23-28`) — the FROZEN corpus
  (approved 2026-12-22), the delta-only rule, `docs-generate --check`,
  `docs-lint --freeze`; `Runestone/strata/L1/reviews/freeze-record.md` (`:18-20`,
  `:30`, `:50` — 115 documents current at pass 19).

**Host pins.**
- `Provident-Electron/docs/guides/modules.md` (`:54-56` — a caret never
  activates; `:271` — `quiet`), `docs/guides/forking.md:120-121` (the census
  row), `docs/guides/services.md:81` (the service `auth: {header, scheme,
  secretRef}`), `docs/guides/auth.md:84-90` (the auth audit);
  `src/main/modules/storage.ts:6, 91-94` (`storage-unknown`);
  `src/shared/refusal.ts:122` (`settings-malformed`);
  `src/main/modules/service-lifecycle.ts:600-680` (origin-equality only — **no
  DNS pin**); `src/shared/module-broker.ts:106-115` (the module-to-module bus).
- `Provident-Node/strata/L2/module-system/interface.md` (`:59, 65, 95` —
  `eventSubscriptions`, payload validation, `event-payload-refused`; `:67` — the
  operator overlay), `strata/L2/shared-contracts/**` (the `admin-*` family),
  `docs/guides/settings.md:44` (the settings surface is operator-origin, the
  agent origin closed out — D-11/GAP-36 closed); the vault ref grammar
  (`src/host/auth/vault/index.ts:30-31, 32, 55-63`), the ref-only audit
  (`:127-158`), `callerOwnsRef` (`:81-101`), the host-side `secretHeaders` and
  DNS pin (`src/host/modules/service-door.ts:536-599, 646-693, 755-828`).

---

*End of `RUNESTONE-001` — Runestone's suite behavior contract (unit U9, UD-9).
Thin by design: the frozen corpus `Runestone/strata/**` remains the authority for
internals and is cited, never restated. The Runestone code unit `CAT-A-R1a` is
delegable from this contract; `CAT-A-R1b` waits on `CAT-F-E1a` / `CAT-F-E1b` /
`CAT-F-N1`. The §6 register rows `RSC-01..RSC-11` are `intent/parked` — no owning
test exists yet.*
