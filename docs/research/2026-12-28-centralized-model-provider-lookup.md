# Centralized Model/Provider Lookup — Intake Research Notes

**Topic:** where a shared model/provider **catalog** can live so a user configures a provider/model once for the whole Auspicion Suite, both local (`Provident-Electron`) and remote-hosted (`Provident-Node`/`provident-webhost`) apps read the same config, credentials never cross the D4 carve-out, and an app can **override** a tool's default model with any catalog-known model without locally re-entering provider details.
**Date:** 2026-12-28
**Status:** INTAKE RESEARCH — input to a future proposal on a centralized model/provider lookup (role_l0_research; findings only — no design decided, no tracker/decision rows written by this pass).
**Scope:** Read-only survey of this repo (`docs/`, `AGENTS.md`) plus the adjacent repos `Runestone`, `Provident-Electron`, `Provident-Node`, `Provident-Storeroom`, `Augur`, `Firmament`, `Astrographer`, `Gnosis`, `Emerald`, `Zodiac`, `Astral` under `/media/ryanr/Shared Files/Projects/`.
**Source:** local repo inspection only (`glob`/`grep`/`read`; **no builds, no tests, nothing modified**). Every claim carries a `repo/path:line` citation; "not found" is stated as not found rather than inferred.

---

## 1. The ask and scope

**The user's ask (verbatim):**

> Research/plan best options for creating a centralized LLM model/provider lookup so that users don't have to enter repeat details for each individual Suite app. Ideally, the same config can be shared across both local- and remote-hosted apps and the configured fast/midrange/heavy/ultra model choices can be provided to an app, while the app can override the default (ex. Astrographer replacing a strong coding agent with one that scores better on writing copy) without needing the provider details manually entered locally (assuming the alternate model has had its provider configured before elsewhere in the Suite)

**Five questions this note answers with facts (a design is not decided here):**

1. **Where can a shared catalog live** so it is (a) configured once, (b) readable by local *and* remote-hosted apps, (c) never a credential leak across the D4 carve-out / no-MCP-path rules, and (d) conformant to D1/D2/D3?
2. **What is shared vs per-app** across four layers: catalog · tier→model defaults · credential aliases · secrets — and how does a remote-hosted app resolve a secret?
3. **Override semantics:** how could an app swap a tool's default model for a catalog-known model without local provider entry, reconciled against `tierDefault`/`tierFloor`/`tierCeiling`, the `ultra` promotion, `approvalRequired` and the pricing warning?
4. **Exactly what the current contract says that the ask collides with**, and what an amendment would supersede.
5. **Options A–F** evaluated, then a recommendation and a fallback.

**Out of scope for this pass:** no design decision, no decision row, no tracker edit. "Option" below means *a candidate carrying an acceptance predicate*, not a rule.

---

## 2. Constraints and prior art

### 2.1 The constitution and the layering that bound any answer

| Constraint / structure | What it pins | Citation |
| --- | --- | --- |
| **D1** | AGPL-3.0 for every tool; monetization is the managed service + support | `docs/decisions.md:13` |
| **D2 + D2-CLARIFICATION** | local-first; remote/cloud components are **optional** bridges, never required for core function; local-first does not preclude optional remote features | `docs/decisions.md:14`, `:21` |
| **D3** | each tool gains/provides utility when combined; integrations not paywalls | `docs/decisions.md:15` |
| **D4** | MCP-GUI parity outside the security-configuration carve-out | `docs/decisions.md:16` |
| **`D4-CARVEOUT-SCOPE`** (amended 2026-12-28) | the GUI-only set now includes **model-provider credentials and endpoints — provider API keys, vault credential aliases, operator-approved endpoint/origin allowlists, and local-provider base URLs**; plus AI tooling configuration (level, `approvalRequired`, per-tool `tierCeiling`, **tier→provider/model mapping**, audit view, debug view) and review-action authority | `docs/decisions.md:28` |
| **Layering** | applications do **NOT** depend on the interconnection layer for their core local function; Layer 3 = Augur · Solomon · Firmament · Zodiac · Alchemist (all additive) | `docs/architecture-overview.md:225-253` |
| **`AUGUR-SOLOMON-BOUNDARY`** | Augur is **primarily local** event transport | `docs/decisions.md:18` |
| **`FIRMAMENT-AUTH` / `FIRMAMENT-DATAFLOW`** | mTLS bridge (+ optional E2E mirroring); a **tunnel/address-proxy** that "forwards connections to the local host **without storing/relaying the data**" | `docs/decisions.md:19`, `:20` |
| **Alchemist** | PLANNED; scoped to "a searchable repository backend for **Provident-Cordis plugins**" — a plugin registry, not a config service | `docs/architecture-overview.md:149`, `:244-247`; `docs/decisions.md:31` |

**Consequence used throughout §4:** any design in which a local app must reach a Layer-3 service (Alchemist, Firmament, Augur) to obtain the *only* copy of its model catalog is a D2 finding (and, for Augur, also fails the checkable in UDR-19).

### 2.2 What the current contract says — and which sentences the ask collides with

**UDG-M7 — the rule of record (`docs/specs/unified-design-guide.md:1006-1019`, §4.3.7):**

> **UDG-M7 (MUST).** The provider/model registry, credential aliases and endpoint allowlists stay **per app** — the suite decision is naming only; **a foundation registry is rejected (the foundation has zero AI concept)**. Runestone's registry is the record: its `ModelSelection` (`providerId`, `modelId`, `credentialAliasId?`, masked projections), the provider kinds `openai-compatible | anthropic | ollama | fake-deterministic`, the operator settings door, operator-approved endpoints, DNS pin, loopback-only `http`, and **vault credential aliases only** — cited, never restated. Credentials and endpoints are in the carve-out (§4.2.8 item 3). **Refusal:** the `admin-*` family; `UnknownField` for a credential-shaped argument. **Checkable:** no raw credential enters arguments, results, logs, or artifacts; no MCP tool exposes endpoint/credential config.

**The provenance of that rejection is explicit — it is a *prior* ruling on nearly this question:** the gate-1 validity review's finding **L0-V7** (`docs/specs/unified-design-guide-review.md:121`) offered two options — "(a) per-app tier settings + a suite-level vocabulary only, or (b) promote a provider/model registry into the foundation" — and the architecture review rejected (b) at `docs/specs/unified-design-guide-review.md:469`: *"the foundation has zero AI concept (0 grep matches), and promoting one would make the foundation an AI authority and reopen its corpus."* That rejection is carried as **ACP-11** (`review:649`) and **UDR-11** (`unified-design-guide.md:1494`, status `intent/parked`: "the foundation grep is deterministic-checkable today").

**The ask also collides with three more sentences:**

| Current rule | Verbatim collision | Citation |
| --- | --- | --- |
| **UDG-L8** (ownership) | the level, the flag, the per-tool `tierCeiling` and **the tier→model mapping** are operator-owned, admin-gated, audited, **per-app** settings — *"one value per app instance per profile; not per-user, **not per-deployment, not suite-wide**"* | `unified-design-guide.md:660-666` |
| **UDG-L9** (home) | the setting's home is the **host's** operator settings surface (`capabilities.settings[]` on Electron; an operator-origin admin panel on `AdminRoutePanelPort` on Node); the record lives in a **no-MCP-path operator storeroom**; *"the level is **not a foundation feature**"* | `unified-design-guide.md:668-687` |
| **UDG-M2** (knobs) | the **tool's own spec** declares `tierDefault`/`tierFloor`; the **operator** pins `tierCeiling`; the user's manual shift is **per call**; *"a **custom model** is bounded only by the operator's approved-provider set"* — i.e. there is **no per-tool *default* override knob anywhere in the contract** (grep for `override` over the UDG returns only the UDG-L8 sentence and an unrelated `render-style-refused` clause, `:1158`) | `unified-design-guide.md:875-888` |

