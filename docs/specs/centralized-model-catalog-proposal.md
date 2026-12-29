# Centralized Model/Provider Catalog — Proposal

- **Document ID**: `CENTRALIZED-MODEL-CATALOG-PROPOSAL-001`
- **Component**: suite-wide — a new **generic Provident module** (`model-catalog`) + a **per-host
  provider-credential vault**; amends `UNIFIED-DESIGN-GUIDE-001` (§4.3.7 UDG-M7, §4.2.3 UDG-L8/L9,
  §4.3.2 UDG-M2, §4.2.8 item 3, the Property register) and the `D4-CARVEOUT-SCOPE` list.
- **Status**: **`RESHAPED by review §5` — 2026-12-28 (gate 2 closed: landed as `MODEL-CATALOG-001`
  + the amended `UNIFIED-DESIGN-GUIDE-001`).** This is the proposal as it entered the proposal-review
  gate; it is kept as the record, **not** as the contract. Several of its statements are
  superseded: **its §2.2 Q-1 row and §3.1 still say "per host"** — the contract now says
  **per-app import/approval, the credential entered once per host** (review §5.1.1); the document
  is split into `CatalogAllowed` / `CatalogEndpoints` (review §5.1.2); one alias grammar plus a
  per-host key spelling and an operator alias map replace the single key namespace (review §5.1.3);
  and **the alternate store is deferred** out of v1 (review §5.1.4; `MODEL-CATALOG-ALTERNATE-STORE`,
  D19). Two user clarifications of 2026-12-28 also postdate this text: **`tierDefaults` keeps the
  `ultra` key** while **no tool may default to `ultra`** (decision 2 — review §7.7), and the
  alternate store, when funded, is a **Node-side feature and an accepted Node/Electron parity
  break** (decision 4). Read the contract at `docs/specs/unified-design-guide.md`
  (§1.1, §4.2.3, §4.2.5, §4.2.8, §4.3.2, §4.3.4, §4.3.5, §4.3.7, §5, §6, §7)
  and the ACTIVE row `MODEL-CATALOG-001` in `docs/decisions.md`; the gate record is
  `docs/specs/centralized-model-catalog-review.md`. Documentation deliverable only — no code,
  no tests.
- **Related docs**: `docs/specs/unified-design-guide.md` (`UNIFIED-DESIGN-GUIDE-001`);
  `docs/specs/unified-design-guide-review.md` (§7.19–§7.23 — the open-questions review and the
  answers); `docs/research/2026-12-28-centralized-model-provider-lookup.md` (the lookup research);
  `docs/research/2026-12-28-model-catalog-as-a-shared-module.md` (the module-readiness research);
  `docs/research/2026-12-28-per-host-credential-store.md` (the Q-2 feasibility research + addendum);
  `docs/decisions.md` (D1–D4, `D4-CARVEOUT-SCOPE`, `UNIFIED-DESIGN-GUIDE-001`, `EMERALD-CORDIS-GATE`);
  `docs/pending.md` (S2); `docs/defects.md`; `docs/HANDOFF.md`.

---

## 1. Status

**PROPOSAL — in the proposal-review gate, 2026-12-28.** The user's ask (a centralized LLM
model/provider lookup so a user configures a provider once for the whole suite) was researched in
three notes and its question set answered by the user (review §7.20, §7.23). This proposal is the
compilation of those answers into one design for gate 1 (validity ∥ critique → architecture review
→ change analysis). It is **not** enacted: nothing here is a decision row or a contract until the
gate passes and the user gives the go-ahead.

**What it proposes, in one line:** a shared, **non-secret** model/provider **catalog** delivered as
a generic Provident module (`model-catalog`), plus a **per-host provider-credential vault**
(A-narrow, passphrase-arm, **configurable alternate store**), plus four amendments to the Unified
Design Guide.

---

## 2. What the proposal asks

### 2.1 The user's ask (verbatim — the lookup note §1)

> Research/plan best options for creating a centralized LLM model/provider lookup so that users
> don't have to enter repeat details for each individual Suite app. Ideally, the same config can be
> shared across both local- and remote-hosted apps and the configured
> fast/midrange/heavy/ultra model choices can be provided to an app, while the app can override the
> default (ex. Astrographer replacing a strong coding agent with one that scores better on writing
> copy) without needing the provider details manually entered locally (assuming the alternate model
> has had its provider configured before elsewhere in the Suite)

