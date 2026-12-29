# Cross-project documentation-vs-implementation drift review — 2026-12-27

**Trigger.** Architect: "several of the new projects have had implementation go
significantly past the existing draft docs and has had scope changes during
process — review." Run immediately after a full `git pull` of every
Auspicion-ai org repo and the Provident/Preempt families.

**Method.** Nine independent read-only reviewers, one per project, each
static-analysis only (no build / typecheck / test run / install / network).
Each reconciled that project's own documentation against its own source tree,
inventoried undocumented shipped capability, listed contradicted doc claims,
traced scope changes against the decision record, and scored the top five
risks. This file is the synthesis; per-project records are cited at the foot.

**Coverage.** Astral, Astrographer, Augur, Emerald, Firmament, Gnosis,
Provident-Node, Runestone, Zodiac. Not reviewed this pass: Provident-Electron,
Provident-Storeroom, Preempt-Providence, relate, Horoscope, Solomon-Protocol.

---

## 1. Verdicts at a glance

| Project | Doc-vs-code verdict | Undocumented shipped capability | Contradicted doc claims | Scope changes recorded / unrecorded |
| --- | --- | --- | --- | --- |
| Provident-Node | Contracts current, **every status/provenance layer stale** | 4 details uncollated (0 capability areas) | 9 | 44 / 3 (npm rename, TLS-ACME-OIDC transition, corpus freeze) |
| Astral | Trackers present, **stale as a set**; no property register | 7 of 10 inventoried units | 15 | 7 / 3 (+1 partial) |
| Firmament | **Two normative contracts; the designated one is a stale DRAFT** | 12 clusters (169 src files) | 22 | 3 / 6 |
| Augur | Contract layer accurate, **status layer pre-code** | 8 | 20 | 4 / 2 |
| Zodiac | 1 stale status doc + **the only `docs/specs/` file describes an unimplemented product** | 6 (1 complete gap: `src/shared/`) | 9 | 5 / 2 (+1 partial) |
| Gnosis | Structurally rich, **canonically stale** (`gnosis.md` DRAFT 2026-09-08) | 8 families absent from the canonical contract | — (4-way divergence from Zodiac's pins) | most recorded / citation rot |
| Emerald | **No `docs/` tree at all**; `strata/` is the de-facto corpus | 6 | 12 | 2 / 4 |
| Runestone | Contract corpus current; **governance shell absent** | 5 | 8 | most recorded (D-29…D-41) / 3 |
| Astrographer | **Doc-ahead by accumulation, not invention** — two products in one docs tree | 1 large cluster (the whole `app/` product) | counted as 229 mis-targeted contracts | ~11 / 3 |

## 2. The seven cross-cutting patterns (the actual answer)

**P1 — "plan-only" status headers survive the implementation.** The dominant
failure is not missing documents but documents that still assert no code
exists. Provident-Node carries 67 "PLAN ONLY" status headers over 464 source
files; Firmament's `strata/` says "PLAN ONLY" over 169; Zodiac's
`contracts.json` says `P1.status = "in-design"` over 278; Augur has 33 corpus
status headers describing a pre-code broker; Gnosis's canonical `gnosis.md`
still reads `DRAFT … 2026-09-08 … no code, no tests`; Firmament's
`docs/specs/firmament.md` says "documentation deliverable only — no code, no
tests" over its live service. A fresh agent reading the designated contract
concludes nothing is built.

**P2 — a second governance corpus was invented per project, and the mandated
one was left behind.** Eight of nine projects grew a `strata/` corpus that
holds the real, current contract (`strata/L2/**`), while `docs/specs/` holds
either a stale draft (Firmament, Gnosis), one file about an *unimplemented*
product (Zodiac's `docs/specs/zodiac.md` describes the P3 RAG engine and
nothing about the shipped server), or nothing at all (Emerald, Runestone).
The `docs/` tree is stale in the direction that matters and the `strata/` tree
is unreachable from the entry points (README, AGENTS.md, the trackers).

**P3 — the trackers are outside every deterministic gate, so "0 lint errors"
proves self-consistency, not truth.** Firmament's `docs-lint.mjs` scans only
`strata/L1|L2`; Zodiac's generator stamps the stale `contracts.json` status
into every generated doc and then lints it clean; Provident-Node's census lint
is blind to `docs/guides/**` and to whether cited paths exist at all. Every
project's lint green therefore coexists with the drift above.

**P4 — the verification layers the process mandates are near-universally
absent.** Property/invariant register: zero in Zodiac (repo-wide, 0 matches),
zero in Firmament, zero in Astral, zero in Augur, absent in Provident-Node's
docs. `*-greens.md`: none for Firmament's nine units, none for Augur, none for
Astral's A–N. Consequence per the suite's own process: gates 1, 2, 5 and 11 are
unevidenced for most of the shipped code, so every "unit matches contract"
statement is self-attested.

**P5 — DONE rows and test counts are stale by 3–15 % and mutually
inconsistent.** Emerald documents 636 cases against 783 actual; Firmament's
`next-steps` says 357 where two other docs and the tree say 359; Astral records
Unit K as 754/764/781 simultaneously against 752 statically counted; Gnosis
claims 1,692 passes against 1,667 test fns; Astrographer documents 4,628–4,988
suite readings against 3,567 static sites; Runestone's "2 cases" is a copy-paste
of a 3-case table. Every one of these is cheap to fix and each one is a claim
that cannot be re-verified by the reader.

**P6 — the cross-project pins are one-directional and already diverged.**
- Astral's Unit N pin is **partial**: 128 of 129 numeric limits match and all
  18 adopted exports exist, but `contentStore.quotaPolicy` is missing from
  Astral's pin, the consumer package name is `provident-webhost` not
  `provident-node`, the pin records commit `decd1f5` against an actual `main`
  of `9e4ef63`, imports target `dist/*.js` against a `*.mjs` release layout, and
  `provident-ssr` is pinned at `^0.2.1` against an actual `^0.8.1`.
- `resolvePublicHostConfig` exists in **three incompatible shapes**: Astral's
  `src/server/hosts.ts` (throws), Provident-Node's `public-host.ts` (returns an
  Outcome), and Astral's own L3 design page. No decision row names the
  authoritative one.