**What the contract *does* give the override for free** (so the gap is narrower than it looks):
- **a custom model is already `{providerId, modelId}`** (UDG-M1, `:867`) bounded only by the operator's **approved-provider set** (UDG-M2, `:878-879`) — which is exactly the pair a *catalog* would supply;
- **tier bounds are already the arbiter**: a per-call request outside `[tierFloor, tierCeiling]` refuses `ModelTierUnavailable {reason:'tier-not-permitted'}` (`:884-888`, `:988-996`), an unknown or unconfigured tier/model refuses `ModelTierUnavailable` with reason `no-provider-configured | provider-unreachable | model-not-found | tier-not-permitted` and **never falls back** (UDG-M5, `:985-996`);
- **`ultra` is a per-call promotion**, recorded, never automatic, never authority (UDG-M10, `:890-914`; register row UDR-29 `:1512`);
- **the pricing warning is model-selection-time only** — no stored quotes today (UDG-M11, `:947-967`; UDR-30 `:1513`);
- **`approvalRequired` gates staged writes, not model choice** — a tier never changes authority (UDG-M6, `:998-1004`; UDR-13 `:1496`).

**Register rows that any amendment touches:** UDR-10 (GUI-only, `:1493`), UDR-11 (not a foundation feature, `:1494`), UDR-14 (fail-closed, `:1497`), UDR-15 (credentials & endpoints carve-out, `:1498`), UDR-28 (local default, `:1511`), UDR-29 (ultra, `:1512`), UDR-30 (pricing, `:1513`).

**Two §7.2 unverified items that bear directly on the ask** (`unified-design-guide.md:1635-1654`): *"Whether a downstream module can obtain a no-MCP-path store today is **not established**; if it cannot, UDG-L9 needs the foundation extension point **F2**"* (`:1638-1640`), and *"The `ModelProviderSelection` name: the verified Runestone symbol is `ModelSelection {providerId, modelId, credentialAliasId?}`… behind the `ProviderOperatorSettingsDoor`"* (`:1651-1654`).

**Parked, not reopened:** token/cost accounting and *provider-tier equivalence tables (which vendor model "equals" which)* are dismissed-parked (`unified-design-guide.md:1526-1527`); the provider default table is **config, not contract** (UDG-M3 `:918-945`).

### 2.3 What exists today, per app

| App | Model/provider config today | Credentials today | Shared across apps? |
| --- | --- | --- | --- |
| **Runestone** | the **registry of record**: `ProviderRegistryRecord {formatVersion:1, revision, updatedAt, providers}` under `ctx.storage('providers')`; kinds `openai-compatible \| anthropic \| ollama \| fake-deterministic`; per-entry `{providerId, kind, label, endpointAlias?, endpointOrigin?, credentialAliasId?, requiresCredential, enabled, models: StoredModelEntry[]}`; read-only `listProviders`/`listModels`/`validateModelConfig`; mutation **only** through `writeProviderConfig` + `ProviderOperatorSettingsDoor` (`assertOperatorAdmin` + `commitWithAudit` + opaque `ProviderSettingsCommitGrant`); no catalog tool exists for registry writes; agents/MCP cannot mutate | **vault credential aliases only**; `CredentialResolver.resolve(ctx, aliasId)`; raw material exists only in adapter memory after endpoint approval; `credentialSource` = "foundation auth vault or operator service credentials referenced by alias" | **No** — module storage root is per-app (`ctx.storage('providers')`, `interface.md:31,357`) |
| **Provident-Electron** (foundation) | **none** (no AI concept) — but it owns the *generic* surfaces: the operator settings storeroom (§2.4) and the **vault** | `Vault {arm, seal, open, remove, keys}`; arms `safeStorage \| passphrase \| unavailable`; a `basic_text`/absent keyring is **refused, never silently used**; passphrase = scrypt AES-256-GCM; ciphertext-only 0600 files `auth/vault-safe.json` / `auth/vault-passphrase.json`; provider secrets sealed at `provider:<providerId>:secret`, admin-gated | No — per-host, per-app profile |
| **Provident-Node** (`provident-webhost`) | **none**; no module **settings door** in `MainHalfCtx` (gap **F-24**) | `SecurityAuthPort.resolveSecret({secretRef, principal, callerClass, moduleName?, ownerAuthorityId?, …})` → `SecretValueHandle`; **caller-owner-scoped** with per-owner/provider namespaces; cross-owner/unowned refuse `secret-ref-refused`; ref-only audit/log; raw values registered in `SecretValueRegistry` for exact-value sink scrubbing | No — per deployment/profile |
| **Astrographer** | **embeddings only**, **env-configured singleton**: `PROVIDENT_EMBEDDING_{PROVIDER,BASE_URL,MODEL,API_KEY,DIMENSION,TIMEOUT_MS}`; local Ollama default `http://127.0.0.1:11434`; a remote baseUrl must be in a **hardcoded** allowlist (`api.openai.com`, `api.cohere.com`, `api.anthropic.com`, `api.mistral.ai`, `api.voyageai.com`, `api.jina.ai`) or fails closed | API key read from **env** (`PROVIDENT_EMBEDDING_API_KEY`) — **not** a vault alias | No |
| **Gnosis** | **env only**, Ollama-only: `GNOSIS_SERVER_OLLAMA_URL` (default `http://localhost:11434`) / `_MODEL` (default `nomic-embed-text`) / `_TIMEOUT_MS`; eval + relate bins have their own triplets | **none** — no API-key/credential support found in `Gnosis/src` (the only "credential-shaped" fields are the shell-supplied identity fields, dropped after decode) | No |
| **Emerald** | **no model selection**; an injected `EmbeddingPort` carrying a `providerId` string (embeddings cache keyed on `providerId`) | none | No |
| **Zodiac** | **no LLM/provider config in `src/`** (grep 0); the local-LLM enrichment is spec-level only | none | No |
| **Augur** | none (transport) | broker credentials are a carve-out; `credentials_ref` is "a reference to stored broker credentials", resolved from "the host's operator settings/vault/secret-ref or service-side operator configuration", write-only in the UI, **never returned to MCP/events/logs** | No |
| **Firmament** | none; **control-store** = "single-writer durable control-plane store… **No payload storage/cache**" (bridges, certs, enrollment tokens, MCP agent tokens hash-only, static addresses, TLS metadata, E2E keys, revocations, audit); **bridge-gateway** = mTLS listener + bounded multiplexed request/response streams **forwarding to local targets** | `SecretPort`/vault refs only | No |
| **Astral** | none — **EXEMPT** from the UDG (no AI tooling) | vault refs only | No |

Citations: Runestone `strata/L2/model-provider/interface.md:15,31,89,96-120,146-155,184-211,234-259,355-371,451-452,461,469`; `strata/canonical/contracts.json:265-271,278`; `src/shared/runestone/types.ts:95-100`; `Provident-Electron/src/main/auth/vault.ts:1-27,51-52`; `src/main/auth/service.ts:461-487`; `Provident-Node/strata/L2/security-auth/interface.md:69`; `strata/L2/shared-contracts/interface.md:423,647`; `Astrographer/src/main/main.ts:276-294`; `src/main/embeddings.ts:93-103,105-110,175,966`; `Gnosis/src/bin/gnosis_server.rs:2738-2774`, `gnosis_eval.rs:68-81`, `gnosis_relate_server.rs:14,39-40`; `Emerald/src/shared/emerald/ports.ts:497`, `src/modules/emerald-intelligence/embeddings.ts:9,79-89,121`; `docs/specs/zodiac.md:230`; `docs/specs/augur.md:56-58,178-182,218-222,287-306`; `Augur/docs/specs/augur-console.md:169-173,252`; `Firmament/strata/L1/module-map.md:17-18,22`; `docs/specs/unified-design-guide.md:1429` (Astral exempt).

