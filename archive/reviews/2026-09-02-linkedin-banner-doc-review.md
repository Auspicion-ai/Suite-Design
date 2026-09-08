# Documentation Review — LinkedIn Company-Page Banner unit

- **Date:** 2026-09-02
- **Unit:** `branding/linkedin-banner-1128x191.svg` + `branding/linkedin-banner-1128x191.png` (LinkedIn company-page banner)
- **Reviewer role:** Documentation reviewer (reconciles spec + greens + active trackers against the ACTUAL repo/build state)
- **Scope:** `docs/specs/linkedin-banner.md`, `branding/linkedin-banner-greens.md`, `branding/tools/*`, the active trackers (`docs/next-steps.md`, `docs/pending.md`, `docs/defects.md`, `docs/HANDOFF.md`, `docs/decisions.md`), and cross-references into `archive/`.

## Artifacts verified (read-only probing)

| Artifact | Stated property | Verified |
| --- | --- | --- |
| `docs/specs/linkedin-banner.md` | contract, 321 lines, §5 A1–A7/P1–P6/R1–R3 | **CORRECT** — 323 lines; §5.1 A1–A7, §5.2 P1–P6, §5.3 R1–R3 all present. *(Addendum 2026-09-02: §5.2 gained **P7 — text-line clearance** after a user-found descriptor/tagline collision; oracle now 17 checks.)* |
| `branding/linkedin-banner-1128x191.svg` | sha256 `8b3cd60d…`, 139,721 bytes | **CORRECT** — sha256 `8b3cd60daa0ccf72d168cbfd8b72d76d056e7e039818f6d3d35a5ebd7143e419`; 139,721 bytes. |
| `branding/linkedin-banner-1128x191.png` | sha256 `3846cd7b…`, 103,852 bytes, exactly 1128×191 | **CORRECT** — sha256 `3846cd7bac790cf83519e8b5e030d65446b1e943d9385a6c5b0c6ca02af289b9`; 103,852 bytes; PNG 1128×191 RGBA. |
| `branding/tools/render.js` | deterministic resvg-js renderer | **CORRECT** — present; resvg-js installed in `branding/tools/node_modules/@resvg`. |
| `branding/tools/validate-banner.js` | oracle 16/16 PASS, exit 0 | **CORRECT** — re-ran: 16 passed / 0 failed, exit 0. |
| `branding/tools/probe.js` | feasibility probe; writes Brand-probe.png/Logo-probe.png | **CORRECT** — present; `Brand-probe.png` (54,683 B) + `Logo-probe.png` (90,230 B) present. |
| `branding/linkedin-banner-greens.md` | 21 scenarios, final re-run 21/21 PASS | **CORRECT** — 21 scenarios; re-run table 21/21 PASS; F1 (warm nebula top-edge) confirmed fixed. |
| `docs/specs/linkedin-banner-live-pending-battery.md` | pending live-scenario battery | **EXPECTED-IMMINENT** — file absent at review time; may be written concurrently by the live-scenario runner. Not a failure. |
| `archive/branding/2026-09-02-Logo-backup.png` | moved stray backup; root copy deleted | **CORRECT** — present (163,600 B); repo-root `Logo.png~` absent. |

## Findings (file → stale/correct)

1. **`docs/next-steps.md` — CORRECT (no stale claims).** The banner unit is not yet mentioned (no OPEN/DONE row, no CURRENT WORK entry). This is expected absence, not staleness: the supervisor writes the pass-completion DONE row. No edit made (per tracker rules, do not write the DONE row; leave CURRENT WORK structure alone).
2. **`docs/pending.md` — STALE (missing the two parked items).** The unit produced two parked items — (a) the live-scenario battery pending a browser-capable MCP tool, and (b) the personal-profile 1584×396 variant (out of scope per spec §7) — and neither was recorded. **FIXED** (see below).
3. **`docs/defects.md` — CORRECT.** No tool-source defects surfaced this unit (all findings were host-side and fixed). The file's "none yet" rows are accurate; no false claim of a banner defect. No edit.
4. **`docs/HANDOFF.md` — CORRECT.** Round 1 "(no gaps yet)" is accurate for this unit; no tool-source defect to hand off. No edit.
5. **`docs/decisions.md` — CORRECT (no contradiction).** No existing row contradicts the shipped unit. The `BRAND-BANNER-THEMING` decision row (referenced in spec §5.1 A6) is not yet present — the Architect writes it; not edited here.
6. **Cross-references into `archive/` — CORRECT.** No live doc references repo-root `Logo.png~` or `Logo.png` (grep across the repo: no matches). The stray backup was moved to `archive/branding/2026-09-02-Logo-backup.png`; no citation points at the moved file.

