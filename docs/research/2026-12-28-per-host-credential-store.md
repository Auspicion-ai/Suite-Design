# Per-host model-provider credential store — can credentials be entered once per local machine / remote account?

**Date:** 2026-12-28
**Status:** INTAKE RESEARCH — answers the **Q-2 clarification** (`docs/specs/unified-design-guide-review.md:1623`): *"If possible without compromising security, credential entry once per local machine/remote account, not once per app."* Findings only — no design decided, no tracker/decision row written by this pass.
**Scope:** Read-only inspection of this repo plus `Provident-Electron`, `Provident-Node`, `Runestone` under `/media/ryanr/Shared Files/Projects/`. `glob`/`grep`/`read` only; **no builds, no tests, nothing modified**. Every claim carries a `repo/path:line` citation; "not found" is stated as not found. **No network access was available**: Electron's own `safeStorage` cross-app behaviour is flagged as *unverified* rather than asserted.
**Source list:** §8.

---

## 1. The question and scope

**The user's clarification (verbatim, `docs/specs/unified-design-guide-review.md:1623`):**

> "If possible without compromising security, credential entry once per local machine/remote account, not once per app."

The target is therefore a **per-host credential store**: one local machine (all local Provident apps on it) or one remote account/deployment (all remote-hosted apps on it), shared across the apps on that host, **not per app** — the "if possible without compromising security" qualifier being a requirement, not a wish. The carve-out is non-negotiable (`docs/decisions.md:28`; `docs/specs/unified-design-guide.md:843-845`): **GUI-only, operator-only, never MCP-settable or MCP-readable, admin-gated writes, ref-only logging.**

Five questions answered in order: (1) what Provident-Electron's vault is scoped to today (§2); (2) what Provident-Node's vault is scoped to today (§3); (3) what "once per host" would require — options A–E (§4); (4) the contract touchpoints and whether a foundation change is needed (§5–§6); (5) a recommendation or honest verdict (§5).

**Out of scope:** no design decision, no amendment text, no tracker edit. "Option" below means *a candidate carrying an acceptance predicate*, not a rule.

---

## 2. Provident-Electron vault facts

### 2.1 Where the vault file lives — per **app**, not per host

| Fact | Evidence |
| --- | --- |
| The vault is rooted at a `userDataDir` the caller supplies | `Provident-Electron/src/main/auth/vault.ts:29-36` (`VaultOptions.userDataDir`), `:92-93` (`join(options.userDataDir, SAFE_FILE)`) |
| That directory is `app.getPath('userData')` — Electron's per-**app-name** directory | `src/main/main.ts:698-702` (`createVault({userDataDir: app.getPath('userData'), …})`), `:703-705` (the auth service takes the same dir), `:1567-1576` (the passphrase switch builds a **second** vault in the same dir) |
| Two files, both under `<userData>/auth/` | `vault.ts:51-52` — `auth/vault-safe.json`, `auth/vault-passphrase.json`; the `auth/` file set is the host's documented set (`docs/web-host.md:24`) |
| **A whole-userData override exists as a CLI seam** | `src/main/main.ts:272-279` — `--provident-user-data=<dir>` → `app.setPath('userData', …)` before `app.whenReady()`, an "ADDITIVE SEAM" for booting a controlled profile |
| A suite app is its own Electron app with its own name | `Provident-Electron/package.json:2-3` (`provident-electron`); `Runestone/package.json:2` (`runestone`); each fork sets its own packaged identity (`docs/guides/forking.md:227-245`) |

**⇒ Two different Electron apps on one machine share nothing in the vault today.** Each has its own `userData`, its own `auth/vault-*.json`, its own operator record. The only per-user medium they have in common is the OS keychain that `safeStorage` talks to (and see §2.4).

### 2.2 Arms, refusals, and what is actually encrypted by what

| Fact | Evidence |
| --- | --- |
| Three arms | `vault.ts:19` — `VaultArm = 'safeStorage' \| 'passphrase' \| 'unavailable'`; resolution order `:96-116` |
| A `basic_text` backend is a **hard refusal** even when Electron reports encryption available | `vault.ts:101-103` (`getSelectedStorageBackend?.() === 'basic_text'` → `available = false`); comment `:1-3` (D-570) |
| No keyring ⇒ `unavailable` unless the operator opted into a passphrase | `vault.ts:114`; `VaultOptions.passphrase` `:32-35` (`forcePassphrase` `:34-35`) |
| **`safeStorage` encrypts each *entry*, not a vault key** | `vault.ts:127-147` (`encryptStringAsync`/`decryptString` per value), file shape `SafeFile.entries: Record<string,string>` `:38-42`, `seal` `:178-190` — the JSON holds per-key OS-encrypted ciphertext |
| The passphrase arm derives a key from the passphrase + a salt **stored in the file** (scrypt, AES-256-GCM per entry) | `vault.ts:43-48`, `:53-57`, `:149-171` |
| Files are 0600 in a 0700 dir, temp+rename, ciphertext only | `vault.ts:77-87`, `:1-4` |
| A passphrase can be supplied at boot from the environment | `src/main/main.ts:701` (`passphrase: process.env['PROVIDENT_VAULT_PASSPHRASE']`) — but **without** `forcePassphrase`, so where a keyring works the `safeStorage` arm wins and the passphrase file is ignored (`vault.ts:98`) |
| The panel's passphrase act re-keys every entry into the new vault | `src/main/auth/service.ts:629-648` (`setVaultPassphrase`: admin-gated, iterate `previous.keys()`, `open`, `next.seal`) |