### 2.4 The generic (AI-free) foundation capabilities a shared catalog could stand on

These are the strongest facts in this note: **the foundation already carries generic operator-config, secret-reference and operator-panel machinery with zero AI concept**, and a module's provider egress already resolves to operator-approved endpoints + vault refs on both hosts.

1. **The Electron operator settings storeroom (D-18).** `src/main/operator-settings/index.ts` is "ONE `provident-storeroom` instance of its own — its own lifetime, its own file, and **no MCP path resolving into it** (D-18)"; four addresses: `['operator-settings']` (file), `['operator-exclusion']` (mem), `['operator-app-state']` (file), `['operator-pane']` (mem) (`index.ts:1-30`); the file is `<userData>/provident-operator-settings.json` and the record holds the MCP bearer token, granted tool groups, journal cap and agent entries (`docs/L2/security-store-storeroom/interface.md:17,21-22`; `docs/L2/secure-panels/persistence.md:11-15`).
2. **The module settings section (`capabilities.settings[]`).** `{id, label}` = "one framed section on the settings surface, filled by the module's own authored nodes"; pinned fill region `settings-<module>-<id>`; frame `settings-section-<module>-<id>`; **"The host pins no value store: the control and its handler are the module's, and the section is the frame the host composes"**; a bodyless named handler resolves in the operator graph against the contributing module's own action table; status line `settings-status-<module>-<id>`; a foreign module's fill of that region is refused; the agent still cannot dispatch the operator graph (`Provident-Electron/docs/guides/modules.md:415-431`).
3. **The vault + operator-admin secret write.** The vault is "THE CONFIDENTIAL-DATA PORT" (`vault.ts:1`); the isolated operator auth panel lives in its own `provident-ssr` scope "so the **app graph and the MCP endpoints cannot read the secrets**", every write admin-gated in the service (`src/renderer/auth-admin.ts:1-4`, D-582/A5b); `setProviderSecret` refuses a non-admin (`auth-forbidden`) and seals `provider:<providerId>:secret` (`service.ts:461-487`); generic refusals `secret-ref-invalid` / `secret-ref-refused` (`src/shared/refusal.ts:239-240`).
4. **Declared services = the operator-approved endpoint + credential-injection door.** A module declares `capabilities.services[]` `{name, endpoint, methods?, lifecycle?}`; **"the declaration is the allow-list and no URL position exists"** (`docs/guides/modules.md:624`); the operator's policy `<userData>/provident-services.json` (0600, read once at boot) carries `enabled`, the approved digest, an **override** (command/args/env/ready/checks) and a **redirect** (`mode:'remote'`, `endpoint`, `pathPrefix`, `headers`, **`auth: {header, scheme, secretRef}`**, `methods`) — and **"The secret itself is never in this file or the digest: `auth.secretRef` names a vault key"** (`docs/guides/services.md:12,81,83-99`). The module never sees the credential; the host injects the header (`docs/guides/modules.md:616-641,662`; L1 `docs/L1/modularity-rows.md:25`, C-17/D-350).
5. **Node's operator admin panel registry + caller-scoped vault.** `AdminRoutePanelPort` (`AdminRouteRegistration`/`AdminPanelRegistration`) is a **separate operator-origin HTTP registry**, not the frozen RPC census, requiring operator origin + `provident_operator_admin` cookie + CSRF + **fresh re-auth** + audit, never app/public/MCP/guest/viewer, with `admin-*` + `csrf-refused` + `admin-route-*`/`admin-panel-*` refuse names (`Provident-Node/strata/L2/security-auth/interface.md:151`; `realm-store-records/interface.md:110`; consumed by `host-runtime/interface.md:93`). Provider secret set/clear is an admin-origin UI route (`security-auth/interface.md:72`). Generic secret resolution: `resolveSecret(…)` with cross-owner refusals and ref-only audit (`security-auth/interface.md:69`; `shared-contracts/interface.md:647`); service `secretHeaders` is a **closed allowlist** with `{header, secretRef}` resolved host-side (`shared-contracts/interface.md:543`).
6. **Published host guides confirm the operator-origin posture to consumers.** `provident-webhost/docs/guides/admin-origin.md:3-24` (distinct operator origin; panels never embedded; admin-class ops only via operator-origin/stdio; the composed deployment is immutable) and `docs/guides/services.md:7,14` ("Secrets are read from the vault or secret references on the host").
7. **The two hosts are asymmetric on operator config** — Electron has the `capabilities.settings[]` frame; Node has **no settings door** in `MainHalfCtx` and no L2 owner for settings frame/fill (confirmed defect **F-24**, `Provident-Node/strata/L1/reviews/cross-doc-harness.md:274-282`). This is the single biggest mechanical obstacle to "the same config surface on both hosts".

### 2.5 What is NOT found (explicit)

- **No shared-config home exists anywhere in the suite.** Every config surface is per-app (`ctx.storage`, `capabilities.settings`) or per-host (`provident-operator-settings.json`, `provident-services.json`, `provident-limits.json`, the vault). The only cross-app shared *state* is Augur's event transport, Gnosis's document store and Astral's hosted content store — **none is a config store**. (grep over `Provident-Electron/src`, `Provident-Node/strata`, all app repos.)
- **No export/import of a provider registry** in Runestone (grep for provider export/import/bundle over `strata/L2/model-provider/**` finds none) and **no cross-app catalog** anywhere.
- **No tier concept in the registry of record**: Runestone's `model-provider` contract is FROZEN (approved 2026-12-22, `interface.md:3`) and has no `fast|mid|heavy|ultra` token; the tier mapping onto `ModelSelection` is Runestone's deferred unit **R1** (`unified-design-guide.md:1425`, `:145`).
- **No per-tool default-model override knob** (see §2.2).
- **No stored price-quote cache** for UDG-M11 (the check is selection-time and best-effort, `:947-967`).
- **No credential bridge across hosts**: Firmament forwards connections and stores no payloads (`Firmament/strata/L1/module-map.md:17-18`); the two vaults are unrelated (`Provident-Electron/src/main/auth/vault.ts`, `Provident-Node …/security-auth/interface.md:69`).
- **No suite identity shared by a local and a remote host** beyond the Solomon peer-trust phasing (`docs/decisions.md:25`) and the scoped service credentials (`astral:push`, `security-auth/interface.md:122`-range; `shared-contracts/interface.md:577`) — neither carries model config.

---

## 3. What is shared vs per-app — and the local-vs-remote resolution problem

### 3.1 The four layers, with a shareability verdict