## Fixes applied

- **`docs/pending.md`** — replaced the empty `## DEFERRED` section (`_(none yet.)_`) with a two-row table matching the file's existing `# | Item | Date | Constraint / revisit condition` format:
  - **D1** — LinkedIn banner live-scenario battery, PARKED pending a browser-capable MCP tool; battery path `docs/specs/linkedin-banner-live-pending-battery.md`; revisit when a browser-capable MCP tool is available.
  - **D2** — LinkedIn banner personal-profile 1584×396 variant, DEFERRED per `docs/specs/linkedin-banner.md` §7; revisit if a personal-profile use case surfaces.

No other tracker edits were required (all other files verified correct).

## Addendum 2026-09-02 — post-review user-found fix

A user reported the descriptor line overlapping the tagline's "Build the"
(real ink interleave ≈1 px over ~80 px horizontally). Resolution, same pass:
- New oracle check **P7 — text-line clearance** (pairwise authored-`<text>`
  box model, ≥4 px clearance) added to `branding/tools/validate-banner.js` +
  spec §5.2; went RED on exactly the reported pair, then GREEN.
- Fix: descriptor baseline `y` 135→126 (minimal value clearing both
  "Build the" and the menu's "world" row; real ink clearance 5 px).
- Oracle **17/17 PASS**; blind re-run **22/22** (G22 = P7) appended to
  `branding/linkedin-banner-greens.md`.
- Hashes at fix time: SVG `4d8cc319…` (139,723 B region — verify by hash),
  PNG `0b71d01a…` (104,102 B). The artifact rows in the table above describe
  the pre-fix build and are retained as the review-time record.

## Final state verdict

**PASS.** All shipped artifacts exist with the stated properties; the validator oracle re-ran 16/16 PASS (exit 0); the greens re-run is 21/21 PASS; the two parked items are now recorded in `docs/pending.md`; no live doc points at the moved `Logo.png~`; no tracker falsely claims a tool-source defect. The only open item is the live-scenario battery file, which is expected-imminent (may be written concurrently) and is not a review failure.

## Addendum 2026-09-02 — LinkedIn-overlay + picker-visibility amendment (user findings #3–#5)

Reconciled in-pass (user directed that the full gate ceremony be skipped for
this static-asset amendment; the machine oracle + pixel probes stand in):
- **A7 inverted** — the banner must contain NO logo (LinkedIn superimposes the
  uploaded company logo over the banner's left edge, observed covering out to
  the `T` of `SUITE` in the x=200 layout). The verbatim `Logo.svg` badge tile
  was removed from `branding/linkedin-banner-1128x191.svg` (139.7 KB → 18.6 KB).
- **Spec reconciled in the same pass:** `docs/specs/linkedin-banner.md` §1
  (two amendment notes), §2 (no-logo ask), §3 (feasibility condition 1), §4.1
  (no brand-asset exemption), §4.3 (keep-clear zone + no logo), §4.5 (both
  pickers = closed chips in-row + open menus above; all options text-visible),
  §4.6 (new layout pins), §4.7 (SVG properties), §5.1 (A4/A6/A7), §5.2 (P5
  text zone x≥330), §6.1/§6.4 (decision records).
- **Validator** `branding/tools/validate-banner.js` updated in lockstep
  (A6 whole-file scan, A7 absence check, P5 zone x≥330) — **17/17 PASS**.
- **Trackers:** `docs/decisions.md` (BRAND-BANNER-THEMING amended;
  BRAND-BANNER-OVERLAY-PICKERS landed), `docs/next-steps.md` (findings #3–#5
  appended to Pass 7), `branding/linkedin-banner-greens.md` (re-run record).
- Hashes at amendment time: SVG `a6ef4eaf…`, PNG `075be8c1…` (80,307 B).
  The artifact rows in the table above describe earlier builds and are
  retained as the review-time record.