**Consequence for Q-2:** the passphrase arm is the **only** arm whose decryption is app-independent (file + passphrase suffice, `vault.ts:152`/`:164`) — and it is the arm that is *not* the default. Whether the `safeStorage` arm can decrypt a file written by a *different* Electron app is **not established by anything in these repos** (the key's app-scoping is an Electron/OS property): this is an open verification, §7 Q-2.

### 2.3 Isolation boundary and the write door — and what the "provider" door actually seals

| Fact | Evidence |
| --- | --- |
| The vault is **THE CONFIDENTIAL-DATA PORT** | `vault.ts:1-4` (D-570, D-577/A4) |
| The operator auth settings panel is isolated in its own `provident-ssr` scope "so the app graph and the MCP endpoints cannot read the secrets"; the menu item only opens it, **every write is admin-gated in the service** | `src/renderer/auth-admin.ts:1-4`, `createIsolatedScope` import `:9`; bridge shape `:13-23` |
| The admin-gated writer | `src/main/auth/service.ts:461-491` — `setProviderSecret(providerId, secret)`: `roles.includes('admin')` else `auth-forbidden` (`:467-469`); the provider must be declared else `auth-provider-unknown` (`:470-474`); no vault ⇒ `auth-not-configured` (`:475-478`); value ≤ 4096 (`:479-482`); key `provider:<providerId>:secret` (`:483`); audited `provider.secret.set` / `provider.secret.clear` (`:462`, `:489`) |
| The read side is **masked** — sealed-or-not only, never a value | `service.ts:493-508` (`{ id, label, sealed: boolean }`) |
| Audit is an append-only 0600 file | `src/main/auth/agents.ts:148-149`; `docs/guides/auth.md:84-90` (`auth/audit.jsonl`) |
| **But `providerConfigs()` is the OIDC/OAUTH2 *sign-in* provider set**, not a model-provider registry | `service.ts:198-223` (module `capabilities.auth.providers` + `app.auth.json` entries restricted to `mode: 'oidc' \| 'oauth2'` at `:209`); module-declared ids are namespaced `module:<module>.<id>` and require issuer+clientId (`src/main/auth/oidc.ts:331-351`) |
| Other vault keys written today | `refresh:<providerId>` (OIDC refresh token, `service.ts:444`), `control:<kid>` (Ed25519 control key pair, `src/main/main.ts:1427`) |
| A **module service** credential is the one model-shaped door: the operator's `provident-services.json` override names `auth: {header, scheme, secretRef}` and the host reads `vault.open(secretRef)` | `docs/guides/services.md:81`, `:91` (`"secretRef": "service:db"`); `src/main/modules/service-config.ts:31`, `:170`, `:378`; `src/main/main.ts:961` (`readSecret: (key) => vault.open(key)`); `src/main/modules/service-lifecycle.ts:641-645` (missing ⇒ `service-auth-unavailable`) |
| The operator's services panel write is `enable \| disable \| approve` only — **no value field** | `docs/guides/services.md:117-122` |
| No MCP tool writes or reads any of this | `src/main/mcp-server.ts` `ALL_TOOLS` contains no auth/secret entry (grep for `setProviderSecret` over `src/main`: only `service.ts`) |

**⇒ The finding that changes the shape of Q-2:** on Provident-Electron **there is no operator door today to seal a *model-provider* API key into the vault at all.** The admin-gated `setProviderSecret` is scoped to declared OIDC/OAuth2 *identity* providers (`service.ts:470`, `:198-223`); the only key a model credential could hide under is a service override's `auth.secretRef`, and no panel accepts the value for it (`docs/guides/services.md:117-122`). So today's suite is not "once per app" on Electron — it is **"not once at all"** for a model-provider key. That is the first thing the proposal must fix, before per-host sharing is even asked for.

### 2.4 What is shared across two Electron apps on one machine today: **nothing** (but the OS keychain)

- Not the vault file (§2.1). Not the operator storeroom: `<userDataDir>/provident-operator-settings.json`, "one `provident-storeroom` instance of its own — its own lifetime, its own file, and no MCP path resolving into it (D-18)" (`src/main/operator-settings/index.ts:1-18`, `:160`; file name `docs/L2/security-store-storeroom/interface.md:62`), and its record carries the MCP bearer token, granted groups, journal cap and app-state rows — **no secrets** (`interface.md:17`, `:21-22`). Not `provident-services.json` (read from `app.getPath('userData')`, `src/main/main.ts:696`). Not the auth record files (`auth/users.json`, `auth/agents.json`, `auth/audit.jsonl`, all under the same per-app dir, `src/main/auth/users.ts:1`, `:41-42`).
- The one per-user medium is the **OS keychain** `safeStorage` uses — but the vault uses it per *entry*, per *app*, and refuses `basic_text` (§2.2). Provident-Electron also states plainly what it does not promise: "No hardware-backed key store: the vault is `safeStorage` or an explicit passphrase" (`docs/guides/auth.md:95`) and "No per-record ownership and no encryption of ordinary store content" (`:94`).
- And the local-process boundary is explicitly **not** enforced: *"The stdio connection is the operator (`admin`) and is not a session lookup… If you need an enforced local boundary, run each principal under its own OS account and profile."* (`docs/guides/auth.md:78-82`).

**That last sentence is the honest security frame for Q-2:** the suite's own threat model already says a process that can read a profile's files can read that profile's records. Adding a second app to a shared vault file widens what one app's main process can read — from its own secrets to its siblings' (see §4 A).

---

## 3. Provident-Node vault facts

### 3.1 Scope: **per deployment/profile** — the same granularity as Electron's per-app, on the server side

| Fact | Evidence |
| --- | --- |
| One vault per profile, file-backed | `Provident-Node/src/host/runtime/adapters/security.ts:702-707` — `new PassphraseFileAdapter({filePath: join(paths.authDir, 'vault.json'), passphrase: Buffer.from(serverKey).toString('base64')})`, `new VaultService(vaultAdapter, secrets, undefined, clock)` |
| `authDir` is `<profileRoot>/auth` | `src/host/store/profile-paths.ts:140`; `src/host/runtime/paths.ts:213` |
| **The passphrase is derived from a key file in the same profile** (`<profile>/auth/server.key`, 32 random bytes, 0600) | `security.ts:596-622` (`loadOrCreateServerKey`), `:702-706` |
| Adapters: `KeyringAdapter` is **in-memory** (`Map`) with a caller-supplied derived key; `PassphraseFileAdapter` is the durable one; `KmsAdapter` is a seam | `src/host/auth/vault/keyring.ts:15-25` (`private readonly sealed = new Map<string,string>()`), `vault/passphrase.ts:28-45`; exports `vault/index.ts:25-28` |
| A file key is the **full ref** — all namespaces share one file | `vault/passphrase.ts:24-26`, `keyring.ts:11-13` (`${namespace}:${owner}/${name}`) |
| One provident-webhost process = one profile root | `ProfileLayout`/`profileRoot`, `strata/L2/shared-contracts/interface.md:583` |

**⇒ A "remote account" running two suite apps on one VPS has two profiles and therefore two vaults today.** Node's vault is *per deployment*, and a deployment is per app instance — so Node does **not** give "one remote account" either, unless several remote apps share one profile (they do not today: each app is its own `provident-webhost` process with its own profile).

### 3.2 The ref grammar **already has a `host:` namespace** — the one genuinely shared-namespace candidate

| Fact | Evidence |
| --- | --- |
| Ref grammar is `^(module\|provider\|host):([a-z][a-z0-9-]{0,63})/([A-Za-z0-9._-]{1,128})$` | `Provident-Node/src/host/auth/vault/index.ts:30-31`; invalid ⇒ `secret-ref-invalid` (`:35-51`) |
| Three namespaces: `module \| provider \| host` | `src/host/auth/vault/types.ts:3-10` |
| **Ownership check** | `vault/index.ts:81-101` (`callerOwnsRef`): `module:` requires `callerClass === 'module'` **and** `moduleName === owner \|\| ownerAuthorityId === owner` (`:92-95`); `provider:`/`host:` require `caller.ownerAuthorityId === owner \|\| caller.ownerAuthorityId === '<ns>:<owner>' \|\| caller.principal === owner \|\| caller.principal === '<ns>:<owner>'` (`:96-100`); a caller without a non-empty `principal` and `callerClass` is refused outright (`:83-90`) |
| Cross-owner / unowned refusal | `vault/index.ts:282-287` — `secret-ref-refused`, ref-only audit (`:283`), no existence leak |
| Resolve is ref-only in logs/audit and registers the value for sink scrubbing | `vault/index.ts:293-300` (`secrets.register(value, {source:'vault', ref})`), `:215-221` (set), `:169-174` (unregister on lock); contract `strata/L2/security-auth/interface.md:69`, `:71` |
| Write/clear is **admin-authority only** | `vault/index.ts:182-226` (`admin-required` at `:190`), `:228-266`; value ≤ 65536 and no C0 controls (`:199-208`) |
| A module's service credential is resolved **caller-scoped** by the host | `strata/L2/module-services/interface.md:58` ("values resolved via `security-auth` vault host-side (caller-scoped)… never in file/digest/status/logs/snapshots/events/DOM/URLs/refusals"); D-13 `strata/L2/security-auth/interface.md:22` |
| The service door takes an **injectable** resolver called with the invocation ctx | `src/host/modules/service-door.ts:118`, `:151`, `:755-825` (`resolveOne(ref)` → `resolver.resolveSecret(ref, input.ctx ?? input.context)`), `:801-811` (operator `auth.secretRef` wins; `service-auth-unavailable` on failure) |
| The invocation ctx that reaches the door is a `VerifiedHostInvocation`: `origin:'host'`, `callerClass ∈ {host, agent, admin-origin}`, `moduleName` = the calling module, **no `principal`, no `ownerAuthorityId`** | `src/host/modules/services.ts:1076-1137` (assertHostInvocation), `:1526-1542` (`ctx: authority.value`); the main-half binding carries the same shape (`src/host/modules/executor.ts:259-271`, `src/host/runtime/adapters/modules.ts:541-552`) |

**Two findings follow, both decisive:**

1. **A `host:` ref is the natural shared namespace and it is already in the grammar** (`host:stdio/admin`, `host:operator/api`, `host:service/token`, `host:tls/…` appear in `tests/security-auth/vault.test.ts:60`, `:180-189`; `tests/module-services/door.test.ts:117-118`; production callers `src/host/runtime/tls.ts:98` `TLS_CALLER = {principal:'host:tls', callerClass:'host'}`, `src/host/runtime/adapters/security.ts:834`, `src/host/auth/authority.ts:347-348` for `stdio.adminCredentialRef`, `src/host/mcp/auth/connection-authority.ts:385-392`). So "one operator-entered secret, several modules on this host" has a **place** to live on Node that Electron does not have.
2. **But that path is not wired or proven for module services today.** (`a`) A module-origin service call carries no `principal`/`ownerAuthorityId` (`services.ts:1076-1137`), so against the real vault `callerOwnsRef` refuses it at `vault/index.ts:83-90`; (`b`) **no production composition supplies a vault-backed `secretResolver` to the module-services door** — grep over `Provident-Node/src` finds `secretResolver` only as a seam (`service-door.ts:118`, `:151`, `:762`; `service-lifecycle.ts:591`), and `src/host/runtime/compose.ts` wires only `tlsSecretResolver` (`:469-487`, `:1320-1339`). Every module-services test supplies a stub resolver (`tests/module-services/door.test.ts:102`, `services-table.test.ts:285`). **⇒ "one credential for several modules on a Node host" is a plausible extension of the existing `host:` namespace, not a demonstrated capability.** That is a defect/handoff candidate (§6).

### 3.3 Where a Node operator would type a credential — the operator origin only

| Fact | Evidence |
| --- | --- |
| Provider-secret set/clear and vault arm/lock are **admin-origin UI routes** | `strata/L2/security-auth/interface.md:72` |
| All credential UI (login/setup/SSO callback/**vault passphrase**/**provider secret**/clipboard-once/admin token/service policy/settings/status…) is **operator-origin only**, in a separate runtime/document, never `iframe`/embedded, no credential DOM on the app origin | `strata/L2/security-auth/interface.md:79`; published `admin-origin.md` posture confirmed by the lookup note |
| The **settings capability** now exists on Node (D-11, `gap-36-settings-capability`; F-24 closed) | `strata/L2/module-system/interface.md:7`, `:76`, `:110-122`; `src/host/modules/manifest.ts:136-153` (`'settings'` at `:152`), `:487-494` |
| **But that settings section is a realm (app-origin) frame**, not an operator-origin surface | `strata/L2/module-system/interface.md:120` (`realm.module.registrationFrame`, host→page); `src/browser/runtime/surfaces/settings.ts` |

**⇒ On Node too, a credential *value* must be entered on the operator origin (`security-auth/interface.md:79`); a module's `capabilities.settings[]` section is the right home for *non-secret* config (the catalog) and is the wrong door for a secret value.** That asymmetry matters for §4 C and for the catalog module's own design.

> **CORRECTION (dated 2026-12-28, gate-2 unit `U-CAT-1` / `MODEL-CATALOG-001`).**
> The fourth row above — "**that settings section is a realm (app-origin) frame**, not an
> operator-origin surface" — is **superseded**. The shipped consumer guide reads:
> **"The settings surface is operator-origin, and the agent origin is closed out of it"**
> (`Provident-Node/docs/guides/settings.md:44`, verified 2026-12-28). The `realm.module.
> registrationFrame` sentence at `strata/L2/module-system/interface.md:120` describes the
> *region-fill* path (a host→page frame that fills the pinned region), not the surface's
> origin. **Consequence:** a generic module's `capabilities.settings[]` section **is** an
> operator-origin surface on the Node host — so it is the right home for the catalog's
> non-secret operator config **and** a conformant surface for the catalog import-approval
> act; the credential *value* itself still belongs to the vault's own operator door, not to a
> settings section (that half of the row stands). This correction supports Q-3 and is folded
> into `docs/specs/unified-design-guide.md` §4.2.3 UDG-L9.

---

## 4. What "once per host" would require — options A–E

Summary first. "Preserves carve-out?" = stays GUI-only/operator-only, never MCP, vault isolated from the app graph, admin-gated writes, ref-only audit.

| | Option | Gives "once per local machine"? | Gives "once per remote account"? | Carve-out / isolation | Foundation change? | Effort |
| --- | --- | --- | --- | --- | --- | --- |
| **A** | Shared vault **location** (host-level store) | **yes** (needs a vault root + an app-agnostic arm + a generic seal door) | **yes** (one profile shared by the apps on the account) | preserved, **blast radius widens** unless narrow (§4.1) | **yes** — Provident-Electron + Provident-Node | **med** |
| **B** | OS keychain (`safeStorage`) as the shared medium | **not established** (§2.2, §7 Q-2) | **no** (no keyring on a headless server) | as today | yes + an Electron/OS dependency | med-high, **unproven** |
| **C** | Local credential **broker** service | yes | **no** (a remote host cannot use a local broker — that is Option F, ruled out by Q-1) | **worse**: the vault becomes reachable from another process | new component | high |
| **D** | Per-app vaults, shared **alias names** only | **no** | **no** | as today | none | ~0 |
| **E** | `model-catalog` module's own `ctx.storage` | **no** (per app) | **no** | fine (no MCP path) | none | small — **but does not answer Q-2** |

### 4.1 Option A — a shared vault location (recommended shape: a *narrow* shared provider-credential vault)

**Shape.** A second `Vault` instance (`createVault`, same arms, same 0600 ciphertext files, same 0600/0700 discipline) rooted at a **per-host path** instead of `app.getPath('userData')` — e.g. `<appData>/provident-shared/provider-vault/` on a local machine, `<sharedProfileRoot>/auth/provider-vault.json` on a server — holding **only** model-provider credential keys, never a session refresh token, a control key, or a service credential.

**What each host must change (least first):**

- *Provident-Electron* (4 pieces, all small):
  1. a **vault-root option**: `main.ts:698-702` already takes `userDataDir`; the seam precedent is `--provident-user-data=` (`main.ts:272-279` — note it moves the **whole** `userData`, not just the vault, so a *vault-only* root is the right new switch, not that one);
  2. a **generic operator-gated seal door** in the auth service beside `setProviderSecret` (`service.ts:461-491`): `sealProviderCredential(alias, value)` / `clearProviderCredential(alias)`, admin-gated, audited, masked read (`sealed: boolean` — the `providerSecrets()` shape at `:493-508` is the precedent), bounded length, key grammar `provider-credential:<alias>`; plus a section in the isolated panel (`renderer/auth-admin.ts:1-4`);
  3. **arm policy for the shared vault**: require the **passphrase arm** (`forcePassphrase: true`, `vault.ts:98`) and refuse to create a shared vault when the arm would be `safeStorage` — because cross-app safeStorage decryptability is unestablished and a per-app key against a shared file would silently corrupt it. The boot passphrase already exists (`main.ts:701`);
  4. the provider **registry + approved-endpoint allowlist stay per app** (unchanged).
- *Provident-Node* (3 pieces): (i) document `host:operator/*` as the **provider-credential namespace** and allow the operator policy to name it (the `host:` grammar is already there, §3.2); (ii) wire a vault-backed `secretResolver` into the module-services door in `compose.ts` (the seam exists, `service-door.ts:118`; tests only today); (iii) give `callerOwnsRef` a documented rule for a module-originated call resolving an operator-approved `host:operator/*` ref (today it refuses for want of a `principal`, `vault/index.ts:83-90`) — the operator's own service policy is the trust anchor, which is the same "the operator's act is the grant" rule used on Electron (`docs/guides/services.md:70-81`).

**Security assessment.**

- Carve-out: **preserved without amendment.** The store is GUI-only (the isolated Electron panel / Node operator origin), operator-only, admin-gated writes (`service.ts:461-469`; `vault/index.ts:188-193`), ref-only audit (`vault/index.ts:127-158`, `:283`), never MCP-reachable (no MCP tool exists, `src/main/mcp-server.ts` `ALL_TOOLS`), and no raw value ever enters an argument, result, log or artifact.
- Isolation: the vault is read only in the host main process (`main.ts:961`) — it is *not* a listener, a port, or a renderer path. Nothing new is reachable over IPC, loopback, or MCP.
- **The real cost:** a shared file means **one app's main process can see its siblings' entries**. Today it can already see its own (`docs/guides/auth.md:78-82`). Two mitigations make this acceptable: (i) **scope the shared file to provider credentials only** (revocable per-provider API keys), leaving `refresh:*`, `control:*` and service `secretRef`s in the per-app vault — blast radius = model API keys; (ii) **the alias namespace stays per host but the app's own registry, approved endpoints and the *choice to use* an alias stay per app**, so a compromised app still cannot silently *use* a sibling's credential against an endpoint it did not approve with its own operator.
- **The sharpest residual risk:** with the passphrase arm, any process on the machine holding the passphrase can decrypt the whole shared file. That is a strict superset of today's exposure for that machine and must be stated in the proposal, not hidden. (The alternative — a per-app key against a shared file — is not available, §2.2/§7 Q-2.)

**Feasibility:** mechanically comfortable on Electron (the port is already `createVault(options)` with a caller-supplied root; the admin-gated write pattern and the masked read exist verbatim); on Node the namespace already exists and only the wiring and one ownership rule are missing. **No new component, no network surface, no D2 impact** (nothing requires a Layer-3 service; `docs/architecture-overview.md:249-253` untouched).

### 4.2 Option B — the OS keychain as the shared medium

- **Shape.** Rely on `safeStorage` being per-**user** so that either the vault *key* or the secrets live in the OS keyring and entry happens once per machine.
- **What the code actually does.** `safeStorage` encrypts **each entry**, not a vault key (`vault.ts:127-147`, `:178-190`), and the vault refuses a `basic_text` backend outright (`vault.ts:101-103`).
- **Two hard limits.** (i) A remote host has no OS keyring — Node's own contract says so: *"vault backing uses OS keyring/KMS or explicit passphrase"* and *"no Electron `safeStorage`"* (`strata/L2/security-auth/interface.md:57`, `:94`). So B can **never** answer the "remote account" half. (ii) Whether two *different* Electron apps can decrypt each other's `safeStorage` blobs is not established here — it is an Electron/OS keyring property, not a fact in these repos, and this pass had no network access (§7 Q-2). Building Q-2 on an unverified platform property **would** be the kind of "compromise" the user warned about: a wrong assumption here fails silently (entries unreadable) or works for the wrong reason (a shared keyring item readable by any app).
- **Verdict:** **B is not recommended as the medium.** Keep it the per-app arm it is today.

### 4.3 Option C — a local credential broker

- **Shape.** A per-host service holding the vault, queried by each app's main process over IPC/loopback/mTLS, returning no values (ref-only, or a completed provider call).
- **What could host it:** nothing exists. Provident-Electron is a per-app Electron shell with no service host; Provident-Node is a per-deployment web host (`ProfileLayout`, one profile per process, §3.1); Augur is *event transport* and must not be required for core local function (`docs/decisions.md:18`; `docs/architecture-overview.md:249-253`); Firmament's control-store deliberately stores no payloads and its bridge forwards connections only (per the lookup note §2.3, `Firmament/strata/L1/module-map.md:17-18`). So C is a **new component with a new contract**.
- **Security.** Worse than A on every axis: a listening socket (or an IPC surface) is a new attack surface; it needs per-caller auth, no-value-return, loopback-only binding, its own rate limits and audit, and "the vault is now reachable from a process that is not the app" — a strict weakening of `vault.ts:1` "THE CONFIDENTIAL-DATA PORT" being process-local. It also cannot serve the remote-account case (a remote app reaching a local broker is **Option F**, which Q-1 ruled out: `docs/specs/unified-design-guide-review.md:1622`).
- **Verdict:** **C only if a future requirement needs a *live* shared secret authority across processes** (e.g. rotation without restart, or cross-host use). It is not needed to satisfy Q-2, and it costs the most.

### 4.4 Option D — keep per-app vaults, share only the alias names

- **Shape.** The catalog document carries `credentialAliasId`s (the lookup note §3.1 layer 3); each host's operator enters the secret in each app.
- **Does it meet Q-2?** **No — explicitly not.** The vault is per app-profile (§2.1) and per app-deployment (§3.1), so "per host" collapses to "per app, again". Also note the alias **spelling** does not survive a hop: Runestone's alias ids are free-form bounded tokens with a `vault:` convention (`Runestone/tests/mp/helpers.ts:364`, `:395` `'vault:mp-anthropic'`/`'vault:mp-openai'`; `Runestone/strata/L2/model-provider/interface.md:109`, `:133` "vault alias id only, never a secret value"), while Electron's vault keys are free-form strings (`provider:<id>:secret`, `service:<x>`, `main.ts:1427`) and Node's are a **strict grammar** (`vault/index.ts:30-31`) that `vault:mp-anthropic` **fails** (`secret-ref-invalid`). A host-side alias→key mapping is required in any option, and is a handoff row (§6).
- **Verdict:** D is the *status quo plus a catalog* — correct, cheap, and **does not answer Q-2**. Say so plainly so Q-2 is not quietly satisfied by the wrong door.

### 4.5 Option E — the `model-catalog` module's own `ctx.storage`

- A module's `ctx.storage(name)` is a per-module, per-app, jailed root with **no MCP path** (`docs/guides/modules.md:323-328`; `Provident-Node/strata/L2/shared-contracts/interface.md:606`) — so `ctx.storage` is the right home for the **non-secret catalog** and the wrong home for a credential: it is **per app** (does not give per host) and it would put a credential inside a *module's* store, contradicting the foundation's "the vault is the confidential-data port" boundary (`vault.ts:1`) and UDR-15's "no raw credential enters… artifacts" (`docs/specs/unified-design-guide.md:1498`).
- **Verdict:** **E must be recorded as not satisfying Q-2** — and it is the shape someone will reach for by accident, so the proposal should name it as an explicit non-answer.

---

## 5. Recommendation / verdict

### 5.1 The honest verdict

**Neither host provides a per-host credential store today, and the gap is bigger than "per app" on the local side.**

1. **Provident-Electron: per app-profile, and no operator door for a model-provider key at all.** `createVault` is rooted at `app.getPath('userData')` (`main.ts:698-702`, `vault.ts:92-93`), which is per app name; the only admin-gated secret write is `setProviderSecret`, which is scoped to declared **OIDC/OAuth2 sign-in providers** (`service.ts:461-491`, `:198-223`, `oidc.ts:337-351`); the only model-shaped secret path is a service override's `auth.secretRef`, whose value no panel accepts (`docs/guides/services.md:81`, `:117-122`; `main.ts:961`).
2. **Provident-Node: per deployment/profile — one vault per app instance on a server** (`security.ts:702-707`, `paths.ts:213`), keyed by the full ref (`passphrase.ts:24-26`), with a `host:` namespace that *could* be the shared one (§3.2) but whose module-service wiring is absent (`compose.ts` wires `tlsSecretResolver` only; `secretResolver` exists in the door and in tests only) and whose ownership check refuses a module-origin caller that carries no `principal` (`vault/index.ts:83-90`).
3. So Q-2's target is **not reachable with what exists**. It needs a **foundation change** — and the smallest one is Option **A**, narrowed.

### 5.2 Recommended: **A-narrow** — a per-host *provider-credential* vault, entered once, everything else unchanged

The smallest change that satisfies "once per local machine / remote account" **without compromising security**:

- **A dedicated, narrow, per-host vault** for **model-provider credentials only** — same `Vault` port, same arms/refusals, same 0600/0700 ciphertext discipline (`vault.ts:29-36`, `:77-87`, `:101-103`), at a per-host path, **separate from each app's own `auth/vault-*.json`**. Provider API keys are exactly the class of secret that is (a) per provider, (b) revocable, (c) naturally shared by every app on a host, and (d) currently homeless on Electron.
- **Entry once per host, in the host's operator surface** — Electron: the isolated auth panel (`renderer/auth-admin.ts:1-4`) with a generic admin-gated seal/clear pair beside `setProviderSecret`; Node: the operator-origin admin panel route (`strata/L2/security-auth/interface.md:72`, `:79`) against the existing `host:operator/*` namespace.
- **The per-app boundary that the carve-out actually protects stays per app**: the provider/model registry, the operator-approved endpoint/origin allowlist and the local-provider base URLs (UDG-M7; §4.2.8 item 3) are untouched and remain per-app operator records. Only the *secret material* moves.
- **Arm rule:** the shared vault is **passphrase-arm only** (`forcePassphrase: true`); where no passphrase is supplied the shared vault answers `unavailable` and every credential resolution fails closed (`vault.ts:114`; the `CredentialMissing` → `ModelTierUnavailable {reason:'no-provider-configured'}` path, UDG-M5). Never silently fall back to a per-app `safeStorage` blob.
- **On Node**, the same shape with the namespace the grammar already has: document `host:operator/*` as the provider-credential namespace, wire the door's `secretResolver` to the vault in `compose.ts`, and define the one ownership rule (`vault/index.ts:96-100`) that lets an operator-approved `host:operator/*` ref resolve for a module-originated service call.
- **The alias mapping is operator-owned and part of the carve-out**: the catalog's `credentialAliasId` (Runestone's `vault:*` convention, `tests/mp/helpers.ts:364`) maps to this host's vault key through the host's own operator record; a host without a matching entry refuses `CredentialMissing` (`Runestone/strata/L2/model-provider/interface.md:511`).