| Layer | What it contains (verified shape) | Shareable? | Why / what blocks it |
| --- | --- | --- | --- |
| **1. The catalog** (non-secret) | provider kinds (`openai-compatible \| anthropic \| ollama \| fake-deterministic`); provider ids, labels, `endpointAlias?`, `endpointOrigin?`, `requiresCredential`, `enabled`; `models: {modelId, label, contextWindow?, maxOutputTokens?}[]`; the **tier→model default table**; availability; optionally cached price quotes (not built today) | **Yes, in principle** — with a caveat: the **operator-approved endpoint allowlist** and **local-provider base URLs** are named in the carve-out (`docs/decisions.md:28`; `unified-design-guide.md:843-845`), so the catalog's *distribution channel* must be GUI/operator-only, never MCP-settable or MCP-readable | Needs a home (§4), a schema version, and a per-host **approval** so a receiving host's operator still owns its allowlist |
| **2. Tier→model defaults** (`fast`/`mid`/`heavy`/`ultra`) | the provider default table is **config, not contract** (UDG-M3 `:918-945`); the tier vocabulary is the contract (UDG-M1 `:859-867`) | **Yes as a *default*; no as an override of the per-app record** | UDG-L8 (`:660-666`) explicitly makes the tier→model mapping per-app, per-instance, "**not suite-wide**". Sharing requires amending that sentence and defining precedence (per-app override > shared default) |
| **3. Credential aliases** (references) | `credentialAliasId` on a `ModelSelection`/`ProviderConfigEntry`; `endpointAlias`; on Electron a *vault key name* (`provider:<id>:secret`, `service:<x>`); on Node a `secretRef` resolved under a **caller-owner-scoped** namespace | **Shareable as names only** | An alias id is meaningless on another host unless that host's vault holds the same key. Node refuses a cross-owner/unowned ref (`secret-ref-refused`, `security-auth/interface.md:69`), so a shared alias namespace has to be *re-created per host* by that host's operator |
| **4. The secrets** | Electron: OS keyring (`safeStorage`) or explicit passphrase vault, ciphertext-only, isolated from the app graph and MCP; Node: vault via `resolveSecret`, values only in `SecretValueRegistry`-guarded memory | **No — never** | Vault isolation + the carve-out; no transport exists that could carry them (§3.3) |

### 3.2 What "the alternate model has had its provider configured before elsewhere in the Suite" can and cannot mean

The user's assumption is **load-bearing for the ask**, and the facts split it:

- **The *catalog entry*** (provider id, kind, label, endpoint origin/alias, model id, tier, price band) **can** be had from elsewhere — it is non-secret and the registry of record already models it read-only and sanitized (`interface.md:89,127-139`).
- **The *endpoint allowlist*** can be *shown* elsewhere but **cannot take effect** on a receiving host without that host's operator approving it: the service declaration is the allow-list and the operator's `provident-services.json` holds the approved endpoint + digest (`docs/guides/services.md:12,78-81`); the carve-out makes the allowlist a GUI-only operator act.
- **The *credential*** cannot be had from elsewhere at all, on today's mechanisms. So "configured before elsewhere" holds **per host**: on the local machine a model configured for one app can serve another **if the apps share a catalog and the same vault**; on a remote host the operator configures the provider **once for that host** (one act per host, not one per app), which still delivers most of the ask ("no repeat details per individual Suite app") without a secret-egress bridge.

### 3.3 The remote-hosted resolution problem — three paths and what blocks each

| Path | Mechanism today | What blocks it |
| --- | --- | --- |
| **(i) Per-deployment operator entry (status quo + a catalog import)** | the remote host's own operator origin: a Node operator admin panel on `AdminRoutePanelPort` (`security-auth/interface.md:151`) and its own vault (`resolveSecret`) / `provident-services.json`-shaped policy (`docs/guides/services.md:7,14`) | **F-24**: Node has no module settings surface at all (cross-doc-harness:274-282), so the *import* UI must be an admin panel route registered by the app — extra work per app, and a parity gap with Electron's `capabilities.settings[]` |
| **(ii) Push the secret over the bridge** | none exists. Firmament's bridge-gateway forwards **request/response streams to local targets** and `control-store` stores **no payload/cache** (`Firmament/strata/L1/module-map.md:17-18`); `FIRMAMENT-DATAFLOW` says the endpoint "forwards connections to the local host **without storing/relaying the data**" (`docs/decisions.md:20`) | it would be a **new secret-egress capability** in a component that is currently **EXEMPT** from the UDG (`unified-design-guide.md:1432`), plus a carve-out addition; also the bridge's job is a *tunnel*, not a config transport |
| **(iii) A call-time broker on the local host** | would be a new forwarded target behind the tunnel (the tunnel could reach it) | makes the local machine the availability dependency of the remote app (**D2 inverted**); makes the local vault a network-reachable secret authority; requires per-principal auth + ref-only audit; **no contract exists** (nothing in Firmament/Astral/Provident-Node models a config broker) |

**Answer to "can Augur carry a model catalog?":** Augur's event envelope is `{channel, type, payload, schema_version, …}` where "the `payload` object's schema is owned by the **source tool**… **Augur does NOT validate payload contents** beyond requiring `payload` to be a JSON object" (`docs/specs/augur.md:178-182`), and Augur is **primarily local** transport (`docs/decisions.md:18`) that no app may require for core local function (`docs/architecture-overview.md:249-253`; checkable UDR-19 `unified-design-guide.md:1502`: *"run an app's core workflow with Augur stopped"*). So Augur can be **at most a change-notification / optional sync channel** for a catalog whose authority lives elsewhere — never the only source, and never the credential path. Also, Augur's own MCP surface can publish/subscribe (dashboard = GUI counterpart of every MCP tool, `docs/specs/augur.md:293-295`), so an *endpoint allowlist* riding an event would risk leaking a carved-out datum over MCP unless the event carries names/ids only.

### 3.4 The override-semantics gap, precisely

What the ask describes — *"the app can override the default (ex. Astrographer replacing a strong coding agent with one that scores better on writing copy)"* — maps onto the contract in **three separable pieces**, only two of which exist:

1. **exists** — a *custom model* `{providerId, modelId}` bounded only by the operator's approved-provider set (UDG-M1 `:867`, UDG-M2 `:878-879`);
2. **exists** — a per-call tier shift bounded by `[tierFloor, tierCeiling]`, plus the `ultra` promotion (UDG-M2 `:875-884`, UDG-M10 `:890-914`);
3. **does NOT exist** — a **per-tool default override** (an operator/user-configurable default that replaces the tool spec's `tierDefault`/model for that tool), and **no catalog to pick from** (there is nothing to name a model "known elsewhere" against).

Two further facts bound the example: **Astrographer has no generative tool today** (embeddings only — see §2.3), and its suite contract `docs/specs/astrographer.md` has no AI/provider section at all (grep for `provider|model|tier|embedding` over that spec returns only document-model prose), so it is **stale against `GNOSIS-ENGINE`** and is exactly the deferred unit **U2 → U5** (`unified-design-guide.md:135,138,1421`). Any override story for Astrographer lands on top of that resync.

**Reconciliation the amendment must state** (for the review gate to decide, not this note): the override must be bounded by `[tierFloor, tierCeiling]` (so an operator ceiling still caps it), must not change authority (UDG-M6), must be recorded (a call record carries the resolved tier — the UDG-M10 record shape `{tier, promotedFrom}` is the precedent, `:900-903`), must fail closed (`no-provider-configured` when the host cannot resolve the chosen model's provider — UDG-M5), must not silently re-tier (no cross-tier fallback), and must still fire `ModelPricingOutOfBand` at selection when the chosen model is out of band (UDG-M11).

---

## 4. Options A–F

Summary first, then the detail. "Sharing" = whether a *local* and a *remote-hosted* app can read the same config.

| | Option | Sharing (local ↔ remote) | D4/carve-out posture | D2/D3 fit | Contract change | Effort / risk |
| --- | --- | --- | --- | --- | --- | --- |
| **A** | Suite-level model-registry service | yes (network) | new secret/catalog authority; needs its own carve-out | **D2 at risk** (Layer-3 required for core AI function) | heaviest (new component spec + amendments) | high / high |
| **B** | Shared catalog **file** + per-host keychain | yes on one host; remote = operator import | clean (no secret leaves a host) | clean (no service required) | UDG-M7/L8/L9 + carve-out | low-med / med |
| **C** | **Generic** (AI-free) shared-config + secret-ref capability in the foundation | yes on one host; remote = same pattern, per host | strongest (host-native vault + operator origin) | clean | reopens the **foundation corpus** (the rejected path) | high / high |
| **D** | Augur-mediated catalog distribution | partial (Augur must be reachable) | carve-out leak risk unless ids only | **fails D2/UDR-19** as sole source | new payload contract with no owner | med / med-high |
| **E** | Export/import **bundle** between per-app registries | yes (a file, so host-agnostic) | clean | clean | UDG-M7 + new rows | **low / low** |
| **F** | Local credential/catalog **broker** at call time (Firmament mTLS) | yes (live, for both catalog *and* secrets) | **highest risk** (vault becomes network-reachable) | **D2 inverted** (remote depends on local) | new broker contract + two exempt components + carve-out | highest / highest |

### A — A suite-level model-registry service (new shared backend, or a feature of an existing Layer-3 one)

- **Shape.** A service owning a `ProviderRegistryRecord`-shaped catalog; apps query it at startup / at call time; the operator configures it once.
- **Local + remote.** Both local Electron apps and remote webhosts reach it over HTTP. That is the *only* option that gives a single live source for both, without copying.
- **Security.** If it serves the **non-secret catalog only**, the credential question stays per-host (same as B/E) but the service now holds the **operator-approved endpoint allowlist** — a carved-out datum (`docs/decisions.md:28`) — so the service becomes a new security-configuration authority and needs its own credential/endpoint custody story. If it also brokers **calls** or **secrets**, it is a credential broker and lands on Option F's attack surface.
- **D2/D3.** D3-positive (a new interconnection); **D2-negative** as the *sole* source: an app that cannot start without it makes a Layer-3 service required for core function (`docs/architecture-overview.md:249-253`). Mitigable only by mandating a local fallback (which re-creates B anyway). Alchemist is the nearest existing Layer-3 home, but its pinned scope is a **Provident-Cordis plugin repository** (`docs/architecture-overview.md:149`) — hosting a model catalog there extends ALCHemist's scope, and Alchemist is **PLANNED** with an open plugin-format question (`docs/pending.md:36`).
- **Contract changes.** Amend UDG-M7 (supersede "stays per app"), UDG-L8 (tier→model not suite-wide), UDG-L9 (home), the carve-out list (a new item: the catalog service's own auth + its endpoint allowlist custody), the `architecture-overview.md` §4 registry and §5 layering (a new Layer-3 role), plus a new component contract.
- **Effort / risk.** Highest. New service + new contract + a D2 exception + a new trust boundary, in a repo family where nothing like it exists.
- **Assumes.** The user accepts a Layer-3 dependent AI config path (a D2 exception); and that a shared catalog may legitimately carry an endpoint allowlist.

### B — A shared catalog **file** + the OS keychain/vault, read by local apps and deployed/imported to remote hosts

- **Shape.** One schema-versioned, revision-stamped **non-secret** catalog document at an operator-chosen path outside per-app `userData` (each app's `ctx.storage`/settings record is per-app today — `docs/guides/modules.md:323` — so no shared path exists yet). Each app keeps its **own** per-app registry as the *binding*: it reads the catalog by reference and must have the provider's endpoint approved and credential present on **this** host. Secrets stay in the host's keychain/vault unchanged.
- **Local + remote.** Local apps read the file directly. A remote host gets it by **operator import** of the same file (§4 E); the remote host's operator still approves endpoints and supplies the credential once per host.
- **Security.** Cleanest posture after C: no secret ever leaves a host; the file is an operator artifact, **never MCP-settable and never MCP-readable** (it carries the endpoint allowlist, carve-out item 3); the existing `secret-ref-invalid` / `secret-ref-refused` / `admin-*` families cover the write path; a malformed or stale-revision file is refused by name (reuse `SchemaMismatch` / `ValidationError`).
- **D2/D3.** Fully D2-clean (no service; the file is local; no Augur/Firmament dependency). D3-neutral-to-positive: it is a genuine feature crossover between apps without a paywall.
- **Contract changes.** UDG-M7 (a **shared catalog** beside the per-app registry; the foundation-registry rejection stands untouched), UDG-L8 (the tier→model mapping gains a suite default with the per-app record as override), UDG-L9 (a new home line for the catalog), the carve-out list (the catalog document joins item 3), §5 matrix (the owning app's unit + "reads the shared catalog" in each app unit), §6 register (UDR-10/14/15/28 + new rows).
- **Effort / risk.** Low-to-medium: a schema, a load/merge precedence, an audit record, a per-app override surface. **Risks:** (i) the suite has **no shared config path convention** — a new decision; (ii) a file at a shared path is writable by the owning app only, so the "who writes it" question must be answered (the registry of record — Runestone — is the natural owner, but its corpus is frozen and its tier mapping is already the deferred R1 unit); (iii) drift between hosts with no reconciliation story — needs provenance stamping on import.
- **Assumes.** That the operator accepts a file as the catalog carrier on the local machine (and an import on a remote host), and that the per-app registry remains authoritative for *this host's* binding.

### C — A **generic** secret/catalog capability in the Provident foundation (no AI concept)

- **Shape.** Two *generic* additions, both AI-free: (i) an operator-owned, no-MCP-path **shared config record** that more than one module/app on a host can read (today the operator storeroom is host-owned and single-purpose and "the host pins no value store" for module settings — `docs/guides/modules.md:419`; a downstream module cannot obtain a no-MCP-path store today, `unified-design-guide.md:1638-1640` → **F2**); and/or (ii) a declared **secret-reference door** for a module's main half (today a module only gets a vault credential *indirectly*, through `ctx.service(name)` + the operator's `provident-services.json` `auth.secretRef`, `docs/guides/services.md:81-99`; the Node side already has a generic caller-scoped `resolveSecret`, `security-auth/interface.md:69`).
- **Local + remote.** Same-host sharing is direct and host-native (Electron: the storeroom record; Node: an operator-origin record behind the admin panel registry). A remote host gets its own record from its own operator — potentially seeded by the same import as B.
- **Security.** The strongest: no cross-host data movement; the host's own vault with its own owner-scoped namespaces; the operator origin + audit + fresh re-auth on Node (`security-auth/interface.md:151`). A generic shared-config root is not a secret and not an AI concept, so **ACP-11/UDR-11's "the foundation grep is 0" check survives** and the *rationale* for rejecting L0-V7(b) ("the foundation has zero AI concept") is not contradicted — the rejection was of promoting an **AI registry**.
- **D2/D3.** Fully clean.
- **Contract changes.** UDG-M7 (a foundation **generic** config/secret capability is permitted; an AI registry still is not), UDG-L9 (the home + the F2 extension point), §5 matrix foundation row, **plus a Provident-Electron and Provident-Node corpus change** (their own units, red→green, parity), and **F-24 resolved** on the Node side.
- **Effort / risk.** High: it **reopens the foundation corpus** the review warned about (`review:469`) and needs twin work on both hosts where the two host surfaces are currently asymmetric (F-24).
- **Assumes.** The suite is willing to spend a foundation release on a generic shared-config/secret door, and the user accepts that the shared artifact is *not* an AI registry.

### D — Augur-mediated catalog distribution (events carry the non-secret catalog; credentials stay local)

- **Shape.** One app publishes a `catalog-changed` event on an Augur channel; subscribers cache it locally.
- **Local + remote.** Works only where Augur is reachable. Augur is **primarily local** (`docs/decisions.md:18`) and additive; a remote-hosted app would need its own reachable Augur.
- **Security.** Non-secret only is fine, **but** the endpoint allowlist is carved out and Augur's MCP surface can publish/subscribe (`docs/specs/augur.md:293-295`) — so the payload must carry ids/names only and never the allowlist, with a new checkable.
- **D2/D3.** **Fails D2 as a sole source**: UDR-19's checkable is literally *"run an app's core workflow with Augur stopped"* (`unified-design-guide.md:1502`). Usable only as a change notification for a catalog whose authority is a file/bundle/record.
- **Contract changes.** A new Augur payload contract with an owner (today "the payload schema is owned by the source tool", `docs/specs/augur.md:178-182`, so a cross-app payload has no owner), plus UDG-M7.
- **Effort / risk.** Medium; the risk is architectural (a D2-failing source of truth + an ownerless payload).
- **Assumes.** Augur is deployed and reachable for both hosts, and a suite-level event payload contract is acceptable.

### E — Export/import **bundle** between per-app registries (a "registry of registries")

- **Shape.** An operator-initiated **export** of a non-secret, schema-versioned, digest-stamped catalog bundle from one app's registry, and an **import** into another app's own operator settings surface. Each app keeps its own registry; the bundle is a *suggestion* the receiving operator adopts. `credentialAliasId`s and `endpointAlias`es travel as **names only**; a value never travels.
- **Local + remote.** **Host-agnostic by construction** — a file is the same on a local machine and on a VPS, and the receiving surface is each host's existing operator surface (Electron settings section; Node admin panel — subject to F-24).
- **Security.** Minimal new surface. Import is operator-only, audited, and **refused** if malformed or if it would widen the receiving host's endpoint allowlist without that operator's explicit act (the `provident-services.json` approve-digest pattern, `docs/guides/services.md:78-81`, is the precedent). No service, no foundation change, no cross-host secret.
- **D2/D3.** Clean; the export/import is a genuine D3 crossover.
- **Contract changes.** UDG-M7 gains a bundle-import clause (what a bundle may contain: no credential values, alias ids only; what it may not do: take effect without the receiving operator); §6 gains new rows (see §5.4); the importing app's unit gains the import surface.
- **Effort / risk.** **Lowest.** Risks: alias-id collisions across hosts; drift (define precedence + stamp provenance + a revision); an import that silently changes which endpoint a model resolves to (mitigated by the approve-digest rule).
- **Assumes.** An operator runs the export/import; the catalog's authority is per-host after import.

### F — A local credential/catalog **broker** queried at call time (remote-hosted apps over mTLS via Firmament)

- **Shape.** A local broker on the operator's machine holds the vault + catalog; remote-hosted apps call it over the mTLS bridge to resolve a credential or to have the provider call performed for them.
- **Local + remote.** The only option that gives a remote host *live use* of local secrets without copying them.
- **Security.** **Strongest new attack surface in the set**: the local vault becomes network-reachable; it needs per-principal auth, ref-only audit, no-value-return (a completed call, not a secret), bounded request/response, and its own carve-out entry. Firmament is currently **EXEMPT** from the UDG (`unified-design-guide.md:1432`) and its `control-store` deliberately holds no payloads (`Firmament/strata/L1/module-map.md:17`).
- **D2/D3.** **D2 inverted**: the remote app depends on the local host's availability; a local-first suite gains a cloud→local availability dependency.
- **Contract changes.** A new broker contract, a Firmament/Astral bridge addition, a carve-out addition (the broker's auth), and new register rows ("no secret leaves the vault"; "a remote call is per-call and ref-only audited").
- **Effort / risk.** Highest; two currently-exempt components and a new credential authority.
- **Assumes.** The user is willing to make a local vault network-reachable to satisfy "configured before elsewhere" literally across hosts.

---

## 5. Recommendation

### 5.1 Recommended: **B + E as one shape** — a shared **non-secret catalog document** with an **operator export/import bundle**, beside the per-app registries; credentials stay per-host in each host's own vault under shared alias names

**Why this one:**

1. **It answers the four sub-questions without touching a single constitutional constraint.** The catalog is non-secret, so the carve-out is respected by *construction* (nothing to leak); the vault stays where the foundation already isolates it (`Provident-Electron/src/main/auth/vault.ts`, `Provident-Node …/security-auth/interface.md:69`); no Layer-3 service is required, so D2's "applications do NOT depend on the interconnection layer for their core local function" (`docs/architecture-overview.md:249-253`) is untouched; the file/bundle is D3-positive crossover and D1-neutral.
2. **It is host-agnostic for free.** A file is the one artifact that behaves identically on an Electron local install and a `provident-webhost` VPS — which is what "shared across both local- and remote-hosted apps" can actually mean today (§3.2, §3.3).
3. **It preserves the prior rejection.** UDG-M7's foundation-registry rejection and ACP-11/UDR-11 stay intact: the foundation gains **no** AI concept, and the catalog is an *app-level operator artifact* — the registry of record (Runestone) owns it, cited not restated.
4. **It is the smallest contract delta** of the six (§5.3), and it composes: the bundle is a strict subset of the file, so the import machinery serves both local seeding and remote deployment.
5. **It gives the override the only thing it actually lacks.** The contract already has a custom model and an approved-provider set; what it lacks is a *stable catalog id* to name a model by and a *per-tool default override* knob. Both are small additions on top of a catalog.
6. **It keeps the pricing check honest.** Cached price quotes can ride the catalog as *quotes with an `at` stamp* — no new data surface beyond the document, and the UDG-M11 rule (warn, never refuse; no network ⇒ no warning) is unchanged.

**What the recommendation explicitly does NOT promise** (state this in the proposal so the user is not surprised): on a **remote host**, the *credential* is still entered once **per host** by that host's operator. The ask's parenthetical — "assuming the alternate model has had its provider configured before elsewhere in the Suite" — is satisfied across *apps on one host* and across *hosts only after one operator act per host*. Delivering literal cross-host credential use requires Option F (or A-with-credential-broking), which §4 recommends against on D2 + attack-surface grounds.

### 5.2 Fallback: **C-lite** — the *generic*, AI-free foundation capability

If the user judges a shared file path too fragile across OS/user profiles, take the generic foundation route instead: a **named, operator-owned, no-MCP-path shared config record** plus a declared main-half **secret-reference door**, both AI-free (zero `ai|llm|tier` tokens), which turns the catalog document from a file into a host-native record with the existing no-MCP-path guarantee on Electron and the operator-origin + fresh-reauth guarantee on Node (`security-auth/interface.md:151`). It costs a foundation release (Provident-Electron + Provident-Node twin units), resolves **F2** (`unified-design-guide.md:1638-1640`) and forces **F-24** (`cross-doc-harness.md:274-282`) to be fixed — and it does not contradict the L0-V7(b) rejection as long as the record is generic.

### 5.3 The exact contract changes either option implies

| # | Document / row | What is superseded | New shape proposed (for the review gate to rule on) |
| --- | --- | --- | --- |
| 1 | **`docs/specs/unified-design-guide.md` §4.3.7 — UDG-M7** (`:1006-1019`) | *"The provider/model registry, credential aliases and endpoint allowlists stay **per app** — the suite decision is naming only"* | Add a **shared model catalog** beside the per-app registry: a read-only, non-secret, schema-versioned catalog (provider kinds, provider ids, labels, sanitized endpoint origins/aliases, model descriptors, tier→model defaults, optional price quotes with `at` stamps). The per-app registry stays the **host binding**: it must approve each catalog endpoint and hold the credential. **The foundation-registry rejection stands** (the catalog is an app-level operator artifact, never a foundation package). Keep the `admin-*`/`UnknownField` refusals and the "no raw credential in arguments, results, logs, or artifacts" checkable. |
| 2 | **UDG-L8** (`:660-666`) | *"the tier→model mapping … per-app settings — one value per app instance per profile; not per-user, not per-deployment, **not suite-wide**"* | The tier→model mapping gains a **suite default** read from the catalog, with the app's own operator record as the **override**; still operator-owned, admin-gated, audited, per-instance. Precedence must be stated as a total order: per-app operator override › catalog default › configured-but-absent ⇒ `ModelTierUnavailable {reason:'no-provider-configured'}`. The **tier vocabulary is untouched** (`fast < mid < heavy < ultra`). |
| 3 | **UDG-L9** (`:668-687`) | the home is the host's operator settings surface only | Add the catalog's **home**: authored/exported on the owning app's operator section (Electron `capabilities.settings[]`), imported on the receiving app's operator surface (Electron settings section; Node operator admin panel on `AdminRoutePanelPort`) — and state that the catalog document/bundle is a **carve-out artifact** (never MCP-settable, never MCP-readable). |
| 4 | **§4.2.8 item 3 + `D4-CARVEOUT-SCOPE`** (`unified-design-guide.md:843-845`; `docs/decisions.md:28`) | the credential/endpoint group names keys, aliases, allowlists, local-provider base URLs | Add **"the shared model catalog document and its export/import bundle"** to item 3, on the ground that it carries the operator-approved endpoint/origin allowlist and local-provider base URLs. |
| 5 | **UDG-M2** (`:875-888`) — new rule (name TBD by the spec gate) | no per-tool *default* override exists; only the tool spec's `tierDefault` and a per-call shift/custom model | Add an **app/operator per-tool default override**: it names a **catalog-known** model (stable catalog id → `{providerId, modelId}`), is bounded by `[tierFloor, tierCeiling]` and by the operator's approved-provider set, is recorded on the call record (the UDG-M10 record shape is the precedent), never changes authority (UDG-M6), fails closed (`no-provider-configured`/`model-not-found`), never falls back across tiers, and still fires `ModelPricingOutOfBand` at selection. |
| 6 | **§4.6 UDG-S3** (`:1236-1245`) — optional | the setup flow "proceeds to request provider details — provider kind, endpoint, credential alias, tier→model mapping" | Option: the flow's `requesting-provider-details` state may be satisfied by **adopting the shared catalog** (+ local endpoint approval + credential), keeping `SetupProviderRequired` intact. |
| 7 | **§5 amendment matrix** (`:1413-1446`) | Runestone AMENDS via a new `docs/specs/runestone.md` (U9); each app unit adds the level/tier | Runestone's `runestone.md` (U9) owns the **catalog document + export/import**; every AI-bearing app unit (U3–U9) adds "reads the shared catalog and the per-app override"; the Node import surface depends on **F-24** being closed (an admin-panel route per app, or a Node settings equivalent). **No D5 is created.** |
| 8 | **§6 Property register** (`:1480-1521`) | — | Touch UDR-10 (catalog is GUI-only), UDR-14 (fail-closed on a catalog id the host cannot resolve), UDR-15 (the catalog joins the credential/endpoint carve-out), UDR-28 (a catalog default may not resolve to a hosted endpoint without the host's recorded opt-in — the catalog is labelled config). Add new rows (candidate list §5.4). |
| 9 | **`docs/specs/unified-design-guide.md` §7.2** (`:1635-1654`) | the F2 / no-MCP-path record home is "not established" | If the fallback (C-lite) is chosen, F2 stops being conditional and becomes a foundation unit; if the recommendation is chosen, F2 stays conditional and the catalog is an app artifact. |
| 10 | **`docs/architecture-overview.md` §4/§6, `docs/integration-matrix.md` §5, `docs/decisions.md`, `docs/pending.md`, `docs/next-steps.md`** | per the UDG's own landing set (`:137-121`) | A pointer in §6, no restatement; a new decision row for the catalog; S2-style tracker row for the proposal; the §5 parity note is unchanged (no D4 narrowing is added). |

### 5.4 Candidate properties this research suggests for the review gate (intent only — the SpecWriter maps them to register rows or dismisses them)

- **IM** — a catalog document or bundle **never** contains a secret value; only alias **ids**/names. (Violation: scan a catalog for any credential-shaped field; grep the export path.)
- **IM** — the catalog document/bundle is **not MCP-settable and not MCP-readable** (carve-out item 3). (Violation: MCP sweep for a catalog tool.)
- **IM** — an override names a **catalog id**, never a raw endpoint or credential; an unknown id refuses `ModelTierUnavailable`/`ValidationError`.
- **TP** — a host without the credential/approval for the overridden model fails closed with `no-provider-configured` and **never** falls back to another tier or model (UDG-M5).
- **IM** — an import **never** widens the receiving host's endpoint allowlist without that host's operator act (approve-digest precedent, `docs/guides/services.md:78-81`).
- **SM** — precedence is total and deterministic: per-app override › catalog default › refusal.
- **IM** — the tier→model mapping's *effective* value is audited like the level (UDG-L13's audit ring), including which source (override or catalog default) supplied it.
- **IM/TP** — a catalog default never resolves to a hosted provider without the host's recorded opt-in (UDG-M4/UDR-28 unchanged).
- **IM** — `ultra` promotion semantics, the pricing warning, and tier-invariance of refusals are unchanged by the catalog (UDG-M10/M11/M6 untouched).

### 5.5 Top risks and gaps

1. **The literal ask cannot be fully satisfied without a secret-egress bridge.** Cross-host *credential* reuse = Option F (or A-with-brokering). The recommendation deliberately stops at *catalog/alias* sharing + per-host credential entry. **The user must rule on this.**
2. **No shared-config home exists in the suite** (§2.5) — the catalog's at-rest location is a new decision, and the only two candidates are an operator-chosen file path (B) or a foundation capability (C, corpus reopen).
3. **The foundation corpus reopen** was already refused once for an AI registry (`review:469`); Option C reopens it for a *generic* capability and must carry the twin work + F-24 + F2.
4. **Host asymmetry (F-24)** — the remote-hosted import surface does not exist on Node today; every app would need an admin-panel route registered through `AdminRoutePanelPort`, or Node needs the settings door.
5. **Runestone's corpus is FROZEN (2026-12-22)** and its tier mapping is already the deferred R1 unit, so making Runestone the catalog owner adds to a corpus that is meant to be delta-only.
6. **Alias-id semantics across hosts** — Electron vault keys (`provider:<id>:secret`, `service:<x>`) and Node's owner-scoped `secretRef` are different namespaces; a shared alias id has to be *re-materialized* per host, and Node refuses cross-owner refs `secret-ref-refused`.
7. **Astrographer's example is spec-stale** — no generative surface, and its suite spec is stale against `GNOSIS-ENGINE` (U2 resync precedes U5). The override story must not assume an Astrographer generative tool that does not exist yet.
8. **Drift between hosts** with no reconciliation story (needs provenance + revision + an import record per host).
9. **The pricing cache is new data** if the catalog carries quotes — `at` stamps and the "warn only, never refuse" rule must be kept.

---

## 6. Open questions for the user

1. **Does "the same config shared across both local- and remote-hosted apps" mean a *catalog* copied/imported per host with that host's operator approval, or a *live* query from a remote app back to the local machine?** The suite has no live config transport (Firmament forwards connections and stores no payloads, `Firmament/strata/L1/module-map.md:17`), so the second meaning is Option F — a D2 inversion and a network-reachable vault. Which does the user want?
2. **Is per-host credential entry acceptable?** The recommendation delivers "configure once for the whole suite" for the catalog, the tier defaults and the alias names, and "once per host" for the secret. Literal cross-host credential reuse needs Option F. Which promise does the user want to make?
3. **Where should the catalog live at rest** — an operator-chosen shared file (B/E), or a new *generic* foundation capability (C, reopening the Provident corpus and resolving F2/F-24)? Both are compatible with the D4 carve-out; they differ in cost and in who owns the path.
4. **May the tier→model mapping become suite-wide?** That amends UDG-L8's explicit "not suite-wide" sentence — and, on conflict, does the app's own record win over the catalog default, or the reverse?
5. **Should an app be able to override a *tool's default model*** (a per-tool default override), or only make per-call choices as today (custom model + tier shift)? The contract has no per-tool default override knob (grep over the UDG: none).
6. **Should the catalog carry cached price quotes** for the UDG-M11 bands, or stay selection-time-lookup only (as today)? A cache is a new non-secret data surface with staleness semantics.
7. **Who owns the catalog and its export** — Runestone (the registry of record; frozen corpus, R1 already deferred) or a suite-level artifact with no app owner?
8. **Should a receiving host's operator be forced to approve each catalog revision** (the `provident-services.json` approved-digest pattern) before it takes effect?
9. **May an app override name a model whose provider is *not* configured on this host** (a dangling reference resolved later), or must it refuse immediately with `no-provider-configured`?
10. **For the remote-hosted import surface on Node**: accept a per-app admin-panel route through `AdminRoutePanelPort`, or fund a Node settings equivalent (closing F-24)?

---

## 7. Source list

**This repo (`Auspicion Suite/`):**

- `docs/specs/unified-design-guide.md` — §1.1 vocabulary (`:80-106`); §4.2.3 UDG-L8/L9/L12/L13 (`:658-720`); §4.2.8 carve-out additions (`:829-851`); §4.3.1–§4.3.9 (`:855-1054`) esp. UDG-M2 (`:875-888`), UDG-M3 (`:916-945`), UDG-M4 (`:969-983`), UDG-M5 (`:985-996`), UDG-M6 (`:998-1004`), **UDG-M7 (`:1006-1019`)**, UDG-M10 (`:890-914`), UDG-M11 (`:947-967`); §4.6 UDG-S3 (`:1236-1245`); §5 amendment matrix (`:1413-1446`); §6 Property register (`:1450-1521`, rows UDR-10/11/14/15/28/29/30); §6.3 dismissal (`:1522-1529`); §7.2 unverified (`:1633-1654`)
- `docs/specs/unified-design-guide-review.md` — L0-V7 (`:121`); C.1–C.5 (`:465-502`); rejection of a foundation registry (`:469`); ACP-11 (`:649`); §7.10 Ultra (`:1234-1279`); §7.11 provider slate + pricing (`:1283-1319`)
- `docs/research/2026-12-28-unified-design-guide-prior-art.md` (the provider-registry state, per-app AI surfaces, foundation pattern)
- `docs/decisions.md` — D1–D4 (`:13-16`), `AUGUR-SOLOMON-BOUNDARY` (`:18`), `FIRMAMENT-AUTH` (`:19`), `FIRMAMENT-DATAFLOW` (`:20`), `D2-CLARIFICATION` (`:21`), `SOLOMON-TRUST-PHASING` (`:25`), **`D4-CARVEOUT-SCOPE`** (`:28`), `MCP-SURFACE-DEFERRED` (`:29`), `NEW-COMPONENTS-3` (Alchemist, `:31`), `UNIFIED-DESIGN-GUIDE-001` (`:48`), `PROVIDENT-WEBHOST-0.1.1-PUBLICATION` (`:47`)
- `docs/architecture-overview.md` — §4 registry (`:114-153`), §5 layering (`:156-268`, Layer 3 `:225-247`, no-dependency-on-interconnection `:249-253`), §6 cross-cutting (`:270-318`)
- `docs/integration-matrix.md` — §4 interconnection design (`:134-200`), §5 MCP-GUI parity + the AI-tooling parity note (`:201-237`)
- `docs/pending.md` — S2 (landed), deferred items D11–D17, open item #11 (Alchemist plugin format)
- `docs/defects.md` (GAP-33/34/35; no existing shared-registry gap), `docs/HANDOFF.md`, `AGENTS.md` (D1–D4, gates)

**Adjacent repos:**

- `Runestone/`: `strata/L2/model-provider/{interface,detailed-plan,integration-cases}.md` + `L3/{design,attack-surface,unit-tests}.md`; `strata/canonical/contracts.json` (`:265-271` provider kinds + `credentialSource`, `:278` `operatorConfigPolicy`); `src/shared/runestone/types.ts:95-100` (`ModelProviderKind`, `ModelSelection`)
- `Provident-Electron/`: `docs/guides/modules.md` (`:415-431` settings section, `:616-641` services, `:323` module storage root); `docs/guides/services.md` (`:9-16`, `:78-81`, `:83-99` override/redirect/`auth.secretRef`); `docs/L1/modularity-rows.md:25` (C-17/D-350); `docs/L2/security-store-storeroom/interface.md` (`:17`, `:21-22`); `docs/L2/secure-panels/persistence.md:11-15`; `src/main/operator-settings/index.ts:1-30`; `src/main/auth/vault.ts:1-27,51-52`; `src/main/auth/service.ts:461-487`; `src/renderer/auth-admin.ts:1-4`; `src/shared/refusal.ts:239-240`; `src/main/main.ts:961,1427`
- `Provident-Node/`: `strata/L2/security-auth/interface.md` (`:69` vault/secrets, `:72` admin-origin routes, `:149` TLS/cert refs, `:151` `AdminRoutePanelPort`); `strata/L2/shared-contracts/interface.md` (`:423` redaction/`SecretValueRegistry`, `:543` `secretHeaders`, `:647` `SecurityAuthPort.resolveSecret`); `strata/L2/module-system/interface.md:74` (tool exposure metadata); `strata/L2/realm-store-records/interface.md:110` (admin registry separation); `strata/L2/host-runtime/interface.md:93` (admin dispatch); `strata/canonical/{contracts.json,refusals.json,limits.json}` (`vault-locked`/`vault-unavailable`, `auth.vaultStoreMaxBytes`); `strata/L1/reviews/cross-doc-harness.md:274-282` (**F-24**)
- `Provident-Node` published consumer guides (via `Astral/node_modules/provident-webhost/docs/guides/`): `admin-origin.md:3-24`; `services.md:7,14`; `public-hosting.md:12`; `astral-foundation-extensions.md:39,41,52`; `trust.md:31`
- `Provident-Storeroom/`: `bindings/js/index.d.ts:9-21,66-86` (`storeCreate`, 14 members), `:170,179` (addresses, tiers)
- `Augur/`: `docs/specs/augur-console.md:169-173,252` (host operator settings/vault/secret-ref); this repo's `docs/specs/augur.md:56-58,178-182,206-222,287-306`
- `Firmament/`: `strata/L1/module-map.md:17-18,22` (control-store: no payload storage/cache; bridge-gateway: forwarding streams; operator-console)
- `Astrographer/`: `src/main/embeddings.ts:93-103,105-110,175,966`; `src/main/main.ts:276-294`
- `Gnosis/`: `src/bin/gnosis_server.rs:2738-2774`; `src/bin/gnosis_eval.rs:68-81`; `src/bin/gnosis_relate_server.rs:14,39-40`; `src/wire/{graph,ontology}.rs` (no credential support)
- `Emerald/`: `src/shared/emerald/ports.ts:497`; `src/modules/emerald-intelligence/embeddings.ts:9,79-89,121`
- `Zodiac/`: `src/**` (grep: no LLM/provider config); `docs/specs/zodiac.md:230`
- `Astral/`: `docs/specs/astral.md`; `node_modules/provident-webhost/docs/guides/*`

---

*End of the intake research note — input to a future proposal on a centralized model/provider lookup. No decision, no tracker row, no file modified by this pass.*
