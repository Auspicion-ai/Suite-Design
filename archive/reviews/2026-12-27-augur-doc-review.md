# Augur — Documentation-vs-Implementation Review (2026-12-27)

- **Type:** read-only documentation review; no source, spec, or tracker file was
  modified (static analysis only — no cargo/node execution, no network).
- **Subject:** `/media/ryanr/Shared Files/Projects/Augur` (crate `augur-service`
  0.1.0 + `modules/` Node cores + `strata/` design corpus).
- **Sandbox note:** the requested output path
  (`Augur/archive/reviews/2026-12-27-doc-review.md`) was **denied** (write policy
  = Auspicion Suite workspace only). This record lives in the workspace copy;
  the supervisor should relocate it.

## 1. Doc coverage map (76 markdown files)

Top level
- `README.md` (68 l.) — **contract/summary**; claims Waves 1–4 done, 89 default /
  93 kafka Rust tests, 47 Node tests. **Matches code** (verified counts below);
  only drift: "live external broker test gated by AUGUR_KAFKA_BROKERS" is a
  test that silently returns when the env var is unset (`tests/kafka_tdd.rs:105`).
- `AGENTS.md` — **process** (strata design-corpus rules: no code in design phase,
  freeze gates, docs-generate/docs-lint). Not contradicted, but see §5: the
  suite-level trackers it implies (`docs/next-steps.md|pending|decisions|defects|HANDOFF`)
  do not exist in this repo.