**Explicitly NOT promised (state this in the proposal):** a *remote* app does not use a *local* machine's credentials (Q-1 stands, `review:1622`); a local machine's shared vault is one file readable by every app's main process on that machine (the passphrase-holder risk of §4.1); and "once per host" does **not** mean "one shared provider *registry*" — that stays per app.

**Fallback if the user rejects a foundation change:** land **D+** (catalog + alias names + a per-app entry) and record Q-2 as **deferred-pending-foundation**, amending nothing. That is honest, cheap, and leaves "once per app" — i.e. Q-2 unanswered.

---

## 6. Contract touchpoints

### 6.1 Guide rules that would change

| # | Document / row | What is superseded | Proposed direction (for the review gate to rule) |
| --- | --- | --- | --- |
| 1 | **UDG-M7** (`docs/specs/unified-design-guide.md:1006-1019`) — *"The provider/model registry, credential aliases and endpoint allowlists stay **per app**"* | "credential aliases stay per app" | Split the sentence: the **provider/model registry and the endpoint allowlist stay per app**; **credential aliases name entries in a per-host provider-credential vault**. The foundation-registry rejection stands untouched (no AI registry in the foundation — an AI-free vault is already a foundation feature, `vault.ts:1`). Keep the `admin-*`/`UnknownField` refusals and the "no raw credential in arguments, results, logs, artifacts" checkable. |
| 2 | **UDG-L9** (`:668-687`) — the home | the setting's home is the host's operator settings surface; the record lives in a no-MCP-path operator storeroom | Add the **second no-MCP-path store**: the per-host provider-credential vault. Same home (Electron isolated panel `renderer/auth-admin.ts:1-4`; Node operator-origin admin panel `strata/L2/security-auth/interface.md:72,79`), same refusal families, **distinct from the operator settings record** (`operator-settings/index.ts:1-18`) and never the D-18 storeroom file. |
| 3 | **§4.2.8 item 3 + `D4-CARVEOUT-SCOPE`** (`:843-845`; `docs/decisions.md:28`) | the list names provider API keys, vault credential aliases, allowlists, local-provider base URLs | No scope change; add one clause: **the alias → vault-key mapping is itself an operator-owned carve-out datum** (a mapping reveals which providers a host holds credentials for). |
| 4 | **§6 register — UDR-15** (`:1498`) | provider credentials are operator-admin-only, never MCP-reachable, no raw credential in arguments/results/logs/artifacts | Add: **the shared provider-credential vault holds provider-credential keys only** — no session refresh token, control key, or service credential (`service.ts:444`, `main.ts:1427`, `services.md:91` stay in the per-app vault); every write is admin-gated and audited (`service.ts:461-491`; `vault/index.ts:188-193`); a read answers sealed/not-sealed only (`service.ts:493-508`). |
| 5 | **UDG-L8** (`:660-666`) | level/approvalRequired/tierCeiling/tier→model mapping are per-app | **Unchanged** — the credential store is not a setting. |
| 6 | **UDG-M5 / UDR-14** (`:985-996`; `:1497`) | unconfigured tier/model refuses `ModelTierUnavailable` | Add the missing reason pair: an alias with no entry in this host's provider-credential vault refuses `CredentialMissing` → **`ModelTierUnavailable {reason:'no-provider-configured'}`**; never a fallback (Q-9 stands, `review:1630`). |
| 7 | **UDR-10** (`:1493`) | AI level/flag/ceiling/mapping/audit view are GUI-only | **Unchanged**, and the credential vault reuses the same "absent MCP tool" checkable. |
| 8 | **F2 / §7.2** (`:1635-1640`) | a module's no-MCP-path record home "not established" | Not affected by this note: `ctx.storage` answers F2 for a *module-owned* record (the catalog, per the prior module note §3.1); the credential vault is a **host feature**, never a module store. |

