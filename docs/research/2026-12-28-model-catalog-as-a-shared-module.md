# The model catalog as a shared Provident module — can B+E / C-lite be "a generic module in the other apps' dependencies"?

**Date:** 2026-12-28
**Status:** INTAKE RESEARCH — follow-up to `docs/research/2026-12-28-centralized-model-provider-lookup.md` (the "lookup note"). That note's recommendation is **B+E** (a shared, non-secret, schema-versioned **model-catalog document** + an operator **export/import bundle** beside the per-app registries; credentials stay per-host) and its fallback is **C-lite** (a *generic, AI-free* foundation capability: an operator-owned no-MCP-path shared config record + a main-half secret-ref door). This note answers one question: **how readily can either option be implemented as a generic Provident module that other apps include as a dependency?** Findings only — no design decided, no tracker/decision row written by this pass.
**Scope:** Read-only inspection of this repo (`docs/`, `AGENTS.md`) and the adjacent repos `Provident-Electron`, `Provident-Node`, `Runestone`, `Astral` under `/media/ryanr/Shared Files/Projects/`. `glob`/`grep`/`read` only; **no builds, no tests, nothing modified but this file**. Every claim carries a `repo/path:line` citation; "not found" is stated as not found rather than inferred.
**Source list:** §8.

> **CORRECTION (dated 2026-12-28, gate-2 unit `U-CAT-1` / `MODEL-CATALOG-001`).**
> This note's **Node-blocked-on-F-24** findings (§4 table `:164`, the §4 refinement
> `:172`, §4 line `:218`/`:224`/`:226`, `:240`, `:249`, `:252`, and §6.2 question 3 `:262`)
> are **superseded**: **Node is no longer blocked on F-24.** `../Provident-Node` repaired it in
> the same day — decision **`D-11`**, unit **`gap-36-settings-capability`** — closing
> `docs/defects.md` **GAP-36** (`docs/HANDOFF.md` Round 9): `settings` is now in the closed
> `CAPABILITY_KEYS` (15 → 16; `src/host/modules/manifest.ts:152`), the host composes a
> `SettingsSectionProducer` (`src/browser/runtime/surfaces/settings-section.ts`), the agent is
> kept out (`src/host/mcp/backend/closed-out.ts`), and the consumer guide is
> `Provident-Node/docs/guides/settings.md` — whose `:44` also settles the origin question in
> favour of this correction: **"The settings surface is operator-origin, and the agent origin is
> closed out of it"** (so a module's `capabilities.settings[]` section is a conformant
> operator-origin surface on Node, not an app-origin frame). Node chose **no settings door and no
> new ctx key** (`MainHalfCtx` 11 / `ClientHalfCtx` 12, `D-11`): a module fills its pinned
> region through the existing render door and keeps its own store. **Consequence for this note's
> headline:** a generic `model-catalog` module is landable on **both** hosts (two per-host
> manifest emitters — no single manifest is admitted by both), which is what the gate-1 review
> (`docs/specs/centralized-model-catalog-review.md` §3, §5.1.1/§5.1.2) and the ACTIVE decision
> **`MODEL-CATALOG-001`** assume. Everything else in this note (the per-host manifest split, the
> bus, `ctx.storage`, the carve-out analysis of `ctx.storage` vs a store family) stands.

---

## 1. The question and scope

**The user's question (verbatim):**

> How readily can the B+E or C-lite options be implemented as a generic Provident module that can be included into the dependencies of the other apps?

Six sub-questions, answered in order:

1. **What a module is and where it lives** — bundled manifest or external npm package? Is there a registry/loader/resolution path outside the app bundle? (§2)
2. **Inter-module dependencies and ordering** — can a module declare a dependency on another module? (§2.3)
3. **Cross-module data sharing** — how does a *generic* module expose a catalog to other modules: `ctx.storage`, the module bus, declared services, the settings section, store realms? (§3)
4. **Host parity** — Electron vs Node; F-24, F2, the operator admin panel registry. (§4)
5. **Distribution/plugin gates** — signed bundles, Cordis, DSL, Alchemist. (§5)
6. **Readiness verdict** for B+E-as-module and C-lite-as-module, and whether that framing changes the D2/D4/carve-out analysis. (§6)

**Out of scope:** no design decision, no amendment text, no tracker edit. "Option" below means *a candidate carrying an acceptance predicate*, not a rule.

---

## 2. What a Provident module can and cannot be today

### 2.1 A module is one JSON manifest, two optional function-string halves — and nothing else

- **Electron:** *"A module is a **manifest** — a JSON object with an optional main half (`entry`, a function-STRING) and an optional client half (`client`, a function-STRING) — installed through `module.install`. The main half is compiled and run in the MAIN process; the client half is delivered as data and evaluated in the RENDERER. **Nothing else is a module: no file in the app, no bridge route, no second store.**"* (`Provident-Electron/docs/guides/modules.md:14-17`).
- **The manifest is seven members** — `name`, `version`, `requires`, `capabilities`, `entry`, `client`, `coeffects` (`Provident-Electron/docs/L2/module-system/interface.md:16-24`). `dependsOn`/`needsCode` are **retired** (`interface.md:26`). Manifest-only modules (no halves) are lawful (`docs/guides/modules.md:39`).
- **Node carries the same shape** with a different member set — required `schemaVersion`, `contractVersion`, `name`, `version`, `requires`, `capabilities`, `eventSubscriptions`; optional `exports`, `entry`, `client`, `coeffects`, `services`, `storage`, `dialogues`, `foundation`, `reconstruction` (`Provident-Node/src/host/modules/manifest.ts:101-126`; manifest-only is lawful: `strata/L2/module-system/interface.md:59` "optional entry/client for manifest-only").
- **The two ctx halves** — Electron `MainHalfCtx` nine keys (`store`, `node`, `declare`, `tool`, `service`, `storage`, `dialogue`, `events`, `log`) and `ClientHalfCtx` eleven (`store`, `node`, `onDelivery`, `action`, `graph`, `log`, `call`, `events`, `tabs`, `storage`, `render`) (`docs/guides/modules.md:84-117`); Node's exact keys are 11 main (`store,node,declare,tool,service,storage,dialogue,events,auth,log,content`) and 12 client (`store,node,onDelivery,action,graph,call,events,auth,tabs,storage,render,log`) (`Provident-Node/strata/L2/module-system/interface.md:63`). **No `settings` door and no `admin` door exists on either half on either host.**
- **Install is a trust gate:** `module.install`/`module.update` require the **`module` and `code`** groups because a module carries executable code (`docs/guides/modules.md:56-60`); admission checks the declaration in both directions (`declaration-overstated` / `declaration-undeclared`) and refuses `host-api-token` (`docs/L2/module-system/interface.md:73-78`). Trust posture is explicit: modules are **trusted/no-sandbox**, and the scan is not a sandbox (`docs/guides/modules.md:674-679`; `Provident-Node/docs/guides/trust.md:3-13`).

### 2.2 Packaging: an artifact bundled **into the app**, plus two out-of-bundle doors

**Where the module set comes from (Electron).**

