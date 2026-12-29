# Astral — Feature-Minimal Design (Business Webhost)

- **Status:** DESIGN — feature-minimal Astral business webhost, 2026-08-31. Refines `docs/specs/astral.md`.
- **Tool lifecycle:** PLANNED (see `docs/architecture-overview.md` §4.3, `docs/integration-matrix.md` §3.1).
- **Companion docs:** `docs/specs/astral.md` (the full per-component contract this design refines); `docs/architecture-overview.md` (component registry §4, layering §5, cross-cutting principles §6, integration summary §7); `docs/integration-matrix.md` (directed edges §3.2, interconnection design §4, MCP-GUI parity §5, flow examples §6); `docs/decisions.md` (ACTIVE decisions, esp. D1–D4, D2-CLARIFICATION, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE, MCP-SURFACE-DEFERRED).
- **Format:** compile-horizon-review (status / what the proposal asks / feasibility verdict / minimal feature set / behavior contract / integration contract / fail-states / gaps + costs-benefits). This is a documentation deliverable only — no code, no tests.

---

## 1. Status

**DESIGN — feature-minimal Astral business webhost, 2026-08-31.**

This document is the **feature-minimal design pass** of Astral, establishing it
as a **basic webhost for business online presence**. It refines the full
per-component contract in `docs/specs/astral.md` (the baseline) by narrowing the
minimal scope, re-targeting the public-serving path to **direct VPS /
internet-visible hosting + DNS addressing + TLS-at-host**, and explicitly
deferring the interconnection edges that are not required for the minimal
business-site function.

The proposal passed the three-agent gate with **PROCEED-WITH-RESHAPES** (the
validity review returned NOT VALID as stated; the critique + architecture review
produced a coherent resolution). The user approved the reshapes with a key
deployment clarification that overrides reshapes #2/#3: **the minimal design
pass targets a VPS or otherwise directly internet-visible host with DNS
addressing and TLS terminating at Astral itself.** The Firmament bridge becomes
an **optional, deferred mechanism** (for NAT/intranet scenarios where a tunnel is
needed), NOT the primary public-serving path in the minimal pass.