### 6.2 The `model-catalog` module owns **no** credentials

Restate in the proposal, because it is the boundary that keeps Q-2 out of the module: the catalog module carries `credentialAliasId`s (names) and holds nothing secret in `ctx.storage('catalog')` (`docs/guides/modules.md:323-328`). The **host** resolves the alias through the per-host vault. Therefore the per-host credential store is a **host feature / foundation handoff**, not a module feature — a module cannot host it (its store is per app, §4.5) and must not (UDR-15).

### 6.3 Handoff rows (owner per repo; this repo never patches a tool)

| Owner | Handoff |
| --- | --- |
| `../Provident-Electron` | (a) a **vault-root** option for `createVault` distinct from `--provident-user-data=` (`main.ts:272-279`, `:698-702`); (b) a **generic admin-gated provider-credential seal/clear** door + masked read beside `setProviderSecret` (`service.ts:461-491`, `:493-508`) and a panel section (`renderer/auth-admin.ts`); (c) **force the passphrase arm** for any shared vault and refuse `safeStorage` for it (`vault.ts:96-116`); (d) audit rows for the new acts (`docs/guides/auth.md:84-90`). |
| `../Provident-Node` | (a) wire a **vault-backed `secretResolver`** into the module-services door in `compose.ts` (the seam is `service-door.ts:118`, tests only today); (b) a documented **`host:operator/*` provider-credential namespace** + the ownership rule that admits a module-originated, operator-policy-approved resolve (`vault/index.ts:81-101`); (c) an operator-origin panel section for the seal/clear acts (`security-auth/interface.md:72`, `:79`); (d) confirm or correct the "OS keyring" wording — the landed composition is a passphrase file keyed by `<profile>/auth/server.key` (`security.ts:596-622`, `:702-707`) and `KeyringAdapter` is in-memory (`keyring.ts:15-25`). |
| `../Runestone` | **alias → host vault key** mapping for `credentialAliasId` (`strata/L2/model-provider/interface.md:109`, `:133`); propagate `CredentialMissing` (`:511`) unchanged to the `ModelTierUnavailable` mapping. |
| this repo | the UDG amendments in §6.1; the new UDR rows; the `docs/defects.md` rows for §2.3 (no model-provider-credential door on Electron) and §3.2 (no vault-backed `secretResolver` composition on Node). |

