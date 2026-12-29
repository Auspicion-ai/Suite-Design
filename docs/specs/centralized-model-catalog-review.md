# Centralized Model/Provider Catalog — Proposal Review (Gate 1)

- **Document ID**: `CENTRALIZED-MODEL-CATALOG-REVIEW-001`
- **Status**: **GATE 1 COMPLETE — GO-AHEAD GIVEN (2026-12-28, §7.7); GATE 2 LANDED (2026-12-28)** — `U-CAT-1` landed (`docs/pending.md` S3 LANDED; `docs/next-steps.md` Pass 19u; `MODEL-CATALOG-001` ACTIVE; the guide amended 2026-12-28); the gate-2 read-only reviewer loop returned EMPTY after 5 MINOR fixes. validity ✓ ∥ critique ✓ → architecture review ✓ → change analysis ✓ — all **PROCEED-WITH-RESHAPES**.
- **Proposal under review**: `docs/specs/centralized-model-catalog-proposal.md` (`CENTRALIZED-MODEL-CATALOG-PROPOSAL-001`).
- **Intake research**: `docs/research/2026-12-28-centralized-model-provider-lookup.md`; `docs/research/2026-12-28-model-catalog-as-a-shared-module.md`; `docs/research/2026-12-28-per-host-credential-store.md` (+ OS-vault addendum).
- **Answer inputs**: `docs/specs/unified-design-guide-review.md` §7.19–§7.23 (the open-questions review + the user's answers Q-1..Q-14, R-1..R-7, the alternate-store exception).
- **Grounding**: `docs/specs/unified-design-guide.md` (`UNIFIED-DESIGN-GUIDE-001`); `docs/decisions.md` (D1–D4, `D4-CARVEOUT-SCOPE`, `UNIFIED-DESIGN-GUIDE-001`); `docs/architecture-overview.md`; `docs/integration-matrix.md` §5; `docs/pending.md`; `docs/defects.md`; `docs/HANDOFF.md` (Rounds 7–9); `AGENTS.md`.

---

## 1. What the proposal asks

A shared, non-secret model/provider **catalog** (providers, models, `fast`/`mid`/`heavy`/`ultra`
defaults) delivered as a new generic Provident module (`model-catalog`), with dependents reading it
via the module bus/public tool and a per-host operator-approved export/import bundle; a **per-host
provider-credential vault** (A-narrow: provider credentials only, passphrase-arm only, alias-scoped
keys, one vault per OS user/host, **configurable alternate store** e.g. a trusted external DB for
multi-user data); and nine changes to `UNIFIED-DESIGN-GUIDE-001` (UDG-M7 split, UDG-L8 suite
defaults + precedence, UDG-L9, UDG-M2 override, §4.2.8 item 3, UDG-M5 `CredentialMissing`, register
rows, amendment matrix, handoffs). Fifteen candidate properties (CMC-01..CMC-15).

---

## 2. Intake research summary

- **Lookup note** (B+E recommended): no shared-config home exists anywhere in the suite; Runestone's
  registry is per-app (`ctx.storage('providers')`, frozen corpus); Electron's vault is per-app
  `userData`; Node's vault is per profile; UDG-M7 pins the registry per-app and rejects a
  foundation registry; UDG-L8 says "not suite-wide".
- **Module note** (ready on Electron, blocked on Node at the time): module = manifest + two
  optional halves; bundled `dist/modules` artifacts via `app.modules.json` + `provident-build-modules`
  SDK; `requires.modules` dependency + address inheritance; `ctx.storage` per-module, no MCP path;
  `capabilities.settings[]` Electron operator surface; Node had no settings capability (F-24) —
  **since fixed by Node's `D-11`/`gap-36-settings-capability` (GAP-36 closed)**; **no single
  manifest is admitted by both hosts** (per-host emitter required); no Electron `exports`.
- **Per-host credential note** (Q-2): "once per host" not achievable today — Electron has **no
  model-provider-credential door** (`setProviderSecret` is OIDC/OAuth2-only), the vault is per
  app-profile; two Electron apps share only the OS keychain; Node's `host:` namespace exists but the
  module-services `secretResolver` is wired in tests only and `callerOwnsRef` refuses a
  principal-less module caller. Recommended **A-narrow**; D and E do NOT answer Q-2.
- **OS-vault addendum**: apps are differentiated per packaged fork (the vault file is per app-name
  `userData`); the OS keychain differs by platform (macOS per-app-name; Linux libsecret with
  `basic_text` refused; **Windows DPAPI per OS user**); Node has no OS vault; the passphrase arm is
  the only app-independent arm; **Astrographer's `provident-electron` package name is a collision
  hazard**.

---

## 3. Validity review (step 1) — verdict: **PROCEED-WITH-RESHAPES**

The catalog module's doors all exist on both hosts after Node's `D-11` (settings capability,
operator-origin settings surface, `ctx.storage`, `dialogues`, `capabilities.settings[]`); the
A-narrow vault fits the foundation's `Vault` port on Node (`VaultAdapter` injectable) and needs the
four small pieces R-3 funds on Electron. The amendments preserve D1–D4 and the guide's
foundation-registry rejection. **But the design does not deliver its own headline promise as
written**: `ctx.storage('catalog')` is **per app**, while Q-1 and the proposal text say "per host";
and on Electron there is no conformant door for a sibling app-module to read it. Both are BLOCKERs
for the "configure once for the suite" claim.

### 3.1 Validity findings

| ID | Sev | Claim / finding | Recommendation |
| --- | --- | --- | --- |
| L0V-01 | **BLOCKER** | **No per-host catalog home.** Q-1 says "copied/imported **per host**" while §3.1 stores it in `ctx.storage('catalog')` (**per app**): three Electron apps = three catalogs, three imports, three approvals, three override records ("no shared-config home exists" — lookup note). | Rule on the sharing unit: per-app (re-price Q-1) or fund a host-level shared catalog record (generic, AI-free foundation change). Do not keep both statements. |
| L0V-02 | **BLOCKER** | **The Electron read door is unresolved and the named one is an MCP path for a carve-out artifact.** Dependents read "via the module bus / the module's public tool" — a `publicTools` entry is agent-reachable; `ctx.storage` is unreadable by a sibling (`storage-unknown`); a store family is agent-readable (`provident.data.read`). The guide records this: "not established is a no-MCP-path record **shared with a sibling module** on Electron (no `exports`)". | Pick one: fund F2 / an Electron `exports.storageRoots`; or split the document so the endpoint allowlist stays per app; or no live sharing. State whether the bus is agent-reachable (unverified). |
| L0V-03 | **BLOCKER** | **R-7's `credential-alias:<alias>` is not a Node ref** (grammar `^(module\|provider\|host):([a-z][a-z0-9-]{0,63})\/([A-Za-z0-9._-]{1,128})$`), yet the same §3.3 names `host:operator/*` as the Node namespace. | One spelling per host (`host:operator/<alias>` on Node; `credential-alias:<alias>` on Electron) with the operator's alias→key mapping carrying the difference; add ref bounds. |
| L0V-04 | STRUCTURAL | The **per-tool default override is a tier→model mapping change** — operator-owned, admin-gated, audited, **not MCP-settable** (UDG-L16 by name; §4.2.8 item 1) — the proposal never says so. | State the ownership + audit + MCP sweep in amendment #4. |
| L0V-05 | STRUCTURAL | The **alternate store** is bundled with A-narrow at a different size and a new trust boundary; R-3's funding does not cover it — **Electron has no adapter seam** (`createVault` hard-wires two file shapes). Boot order, the multi-user record model vs R-6, and UDG-L8's "not per-user" are unstated. | Split the landing: v1 = A-narrow local passphrase file; the alternate store gets its own decision row, its own funding, and a D2/D4 trust-boundary analysis. |
| L0V-06 | STRUCTURAL | Amendment #6 names **two** refusals; `CredentialMissing` occurs nowhere in the guide's §6.1 census, and a caller-visible `CredentialMissing` is a vault-existence oracle over MCP (masked-read discipline). Also mis-cites UDG-M5 as §4.3.6 (it is §4.3.5). | Caller-visible answer = `ModelTierUnavailable {reason:'no-provider-configured'}` only; `CredentialMissing` app-internal; add it to §6.1's cited-name census; fix the citation. |
| L0V-07 | STRUCTURAL | The **import-approval state machine** (Q-8) is asserted, not defined — no states, no invariant, no pending/refused/superseded behaviour, no integrity answer with no signing (Q-11); `provident-services.json` semantics are richer than "approved digest". | Name the states (`imported-unapproved → approved \| refused \| superseded`), the invariant that only an approved revision resolves, and supersession. |
| L0V-08 | STRUCTURAL | Silent on **embedding/decision models** — the one place the catalog collides with hard rules (UDG-M4 local default; UDG-M9 launch-time identity; UDG-M8 rebuild; Astrographer's env-configured embedding singletons; Gnosis Ollama-only). | Explicit scope line: embedding/decision identities **out** in v1 (or name the units + consequences). |
| L0V-09 | MINOR | Q-14 has no contract change (§7.2 still lists the `uiAction` ordering decision as open). | Add UDG-L4/UDR-04 wording as change #10 or record deferred-with-reason. |
| L0V-10 | MINOR | §3.5 omits the governance landing set: no new ACTIVE decision row (relation to `UNIFIED-DESIGN-GUIDE-001`), no `pending.md` S3 row, no next-steps pass record, no GAP ids (next free **GAP-37/38**), no HANDOFF **Round 10**. | Add them to the landing set. |
| L0V-11 | MINOR | The version window `^0.7.0` is **not spellable on Electron** — its `requires.app` range is comparison-only (`^` never activates); `0.7.0` is unreleased; Runestone pins `^0.5.0`. | Per-host spellings (`>=0.7.0` on Electron; `^0.1.1` admissible on Node) + ship only once 0.7.0 publishes. |
| L0V-12 | MINOR | §4.2.8 addition omits the **import-approval record / approved digest** and the **override record** (both carry mapping data). | Add them (or state the datum classes). |
| L0V-13 | MINOR | UDR-11's "not a foundation feature / grep → 0" needs a re-statement: the shared vault is a foundation feature that exists *because of* model providers — the AI-free argument is the research note's, not the proposal's. | State: the foundation gains no AI concept — no `tier`/`model`/`llm` token in `src/`; the vault's keys stay credential-generic. |
| L0V-14 | MINOR | Stale citations/preconditions: the credential note's "Node settings is a realm/app-origin frame" is superseded by the shipped `docs/guides/settings.md:44` ("The settings surface is **operator-origin**, and the agent origin is closed out of it") — which supports Q-3; **Astrographer's name is still `provident-electron`** (a live collision hazard, not just a candidate); the §5 matrix has no row for a **shared module**. | Correct the note clause; file the Astrographer name as a handoff; add a module row/note to §5. |

### 3.2 Validity candidate properties

`CMC-01..CMC-15` are the right families; **CMC-02** is uncheckable until L0V-02 is ruled;
**CMC-06** is mis-tagged (precedence is an order → IM, not a state machine); **CMC-12** needs a
single caller-visible name; **CMC-14** is over-broad (split). New candidates the validity review
adds: **CMC-16** (only an operator-approved revision resolves; previous approved stays in force
until approval commits — IM/TP); **CMC-17** (import-approval state machine closed — SM); **CMC-18**
(the override write is operator-owned, admin-gated, audited, GUI-only — IM); **CMC-19** (no
retro-active resolution; no caching of a resolved model/credential across calls — TP); **CMC-20**
(the import path cannot write to the vault — the two write paths are disjoint — IM); **CMC-21** (the
alias→key mapping is operator-owned carve-out — IM); **CMC-22** (one canonical caller-visible
refusal, identical on GUI and MCP; `CredentialMissing` never reaches an MCP caller — IM);
**CMC-23** (alternate-store arming order: local store first; unavailable local store ⇒ alternate
unavailable ⇒ fail closed, no fallback — TP/IM); **CMC-24** (per-user scope in the alternate store;
cross-user resolve refuses; the settings record stays per-app, not per-user — IM); **CMC-25**
(rotation: re-sealing takes effect on the next resolution only; no stale value after the seal
commits — TP); **CMC-26** (no module reaches the vault directly; a credential is used only by the
host on an operator-policy-approved resolve — IM); **CMC-27** (App packaging: two suite apps on one
OS account never share a packaged app name — out-of-scope handoff).

---

## 4. Critique review (step 2)

### 4.1 Critique findings

| ID | Sev | Finding | Resolution |
| --- | --- | --- | --- |
| CR-01 | **BLOCKER** | **The alternate store's own credential has nowhere lawful to live.** "Must live in the local store" while R-1/CMC-10 confine the shared vault to provider credentials only ("never … **service credentials**") — a DB credential is a service credential; the operator storeroom holds no secrets; "the local store" denotes three different stores. | Name the store **and** grant the exception: a fourth carve-out datum with its own home, or an explicit recorded exception for one non-provider key (`db:<id>`) in the narrow vault with a bootstrap order. |
| CR-02 | **BLOCKER** | **The chosen read path breaks the carve-out and is not a legal inter-module channel.** A `publicTools` entry is agent-reachable (`module`+`code` gate) — contradicting CMC-02 since the document carries `endpointOrigin`/`endpointAlias`; and a module cannot call another module's tool (`ctx.call` never leaves the module — `call-foreign`; the bus is the only channel). | Split the document: only **non-allowlist** content rides the shared catalog and may be projected to an agent; the **endpoint allowlist / base URLs stay per app** — or make Electron's `exports`-shaped scope a v1 blocker. State the read API precisely (bus `{revision, digest}` only; no MCP projection of an endpoint). |
| CR-03 | **BLOCKER** | **The two key namespaces named in the same bullet are incompatible, and the alias→key mapping cannot be an identity map.** `credential-alias:<alias>` fails Node's REF_RE; Runestone's `vault:mp-anthropic` fails `secret-ref-invalid`; Node also refuses prototype segments. | Define a per-host, grammar-aware sanitizing mapping (`credential-alias:<alias>` Electron; `host:operator/<sanitized>` Node); catalog alias ids expressible on both; illegal mapped ref refuses at **seal/approve** time. |
| CR-04 | **BLOCKER** | **The alternate store is multi-user but the design deletes the only user-scoping mechanism that exists.** Node's vault is caller-owner-scoped (`callerOwnsRef` on `principal`/`ownerAuthorityId`); R-5+R-7 collapse resolution onto one `operator` owner + a flat alias namespace → nothing identifies *whose* record is read; "per-user separation" (CMC-14) is not expressible. | Rule on the record model: local = one vault file per OS user (R-6); Node/DB = keep owner-scoping, restate R-5 as bounded to the module+service naming that ref; add a per-user-separation property with a cross-user negative generator. |
| CR-05 | STRUCTURAL | **"Suite-wide" collapses to per app** (`ctx.storage` per module per app; `app.modules.json` refuses a `modulesDir` outside the app root; the module bus is in-app only). §3.1's "Export/import **per host**" is wrong — it is per app; N imports, N approvals, N divergent revisions. | State the consequence; accept in v1 with a "revision agreement" advisory, or make a host-level store an explicit v1 foundation requirement; rewrite "per host" as "per app on that host". |
| CR-06 | STRUCTURAL | **The per-tool default override has no owner, home, or carve-out status** — UDG-L8: "no per-user override exists and none may be added without a new decision". | Name the owner (recommended: operator, per-app, in the no-MCP-path record), the write-time bounds check, the audit record, the carve-out addition. If user-settable, a separate decision. |
| CR-07 | STRUCTURAL | **Precedence is not a total order, and a catalog `ultra` default breaches UDG-M10.** Host opt-in and `[tierFloor, tierCeiling]` are vetoes on both sources; a catalog-supplied `ultra` default makes `ultra` reachable with **no promotion act** (contradicting "promotion is never automatic"). | Restate precedence with the gate on both sources; drop `ultra` from `tierDefaults` (or require a recorded promotion; a non-promotion override naming it refuses `tier-not-permitted`). |
| CR-08 | STRUCTURAL | **`CredentialMissing` is neither a `ModelTierUnavailable` reason nor a declared suite refusal**, and collapses a four-state vault taxonomy (locked / unavailable / invalid / absent) into one message; Runestone names both `CredentialMissing` and `CredentialInvalid`. | Provide the full mapping table (absent / invalid / locked / store-unavailable → one observable name each), add §6.1 rows, pick one name at the app boundary. |
| CR-09 | STRUCTURAL | **The catalog import has no state machine, no digest binding, no conflict rule** (approval must bind to a content digest; `revision` is provenance only; local edit invalidates; a removed id turns an existing override fail-closed). | Define approval-digest binding, the transition states, atomic replacement, conflict resolution per field, and the removed-id behaviour. |
| CR-10 | STRUCTURAL | **The version window is in the wrong grammar** (Electron's `requires.app` is comparison-only; a caret never activates) **and excludes the app that needs the catalog most** (Runestone pins `^0.5.0`; `provident-electron` is not even a Runestone dependency; 0.7.0 is unreleased). | State both grammars; name the first consuming app and the upgrade that precedes it. |
| CR-11 | STRUCTURAL | **No `CredentialDoor` exists for "the host resolves the alias", and the resolving side is unstated** — the only module-shaped path is host-injected service headers, whereas Runestone's contract assumes a main-half vault door returning the secret to adapter memory **after** endpoint approval/DNS pin. | Name the resolving side per host and the door the value crosses; add the "resolution only after endpoint approval/DNS pin" ordering as a candidate. |
| CR-12 | STRUCTURAL | **No concurrency, rotation, or lock story for a shared store** — Electron's `seal` is read-all→mutate→rewrite with no lock/CAS (lost updates across app processes); alias-scoped keys duplicate one provider's key per alias (rotation per alias, no dedup). | State the concurrency expectation (lock/CAS, or single-writer with a named refusal) and a rotation story; add lost-update and rotation properties. |
| CR-13 | STRUCTURAL | **The residual-risk statement the research required is omitted, and the boot-env passphrase is worse than per-launch**: `PROVIDENT_VAULT_PASSPHRASE` is inherited by every process of that OS user, and any co-resident process can decrypt the whole shared vault (the admin-gated door gates **writes**, not reads). | Put the residual-risk paragraph in the proposal; rule on the passphrase source; state the read-side threat model for both stores. |
| CR-14 | STRUCTURAL | **The alternate store is a remote dependency with no D2 analysis and no outage semantics** (DB unreachable ⇒ every provider call fails closed; the AI network-depends on a store no layer owns). | Add a D2 paragraph: local file default; DB opt-in per host with a recorded act; the DB credential in a named local store; no silent fallback either way; name the outage refusal. |
| CR-15 | STRUCTURAL | **R-6 and R-4 do not agree on Node**, and the Node shared root + passphrase source are unspecified (N processes = N profiles = N `server.key` passphrases; the research's shared root does not exist). | Specify the Node shared vault root path, ownership/permissions, and the per-process passphrase source; say what "one remote account" means. |
| CR-16 | STRUCTURAL | **Per-datum origin requirements are unstated, and Node's settings section is an app-origin (realm) frame** (`realm.module.registrationFrame`, agent closed out) while credential UI is operator-origin only. | Classify each new datum (catalog doc / alias→key mapping / store config) with its required origin per host; confirm or obtain a Node ruling. |
| CR-17 | STRUCTURAL | **The proposed foundation changes would break UDR-11's grep checkable** ("provider-credential" in foundation source is an AI-shaped token). | Mandate generic naming in the foundation (`sealCredential`/`clearCredential`/"operator credential namespace"); keep "model-provider" vocabulary in app/suite specs only. |
| CR-18 | STRUCTURAL | **The register/change set is incomplete and one cross-reference is broken** (change #7 points at §5 = open questions; UDR-28 absent though implicated; no §6.1 rows; UDG-L13 gains no catalog-approval/vault-seal record type; no `pending`/`next-steps`/overview pointer/HANDOFF Round 10/GAP ids). | Fix the reference; add UDR-28 + §6.1 rows; decide whether approval/seal audits extend UDG-L13 or point at the host audit; enumerate tracker rows + GAP-37/38 + Round 10. |
| CR-19 | STRUCTURAL | **The carve-out addition is incomplete and two datums have no named home** (the vault's key listing `keys()`, the passphrase, per-user scoping, the import-approval state/digest; the alias→key mapping and store config have no home). | Complete the list; name the owner store and origin for each datum; prefer stating datum classes ("anything that maps to, describes, or targets a credential"). |
| CR-20 | STRUCTURAL | **Module operator/availability semantics missing** — a disabled `model-catalog` makes dependents `dependency-unsatisfied`; the proposal never says disabling it must not break a non-AI feature (D2/D4). | State the availability contract: a missing/disabled catalog degrades to `ModelTierUnavailable`, never a boot failure; not required for non-AI function; the operator's disable is a recorded act. |
| CR-21 | STRUCTURAL | **No pricing/unit table and no fallback** — the implied units (package + two manifest emitters + settings section + storage root + dialogues + bus event + read door; Electron vault pieces; Node resolver/ownership/panel; alternate-store seam; Runestone mapping; per-app `requires` edges) are unpriced, and the research's staged fallback (**D+**) is not carried. | Add a unit table with owners, sequencing, the catalog-first/vault-second staging, and which units are TDD code units. |
| CR-22 | MINOR | **Astrographer's package-name collision is a migration, not just a row** (renaming moves operator record, services, profile, content store). | File as a GAP with a migration note; state "distinct packaged names per fork" as a precondition. |
| CR-23 | MINOR | **Cross-host alias validity unverified** (Node ref charset + prototype-segment refusal vs Electron free-form keys; Runestone's `MAX_ID_TOKEN_CHARS`). | Add the narrowest common alias grammar to the catalog schema + a refusal for an out-of-grammar alias at import/approve. |
| CR-24 | MINOR | Vocabulary drift ("credential-alias vault", "provider-credential vault", "credential alias", "alias → key mapping") against the guide's §1.1 discipline. | Fix the nouns at the spec gate. |
| CR-25 | MINOR | The pricing-warning moment for the override path is unstated (UDG-M11 fires at model selection; an override write is a selection). | Say `ModelPricingOutOfBand` fires at the override write too (warn-never-refuse, best-effort). |
| CR-26 | MINOR | The middleman is an unnamed new reader of the catalog (its `tierDefault: fast` now comes from the catalog — an availability dependency of the presentation layer, and potentially a hosted model without opt-in). | Name the middleman in the precedence amendment; still gated by the host's recorded opt-in; degrades per UDG-C12. |

### 4.2 Critique candidate properties (additions)

CPC-01 (approval binds to one content digest; same-revision-different-content refused — IM);
CPC-02 (catalog revision state machine `imported → approved → active`, atomic replacement — SM);
CPC-03 (catalog at rest is **per app**, never per host — IM); CPC-04 (the alternate store's own
credential never appears in arguments/results/logs/artifacts, lives in one named local store — IM);
CPC-05 (multi-user records: user A's resolve never returns B's and never reveals existence — IM);
CPC-06 (vault failures distinct and never silent — IM); CPC-07 (no silent fallback between vault
backends — IM/TP); CPC-08 (lost-update freedom on a shared store — SM); CPC-09 (rotation is total —
TP); CPC-10 (an illegal mapped key refuses at seal/approval time, never at call time — IM);
CPC-11 (the alias→key mapping and store config are never MCP-readable and never in an artifact/log/
bundle — IM); CPC-12 (the vault passphrase never appears in an argument/result/log/artifact or in
the environment of a process that did not receive it deliberately — IM); CPC-13 (a missing/disabled
`model-catalog` never makes a non-AI feature unreachable — IM); CPC-14 (a fresh install with no
catalog import still runs — IM); CPC-15 (an override naming a removed catalog id refuses at
approval or fails closed — TP); CPC-16 (the per-tool override is operator-owned, no-MCP-path,
neither settable nor readable over MCP — IM); CPC-17 (any MCP-exposed projection contains no
endpoint origin/alias/base URL — IM); CPC-18 (the call record names the effective mapping's source
plus the catalog revision/digest — IM); CPC-19 (a provider credential is resolved only after
endpoint approval and DNS pin — TP); CPC-20 (no credential crosses a host boundary — IM); CPC-21 (a
vault write is refused unless the key is in the alias namespace — IM); CPC-22 (signed-bundle
install; cached price quotes — **out-of-scope**, dismissal).

---

## 5. Architecture review (step 3) — verdict: PROCEED-WITH-RESHAPES

### 5.1. Recommended architecture (the resolution of each BLOCKER, then the STRUCTURAL set)

#### 5.1.1 L0V-01/CR-05 — the sharing unit: **option (c) hybrid**, per-app in v1 + a named deferred host-level record

**Ruling.** In v1 the catalog is **per app**: `ctx.storage('catalog')` is per app and the bus is in-app only (`docs/guides/modules.md:14-17`, `:113`; `Provident-Node/strata/L2/shared-contracts/interface.md:606`), and `app.modules.json` refuses a `modulesDir` outside the app root (`docs/L2/module-system/execution.md:34`) — there is no shared-module root on either host (module note §2.4). The promise is **re-priced, not dropped**, because the authoring act is one file: **"authored once as one catalog bundle; imported and approved per app on each host; the credential is entered once per host."** What costs N× on a host is N imports + N approvals; what stays once-per-host is the secret (§1.4). Divergence is made **visible and auditable** rather than prevented: the projection carries `{revision, digest}` and every call record names the revision+digest it used (§1.7).

**Named deferred shape (not a v1 blocker), F4 — `hostConfig`, a generic host-level shared config record.** Extends the guide's existing conditional **F2** rather than adding a new idea:
- per-host store path, **app-name-independent**: Electron `<appData>/provident-shared/config/<name>.json` (0700/0600) selected by a new `--provident-shared-root=<dir>` / `PROVIDENT_SHARED_ROOT`, deliberately **not** the `--provident-user-data=` seam (which moves the whole `userData`, `main.ts:272-279`); Node `<hostRoot>/shared/config/<name>.json` where `<hostRoot>` is **not** the per-profile root (today one process = one profile = its own vault, credential note §3.1);
- a module-accessible **read-only** door `ctx.hostConfig(name)` → `{read(): Outcome<{revision, digest, body}>}`, admitted only against a manifest declaration `capabilities.hostConfig: [{name, mode:'read'}]`, default-deny, **no write door for modules** (host/operator only), no MCP path;
- the operator approves each revision against a digest — the same approval family member as §1.8;
- **relation to F2:** F2 asked for "a no-MCP-path record shared with a sibling module on Electron (no `exports`)" (guide §7.2 `:1635-1644`). The v1 answer does not need it (the read is a bus projection, §1.2); F4 is the remaining half, and it must be **twin** (Electron `exports.storageRoots`-shaped scope + Node `exports.storageRoots`/`modes`, `manifest.ts:162`).

**Exact wording changes** (proposal §2.2 Q-1 row and §3.1):
- Q-1 row → *"**Per recommendation** — **authored once** as one catalog bundle; **imported and approved per app** on each host (each host's own operator approves its own copies). No live config transport; no Option F. (Re-priced at the architecture review: the suite has no shared-module root, so 'per host' is 'per app on that host'.)"*
- §3.1 bullet → *"**Export once, import per app** (Q-1, Q-11): the operator exports the catalog from any one app (`dialogues` `save` handle); each app imports the same file through its own `file` handle and approves its own revision. **Revisions may diverge per app on one host** — N apps = N copies; divergence is visible through `{revision, digest}` on the projection and the call record."*
- §3.1 new bullet → *"**A host-level shared catalog record is deferred, not promised.** If per-app divergence proves costly, the generic host-level record **F4** (`hostConfig`: a host-level store path + a module-accessible read door, AI-free, operator-approved per revision) is the funding decision — `MODEL-CATALOG-HOST-LEVEL-RECORD`."*

#### 5.1.2 L0V-02/CR-02 — the Electron read door

**Recommended: option (a) split the document** — bus read, no foundation change.

> **Erratum (2026-12-29, adversarial pass F-03):** the `publicTools` read alias reads **`read`** — the
> host's leaf rule (`APP_NAMESPACE_NAME = /^[a-z][a-z0-9_-]*$/`, no dot, no uppercase; a dotted
> non-app-namespaced name refuses `public-tool-malformed`). The earlier `modelCatalog.read`
> spelling is withdrawn. The host's leaf wins; the host grammar stands.

**The document splits in two, by carve-out status.**

**Scope A — `CatalogAllowed` (not carve-out; projectable, read-only):**
```
{schemaVersion: 1, revision: n, digest: '<sha256 of canonicalJson(allowed)>',
 providers: [{providerId, kind: 'openai-compatible'|'anthropic'|'ollama'|'fake-deterministic',
              label, enabled, needsCredential, credentialAliasName?,
              models: [{modelId, label, tier?: 'fast'|'mid'|'heavy', contextWindow?, maxOutputTokens?}]}],
 tierDefaults: {fast: <catalogId>, mid: <catalogId>, heavy: <catalogId>}}
```
No `endpointOrigin`, no `endpointAlias`, no base URL, no secret.

**Scope B — `CatalogEndpoints` (carve-out, per app, never in the shared document):** the operator-approved endpoint/origin allowlist and local-provider base URLs live in **each app's own operator record** exactly as UDG-M7 has them today (`docs/specs/unified-design-guide.md:1006-1019`; item 3 `:843-845`). The **catalog bundle** (the export/import file) carries an **operator-to-operator transport section** holding the endpoints; it is a carve-out artifact (dialogue-picked, GUI-only), is never projected, and is dropped on import into the receiving app's own operator record.

**The read API, precisely.**
- **Bus (app↔app, in-app):** at activation and on each approved revision the module emits `ctx.events.emit('module:model-catalog.projection', {schemaVersion, revision, digest, allowed}, {quiet: true})`. Dependents subscribe with `ctx.events.on('module:model-catalog.projection', fn)` on Electron (**verified**, `module-broker.ts:106-115`; gated by `capabilities.events`, withdrawn on deactivation) and declare `eventSubscriptions: ['module:model-catalog.projection']` on Node (closed union, explicit cross-module subscriptions allowed, emission own-namespace, payload validated/redacted → `event-payload-refused`; `Provident-Node/strata/L2/module-system/interface.md:59, 65, 95`). `quiet: true` keeps the projection off the pane/stage re-emission (`modules.md:271`, `module-channel/index.ts:288-294`). The payload **carries the allowed document** (bounded well inside `ctx.storage`'s 1 MiB and Node's payload bound), plus `{revision, digest}` as its identity.
- **MCP (agent):** the module publishes a read-only projection as a `publicTools` alias (the host leaf **`read`** → `CatalogAllowed` + `{revision, digest, approvedAt, origin}`; the `modelCatalog.read` spelling is withdrawn per the erratum above). This is **required** by D4 (a non-carve-out feature must be reachable on both surfaces) and is safe because Scope A carries no endpoint and no secret. **No MCP projection of an endpoint ever exists** (CPC-17 becomes checkable as a schema sweep).
- **Writes:** operator only — Electron `capabilities.settings[]` section; Node the `settings` capability (D-11/GAP-36 closed) whose surface is operator-origin with the agent closed out (`Provident-Node/docs/guides/settings.md:44`, verified). Never MCP-settable; refusal is the `admin-*` family / `channel-caller-forbidden`.

**The `model-catalog` module's own `ctx.storage` role.** It holds exactly two documents and nothing else: `catalog.json` (the imported + approved full document, both scopes) and `approval.json` (the state machine + its bounded ring, §1.8). It is per app, jailed, `storage-unknown` to a sibling (`Provident-Electron/src/main/modules/storage.ts:6, 91-94`), and **no sibling ever reads it** — the sibling reads the bus projection. That is what lets F2 stay exactly as conditional as it is today.

#### 5.1.3 L0V-03/CR-03/CR-23 — the per-host key namespace and the alias→key map

> **Erratum (2026-12-29, GAP-40 closure — `provident-webhost@0.1.2`, `D-12`):** the two hosts now
> share **one convergent vault-ref grammar** (`^(module|provider|host):(owner)/(name)`); the catalog's
> **convergent alias key spelling is `host:operator/<alias>` on both hosts**, and the per-host
> `.credential-alias:<alias>` / `.credential-store:<storeId>` spellings below are **withdrawn** (the
> colon forms are refused on both hosts once the grammar is enforced). What remains per-host is the
> seal state and the legacy-alias map (identity on the convergent grammar). Landed code follows the
> convergent spelling (`src/alias.ts`; `test/alias.test.ts`). See guide **UDG-M14** / **UDR-52**.

**One admitted alias grammar (catalog-level, the narrowest common).**
`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, length **3..48**, plus the **reserved-segment rule**: the alias MUST NOT contain `constructor`, `prototype` or `__` as a substring. Derivation: Node's name class is `[A-Za-z0-9._-]{1,128}` and its prototype check refuses *any* of `__proto__`/`constructor`/`prototype` as a substring of the name (`Provident-Node/src/host/auth/vault/index.ts:30-31, 32, 55-63`); the admitted grammar contains no `.`/`_`/`:`, so it cannot form a segment or a reserved substring — **except** the all-lowercase word `constructor`, which is exactly why the reserved rule is explicit. Total ref length: `host:operator/` + 48 = 62 ≤ the 256 bound (`vault/index.ts:36`).

**One spelling per host, the map carries the difference.**
- Electron key: `credential-alias:<alias>` (vault keys are free-form strings; `vault.ts` keys `entries[key]` directly, `:182`/`:188`).
- Node ref: `host:operator/<alias>` (`host:` namespace exists; `operator` matches the owner class).
- The map is **identity on the admitted grammar**; it is a stored record only to (a) carry the host origin and the seal state, and (b) admit a **legacy** alias through an explicit operator-written entry. **Injective**: one alias → one key; a second alias to the same key refuses.
- **Reserved keyspace for the vault's own store credential** (deferred with the alternate store): Electron `credential-store:<storeId>`; Node `host:store/<storeId>` — the **owner segment** differs (`operator` vs `store`), so disjointness is grammatical on Node and a colon-prefix disjointness on Electron. No catalog alias can produce either (grammar + prefix rule), and the alias namespace refuses the reserved prefixes explicitly.

**The map's home (carve-out, never MCP).** Host-owned, operator-written, 0700/0600 beside the vault: Electron `<sharedRoot>/provider-credentials/aliases.json` written only by the auth service; Node `<hostRoot>/operator/credential-aliases.json`. Shape `{schemaVersion: 1, host: 'electron'|'node', entries: [{alias, key, sealedAt?, lastRotationAt?}]}` — written by the same admin-gated act that seals the value, so map and value cannot drift.

**Refusal at seal/approve time, never at call time.** An alias outside the grammar refuses (a) at catalog import/approval as `ValidationError {field: 'credentialAliasId'}` (reused name — no new suite name), and (b) at the vault door with each host's own name (Node: `secret-ref-invalid`; Electron: a new `credential-alias-invalid` in the `auth-*` family — GAP-37). Runestone's `vault:mp-anthropic` (`Runestone/tests/mp/helpers.ts:364`) is **not** a legal catalog alias: the app keeps its own spelling in its registry and maps it to a catalog alias (handoff, app unit A-R1).

#### 5.1.4 L0V-05/CR-01/CR-04/CR-13/CR-14/CR-15 — **the alternate store is deferred**; the BLOCKERs are still answered as architecture

**Ruling: v1 = A-narrow local passphrase-file vault only.** The alternate store leaves v1, leaves the §4.2.8 change, and becomes its own decision row `MODEL-CATALOG-ALTERNATE-STORE` (SPECULATIVE/parked) plus a named deferred unit **ALT**. Rationale: it is a remote dependency with a new trust boundary, a different record model, its own credential homing problem, and a backend seam Electron does not have (`createVault` hard-wires two file shapes, `vault.ts`). Bundling it is what produced six findings at once.

**Answered as architecture, for the record and for the later funding:**
- **CR-01 — where the DB's own credential lives.** **A fourth carve-out datum with its own named home, plus one reserved key.** The *configuration* (endpoint + which credential reference) is the host-owned operator record `credential-store.json` (carve-out, no MCP path). The *secret* is **one reserved key** in the narrow local vault — Electron `credential-store:<storeId>`, Node `host:store/<storeId>` — excluded from the alias namespace, resolvable **only by the vault backend composition** (never by a module, never by an agent, never returned), and **bootstrap-ordered**: (1) open the local narrow vault (passphrase); (2) read `credential-store:<id>`; (3) open the alternate store. Local vault unavailable ⇒ alternate unavailable ⇒ fail closed. This is an explicit recorded exception to "provider credentials only" (R-1) with exactly one key class.
- **CR-04 — per-user separation.** Local store: **one vault file per OS user** (R-6). Node/alternate store: **keep `callerOwnsRef`** (`vault/index.ts:81-101`) and keep owner-scoping in the record key `<deploymentScope>/<userScope>/<alias>`, where `userScope` is derived from the invoking principal (`ownerAuthorityId`/`principal`); a cross-scope resolve refuses `secret-ref-refused` with no existence leak. **R-5 is restated, bounded:** an operator-approved `host:operator/*` ref may resolve **only** for a module-originated host-injected service call — i.e. `callerClass:'module'`, no principal, the ref's namespace `host` **and** owner `operator`, the ref named by the operator's service policy for **that module and that service**, and the resolution records the module name as the requesting subject. Nothing else about R-5 changes.
- **CR-15 — Node shared root + per-process passphrase.** Root `<hostRoot>/provider-credentials/` (0700), **outside** every per-profile root; passphrase source = a host-level key file `<hostRoot>/provider-credentials/vault.key` (0600, 32 random bytes) or an explicit operator-typed passphrase per process boot. "One remote account" = **one OS account on one host** (R-4), read as: the host-level files are shared by every Provident-Node process of that OS account on that machine.
- **CR-13 — residual risk and the boot-env passphrase.** The proposal carries this paragraph verbatim: *"With the passphrase arm, any process running as the same OS user that holds the passphrase (or can read the key file) can decrypt the entire shared vault. This is a strict superset of today's exposure on that machine — today an app's main process reads only its own vault (`docs/guides/auth.md:78-82`). The admin-gated door gates **writes**, not reads. Two mitigations bound the blast radius: the shared vault holds provider API keys only (revocable, per provider), and each app still must approve its own endpoint and choose to use the alias, so a compromised app cannot silently use a sibling's credential against an endpoint its own operator did not approve."* **Boot-env ruling:** `PROVIDENT_VAULT_PASSPHRASE` is **not** read by default for the shared vault; it is an explicit opt-in (`--provident-shared-vault-env=NAME`), because the variable is inherited by every child process and readable by any same-user process (`/proc/<pid>/environ` on Linux) — the env arm is documented as single-user-machine only. Default = operator entry per launch.
- **CR-14 — the D2 paragraph.** *"The default path is a local file — no network, no Layer-3 service, D2 untouched. The alternate store is an **opt-in per host** with a recorded operator act; it is operator-provided and is never required for non-AI function. **No silent fallback in either direction**: a configured alternate store that is unreachable refuses rather than falling back to the local file, and a local vault that is unavailable refuses rather than falling back to a per-app `safeStorage` blob. The outage refusal at the app boundary is `ModelTierUnavailable {reason:'no-provider-configured'}` (internal cause `vault-unavailable`)."*
- **Read-side threat model (both stores).** Reads happen only in the host process, only at egress, only to inject a header (§1.7); no read path returns a value to a module, a renderer, or an MCP caller; the audit is ref-only with a `SecretValueRegistry` scrub on Node (`vault/index.ts:293-300`).

#### 5.1.5 L0V-04/CR-06/CR-07/CR-19 — the per-tool default override: **operator-owned, in the app's own per-tool record, operator-only in v1**

**Owner and home.** The override is a **field of the app's own per-tool settings record** — the same operator-owned, admin-gated, audited, per-app record that already holds the operator's `tierCeiling` (guide §4.2.3 UDG-L8 `:660-666`, UDG-L9 `:668-687`; Electron's D-18 no-MCP-path operator storeroom, `Provident-Electron/src/main/operator-settings/index.ts:1-18`; Node's operator-origin settings surface). It is **not** in the catalog module's store: the bounds check needs the app's `tierCeiling`, which the module cannot read, and UDG-L8 already owns the datum.

```
PerToolDefaultOverride = {tool, tierDefaultOverride: CatalogId, catalogRevision, catalogDigest,
                          at, actor, surface, correlationId}
CatalogId = `${providerId}/${modelId}`        // a stable catalog id, never an endpoint or credential
```
The catalog module supplies only the **candidate set** (its projection, §1.2). The app's settings UI renders the picker from the projection and validates at write time.

**Write-time bounds check (all four, or `ValidationError {field:'tierDefaultOverride'}`):** (i) `candidate ∈ projection.allowed`; (ii) `tierFloor ≤ tier(candidate) ≤ tierCeiling`; (iii) `tier(candidate) ≠ 'ultra'` unless the write is recording a promotion (a non-promotion override naming an `ultra` model refuses **`ModelTierUnavailable {reason:'tier-not-permitted'}`**); (iv) `minLevel` and `approvalRequired` are untouched (`UnknownField` for either in the same write).

**Audit.** One UDG-L13 ring record of a new type: `{at, actor, surface, tool, tierDefaultFrom, tierDefaultTo, catalogId, catalogRevision, catalogDigest, correlationId}`. The **call record** names the effective mapping's source (`'override' | 'catalog-default' | 'tool-spec'`) plus the revision+digest (CPC-18). The pricing warning fires at the override write too (§1.13).

**Carve-out.** Covered by §4.2.8 item 1 ("its tier→provider/model mapping"); the amendment adds the override explicitly. **GUI-only; never MCP-settable and never MCP-readable.**

**User-facing override: out of scope in v1.** UDG-L8 says it in terms — *"No per-user override exists and none may be added without a new decision."* A user-facing override would need its own decision row; recommend keeping it out.

#### 5.1.6 CR-07/CR-26 — precedence, stated correctly

**Order (an order, not a state machine — CMC-06 retagged `IM`):**
```
effective tier→model mapping for (app, tool) =
  gate( per-app operator override  ›  catalog tierDefaults  ›  (none) )
  where gate(source) :=  host hosted-opt-in satisfied (UDG-M4/UDR-28)
                      ∧  tierFloor ≤ tier(source) ≤ tierCeiling
  (none) or a failed gate ⇒ ModelTierUnavailable {reason:'no-provider-configured' | 'tier-not-permitted'}
```
The gate applies to **both** sources: a catalog default never resolves a hosted provider on a host whose operator has not recorded the opt-in (UDG-M4/UDR-28 unchanged), and an override never escapes the ceiling.

> **Erratum (2026-12-28, §7.7 answer 2):** `tierDefaults` **keeps** `ultra` — the invariant is "no tool
defaults to `ultra`", not that the catalog cannot carry an `ultra` default (the user's correction; §5.6
`M-04 restated`, UDR-41; the landed `REQUIRED_TIER_DEFAULT_KEYS` = fast/mid/heavy with `ultra`
admitted as the promotion target). The paragraph below is the superseded reading.

**`ultra` leaves the schema.** `tierDefaults` has **exactly three keys** — `fast`, `mid`, `heavy`. A catalog-supplied `ultra` default would make `ultra` reachable with no promotion act, breaching UDG-M10 ("promotion is **never automatic**", `:895-896`). Promotion stays the per-call recorded act. Any override or import naming an `ultra`-tier model refuses `tier-not-permitted` (never a silent downgrade to `heavy`).

**The middleman is a named reader.** *(2026-12-29, `MEDIUM-MODULE`: and a **different module** — the middleman interface is the **`Medium`** module (`Provident Modules/Medium/`), not the catalog; the catalog is its reader, not its home.)* UDG-C9 fixes its `tierDefault: fast` (`:1315-1316`); under the catalog that default may come from `tierDefaults.fast` — so the middleman is a **catalog reader**, its resolved model is **gated by the host's recorded opt-in** (a hosted `fast` default requires the opt-in like any other), and when no catalog entry or no opt-in resolves it degrades per **UDG-C12**: no AI-backed tool is running, the presentation layer falls back to the last committed summary or pre-authored panes, and **no AI-only surface exists**. It remains `support-only`, never authority-changing (UDG-M6).

#### 5.1.7 L0V-06/CR-08/CR-11 — one caller-visible refusal, an internal taxonomy, and the resolving side

**One name at the app boundary, identical on GUI and MCP:**
`ModelTierUnavailable {tier, providerId?, modelId?, reason:'no-provider-configured'}`
(proposal §3.5 change #6 mis-cites UDG-M5 as §4.3.6 — it is **§4.3.5**, `:985-996`; fix it.)

**The mapping table — every credential/vault cause collapses to that one observable:**

| Internal cause | Owner | Condition | Caller-visible |
| --- | --- | --- | --- |
| `CredentialMissing` | Runestone MP (`strata/L2/model-provider/interface.md:404`) | alias absent/empty, or no entry in this host's vault | `ModelTierUnavailable {reason:'no-provider-configured'}` |
| `CredentialInvalid` | Runestone MP (`:405`) | door denies, decrypt fails, material malformed, provider 401/403 | same |
| `vault-locked` | the host vault | arm `passphrase`, no passphrase supplied / locked | same |
| `vault-unavailable` | the host vault | arm unavailable (`basic_text` refused, no passphrase, store unreachable) | same |

**Why one observable for all four:** anything finer is a vault-existence/state oracle over MCP and leaks a carved-out datum (the credential/endpoint configuration). **Decision: the closed `ModelTierUnavailable` reason enum does NOT gain a store-outage reason** — recorded as a **dismissal-with-rationale** at gate 2 (anti-oracle; the enum stays the four names cited at `:988-991`). The internal causes appear in the host audit and the app's own logs only, never in an MCP result. §6.1 gains four **internal** rows (`CredentialMissing`, `CredentialInvalid`, `vault-locked`, `vault-unavailable`) marked "not caller-visible".

**The resolving side is the host, on both hosts; the door is the existing host-injected service header — no new `CredentialDoor` (answers CR-11).**
- **Electron:** the host main process resolves (`readSecret: (key) => vault.open(key)`, `main.ts:952-965`) and injects the value into the egress request per the operator's `provident-services.json` `auth: {header, scheme, secretRef}` (`docs/guides/services.md:81`; `src/main/modules/service-config.ts:31,170,378`). A module's alias never becomes a value in module memory.
- **Node:** the same shape — the module-services door resolves host-side and writes `secretHeaders` (`Provident-Node/src/host/modules/service-door.ts:755-828`), never returning the value; the missing pieces are the `compose.ts` wiring and the ownership rule (GAP-38).
- **The ordering invariant (CPC-19):** a credential is resolved **only at egress, against an endpoint the operator has already approved**; the resolution happens *after* the approved-endpoint check, and the value never leaves the host process. **Runestone's contract change:** its MP main half "wraps the foundation vault/auth door" and holds the secret in adapter memory (`interface.md:19, 452`) — under this door the adapter holds **nothing**; its `credentialAliasId` is a *name* resolved host-side. That is a Runestone app unit (A-R1), not a loss of the DNS-pin rule: the app's own pin check remains an obligation **before** it issues the `ctx.service` call. **Unverified this pass:** whether Electron's service door applies a DNS pin of its own — I found no pin in the service config path. Record it as a named question for GAP-37 rather than assume it.

#### 5.1.8 L0V-07/CR-09 — the import/approval state machine, digest binding, conflicts, and its family membership

**The catalog import approval is a fourth member of the UDG-L14 approval family** ("a family of three members with one shared minimum", `:755-793`). That gives it the closed state machine, no terminal-state reuse, audit, bounded queue and metadata-only rendering for free, with no new vocabulary.

```
states: imported → approved | refused | superseded        (all three terminal)
```
- **`imported`** — the operator picks the file via a `dialogues` `file` handle (the picker is the grant; `modules.md:411-413`); the module parses, validates, computes `digest = sha256(canonicalJson(allowed))` (sorted keys, no whitespace — so the same content has one digest) and stores `pending: {revision, digest, receivedAt}`. **The previously approved revision stays in force.**
- **`approved`** — the operator's approval records `{approvedRevision, approvedDigest, origin:'imported'|'local', sourceRevision?, at, actor, correlationId}`; the commit is an atomic whole-document replacement (temp+fsync+rename; `ctx.storage`'s write is the module's only commit). **The previous approved stays in force until the write commits.**
- **`refused`** — pending dropped, approved unchanged. **`superseded`** — a newer import, or a local edit, while a pending exists.
- **Digest binding, `revision` is provenance only.** Approval binds to the digest, never the revision counter. **Same revision + different digest ⇒ `ConflictError`, zero mutation.** A local edit produces a new `origin:'local'` revision, recomputes the digest, and supersedes any pending import.
- **Conflicts: no field-wise merge.** An import replaces the whole `CatalogAllowed` or commits nothing. Per-app data is out of scope by construction (Scope B is not in the document).
- **Removed id ⇒ fail closed.** A removed catalog id turns an existing override into `ModelTierUnavailable {reason:'no-provider-configured'}` at the next call and is surfaced to the operator as `dangling` in the settings UI; a removed provider removes its tier default the same way. **Never a silent re-tier.**
- **Audit homes (answers CR-18's question).** The catalog approval/refusal/supersession appends to the module's own `approval.json` ring — the module's store is itself a no-MCP-path operator store, and it is the single source of truth for the machine. **UDG-L13's ring gains exactly one new record type** (`tier-default-override`, §1.5). **Vault seal/clear do not touch the L13 ring**: they append to the host's auth audit (`auth/audit.jsonl`, `docs/guides/auth.md:84-90`; Node's ref-only vault audit `vault/index.ts:127-158`) with generic act kinds `credential.seal` / `credential.clear`.

#### 5.1.9 L0V-08 — scope line: embedding/decision model identities are **out** of the catalog in v1

The catalog describes **generative** provider/model entries only. An entry carrying `role:'embedding'` or `role:'decision'` refuses `ValidationError {field:'role'}` at import. Grounds: UDG-M4 makes embedding/decision local by default (`:971-983`); UDG-M9 fixes the embedding/reranker/compressor identity as **launch-time** with a named rebuild cost (`:1034-1039`); UDG-M8 forces a rebuild on an identity change (`:1021-1030`); Gnosis is Ollama-only and Astrographer's embedding singletons are env-configured. Putting them in a shared catalog would make a shared default an identity change with no rebuild path.

#### 5.1.10 CR-17/L0V-13 — foundation naming, and UDR-11 re-stated

The foundation gains **no AI concept**; the generic surface is the **"operator credential namespace"**:
- Electron auth service beside `setProviderSecret`: **`sealCredential(key, value)`**, **`clearCredential(key)`**, **`credentialSealed(): [{key, sealed}]`** (masked read modeled on `providerSecrets()`, `service.ts:493-508`), the admin-gate and audit of `setProviderSecret` (`service.ts:461-491`), value ≤ 4096, key grammar `credential-alias:<alias>` / `credential-store:<id>`, and a new `credential-alias-invalid` refusal.
- Node: the existing vault (`set`/`clear`/`resolve`, `vault/index.ts:182-306`) plus a documented `host:operator/*` namespace — no new door.
- **UDR-11 re-statement:** *"The foundation gains no AI concept: `tier`, `model`, `llm`, `aiLevel` and `provider` occur 0 times in `Provident-Electron/src` and `Provident-Node/src`; the credential vault is a generic foundation feature (an operator credential namespace) whose API carries no provider/model noun; the 'provider-credential' vocabulary lives in suite and app specs only."* Say plainly what L0V-13 asks: **the shared vault exists as a foundation feature because some app needs credentials** — the AI-free argument is the research note's, not the proposal's, and the checkable is the grep.

#### 5.1.11 L0V-10/L0V-11/CR-10/CR-18/CR-21 — governance, versions, the landing set (see §5)

#### 5.1.12 CR-20 — the availability contract

- **A missing or disabled `model-catalog` degrades to `ModelTierUnavailable`, never a boot failure.** The degradation is **the pre-catalog behaviour**: no projection ⇒ each app's own per-app operator mapping applies; a tier with no per-app mapping refuses `ModelTierUnavailable {reason:'no-provider-configured'}`.
- **`requires.modules` implication:** no AI-bearing app declares a hard `requires.modules: [{name:'model-catalog'}]` edge. A hard edge would make a disabled catalog `dependency-unsatisfied` at the resolver (`docs/L2/module-system/execution.md:16-17`) and take every non-AI feature of that app down with it — a D2/D4 finding. Dependents subscribe to the bus event and treat absence as "no catalog". The suite rule is enforceable as a **manifest sweep**. (Address inheritance is not needed anyway: the projection rides the bus payload.)
- **Not required for non-AI function**; a fresh install with no import runs (`ai-disabled` + `approvalRequired:false`, UDG-L12).
- **The operator's disable is a recorded act:** Electron's census row, never re-seeded over (`docs/guides/forking.md:120-121`) and reported by `module.list` with `status:{loaded:false}`; Node's `provident-module-state.json` operator overlay (`strata/L2/module-system/interface.md:67`).

#### 5.1.13 The remaining STRUCTURAL items

- **CR-12 — vault concurrency and rotation.** Both hosts' file adapters do read-all→mutate→rewrite with no lock (**verified**, `vault.ts:175-190`). Requirement for the shared vault: an **exclusive advisory lock file** (`<vault>.lock`, `O_EXCL` + stale-owner reaper) around `seal`/`clear`/rotation, **plus a monotonic `generation` counter** in the file; a write whose read generation is stale refuses **`vault-conflict`** (retryable, host-level, new host name; never a silent overwrite). **Rotation:** re-sealing takes effect at the next egress and never serves a stale value after the commit because **no resolved value is cached across calls** (the host resolves per egress; the in-flight call's value dies with it). **No dedup in v1:** alias-scoped keys (R-7) means two aliases may carry the same provider key; rotation is **per alias**, with an operator act that re-seals N aliases in one turn. Documented as a cost, not hidden.
- **CR-25 — pricing warning on the override path.** An override write is a **model selection**: `ModelPricingOutOfBand {tier, model, pricePerMillion, band}` fires there too — warn, never refuse; best-effort; no network ⇒ no warning; operator-disableable; `ultra N/A`.
- **CR-24 — vocabulary nouns** (§3 change #1): *model catalog* / *catalog document*; *catalog bundle* (the file); *catalog id* (`providerId/modelId`); *credential alias* (`credentialAliasId`) and *credential alias map* (the record) — "alias → key mapping" is a verb phrase, not a noun; *credential vault* in the foundation, *provider-credential vault* in suite/app specs; *per-tool default override* (`tierDefaultOverride`). Banned here: "credential-alias vault", "provider-credential vault" for the foundation API, "tier override".
- **CR-23** — the common grammar and the refusal at import/approve (§1.3).
- **CR-18/L0V-12** — the carve-out list is completed as **datum classes** (§3 change #3), and the change-set cross-reference is fixed (the proposal's change #7 points at §5 = open questions; it must point at **§6.2**).
- **L0V-13/UDR-11** — §1.10. **L0V-14** — fix the credential note's clause (Node's settings surface is **operator-origin**, `docs/guides/settings.md:44`, superseding the note's "realm/app-origin frame" reading at `strata/L2/module-system/interface.md:120` for the settings *surface*; the realm frame sentence applies to the *region fill* path); file Astrographer's name as **GAP-39** (verified: `Astrographer/package.json:2` is still `"name": "provident-electron"`); add a **§5 matrix note** for a shared module (the matrix is per-app; a module is not an app).
- **L0V-09** — Q-14 lands as §3 change #8 (UDG-L4 ordering pin reads "before `args`").

---

### 5.2. MUST-reshapes for gate 2 (numbered R1..R18: decision to pin · evidence · why blocking/structural)

| # | Decision to pin | Evidence | Why |
| --- | --- | --- | --- |
| **R1** | **Sharing unit = per app in v1**; Q-1 re-priced ("authored once, imported per app"); **F4 `hostConfig`** named and deferred. | `docs/guides/modules.md:14-17, 113`; `docs/L2/module-system/execution.md:34`; module note §2.4. | **BLOCKER** L0V-01/CR-05: the proposal says "per host" and stores per app; both statements cannot stand. |
| **R2** | **Split the document**: `CatalogAllowed` (projectable, read-only) vs the per-app endpoint allowlist (carve-out, never in it); the bundle carries the endpoints operator-to-operator. | item 3 `:843-845`; module note §3.2/§6.4; the agent reads any store family (`modules.md:341-342`). | **BLOCKER** L0V-02/CR-02: a single-document design either leaks the allowlist or makes the catalog unreadable. |
| **R3** | **The read API**: bus `module:model-catalog.projection` (`quiet:true`) + a read-only `publicTools` MCP alias; `ctx.storage` holds `catalog.json` + `approval.json` and no sibling reads it; F2 unchanged. | **verified** `src/shared/module-broker.ts:106-115`, `module-channel/index.ts:297-314`; Node `eventSubscriptions` `interface.md:59,65,95`; `docs/guides/modules.md:47-52`. | **BLOCKER** L0V-02: this is the door the whole design stands on. |
| **R4** | **Alias grammar + per-host key namespace + operator-owned alias map + refusal at seal/approve**; Runestone's `vault:` aliases are app-side-mapped. | `Provident-Node/src/host/auth/vault/index.ts:30-31,32,55-63`; `Runestone/tests/mp/helpers.ts:364`; `CredentialInvalid`/`CredentialMissing` `interface.md:404-405`. | **BLOCKER** L0V-03/CR-03; **MINOR** CR-23. |
| **R5** | **The alternate store leaves v1** (own decision row + unit ALT); the six findings answered as named architecture. | L0V-05 (R-3's funding does not cover it; Electron has no adapter seam). | **BLOCKER/STRUCTURAL** L0V-05, CR-01/04/13/14/15: it is a different size and a new trust boundary. |
| **R6** | **The vault's own credential**: one reserved key + bootstrap order + backend-only; **per-user separation keeps `callerOwnsRef`**; **R-5 bounded** to a host-resolved `host:operator/*`. | `vault/index.ts:81-101, 282-287`; credential note §3.2, §5.2. | **BLOCKER** CR-01/CR-04. |
| **R7** | **The host resolves, at egress, into a host-injected header; no module ever holds a value; no new door**; Runestone's MP adapter contract changes (A-R1). | `main.ts:952-965`; `docs/guides/services.md:81`; `service-door.ts:755-828`; Runestone `interface.md:19, 452`. | **STRUCTURAL** CR-11 (and it *strengthens* CPC-19 into CPC-19′). |
| **R8** | **One caller-visible refusal**; four internal causes; **no new reason enum** (dismissal-with-rationale); §6.1 gains four internal rows; fix the §4.3.5 mis-citation. | guide `:985-996`; `Runestone …/interface.md:404-405`. | **STRUCTURAL** L0V-06/CR-08. |
| **R9** | **Precedence as an order with the gate on both sources**; **`tierDefaults` = {fast, mid, heavy}**; a non-promotion override naming `ultra` refuses `tier-not-permitted`; the **middleman is a named reader**, gated and degrading per UDG-C12. | guide UDG-M10 `:890-914`, UDG-M4 `:971-983`, UDG-C9 `:1312-1330`, UDG-C12 `:1356-1365`. | **STRUCTURAL** CR-07/CR-26: a catalog `ultra` default breaches "promotion is never automatic". |
| **R10** | **The override is operator-owned, per-app, a field of the app's per-tool operator record**; four write-time bounds; a named audit record; carve-out; **no user-facing override in v1**. | UDG-L8 `:660-666`; UDG-L16 `:813-827`; D-18 storeroom. | **STRUCTURAL** L0V-04/CR-06/CR-19. |
| **R11** | **The import approval is a UDG-L14 family member (4th)**: closed states, digest binding, whole-document replacement, removed-id fail-closed; audit homes named. | UDG-L14 `:755-793`; `provident-services.json` approved-digest precedent. | **STRUCTURAL** L0V-07/CR-09: "approves each revision" is asserted, not defined. |
| **R12** | **Embedding/decision identities out of the catalog in v1** (schema refuses the role). | UDG-M4/M8/M9 `:971-1039`; Astrographer env singletons; Gnosis Ollama-only. | **STRUCTURAL** L0V-08. |
| **R13** | **Generic foundation naming** (`sealCredential`/`clearCredential`/"operator credential namespace") + the UDR-11 grep restatement. | CR-17; UDR-11 `:1494`; the foundation-registry rejection `:1008-1010`. | **STRUCTURAL** CR-17/L0V-13. |
| **R14** | **Governance**: `MODEL-CATALOG-001` ACTIVE row; `pending.md` S3; GAP-37..39; HANDOFF Round 10; per-host version windows; first consumer named. | L0V-10/L0V-11; `modules.md:54-56` (caret never activates); `Astrographer/package.json:2` **verified**. | **MINOR** but they gate the landing. |
| **R15** | **Availability contract**: no hard `requires.modules` edge on the catalog; absence degrades; never a boot failure; the disable is a recorded census act. | `docs/L2/module-system/execution.md:16-17`; `forking.md:120-121`. | **STRUCTURAL** CR-20: a hard edge violates D2/D4 for non-AI features. |
| **R16** | **Vault single-writer**: lock + generation CAS + `vault-conflict`; rotation per alias; no cross-call caching of a resolved value. | **verified** `vault.ts:175-190, 204-219`. | **STRUCTURAL** CR-12. |
| **R17** | **Carve-out completion as datum classes** + the **item-3 narrowing** (allowed content out of the carve-out). | §4.2.8 `:829-851`; L0V-12/CR-19. | **MINOR→STRUCTURAL** once R2 splits the document. |
| **R18** | **Hygiene batch**: §5 matrix shared-module note; §6.2 cross-reference; the credential note's settings-origin clause corrected; pricing warning on the override path; vocabulary nouns; Q-14 ordering pin. | L0V-09/L0V-14/CR-18/CR-24/CR-25; `docs/guides/settings.md:44` **verified**. | **MINOR**; each is a one-line contract fix. |

---

### 5.3. The fixed change set for `UNIFIED-DESIGN-GUIDE-001` (numbered: row · change)

1. **§1.1 vocabulary** · add six nouns and their banned forms: *model catalog* / *catalog document*; *catalog bundle* (the export/import file); *catalog id* (`providerId/modelId`); *credential alias* / *credential alias map*; *per-tool default override* (`tierDefaultOverride`). Ban "credential-alias vault", "tier override", "alias → key mapping" as a noun.
2. **§4.3.7 UDG-M7** · split the sentence: the **provider/model registry and the endpoint allowlist stay per app**; a **shared, non-secret model catalog** may be read from a generic module (`model-catalog`), per app, via the module bus; **credential aliases name entries in the per-host provider-credential vault**; **the foundation-registry rejection stands and is sharpened** — no AI noun in the foundation, and the vault is generic (§1.10). Keep the `admin-*`/`UnknownField` refusals and the "no raw credential" checkable.
3. **§4.2.8 item 3 (`D4-CARVEOUT-SCOPE`)** · narrow + complete as **datum classes** (§4 draft below): add **the catalog bundle**, **the credential alias map**, **each alias's seal state**, **the vault's store configuration including the store's own credential reference**, and **the per-tool default override** (already item 1's mapping — name it); **remove the catalog's allowed content** (provider ids, kinds, labels, model ids, labels, tiers, catalog credential-alias **names**, and the `fast`/`mid`/`heavy` tier defaults) from the carve-out — it is MCP-readable (read-only) and never MCP-settable.
4. **§4.2.3 UDG-L8** · the tier→model mapping gains a **suite default read from the catalog**, with the app's own operator record as the **override**; still operator-owned, admin-gated, audited, per-app; **precedence stated as an order** (`override › catalog default › refusal`) with the `host opt-in ∧ [tierFloor, tierCeiling]` gate on **both** sources; a **per-tool default override** is a field of that record; "no per-user override exists and none may be added without a new decision" **stands**.
5. **§4.2.3 UDG-L9** · the catalog's **home** (the module's operator settings section on both hosts); the **second no-MCP-path store**: the per-host provider-credential vault (Electron isolated auth panel; Node operator-origin admin panel), distinct from the D-18 operator storeroom; the **credential alias map's** host-owned home; the module's own `ctx.storage('catalog')` holds `catalog.json` + `approval.json` and no sibling reads it.
6. **§4.2.3 UDG-L13** · the ring gains **one** new record type: `tier-default-override {at, actor, surface, tool, tierDefaultFrom, tierDefaultTo, catalogId, catalogRevision, catalogDigest, correlationId}`. **Catalog approval/refusal/supersession** append to the module's own `approval.json` ring; **vault seal/clear** append to the host's auth audit (`credential.seal`/`credential.clear`) and **never** to this ring.
7. **§4.2.5 UDG-L14** · the approval family gains a **fourth member — catalog import approval** (`imported → approved | refused | superseded`, terminal states never reusable, approval bound to a canonical-JSON digest, `revision` provenance-only, whole-document replacement, the previous approved in force until the commit, `ConflictError` on a same-revision-different-digest).
8. **§4.2.4 UDG-L4** · the ordering pin reads **"before `args`"** (Q-14); `uiAction` is resolved earlier by design.
9. **New §4.3.2 UDG-M12 — shared catalog defaults and the gate** · `tierDefaults` = `{fast, mid, heavy}` **only**; the gate on both sources; a non-promotion override or import naming an `ultra` model refuses `ModelTierUnavailable {reason:'tier-not-permitted'}`; the catalog default never makes `ultra` reachable; the **middleman** is a catalog reader whose `tierDefault: fast` is gated by the opt-in and degrades per UDG-C12; the catalog is labelled **config, not contract** (UDG-M3).
10. **New §4.3.2 UDG-M13 — the per-tool default override** · names a **catalog id** (never an endpoint or credential); operator-owned, per-app, in the app's per-tool operator record; write-time bounds `(candidate ∈ approved catalog) ∧ (tierFloor ≤ t ≤ tierCeiling) ∧ (not ultra) ∧ (minLevel/approvalRequired untouched)`; audited; recorded on the call record with its source + revision/digest; fail-closed (`no-provider-configured`, `tier-not-permitted`); never authority-changing (UDG-M6); `ModelPricingOutOfBand` fires at the write; GUI-only, never MCP-settable.
11. **§4.3.2 UDG-M2** · pointer to M12/M13; the bounds sentence reads "bounded by `[tierFloor, tierCeiling]` **and** by the operator's approved catalog".
12. **§4.3.5 UDG-M5** · the whole credential/vault family collapses to the one caller-visible refusal `ModelTierUnavailable {reason:'no-provider-configured'}`; the internal causes (`CredentialMissing`, `CredentialInvalid`, `vault-locked`, `vault-unavailable`) are never caller-visible, identical on GUI and MCP; **the reason enum is unchanged** (closing the outage-reason question).
13. **§4.3.4 UDG-M4 / §6.2 UDR-28** · add the catalog clause: **no catalog default resolves to a hosted provider without the host's recorded opt-in**, and the catalog's tier→model table is labelled config.
14. **New §4.3.7 UDG-M14 — the per-host provider-credential vault** · narrow (provider credentials only), passphrase-arm only (no Silent `safeStorage` fallback), one vault per OS user, the **credential alias grammar** + the per-host key spellings (`credential-alias:<alias>` Electron, `host:operator/<alias>` Node) + the operator-owned alias map, refusal of an out-of-grammar alias at **import/approval/seal** time, **the host resolves at egress and no module holds a value**, the vault is a host/foundation feature and never a module store, and **the alternate store is deferred** (`MODEL-CATALOG-ALTERNATE-STORE`).
15. **New §4.2.3 UDG-L18 — catalog availability** · no app declares a hard `requires.modules` edge on `model-catalog`; a missing/disabled catalog degrades to `ModelTierUnavailable` and **never** a boot failure; not required for non-AI function; the operator's disable is a recorded census act; a fresh install with no import runs.
16. **§5, §6, §7 bookkeeping** · §5 gains a **shared-module note** (the matrix is per-app; `model-catalog` is provisioned at build time, not an app) plus "reads the catalog and the per-tool override" in each AI-bearing app unit's column; **§6.1** gains the four internal rows + `vault-conflict`, `credential-alias-invalid` (Electron, host-only); **§6.2** gains the register rows for the merged candidate set (gate 2), including the `ModelTierUnavailable` outage-reason dismissal; **§7.2** re-scopes F2 (module-owned `ctx.storage` = answered; **F4** is the remaining half); **§7.4** gains **GAP-37, GAP-38, GAP-39**; **§7.3/§1.3** gain the new deferred units (M1–M4, F-E1, F-N1, A-R1, **F4**, **ALT**).

---

### 5.4. Decision row draft (paste-ready) + `D4-CARVEOUT-SCOPE` addition draft

#### 5.4.1 New ACTIVE row for `docs/decisions.md`

> **SUPERSEDED by §7.7 (decisions 2 and 4):** the landed `MODEL-CATALOG-001` (in `docs/decisions.md`) says **17 changes**, `tierDefaults: {fast, mid, heavy, ultra}` with *no tool's `tierDefault` may be `ultra`*, and the alternate store is deferred with the Node-side parity-break clause. This draft is retained as the pre-ruling text.

```
| **DECIDED: MODEL-CATALOG-001 — a shared non-secret model/provider catalog delivered as the generic Provident module `model-catalog`, plus a per-host provider-credential vault (A-narrow, passphrase-arm), plus two-tier credential resolution by the host** | 2026-12-28 | **Amends `UNIFIED-DESIGN-GUIDE-001` (16 changes, guide §1.1/§4.2.3/§4.2.4/§4.2.5/§4.2.8/§4.3.2/§4.3.4/§4.3.5/§4.3.7/§5/§6/§7) and `D4-CARVEOUT-SCOPE`; it does NOT supersede the guide — the guide remains the contract of record for the AI setting, the document-flow criterion, the tiers and the approval family.** **The catalog:** a single schema-versioned, non-secret **catalog document** in two scopes — **`CatalogAllowed`** (provider ids, kinds, labels, model ids, labels, tiers, catalog credential-alias names, and `tierDefaults: {fast, mid, heavy}`) and **`CatalogEndpoints`** (the operator-approved endpoint/origin allowlist and local-provider base URLs, which stay **per app** and are never in the shared document). It is owned by a new generic module **`@auspicion/provident-model-catalog`** (two per-host manifests; build-time inclusion into an app's `modulesDir`), stored in `ctx.storage('catalog')` (`catalog.json` + `approval.json`, per app, no MCP path), read by dependents on the **module bus** (`module:model-catalog.projection`, `{schemaVersion, revision, digest, allowed}`, `quiet:true`) and projected read-only to agents as a `publicTools` alias; **never MCP-settable**; **no sibling reads the store**; **no app declares a hard `requires.modules` edge**. **Sharing unit: per app** (the suite has no shared-module root); **the promise is "authored once as one catalog bundle, imported and approved per app on each host"** — the credential is entered **once per host**. A host-level shared catalog record (**F4 `hostConfig`**) is named and deferred (`MODEL-CATALOG-HOST-LEVEL-RECORD`). **Import = an approval-family member (UDG-L14 4th member):** `imported → approved | refused | superseded`, approval bound to a canonical-JSON digest, `revision` provenance-only, atomic whole-document replacement, previous approved in force until commit, a removed catalog id fails closed. **Tier defaults and precedence:** per-app operator override › catalog default › `ModelTierUnavailable`, with the `host opt-in (UDG-M4) ∧ tierFloor ≤ t ≤ tierCeiling` gate on **both** sources; `tierDefaults` has **three** keys (**no `ultra`** — `ultra` stays a per-call promotion, UDG-M10); the middleman is a catalog reader gated by the opt-in. **The per-tool default override** (a new knob) names a **catalog id**, is operator-owned, per-app, a field of the app's per-tool operator record, bounds-checked at write time, audited (new ring type `tier-default-override`), recorded with its source + revision/digest, fail-closed, never authority-changing, **GUI-only and never MCP-settable**; **no user-facing override exists and none may be added without a new decision**. **The per-host provider-credential vault (A-narrow):** a dedicated, **narrow** (provider credentials only), **passphrase-arm only**, **per-OS-user** vault at a host-level root distinct from each app's `userData`; one vault file readable by every suite app process of that OS user (the residual risk is stated: the passphrase holder can decrypt the whole file; the admin gate gates writes, not reads); the boot-env passphrase is an **explicit opt-in**, not a default; one **credential alias grammar** (`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`, 3–48, no `constructor`/`prototype`/`__`) with one spelling per host (`credential-alias:<alias>` Electron, `host:operator/<alias>` Node) and an **operator-owned credential alias map** (a carve-out datum) at a host-owned, 0700/0600 path; an out-of-grammar alias refuses at import/approval/**seal** time, never at call time; **the host resolves** the alias at egress against an operator-approved endpoint and injects it (Electron `provident-services.json` `auth.secretRef`; Node's module-services door) — **no module ever holds a value and no new door is created**; the vault is a **host/foundation feature** (generic names: `sealCredential`, `clearCredential`, "operator credential namespace"; no AI noun in foundation source) and **never a module store**; every credential/vault cause (`CredentialMissing`, `CredentialInvalid`, `vault-locked`, `vault-unavailable`) collapses to **one caller-visible refusal** `ModelTierUnavailable {reason:'no-provider-configured'}` identically on GUI and MCP, and the `ModelTierUnavailable` reason enum does **not** gain a store-outage reason. **Deferred (not in v1):** the **configurable alternate store** (e.g. a trusted external DB for multi-user data) — its own decision row (`MODEL-CATALOG-ALTERNATE-STORE`) and funding; the record model is stated (local = one vault per OS user; Node/DB = keep `callerOwnsRef` owner-scoping, R-5 bounded to a host-resolved `host:operator/*`), and its own credential lives in **one reserved key** of the narrow local vault (`credential-store:<storeId>` Electron / `host:store/<storeId>` Node, excluded from the alias namespace, backend-only, bootstrap-ordered), with no silent fallback in either direction. **Scope line:** embedding/decision model identities are **out** of the catalog in v1. **Landing:** the guide change set + `MODEL-CATALOG-001` + `pending.md` **S3** + **GAP-37** (no generic credential door / no shared vault root / no lock on `seal`), **GAP-38** (no vault-backed `secretResolver` composition + no ownership rule for a module-originated `host:operator/*` resolve), **GAP-39** (Astrographer's `provident-electron` packaged-name collision — a migration), `docs/HANDOFF.md` **Round 10**; version window per host (`requires.app: ">=0.7.0"` Electron — comparison-only; `^0.1.1` admissible Node); first consuming app **Runestone** (upgrade from `^0.5.0` first; Emerald second; Astrographer blocked on GAP-39 + U2). | gate-1 review `docs/specs/centralized-model-catalog-review.md` §3–§5 (`CENTRALIZED-MODEL-CATALOG-REVIEW-001`); proposal `CENTRALIZED-MODEL-CATALOG-PROPOSAL-001`; guide-review §7.20/§7.23 (Q-1..Q-14, R-1..R-7 + the alternate-store exception); `docs/research/2026-12-28-{centralized-model-provider-lookup,model-catalog-as-a-shared-module,per-host-credential-store}.md`; `Provident-Electron/src/shared/module-broker.ts:106-115`; `Provident-Node/src/host/auth/vault/index.ts:30-101`; `Astrographer/package.json:2` |
```

#### 5.4.2 `D4-CARVEOUT-SCOPE` addition draft (replacement text for item 3, plus one clause)

> **SUPERSEDED in one clause by §7.7 decision 2:** the landed carve-out text names `fast`/`mid`/`heavy`/`ultra` in the 'Not in this carve-out' list (see the guide §4.2.8 item 3 and `docs/decisions.md`).

> **3. model-provider credentials and endpoints** — provider API keys; **the credential alias map** (the alias→vault-key mapping) and each alias's **seal state** (sealed / not sealed); **the provider-credential vault's configuration** (which backing store, and the store's own credential reference); the operator-approved **endpoint/origin allowlists** and **local-provider base URLs**; the **catalog bundle** (the operator-to-operator export/import file, which carries the endpoints); the **per-tool default override** (a tier→provider/model mapping change, group 1) and its audit view. **Not in this carve-out:** the catalog's **allowed content** — provider ids, provider kinds, labels, model ids, labels, model tiers, catalog credential-alias **names**, and the `fast`/`mid`/`heavy` tier defaults — which is **MCP-readable (read-only) and never MCP-settable** (a read-only projection tool; no MCP tool imports, approves, edits or seals).
> **Also carved out (new clause):** the **catalog import-approval decision** and the **vault seal/clear** acts are operator-origin settings acts and are never MCP-settable; the vault seal/clear audit lives in the host auth audit (`credential.seal` / `credential.clear`), the catalog approval in the module's own `approval.json` ring, and the override write in the guide's audit ring (§4.2.3 UDG-L13).

---

### 5.5. Landing set & unit table (this repo vs tool repos; sequencing; the D+ fallback)

**What lands at gate 2 (this repo, prose only — no code, no tests):** `docs/specs/unified-design-guide.md` (the 16 changes of §3) · `docs/decisions.md` (`MODEL-CATALOG-001`; the `D4-CARVEOUT-SCOPE` replacement row; `MODEL-CATALOG-ALTERNATE-STORE` and `MODEL-CATALOG-HOST-LEVEL-RECORD` parked in SPECULATIVE) · `docs/pending.md` **S3** row (the catalog proposal, gate-1 in progress) · `docs/defects.md` **GAP-37/38/39** · `docs/HANDOFF.md` **Round 10** (owners `../Provident-Electron` ×2 units, `../Provident-Node`, `../Astrographer`, `../Runestone`) · `docs/next-steps.md` pass record (next free label after **Pass 19r**; the review's own step-3/4 record) · `docs/architecture-overview.md` §6.6 pointer (points, does not restate) · `docs/integration-matrix.md` §5 note (a shared module is not an app; parity note unchanged).

| Unit | Repo | Kind | What | Gate |
| --- | --- | --- | --- | --- |
| **U-CAT-1** | this repo | **prose** | The §3 change set + the decision row + carve-out + S3 + GAP-37..39 + Round 10. | spec gate |
| **M1** | new repo (`@auspicion/provident-model-catalog`) | **TDD code** | Package skeleton; two per-host manifest emitters (`model-catalog.electron.json`, `model-catalog.node.json`); the capability sets (`storage`, `settings`, `dialogues`, `publicTools`, listeners / Node `eventSubscriptions`); `app.modules.json` + `requires`-less wiring. | spec → red → green |
| **M2** | new repo | **TDD code** | Schema + validation + canonical-JSON digest + the alias grammar + the no-secret and no-endpoint field sweeps + the embedding-role refusal. Pure functions; property-tested (digest stability, grammar closure, injectivity). | " |
| **M3** | new repo | **TDD code** | `ctx.storage('catalog')` layout; the import/approval state machine (model-based legality); atomic replacement; digest binding; removed-id marking. | " |
| **M4** | new repo | **TDD code** | The bus projection emitter (`quiet:true`); the `publicTools` read projection; the settings sections for both hosts (per-host build target). | " |
| **F-E1a** | `../Provident-Electron` (**GAP-37**) | **TDD code** | `sealCredential`/`clearCredential`/`credentialSealed` beside `setProviderSecret`; the isolated panel section; `credential-alias-invalid`; the audit act kinds; the alias-map file. | " |
| **F-E1b** | `../Provident-Electron` (**GAP-37**) | **TDD code** | `--provident-shared-root`; a vault-only root (not `--provident-user-data`); force the passphrase arm for the shared vault; **lock + generation CAS + `vault-conflict`**; the opt-in boot-env passphrase. | " |
| **F-N1** | `../Provident-Node` (**GAP-38**) | **TDD code** | `secretResolver` composition in `compose.ts`; the `host:operator/*` ownership rule for a module-originated host-resolved call; the host-level shared root + key file; the operator-origin panel section; confirm the "OS keyring" wording. | " |
| **A-R1** | `../Runestone` | **TDD code** | Consume the projection; map its `vault:` alias ids to catalog aliases; replace the secret-returning credential door with the host-injected-header seam; the R1 tier mapping. | " |
| **A-E1** | `../Emerald` | **TDD code** | Consume the projection; add the per-tool default override to its operator settings record (it already has the storeroom). | " |
| **U9** | this repo | **prose** | `docs/specs/runestone.md` (already deferred) — gains the catalog + override read. | " |
| **F4** | both hosts | **deferred code** | `hostConfig` (host-level store path + module read door; Electron `exports.storageRoots`-shaped). | not funded |
| **ALT** | both hosts | **deferred code** | The alternate-store backend seam (`passphrase-file | external-db`), the store config datum, the reserved key + bootstrap, the per-user record model. | not funded |

**Sequencing: catalog first, vault second.** The catalog alone (M1–M4 + U-CAT-1 + A-E1/A-R1's read half) delivers the shared tier defaults, the per-tool override and the alias **names** — the visible half of the ask — with **no foundation change on either host** (the module's doors all exist; Node's settings gap closed at GAP-36). The vault (F-E1a/b, F-N1) is the "enter once per host" half and is the only part that reopens a foundation corpus; landing it second means a slip costs the convenience, not the feature.

**The D+ fallback, priced honestly.** D+ = the catalog (M1–M4) + **per-app** credential entry + Q-2 recorded **deferred-pending-foundation**, amending nothing else. **D+ is not free**: Electron has **no** model-provider-credential door at all today (`setProviderSecret` is OIDC/OAuth2-only, `service.ts:198-223, 461-491`, credential note §2.3) — so D+ still needs **F-E1a**, rooted at the app's own `userData`, with an identity alias map. What D+ drops is F-E1b (the shared root, the lock, the passphrase-forcing), F-N1's sharing, and the alias mapping's cross-app meaning. Say so in the proposal: **the catalog is fundable alone; "once per host" is not.**

---

### 5.6. Candidate properties — merged/architecture-level additions

**Merge rules applied:** `CMC-02` **splits** (M-01 carve-out / M-02 projectable); `CMC-06` **retags to `IM`** (an order, not a state machine); `CMC-12` **collapses** into the single-name rule (M-05); `CMC-14` **splits** (M-14 store credential / M-15 per-user separation); `CPC-22` **dismissed** (signed bundle, cached price quotes — out of v1); **a new `ModelTierUnavailable` store-outage reason is dismissed-with-rationale** (anti-oracle, §1.7). All other `CMC-01..27` and `CPC-01..21` survive mapped to their original families; the gate-2 SpecWriter maps every candidate one-to-one to a `UDR-nn` row or a logged dismissal.

**Architecture-level additions/re-statements to carry into §6.2:**

| ID | Tag | Claim | Provenance |
| --- | --- | --- | --- |
| **M-01** | IM | The **catalog bundle** and every endpoint/allowlist/base-URL datum is carve-out: never MCP-readable, never MCP-settable, never in an artifact/log/event. | CR-02, L0V-02; item 3. |
| **M-02** | IM | The catalog's **allowed** projection contains no endpoint origin, alias or base URL and no secret; it is projectable read-only to an agent (D4 parity) and is **never MCP-writable**. | CR-02, CPC-17; `modules.md:47-52`. |
| **M-03** | IM | Precedence is an **order** with the gate on both sources: `per-app override › catalog default › ModelTierUnavailable`, gated by `host opt-in ∧ tierFloor ≤ t ≤ tierCeiling`. | CR-07; UDG-M4; CMC-06 retagged. |
| **M-04** | IM | **Restated per §7.7 decision 2:** `tierDefaults` **keeps `ultra`** (used by promotions); **no tool's `tierDefault` may be `ultra`**; a non-promotion override/import naming an `ultra` model refuses `tier-not-permitted`. | CR-07; UDG-M10; §7.7. |
| **M-05** | IM | Exactly **one** caller-visible refusal for the entire credential/vault family (`ModelTierUnavailable {reason:'no-provider-configured'}`), identical on GUI and MCP; the internal cause set never reaches an MCP caller. | CR-08, L0V-06; Runestone `interface.md:404-405`. |
| **M-06** | IM | One admitted alias grammar; every alias maps to exactly one host key (`credential-alias:<alias>` / `host:operator/<alias>`); the map is injective; an out-of-grammar or colliding alias refuses at import/approval/**seal** time, never at call time. | CR-03, CR-23, CPC-10; `vault/index.ts:30-63`. |
| **M-07** | IM | The foundation gains no AI concept: `tier|model|llm|aiLevel|provider` → 0 in `Provident-Electron/src` and `Provident-Node/src`; the vault API is credential-generic. | CR-17, L0V-13; UDR-11. |
| **M-08** | IM/TP | A provider credential is resolved **only by the host**, at egress, against an operator-approved endpoint, and is injected into the request; **no module holds it and it is never returned to a caller**; the alias name never crosses into an argument or result. | CR-11; CPC-19 restated; `main.ts:952-965`; `service-door.ts:755-828`. |
| **M-09** | SM/IM | The catalog import approval is a UDG-L14 family member: closed machine `imported → approved|refused|superseded`, terminal states never reusable, approval bound to a canonical-JSON digest, `revision` provenance-only, the prior approved in force until commit, whole-document replacement. | CR-09, L0V-07, CPC-01/02. |
| **M-10** | TP | A removed catalog id turns an existing override into a fail-closed refusal (`no-provider-configured`) at the next call and is surfaced to the operator as `dangling`; never a silent re-tier. | CR-09, CPC-15. |
| **M-11** | IM | A missing or disabled `model-catalog` never fails boot and never makes a non-AI feature unreachable; no app declares a hard `requires.modules` edge on it; a fresh install with no import runs. | CR-20, CPC-13/14. |
| **M-12** | IM | The credential alias map, the seal state and the vault store configuration are carve-out datums with named host-owned homes; never MCP-readable/writable, never in an artifact, log or bundle. | CR-19, CPC-11; L0V-12. |
| **M-13** | SM/TP | The shared vault is single-writer-safe: a concurrent seal/clear either commits or refuses `vault-conflict`; no lost update; a rotation takes effect at the next egress and never serves a stale value after the commit (no cross-call caching of a resolved value). | CR-12; CPC-08/09; `vault.ts:175-190`. |
| **M-14** | IM/TP | Alternate store (when funded): its own credential is **one reserved key** of the narrow local vault, excluded from the alias namespace, backend-only, bootstrap-ordered; local vault unavailable ⇒ alternate unavailable ⇒ fail closed; **no silent fallback in either direction**. | CR-01/CR-07/CR-14; CMC-23; CPC-04/07. |
| **M-15** | IM | Per-user separation in a multi-user store: a resolve under user scope A never returns user B's value and never reveals its existence. | CR-04; CPC-05; `vault/index.ts:282-287`. |
| **M-16** | IM | The catalog carries generative entries only; an `embedding`/`decision` role refuses at import. | L0V-08; UDG-M4/M8/M9. |
| **M-17** | IM | The per-tool default override is operator-owned, per-app, in the app's operator settings record, GUI-only, neither settable nor readable over MCP, bounds-checked at write time, audited. | CR-06, L0V-04, CPC-16, CMC-18. |
| **M-18** | IM | Every call record names the effective mapping's source and the catalog revision+digest it came from; a per-app divergence is therefore visible and auditable. | CPC-18; L0V-01 consequence. |

---

### 5.7. User decisions still required before go-ahead

1. **The sharing-unit re-pricing (Q-1).** Confirm *"authored once, imported and approved per app on each host"* — **or** fund **F4 `hostConfig`** (a host-level shared catalog record, twin foundation units, a new `exports.storageRoots`-shaped scope on Electron) as a v1 blocker. This is the one place an answered question is being narrowed.
2. **`ultra` leaves the catalog's `tierDefaults`.** Q-4/Q-1 said the catalog supplies `fast`/`mid`/`heavy`/`ultra` defaults; the architecture rules `ultra` out of the schema (UDG-M10's "promotion is never automatic"). Confirm.
3. **The item-3 narrowing.** Confirm that the catalog's **allowed content** (including catalog credential-alias *names*) is **out** of the carve-out and MCP-readable read-only, while the **bundle** and the **alias map** / seal state / vault config / override are in it. This rewrites CMC-02 as answered.
4. **The alternate store leaves v1.** Confirm deferral with its own decision row (`MODEL-CATALOG-ALTERNATE-STORE`) — or state that it is v1, in which case the funding, the DB class, the record model and the trust-boundary analysis must be priced before gate 2.
5. **The passphrase source.** Confirm: operator entry per launch by default, boot-env only behind an explicit opt-in flag; and confirm acceptance of the stated residual risk (any process of the same OS user with the passphrase/key file can decrypt the whole shared vault; the admin gate gates writes, not reads).
6. **The alias grammar and the two host spellings.** Confirm `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$` (3–48, reserved-segment rule), `credential-alias:<alias>` on Electron and `host:operator/<alias>` on Node — and accept that Runestone's `vault:mp-anthropic` aliases become an app-side mapping.
7. **The host-injected-header resolving shape.** Confirm that the credential never enters a module (a **Runestone contract change**: its MP main half loses the secret-returning door), on both hosts.
8. **Operator-only override in v1.** Confirm no user-facing override (UDG-L8 requires a new decision for one).
9. **Funding the foundation work** — F-E1a + F-E1b on `../Provident-Electron` (GAP-37: no generic credential door, no shared vault root, no lock on `seal`) and F-N1 on `../Provident-Node` (GAP-38: no vault-backed `secretResolver` composition, no ownership rule) — **and** the new package's home: recommend a **new repo** for `@auspicion/provident-model-catalog` (a new component row in the registry, inside `MODEL-CATALOG-001`).
10. **GAP-37/38/39 + HANDOFF Round 10 filing**, and GAP-39's migration: **Astrographer's packaged name is still `provident-electron`** (verified, `Astrographer/package.json:2`) — renaming moves its operator record, services, profile and content store. Confirm it as a **precondition** for Astrographer's units (U2/U5/A1) rather than a v1 blocker.
11. **The first consuming app.** Recommend **Runestone** (the only app with a provider registry; it must bump `^0.5.0` → `>=0.7.0` and 0.7.0 must publish first), Emerald second; Astrographer blocked on GAP-39.

---

**Unverified / caveats.** (a) I did **not** verify that Electron's service door applies a DNS pin before injecting the credential header — if it does not, the pin stays an app obligation and the ordering invariant is stated as "after the operator-approved endpoint check" only; raised for GAP-37. (b) `ctx.storage` atomicity (temp+fsync+rename) and the 1 MiB body bound are taken from the module note's citation of `docs/guides/modules.md:323-328`, not re-read this pass. (c) The Electron `safeStorage` cross-app decryptability question remains unverified (no network) — the design does not depend on it (the shared vault is passphrase-arm only). (d) I did not verify whether Node's `PassphraseFileAdapter` has any locking; the lock requirement is stated for both hosts on the strength of Electron's code (`vault.ts:175-190`) and Node's file-backed adapter shape (credential note §3.1).

---

## 6. Change analysis (step 4) — verdict: PROCEED-WITH-RESHAPES

**Headline.** Gate 2 lands **one prose unit** (17 guide edits + 5 tracker rows + 2 research-note
corrections + a proposal note). The deferred obligation is **ten code units across five repos plus
one new repo** (M1–M4, F-E1a/b, F-N1, A-R1, A-E1, GAP-39), plus U9 (prose, owed) and two unfunded
(F4, ALT). **Four facts changed the price** (all verified read-only this pass):

1. **`provident-electron@0.7.0` IS published** (2026-12-24, `latest`) — review L0V-11/CR-10's
   "unreleased" is stale, and the `module:model-catalog.projection` bus door ships in the published
   tarball (module-to-module subscription, D-375).
2. **Electron's service door has NO DNS pin** (`service-lifecycle.ts:600-680` — origin-equality
   only; `node:dns` 0 hits in `Provident-Electron/src`); Provident-Node **does** pin
   (`service-door.ts:536-599, 646-693`). The invariant "a credential is resolved only after endpoint
   approval **and DNS pin**" (M-08 / CPC-19; and `UDG-M7`'s "DNS pin" citation) is **unmeetable on
   Electron under host-injected headers** unless F-E1a adds a pin → **C-2 decision**.
3. **Emerald's A-E1 premise does not hold:** no `capabilities` in Emerald's module manifests, no
   `tierCeiling`/tier→model home, no `docs/` tree (GAP-28 open), pins `provident-electron ^0.6.0`
   → **A-E1 is blocked on E2** (the guide's Emerald settings-section unit) + U4 + GAP-28 + a
   `>=0.7.0` bump (C-5).
4. **Node's `PassphraseFileAdapter` has no lock and no generation** (`passphrase.ts:116-122`) →
   **F-N1 inherits the lock/CAS/generation work** (C-4). `ctx.storage` atomicity **is** real
   (temp+fsync+rename, `storage.ts:146-170`) → M3 loses that line item.

### 6.1 Change inventory

`P` = prose-only; `C` = code + tests (full TDD cycle).

| Repo | File / area | Change | P/C | Gate / unit |
| --- | --- | --- | --- | --- |
| this repo | review §6–§7; status header | fill the gate-1 record; **PAUSED** | P | this pass |
| this repo | `docs/specs/unified-design-guide.md` | the **16 changes** (review §5.3) **+ the 17th**: §8 citations + header `Companion docs` (cite `MODEL-CATALOG-001`, the proposal/review, the package, the parked rows) | P | gate-2 SpecWriter unit **U-CAT-1** |
| this repo | `docs/decisions.md` ACTIVE | paste **`MODEL-CATALOG-001`** (review §4.1); **replace** `D4-CARVEOUT-SCOPE` (`:28`) with review §4.2 | P | U-CAT-1 |
| this repo | `docs/decisions.md` §SPECULATIVE / IN GATE | listing for `CENTRALIZED-MODEL-CATALOG-PROPOSAL-001` (in gate) | P | **now** (tracker gate) |
| this repo | `docs/pending.md` **S3** + DEFERRED **D18/D19** | S3 = the catalog proposal in gate + the 11 decisions + the D+ revisit condition; **D18** `MODEL-CATALOG-HOST-LEVEL-RECORD` (F4), **D19** `MODEL-CATALOG-ALTERNATE-STORE` (ALT) parked there (C-8: `decisions.md:56` says parked/speculative items live in `pending.md`) | P | **now** |
| this repo | `docs/defects.md` | **GAP-37** (Electron: no generic credential door / no shared vault root / no lock on `seal` / no DNS pin), **GAP-38** (Node: no vault-backed `secretResolver` composition / no ownership rule / no lock), **GAP-39** (Astrographer packaged name = `provident-electron`, a migration) — a new heading (GAP-36 sits inside the GAP-33..34 heading) | P | GAP-39 **now** (live hazard); GAP-37/38 on landing (U-CAT-1) |
| this repo | `docs/HANDOFF.md` **Round 10** | owners `../Provident-Electron` ×2, `../Provident-Node`, `../Astrographer`, `../Runestone` | P | U-CAT-1 |
| this repo | `docs/next-steps.md` | **Pass 19s** pass record (19r is the last) + §OPEN rows for the new deferred units | P | **now** + U-CAT-1 |
| this repo | `docs/architecture-overview.md` | **§4 component-registry row** for `@auspicion/provident-model-catalog` + **§6.6** pointer | P | U-CAT-1 (C-7) |
| this repo | `docs/integration-matrix.md` §5 | shared-module note (the matrix is per-app; a module is not an app); cite `UDG-L17` rather than re-enumerating the carve-out (`:207-211` is already stale vs `:237`) | P | U-CAT-1 |
| this repo | `docs/specs/runestone.md` | **LANDED 2026-12-28** — `RUNESTONE-001` (U9): the catalog read + the alias-naming clause; **unblocks `CAT-A-R1a`** | P | spec unit **U9** — DONE |
| this repo | the two research notes (`per-host-credential-store.md:121`; `model-catalog-as-a-shared-module.md:164, 206, 218-230`) | two dated corrections: the Node settings surface is **operator-origin**; Node is **no longer blocked on F-24** (GAP-36 closed) | P | U-CAT-1 (C-6) |
| this repo | `docs/specs/centralized-model-catalog-proposal.md` | mark **`RESHAPED by review §5`** — its §2.2 Q-1 row and §3.1 still say "per host" (C-10) | P | U-CAT-1 |
| **new repo** `@auspicion/provident-model-catalog` | **M1** | package skeleton; **two per-host manifest emitters** (Node needs `schemaVersion`/`contractVersion`/closed `eventSubscriptions`); capability sets; build-time inclusion into each app's `modulesDir` | **C** | spec → red → green |
| new repo | **M2** | schema + validation + canonical-JSON digest + alias grammar + no-secret/no-endpoint sweeps + embedding-role refusal | **C** | " |
| new repo | **M3** | `ctx.storage('catalog')` layout (`catalog.json` + `approval.json`); 4-state approval machine; digest binding; removed-id marking (atomicity free) | **C** | " |
| new repo | **M4** | bus emitter `module:model-catalog.projection` (`quiet:true`); `publicTools` read alias; settings sections for both hosts | **C** | " |
| `../Provident-Electron` | **F-E1a** (GAP-37) | `sealCredential`/`clearCredential`/`credentialSealed` beside `setProviderSecret`; panel section; `credential-alias-invalid`; audit acts; alias-map file; **+ the DNS-pin decision (C-2)** | **C** | full cycle + a 0.7.x publish |
| `../Provident-Electron` | **F-E1b** (GAP-37) | `--provident-shared-root`; force the passphrase arm; **lock + generation CAS + `vault-conflict`**; boot-env opt-in | **C** | full cycle + a publish |
| `../Provident-Node` | **F-N1** (GAP-38) | `secretResolver` composition in `compose.ts`; the `host:operator/*` ownership rule (bounded R-5); shared root + key file; operator-origin panel; **+ lock/generation (C-4)** | **C** | full cycle + a 0.1.2 publish |
| `../Runestone` | **A-R1** (split **A-R1a/A-R1b**) | read the projection; map `vault:mp-*` to catalog aliases; **replace the secret-returning credential door with the host-injected-header seam**; R1 tier mapping; bump `foundation.hostRange` `^0.5.0` (118 files) | **C** | full cycle; **gated on U9**; post-freeze delta + `docs-lint --freeze` + regenerate 115 docs |
| `../Emerald` | **A-E1** | read the projection; add the per-tool override to its operator settings record | **C** | **blocked on U4 + E2 + GAP-28 + a `>=0.7.0` bump (C-5)** |
| `../Astrographer` | **GAP-39 migration** | package-name rename + `userData` migration (vault, operator record, services, profile, content store) + packaging identity | **C** | after the rename |
| `../Gnosis` | — | **no change** (env Ollama provider only; embeddings out of the catalog) | — | — |
| `../Zodiac` | — | no change (`zodiac_enrich` lands in U6) | — | — |
| `../Astral`, `../Firmament`, `../Augur`, `../Solomon-Protocol` | — | none (EXEMPT) | — | — |
| both hosts | **F4 `hostConfig`**, **ALT** | deferred, unfunded | C | not funded |

### 6.2 Ceremony & unit table

> **Note (2026-12-28):** the landed contract says **2 dismissals + 1 dismissal-with-rationale** (guide §6.3.1: CPC-22, CMC-27 → GAP-39, the store-outage reason); any '4 dismissals' wording below is pre-ruling.

**12 units: 2 prose (this repo) + 10 code (5 repos + 1 new) + 2 deferred.** **U-CAT-1** — gate 2
only (SpecWriter → read-only reviewer loop to EMPTY → doc-review → tracker gate; no red/green/
adversarial/blind-greens/live/trio — this repo has no source). **U9** — prose spec unit (a
precondition to A-R1). **M1–M4** and **F-E1a/b, F-N1, A-R1(a/b), A-E1, GAP-39** — full cycle in
their repos (each foundation unit adds a publish; Runestone adds a post-freeze delta + generated-
doc regeneration; Emerald runs its generators on a copied tree — GAP-32). **New-repo order is
serial: M1 → M2 → M3 → M4**; everything else is gated on U-CAT-1.

**Property-register obligation at gate 2.** The candidate pool is **67** (27 CMC + 22 CPC + 18 M);
after §5.6's merge rules and the dismissals the spec carries **≈27 new rows (UDR-38..UDR-64)**,
**4 dismissals** (CPC-22 signed bundle + cached quotes; CMC-27 packaged-name collision → GAP-39;
the `ModelTierUnavailable` store-outage reason; the DNS-pin clause if F-E1a does not add a pin),
**2 clause amendments to existing rows** (UDR-28/UDG-M4 opt-in gate; UDR-14/UDG-M5 single name),
and **1 "unchanged by the catalog" note** (UDR-13/29/30). Every catalog-package row is
`intent/parked` today (`home = @auspicion/provident-model-catalog`); foundation rows
`intent/parked`; M-14/M-15 deferred-with-ALT. Gate-8's mapping check stays vacuous until the units
land (the `home` column carries it).

### 6.3 Cost / risk

- **Sizes:** U-CAT-1 ≈ 1 full prose pass; **M1 large-ish** (no published-module precedent —
  `provident-build-modules` is a per-app build; `app.modules.json` refuses a `modulesDir` outside
  the app root, so every consuming app's build invokes the emitter into its own `dist/modules`);
  M2 small; M3 medium; M4 medium-large (two host-shaped settings sections); **F-E1a medium-large +
  a decision** (DNS pin); F-E1b medium (lock module + CAS + flag + passphrase forcing); F-N1
  medium (+lock); **A-R1 the largest app unit** (5 code/test files + 7 strata contract files + 118-
  file pin sweep + 115 generated docs); A-E1 medium **after E2** (unbounded today); GAP-39 medium
  (rename + migration, 102 src / 206 test files); F4 large (deferred); ALT large (deferred).
- **The D+ fallback, priced honestly:** funds **U-CAT-1, M1–M4, F-E1a** (rooted at the app's own
  userData — Electron has **no** generic credential door at all), the read halves of A-E1/A-R1 and
  U9; **drops** F-E1b, F-N1's sharing, the alias map's cross-app meaning, **and can drop the
  host-injected-header change** (each app keeps its own credential door → A-R1 collapses to read
  the projection + name the alias) — **≈ one third of the v1 bill**. "The catalog is fundable
  alone; 'once per host' is not."
- **What slips if it slips:** M1–M4 → nothing else can start; F-E1a/b → the ask halves
  ("configure once" becomes "catalog + alias names once, secret per app"); the post-foundation
  publish → consuming apps can't adopt the shared vault; A-R1 → no consumer with a provider
  registry; U9 → A-R1 not delegable; GAP-39 → Astrographer stays blocked and two apps keep sharing
  one userData dir; **the DNS pin unruled → the adversarial pass breaks a documented invariant
  (GW-PBT-R5/R6)**.

### 6.4 Tracker updates required in this pass / on landing

**Now (before the pause):** `docs/pending.md` **S3** (the catalog proposal in gate; validity ✓ ∥
critique ✓ → architecture ✓ PROCEED-WITH-RESHAPES → change analysis ✓; PAUSED; the 11 user
decisions; the D+ revisit condition) + **D18/D19** parked (F4, ALT); `docs/decisions.md`
§SPECULATIVE / IN GATE listing for `CENTRALIZED-MODEL-CATALOG-PROPOSAL-001`; `docs/next-steps.md`
**Pass 19s** record; **GAP-39 now** (Astrographer's name — a live collision hazard, independent of
the go-ahead).

**On landing (inside U-CAT-1):** `MODEL-CATALOG-001` ACTIVE + the `D4-CARVEOUT-SCOPE` replacement
row; S3 → LANDED (+ D18/D19); **GAP-37/38** (+ GAP-39 if not filed) + HANDOFF **Round 10**;
`architecture-overview.md` §4 row + §6.6; `integration-matrix.md` §5 note; the guide's 16+1 edits;
the two research-note corrections; the proposal's `RESHAPED` note; the pass record. `decisions.md:28`'s
closing "Everything else is MCP-exposed" is **replaced** — every spec quoting it must be corrected
in the same pass. **No GAP-33/34/35/36 is closed by this** (GAP-36 closed 2026-12-28; GAP-33 is
the same repo as GAP-37 — sequencing only; GAP-34's E3 remains separate from A-E1).

### 6.5 Landing order

```
[this pass] review §6/§7 + pending S3 (+D18/D19) + decisions in-gate listing + next-steps 19s + GAP-39
   │
   ▼  ⏸ PAUSE — user go-ahead + the 11 decisions (+ C-2 DNS pin, C-5 A-E1 scope, C-9 unit ids)
U-CAT-1  guide 16+1 · MODEL-CATALOG-001 · carve-out row · S3/D18/D19 · GAP-37/38/39 · Round 10
         · overview §4+§6.6 · matrix §5 · 2 note corrections · proposal RESHAPED note
   │
   ├── CATALOG FIRST (no foundation change; 0.7.0 already published)
   │      M1 → M2 → M3 → M4 ──┬──► U9 runestone.md ──► A-R1a (read + alias/tier)
   │                          └──► U4 emerald.md ──► E2 (settings+record) ──► A-E1
   │      ( U5/U6/U7/U8 gain the catalog-read clause — MAY read, absence degrades )
   │
   ├── VAULT SECOND (reopens a foundation corpus on both hosts)
   │      F-E1a ──► F-E1b ──► publish 0.7.x ──┐
   │      F-N1   ───────────► publish 0.1.2 ──┴──► A-R1b (credential seam) ──► A-E1 bump
   │
   ├── INDEPENDENT:  GAP-39 Astrographer rename+migration ──► U2 ──► U5 ──► A1
   └── NOT FUNDED:   F4 hostConfig · ALT alternate store
```

Critical path: **U-CAT-1 → M1 → M4 → U9 → A-R1a → (F-E1a → F-E1b)**. Parallel after U-CAT-1:
M1..M4 ∥ F-E1a ∥ F-N1 ∥ GAP-39 ∥ U9. **Split A-R1** (A-R1a mapping; A-R1b credential seam) so the
frozen-corpus delta stays reviewable.

### 6.6 Residual risk

1. **No id collisions:** new rule ids **UDG-M12/M13/M14** and **UDG-L18** are free; register rows
   start at **UDR-38**; the guide's §4 preamble forbids renumbering — nothing needs it.
2. **Unit-id collision in §1.3 (C-9):** the guide already owns R1 (Runestone tier mapping), E1–E4
   (Emerald), A1 (Astrographer), F1/F2 — re-prefix the new unit ids (`CAT-`).
3. **Copy identity (three copies):** `UDG-L17` §4.2.8 items 1–3, `decisions.md:28`, review §4.2 —
   the guide's §1.2 rule: the contract governs and the row is corrected in the same pass;
   `integration-matrix.md:207-211` is a stale third enumeration — cite `UDG-L17`.
4. **§5 matrix wording (C-11):** item 16's "each AI-bearing app unit's column adds 'reads the
   catalog …'" reads as a MUST for all seven AMEND apps, contradicting M-11/CR-20 → word **"MAY
   read; absence degrades; Runestone is the first consumer"**.
5. **§7.2 F2 re-scope is load-bearing:** v1 needs **no** F2 (bus read); F2's remaining half is
   **F4**, named and deferred.
6. **Deferred U2–U9 that must now also read the catalog:** U4, U5, U6 (spec-level), **U7**
   (Familiar — the middleman's `tierDefault: fast` now comes from `tierDefaults.fast`), U8, U9;
   plus a clause in **UDG-C9** naming the middleman a gated catalog reader that degrades per
   UDG-C12. U2 (R17 resync) and U3 (gnosis.md) unaffected.
7. **External corpus state:** 0.7.0 published; Runestone's `^0.5.0` pin (118 files) — A-R1 now
   bundles three corpus changes; Emerald's `^0.6.0` + frozen corpus + D16's id D-33 shared with the
   guide's rename; Astrographer's stale spec (R17 → U2 → U5) + its packaged name (GAP-39). The
   catalog is a **third claimant** on each frozen corpus's delta budget.
8. **`UDG-M7`'s DNS-pin citation becomes false** for a host-injected credential on Electron (C-2) —
   add the pin to F-E1a or reword `UDG-M7`/M-08 in the same pass.
9. **The decision row's "16 changes"** must match the final edit count (17 with §8).
10. **The proposal stays live and says "per host"** (C-10) — a `RESHAPED` note is required.

**Carried items settled here:** Electron has **no DNS pin** (price +1 F-E1a item or an invariant
weakening — recommend the pin); `ctx.storage` **is** atomic (M3 −1 item); `safeStorage` cross-app
still unverified (the design never depends on it); Node's adapter **has no lock** (F-N1 inherits
lock/CAS); Emerald's `^0.6.0` bus subscription unverified (it must bump anyway); a published module
package's artifact path into `<appRoot>/dist/modules` is unexplored (absorbed in M1's bootstrap).

---

## 7. Consolidated verdict, MUST-reshapes, and merged candidate-property set

### 7.1 Gate status (2026-12-28)

| Step | Result | Where |
| --- | --- | --- |
| Intake research | ✓ — three notes + OS-vault addendum | `docs/research/2026-12-28-*` |
| Validity review | ✓ — **PROCEED-WITH-RESHAPES**; L0V-01..14 | §3 |
| Critique review | ✓ — CR-01..26 | §4 |
| Architecture review | ✓ — **PROCEED-WITH-RESHAPES**; R1..R18; §4 decision row + carve-out draft; landing set + unit table | §5 |
| Change analysis | ✓ — **PROCEED-WITH-RESHAPES**; the 12-unit table; four price corrections | §6 |
| **Pause for go-ahead** | ⏸ PAUSED → **GO-AHEAD GIVEN (§7.7, 2026-12-28)** | this section |

### 7.2 Consolidated verdict

**PROCEED-WITH-RESHAPES.** The design is sound in principle — the catalog module's doors exist on
both hosts (Node's `D-11` closed GAP-36; the module bus is module-to-module on published
`provident-electron@0.7.0`), A-narrow fits the foundation's `Vault` port on Node and needs
F-E1a/F-E1b on Electron, and the amendments preserve D1–D4 and the guide's foundation-registry
rejection. It does **not** work as written: the sharing unit, the Electron read door, the key
namespace, and the alternate store's credential/user-scope are all unresolved or contradictory as
originally proposed; the architecture review resolves them by (a) re-pricing Q-1 to per-app with
the deferred host-level record F4, (b) splitting the document so the endpoint allowlist stays per
app on a bus read, (c) one alias grammar + one key spelling per host + an operator alias map, and
(d) **deferring the alternate store** to its own decision row. Seven further reshapes come from the
change analysis.

### 7.3 MUST-reshapes before gate 2 lands

Beyond the architecture review's R1..R18 (§5.2):

| # | Reshape |
| --- | --- |
| C-2 | **Rule the DNS pin**: add it to F-E1a (recommended) or reword `UDG-M7`/M-08/CPC-19 as a recorded exemption — Electron's service door has no pin today. |
| C-5 | **Re-scope A-E1** onto E2 + U4 + GAP-28 + a `>=0.7.0` bump (Emerald has no settings record for the override to live in). |
| C-9 | **Re-prefix the new unit ids** (`CAT-`) so §1.3 stays one table. |
| C-8 | **Fix the parked-decision destination** — `pending.md` **D18/D19** (leave `decisions.md:56` intact). |
| C-7 | **Add the two missing landing items** — the `architecture-overview.md` §4 registry row and the guide's §8 citations + header. |
| C-6 + C-10 | **Correct the two research notes** and mark the proposal **`RESHAPED`**. |
| C-11 | **Word the matrix column "MAY read; absence degrades"** and split **A-R1** (A-R1a/A-R1b). |

### 7.4 Candidate-property set (merged)

> **Note (2026-12-28):** the landed counts are **2 dismissals + 1 dismissal-with-rationale** and **64 register rows (UDR-01..UDR-64)** with four `tierDefaults` keys — see the guide §6.4 and `docs/decisions.md` `MODEL-CATALOG-001`.

The pool is **67 candidates**: CMC-01..27 (15 proposal + 12 validity additions), CPC-01..22, M-01..18
(architecture additions / re-statements), with the merge rules CMC-02 → M-01/M-02; CMC-06 retagged
IM → M-03; CMC-12 → M-05; CMC-14 → M-14/M-15; **CPC-22 dismissed** (signed bundle, cached quotes);
the `ModelTierUnavailable` store-outage reason dismissed-with-rationale (anti-oracle); **CMC-27**
→ GAP-39 handoff. Gate 2 carries **≈27 new rows (UDR-38..UDR-64)**, 4 dismissals, 2 clause
amendments (UDR-28, UDR-14) and 1 unchanged note (UDR-13/29/30); every candidate maps one-to-one or
is dismissed-with-rationale (GW-PBT-R1/R2/R12).

### 7.5 Landing summary

- **Now (this pass, before the pause):** review §6/§7 written; `docs/pending.md` **S3** +
  **D18/D19**; `docs/decisions.md` §SPECULATIVE / IN GATE listing for the proposal; `docs/next-steps.md`
  **Pass 19s**; **GAP-39 filed** (Astrographer's packaged name — a live collision hazard).
- **On go-ahead (gate 2):** **U-CAT-1** — one prose unit: the guide's 16+1 edits, `MODEL-CATALOG-001`,
  the `D4-CARVEOUT-SCOPE` replacement row, S3 → LANDED, GAP-37/38/39, HANDOFF Round 10,
  `architecture-overview.md` §4 row + §6.6 pointer, `integration-matrix.md` §5 note, the two
  research-note corrections, the proposal `RESHAPED` note.
- **Deferred (owed, not started):** M1–M4 (new repo `@auspicion/provident-model-catalog`), F-E1a/F-E1b
  (Electron), F-N1 (Node), A-R1a/A-R1b (Runestone), A-E1 (Emerald), GAP-39 (Astrographer), U9
  (`runestone.md` prose), plus **F4** (`hostConfig`) and **ALT** (alternate store) — unfunded.
  **D+ fallback** (catalog only, per-app credentials, Q-2 deferred): ≈ one third of the v1 bill.

### 7.6 User decisions required before go-ahead (the 11 from §5.7 + the two review-level items)

1. **Sharing-unit re-pricing (Q-1)** — accept "authored once, imported/approved per app on each
   host" **or** fund **F4 `hostConfig`** as a v1 blocker.
2. **`ultra` leaves `tierDefaults`** — confirm (UDG-M10's "promotion is never automatic").
3. **Item-3 narrowing** — allowed content (incl. alias names) out of the carve-out, MCP-readable
   read-only; the bundle / alias map / seal state / vault config / override in it.
4. **Alternate store deferred out of v1** — confirm (own decision row `MODEL-CATALOG-ALTERNATE-STORE`).
5. **Passphrase source** — operator entry per launch by default, boot-env behind an explicit opt-in;
   accept the stated residual risk.
6. **Alias grammar + the two host spellings** — confirm; Runestone's `vault:*` aliases become an
   app-side mapping.
7. **Host-injected-header resolving shape** — confirm (a Runestone contract change).
8. **Operator-only override in v1** — confirm.
9. **Fund the foundation work** (F-E1a/b, F-N1) and the new package repo home.
10. **GAP-37/38/39 + Round 10**; GAP-39's Astrographer rename as a precondition (not a v1 blocker).
11. **First consuming app** — Runestone (pin bump first), Emerald second.
12. **C-2 — the DNS pin** (add to F-E1a or reword the invariant).
13. **C-5 — A-E1 scope** (blocked on E2; accept the deferral) and **C-9 — the unit-id re-prefix**.

---

### 7.7 Answers to the §7.6 decisions (user, 2026-12-28) — **GO-AHEAD GIVEN**

| # | Decision | Answer |
| --- | --- | --- |
| 1 | Sharing-unit re-pricing (Q-1) | **Per recommendation** — per-app import/approval; F4 `hostConfig` named and deferred (D18). |
| **2** | `ultra` in `tierDefaults` | **Clarified (verbatim):** *"'never automatic' for Ultra means that there should not be tools that default to running on the Ultra tier, not that it shouldn't be supplied."* → **the catalog MAY supply `ultra`** (a `tierDefaults.ultra` model mapping used by promotions); the invariant is **no tool may default to `ultra`** — a tool's `tierDefault` cannot be `ultra`, and a per-tool default override naming an `ultra` model refuses `tier-not-permitted` (or records a promotion); `ultra` is reached only by a **recorded per-call promotion** (UDG-M10 unchanged). |
| 3 | Item-3 narrowing | **Per recommendation** — `CatalogAllowed` out of the carve-out (MCP-readable read-only, never writable); `CatalogEndpoints`, the bundle, the alias map, seal state, vault config and the override stay in it. |
| **4** | Alternate store deferral | **Per recommendation** (deferred out of v1; `MODEL-CATALOG-ALTERNATE-STORE`, D19), **with a clarification (verbatim):** *"the external store would be an accepted parity break between node/electron versions - mostly applicable for the Node side."* → when funded, the alternate store is a **Node-side feature** (an accepted Node/Electron parity break — Electron keeps the local passphrase file; no Electron adapter seam is required). |
| 5 | Passphrase source | **Per recommendation** — operator entry per launch by default; boot-env behind an explicit opt-in; residual risk accepted. |
| **6** | Alias grammar + host spellings | **Per recommendation** (the alias grammar + per-host spellings stand), **and the divergence was checked as a possible parity violation → it is one → filed as `docs/defects.md` GAP-40** (the vault key/ref addressing grammar differs between Provident-Node and Provident-Electron; owner `../Provident-Node`, twin `../Provident-Electron`). The alias map is the interim. |
| 7 | Host-injected-header resolving | **Per recommendation** — the host resolves at egress; no module holds a value; Runestone's contract changes (A-R1b). |
| 8 | Operator-only override | **Per recommendation** — operator-owned, per-app, GUI-only, never MCP; no user-facing override in v1. |
| 9 | Fund the foundation work + new package repo | **Per recommendation** — F-E1a/F-E1b, F-N1, the new `@auspicion/provident-model-catalog` repo (with CAT- prefixed unit ids per 13). |
| 10 | GAP-37/38/39 + Round 10; GAP-39 as a precondition | **Per recommendation** — GAP-39 filed now (2026-12-28); GAP-37/38 and Round 10 on landing; Astrographer's rename a precondition, not a v1 blocker. (GAP-40 also joins Round 10.) |
| 11 | First consuming app | **Per recommendation** — Runestone first (pin bump), Emerald second. |
| 12 | C-2 DNS pin | **Per recommendation** — add the pin to F-E1a. |
| 13 | C-5 A-E1 scope; C-9 unit-id re-prefix | **Per recommendation** — A-E1 blocked on E2; unit ids re-prefixed (`CAT-`). |

**GO-AHEAD GIVEN (2026-12-28). Gate 2 is open: the single prose unit `U-CAT-1`.**

**The gate-2 unit must also fold the two clarifications:** (2) `tierDefaults` keeps `ultra`; the invariant moves to *"no tool defaults to `ultra`"* (candidate **M-04 restated**); (4) the alternate store is a **Node-side accepted parity break** when funded (recorded in the D19 parking row and the deferred-unit note).

---

### 7.8 Gate-2 reviewer loop record — pass 1 (2026-12-28) — 5 MINOR, fixed

`role_l1_examiner` (read-only) reviewed the landed `U-CAT-1`: **no BLOCKER, no STRUCTURAL**; five MINOR, all fixed by the supervisor in the same pass:

| ID | Sev | Finding | Fix applied |
| --- | --- | --- | --- |
| G2C-1 | MINOR | UDG-M13's preamble said all four write-time bounds refuse `ValidationError {field:'tierDefaultOverride'}`, while (iii)/(iv) name `ModelTierUnavailable {reason:'tier-not-permitted'}` and `UnknownField` | the parenthetical scoped: (i)/(ii) refuse `ValidationError`; (iii)/(iv) refuse as named in their clause |
| G2C-2 | MINOR | this review's status line still said "gate 2 opened — U-CAT-1 in progress" | status line + closing line updated to **GATE 2 LANDED** |
| G2C-3 | MINOR | guide §7.2 called the F4 record a "shared config record" — a §1.1 banned noun | reworded to "a generic host-level shared **catalog** record" |
| G2C-4 | MINOR | guide §7.3's sequencing sentence omitted the `CAT-` prefix | `CAT-M1..M4`, `CAT-F-E1a/CAT-F-E1b/CAT-F-N1` |
| G2C-5 | MINOR | guide §5 shared-module note said "Every AI-bearing app **below** MAY read" after the matrix rows | "above in the matrix" |

Then **gate 8 (documentation review)**: PASS-WITH-FIXES; its doc-hygiene findings F1–F8 were fixed in the same follow-up pass (this review's §5 sub-numbering, the superseded-draft annotations, the §7.1 PAUSED row, the stray status line, this record, the `service-lifecycle.ts` path, the two residual `:26` locators, the §6.3.1 wording). The gate-8 record is `archive/reviews/2026-12-28-centralized-model-catalog-doc-review.md`.

---

*End of gate-1 review — GO-AHEAD GIVEN 2026-12-28. Gate 2 landed: `U-CAT-1` (2026-12-28); the gate-2 reviewer loop and the gate-8 doc review are complete (§7.8); `docs/pending.md` S3 LANDED; `docs/next-steps.md` Pass 19u.*
