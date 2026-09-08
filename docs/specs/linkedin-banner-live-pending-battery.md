# LinkedIn Banner — Live-Scenario Pending Battery

- **Unit:** `branding/linkedin-banner-1128x191.svg` + `branding/linkedin-banner-1128x191.png`
- **Date:** 2026-09-02
- **Status:** **PENDING** — no browser/MCP UI tool was provisioned in the
  Live-Scenario Runner session. Parked scenarios are **NOT** a failure; the
  machine-probe greens set (`branding/linkedin-banner-greens.md`, latest
  re-run appended 2026-09-02 after the LinkedIn-overlay/picker amendment)
  already covers every objective, pixel-level check. This battery covers only
  the human-eye / display-context checks that require a rendering/viewing
  surface.

---

## 1. What the battery will exercise when a browser/UI MCP tool exists

Scenarios L1..Ln are derived **only** from `docs/specs/linkedin-banner.md` and
`branding/linkedin-banner-greens.md`. No new product behavior is invented; each
scenario restates an existing spec claim in display terms and ties its pass
criterion to the spec section it verifies.

- **L1 — Native-size render legibility.** Render the PNG in a viewport at its
  native **1128×191** and confirm every text element is legible: stacked
  `AUSPICION` / `SUITE`, the descriptor, the tagline `Build the ⟨NOUN⟩ you want
  to ⟨VERB⟩ in`, the five noun menu rows, and `live` on the closed verb chip.
  Pass: all text reads clearly with no clipped, overlapping, or missing glyphs.
  Verifies §4.4 (exact strings), §4.2 (type rules), §4.5 (chip mechanics).

- **L2 — ~50% display scale (typical LinkedIn Page presentation).** View the
  banner at roughly half its native size, as LinkedIn commonly presents a
  company-page banner. Pass: company name, tagline, and descriptor remain
  legible; the noun/verb chips still read as a picker. Verifies §4.2 type rules
  and §4.4 exact strings at reduced scale.

- **L3 — Mobile center-crop simulation.** Simulate LinkedIn's mobile crop by
  center-cropping a few px off the top/bottom/sides (the §4.6 safe-zone claim).
  Pass: no text or logo ink is lost — all text/logo stays within the safe zone
  x∈[24,1104], y∈[20,171]; only the full-bleed starfield is trimmed. Verifies
  §4.6 layout zones and §6.3 mobile-crop safe-zone note.

- **L4 — Banner in context against LinkedIn's light page chrome.** View the
  dark banner against LinkedIn's light page background/chrome. Pass: the dark
  banner's edge contrast is acceptable (no text/logo ink blends into the page
  chrome; the banner reads as a distinct, legible unit). Verifies §4.1 palette
  tokens and the §4.3 legibility decision.

- **L5 — PNG upload/display without resampling artifacts.** Confirm the PNG
  uploads and displays at the company-page aspect (1128×191) without visible
  resampling artifacts (no moiré, no blurry text, no color banding on the
  starfield). Pass: text edges stay crisp and the starfield/nebula render
  smoothly. Verifies §4.7 deliverables (rasterized at exactly 1128×191) and
  §5.3 R1/R3 (deterministic render, ≤1 MB).

---

## 2. Revisit condition

Run this battery when a **browser-capable MCP/UI tool is available to the
supervisor** (e.g. a browser MCP tool that can display the banner at LinkedIn's
display size, or LinkedIn's own upload flow).

**Constraints:**
- Do **not** re-derive expectations — reuse `docs/specs/linkedin-banner.md`
  and `branding/linkedin-banner-greens.md` as the sole source of pass criteria.
- Record results to a **dated run section** appended to
  `branding/linkedin-banner-greens.md` (e.g. `# Live run <date>`), one row per
  L1..Ln with pass/fail + evidence, mirroring the existing G1..G21 table format.
- A live contradiction of a greens claim is a finding; a parked scenario is not.

---

## 3. What was verified without UI tools (explicit split)

The greens set (`branding/linkedin-banner-greens.md`, latest re-run appended
2026-09-02 after the LinkedIn-overlay/picker amendment) covers **machine
probes only**: XML parse, viewBox, exact-string presence, `data-options`
discoverability, no external refs, palette allowlist, **no-logo-badge check
(A7, inverted 2026-09-02)**, PNG size, corner color, star/orange pixel counts,
**text-zone contrast (x≥330)**, edge clearance, render
determinism/failure mode/size cap, starfield layer counts, drawn caret/check
shapes, noun-menu order, verb-chip `live` (+ displayed `play`/`work`), and the
descriptor string. These are objective and pixel-level.

This pending battery covers **only** the human-eye / display-context checks that
machine probes cannot assert: legibility at native and reduced scale, the
mobile-crop safe-zone outcome, the banner's edge contrast against LinkedIn's
light chrome, and upload/display resampling quality. The split is explicit so a
later Live-Scenario Runner knows exactly which claims still need a viewing
surface and which are already proven.