---

## 7. Open questions for the user

1. **May the shared store be *narrow* — model-provider credentials only — rather than the whole vault?** This is the difference between "one more file the app's main process can read" and "every app can read every sibling's session refresh token and control key". Recommended: **narrow** (§5.2).
2. **Is the `safeStorage` cross-app property verified anywhere?** This pass had no network access; nothing in these repos states whether two different Electron apps can decrypt each other's `safeStorage` blobs. Until it is verified, the shared vault must be **passphrase-arm only** — which means the operator types the passphrase per app launch (it is not persisted; it can be supplied at boot via `PROVIDENT_VAULT_PASSPHRASE`, `main.ts:701`). Is a per-launch passphrase acceptable for a per-machine credential entry?
3. **Is a Provident-Electron foundation change funded** (the four pieces in §6.3), or is Q-2 recorded as deferred-pending-foundation and D+ landed now?
4. **On a remote account, what counts as "one account"?** One `provident-webhost` profile (one app) is the only unit that has a vault today (`security.ts:702-707`). If several remote apps run on one VPS, do they share one profile (a new Node arrangement), or does each app keep its own vault and "once per remote account" means "once per app deployment"?
5. **May an operator-approved `host:operator/*` ref resolve for a module-originated service call on Node?** That is the one ownership rule change (`vault/index.ts:96-100`) that turns the existing `host:` namespace into the shared remote-account store. Is "the operator's policy entry is the grant" acceptable there, as it is on Electron (`docs/guides/services.md:70-81`)?
6. **Does "once per local machine" imply one *operator* too?** The shared vault is per OS user account (`docs/guides/auth.md:78-82`). A multi-user machine needs one vault per OS user (or per shared OS account); is that the intended meaning?
7. **Should the shared vault's key namespace be provider-scoped (`provider:<providerId>` — mirroring `provider:<id>:secret`, `service.ts:483`) or alias-scoped (`credential-alias:<alias>`)?** Provider-scoped makes one entry serve every app that names the same provider; alias-scoped preserves the catalog's indirection but can duplicate one provider's key.