`docs/specs/` (7)
- `augur.md` — **contract**, DRAFT Rev 4 (2026-12-23), 987 l. §4.1–§4.6, §6
  refusals, §7.5 Wave-4 alignment. Content **matches code** (12 MCP tools, 30
  admin ops, refusal vocabulary); status header stale ("DRAFT", "Component
  (PLANNED)", framework refs at Electron 0.5.0 / Node 0.1.0).
- `augur-console.md` — **contract**, DRAFT Rev 2. §4.4/§7.4.1 align with
  `mcp-tools.json` (12 tools) and `modules/augur-console`; header stale.
- `augur-implementation-plan.md` — **plan** ("PLANNING — no code"), §6 rewritten
  to "implemented 2026-12-24". Two stale counts (§6: runtime 12, Kafka 4).
- `augur-mcp-surface-proposal.md` — **plan/proposal**, RESOLVED. Consistent
  (tool naming, groups, polling).
- `augur-reconciliation-review.md` — **review log** (F-1…F-11). Conclusions
  **still hold**; see §4.
- `fr-provident-node-event-bus-parity.md` — **foundation FR**, "RESOLVED /
  LANDED". Claim **verified in the sibling repo** (§4).
- `fr-provident-mcp-streamed-notifications.md` — **foundation FR**, "RESOLVED /
  LANDED". Claim **verified** (§4).

`docs/context/suite-design/` (7, imported snapshots) — **stale vs build**:
`architecture-overview.md:142` and `integration-matrix.md:48` still list Augur
and Augur Console as PLANNED; `defects.md` keeps GAP-10/GAP-11 OPEN and states
`RESOLVED … (none yet.)` (l. 268–270); `decisions.md:49` (AUGUR-MCP-SURFACE)
pins a **10-tool** census; `next-steps.md:18–25` records only the 2026-12-23
design pass (no implementation row); `pending.md` #2/#14 correctly RESOLVED;
`HANDOFF.md` Round 6/7 correctly states the ruling but not the landing.

`docs/context/dependent-specs/` (5) — horoscope, familiar, zodiac, astrographer,
emerald. **Match** the reconciled vocabulary (`broker-unavailable`, `eventId`,
bridge namespace, `augur.md` §4.2.4 idempotency); no retired tokens
(`augur_subscribe`, `BROKER_UNAVAILABLE`, `spec_version`) remain — F-11 fixed.

`docs/context/framework/` (6) — Provident-Electron/Node reference snapshots.
**Stale**: Electron `0.5.0` and Node `0.1.0` era; `../Provident-Electron/package.json`
is at `0.7.0`. README labels them "reference only", so low severity.

`modules/host-packages/README.md` — **summary**; claims 12 tools, five panes,
deterministic builders. **Matches** `modules/host-packages/build.mjs` output set
and `host-package.test.mjs`.

`strata/` (1 + 8 L1 + 8 reviews + 24 L2/L3 + 7 generated = 48)
- `strata/README.md`, `L1/{decisions,implementation-plan,module-map,e2e-test-plan,attack-surface-analysis,oracle-and-exceptions,L3-authoring-guide,wave-4-translation-plan}.md`
  — L1 corpus. **All carry "FROZEN CANDIDATE (2026-12-23) … design phase; no
  production code"** status headers contradicted by `src/` + `tests/` +
  `modules/`. Content otherwise current (30 ops, 12 tools, canonical refs).
- `L1/reviews/` (8) — action-record, adversarial-review-01/02,
  wave-4-adversarial-review-01, wave1-test-traceability, implementation-review-01,
  delegation-map, session-handoff-2026-12-25. The **session handoff is the only
  accurate status artifact in the repo** (89/93/47, residuals 1–6). action-record
  retains historical "77 / 81 tests" with no supersession note.
- `L2/<component>/{interface,detailed-plan,integration-cases}.md` +
  `L3/{design,unit-tests,attack-surface}.md` × 4 components = 24 — every file's
  header says **"design phase; no production code" / "no tests implemented"**;
  all 24 are contradicted. Content (30 ops, 12 tools, D-16/D-17, Kafka, D-13)
  matches the implementation and canonical JSON.
- `canonical/generated/` (7) — generator output; **consistent** with the 7
  canonical JSON sources (checked `admin-api.md` 30 rows, `refusals.md`,
  `channel-vectors` algorithm).

**Verdict:** the contract layer (`docs/specs/`, canonical JSON, generated views)
is accurate; the **status layer** (24 L2/L3 + 8 L1 headers, both suite trackers,
2 spec headers, 2 decision rows) is stale by 4 days of implementation.

## 2. Implementation surface

Rust (single package, **not** a Cargo workspace — no `[workspace]` in `Cargo.toml`)
- Targets: `lib augur_service` (`src/lib.rs`), `bin augur-service` (`src/main.rs`).
- Features: `kafka = ["dep:rdkafka"]` only. Deps: serde(+derive), serde_json,
  optional `rdkafka 0.40` (`cmake-build`). **No dev-dependencies, no benches.**
- **6 source files, 6 test files, 12 `.rs` total.** `src/lib.rs` 6817 lines
  (service state machine, 30 dispatch ops, channel codec, principal derivation);
  `src/transport.rs` 361 lines (HTTP); `src/mapping.rs`, `src/adapters.rs`
  (Memory/HTTP), `src/kafka_adapter.rs` (feature-gated), `src/main.rs` 294 lines
  (env config, signal handling, runtime scheduler loop).
- Public API: **102 `pub` declarations** (`channel::{encode_segment,derive_app,
  derive_host,derive_connector,validate,to_kafka_topic}`, `Principal`+7 ctors,
  `derive_principal`, `Outcome`, `Service` (~31 methods incl. `dispatch`,
  `dispatch_transport`, `begin/finish_outbound_delivery`, `begin/finish_inbound_poll`,
  `runtime_tick`, `save_state/load_state`, `resolve_credential`, `validate_listen`),
  `StateLock`, `OutsideBrokerAdapter` (7 methods), `OutboundJob/Tick`,
  `InboundPoll/Tick`, `AuthConfig`, `AdminServer`, `MappingError`,
  `OutsideMessage/MappedInbound/MappedOutbound`, `MemoryAdapter`, `HttpJsonAdapter`,
  `KafkaAdapter`, `kafka_client_settings`).
- Tests: **94 `#[test]` attributes** = 89 default (service 60, mapping 8,
  persistence 4, runtime 13, transport 4) and 93 with `--features kafka`
  (kafka_tdd 5, minus 1 `#[cfg(not(feature = "kafka"))]` runtime test at
  `tests/runtime_tdd.rs:669`). README's 89/93 are correct.
- Node (`modules/`, outside the Rust crate but shipped): 5 module dirs (bridge,
  translation, console, host-harness, host-packages) with 6 source `.mjs`
  (`bridge-core`, `translation-core` + `adapters`, `console-core`, `harness`,
  `build.mjs`), 5 test files, and 6 generated artifacts under
  `host-packages/{electron,src}`; **47 `test()` cases** (bridge 10, translation
  11, console 11, harness 9, packaging 6).

## 3. Drift findings

### 3.1 Shipped capabilities with no documented contract (8)
| Module → behavior (evidence) | Owning doc | State |
| --- | --- | --- |
| `src/transport.rs:201,212–213,236–259` — HTTP binding: `POST /v1/admin/<op>`, Host pinned to `127.0.0.1|localhost|::1:<port>`, Origin equality, Bearer-only auth, 405/413/400/404 shapes, `X-Provident-Correlation-Id`, `{request, correlationId}` envelope | `docs/specs/augur.md` §4.5 / `admin-api.json` `transport` | **absent** (no doc mentions `/v1/admin`; grep over all 76 md files) |
| `src/main.rs:57–211` — 18-variable operator config contract (`AUGUR_OPERATOR_TOKEN` required, `AUGUR_LISTEN`, `AUGUR_STATE_PATH`, `AUGUR_RUNTIME_INTERVAL_MS`, `AUGUR_CHECKPOINT_MS`, `AUGUR_AGENT_*` ×4, `AUGUR_BRIDGE_*` ×6, `AUGUR_CONNECTOR_*` ×3, grants JSON), duplicate-token startup refusal | deployment/operator doc | **absent** (only incidental mentions in `L1/reviews/action-record.md:108`, `implementation-review-01.md:79`) |
| `src/main.rs:14–28,286–293` — SIGINT/SIGTERM graceful stop + final state save | same | **absent** |
| `src/main.rs:275–284` — checkpoint policy (save when work processed or every `AUGUR_CHECKPOINT_MS`, default 30 s) | same | **absent** |
| `src/lib.rs:958–1024` — vault file naming `<state>.vault.json`, 0600, FNV-1a pair digest (non-cryptographic), `.lock` PID + `/proc/<pid>` stale-break | `augur.md` §7.5 (says "checksum", not algorithm/naming/lock protocol) | **stale/partial** |
| `src/lib.rs:1092–1104,1224–1240,1570` + `OutboundTick/InboundTick` — test/ops seams (`set_fault`, `advance_ms`, `set_limit`, `register_adapter`, `state_snapshot`, `runtime_tick`), fault names (`delivery.write`, `store.read/append`, `queue.full`, `channel.timeout`, `request.body`, `response.body`) | `docs/specs/augur-implementation-plan.md` §9 (generic only) | **draft/partial** |
| `src/lib.rs:286–456` — `derive_principal` capability scopes (`augur-console-gui`, `augur-console-mcp`, `bridge`, `connector`) and exact claim keys (`appTrust/appSignature/suiteSigned/grants[].actions ⊂ {publish,subscribe,read,replay}`) | `admin-api.json:668–694` states the rule, not the keys | **partial** (inference: implementers read code) |
| Cursor wire formats `offset:<n>` (list ops, `lib.rs:1045`) vs `seq`-based (`cursor_str`, `lib.rs:2924`) | `admin-api.json` says "authoritative next cursor" | **absent** (format unspecified) |

Correctly documented elsewhere (spot-checked, no finding): channel escape
algorithm + reserved segments (`channel-vectors.json` == `lib.rs:11–125`),
12 MCP tools / groups (`mcp-tools.json` == `augur.md` §4.5.1 == console module),
30 admin ops (`admin-api.json` == `dispatch_inner` arms), refusal census
(`refusals.json` ⊇ emitted strings), limits keys.

### 3.2 Documented claims the code contradicts (20)
1. `docs/context/suite-design/architecture-overview.md:142` — Augur "(planned)/PLANNED".
2. `docs/context/suite-design/integration-matrix.md:48` — Augur PLANNED.
3. `docs/context/suite-design/defects.md` GAP-10 OPEN.
4. `docs/context/suite-design/defects.md` GAP-11 OPEN.
5. `docs/context/suite-design/defects.md:268–270` — "RESOLVED … (none yet.)".
6. `docs/context/suite-design/decisions.md:49` — AUGUR-MCP-SURFACE 10-tool census
   (4 read + 6 augur); actual 12 (5 + 7, incl. dead-letter tools).
7. `docs/context/suite-design/next-steps.md:24` — same 10-tool census.
8. `strata/L1/decisions.md:221–229` — D-16 "in-process Tokio tasks"; code has no
   tokio (std thread scheduler, `src/main.rs:221–285`), no supersession row.
9. `docs/specs/augur-implementation-plan.md:290` — runtime "12" (actual 13).
10. `…:291` — "Kafka feature tests (4)" (actual 5).
11. `strata/L1/wave-4-translation-plan.md:7` — `mapping_tdd.rs` "7 tests" (actual 8).
12. `…` — `runtime_tdd.rs` "12 tests" (actual 13).
13. `…` — "4 Kafka tests" (actual 5).
14. `…` — host harness "8 tests" (actual 9).
15. `docs/specs/augur.md:4,7,42` — "DRAFT Rev 4", "Component (PLANNED)",
    "Augur is a PLANNED component" (Waves 1–4 implemented).
16. `docs/specs/augur-console.md:9` — DRAFT Rev 2 (console core + host packages shipped).
17. `strata/L1/{implementation-plan,module-map,decisions,oracle-and-exceptions,
    e2e-test-plan,attack-surface-analysis,L3-authoring-guide}.md` status
    "FROZEN CANDIDATE … design phase; no production code" (8 files).
18. `strata/L2/**/{interface,detailed-plan,integration-cases}.md` and
    `L3/{design,unit-tests,attack-surface}.md` — "no production code" / "no tests
    implemented" (24 files).
19. `strata/L1/reviews/action-record.md:211,234` — "Default 77 Rust tests; 81 with
    …" (historical, no supersession marker).
20. `docs/context/framework/*` — Electron 0.5.0 / Node 0.1.0 baselines (siblings at
    0.7.0; `/mcp/stream` + `provident.stream` absent from every snapshot).

Not contradicted (checked and true): README 89/93/47; session-handoff counts;
`mcp-tools.json` census; `admin-api.json` 30 ops; `channel-vectors.json`
algorithm; `limits.json` values used by `limit_service`; §7.5 Wave-4 narrative;
dependent specs' refusal vocabulary.

## 4. Scope-change trace

Tooling limitation (stated, not inferred): **no shell tool in this session**, so
`git log --oneline --name-status` could not be run. Scope was reconstructed from
documented commit tables (`strata/L1/reviews/session-handoff-2026-12-25.md:73–82`,
`implementation-review-01.md`) and file inventory; commit-level attribution is
therefore **inference** except where a doc names the commit.

Declared (2026-12-23): contract-only — `augur.md` Rev 4 says "no code" in its
producers (`augur-reconciliation-review.md:333`, `augur-mcp-surface-proposal.md:6`,
`augur-implementation-plan.md:4`), and every L2/L3 doc says design phase.
Delivered (2026-12-24/25): Rust service + HTTP transport + connectors/adapters +
persistence/vault/lock + D-13 subscriber authorization + 3 Node module cores +
live host harness + host packaging; 89/93 Rust and 47 Node tests.

Scope changes with **no decision record / spec update / tracker row**:
- **Implementation phase itself** (design-freeze gate skipped): no suite tracker
  or `strata/L1/decisions.md` row records "implementation started", no DONE row
  in `docs/context/suite-design/next-steps.md`. The only record is a handoff file.
- **D-16 runtime deviation** (Tokio → std thread + detached I/O): recorded only as
  "residual 4" in a review file, not as a decision amendment.
- **Admin ops 27 → 30** (`subscriber_requests.*`): fixed in docs by WR-17
  (`wave-4-adversarial-review-01.md:31`) — this one **is** traced.
- **MCP census 10 → 12** (dead-letter tools): docs updated
  (`adversarial-review-02.md:25` DR-10) but the **decision row and next-steps
  census were not** — half-traced.
- **Dead-letter, credentials, exposure, drafts surfaces** were not in the original
  Wave-1 plan; they are in `admin-api.json` + §7.5 but have no decision row of
  their own (D-12/D-13/D-14/D-02 partially cover them).

**Were the three priority documents honoured?**
- `augur-reconciliation-review.md` — **Honoured on the design side.** F-1…F-11
  dispositions are visible in the shipped code and vocabulary: envelope
  `schemaVersion/eventId/timestamp/source/channel/type/correlationId` (F-1),
  deterministic 3-segment Kafka-safe channel + `malformed-channel` (F-2/R4),
  no host injection port; bridge-namespace inbound model (F-3/R2), service-owned
  durability + bridge outbox (F-4), lowercase-kebab refusals with no-throw/no-mutation
  (F-5), `augur.*` under `module:augur-console.<tool>` plus retained
  `provident.broker.journal` (F-6), service-owned connectors/credentials (F-7),
  bridge module contract in `modules/augur-bridge` (F-8), verified-source +
  fail-closed auth (F-9), dependent-spec vocabulary (F-11). **Its own header's
  promise ("findings disposed into augur.md Rev 4") still holds.** Two residues:
  its F-6 disposition says the operation set is "provisional" while 12 tools are
  now frozen in canonical JSON, and the review is dated 2026-12-23 yet predates
  every line of code — no reconciliation review has been run *after* the
  implementation (this document is the first).
- `fr-provident-node-event-bus-parity.md` — **Honoured, verified in the sibling
  repo, silently in this repo.** `../Provident-Node/src/host/module-channel/event-bus.ts:61,638`
  now matches subscriptions across modules (`matchesSubscription(entry.pattern, …,
  entry.moduleName)` over all entries), i.e. the requested Electron pattern; the
  Node contract move is recorded in `strata/L2/module-channel/interface.md`.
  The Augur-side trackers (defects GAP-10, HANDOFF Round 6, `augur.md` §7.4 R3/R6
  "handed off") were **never flipped to LANDED**.
- `fr-provident-mcp-streamed-notifications.md` — **Honoured in both hosts.**
  `../Provident-Node/docs/guides/mcp-streams.md` documents `provident.stream`
  (`status/subscribe/unsubscribe`), `GET /mcp/stream`, bounded non-authoritative
  hints with cursor, `push:false`/`use:"poll"` no-silent-downgrade, and states
  "Provident-Electron 0.6.0 ships the corresponding contract" — Electron is now
  0.7.0 (`package.json:3`). Again: no tracker flip (GAP-11 OPEN).

## 5. Missing governance artifacts

| Artifact | State | Consequence |
| --- | --- | --- |
| `docs/specs/augur.md` contract | exists — **stale header** (DRAFT/PLANNED, framework 0.5.0/0.1.0); body current | consumers cannot tell the contract is frozen against shipped code |
| `docs/specs/augur-console.md` contract | exists — **stale header** (DRAFT Rev 2) | same |
| `docs/next-steps.md` | **absent** (only `docs/context/suite-design/next-steps.md`, stale, no impl row) | no work queue; handoff file is the de-facto queue |
| `docs/decisions.md` | **absent** (repo-local equivalent `strata/L1/decisions.md`, stale on D-16) | D-16 contradiction has nowhere to be recorded |
| `docs/pending.md` | **absent** (imported snapshot only; #2/#14 resolved) | open residuals 1–6 live only in a dated handoff |
| `docs/defects.md` | **absent** (imported snapshot; GAP-10/11 stale) | two resolved foundation gaps read as open |
| `docs/HANDOFF.md` | **absent** (only `strata/L1/reviews/session-handoff-2026-12-25.md`) | handoff is not at the path AGENTS.md process expects; no new one since 12-25 |
| `docs/specs/<unit>-greens.md` | **absent** (no `*-greens.md` anywhere) | blind-greens gate has no artifact; test claims rest on TDD files only |
| Property/invariant register | **absent** (no `§6` property table, no IM/SM/TP rows in either spec) | GW-PBT-R2/R7 mapping cannot be verified; adversarial coverage is prose only |
| `docs/specs/*-review.md` post-implementation | **absent** (only the pre-code 2026-12-23 review) | this pass is the first post-code reconciliation |

## 6. Top 5 risks

1. **High — Governance split-brain: the repo's status layer contradicts its own
   build.** `docs/context/suite-design/defects.md` (GAP-10/11 OPEN; "RESOLVED …
   (none yet.)"), `architecture-overview.md:142`, `integration-matrix.md:48`,
   `next-steps.md:18–25` + 24 L2/L3 + 8 L1 status headers all describe a
   design-phase, PLANNED, foundation-blocked Augur; the code is 136 tests and two
   landed FRs. *Smallest corrective action:* one tracker pass — flip GAP-10/11 to
   RESOLVED with the FR evidence, move Augur/Augur Console rows to IN DEVELOPMENT,
   add one DONE row "Augur Waves 1–4 (2026-12-24/25)".
2. **High — D-16 has no supersession record.** `strata/L1/decisions.md:221–229`
   rules "in-process Tokio tasks"; `Cargo.toml` has no tokio, `src/main.rs:221–285`
   uses a std thread + detached I/O. Only a handoff residual mentions it, so a
   future agent will "restore D-16 compliance" by rewriting a working scheduler.
   *Smallest action:* append an AMENDED/SUPERSEDED row for D-16 naming the thread
   scheduler and its harness tests.
3. **High — Undocumented operating contract for the shipped binary.** Route
   `/v1/admin/<op>`, Host/Origin pinning, Bearer provisioning, 18 `AUGUR_*`
   variables, checkpoint cadence, SIGTERM flush, vault naming/lock protocol, fault
   seams: none of it is in any spec (grep-verified). *Smallest action:* one new
   `docs/specs/augur-service-operations.md` (or `augur.md` §4.7) capturing
   `transport.rs:201–259` and `main.rs:55–211`.
4. **Medium — Census drift will keep regenerating wrong tests.** Two decision/
   queue rows pin a 10-tool MCP census (actual 12) and four active docs carry
   wrong test counts (runtime 12/13, Kafka 4/5, mapping 7/8, harness 8/9).
   *Smallest action:* fix `decisions.md:49`, `next-steps.md:24`,
   `augur-implementation-plan.md:290–291`, `wave-4-translation-plan.md:7`.
5. **Medium — No greens/property artifacts, so test claims are unauditable.**
   No `*-greens.md`, no property register, and the one "gated" live-broker test
   passes vacuously when `AUGUR_KAFKA_BROKERS` is unset (`tests/kafka_tdd.rs:105`),
   so "93 with kafka" overstates coverage by one silent pass. *Smallest action:*
   mark that test `#[ignore]`-with-reason (or assert-skip) and add a
   `docs/specs/augur-greens.md` listing the 89/93/47 scenario sets.

Minor observations (source, not docs): `derive_principal` sets `suite_signed`
only for `scope == "bridge"` in all four branches, so the console-MCP/connector
arms can never be suite-signed (`src/lib.rs:359,395,422,446`); `channel::validate`
has an unreachable third branch (`src/lib.rs:110–118`); `limits.json:40`
`adminApiTimeoutMs` is declared but never referenced in `src/` (documented as a
residual in the 2026-12-25 handoff).