- Zodiac's `docs/gnosis-required-contract.md` diverges from Gnosis in **four
  ways, all in one direction** (it calls landed export/settings/import routes
  unimplemented or unproposed, keeps the retired store-global ontology
  assumption, and omits `export_too_large` / `413 payload_too_large`).
- Provident-Node's own pinned packaging contradicts the published artifact
  (`@modelcontextprotocol/sdk` and `provident-storeroom-js-wasm` documented
  against actual `provident-ssr` + `provident-storeroom`; TypeScript `^5.5.0`
  documented against actual `^7.1.2`; `AGPL-3.0` documented against actual
  `AGPL-3.0-only`).

**P7 — this suite repo does not know Provident-Node exists.** The foundation
project (464–722 source files, published 0.1.0, consumed by Astral, Firmament,
Zodiac, Augur) has **zero** mentions in `docs/architecture-overview.md` or
`docs/integration-matrix.md`, while 11 registry rows still describe shipped
projects as `PLANNED`. Both files also carry the literal path typo
`/media/ryanr/Shared Files1/Projects/`. The suite-level registry is therefore
a decade-stale map of a suite it is supposed to coordinate.

## 3. Remediation queue, smallest action first

**Suite repo (owned here, can be done now):**
1. Add the Provident-Node row to `architecture-overview.md` §4 and
   `integration-matrix.md`; re-grade the 11 `PLANNED` rows against the evidence
   in this review; fix `Shared Files1` → `Shared Files`.
2. Adopt the rule that a project's *contract home* is declared once and that
   `docs/specs/<unit>/contract.md` is it — the `strata/` corpora are then
   either declared authoritative or archived, never both.

**Per project (handoff; each tool's own repo owns the fix):**
3. **Provident-Node** — flip the corpus status headers and the package-pin
   block; it is the highest-leverage single edit because four consumers read
   these pins.
4. **Astral** — restate the green baseline as "green only after
   `npm run sync:provident-node`" (the adoption layer is currently unloadable
   on a clean checkout); re-record the pin to `9e4ef63`; land one decision row
   naming the authoritative `resolvePublicHostConfig` shape.
5. **Firmament** — header-only amendment of `docs/specs/firmament.md`
   (status ACTIVE/IMPLEMENTED + one authority sentence pointing at
   `strata/L2/**`), then the missing register and `*-greens.md`.
6. **Zodiac** — 4 lines in README pointing at `strata/`; repair
   `zodiac.md:22`; flip `contracts.json:15` and regenerate; give `src/shared/`
   (the 9th component) an L2/L3 and a registry row.
7. **Gnosis** — status line + a 12-row index in `gnosis.md` for the 8 families
   it omits; repair the ≥15 citations to the deliberately-deleted conformance
   tests; answer Zodiac's four divergences with one outbound HANDOFF row.
8. **Augur** — one tracker pass flipping GAP-10/11 and the registry rows;
   resolve D-16 (Tokio) with a supersession row or a code change; write the
   operating contract for the shipped binary (routes, auth, 18 `AUGUR_*` env
   keys, checkpoint, vault).
9. **Emerald** — create the `docs/` governance shell (7 artifacts) and one
   contract per shipped unit; move root `HANDOFF.md` to `docs/HANDOFF.md`.
10. **Runestone** — commit the e2e/greens artifact the docs eight times admit
    is missing; reconcile the `src/test-harness/**` relocation against
    `module-map.md`.
11. **Astrographer** — one `DECIDED:` row marking the modular split as *the*
    product and `SUPERSEDED:` on the B-program/`strata` corpus; a two-line
    generation banner in `docs/specs/module-feature-list.md`; the
    "57 declared / 39 shipped checks" count line.

## 4. Records

Landed in this repo (the reviewers' own project paths were outside their
sandbox; three wrote here directly, six returned inline and survive only as the
digests summarised above):

- `archive/reviews/2026-12-27-provident-node-doc-review.md`
- `archive/reviews/2026-12-27-augur-doc-review.md`
- `archive/reviews/2026-12-27-runestone-doc-review.md`

Inline-only (re-run a reviewer scoped to the project path to persist):
Emerald, Zodiac, Firmament, Astral, Astrographer, Gnosis.

## 5. Evidence limits

Every reviewer was held to static analysis, so: no suite was executed, no
build was run, and four reviewers had no shell and could not walk `git log` —
their scope traces are reconstructed from documented commit tables and are
labelled inference in their records. Gnosis's pull moved three months of work
in one fast-forward over a squashed local history, so per-unit attribution
there exists only in the pulled documents. Nothing in this review asserts what
a test suite would report; every "green" and every count is a static count.