---

## 8. Source list

**This repo (`Auspicion Suite/`):**
- `docs/specs/unified-design-guide-review.md` — §7.19.1 C-1 (Node F-24 closed) `:1574`; §7.19.2 **Q-2** `:1587`; §7.20 **Q-2 clarification** `:1623`, Q-1 `:1622`, Q-3 `:1624`, Q-9 `:1630`, "open before the proposal can be drafted" `:1645-1649`
- `docs/specs/unified-design-guide.md` — §4.2.3 UDG-L8 `:660-666`, **UDG-L9** `:668-687`, UDG-L10 `:689-695`, UDG-L12 `:697-705`, UDG-L13 `:707-720`; §4.2.8 **item 3** `:843-845`; §4.3.1 UDG-M1 `:859-871`; §4.3.2 UDG-M2 `:875-888`; §4.3.6 UDG-M5 `:985-996`; §4.3.7 **UDG-M7** `:1006-1019`; §6.2 register **UDR-10** `:1493`, **UDR-11** `:1494`, **UDR-14** `:1497`, **UDR-15** `:1498`; §7.2 unverified/F2 `:1635-1640`
- `docs/decisions.md` — D1–D4 `:13-16`, `AUGUR-SOLOMON-BOUNDARY` `:18`, `D2-CLARIFICATION` `:21`, **`D4-CARVEOUT-SCOPE`** `:28`
- `docs/architecture-overview.md` — §5 layering, no Layer-3 dependency for core local function `:249-253`
- `docs/research/2026-12-28-centralized-model-provider-lookup.md` (B+E, the four layers, the credential facts) and `docs/research/2026-12-28-model-catalog-as-a-shared-module.md` (§3.1–§3.4 the module doors; §6.3 C-lite)
- `AGENTS.md` — the defect-catalogue + handoff rule, D1–D4

