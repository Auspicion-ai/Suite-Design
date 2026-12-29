# Provident Modules — suite-wide shared modules

A **subfolder of this suite repo** holding **suite-wide shared Provident modules** — modules any
suite app may depend on. Each shared module lives in its own subfolder here (its own
`package.json` + per-host manifests); the suite contracts live in `docs/specs/` and the registry row
in `docs/architecture-overview.md` §4. It is **not** an adjacent tool project: it lives inside
`Auspicion Suite/` beside `docs/`, `branding/` and `archive/`.

## What goes here

| Subfolder | Module | Status |
| --- | --- | --- |
| `provident-model-catalog/` | `@auspicion/provident-model-catalog` — the shared non-secret model/provider catalog (`MODEL-CATALOG-001`; units `CAT-M1..M4`) | **CAT-M1 + CAT-M2 + CAT-M3 + CAT-M4 landed 2026-12-29** (`main`; `src/{manifest,digest,alias,build,document,approval,store,projection,module,settings}.ts`; `test/**` **458 green / 21 files**; `dist/` 40 files; `package.json` exports `.` + ten subpaths (`./manifest`, `./digest`, `./alias`, `./build`, `./document`, `./approval`, `./store`, `./projection`, `./settings`, `./module` — F-16 discharged); AGPL-3.0-only; CAT-M4 landed, committed `abde375`); **CAT-M1..M4 complete** |
| `Medium/` | the **middleman interface** — `@auspicion/medium`, the interpreter / presentation-layer agent interface module for the Provident foundation (guide §4.7 UDG-C8..C14; not the catalog's — the catalog covers model management and storage only) | **cloned 2026-12-29** (`git@github.com:Auspicion-ai/Medium.git`, `7932147` — LICENSE + README only; no spec unit opened yet) |
| *(future)* `provident-hostconfig/` | the host-level shared catalog record (`F4 hostConfig`, parked `D18` / `MODEL-CATALOG-HOST-LEVEL-RECORD`) | parked |
| *(future)* | any other suite-wide shared module | — |

Each module subfolder is a package in its own right; this folder is only the common parent. The
contract obligations for the catalog module are in `docs/specs/unified-design-guide.md` (§4.3.7
UDG-M7, §4.3.2 UDG-M12/M13, §4.3.7 UDG-M14, §6.2 UDR-38..64) and `docs/specs/centralized-model-catalog-review.md`
(§5 architecture, §6 units CAT-M1..M4, §7.7 answers).

## Rules (for any module here)

- **One package, per-host manifests** — one npm package emitting a host-shaped manifest per host
  (`provident-electron` `requires.app` is comparison-only: `>=0.7.0`; `provident-webhost ^0.1.2`).
- **Build-time inclusion** via each app's `requires.modules` — no hard `requires.modules` edge is
  *owed by* the app (a missing/disabled catalog degrades to `ModelTierUnavailable`, never a boot
  failure: UDG-L18).
- **No credentials in any module** — the host resolves vault aliases (`host:operator/<alias>`,
  the convergent ref after GAP-40's closure, `provident-webhost@0.1.2`).
- **Carve-out artifacts stay operator-only** — the catalog's endpoint allowlist, the bundle, the
  alias map and the seal state are never MCP-readable; the allowed scope is read-only over the
  module bus (`module:model-catalog.projection` + a read-only `publicTools` alias).
- Licence: AGPL-3.0-only (D1). Local-first (D2): no Layer-3 dependency.