- Boot **seeds one census row per artifact** in `dist/modules/*.json` — `A6`: *"Module seed from `dist/modules/*.json` at boot; `module.list`; the operator's disable (`src/main/modules/seed.ts`)"* (`Provident-Electron/docs/web-host.md:25`).
- The app owns the deployment set through **`app.modules.json`** at the app root: `{schema:'app-modules/1', modulesDir?, disable?, update?}`; **`modulesDir` defaults to `<appRoot>/dist/modules`, and a path outside the app root is refused `app-modules-path-refused` and the default stands**; the descriptor names **SHIPPED names only** (`docs/L2/module-system/execution.md:34`; `docs/guides/forking.md:115-121`). `disable` applies on a fresh profile only; `update:'on-change'` re-seeds a standing row; **an operator-disabled row is never re-seeded over** (`execution.md:35`).
- The **foundation artifact set** is `dist/modules/{menus,tiles,workspace}.json` (`docs/guides/forking.md:160-162`, `:147`).
- **Node does the same**: `AppModulesDescriptor` (`schemaVersion`, `modulesDir`, `order`, `disable`, `update`) and the seeder reads `loader.discoverArtifacts(descriptor)` (`Provident-Node/src/host/modules/seed.ts:49-58, :91`; `strata/L2/module-system/interface.md:67`), with `ProfileLayout.moduleArtifacts` (`module-artifacts/`) layered over the immutable deployment `modulesDir` (`interface.md:68`).

**The published package (this is the dependency precedent).**

- `provident-electron@0.7.0` is on npm and publishes the manifest **types** at `provident-electron/types`, the module **build** at `provident-electron/build` (`provident-build-modules` bin), plus `preflight`/`reset`/`battery` (`Provident-Electron/package.json:3, 16-43`; `docs/guides/forking.md:180-188`).
- `provident-webhost@0.1.1` publishes `.`, `./types`, `./build` (a module-build SDK), `./preflight`, `./reset`, `./battery` and the `provident-build-modules` bin (`Provident-Node/package.json:3, 32-60`; the SDK is `Provident-Node/scripts/module-build-sdk.mjs:1-3, 368-674` — deterministic artifact emission from `module.json` + optional halves, no shell, no downloads).
- **A suite app already takes a Provident host as a package dependency:** Astral declares `"provident-webhost": "^0.1.1"` beside `provident-ssr` (`Astral/package.json:17-18`), and Astral's lockfile carries the `provident-build-modules` bin (`Astral/package-lock.json:1355`).
- The `@auspicion/*` npm scope **already exists** for a Provident package: `@auspicion/provident-storeroom-js-wasm` is a dependency of both hosts (`Provident-Electron/package.json:100`).

**What "include into the dependencies of the other apps" therefore means concretely today.** Three shapes exist; the first is the only one that works out of the box:

| Shape | What the consuming app does | Status | Citation |
| --- | --- | --- | --- |
| **S1 — bundled artifact** | npm-depends on the module package, runs its build (or its own `provident-build-modules`) to write `<appRoot>/modules/<name>.json` or `dist/modules/<name>.json`, and lists the dir in `app.modules.json` (`modulesDir`) | **works today** — this is exactly how `menus`/`tiles`/`workspace` reach an app, and how Runestone's demo launcher hand-writes `runestone-studio.json` / `emerald-demo.json` into a `modules/` dir under its own `app.modules.json` | `docs/guides/forking.md:160-179`; `docs/L2/module-system/execution.md:34`; `Provident-Node/src/host/modules/seed.ts:91`; `Runestone/scripts/launch-node-demo.mjs:49-96, 180` |
| **S2 — runtime install** | call `module.install`/`module.update` with the manifest **source string** (agent, `module`+`code` gated; or the operator) — the executor's `{kind:'source'; source}` delivery | **works today**, per module; nothing names a *directory* or a package | `docs/L2/module-system/interface.md:30`; `docs/guides/modules.md:56-60`; `src/main/mcp-server.ts:1297-1299` (`module.install`/`update`/`list` in `ALL_TOOLS`) |
| **S3 — signed bundle** | operator (or stdio admin) installs an Ed25519-signed `SignedBundleManifest` + artifacts; persisted under `module-artifacts/bundles/<appNamespace>/<bundleId>/` | **implemented on both hosts**, but **not wired to the module census** (see below) | §5.1 |

There is **no fourth resolution path**: no code in either host scans `node_modules` for a module artifact, no module registry URL, no `provident-module-*` package naming convention. (grep over `Provident-Electron/src/main/modules/**` and `Provident-Node/src/host/modules/**` for a package-resolution path: none; the seeder reads `modulesDir` only — `seed.ts:91`.)

### 2.3 Inter-module dependencies, ordering, and one hard parity break

**Electron.**

- `requires.modules[]` is `ModuleDependency[]` and `requires.app` is an application-version range (`docs/L2/module-system/interface.md:20-21`; the shape is `{ modules: ModuleDependency[]; app: string }`, `src/main/modules/resolver.ts:13, 25, 33-49`).
- The resolver answers **one of three values**: *"the **activation order** (a total order over the admitted set, every dependency before its dependent, the foundation's own contributions before any module's), `dependency-cycle` when the order cannot be built, or `dependency-unsatisfied` naming the module and the range that failed"*; a range the app version cannot satisfy is `application-version-unsatisfied` (`docs/L2/module-system/execution.md:16-17`). The order is the resolver's answer, not a caller convention (`execution.md:18`). Ranges are **comparison-only** — a caret/tilde reads as unsatisfied (`docs/guides/modules.md:54-56`).
- **`requires` also carries a data scope:** *"a module that `requires` another inherits that module's declared addresses (transitively, over the resolver's acyclic graph)"* (`docs/guides/modules.md:349-350`).
- `lifecycle` is **not** a module-level field; it is a per-service field (`command`, `args`, `cwd`, `env`, `ready`, `stop`, `restart`, `port`) that the host starts only when the operator enabled and approved it (`docs/guides/modules.md:636-641`). There is no `dependsOn` (retired), and services are not ordered against modules.

**Node.**

- `requires` is an **array** of `{name, range?}`; a legacy/wrong-shape `requires.modules` or any non-canonical field is refused **`requires-malformed`** (`strata/L2/module-system/detailed-plan.md:109`; `src/host/modules/manifest.ts:423-456`). Resolver: version/floor/cycle/unsatisfied checks, deterministic topological order (`strata/L2/module-system/interface.md:62`).
- **Node adds `exports`** — a *default-deny* declaration of `addresses` and `storageRoots` with explicit per-scope `modes`; the server computes a requester's inherited access as *"intersection of requester declared scopes/modes with dependency explicitly exported scopes/modes only (no automatic inheritance of unexported scopes/declarations)"*, and the operator manifest approval snapshot displays declared + inherited scopes (`detailed-plan.md:109`; implemented: `src/host/modules/manifest.ts:162, 468-493`; `src/host/modules/resolver.ts:227-231, 512-523`; `src/host/modules/ctx.ts:243-248`).
- **Electron has no `exports`** — grep for `exports`/`storageRoots` over `Provident-Electron/src/main/modules/**` returns nothing; its inheritance is the `requires`→`addresses` rule above.

**THE PARITY BREAK THAT GOVERNS THIS QUESTION.** **No single manifest JSON is admitted by both hosts.**