**`Provident-Electron/` (0.7.0 in-tree):**
- `src/main/auth/vault.ts` — port + arms `:1-27`, `VaultOptions` `:29-36`, file shapes `:38-49`, file names `:51-52`, scrypt params `:53-57`, atomic 0600 write `:77-87`, `resolveArm` `:96-116` (`basic_text` refusal `:101-103`), per-entry `safeEncrypt`/`safeDecrypt` `:127-147`, passphrase encrypt/decrypt `:149-171`, `seal`/`open`/`remove`/`keys` `:173-226`
- `src/main/auth/safe-storage.ts:1-18` — the one Electron import (recording double for a node battery)
- `src/main/auth/service.ts` — options `:50-67`; `AuthService` `:69-98`; `providerConfigs` (OIDC/OAuth2 only) `:198-223`; `providers()` `:225-234`; audit append `:252-258`; `setProviderSecret` `:461-491`; `providerSecrets` (masked) `:493-508`; `vaultArm` `:627`; `setVaultPassphrase` `:629-648`; `restore()` `:725-765`
- `src/main/auth/oidc.ts:331-351` — `moduleProviderId` / `providerConfigOf` (issuer+clientId, oidc|oauth2 only)
- `src/main/auth/users.ts:1`, `:41-42`; `src/main/auth/agents.ts:148-149` (profile-resident auth files + audit)
- `src/main/main.ts` — `--provident-user-data=` seam `:272-279`; `app.setName` `:830`; service policy read `:696`; `createVault` `:692-702` (incl. `PROVIDENT_VAULT_PASSPHRASE` `:701`); `createAuthService` `:703-712`; `readSecret: (key) => vault.open(key)` `:952-965`; `control:<kid>` seal `:1427`; passphrase IPC `:1566-1576`
- `src/main/operator-settings/index.ts:1-18`, `:160`; `docs/L2/security-store-storeroom/interface.md:9`, `:17-22`, `:62`; `docs/L2/secure-panels/persistence.md` (per the lookup note)
- `src/renderer/auth-admin.ts:1-4`, `:9`, `:13-30`, `:40-60`, `:223-229`; `src/renderer/secure-panels.ts:156-157`
- `src/main/modules/service-config.ts:4`, `:31`, `:170`, `:378`; `src/main/modules/service-lifecycle.ts:66`, `:641-645`
- `docs/guides/services.md:47-53`, `:58-81`, `:82-103`, `:117-122`, `:131-159`; `docs/guides/auth.md:8-22`, `:63-82`, `:84-97`; `docs/guides/modules.md:323-328`, `:408-431`, `:606-641`; `docs/web-host.md:24`; `docs/guides/forking.md:227-245`
- `package.json:2-3` (app name `provident-electron`, `0.7.0`)