### 2.2 The answer set this proposal implements (review §7.19–§7.23)

| # | Answer |
| --- | --- |
| Q-1 | **Copied/imported per host** with that host's operator approval — no live config transport; no Option F. |
| Q-2 | **Credential entry once per local machine / remote account, not once per app** (user clarification) — see §3.3; **R-1..R-7 per recommendation**, **plus a configurable alternate store** (e.g. a trusted external DB for managing multiple users' data). |
| Q-3 | **A generic Provident module** (`@auspicion/provident-model-catalog`, one package emitting per-host manifests) owning `ctx.storage('catalog')` + an operator settings section on both hosts; dependents read via the **module bus / its public tool** — never a store family. |
| Q-4 | **Suite-wide tier→model defaults** from the catalog; per-app operator override wins (override › catalog default › `ModelTierUnavailable`). |
| Q-5 | **Add the per-tool default override** naming a catalog id (bounded, recorded, fail-closed, never authority-changing). |
| Q-6 | **Selection-time lookup only in v1** — no cached price quotes. |
| Q-7 | **A new `model-catalog` module owns the catalog**; Runestone's frozen corpus stays closed. |
| Q-8 | The receiving host's **operator approves each catalog revision** before it takes effect. |
| Q-9 | A **dangling override refuses immediately** `ModelTierUnavailable {reason:'no-provider-configured'}`. |
| Q-10 | Electron: **`ctx.storage` + bus/tool read**; never a store family; Electron `exports` is a foundation handoff if direct sibling reads are ever needed. |
| Q-11 | **No bundle signing in v1** — the operator picks the export/import file through a `dialogues` handle. |
| Q-12 | **`provident-electron ^0.7.0` + `provident-webhost ^0.1.1`** window. |
| Q-13 | **Per-host manifest emitter in one package**; host-grammar reconciliation is a low-priority Provident handoff. |
| Q-14 | The `uiAction` ordering pin reads **"before `args`"**. |
| R-1 | **Narrow** shared store — model-provider credentials only. |
| R-2 | **Passphrase-arm only** for the shared vault; a boot-env passphrase (`PROVIDENT_VAULT_PASSPHRASE`) or operator entry per launch is acceptable; `safeStorage` cross-app stays unverified and is never used for the shared vault. |
| R-3 | **Fund the Provident-Electron foundation change** (vault-root option; generic admin-gated seal/clear door + masked read + panel section; force the passphrase arm; audit rows). |
| R-4 | **One remote account = one host / OS account** shared by the apps on it. |
| R-5 | An **operator-approved `host:operator/*` ref may resolve** for a module-originated service call on Node (the operator's policy entry is the grant). |
| R-6 | **One vault per OS user.** |
| R-7 | **Alias-scoped key namespace** (`credential-alias:<alias>`) with the operator's alias→key mapping. |
| **Exception** | **A configurable alternate store** — the vault's **backing store is configurable**: a trusted external DB for managing multiple users' data (same security posture). |

---

## 3. The design (as answered)

### 3.1 The catalog (non-secret)

- A single schema-versioned, non-secret **catalog document** — `{schemaVersion, revision,
  updatedAt, providers: [{providerId, kind, label, endpointAlias?, endpointOrigin?, needsCredential,
  enabled, models: [{modelId, label, tier?, contextWindow?, maxOutputTokens?}]}], tierDefaults:
  {fast, mid, heavy, ultra?}, quotes?: none-in-v1}` — **no secret values** in it (only alias
  names).
- **Owned by a new generic module `model-catalog`** (Q-7). It stores the document in
  `ctx.storage('catalog')` (no-MCP-path, per-app) and presents an **operator settings section** on
  both hosts (Q-3: Electron `capabilities.settings[]`; Node `settings` capability — D-11,
  GAP-36). Dependents read the catalog through the **module bus / the module's public tool** — never
  by a store family (agent-readable → carve-out).
- **Export/import per host** (Q-1, Q-11): the operator exports the catalog to a file (a `dialogues`
  `save` handle) and imports a file on the target host (a `dialogues` `file` handle); no signing in
  v1. The importing host's operator **approves each revision** before it takes effect (Q-8 — the
  `provident-services.json` approved-digest precedent).
- **No secrets in the catalog** (R-1/§6 candidates below); the catalog is a **carve-out artifact**
  (it carries the operator-approved endpoint/origin allowlist and local-provider base URLs) — never
  MCP-settable, never MCP-readable.
- **Not in v1:** cached price quotes (Q-6); price-lookup semantics unchanged (UDG-M11).

### 3.2 Tier defaults, precedence, the per-tool override

- **Suite-wide tier→model defaults** (Q-4): the catalog supplies `fast` / `mid` / `heavy` / `ultra`
  defaults. This **amends UDG-L8**'s "not suite-wide" sentence.
- **Precedence (total order):** per-app operator override › catalog default ›
  `ModelTierUnavailable {reason:'no-provider-configured'}`.
- **Per-tool default override** (Q-5): a new knob naming a **catalog id** (`catalogId` → a
  `{providerId, modelId}` pair resolved through the host's own approved-provider set), bounded by
  `[tierFloor, tierCeiling]`, recorded on the call record (the UDG-M10 precedent), never
  authority-changing (UDG-M6), fail-closed (UDG-M5). A **dangling** override — a catalog id whose
  provider is not configured on this host — **refuses immediately**
  `ModelTierUnavailable {reason:'no-provider-configured'}` (Q-9).
- **`ultra` promotion, `tierFloor`/`tierCeiling`, the pricing warning and tier-invariance**
  (UDG-M10/M11/M6) are unchanged by the catalog.
- **A catalog default never resolves to a hosted provider without the host's recorded opt-in**
  (UDG-M4/UDR-28 unchanged).

### 3.3 The per-host provider-credential vault (Q-2, R-1..R-7 + the alternate store)

- **A-narrow:** a dedicated, per-host **provider-credential-only** vault — same `Vault` port/arms,
  0600 ciphertext discipline — holding **only model-provider credential entries** (never session
  refresh tokens, control keys or service credentials — those stay in the per-app vault).
- **Passphrase arm only** (R-2): the shared vault refuses `safeStorage`; a passphrase supplied at
  boot (`PROVIDENT_VAULT_PASSPHRASE`) or entered per launch is the arm. Where no passphrase is
  supplied the shared vault is `unavailable` and resolution fails closed (`CredentialMissing` →
  `ModelTierUnavailable {reason:'no-provider-configured'}`).
- **Scope:** one vault **per host / per OS user** (R-4, R-6) — local apps on one machine
  (local machine) or apps on one deployment (remote account) share it; per-app userData stays.
- **Alias-scoped keys** (R-7): the vault's key namespace is `credential-alias:<alias>` with the
  operator's **alias → key mapping**; the catalog's `credentialAliasId` names the alias.
- **Security posture (unchanged, non-negotiable):** GUI-only operator entry (Electron's isolated
  auth panel / Node's operator-origin admin panel), **admin-gated writes**, **ref-only audit**,
  **masked reads** (sealed/not-sealed only), **no MCP path** (no MCP tool writes or reads it), and
  no raw credential in arguments, results, logs or artifacts.
- **Node:** the ref grammar's existing **`host:operator/*` namespace** is the provider-credential
  namespace; the operator-approved ref **may resolve for a module-originated service call** (R-5 —
  the operator's policy entry is the grant); the host wires a vault-backed `secretResolver` into
  the module-services door (today a test-only seam).
- **Electron (the foundation change, R-3):** a **vault-root option** distinct from
  `--provident-user-data=`; a **generic admin-gated provider-credential seal/clear door** + masked
  read + panel section beside `setProviderSecret` (which is OIDC/OAuth2-only today); **force the
  passphrase arm** for the shared vault; audit rows for the new acts.
- **The configurable alternate store (the user's exception):** the vault's **backing store is
  configurable** — default the local per-host passphrase file; the operator MAY configure a
  **trusted external DB** (a multi-user store) to manage several users' credential records. The same
  posture applies to whichever store is selected: encryption at rest, GUI-only operator entry,
  admin-gated writes, ref-only audit, masked reads, no MCP path, per-user separation, no raw
  credential in artifacts. The alternate store introduces a **backend seam** on the vault port
  (`passphrase-file | external-db`), a configuration datum (the DB endpoint + **the DB's own
  credential reference — which must live in the local store**), and a multi-user record model
  (per-user scope). **Recommendation for the gate:** keep it a **host vault backend** (no listening
  socket in the apps; the DB is operator-provided), **not** a suite service — gate-1 question.
- **The `model-catalog` module owns no credentials:** it carries alias **names** only; the **host**
  resolves the alias through the per-host vault (a host/foundation feature, never a module store).

### 3.4 The module and its packaging

- One npm package **`@auspicion/provident-model-catalog`** emitting **two host-shaped manifests**
  (Q-13; a single manifest is not admitted by both hosts — `requires` object vs array, differing
  capability sets).
- **Build-time inclusion** — each consuming app depends on the package, its build emits the
  artifact into the app's `modulesDir` (`app.modules.json`), boot seeds the census row; dependents
  declare `requires.modules` (address inheritance follows the dependency).
- **Version window:** `provident-electron ^0.7.0` + `provident-webhost ^0.1.1` (Q-12).
- No dependency on Provident-Cordis / Provident-DSL / Alchemist (those gate only install-time
  third-party distribution).

### 3.5 The contract changes this proposal asks the gate to rule on

| # | Document / row | Change |
| --- | --- | --- |
| 1 | Guide §4.3.7 **UDG-M7** | "The provider/model registry, credential **aliases** and endpoint allowlists stay per app" → split: the **registry and the endpoint allowlist stay per app**; **credential aliases name entries in the per-host provider-credential vault**; add the **shared catalog** beside the per-app registry; the foundation-registry rejection stands (the catalog is an app-level artifact, not a foundation package). |
| 2 | Guide §4.2.3 **UDG-L8** | the tier→model mapping gains a **suite default** from the catalog with the per-app operator record as the override; precedence stated as a total order. |
| 3 | Guide §4.2.3 **UDG-L9** | add the catalog's home (the module's operator settings section; import on the receiving host) and **the second no-MCP-path store**: the per-host provider-credential vault (with the configurable alternate store). |
| 4 | Guide §4.3.2 **UDG-M2** | add the **per-tool default override** naming a catalog id (bounded by `[tierFloor, tierCeiling]`, recorded, fail-closed, never authority-changing). |
| 5 | Guide §4.2.8 item 3 / `D4-CARVEOUT-SCOPE` | add the **shared catalog document and its export/import bundle**, the **alias→key mapping**, and the **provider-credential vault configuration** (including the alternate store's endpoint and its credential reference) to the carve-out list. |
| 6 | Guide §4.3.6 **UDG-M5** | add **`CredentialMissing`** → `ModelTierUnavailable {reason:'no-provider-configured'}` for an alias with no entry in this host's vault (no fallback). |
| 7 | Register **§6.2** — UDR-10, UDR-14, UDR-15 | UDR-15 gains the narrow-vault + admin-gated + no-secret-in-catalog claims; UDR-10/UDR-14 unchanged; new candidate rows (§5 below). |
| 8 | Guide §5 amendment matrix | the `model-catalog` module is the catalog's owner; each AI-bearing app unit (U3–U9) adds "reads the catalog and the per-tool override"; Runestone's `runestone.md` (U9) consumes the catalog. |
| 9 | Handoffs (`docs/defects.md` + `docs/HANDOFF.md`) | Provident-Electron (vault-root; generic seal/clear door + masked read + panel; force the passphrase arm; audit; alternate-store backend seam); Provident-Node (vault-backed `secretResolver` wiring; `host:operator/*` provider-credential namespace + the ownership rule; operator-origin panel section; confirm/correct the "OS keyring" wording); Runestone (alias → host vault key mapping; propagate `CredentialMissing`); **two new defects rows** (no Electron model-provider-credential door; no Node vault-backed `secretResolver` composition); **Astrographer's `provident-electron` package name** (userData collision hazard) as a defects-row candidate. |

### 3.6 What is NOT in this proposal

Install-time bundle signing / signed-bundle-to-census; a live cross-host credential broker (Option
F); cached price quotes; reconciling the two host manifest grammars; Astrographer generative tools
(its spec is stale against `GNOSIS-ENGINE` — R17 → U2 → U5); a foundation AI registry; any change
to the guide's level/approval/pricing/middleman/persistence rules.

---

## 4. Candidate properties (for the gate-2 Property register; intent only)

| ID | Claim | Tag |
| --- | --- | --- |
| CMC-01 | A catalog document or bundle **never** contains a secret value — alias names only. | IM |
| CMC-02 | The catalog document/bundle is **not MCP-settable and not MCP-readable** (carve-out). | IM |
| CMC-03 | An override names a **catalog id**, never a raw endpoint or credential; an unknown id refuses `ModelTierUnavailable` / `ValidationError`. | IM |
| CMC-04 | A host without the credential/approval for the overridden model **fails closed** `no-provider-configured` and **never** falls back to another tier or model. | TP |
| CMC-05 | An import **never** widens the receiving host's endpoint allowlist without that host's operator act. | IM |
| CMC-06 | Precedence is total and deterministic: per-app override › catalog default › refusal. | SM |
| CMC-07 | The tier→model mapping's **effective** value is audited like the level, including its source (override or catalog default). | IM |
| CMC-08 | A catalog default never resolves to a hosted provider without the host's recorded opt-in (UDG-M4 unchanged). | IM/TP |
| CMC-09 | `ultra` promotion, the pricing warning and tier-invariance of refusals are **unchanged** by the catalog. | IM |
| CMC-10 | The per-host provider-credential vault holds **provider-credential keys only** — no session refresh token, control key or service credential. | IM |
| CMC-11 | Every write to the provider-credential vault is **admin-gated and audited**; a read answers **sealed/not-sealed only**; **no MCP tool** writes or reads it. | IM |
| CMC-12 | An **alias with no entry** in this host's vault refuses `CredentialMissing` → `ModelTierUnavailable {reason:'no-provider-configured'}`. | IM |
| CMC-13 | The catalog module **holds no credentials**; the host resolves aliases through the per-host vault. | IM |
| CMC-14 | With the **alternate store** configured, the same posture holds: encryption at rest, ref-only audit, no raw credential in arguments/results/logs/artifacts, per-user separation; the store's own credential reference lives in the local store. | IM |
| CMC-15 | A shared vault is **passphrase-arm only**; where no passphrase is supplied it is `unavailable` and resolution fails closed — never a silent per-app `safeStorage` fallback. | IM/SM |

---

## 5. Open questions for the gate / the user

1. **The alternate store's concrete shape** — which DB class (SQL/NoSQL), which encryption at rest,
   the per-user record model (per-user scope in the record key?), and where the DB's own credential
   reference lives (the local store); **host vault backend or suite service** (the proposal
   recommends a host backend — no listening socket in the apps; the DB is operator-provided).
2. **R-5's ownership rule on Node** — the exact rule that admits an operator-policy-approved
   `host:operator/*` resolve for a module-originated service call (the operator's policy entry is
   the grant).
3. **Whether the passphrase for the shared vault may be supplied via the boot environment**
   (`PROVIDENT_VAULT_PASSPHRASE`, Electron; Node's own boot secret) — or must be typed per launch.
4. **Astrographer's `provident-electron` package name** — a distinct name is needed to avoid a
   userData collision; a per-app fix, flagged here because the shared vault's design assumes
   distinct app names.

---

## 6. Inputs

- `docs/specs/unified-design-guide.md` — `UNIFIED-DESIGN-GUIDE-001` (UDG-M2, M4, M5, M6, M7, M10,
  M11; UDG-L8, L9; §4.2.8 item 3; §6 register).
- `docs/specs/unified-design-guide-review.md` — §7.19–§7.23 (open-questions review + answers).
- The three research notes: `docs/research/2026-12-28-centralized-model-provider-lookup.md`,
  `docs/research/2026-12-28-model-catalog-as-a-shared-module.md`,
  `docs/research/2026-12-28-per-host-credential-store.md` (+ its addendum on OS-vault
  differentiation).
- `docs/decisions.md` (D1–D4, `D4-CARVEOUT-SCOPE`, `UNIFIED-DESIGN-GUIDE-001`, `EMERALD-CORDIS-GATE`,
  `PROVIDENT-WEBHOST-0.1.1-PUBLICATION`), `docs/architecture-overview.md` (§4–§6),
  `docs/integration-matrix.md` §5, `docs/pending.md` (S2), `docs/defects.md`, `docs/HANDOFF.md`
  (Rounds 7–9), `AGENTS.md`.
- Adjacent repos read-only: `Provident-Electron`, `Provident-Node`, `Runestone`, `Astrographer`,
  `Emerald`, `Astral`, `Firmament`, `Zodiac`, `Augur`.