| Manifest member | Provident-Electron | Provident-Node | Citation |
| --- | --- | --- | --- |
| `requires` | object `{modules: ModuleDependency[], app: string}` | **array** `[{name, range?}]`; `requires.modules` → `requires-malformed` | `interface.md:20`; `resolver.ts:13` **vs** `manifest.ts:423`; `detailed-plan.md:109` |
| `schemaVersion` / `contractVersion` | not a manifest member | **required** | `interface.md:16-24` **vs** `manifest.ts:101-109` |
| `eventSubscriptions` | absent (listenership is `capabilities.listeners[]`) | **required** | `docs/guides/modules.md:154` **vs** `manifest.ts:108` |
| `capabilities` keys | 20: `tools, publicTools, listeners, groups, panes, keys, zones, templates, services, storage, dialogues, settings, styles, families, addresses, placeholders, constraints, requests, app, tiles` | 15, closed: `tools, events, store, storage, services, dialogues, menus, tiles, panes, zones, templates, roles, network, render, content` | `docs/guides/modules.md:150-171` **vs** `manifest.ts:128-144` |
| `settings` capability | **yes** (`{id,label}`) | **no** — not in `CAPABILITY_KEYS`, and `exactKeys(raw, CAPABILITY_KEYS)` fails closed | `docs/guides/modules.md:163, 415-431` **vs** `manifest.ts:128-144, 349` |
| `families` / `addresses` | **yes** | **no** (Node's inheritance is `exports`, a manifest-level member) | `docs/guides/modules.md:165-166` **vs** `manifest.ts:128-144` |
| `exports` | **no** | **yes** | grep: none in Electron `src/main/modules/**` **vs** `manifest.ts:162` |
| `capabilities.services[]` entry shape | `{name, endpoint, methods?}`; a missing endpoint is `service-malformed`, a bad scheme `service-endpoint-refused` | `services` is a capability key with its own nested `endpoint:{kind,url?}`, `lifecycle`, `checks` | `docs/guides/modules.md:612, 624`; `src/main/modules/admission.ts:266-307` **vs** `interface.md:59` |

**Consequence.** "A generic module included as a dependency of the other apps" today means **one source package that emits two host-shaped manifests** (or per-host build output), not one artifact every host loads. That is the single biggest mechanical fact in this note. It is *not* a blocker — the artifact is generated by a build step either way — it is a doubled manifest + a per-host parity leg (Runestone already accepts exactly this cost: it targets `provident-electron ^0.5.0` **and** `provident-node ^0.1.0` as a binding parity host, `Runestone/strata/L1/implementation-plan.md:61`; `strata/L2/test-harness/interface.md:83`).

### 2.4 Is there a shared/installed module usable by multiple apps?

**Not across apps, and not across hosts.** What exists:

- **Per-app census** — a module is a row in *this* app's census, seeded from *this* app's `modulesDir` and operator state (`docs/L2/module-system/execution.md:34-36`; `Provident-Node/src/host/modules/seed.ts:66-120`).
- **Per-host operator state** — an operator's enable/disable is a host-local overlay (`provident-module-state.json` on Node, `interface.md:67`); on Electron the census row is in the profile store, seeded forward-only, so *"an operator's disabled row is never re-seeded over, whatever the descriptor or artifact says"* (`docs/guides/forking.md:120-121`).
- **A portable *install* of a *set* of modules** — the signed bundle (§5.1) is the only artifact that is portable across hosts, is not in the app bundle, and is admitted by name. It carries `appNamespace` + `ownedModules` + `artifactDigests` + `assemblyDigest`, and its verified artifacts land under `<profile>/module-artifacts/bundles/<appNamespace>/<bundleId>/` (`Provident-Electron/docs/guides/astral-parity.md:178-207`; `Provident-Node/docs/guides/astral-foundation-extensions.md:43-47`).
- **No suite-level shared-module install** exists: nothing in either host names a "shared" or "global" module root; every path is under the app's own `dist/modules` or the per-profile store (`docs/L2/module-system/execution.md:34`; `Provident-Node` `ProfileLayout` — `strata/L2/shared-contracts/interface.md:583, 606`).

---

## 3. Cross-module sharing mechanics — and what a catalog module would use

### 3.1 `ctx.storage` is **per-module**, jailed, and has **no MCP path**

- Electron: `ctx.storage(name)` *"names a root the manifest declared; the host places `<userData>/modules/<module>/<name>`, jails every relative path … bounds the body at 1 MiB and the listing at 10 000"*; the four verbs are `read`/`write`/`list`/`remove`; the client half reaches **the same table** over the broker (`docs/guides/modules.md:323-328, :116`).
- **A name the manifest does not declare is refused**, on every verb: *"an undeclared name is `storage-unknown` on every verb"* (`Provident-Electron/src/main/modules/storage.ts:6, 91-94`). So one module cannot open another module's declared root through `ctx.storage`.
- Node is explicit about MCP reachability: `ProfileLayout.moduleStorage` = `modules/<module>/<name>/`, classed `resettable`, *"module-storage host-owned roots; **not `provident.data.*`/profile-data accessible**"* (`Provident-Node/strata/L2/shared-contracts/interface.md:606`).
- **Electron has no equivalent statement**, but the same holds by construction: the agent's data door is the store-addressed `provident.data.*` six (`Provident-Electron/src/main/mcp-server.ts:1301-1306`), `ALL_TOOLS` (31 entries, `mcp-server.ts:1274-1307`) contains **no module-storage reader**, and the declared-roots guard is over store families (`src/main/data/types.ts:235, 283`). Treat the Electron half as *by design, unstated* rather than *stated*.
- **This is the direct answer to the UDG's F2.** `docs/specs/unified-design-guide.md:1635-1640` says *"Whether a downstream module can obtain a no-MCP-path store today is **not established**"*. **It is established for a module that owns its data: yes — a module's declared `ctx.storage` root is a no-MCP-path durable store** (`docs/guides/modules.md:323-328`; `Provident-Node/strata/L2/shared-contracts/interface.md:606`). What is *not* established (and does not exist) is a no-MCP-path store that **host code or a sibling module** can obtain: `ctx.storage` is per-module by name (`storage.ts:91-94`), the host's own no-MCP-path storeroom is the D-18 operator-settings instance (`Provident-Electron/src/main/operator-settings/index.ts:1-30`), and no module-declared store is reachable from it.

### 3.2 The store, the realms, and the one shareable write/read scope

- **Two stores on Electron:** the main half's `ctx.store` is *the host's own store* (the profile store — *"the one the app's records and the module registry live in"*), and the client half's `ctx.store` is **the realm store** (`docs/guides/modules.md:88, 107, 355-357`). A module's **family** lives in the **realm store** (`docs/guides/modules.md:345-346`; `docs/guides/forking.md:72-77`).
- **`capabilities.addresses` is the shareable scope:** address PREFIXES the module owns for `ctx.store.write`/`delete` and constraints, on both halves (`docs/guides/modules.md:347-354`). *"a module that `requires` another inherits that module's declared addresses (transitively)"* (`:349-350`); **"Reads are not scoped"** (`:353`); **"A module that declares nothing owns no store data"** (`:352`). Node mirrors this with `exports.addresses` (`Provident-Node/src/host/modules/manifest.ts:162`; `detailed-plan.md:109`).
- **The agent can read any family.** *"the agent **reads** any family through `provident.data.read`, and its `write`/`delete` reaches the root only when the declaration admits it — otherwise `read-only`"*; `authority` is `module` (default) or `module+agent` (`docs/guides/modules.md:341-346`).
- **Electron's data tools take a `host` member** — `'profile'` (default) or `'realm'`, the realm store's image round-tripping through the profile's reserved `['realm']` record (`Provident-Electron/docs/L2/central-data/interface.md:3`, Rev 19; `src/main/data/realm-port.ts:51-89`).
- **Node's wall:** module-family roots are written *only* through moduleCap-verified module-channel store acts applied by the owner realm store; *"direct `realm.persistence.*` module-family access refused even for browser runtimeCap"*, and the destructive/authoritative persistence verbs stay host-internal/operator-origin-only (`Provident-Node/strata/L2/module-system/interface.md:27`).

**⇒ The tension a catalog module runs into.** On **Electron**, a module's data is either:
- in **`ctx.storage`** — no MCP path, **but not readable by any other module** (§3.1); or
- in a **store family / address** — readable by a `requires`-dependent **and by the agent** through `provident.data.read` (§3.2).

There is no third place today on Electron where a module can keep a record that is (a) shared with other modules and (b) not agent-readable. On **Node** there is one — `exports.storageRoots` with explicit `modes` (`detailed-plan.md:109`; `resolver.ts:227-231, 512-523`) — because Node's inheritance schema covers **storage roots as well as addresses**.

### 3.3 The module bus is the only inter-module *channel*; declared services are the only *egress*

- `ctx.call` **never leaves the caller's module** — *"another module's name is `call-foreign` … **the event bus is the only inter-module channel**"* (`docs/guides/modules.md:113`; restated `docs/guides/forking.md:99`; Node: *"never module-to-module RPC"*, `Provident-Node/strata/L2/module-system/interface.md:94`).
- `ctx.events.emit(name, data, {quiet?})` / `on(name, fn)` is *"the module-to-module bus, namespaced to this module"* (`docs/guides/modules.md:95, 114`); on Node, **cross-module subscriptions must be declared** in the manifest's required `eventSubscriptions` closed union, emission stays own-namespace, and the payload is validated (bounded, redacted, `event-payload-refused`) (`Provident-Node/strata/L2/module-system/interface.md:65, 96`).
- `capabilities.services[]` is egress only, and the **declaration is the allow-list**: no URL position exists in a call, the path is relative, redirects are not followed, the timeout is 10 s and the body bound 1 MiB, and the operator's `provident-services.json` holds the approved endpoint, **digest**, an override, and a redirect carrying `auth: {header, scheme, secretRef}` — the secret is a vault key named in the operator file, never in the module (`docs/guides/modules.md:606-641`; `Provident-Node/strata/L2/module-system/interface.md:59`).
- **`capabilities.settings[]`** (Electron only): *"one framed section on the settings surface, filled by the module's own authored nodes … **The host pins no value store: the control and its handler are the module's**, and the section is the frame the host composes"*; the bodyless named handler is *"resolved in the operator graph against the CONTRIBUTING module's own action table"*; a foreign module's fill is refused; *"the agent still cannot dispatch the operator graph"* (`docs/guides/modules.md:415-431`; `D-408`, `D-505`).
- **`capabilities.dialogues[]`** — the host's own picker: *"`file` picks files and the handle **reads** them; `save` picks one path and the handle **writes** the operator's chosen path; `directory` picks one directory as a ROOT and the handle **lists** a relative path inside it. **The operator's pick is the grant**; a path outside it is refused, never followed"* (`docs/guides/modules.md:411-413`). Dialogues are **main-half only** — there is no client-half dialogue route; a client half calls its own main tool through `ctx.call` (`docs/guides/modules.md:632-633, :113`).

### 3.4 What a catalog module would use, in today's mechanics

| Need | Today's available door | Fit |
| --- | --- | --- |
| **Store the catalog (non-secret document)** | `ctx.storage('catalog')` (a single canonical JSON; temp+fsync+rename; 1 MiB body bound) | **fits** — no MCP path; **per-module** on Electron (not readable by dependents); **exportable** to dependents on Node via `exports.storageRoots` |
| **Let a dependent app module read the catalog** | Electron: a `families`/`addresses` root inherited through `requires` | **partial** — works, but the agent then reads it through `provident.data.read` (carve-out: an endpoint/origin allowlist must **not** be MCP-readable) |
| **Tell dependents the catalog changed** | `ctx.events.emit('catalog-changed', {revision, digest})` (ids/digests only) | **fits** — the bus is the one inter-module channel |
| **Operator configure / approve / import** | Electron `capabilities.settings[]` section + `capabilities.dialogues[]` (`file`/`save`) + a main-half tool through `ctx.call` | **fits on Electron** — operator graph, agent cannot dispatch; the picker is the grant |
| **Operator configure on Node** | **nothing module-facing** — no `settings` capability key and no settings door (§4) | **absent** |
| **Reach a provider / credential** | `capabilities.services[]` + the operator's `provident-services.json` `auth.secretRef` | **fits** (host injects the header; the module never sees the secret) |

---

## 4. Host parity: Provident-Electron vs Provident-Node

| Capability a generic catalog module needs | Provident-Electron `0.7.0` (in-tree) | Provident-Node `provident-webhost@0.1.1` | Citation |
| --- | --- | --- | --- |
| Module manifest + executor + resolver + census + `module.install`/`update`/`list` | **yes** | **yes** | `docs/L2/module-system/interface.md:16-24, 96-104`; `modules.md:56-60` **/** `Provident-Node/strata/L2/module-system/interface.md:59-62, 67` |
| Manifest-only module (no halves) | **yes** | **yes** | `docs/guides/modules.md:39` **/** `interface.md:59` |
| `requires` dependency + activation order | **yes** (`{modules, app}`) | **yes** (array) — **incompatible grammar** | §2.3 |
| Declared storage roots (`ctx.storage`) | **yes** | **yes** | `docs/guides/modules.md:323-328` **/** `interface.md:63`; `shared-contracts/interface.md:606` |
| **A dependent module may read the storage root** | **no** (no `exports`) | **yes** (`exports.storageRoots` + `modes`) | grep-nothing **/** `manifest.ts:162`; `resolver.ts:227-231` |
| Store families / addresses | **yes** (`families`, `addresses`) | **no** capability key; equivalents via `store` + `exports.addresses` | `modules.md:165-166` **/** `manifest.ts:128-144, 162` |
| Module event bus | **yes** (`ctx.events`) | **yes**, plus declared `eventSubscriptions` (required) | `modules.md:95, 114` **/** `interface.md:65, 96` |
| Declared services (egress allow-list) | **yes** | **yes** | `modules.md:606-641` **/** `interface.md:59` |
| Host-owned file/save picker (export/import) | **yes** (`capabilities.dialogues[]`) | **yes** (`dialogues` capability key; typed host↔browser adapter, text-only v1) | `modules.md:411-413` **/** `strata/L1/module-map.md:21`; `interface.md:63` (`ctx.dialogue`) |
| **Module-declared operator settings section** | **yes** (`capabilities.settings[]`, operator graph) | **NO** — `settings` is not a capability key and `MainHalfCtx` has no settings door (**F-24**) | `modules.md:415-431` **/** `manifest.ts:128-144, 349`; `strata/L1/reviews/cross-doc-harness.md:274-282` |
| Renderer-side settings surface | the settings pane frames the section | **exists but unwired**: `renderFrame`/`resolveHandler` with `settings-frame-invalid`/`settings-handler-unknown`/`settings-handler-ambiguous`; the only caller found is its own test | `docs/guides/modules.md:417-419` **/** `strata/L2/realm-runtime/interface.md:45`; `src/browser/runtime/surfaces/settings.ts:110-643`; `tests/realm-runtime/ui.test.ts:41-112` |
| Operator-origin admin route/panel | `AdminRoutePanelPort` over an in-memory registry; transport is **IPC** (`window.provident.admin`), principal + `admin` role + fresh re-auth + audit | `AdminRoutePanelPort` implemented host-side (`src/host/auth/astral/admin-registry.ts:61-65, 237-330`); **host API only — no module door registers a route/panel** (no capability key, no ctx member); no shipped registration found | `docs/guides/astral-parity.md:231, 239-241` **/** `admin-registry.ts`; grep for callers: the registry itself only |
| Signed-bundle install | **yes** — Ed25519, public-key trust store `<userData>/provident-bundle-trust.json`, operator/stdio only, quarantine | **yes** — same records, `createBundleInstaller` exported; **not composed in `src/host/runtime/compose.ts`**; nothing reads `ownedModules` into the census | `docs/guides/astral-parity.md:178-207`; `src/main/modules/bundles.ts:1-18` **/** `interface.md:73`; `src/host/modules/index.ts:9-15`; `src/host/modules/bundle.ts:509` |
| Vault / secret reference | `setProviderSecret` seals `provider:<id>:secret`; the vault is the confidential-data port; **no module-facing secret door** — a secret reaches a module only as the host-injected service header | `SecurityAuthPort.resolveSecret({secretRef, …})`, caller-owner-scoped; `secretHeaders` a closed allow-list resolved host-side | `Provident-Electron/src/main/auth/service.ts:461-487` (per the lookup note) **/** `Provident-Node/strata/L2/shared-contracts/interface.md:543, 647` |
| Operator no-MCP-path storeroom | **yes** — one own store instance, own file, no MCP path (D-18) | **no direct equivalent**; the operator's control files live behind admin-origin routes + `ControlPolicyPersistencePort` | `Provident-Electron/src/main/operator-settings/index.ts:1-30` **/** `shared-contracts/interface.md:615, 660` |
| Host-parity discipline already practiced by an app | Runestone targets `provident-electron ^0.5.0` and `provident-node ^0.1.0`, with a host-parity driver, an observation pair per host, and a parity-gap register that blocks release on any unregistered difference | same | `Runestone/strata/L1/implementation-plan.md:61`; `strata/L2/test-harness/interface.md:61, 83` |

**Refinement of F-24** (worth recording for the review gate): the defect is real but narrower than "Node has no settings capability at all". Node's **renderer** has a settings surface with canonical refusals (`strata/L2/realm-runtime/interface.md:45`; `src/browser/runtime/surfaces/settings.ts`), and the L2 row says it applies *"declared settings frames/fills from `module-system`/foundation declarations"* — but `module-system` admits **no** `settings` capability key (`manifest.ts:128-144`, `:349`) and has **no settings door** in `MainHalfCtx` (`interface.md:63`; `cross-doc-harness.md:280`), so no module can declare a section on Node. The missing half is the *declaration and the host-side frame producer*, not the renderer.

---

## 5. Distribution and plugin gates

### 5.1 What exists today

- **Signed bundles on both hosts** (Ed25519, operator-origin or stdio admin only, never app-origin/browser/MCP/public; app-origin attempts refuse `admin-origin-required`/`admin-forbidden`). Electron Stage E is **landed** (`docs/guides/astral-parity.md:251`), with the signed payload pinned byte-exact in `src/main/modules/bundles.ts:7-12` and the ten refusals at `bundles.ts:14-18` / `astral-parity.md:192-204`. Node's contract is in `strata/L2/module-system/interface.md:73`, the operator guide at `docs/guides/astral-foundation-extensions.md:43-47`, and the code at `src/host/modules/bundle.ts` (install/verify/enable/disable/quarantine).
- **What is missing around it:** *"private signing key custody or signing tooling (operator-held outside Provident-Node)"* is explicitly **out of scope** for the host (`Provident-Node/strata/L2/module-system/interface.md:112`); no signing CLI was found in either repo (the Electron bins are `provident-build-modules`, `provident-preflight`, `provident-reset` — `Provident-Electron/package.json:39-43`; Node adds `provident-battery` — `Provident-Node/package.json:56-60`). Node exports `createBundleInstaller` but the composition root does not wire it (`src/host/runtime/compose.ts`: no `bundle` reference; `src/host/modules/index.ts:9-15`), and **no code path was found that turns a bundle's `ownedModules` into census rows** (the seeder reads `descriptor.modulesDir` only: `src/host/modules/seed.ts:91`). So a signed bundle today is an *admitted, quarantined, digest-verified artifact store* plus a `verifyOnLoad` check — not a turnkey third-party install that activates modules.
- **Also note the version reality:** Electron `0.7.0` is **in-tree but not released** (*"`0.7.0` is not released. **Stage A is landed**"*, `docs/guides/astral-parity.md:8-10`; stages B–G are recorded as landed in §4's table at `:243-254`, stage H pending); the published package the forking guide tells downstreams to install is the older line (`docs/guides/forking.md:180-183`). Runestone pins `^0.5.0` (`Runestone/strata/L1/implementation-plan.md:61`). A suite module shipped as a dependency therefore hits **three different Electron versions** depending on which app consumes it.

### 5.2 What is planned, not built

| Component | State | What it would change | Citation |
| --- | --- | --- | --- |
| **Provident-Cordis** (modifiability meta-framework) | **PLANNED** — *"Cordis is a hard gate before Emerald self-customization"* | a plugin/extension layer above modules; would give a generic module a *host-agnostic plugin* shape | `docs/decisions.md:24` (`EMERALD-CORDIS-GATE`); `docs/architecture-overview.md:260` |
| **Alchemist** (searchable repository backend for **Provident-Cordis plugins**, Layer 3) | **PLANNED** — scoped to a *plugin repository*, not a config service | the only named "install from a registry" surface — **gated on Cordis**, and its **plugin-format contract is an open pending item** *"compatible with Provident-Cordis and installable by apps + Astral-hosted web apps"* | `docs/architecture-overview.md:149, 244-247`; `docs/decisions.md:31`; `docs/pending.md:28, 36` |
| **Provident-DSL** | **PLANNED** (Layer 1) | no module-distribution role stated | `docs/architecture-overview.md:260` |
| **Third-party install path today** | **none beyond S1 (artifact in the app's `modulesDir`) and S3 (operator-signed bundle)** | — | §2.2, §5.1 |
| **Suite-module distribution convention** | **none found** — no shared module root, no suite module registry, no `@auspicion/provident-*` module convention (the scope exists for `@auspicion/provident-storeroom-js-wasm` only) | a new decision | `Provident-Electron/package.json:100` |

**So: can a generic module be "included in the dependencies of the other apps" *before* Cordis?** **Yes — as S1**, and only as S1: an npm package whose build emits a per-host manifest artifact into the consuming app's `modulesDir`, with the app's `app.modules.json` pointing at it. That is not a plugin registry and needs no Cordis: it is the same mechanism the foundation's own `menus`/`tiles`/`workspace` use (`docs/guides/forking.md:160-162`). It is a *build-time* inclusion, not an *install-time* one: the module is code inside the app bundle, trusted exactly as the app is, and `module.install` never runs (`docs/guides/modules.md:14-17, 56-60`).

---

## 6. Readiness verdict

### 6.1 Readiness table (capability · Electron · Node · verdict · gap/handoff)

| # | Capability | Electron | Node | Ready? | Gap / handoff |
| --- | --- | --- | --- | --- | --- |
| 1 | A generic module packaged in an npm package and built into an app's `modulesDir` | yes (`provident-electron/build`, `types`) | yes (`provident-webhost/build`, `types`) | **ready** | publish a module package; a per-host manifest emitter |
| 2 | One manifest accepted by both hosts | **no** | **no** | **absent** | §2.3 grammar divergence (`requires`, `schemaVersion`, `eventSubscriptions`, `settings`/`families`/`addresses` vs `exports`/`store`/`events`); handoff to both hosts or a per-host emitter |
| 3 | Operator settings section for a module | yes | **no** | **partial** | **F-24** — Node has no `settings` capability key and no settings door; fix = Node `module-system` + `shared-contracts` (declaration key + frame producer), and the renderer surface already exists |
| 4 | Operator file/save picker (export/import bundle) | yes (§3.3) | yes | **ready** | — |
| 5 | Catalog stored with no MCP path | yes (`ctx.storage`) | yes (`ctx.storage`, explicitly walled) | **ready per module** | resolves F2 *for a module*; **not** for host code or a sibling |
| 6 | A sibling module reading the catalog | **no** | yes (`exports.storageRoots` + `modes`) | **partial** | Electron needs an `exports`-shaped scope (or accept agent-readability of a store family) |
| 7 | Catalog change notification between modules | yes (bus) | yes (bus + declared `eventSubscriptions`) | **ready** | ids/digests in the payload only (carve-out) |
| 8 | Provider egress with operator-approved endpoints + a vault-held credential | yes (`services[]` + `provident-services.json`) | yes | **ready** | the catalog document must **not** carry the allowlist over MCP (§6.4) |
| 9 | Signed third-party module install | landed (Stage E) | implemented, **not wired** | **partial** | no signing tooling; `createBundleInstaller` not composed; `ownedModules` → census path missing |
| 10 | A suite-wide shared module home | **no** | **no** | **absent** | every root is per-app or per-profile (`docs/L2/module-system/execution.md:34`; `shared-contracts/interface.md:583, 606`) |
| 11 | Plugin registry / third-party install path | **no** | **no** | **absent** | gated on **Cordis** (PLANNED) then **Alchemist** (PLANNED, open plugin-format item) |

### 6.2 Verdict — **B+E as a generic module**

**Ready on Electron, blocked on Node, and strictly *harder* than the lookup note's original framing — for one reason that is mechanical and one that is architectural.**

- **What works today (Electron, and most of Node):** a module package declares `capabilities.storage[{name:'catalog'}]` + `capabilities.settings[{id:'catalog'}]` + `capabilities.dialogues[{name:'bundle', kind:'save'|'file'}]` + `capabilities.services[]`; its **settings section** is the operator's home (operator graph, agent cannot dispatch — carve-out-conformant), its **dialogues** are the export/import file grant, its **`ctx.storage`** is the no-MCP-path store, and its **bus** event tells dependents the revision changed. Every one of those doors exists on Electron *today* and needs no foundation change (§3.3, §3.4). **The shape is: `@auspicion/provident-model-catalog` (npm) whose build emits `model-catalog.json` into the app's `modulesDir`, plus the app's `app.modules.json` entry and a `requires` edge from each AI-bearing module.**
- **What is missing, and the effort:**
  1. **Per-host manifests** (§2.3) — small, but unavoidable; the Runestone precedent (two manifests, a parity leg) is the cost model.
  2. **A way for a sibling module to read the catalog on Electron** (§3.1/§3.2). Today the only two options are *agent-readable store family* (breaks the carve-out for the allowlist portion) or *not shared at all*. The honest options are: (a) a Node-style `exports.storageRoots` + `modes` in Provident-Electron — a **foundation corpus change** on Electron; (b) put the catalog in a family and exclude the endpoint allowlist from it (the allowlist then stays in each app's own operator record, and the file/bundle carries it operator-to-operator only); or (c) **let each app keep reading it by reference from the bundle** (no live sharing at all — which reduces the design to **B+E as the lookup note framed it**, i.e. a file + an operator import).
  3. **The Node operator surface** — **F-24**. Without a `settings` capability key or a settings door, a generic module on Node has **no operator-origin home**: its only UI capability is app-origin `panes`/`templates`/`tiles` (`manifest.ts:128-144`), and the operator-origin admin registry is a host API with no module door (`src/host/auth/astral/admin-registry.ts:61-65`). So on Node the import surface is either (i) host code the app writes per app, or (ii) **a Node foundation change**.
  4. **Three Electron versions in flight** (§5.1) — a packaged module must declare a compatible range across `^0.1.x`, `^0.5.0`, `^0.7.0`, and `requires.app` is judged against one `appVersion()` authority (`docs/L2/module-system/execution.md:17, 20-23`).
- **Does it beat the original framing?** **No on Electron's *sharing* axis, yes on the *surface* axis.** The lookup note's B+E already proposed a schema-versioned non-secret document + an operator export/import bundle; packaging that document as a **module** adds: a host-provided operator home (Electron settings section), a host-provided file grant (dialogues), a host-provided no-MCP-path store (`ctx.storage`), a census-visible identity, and an install/update path — **none of which the file framing had to specify**, and all of which already exist on Electron. What it *adds* as cost is the per-host manifest split and the Node operator gap. **Net: on Electron, a generic module is the cheapest way to land B+E; on Node it is not landable as a generic module without F-24.**

### 6.3 Verdict — **C-lite as a generic module**

**The generic module *is* most of C-lite on Electron — and that is the significant finding.** C-lite as the lookup note framed it asked for a *generic, AI-free, operator-owned, no-MCP-path shared config record* plus a *main-half secret-ref door*, and priced it as a foundation corpus reopen (two hosts, twin units, F2, F-24).

- **What a generic module already supplies, with zero foundation change and zero AI tokens:**
  - **a no-MCP-path store** — `ctx.storage('config')` (`docs/guides/modules.md:323-328`; `Provident-Node/strata/L2/shared-contracts/interface.md:606`) ⇒ **F2 is answered for a module-owned record**;
  - **an operator-owned home** — the Electron `capabilities.settings[]` section, whose handler is the module's and whose frame is the host's, in the operator graph, undispatchable by the agent (`docs/guides/modules.md:415-431`);
  - **a shared, AI-free read path** — the store addresses a `requires`-dependent inherits (`modules.md:347-354`) or, on Node, `exports.storageRoots` with `modes` (`manifest.ts:162`);
  - **no AI concept in the foundation** — the record lives in a module artifact under `dist/modules/`, so *"the foundation has zero AI concept"* (`docs/specs/unified-design-guide.md:1010`) and the L0-V7(b) rejection (`docs/specs/unified-design-guide-review.md:469` per the lookup note) is not touched; a `grep` over `Provident-Electron/src` stays 0 because the module's own source is **not** in `src/`.
- **What a module can NOT supply — the two things that keep C-lite a foundation question:**
  1. **A shared record readable by a *sibling module* on Electron** (§3.1/§3.2) — again the missing `exports`-shaped scope. C-lite says *"a shared config record that more than one module/app on a host can read"*. A module can own such a record only if it is placed in a store family — which makes it **agent-readable** (`provident.data.read`, `modules.md:341-342`). *"Shared AND no-MCP-path"* on Electron today requires either the record to be host-owned (foundation work) or the agent-readability to be accepted (a carve-out question, not a mechanical one).
  2. **The main-half secret-reference door** — a module still cannot reach a vault key directly; it gets a credential only through `ctx.service(name)` + the operator's `provident-services.json` `auth.secretRef` (`docs/guides/modules.md:606-641`; Node's `resolveSecret` is a host port, `Provident-Node/strata/L2/shared-contracts/interface.md:647`). A generic module does not add this door; a catalog module does not need it (the catalog is non-secret), so **for the catalog use case the secret-ref door is optional**.
- **Effort:** the C-lite *foundation* route is **Large** (two hosts, twin units, F2 + F-24 resolved, reopening a corpus the review refused once). The **module** route is **Small-to-Medium** on Electron (a manifest, a storage root, a settings section, a dialogue picker, a bus event, a per-host emitter) plus **the one unresolved question** from §6.2 item 2. **On Node it is still blocked on F-24.**
- **Verdict:** *C-lite **as a generic module** is the cheapest C-lite available and it is essentially free on Electron* — but it delivers only the *per-module* half of C-lite. The literal C-lite ("a shared config record a downstream module can obtain") still needs the foundation extension point the UDG calls **F2** (`docs/specs/unified-design-guide.md:1635-1640`, `:147`).

### 6.4 Does "a generic Provident module included as a dependency" change the D2/D4/carve-out analysis?

| Question | Finding |
| --- | --- |
| **D2 (local-first; no required Layer-3 dependency)** | **Unchanged and still satisfied.** A module is bundled into the app (`docs/L2/module-system/execution.md:34`); no Layer-3 service is involved; no Augur/Firmament/Alchemist dependency is introduced. A module dependency is a *build* dependency of the app, not a runtime service dependency. |
| **D3 (interconnection as the selling point)** | Neutral-to-positive: an app declaring `requires.modules: [{name:'model-catalog'}]` is a visible feature crossover between suite apps without a paywall. |
| **D4 carve-out (`D4-CARVEOUT-SCOPE`)** | **Depends entirely on which door the catalog uses.** A module's **`ctx.storage` root has no MCP path** and its **Electron settings section is in the operator graph the agent cannot dispatch** ⇒ conformant. A module's **store family/address is agent-readable through `provident.data.read`** (`docs/guides/modules.md:341-342`) ⇒ an endpoint/origin allowlist placed there is in the carve-out and **must not** ride that door. **On Node there is no operator-origin module door at all**, so a module's only home is app-origin (`panes`) ⇒ **non-conformant for endpoint config** until F-24 is closed. This is the sharpest new finding of this pass: *"a generic module" does not by itself preserve the carve-out — the choice between `ctx.storage` and a store family does.* |
| **`D4-CARVEOUT-SCOPE`'s list** | The lookup note already proposed adding *"the shared model catalog document and its export/import bundle"* to item 3 (`docs/decisions.md:28`; `docs/specs/unified-design-guide.md:843-845`). A module-shaped catalog does not change that: the document still carries operator-approved origins/base URLs, so it is still a carve-out artifact and **still not MCP-settable or MCP-readable** — which is precisely why the store-family door is disqualified and `ctx.storage` is the right one. |
| **UDG-M7 ("per app; a foundation registry is rejected")** | A catalog **module** is not a *foundation* registry: the rejection was of promoting an AI registry into the foundation (`docs/specs/unified-design-guide.md:1008-1010`), and a module artifact lives in the app's `dist/modules/`, not in the foundation's `src/`. **But** a module bundled into every app *is* a suite-wide shared catalog in substance, so **UDG-M7's "provider/model registry stays per app" is still superseded** — the same amendment the lookup note already listed (its change #1), now phrased as: *"a shared catalog may be delivered as a module artifact; the per-app registry is the host binding"*. Also note the census gains a row in every consuming app, and each consuming app's own unit gains a `requires` edge. |
| **UDG-L8 / UDG-L9** | Unchanged by the packaging choice: L8's *"not suite-wide"* (`unified-design-guide.md:660-666`) and L9's home (`:668-687`) still need the amendments the lookup note listed — plus one new fact for L9: on Electron the module's `capabilities.settings[]` section **is** a lawful operator surface (the L9 sentence already names it), while on Node the same module has **no** home until F-24. |
| **F2** | **Partially answered:** a downstream *module* can obtain a no-MCP-path store today (§3.1). What F2 asked — a record **shared** across modules with no MCP path — is **still not established** on Electron. |
| **Cordis / Alchemist** | Neither is required for the module framing; both would be required only for *install-time* third-party distribution (§5.2). |

---

## 7. Open questions for the user

1. **One package, two manifests — acceptable?** A single module cannot carry one manifest both hosts admit (§2.3). Is a per-host emitter inside one npm package (`@auspicion/provident-model-catalog` emitting `model-catalog.electron.json` / `model-catalog.node.json`) the expected shape, or should the two hosts' manifest grammars be reconciled first (a Provident handoff)?
2. **On Electron, where does the *shared* catalog live — `ctx.storage` (no MCP path, not readable by sibling modules) or a store family (readable by siblings and by the agent)?** The carve-out makes an endpoint allowlist disqualifying for the family door. If siblings must read it live on Electron, is a Node-style `exports.storageRoots` + `modes` extension in Provident-Electron acceptable (a foundation change)?
3. **Is a per-host operator surface acceptable on Node, or is F-24 funded?** Today a generic module has no operator-origin home on Node. Choose: (a) fund F-24 (Node `settings` capability key + host frame producer — the renderer surface already exists), (b) each app writes a host-side admin-panel route through `AdminRoutePanelPort` (host code per app), or (c) Node accepts an app-origin pane (non-conformant for endpoint config).
4. **Is the catalog's *owner* a module of its own, or Runestone's existing `runestone-models` module?** Runestone's `runestone-models` already declares `storage: [{name:'providers'}]`, `settings: [{id:'providers'}]` and provider service aliases (`Runestone/src/modules/runestone-models/manifest.json:1-17`), and its corpus is FROZEN with the tier mapping deferred (R1). Making it the shared module adds to a frozen corpus; a new `model-catalog` module needs a new owner.
5. **Who signs the bundle, and with what tooling?** Signing keys and tooling are explicitly out of scope for the host (`Provident-Node/strata/L2/module-system/interface.md:112`) and no signing bin exists in either repo. Is the B+E *bundle* a module artifact (no signing), an operator-signed bundle (signing tooling needed), or simply a file the operator picks through a module `dialogues` handle (no signing, no new tooling — the picker is the grant)?
6. **Does the module framing change the "configure once" promise?** A bundled module gives a *build-time* inclusion, not an *install-time* one: each app bakes the catalog module in. Is "installable into an existing app by the operator" required — which would be S3 (signed bundle) and therefore needs the missing `ownedModules` → census path, or Cordis/Alchemist?
7. **Which Electron version does a suite module target?** `0.7.0` is in-tree but unreleased, Runestone pins `^0.5.0`, and the forking guide's published line is older (§5.1). A packaged module has to declare a compatible window (and `requires.app` is judged against one authority).

---

## 8. Source list

**This repo (`Auspicion Suite/`):**

- `docs/research/2026-12-28-centralized-model-provider-lookup.md` — the recommendation (B+E), the fallback (C-lite), the contract-change table (§5.3), the property candidates (§5.4)
- `docs/specs/unified-design-guide.md` — §1.3 deferred units incl. U9/R1/**F2** (`:131-148`); §4.2.3 UDG-L8 (`:660-666`), UDG-L9 (`:668-687`), UDG-L10/L12/L13 (`:689-720`); §4.3.7 **UDG-M7** (`:1006-1019`); §7.2 unverified items — the **F2** sentence (`:1635-1640`); §7.3 deferred units (`:1656-1661`)
- `docs/specs/unified-design-guide-review.md` — L0-V7(b) (`:121`) and the foundation-registry rejection (`:469`), per the lookup note
- `docs/decisions.md` — D1–D4, `D4-CARVEOUT-SCOPE` (`:28`); `EMERALD-CORDIS-GATE` (`:24`); `NEW-COMPONENTS-3` — Alchemist PLANNED (`:31`)
- `docs/architecture-overview.md` — Alchemist in the registry (`:149`); §5 layering, Alchemist Layer 3 (`:244-247`); dependency direction and the Layer 1/2/3 summary incl. Provident-DSL/Provident-Cordis (`:249-266`)
- `docs/pending.md` — open item #11, the Alchemist plugin-format contract (`:36`); Emerald/Cordis ordering resolved (`:28`); D10 parked (`:77`)
- `docs/defects.md` — GAP-17/20/31/32 (Provident-Node corpus state), GAP-33 (an example foundation-extension handoff, `:823-827`)
- `AGENTS.md` — D1–D4, the gate topology, the defect-catalogue + handoff rule

**`Provident-Electron/` (0.7.0 in-tree):**

- `docs/guides/modules.md` — what a module is (`:12-17`); the example manifest (`:19-37`); the census row carries the declaration set (`:39`); public tools (`:47-52`); version ranges + the install gate (`:54-60`); the two ctx halves (`:82-117`); `ctx.call` never leaves the caller (`:113`); the declaration-set table (`:148-171`); the render pipeline (`:173-290`); storage (`:323-338`); families (`:338-346`); declared store addresses (`:347-354`); the main store (`:355-367`); store listeners/constraints (`:368-389`); dialogues (`:411-413`); **settings (`:415-431`)**; store patterns (§4.1); services (`:606-641`); lifecycle (`:636-641`); what a module must never do (`:672-686`); the refusal vocabulary (`:688-710`)
- `docs/guides/forking.md` — the foundation build and the artifact set (`:105-121`, `:143-169`); **update the downstream / take the package** (`:176-188`); module families (`:72-77`)
- `docs/guides/astral-parity.md` — 0.7.0 unreleased / Stage A (`:8-10`); records and ports (`:36-55`); profile entries (`:64-65`); signed bundles, the signed bytes and the ten refusals (`:178-207`); the admin registry and IPC dispatch (`:226-241`); **stage table (`:243-254`)**
- `docs/web-host.md` — the parity list: module seed from `dist/modules/*.json` (`:25`); the module system (`:31-42`); the two ctx tables (`:47-63`); storage roots (`:115`); settings sections (G9, `:117`)
- `docs/L2/module-system/interface.md` — the manifest's seven members (`:14-26`); two deliveries / one loader (`:28-33`); the two ctx halves (`:35-61`); listener declarations (`:63-67`); admission (`:69-80`); the surface (`:92-104`); the battery (`:106-121`); assumptions (`:128-135`)
- `docs/L2/module-system/execution.md` — activation and inverses (`:9-12`); **the resolver (`:16-18`)**; the application-version authority (`:20-23`); the client crossing (`:25-29`); **`app.modules.json` (`:32-36`)**
- `docs/L2/central-data/interface.md:3` (Rev 19, the data tools' `host` member)
- `src/shared/module-contract.ts`; `src/main/modules/{resolver,admission,storage,seed,index,bundles}.ts` — `requires` object + ranges (`resolver.ts:13, 25, 33-49`); service admission (`admission.ts:266-307`); settings admission (`admission.ts:377-385`); storage name allow-list (`storage.ts:6, 91-94`); signed bundles (`bundles.ts:1-18`)
- `src/main/mcp-server.ts:1274-1307` — `ALL_TOOLS` (31 names; `module.install`/`update`/`list` at `:1297-1299`; the six `provident.data.*` at `:1301-1306`)
- `src/main/operator-settings/index.ts:1-30` — the D-18 no-MCP-path storeroom
- `src/main/auth/service.ts:461-487` — the admin-gated provider-secret write (per the lookup note)
- `src/main/data/{types.ts:235, 283, 300; realm-port.ts:51-89}` — declared roots and the realm store bridge
- `package.json` — `0.7.0` (`:3`); exports `.`/`./types`/`./build`/`./preflight`/`./reset`/`./battery` (`:16-38`); bins (`:39-43`); `@auspicion/provident-storeroom-js-wasm` (`:100`)

**`Provident-Node/` (`provident-webhost@0.1.1`):**

- `strata/L1/module-map.md` — `module-system` row incl. signed-bundle admission/Ed25519 (`:18`); `module-storage` (`:20`); `module-dialogues` (`:21`); `module-services` (`:22`); `foundation-modules` (`:29`); `packaging` and its bins (`:31`)
- `strata/L2/module-system/interface.md` — status IMPLEMENTED (`:7`); D-01…D-32 and the Astral–Firmament delta (`:11-35`); the interface surface incl. delivery/admission (`:59`), executor (`:60`), **resolver with `requires` inheritance + default-deny `exports` (`:62`)**, **the exact 11-key `MainHalfCtx` (`:63`)**, registration/declarations (`:64`), the event bus (`:65`), **census/seed + operator state (`:67`)**, artifact/composition (`:68`), **signed-bundle admission (`:73`)**, tool exposure + admin registry (`:74`), consumed provider ports (`:83`), no module-to-module RPC (`:94`), out-of-scope incl. **signing tooling (`:112`)**
- `strata/L2/module-system/detailed-plan.md:109` — the **`requires` inheritance schema** and the refusal of legacy `requires.modules` as `requires-malformed`
- `strata/L1/reviews/cross-doc-harness.md:274-282` — **F-24**
- `strata/L2/realm-runtime/interface.md:45` — the settings surface row; `detailed-plan.md:150, 243`
- `strata/L2/shared-contracts/interface.md` — the refusal census (`:77, 84`); service schemas and `secretHeaders` (`:542-543`); `HostPaths`/`ProfileLayout` (`:583`); **`moduleStorage` is not `provident.data.*`-accessible (`:606`)**; reserved internal profile records (`:614-615`); `SecurityAuthPort.resolveSecret` (`:647`); `FileAccessEvent` (`:440`)
- `src/host/modules/manifest.ts` — required/optional/allowed manifest keys (`:101-126`); **`CAPABILITY_KEYS` (`:128-144`)**; `EXPORT_KEYS` (`:162`); `requires` must be an array (`:423-456`); `exports` validation (`:468-493`); `exactKeys(raw, CAPABILITY_KEYS)` (`:349`)
- `src/host/modules/resolver.ts:227-231, 512-523`; `src/host/modules/ctx.ts:243-248` — the inherited storage roots
- `src/host/modules/seed.ts:49-58, 91` — `AppModulesDescriptor` and artifact discovery
- `src/host/modules/bundle.ts` (install/verify/enable/disable/quarantine; `verifyOnLoad` at `:509`); `src/host/modules/index.ts:9-15` (`createBundleInstaller` exported); `src/host/runtime/compose.ts` (no bundle wiring — grep)
- `src/host/auth/astral/admin-registry.ts:61-65, 237-330` — the operator admin panel registry (host API)
- `src/browser/runtime/surfaces/settings.ts` + `tests/realm-runtime/ui.test.ts:41-112` — the renderer settings surface and its refusals
- `docs/guides/trust.md:3-13, 23-29` — trust posture, the ten-key `MainHalfCtx` statement, declared cross-module event subscriptions
- `docs/guides/astral-foundation-extensions.md:43-47` — signed-bundle module sideload; `:53` — the admin panel registry
- `scripts/module-build-sdk.mjs:1-3, 368-674, 676-840` — the module build SDK and the artifact contract
- `package.json:3, 32-60` — `0.1.1`, exports `.`/`./types`/`./build`/`./preflight`/`./reset`/`./battery`, the `provident-build-modules` bin

**`Runestone/`:**

- `src/modules/runestone-models/manifest.json:1-17` — the model-provider module's manifest today (`storage: [{name:'providers'}]`, `settings: [{id:'providers'}]`, provider service aliases; no tools)
- `strata/L2/model-provider/interface.md:31, 357` (`ctx.storage('providers')`); `detailed-plan.md:67, 75, 245, 247`; `L3/design.md:13`
- `strata/L2/graph-studio-ui/L3/design.md:13` — a module `manifest.json`'s declared shape
- `src/modules/runestone-a2a/manifest.json:1-95` — a full module manifest in Runestone's own grammar (note `main`/`client` as file paths, `services` as `{alias, kind}`, `settings` with `surface`/`requiresAdmin`/`audited`, panes as `{id, zone, nodes, actions}`, `listeners` as strings — **not** the foundation's admission grammar; see §2.3)
- `strata/L1/implementation-plan.md:61` — `provident-electron ^0.5.0` + `provident-node ^0.1.0` parity target (D-01/D-28); `strata/L1/reviews/architectural-decisions.md:11`
- `strata/L2/test-harness/interface.md:61, 83` — the host-parity driver and the host doubles
- `scripts/launch-node-demo.mjs:49-96, 173-206` — a hand-authored `app.modules.json` + `modules/*.json` artifact set imported into a real provident-node profile

**`Astral/`:**

- `package.json:17-18` — `provident-webhost: ^0.1.1` as a package dependency; `package-lock.json:1355` — the `provident-build-modules` bin

---

*End of the intake research note — input to a future proposal on a centralized model/provider lookup. No decision, no tracker row, no other file modified by this pass.*