**`Provident-Node/` (`provident-webhost@0.1.1`):**
- `src/host/auth/vault/index.ts` — ref grammar `:30-31`, `parseSecretRef` `:35-72`, `isAdminAuthority` `:74-79`, **`callerOwnsRef` `:81-101`**, audit `:127-158`, `arm`/`lock` `:160-176`, `set` `:182-226`, `clear` `:228-266`, **`resolve` `:268-306`** (`secret-ref-refused` `:282-287`, `SecretValueRegistry` register `:293-300`)
- `src/host/auth/vault/types.ts:3-18` (`SecretRefNamespace = 'module'|'provider'|'host'`), `:36-46`
- `src/host/auth/vault/passphrase.ts:17-45` (`filePath` + `passphrase`, `refKey` `:24-26`); `vault/keyring.ts:6-25` (in-memory map); `vault/index.ts:26-28` (`KmsAdapter` seam)
- `src/host/runtime/adapters/security.ts` — `loadOrCreateServerKey` `:596-622`; **vault composition `:699-709`** (`join(paths.authDir,'vault.json')`, passphrase = base64 server key); `vault.resolve` for TLS `:834`
- `src/host/store/profile-paths.ts:39`, `:140`; `src/host/runtime/paths.ts:213` (`authDir`)
- `src/host/runtime/tls.ts:98` (`TLS_CALLER {principal:'host:tls', callerClass:'host'}`), `:494-501`, `:544`, `:719`
- `src/host/auth/service.ts:166-202` (`resolveSecret` caller assembly); `src/host/auth/authority.ts:347-348` (stdio admin credential)
- `src/host/modules/service-door.ts:118`, `:151`, `:755-828` (credential resolution; operator `auth` wins; `secretHeaders` loop `:812-825`); `src/host/modules/services.ts:1076-1137` (`assertHostInvocation` — no principal/ownerAuthorityId), `:1410`, `:1471-1515`, `:1526-1542`; `src/host/modules/service-config.ts:52`, `:108`, `:391`, `:468-540`
- `src/host/runtime/compose.ts:469-487`, `:1320-1339` (`tlsSecretResolver` only — no `secretResolver`); `src/host/modules/executor.ts:259-271`; `src/host/runtime/adapters/modules.ts:467-473`, `:541-552`
- `src/host/modules/manifest.ts:136-153` (`CAPABILITY_KEYS` incl. `'settings'`), `:155-169`, `:487-494`
- `strata/L2/security-auth/interface.md:8`, `:22` (D-13 caller-scoped service refs), `:57`, `:69` (**Vault/secrets row**), `:71` (SecretValueRegistry), **`:72`** (admin-origin routes incl. provider-secret + vault arm/lock), **`:79`** (credential UI operator-origin only), `:94` (no Electron `safeStorage`), `:122`
- `strata/L2/module-services/interface.md:50`, `:54`, **`:58`** (secretHeaders/secretRef, caller-scoped, never in file/digest/status/logs)
- `strata/L2/module-system/interface.md:7` (status; `gap-36-settings-capability`), `:59`, `:63`, `:76`, `:110-122` (settings capability; realm frame `:120`)
- `strata/L2/shared-contracts/interface.md:583`, `:606`, `:615`
- `tests/security-auth/vault.test.ts:60`, `:180-189`; `tests/module-services/door.test.ts:102`, `:109-136`, `:117-118`; `tests/module-services/services-table.test.ts:285`

**`Runestone/`:**
- `src/shared/runestone/types.ts:95-100`; `strata/L2/model-provider/interface.md:58`, `:109`, `:133`, `:234`, `:439`, `:470`, `:511` (`CredentialMissing`), `:139`
- `strata/L2/model-provider/L3/design.md:15`, `:20` (`credentials.ts`: "main-half adapter wrapping the foundation vault/auth door; resolution only after endpoint/egress approval"), `:276-281`
- `tests/mp/helpers.ts:364`, `:395` (`'vault:mp-anthropic'`, `'vault:mp-openai'`); `package.json:2`

---

---

## Addendum (2026-12-28) — OS-vault differentiation between suite apps

*Asked after the note: "From the OS vault perspective, to what degree are the different apps differentiated, since they're fundamentally module sets running on the same foundation app?"* (recorded in the review §7.22).

- The **vault file** is per app-name `userData` (`createVault` rooted at `app.getPath('userData')`, Electron derives it from the package `name`/`productName` at startup) — so forks are differentiated by their **packaged name**, not by their module set. Observed: Astrographer `provident-electron` (**still the foundation name**), Runestone `runestone`, Emerald `emerald`.
- The **module set** carries no OS-vault identity: `capabilities.app.name` moves `app.setName`/window title/AUMID while a module is active and reverts; the forking guide says a module's name does not change the OS identity.
- The **OS keychain** under `safeStorage` differentiates by platform: macOS — per-app-name Keychain item; Linux — libsecret keyring per app identity, `basic_text` refused by the vault; **Windows — DPAPI is per OS user, not per app** (not differentiated). Cross-app `safeStorage` decryptability remains unverified.
- **Node** has no OS vault: per-profile passphrase file keyed by `<profile>/auth/server.key`; differentiation is per profile root = per process/deployment.
- **Consequence:** the passphrase arm is the only app-independent arm → A-narrow's passphrase-only rule is forced; sharing the app name/userData would share *all* per-app state (not recommended); and **Astrographer's `provident-electron` package name is a collision hazard** (two apps with that name share one userData directory).

*End of the intake research note — input to the Q-2 feasibility assessment the gate-1 review names as open (`docs/specs/unified-design-guide-review.md:1645-1649`). No decision, no tracker row, no other file modified by this pass.*