The MCP surface (`docs/pending.md` #2) remains **PROVISIONAL** per decision
MCP-SURFACE-DEFERRED; the provisional pins in this contract (§5.9) govern until
Astral's implementation pass finalizes them.

---

## 2. What the proposal asks

**Purpose (product identity, reshape #1).** Astral keeps its wiki role and adds
a **public-serving mode of the same hosted-unit mechanism**. Astral's purpose is
**"a webhost for hosted units, serving internal (wiki) and public (business-site)
audiences."** This does NOT re-scope Astral's purpose; it extends the existing
hosted-unit mechanism (§5.1) to serve a public audience. The same unit model,
state machine, and push ingestion serve both audiences.

**Scope.** The minimal pass establishes a basic webhost for business online
presence:
- Host **hosted units** (Provident graphs + metadata) and serve them publicly.
- Provide a **management surface** (list/get/publish/unpublish/delete/update-metadata).
- Provide a **thin in-app Provident-graph editor** as the authoring path (reshape #4).
- Provide a **static-asset store** (images/CSS/JS) under each unit's slug (reshape #6).
- Provide a **site-level home + navigation** over PUBLISHED units (reshape #7).
- Serve over **direct VPS / internet-visible hosting + DNS addressing + TLS at
  the host** (user's deployment clarification, overriding reshapes #2/#3).
- Enforce **public-serving security** fail-states (XSS, SSRF, path-traversal) (reshape #8).
- Order units by **monotonic `revision`**, not wall-clock last-modified (reshape #9).

**Deployment target (user's clarification — authoritative).** The minimal pass
is intended for **VPS or otherwise directly internet-visible hosting and DNS
addressing**:
- Astral runs on a VPS (or directly internet-visible host) with a public IP.
- **DNS addressing** is the addressing model: custom domains map via DNS records
  (A/CNAME) directly to the VPS.
- **TLS terminates at Astral itself** (Let's Encrypt for public certs;
  self-signed for intranet).
- The **Firmament bridge becomes an OPTIONAL, DEFERRED mechanism** (for
  NAT/intranet scenarios where a tunnel is needed) — NOT the primary
  public-serving path in the minimal pass. The minimal pass's public path is
  direct VPS hosting + DNS + TLS-at-host.

**What this design does NOT cover.** Astral's own source, tests, or
implementation. The Firmament bridge's internal design (owned by Firmament's
contract) is referenced only at Astral's boundary. Emerald's and Astrographer's
push-side behavior is owned by their own contracts; this design pins Astral's
receive-side contract. Deferred features (§4, §8) are out of the minimal scope.

---

## 3. Feasibility verdict

**Verdict: FEASIBLE.**

The feature-minimal scope is architecturally well-scoped and consistent with the
ACTIVE decisions. The core is a straightforward extension of the existing
`docs/specs/astral.md` contract: the hosted-unit model (§5.1), the 4-state
machine (§5.1), and the `provident-graph/1` push ingestion (§5.2) are already
pinned and are retained unchanged. The VPS/DNS/TLS-at-host model is a standard
webhost deployment that requires no new architectural mechanism — it replaces the
Firmament bridge as the primary public-serving path, which is simpler and
removes the largest integration dependency from the minimal path.

**Feasibility conditions / risks:**
1. **Graph-push format is RESOLVED** (decision GRAPH-PUSH-FORMAT). `provident-graph/1`
   is the canonical contract with mandatory idempotency `(unitId, revision,
   contentHash)` and an honored `state` field (§5.2). The 4-state machine is
   retained because it implements this honored-`state` contract (reshape #5).
2. **Monotonic `revision` ordering (reshape #9).** The minimal pass replaces the
   wall-clock last-modified conflict check with a **monotonic `revision`** as the
   authoritative ordering key, fixing stale-push clock-skew (§5.2, §7.3). This is
   a refinement of the baseline's §6.3 stale-push fail-state.
3. **TLS-at-host.** Let's Encrypt (public) and self-signed (intranet) cert
   management is a **security-configuration feature** and is **GUI-only** per
   D4-CARVEOUT-SCOPE (§5.8, §5.9). Astral surfaces the active domain + TLS status
   **read-only** through both surfaces.
4. **In-app editor (reshape #4).** A thin in-app Provident-graph editor feeds the
   existing `astral_push_graph` ingestion. It is standalone (D2), reuses the
   pinned state machine + idempotency, and achieves D4 parity via the existing
   MCP tool (§5.5). No new architectural mechanism.
5. **Public-serving security.** XSS, SSRF, and path-traversal fail-states are
   enumerated (§7.4–§7.6). These are standard webhost hardening requirements and
   are feasible within the minimal scope.
6. **MCP surface is OPEN** (`docs/pending.md` #2). D4 requires parity, but the
   exact MCP tool set is not enumerated. This design enumerates a **PROVISIONAL**
   MCP surface (§5.9) to be reconciled when #2 resolves (decision
   MCP-SURFACE-DEFERRED).

**Conclusion.** Astral is feasible as a feature-minimal business webhost. The
VPS/DNS/TLS-at-host model and the in-app editor are both feasible within the
minimal scope. The one OPEN item (MCP surface) is a documentation/contract-
resolution task, not an architectural blocker; the PROVISIONAL MCP pins in §5.9
keep the TestWriter unblocked.

---

## 4. The minimal feature set

**MINIMAL** (in scope for the feature-minimal pass):

| Feature | Where pinned |
| --- | --- |
| Hosted-unit model (unit id, slug, metadata) | §5.1 |
| 4-state machine (DRAFT/PUBLISHED/UNPUBLISHED/DELETED) | §5.1 |
| Provident-graph push ingestion (`provident-graph/1`, idempotency `(unitId, revision, contentHash)`, honored `state`) | §5.2 |
| Monotonic `revision` ordering (authoritative, not wall-clock) | §5.2 |
| Management surface (list/get/publish/unpublish/delete/update-metadata) | §5.3 |
| Serving (`GET /<slug>`, 404 for non-PUBLISHED) | §5.4 |
| In-app Provident-graph editor (authoring path) | §5.5 |
| Static-asset store (images/CSS/JS under each unit's slug) | §5.6 |
| Site-level home + navigation over PUBLISHED units | §5.7 |
| Direct VPS hosting + DNS addressing + TLS-at-host | §5.8 |
| Public-serving security (XSS, SSRF, path-traversal) | §7.4–§7.6 |

**DEFERRED** (explicitly out of the minimal pass; see §8 for cost/benefit):

| Feature | Status |
| --- | --- |
| Firmament bridge (optional, NAT/intranet scenarios) | DEFERRED |
| SEO | DEFERRED |
| Contact-form handler | DEFERRED |
| Solomon (cross-instance search) | DEFERRED |
| Augur fan-out (event backbone) | DEFERRED |
| Firmament mirroring / offline-caching | DEFERRED |
| Theming | DEFERRED |
| Multi-site | DEFERRED |
| Analytics | DEFERRED |
| Blog/CMS | DEFERRED |

---

## 5. Behavior contract

This is the concrete minimal contract a TestWriter can derive states and
fail-states from. Section numbering is referenced throughout the rest of this
document. Where a behavior is unchanged from the baseline, it is marked
"(baseline §N)".

### 5.1 Hosted-unit model + 4-state machine

Astral is a **host** of hosted units. A **hosted unit** is a Provident graph
(rendered by Provident-SSR) plus its metadata. The same mechanism serves both
the internal (wiki) and public (business-site) audiences (reshape #1).

**Hosted-unit identity.** Each hosted unit has a stable **unit id** (a string,
unique within an Astral instance) and a **slug** (the URL path segment under
which it is served). The unit id is assigned by the pushing tool and is the
idempotency key for pushes (§5.2). The slug is either supplied by the pushing
tool or derived from the unit id. (baseline §4.1)

**Hosted-unit states.** A hosted unit is in exactly one of (baseline §4.1,
retained per reshape #5):
- **DRAFT** — received but not yet published; not served.
- **PUBLISHED** — served at its slug.
- **UNPUBLISHED** — previously published, now withdrawn; not served, but retained
  (re-publishable).
- **DELETED** — removed from the store; not recoverable through the normal
  surface.

The 4-state machine is **retained** because it implements the pinned
GRAPH-PUSH-FORMAT honored-`state` contract (§5.2).

**Hosted-unit metadata.** Each unit carries: unit id, slug, title, source tool
(which tool pushed it), push timestamp, **monotonic `revision`** (§5.2), current
state, and a content hash (for change detection and idempotency, §5.2).
(baseline §4.1, with `revision` replacing last-modified as the authoritative
ordering key per reshape #9)

### 5.2 Provident-graph push ingestion

Astral receives page/app pushes as **Provident graphs** from Astrographer (#2)
and Emerald (#4) (`docs/integration-matrix.md` §3.2). The graph-push format is
**RESOLVED** (decision GRAPH-PUSH-FORMAT): the push payload is a Provident graph
serialized as JSON, versioned by a **schema version** field. **Canonical schema
version: `provident-graph/1`**, with mandatory idempotency `(unitId, revision,
contentHash)` and an honored `state` field. (baseline §4.2)

**Push request contract (receive-side).** A push is a request carrying:
- the **schema version** (must equal the supported version, else §7.1);
- the **unit id** (idempotency key);
- the **Provident graph** payload;
- the **state** (the pushed state — `PUBLISHED` or `DRAFT`; honored on create,
  §5.2);
- the **content hash** (SHA-256 of the canonical serialized graph; used for
  idempotency and change detection);
- the **monotonic `revision`** (the authoritative ordering key, §5.2);
- optional **slug** and **title**;
- the **source tool** identifier.

**Idempotency requirement (canonical, decision GRAPH-PUSH-FORMAT).** A push is
**idempotent per unit id + content hash** (idempotency key `(unitId, revision,
contentHash)`): re-pushing the same unit id with the same content hash is a
no-op that returns success without changing state or timestamps; a push with a
different content hash **updates** the existing unit (replaces the graph, bumps
the revision). (baseline §4.2)

**Monotonic `revision` ordering (reshape #9).** The **monotonic `revision`** is
the **authoritative ordering key** for push conflict resolution — NOT the
wall-clock last-modified timestamp. This fixes stale-push clock-skew: a push
whose `revision` is **lower than or equal to** the stored unit's `revision` is
rejected as stale (§7.3). The `revision` is a monotonically increasing integer
assigned by the pushing tool; Astral does not trust wall-clock timestamps for
ordering. This refines the baseline's §6.3 stale-push fail-state (which used
last-modified).

**Push state transitions.**
- New unit id → unit created with the pushed **`state`** (a pushed `PUBLISHED`
  unit is created `PUBLISHED` — auto-publish; a pushed `DRAFT` unit is created
  `DRAFT`).
- Existing unit id, same content hash → no-op success (idempotent).
- Existing unit id, different content hash, higher `revision` → unit updated
  (graph replaced, revision bumped); state unchanged (a DRAFT stays DRAFT, a
  PUBLISHED stays PUBLISHED).
- Existing unit id, stale `revision` (≤ stored) → rejected (§7.3).

**Push authorization.** A push must be authenticated as coming from a known
suite tool. The exact credential mechanism is OPEN (see §5.9 carve-out); the
minimum requirement is that an unauthenticated push is rejected (§7.2).

### 5.3 Management surface

The management surface lists, inspects, and mutates hosted units. It is reachable
through both the GUI and MCP (D4) — see §5.9 for the MCP mapping. (baseline §4.3)

**Operations (each with a GUI and MCP form):**
- **List units** — return all hosted units with their metadata and state.
- **Get unit** — return a single unit's metadata and graph by unit id.
- **Publish unit** — transition a DRAFT or UNPUBLISHED unit to PUBLISHED (served
  at its slug). Publishing a PUBLISHED unit is a no-op success.
- **Unpublish unit** — transition a PUBLISHED unit to UNPUBLISHED (withdrawn
  from serving). Unpublishing a non-PUBLISHED unit is a no-op success.
- **Delete unit** — transition any unit to DELETED (removed from store).
  Deleting a DELETED unit is a no-op success.
- **Update metadata** — change a unit's slug/title (subject to slug-uniqueness,
  §7.5).

**State-transition validity.** The valid transitions are exactly:
DRAFT→PUBLISHED, DRAFT→DELETED, PUBLISHED→UNPUBLISHED, PUBLISHED→DELETED,
UNPUBLISHED→PUBLISHED, UNPUBLISHED→DELETED. Any other transition (e.g.
PUBLISHED→DRAFT) is invalid and rejected (§7.6). (baseline §4.3)

**Slug uniqueness (served/published surface).** Slug uniqueness is enforced
exactly where a unit enters the served/published surface: a PUBLISHED unit's slug
is always unique among all non-DELETED units, and a publish (including a push
that creates a unit in PUBLISHED state), a metadata slug update, or a
push-supplied slug change that would give a non-DELETED unit a slug already held
by another non-DELETED unit is rejected (§7.9). A DRAFT unit may hold a slug that
duplicates another non-DELETED unit's slug (it is never served), but such a DRAFT
may not be promoted to PUBLISHED nor renamed onto that occupied slug.
(baseline §4.3, scoped per §7.9 and `P-IM-004`)

### 5.4 Serving

A PUBLISHED unit is served over HTTP at `GET /<slug>`. A unit in any other state
returns a **page-not-found** response (§7.7). (baseline §4.1, §6.6)

Serving is **local-first** (D2): it requires no Firmament connection. In the
minimal pass, serving is the **public path** — the VPS serves PUBLISHED units
directly over the internet at the configured domain(s) (§5.8).

### 5.5 In-app Provident-graph editor (authoring path, reshape #4)

The minimal pass provides a **thin in-app Provident-graph editor** as the
authoring path. It is:
- **Standalone (D2):** it runs fully self-hosted with no cloud dependency.
- **Feeding the existing `astral_push_graph` ingestion:** the editor produces a
  Provident graph and pushes it through the same `provident-graph/1` ingestion
  (§5.2), reusing the pinned state machine and idempotency.
- **D4 parity via the existing MCP tool:** the editor's output is pushed through
  the existing `astral_push_graph` MCP tool (§5.9), so the authoring path is
  reachable through both the GUI (the editor) and MCP (the push tool). No new
  carve-out.

The editor is **thin**: it edits the Provident graph directly (not a full
WYSIWYG studio — that is Emerald's role, edge #4, §6.2). It is the minimal
in-app authoring surface for a business site.

### 5.6 Static-asset store (reshape #6)

Astral provides a **static-asset store** for images/CSS/JS, stored **under each
unit's slug**. Assets are served at `GET /<slug>/<asset-path>` for PUBLISHED
units. Asset upload/list are management operations (§5.9: `astral_upload_asset`,
`astral_list_assets`).

**Asset identity.** Each asset is identified by its unit's slug + a path within
that unit's asset namespace. Asset paths are validated against path-traversal
(§7.6).

**Serving rule.** Assets are served only for PUBLISHED units. A request for an
asset under a non-PUBLISHED unit's slug returns page-not-found (§7.7).

### 5.7 Site-level home + navigation (reshape #7)

Astral provides a **site-level home** and **navigation** over PUBLISHED units.
The home page lists the PUBLISHED units (their titles/slugs) and the navigation
links between them. This is the minimal business-site shell: a home + a nav over
the published content. Theming, multi-site, and blog/CMS are DEFERRED (§4, §8).

### 5.8 Direct VPS hosting + DNS addressing + TLS-at-host

The minimal pass's public-serving path is **direct VPS / internet-visible
hosting + DNS addressing + TLS at the host** (user's deployment clarification,
overriding reshapes #2/#3).

- **Hosting.** Astral runs on a VPS (or directly internet-visible host) with a
  public IP.
- **DNS addressing.** Custom domains map via DNS records (A/CNAME) directly to
  the VPS. DNS is the addressing model; no tunnel is required.
- **TLS-at-host.** TLS terminates at Astral itself: **Let's Encrypt** for public
  certs; **self-signed** for intranet.
- **Custom-domain config + TLS cert management are security-configuration
  features** and are **GUI-only** per D4-CARVEOUT-SCOPE (§5.9 carve-out). They
  have **no MCP tool**.
- **Read-only status.** Astral surfaces the **active domain** and **TLS status**
  **read-only** through both surfaces (§5.9: `astral_get_public_status`).

**Firmament bridge is DEFERRED.** The Firmament bridge is an **optional, deferred
mechanism** for NAT/intranet scenarios where a tunnel is needed — NOT the primary
public-serving path in the minimal pass. The minimal pass's public path is direct
VPS hosting + DNS + TLS-at-host. The bridge's contract (baseline §4.4) is
retained in the baseline but is out of the minimal scope; `astral_configure_bridge`
is a GUI-only carve-out (§5.9) that is DEFERRED.

### 5.9 MCP surface (D4)

D4 requires MCP-GUI parity for every non-security feature. The exact MCP surface
is OPEN (`docs/pending.md` #2) and stays **PROVISIONAL** (decision
MCP-SURFACE-DEFERRED). **PROVISIONAL MCP surface** for the minimal pass:

| MCP tool | Signature (provisional) | Maps to | Carve-out |
| --- | --- | --- | --- |
| `astral_list_units` | `() → Unit[]` | List units (§5.3) | — |
| `astral_get_unit` | `(unit_id: string) → Unit` | Get unit (§5.3) | — |
| `astral_publish_unit` | `(unit_id: string) → Unit` | Publish unit (§5.3) | — |
| `astral_unpublish_unit` | `(unit_id: string) → Unit` | Unpublish unit (§5.3) | — |
| `astral_delete_unit` | `(unit_id: string) → Unit` | Delete unit (§5.3) | — |
| `astral_update_metadata` | `(unit_id: string, slug?: string, title?: string) → Unit` | Update metadata (§5.3) | — |
| `astral_push_graph` | `(schema_version, unit_id, graph, revision, slug?, title?, source_tool) → Unit` | Push ingestion (§5.2) | — |
| `astral_upload_asset` | `(unit_id: string, asset_path: string, content) → Asset` | Static-asset store (§5.6) | — |
| `astral_list_assets` | `(unit_id: string) → Asset[]` | Static-asset store (§5.6) | — |
| `astral_set_site_config` | `(config) → SiteConfig` | Site-level home/nav (§5.7) | — |
| `astral_get_site_config` | `() → SiteConfig` | Site-level home/nav (§5.7) | — |
| `astral_edit_graph` | `(unit_id: string, graph) → Unit` | In-app editor (§5.5) | — |
| `astral_get_public_status` | `() → PublicStatus` | Active domain + TLS status, read-only (§5.8) | — |

**Security-configuration carve-out (RESOLVED — decision D4-CARVEOUT-SCOPE).**
The following are **GUI-only** and have **no MCP tool**:
- `astral_set_custom_domain` — custom-domain config (§5.8).
- `astral_configure_tls` — TLS cert management (Let's Encrypt / self-signed) (§5.8).
- `astral_configure_bridge` — Firmament bridge config (DEFERRED, §5.8).

These are security-configuration features per D4-CARVEOUT-SCOPE (TLS/secret
management + per-tool additions). An MCP call attempting to reach them fails
with a "not available via MCP" error (§7.8).

**Parity rule.** Every non-security feature in §5.1–§5.8 has a GUI form and an
MCP form. A feature reachable through only one surface is a D4 violation and a
review finding (`docs/integration-matrix.md` §5). (baseline §4.5)

### 5.10 Property register

This subsection is a **NEW enumerable property register** (decision D-GP-PBT-1),
appended to the §5 behavior block. It enumerates properties the implementation
must always hold, kept **disjoint from** the F- fail-states in §7 (7.1–7.14) and
from the §6 integration contract. Each row is a typed property: **IM** =
invariant, **SM** = legal state-machine transition, **TP** = deterministic
within-window temporal. Rows marked `deterministic-checkable` are run by the PBT
generator layer; rows marked `intent/parked` are cataloged intent only and are
**not** generated against. Every provenance reference resolves to a numbered
§5.x / §7.x subsection above; none points outside this document.

> **Re-derivation note (2026-09-09):** Row `P-IM-004` below was **re-derived**
> through the guarded over-strong valve (decision D-GP-PBT-4). Its original
> always-true prose ("no two non-DELETED units share a slug") was **over-strong**
> relative to the operative contract: §7.9 scopes slug-uniqueness enforcement to
> publish / metadata-slug-change, and the implemented store
> (`src/domain/store.ts`) permits **DRAFT** units to hold a duplicate slug (a
> DRAFT-create performs no slug-availability check). The row is re-scoped to the
> served/published-surface invariant (see row text) and §5.3's absolute sentence
> was reconciled to match §7.9, resolving the §5.3-vs-§7.9 tension. No other row
> is changed; `P-IM-004` remains `deterministic-checkable`.
>
> **Re-derivation note (2026-09-09):** Row `P-IM-005` below was **re-derived**
> through the guarded over-strong valve (decision D-GP-PBT-4) in the same
> audit pass. Its original always-true prose ("a request for a DRAFT,
> UNPUBLISHED, or DELETED unit's slug — or an absent slug — returns a
> page-not-found response") was **over-strong** relative to the operative
> contract: per the re-derived `P-IM-004`, a DRAFT unit may hold a slug that
> duplicates a PUBLISHED unit's slug, and the implemented store's `serve()`
> (`src/domain/store.ts`) returns the PUBLISHED holder's content for that
> shared slug — so a slug can *be* a DRAFT unit's slug *and* still return
> content, literally violating the unconditional DRAFT-slug-404 clause. The
> row is re-scoped to the served-surface invariant — a slug returns content
> **if and only if a PUBLISHED unit holds it**, and 404 only for a slug whose
> **only** holders are non-PUBLISHED or for an absent slug — exactly matching
> §§5.4 and 7.7 and reconciling with `P-IM-004`'s DRAFT-coexistence allowance.
> This is a genuine spec-writer re-derivation (preserving M4), not a
> unilateral dismissal. No other row is changed; `P-IM-005` remains
> `deterministic-checkable`.

| Stable ID | Class | Always-true prose | Violation-attempt hint | Status |
| --- | --- | --- | --- | --- |
| `P-IM-001` | IM | Re-pushing an existing unit id with the same `contentHash` returns a no-op success (`outcome = 'noop'`): it does not change the stored unit's state, graph, `contentHash`, slug, title, or push timestamp, and may only advance the stored revision to a higher value (§5.2). | Push the same `unitId`+`contentHash` again with an equal revision and observe a changed state, graph, `contentHash`, slug, title, or `pushedAt`; or observe an `outcome` other than `noop`. | deterministic-checkable |
| `P-IM-002` | IM | A hosted unit's stored revision is monotonically non-decreasing over every accepted operation: an accepted push whose revision is ≤ the stored revision either leaves it unchanged (same `contentHash`) or is rejected (different `contentHash`), and no accepted push or management operation ever lowers it (§5.2, §7.3). | A sequence of accepted pushes/operations after which a unit's stored revision is lower than a previously observed value; or an accepted content-changing push with a revision ≤ the stored revision. | deterministic-checkable |
| `P-IM-003` | IM | A hosted unit is in exactly one of the four states DRAFT, PUBLISHED, UNPUBLISHED, DELETED after every accepted operation (§5.1). | A unit observed in any state outside `{DRAFT, PUBLISHED, UNPUBLISHED, DELETED}`, or in more than one state concurrently (representation-level, type-enforced — parked, not generated). | intent/parked |
| `P-IM-004` | IM | Slug uniqueness holds exactly on the served/published surface: no two distinct non-DELETED units are ever in PUBLISHED state under the same slug after any sequence of accepted pushes, publishes, or metadata updates; and a unit may not enter PUBLISHED state (via push-create with `state = 'PUBLISHED'` or via `publish()`), nor take a new slug (via a push-supplied slug change or `updateMetadata`), when that slug is already held by another non-DELETED unit — such an operation is rejected with `DuplicateSlugError`. A DRAFT unit may temporarily hold a slug that duplicates another non-DELETED unit's slug (it is never served), but it may then neither be promoted nor renamed onto that occupied slug (§5.3, §7.9). | Create two DRAFT units on the same slug `'x'` (both DRAFT-creates are accepted; since each DRAFT holds `'x'`, publishing *either* one onto the shared slug is rejected with `DuplicateSlugError`, matching the store's `assertSlugAvailable` over all non-DELETED holders — the always-true prose requires no two non-DELETED units ever share a slug in PUBLISHED state); or assert that `publish()` / `updateMetadata`-rename of a DRAFT or UNPUBLISHED unit onto a slug held by any other non-DELETED unit throws `DuplicateSlugError`; or observe two distinct non-DELETED units both in PUBLISHED state under the same slug. | deterministic-checkable |
| `P-IM-005` | IM | A slug is served content at `GET /<slug>` **if and only if a PUBLISHED unit holds that slug**, in which case that PUBLISHED unit's content is served; a slug whose **only** holders are DRAFT/UNPUBLISHED/DELETED units — or a slug held by no unit (absent) — returns a page-not-found response. A DRAFT unit that shares a slug with a PUBLISHED unit is never itself served on that slug (the PUBLISHED holder's content is served), consistent with a DRAFT never being served (§5.4, §7.7). | `serve()` a slug whose only holder is DRAFT/UNPUBLISHED/DELETED and get content instead of page-not-found; or serve an absent slug and not receive a 404; or assert that a DRAFT unit sharing a slug with a PUBLISHED unit is itself returned as served content. | deterministic-checkable |
| `P-SM-001` | SM | Every state change performed by an accepted operation is exactly one of the six legal transitions DRAFT→PUBLISHED, DRAFT→DELETED, PUBLISHED→UNPUBLISHED, PUBLISHED→DELETED, UNPUBLISHED→PUBLISHED, UNPUBLISHED→DELETED; any other requested transition (e.g. PUBLISHED→DRAFT) is rejected without changing state (§5.3, §7.10). | Request an illegal transition such as PUBLISHED→DRAFT (or any pair not in the six) and observe the unit's state change instead of a rejection with no state change. | deterministic-checkable |
| `P-SM-002` | SM | DELETED is terminal: a unit in DELETED state remains DELETED under every management operation (publish/unpublish/delete/update-metadata), each of which returns an error or a no-op rather than changing state, and a push targeting a DELETED unit id is rejected and never resurrects the unit (§5.1, §7.11). | Apply publish/unpublish/delete/update-metadata to a DELETED unit and observe its state leave DELETED; or push to a DELETED unit id and observe a resurrected/updated unit instead of a rejection. | deterministic-checkable |
| `P-TP-001` | TP | For a push that changes content (different `contentHash`), a revision lower than or equal to the stored revision is rejected as stale and leaves the stored unit unchanged (§7.3); a content-changing push whose revision is strictly greater than the stored revision advances the stored authoritative revision to that higher value (§5.2). | Push a different-`contentHash` payload with revision ≤ stored and observe acceptance or a stored change; or push a content-changing payload with a higher revision and observe the stored revision not advance to the pushed value. | deterministic-checkable |

---

## 6. Integration contract

Each of Astral's directed edges from `docs/integration-matrix.md` §3.2, with its
disposition in the minimal pass. Direction is as recorded in the matrix.

### 6.1 #2 — Astrographer → Astral (data, `GRAPH`, PLANNED) — KEPT

**Mechanism.** Astrographer pushes documentation as Provident graphs to Astral
for automatic wiki hosting and publishing. Astral's receive-side contract is §5.2
(push ingestion). The push format is the canonical `provident-graph/1` contract
(decision GRAPH-PUSH-FORMAT, §5.2).

**Value.** Astrographer's documents become Astral-hosted pages
(`docs/architecture-overview.md` §7). Astral gains content; Astrographer gains
automatic wiki hosting/publishing.

**Parity.** Publish/push UI on the GUI; publish MCP tool on the MCP surface
(`docs/integration-matrix.md` §5). No carve-out on this edge.

### 6.2 #4 — Emerald → Astral (data, `GRAPH` / `MCP`, PLANNED) — KEPT

**Mechanism.** Emerald connects to an existing Astral instance to export new
pages or manage existing ones. Emerald is Astral's design studio
(`docs/architecture-overview.md` §4.3, §7). Astral's receive-side is §5.2 (push
ingestion) and §5.3 (management surface). The push may travel as a graph push
(`GRAPH`) or through the MCP surface (`MCP`).

**Value.** Emerald provides a design studio for Astral-hosted pages/apps; Astral
gains a rich authoring path. Emerald gains a hosting/publishing target. The
in-app editor (§5.5) is the minimal in-app authoring surface; Emerald remains the
full design studio.

**Parity.** Page export/manage UI on the GUI; export/manage MCP tools on the MCP
surface. No carve-out on this edge (`docs/integration-matrix.md` §5).

### 6.3 #3 / #17 — Astral ↔ Firmament (data, `BRIDGE`, PLANNED) — DEFERRED

**Mechanism.** The Firmament bridge (baseline §4.4) is **DEFERRED** in the
minimal pass. The minimal pass's public path is direct VPS hosting + DNS
addressing + TLS-at-host (§5.8), which requires no tunnel. The bridge remains an
**optional, deferred mechanism** for NAT/intranet scenarios where a tunnel is
needed. `astral_configure_bridge` is a GUI-only carve-out (§5.9) that is
DEFERRED.

**Value (deferred).** A local, intranet-internal host (D2) gains a reachable
remote presence — a static web address — without storing/relaying data through
the remote (`docs/integration-matrix.md` §4.2 Firmament). This value is not
needed for the direct-VPS minimal path.

### 6.4 #8 — Solomon ↔ Astral (search, `SOLOMON`, PLANNED) — DEFERRED

**Mechanism.** Solomon cross-instance search (baseline §5.4) is **DEFERRED** in
the minimal pass. Astral's PUBLISHED units are not indexed for cross-instance
search in the minimal scope.

### 6.5 #5 / #6 — Augur fan-out (event, `AUGUR`, PLANNED) — DEFERRED

**Mechanism.** Augur event fan-out (baseline §5.7) is **DEFERRED** in the minimal
pass. Astral does not publish/consume `astral.unit.*` or `emerald.document.*`
events through Augur in the minimal scope.

### 6.6 Edge summary

| Edge | Direction | Mechanism | Disposition | Astral's side |
| --- | --- | --- | --- | --- |
| #2 | Astrographer→Astral | `GRAPH` | KEPT | §5.2 push ingestion |
| #3 | Astral→Firmament | `BRIDGE` | DEFERRED | §5.8 (bridge deferred) |
| #4 | Emerald→Astral | `GRAPH`/`MCP` | KEPT | §5.2, §5.3 |
| #8 | Solomon↔Astral | `SOLOMON` | DEFERRED | — |
| #17 | Firmament→Astral | `BRIDGE` | DEFERRED | §5.8 (bridge deferred) |
| #5/#6 | Augur fan-out | `AUGUR` | DEFERRED | — |

---

## 7. Fail-states

Every documented fail-state, with the condition and the resulting behavior. A
TestWriter can derive a test per row. Rows marked "(baseline §N)" are unchanged
from the baseline; new rows are the minimal-pass additions.

### 7.1 Unsupported schema version
**Condition:** a push carries a schema version other than the supported
`provident-graph/1` (§5.2). (baseline §6.1)
**Result:** push rejected; no unit created or modified; error returned to the
pusher.

### 7.2 Unauthenticated / unauthorized push
**Condition:** a push is not authenticated as coming from a known suite tool
(§5.2). (baseline §6.2)
**Result:** push rejected; no unit created or modified; error returned.

### 7.3 Stale push (monotonic `revision`)
**Condition:** a push carries a `revision` **lower than or equal to** the stored
unit's `revision` (§5.2, reshape #9). This replaces the baseline's wall-clock
last-modified check (§6.3) and fixes stale-push clock-skew.
**Result:** push rejected; stored unit unchanged; error returned. The stored
unit's `revision` is authoritative; a wall-clock timestamp is not trusted for
ordering.

### 7.4 XSS (public-serving security)
**Condition:** a PUBLISHED unit's rendered content (or a served asset) contains
untrusted markup/script that is not sanitized on render (§5.4, §5.6).
**Result:** the served page must not execute untrusted script. Rendered content
is sanitized; a unit whose content fails sanitization is not served as-is (it
is served sanitized or rejected). This is a public-serving security fail-state.

### 7.5 SSRF (public-serving security)
**Condition:** a served unit or asset references a server-side fetch to an
internal/private address (e.g. a request that would reach the VPS's internal
network, metadata endpoints, or localhost) (§5.4, §5.6).
**Result:** the server-side fetch is blocked; no internal/private address is
reachable through the public-serving path. This is a public-serving security
fail-state.

### 7.6 Path-traversal (public-serving security)
**Condition:** a `GET /<slug>/<asset-path>` request (or a slug/asset-path) uses
`..` or absolute-path traversal to escape the unit's asset namespace or the
hosted-unit store (§5.4, §5.6).
**Result:** the request is rejected; no file outside the unit's asset namespace
is served. This is a public-serving security fail-state.

### 7.7 Page not found
**Condition:** a `GET /<slug>` (or `GET /<slug>/<asset-path>`) request targets a
slug with no PUBLISHED unit (unit is DRAFT, UNPUBLISHED, DELETED, or absent)
(§5.4, §5.6). (baseline §6.6)
**Result:** HTTP 404 (page-not-found) response.

### 7.8 MCP access to security configuration
**Condition:** an MCP call attempts to reach a security-configuration feature
(custom-domain config, TLS cert management, bridge config) (§5.9).
**Result:** the MCP tool does not exist / is not exposed; the call fails with a
"not available via MCP" error. This is the D4 carve-out, not a defect.
(baseline §6.7)

### 7.9 Duplicate slug
**Condition:** a publish (including a push that creates a unit in PUBLISHED
state), a metadata slug update, or a push-supplied slug change would give a
non-DELETED unit a slug already held by another non-DELETED unit (§5.3).
(baseline §6.4)
**Result:** operation rejected; no state change; error returned.

### 7.10 Invalid state transition
**Condition:** an operation requests a transition outside the valid set
DRAFT→PUBLISHED, DRAFT→DELETED, PUBLISHED→UNPUBLISHED, PUBLISHED→DELETED,
UNPUBLISHED→PUBLISHED, UNPUBLISHED→DELETED (§5.3). (baseline §6.5)
**Result:** operation rejected; no state change; error returned.

### 7.11 Push to a DELETED unit id
**Condition:** a push targets a unit id that is in DELETED state (§5.1).
(baseline §6.10)
**Result:** behavior is pinned as: the push is rejected with an error; the
DELETED unit is not resurrected. This is a provisional per-contract pin to be
finalized in the Astral contract.

### 7.12 Malformed graph payload
**Condition:** a push carries a Provident graph that fails schema validation
(§5.2). (baseline §6.11)
**Result:** push rejected; no unit created or modified; error returned.

### 7.13 Unknown unit id on management operation
**Condition:** a get/publish/unpublish/delete/update-metadata/upload-asset/
list-assets operation targets a unit id that does not exist (§5.3, §5.6).
(baseline §6.12)
**Result:** operation rejected; error returned; no state change.

### 7.14 TLS / domain status unavailable
**Condition:** the active domain or TLS status cannot be determined (e.g. no
cert issued, cert expired, domain not configured) (§5.8).
**Result:** `astral_get_public_status` reports the unavailable/error state
read-only; the public-serving path may be unavailable until TLS/domain config is
resolved (GUI-only, §5.9).

---

## 8. Gaps + costs-benefits

What the minimal pass defers and the cost/benefit of each deferral. The MCP
surface (`docs/pending.md` #2) stays provisional.

### 8.1 Firmament bridge (DEFERRED)
**Gap.** The Firmament bridge (baseline §4.4) is deferred. The minimal pass's
public path is direct VPS hosting + DNS + TLS-at-host (§5.8), which requires no
tunnel.
**Cost of deferral.** NAT/intranet scenarios where a tunnel is needed cannot
gain a public address through the minimal pass; those users must wait for the
bridge.
**Benefit.** Removes the largest integration dependency from the minimal path;
simplifies the public-serving model; keeps D2 (local-first) intact.

### 8.2 SEO (DEFERRED)
**Gap.** Search-engine optimization (metadata, sitemaps, structured data) is
deferred.
**Cost.** Business sites may rank less well in search engines without SEO.
**Benefit.** Keeps the minimal scope small; SEO is additive and does not change
the core hosting contract.

### 8.3 Contact-form handler (DEFERRED)
**Gap.** A contact-form handler (form submission + delivery) is deferred.
**Cost.** Business sites cannot collect form submissions through the minimal
pass.
**Benefit.** Avoids a server-side form-processing surface (and its security
surface) in the minimal scope.

### 8.4 Solomon (DEFERRED)
**Gap.** Cross-instance search (baseline §5.4) is deferred.
**Cost.** Astral's hosted content is not part of a searchable whole across
instances in the minimal pass.
**Benefit.** Removes the peer-network/auth surface from the minimal scope.

### 8.5 Augur fan-out (DEFERRED)
**Gap.** Augur event fan-out (baseline §5.7) is deferred.
**Cost.** Automatic event propagation across the suite is not available in the
minimal pass.
**Benefit.** Removes the event-backbone dependency from the minimal scope.

### 8.6 Firmament mirroring / offline-caching (DEFERRED)
**Gap.** Firmament mirroring and offline-caching (baseline §4.4) are deferred
with the bridge.
**Cost.** No offline-cached public presence for NAT/intranet scenarios.
**Benefit.** Removes the mirroring/caching surface from the minimal scope.

### 8.7 Theming, multi-site, analytics, blog/CMS (DEFERRED)
**Gap.** Theming, multi-site, analytics, and blog/CMS are deferred.
**Cost.** Business sites cannot be themed, run multiple sites, collect
analytics, or use a blog/CMS through the minimal pass.
**Benefit.** Keeps the minimal scope to the core hosting contract; each is
additive and does not change the hosted-unit model.

### 8.8 MCP surface (`docs/pending.md` #2) — stays PROVISIONAL
**Gap.** The exact MCP tool set per tool is not enumerated. This design pins a
PROVISIONAL MCP surface (§5.9) for D4 parity.
**Cost of resolving.** Enumerating the final MCP tool set and signatures across
all tools; reconciling the provisional names in §5.9.
**Benefit.** Makes D4 parity verifiable; lets a TestWriter derive the MCP
fail-states (§7.8) and the parity rule (§5.9) against a stable surface. Per
decision MCP-SURFACE-DEFERRED, the surface stays provisional until Astral's
implementation pass finalizes it.

---

## 9. Cross-reference index

- Baseline contract: `docs/specs/astral.md` §4.1–§4.5 (behavior), §5 (integration), §6 (fail-states), §7 (gaps).
- Component registry: `docs/architecture-overview.md` §4.3 (Astral), §4.1 (Provident-Electron).
- Layering: `docs/architecture-overview.md` §5.1–5.2 (Astral in Layer 2, on Layer 1).
- Cross-cutting principles: `docs/architecture-overview.md` §6 (D1–D4).
- Integration summary: `docs/architecture-overview.md` §7 (Astrographer→Astral, Emerald→Astral, Astral→Firmament).
- Directed edges: `docs/integration-matrix.md` §3.2 #2/#3/#4/#8/#17.
- Interconnection design: `docs/integration-matrix.md` §4.2 (Firmament, Solomon).
- MCP-GUI parity + carve-out: `docs/integration-matrix.md` §5.
- Decisions: `docs/decisions.md` D1–D4, D2-CLARIFICATION, GRAPH-PUSH-FORMAT, D4-CARVEOUT-SCOPE, MCP-SURFACE-DEFERRED.
- Open questions: `docs/architecture-overview.md` §8; `docs/integration-matrix.md` §7; `docs/pending.md` #2.
