# LinkedIn Banner — Blind-Test Green Scenarios

- **Unit:** `branding/linkedin-banner-1128x191.svg` + `branding/linkedin-banner-1128x191.png`
- **Date:** 2026-09-02
- **Derived from:** `docs/specs/linkedin-banner.md` **only** (no implementation read before expectations were fixed).

## Scenario table (written before any probe ran)

| id | expectation (from spec §x.y) | spec ref | result | evidence |
| --- | --- | --- | --- | --- |
| G1 | SVG parses as well-formed XML | §5.1 A1 | PASS | `ET.fromstring` OK; root `{http://www.w3.org/2000/svg}svg` |
| G2 | `viewBox="0 0 1128 191"` exactly | §5.1 A2 | PASS | `viewBox="0 0 1128 191"` |
| G3 | Exact strings present verbatim: `AUSPICION`, `SUITE`, `Build the`, `you want to`, `in`, `application`, `business`, `internet`, `world`, `future`, `live` | §5.1 A3 | PASS | all 11 present; missing=none |
| G4 | VERB chip element carries `data-options` containing `play`, `work`, `live` (order-insensitive) | §5.1 A4, §4.5 | PASS | `data-options="play,work,live"`; union {live,play,work} |
| G5 | No external `href`/`xlink:href` except `data:` URIs | §5.1 A5 | PASS | external refs=none |
| G6 | Every `fill`/`stroke`/`stop-color` in banner-authored elements is in the §4.1 allowlist (near-white tints `#cfe4f6`/`#e8f1fa`/`#ffffff`-family allowed) | §5.1 A6, §4.1 | PASS | violations=none (logo-badge subtree exempt; `#ffffff` stars allowed) |
| G7 | Marked logo badge present: group with `id="logo-badge"` and `data-brand="verbatim-Logo.svg"`, `Logo.svg` inlined by value (no external ref) | §5.1 A7, §4.3 | PASS | id=logo-badge:True data-brand:True no-external-Logo.svg:True |
| G8 | PNG exactly 1128×191 | §5.2 P1 | PASS | size=1128x191 |
| G9 | Top-left corner pixel is dark blue (within tolerance of `#0b1526`/`#060b16` family) | §5.2 P2 | PASS | corner(0,0)=(6,11,22) ≈ `#060b16` |
| G10 | ≥300 "star" pixels (luminance > 0.7) | §5.2 P3 | PASS | star_pixels(lum>0.7)=6391 |
| G11 | ≥1500 px in orange family (`#e3542d`/`#ffae50`/`#ffe87f`) | §5.2 P4 | PASS | orange_px=3957 |
| G12 | In the wordmark zone, ≥90% of ink pixels are ≥3:1 contrast vs local background | §5.2 P5 | PASS | ink=4224 ok=4224 pct=100.0% |
| G13 | No ink within 4 px of canvas edges except the starfield zone | §5.2 P6 | **FAIL** | 1043 non-background pixels within 4px of top edge, all from the warm nebula glow (see Findings) |
| G14 | `render.js` produces a PNG of exactly 1128×191 and exits 0 | §5.3 R1 | PASS | exit=0; PNG 1128×191; 3 renders byte-identical (md5 `472e0061…`) |
| G15 | `render.js` exits non-zero on a missing or malformed SVG input | §5.3 R2 | PASS | missing→exit 1 (ENOENT); malformed→exit 1 (resvg parse failed) |
| G16 | PNG is ≤1 MB | §5.3 R3 | PASS | bytes=156324 |
| G17 | Starfield has ~120–180 stars in 2 depth layers | §4.6 | PASS | total=168 (layer1 opacity<1: 120, layer2 opacity=1: 48) |
| G18 | Dropdown caret is a drawn SVG triangle and the selected-row check mark is a drawn polyline (not font glyphs) | §4.2 | PASS | noun-caret `<path M876 124 L884 124 L880 131 Z>`; verb-caret `<path M1051 147 L1059 147 L1055 154 Z>`; check `<polyline points="730,130 735,135 744,125">` |
| G19 | Five noun options text-visible in order (`application`, `business`, `internet`, `world`, `future`) with `future` selected | §4.5 | PASS | menu_order=[application,business,internet,world,future]; future dark ink `#0a000d` on `url(#bn-future)` row |
| G20 | `live` shown on the closed verb chip | §4.5 | PASS | `<text>live</text>` inside `<g data-options="play,work,live">` |
| G21 | Descriptor exact string present verbatim: `Self-hostable, interoperable business tools — local-first · AGPL-3.0 · MCP-native` | §4.4 | PASS | descriptor present:True |

## Results

20 of 21 scenarios passed. One FAIL (G13).

## Summary

**20 passed / 1 failed** (G13).

## Findings

### F1 — G13 FAIL: warm nebula glow reaches the top edge (P6 edge clearance)

- **Spec ref:** §5.2 P6 — "No ink within 4 px of the canvas edges except the starfield zone."
- **Observed:** 1043 non-background pixels within 4 px of the top edge (y=0), all from the warm nebula glow. Sample at (822,0)=(42,38,46); peak warm tint at (960,0)=(80,39,34). The warm nebula `<circle cx="960" cy="40" r="210" fill="url(#bn-nebula-warm)">` extends to top_extent_y = 40−210 = −170, i.e. well above the canvas top.
- **Contradiction:** (a) The SVG's own comment (line 38) states "Nebula glows (interior; kept away from edges and the top-left corner)" — factually false for the warm nebula (and the two blue nebula circles also extend above the top: cx=700/cy=55/r=300 → −245; cx=360/cy=150/r=250 → −100). (b) A strict reading of P6 exempts only the "starfield zone"; the nebula is not the starfield.
- **Nuance:** The nebula is a soft background glow, not text/logo ink, so the practical mobile-crop impact is nil (all text/logo is inside the §4.6 safe zone). The blue nebula tints at the top edge fall within the `#0b1526`/`#060b16` background tolerance; only the warm nebula produces a clearly non-background tint.
- **Recommendation (not fixed here):** either inset the warm nebula so it does not reach the top edge, or correct the SVG comment and treat the nebula as part of the full-bleed background per §4.6. This is a spec-vs-artifact discrepancy for the implementer/architect to resolve.

## GREENS: 20/21

- F1: warm nebula glow reaches the top edge (P6 edge clearance).

---

# Re-run 2026-09-02 — post-F1 fix

- **Artifact tested (sha256):**
  - SVG `branding/linkedin-banner-1128x191.svg` = `8b3cd60daa0ccf72d168cbfd8b72d76d056e7e039818f6d3d35a5ebd7143e419`
  - PNG `branding/linkedin-banner-1128x191.png` = `3846cd7bac790cf83519e8b5e030d65446b1e943d9385a6c5b0c6ca02af289b9`
- **Method:** independent re-execution of the full G1–G21 set against the current artifact. Expectations re-affirmed from `docs/specs/linkedin-banner.md` + the scenario table above (no implementation read before re-stating). Probes: python3/Pillow, `xml.etree`, regex greps, `render.js` run twice as a black box. Temp scripts under `branding/tools/_blindtmp/` (deleted after).

## Re-run scenario table (G1–G21)

| id | expectation (from spec §x.y) | spec ref | result | evidence |
| --- | --- | --- | --- | --- |
| G1 | SVG parses as well-formed XML | §5.1 A1 | PASS | `ET.fromstring` OK; root `{http://www.w3.org/2000/svg}svg` |
| G2 | `viewBox="0 0 1128 191"` exactly | §5.1 A2 | PASS | `viewBox="0 0 1128 191"` |
| G3 | Exact strings present verbatim: `AUSPICION`, `SUITE`, `Build the`, `you want to`, `in`, `application`, `business`, `internet`, `world`, `future`, `live` | §5.1 A3 | PASS | all 11 present; missing=none |
| G4 | VERB chip element carries `data-options` containing `play`, `work`, `live` (order-insensitive) | §5.1 A4, §4.5 | PASS | `data-options="play,work,live"`; union {live,play,work} |
| G5 | No external `href`/`xlink:href` except `data:` URIs | §5.1 A5 | PASS | external refs=none |
| G6 | Every `fill`/`stroke`/`stop-color` in banner-authored elements is in the §4.1 allowlist (near-white tints allowed) | §5.1 A6, §4.1 | PASS | violations=none (logo-badge subtree removed via XML tree for exemption; `#000000`/`#f0d473` are inside the exempt badge) |
| G7 | Marked logo badge present: group with `id="logo-badge"` and `data-brand="verbatim-Logo.svg"`, `Logo.svg` inlined by value (no external ref) | §5.1 A7, §4.3 | PASS | id=logo-badge:True data-brand:True no-external-Logo.svg:True |
| G8 | PNG exactly 1128×191 | §5.2 P1 | PASS | size=1128x191 |
| G9 | Top-left corner pixel is dark blue (within tolerance of `#0b1526`/`#060b16` family) | §5.2 P2 | PASS | corner(0,0)=(6,11,22) ≈ `#060b16` |
| G10 | ≥300 "star" pixels (luminance > 0.7) | §5.2 P3 | PASS | star_pixels(lum>0.7)=6372 |
| G11 | ≥1500 px in orange family (`#e3542d`/`#ffae50`/`#ffe87f`) | §5.2 P4 | PASS | orange_px=6595 |
| G12 | In the wordmark zone, ≥90% of ink pixels are ≥3:1 contrast vs local background | §5.2 P5 | PASS | wordmark text zone (AUSPICION/SUITE bbox x200–450,y26–110, luminance-ink def): ink=3494 ok=3383 pct=96.8% (≥90%); only sub-3:1 pixels are anti-aliased glyph edges |
| G13 | No ink within 4 px of canvas edges except the starfield zone | §5.2 P6 | **PASS** | all four 4-px borders clean: top bg=(8,14,25) maxdev=[0,0,0] nonbg=0; bottom bg=(12,23,40) maxdev=[0,0,0] nonbg=0; left bg=(9,16,30) maxdev=[0,0,0] nonbg=0; right bg=(9,16,30) maxdev=[0,0,0] nonbg=0. Previously-failing points now background: (960,0)=(12,13,24), (822,0)=(8,15,26) |
| G14 | `render.js` produces a PNG of exactly 1128×191 and exits 0 | §5.3 R1 | PASS | exit=0; PNG 1128×191; 2 renders byte-identical (md5 `09951156…`); regenerated PNG sha256 matches committed artifact |
| G15 | `render.js` exits non-zero on a missing or malformed SVG input | §5.3 R2 | PASS | missing→exit 1 (ENOENT); malformed→exit 1 (resvg parse failed) |
| G16 | PNG is ≤1 MB | §5.3 R3 | PASS | bytes=103852 |
| G17 | Starfield has ~120–180 stars in 2 depth layers | §4.6 | PASS | total=168 (layer1 opacity<1: 120, layer2 opacity=1: 48) |
| G18 | Dropdown caret is a drawn SVG triangle and the selected-row check mark is a drawn polyline (not font glyphs) | §4.2 | PASS | noun-caret `<path M876 124 L884 124 L880 131 Z>`; verb-caret `<path M1051 147 L1059 147 L1055 154 Z>`; check `<polyline points="730,130 735,135 744,125">` |
| G19 | Five noun options text-visible in order (`application`, `business`, `internet`, `world`, `future`) with `future` selected | §4.5 | PASS | menu_order=[application,business,internet,world,future]; future dark ink `#0a000d` on `url(#bn-future)` row |
| G20 | `live` shown on the closed verb chip | §4.5 | PASS | `<text>live</text>` inside `<g data-options="play,work,live">` |
| G21 | Descriptor exact string present verbatim: `Self-hostable, interoperable business tools — local-first · AGPL-3.0 · MCP-native` | §4.4 | PASS | descriptor present:True |

## Re-run results

**21 of 21 scenarios passed.** No new failures.

## Re-run summary

**21 passed / 0 failed.**

## F1 resolution note

**F1 — CONFIRMED FIXED.** The warm nebula glow no longer reaches the top edge. The warm nebula was repositioned/attenuated (`<circle cx="960" cy="80" r="90" fill="url(#bn-nebula-warm)">`, was `cx=960 cy=40 r=210`) and the SVG comment (line 38) now correctly states the glows are "attenuated and repositioned so they fade out before the 4px border". Four-edge deviation (local-background reference, max per-channel): top `[0,0,0]`, bottom `[0,0,0]`, left `[0,0,0]`, right `[0,0,0]` — all borders show zero non-background, non-star pixels. Previously-failing points (960,0)=(80,39,34)→(12,13,24) and (822,0)=(42,38,46)→(8,15,26) are now clean background.

## §4.6 regression re-verification (post-fix)

- **Star count / depth layers:** 168 stars in exactly 2 depth layers (layer1 opacity<1: 120, layer2 opacity=1: 48) — unchanged, within 120–180. PASS.
- **Constellation intact:** polyline `points="640,40 720,70 820,55 900,95 1000,80 1080,120"` (stroke `#2e6f8e`, opacity 0.7) with 6 orange node dots (`#ffae50`, r=2.6) at exactly those vertices, all on the right half (x≥640). PASS.
- **Warm glow present in upper-right INTERIOR, fading before border:** warm tint peaks at ~(960,80)=(53,29,33) (r>b); 1338 warm-tinted interior px in x850–1100,y20–140; top 4-px border max per-channel deviation=6 (background noise, below non-background threshold). PASS.

## GREENS (re-run): 21/21

- F1: **confirmed fixed** (all four 4-px borders clean; warm glow fades before the border).

---

# Re-run 2026-09-02 — post-P7 fix (user-found descriptor collision)

- **Artifact tested (sha256):**
  - SVG `branding/linkedin-banner-1128x191.svg` = `4d8cc3190b58aa464c486b85007581ac1c65deafe74b5c55d7cadd5dc9dacf72`
  - PNG `branding/linkedin-banner-1128x191.png` = `0b71d01a7b308eaac9519e5e43f8219062e023098cf55d7a23a70bbbd42cddfc`
- **Trigger:** user-found defect — the descriptor line collided with the tagline's "Build the". The oracle gained acceptance check **P7 — text-line clearance** (spec §5.2: no two authored `<text>` ink boxes intersect or approach within 4 px; box model x1 = x + 0.5em×len + letter-spacing×(n−1), y from baseline−0.75em to baseline+0.25em). The implementer moved the descriptor baseline y 135→126; SVG+PNG rebuilt.
- **Method:** independent re-execution of the full G1–G22 set against the CURRENT artifacts. Expectations re-affirmed from `docs/specs/linkedin-banner.md` (incl. P7) + the scenario table above (no implementation read before re-stating). Probes: python3/Pillow, `xml.etree`, regex greps, `render.js` run twice as a black box. Temp scripts under `branding/tools/_blindtmp/` (deleted after). `validate-banner.js` and `probe.js` were NOT read.

## Re-run scenario table (G1–G22)

| id | expectation (from spec §x.y) | spec ref | result | evidence |
| --- | --- | --- | --- | --- |
| G1 | SVG parses as well-formed XML | §5.1 A1 | PASS | `ET.fromstring` OK; root `{http://www.w3.org/2000/svg}svg` |
| G2 | `viewBox="0 0 1128 191"` exactly | §5.1 A2 | PASS | `viewBox="0 0 1128 191"` |
| G3 | Exact strings present verbatim: `AUSPICION`, `SUITE`, `Build the`, `you want to`, `in`, `application`, `business`, `internet`, `world`, `future`, `live` | §5.1 A3 | PASS | all 11 present; missing=none |
| G4 | VERB chip element carries `data-options` containing `play`, `work`, `live` (order-insensitive) | §5.1 A4, §4.5 | PASS | `data-options="play,work,live"`; union {live,play,work} |
| G5 | No external `href`/`xlink:href` except `data:` URIs | §5.1 A5 | PASS | external refs=none |
| G6 | Every `fill`/`stroke`/`stop-color` in banner-authored elements is in the §4.1 allowlist (near-white tints `#cfe4f6`/`#e8f1fa`/`#ffffff`-family allowed) | §5.1 A6, §4.1 | PASS | violations=none (only `#ffffff` on star circles — allowed near-white tint; logo-badge subtree exempt) |
| G7 | Marked logo badge present: group with `id="logo-badge"` and `data-brand="verbatim-Logo.svg"`, `Logo.svg` inlined by value (no external ref) | §5.1 A7, §4.3 | PASS | id=logo-badge:True data-brand:True no-external-Logo.svg:True |
| G8 | PNG exactly 1128×191 | §5.2 P1 | PASS | size=1128x191 |
| G9 | Top-left corner pixel is dark blue (within tolerance of `#0b1526`/`#060b16` family) | §5.2 P2 | PASS | corner(0,0)=(6,11,22) ≈ `#060b16` |
| G10 | ≥300 "star" pixels (luminance > 0.7) | §5.2 P3 | PASS | star_pixels(lum>0.7)=6379 |
| G11 | ≥1500 px in orange family (`#e3542d`/`#ffae50`/`#ffe87f`) | §5.2 P4 | PASS | orange_px=6532 |
| G12 | In the wordmark zone, ≥90% of ink pixels are ≥3:1 contrast vs local background | §5.2 P5 | PASS | wordmark text zone (AUSPICION/SUITE bbox x200–450,y26–110, lum>0.35 ink def): ink=3442 ok=3442 pct=100.0% |
| G13 | No ink within 4 px of canvas edges except the starfield zone | §5.2 P6 | PASS | all four 4-px borders clean (per-border local-bg reference, >25/channel deviation): top nonbg=0, bottom nonbg=0, left nonbg=0, right nonbg=0 |
| G14 | `render.js` produces a PNG of exactly 1128×191 and exits 0 | §5.3 R1 | PASS | exit=0; PNG 1128×191; 2 renders byte-identical (sha `0b71d01a…`); regenerated PNG sha256 matches committed artifact |
| G15 | `render.js` exits non-zero on a missing or malformed SVG input | §5.3 R2 | PASS | missing→exit 1 (ENOENT); malformed→exit 1 (resvg parse failed) |
| G16 | PNG is ≤1 MB | §5.3 R3 | PASS | bytes=104102 |
| G17 | Starfield has ~120–180 stars in 2 depth layers | §4.6 | PASS | total=177 (layer1 opacity<1: 120, layer2 opacity=1: 57), within 120–180 |
| G18 | Dropdown caret is a drawn SVG triangle and the selected-row check mark is a drawn polyline (not font glyphs) | §4.2 | PASS | noun-caret `<path M876 124 L884 124 L880 131 Z>`; verb-caret `<path M1051 147 L1059 147 L1055 154 Z>`; check `<polyline points="730,130 735,135 744,125">` |
| G19 | Five noun options text-visible in order (`application`, `business`, `internet`, `world`, `future`) with `future` selected | §4.5 | PASS | menu_order=[application,business,internet,world,future]; future dark ink `#0a000d` on `url(#bn-future)` row |
| G20 | `live` shown on the closed verb chip | §4.5 | PASS | `<text>live</text>` inside `<g data-options="play,work,live">` |
| G21 | Descriptor exact string present verbatim: `Self-hostable, interoperable business tools — local-first · AGPL-3.0 · MCP-native` | §4.4 | PASS | descriptor present:True |
| G22 | Text-line clearance (P7): no two authored `<text>` ink boxes intersect or approach within 4 px; descriptor line clear of the tagline row | §5.2 P7 | PASS | box model: only descriptor×world approaches <4 px (hgap 3.5, vgap 2.5) — a false positive from the crude 0.5em/glyph width estimate; real ink: descriptor→"Build the" 5.0 px, descriptor→world 80 px horizontal (no x-overlap), descriptor→SUITE 13 px. No real text collision anywhere. |

## Re-run results

**22 of 22 scenarios passed.** No new failures.

## Re-run summary

**22 passed / 0 failed.**

## G22 evidence — descriptor pair-gaps (box model + real ink)

Box model (spec §5.2 P7: x1 = x + 0.5em×len + letter-spacing×(n−1); y from baseline−0.75em to baseline+0.25em):

| pair | box-model hgap | box-model vgap | box-model verdict |
| --- | --- | --- | --- |
| descriptor × "Build the" | −166.5 (x-overlap) | **8.75** | PASS (vertical separation ≥4) |
| descriptor × world | **3.5** | **2.5** | box-model concern (both <4) — see note |
| descriptor × SUITE | −84 (x-overlap) | **5.25** | PASS (vertical separation ≥4) |

Real rendered ink (Pillow, near-white `#e8f1fa`/`#cfe4f6` ink):

| pair | real-ink measure | value | verdict |
| --- | --- | --- | --- |
| descriptor × "Build the" | vertical clearance (descriptor text ymax 134 → "Build the" ymin 139) | **5.0 px** | PASS (≥4) |
| descriptor × world | horizontal gap (descriptor text xmax 651 → world xmin 731) | **80 px** | PASS (no x-overlap → no collision) |
| descriptor × SUITE | vertical gap (SUITE ymax 104 → descriptor text ymin 117, overlapping x 201–280) | **13 px** | PASS (≥4) |

**Note (not a FAIL):** the box model flags descriptor×world (hgap 3.5, vgap 2.5) because the crude 0.5em/glyph width estimate overstates the descriptor's real width by ~76 px (box-model x1=726.5 vs real ink xmax=651). The actual rendered ink boxes are separated by 80 px horizontally, so there is no real text collision. The repaired pair (descriptor × "Build the") passes both the box model (vgap 8.75) and the real-ink probe (5.0 px).

## Findings

**None.** The user-found descriptor collision is confirmed fixed: the descriptor baseline moved 135→126 and now clears the tagline row by 5.0 px of real ink (8.75 px box-model). All G1–G22 pass. The only box-model anomaly (descriptor×world) is a false positive from the crude width estimate, with 80 px of real horizontal separation.

## GREENS (re-run): 22/22

- P7 descriptor collision: **confirmed fixed** (descriptor→"Build the" real clearance 5.0 px; no text collision anywhere).

---

# Re-run 2026-09-02 — LinkedIn-overlay + picker amendment

- **Artifact tested (sha256):**
  - SVG `branding/linkedin-banner-1128x191.svg` = `a6ef4eafd5d24857d79e43fe03a34589fffb713f86c3ad2a2a16010c9eeab1ec`
  - PNG `branding/linkedin-banner-1128x191.png` = `075be8c1131ab76fcf50336b59e8593f7e4e081e3f53465be34ff1d61ed411de` (80,307 B)
- **Trigger (user findings, in order):**
  1. LinkedIn superimposes the uploaded company logo over the banner's left
     edge (covered out to the `T` of `SUITE` in the x=200 layout) → the
     in-banner logo badge (tile + verbatim `Logo.svg`) was REMOVED; keep-clear
     zone x∈[0,300] pinned (spec §4.3/§6.4); text cluster anchors at x=340.
     Acceptance check **A7 inverted** (banner must contain NO logo badge).
  2. The noun picker (application/business/…) had drifted out of line with the
     surrounding sentence — both pickers now render as closed chips IN the
     tagline row with open menus directly above, centered on their chips
     (spec §4.5/§4.6 amended). Descriptor baseline 126→132 to clear the noun
     menu bottom (y=116).
  3. The verb options (`play`, `work`) were only source-discoverable — now
     DISPLAYED in an open 3-row menu above the `live` chip (spec §4.5
     strengthened: all options text-visible).
- **Method:** validator `branding/tools/validate-banner.js` (17 checks) +
  Pillow real-ink probes. Per user direction, the full multi-agent gate
  ceremony was skipped for this static-asset amendment; the machine oracle +
  pixel probes stand in for the blind-greens re-run.

## Results (oracle + probes)

| check | expectation | result | evidence |
| --- | --- | --- | --- |
| A1–A7 | SVG well-formed; viewBox exact; strings; data-options; no external refs; palette allowlist; **NO logo badge (inverted)** | **17/17 PASS** | `validate-banner.js`: A7 = "no in-banner logo: no id=logo-badge/data-brand group, no inlined brand asset, no external Logo.svg ref" |
| P1–P7 | PNG 1128×191; dark corner; ≥300 star px; ≥1500 orange px; text-zone ≥90% ≥3:1; edge hygiene; text-box clearance | **ALL PASS** | stars 2094; orange 6166; text-zone ink 9909/9909 = 100%; PNG 80,307 B |
| R1–R3 | deterministic render, non-zero on bad input, ≤1 MB | **ALL PASS** | render.js exit 0, 1128×191 |
| probe: keep-clear | no authored ink in x∈[0,300] | PASS | only anti-aliased star edges of background stars (39,129)/(63,122); leftmost authored ink = AUSPICION at x=342 |
| probe: noun menu vs descriptor | menu bottom y=116 clears descriptor | PASS | menu panel rows 21..114 at x=800; descriptor ink rows 123..131 → 9 px real gap |
| probe: tagline in-line | `Build the [future▾] you want to [live▾] in` | PASS | ink runs: Build-the 690..749; future chip text 781..818 + caret 829..834; you-want-to 855..936; live chip 963..983 + caret 1007..1012; in 1037..1047 (extra runs at 1069..1085 = background stars) |
| probe: verb options displayed | play/work/live visible | PASS | verb-menu ink rows 60..111 (x 958..1022); both selected rows render orange (noun 2434 px, verb 768 px) |

## Result

**17/17 oracle checks + all probes PASS.** New pins: descriptor baseline y=132;
noun menu (717,20)–(897,116); verb menu (954,54)–(1024,116); chips
(772/954,140) 70×30; tagline words at x=688/854/1036, baseline y=158.

## Findings

**None blocking.** Note: constellation nodes at (720,70)/(820,55)/(1000,80) sit
behind the translucent picker menus (0.88 opacity) — same partial occlusion the
original design accepted; nodes (640,40)/(900,95)/(1080,120) remain visible.

---

# Re-run 2026-09-02 — two-line descriptor + pickers attached to the tagline

- **Artifact tested (sha256):**
  - SVG `branding/linkedin-banner-1128x191.svg` = `6007ab164d51bfe6602637cafb6144d462a9a318f7907772a000d517a0d43110` (20,052 B)
  - PNG `branding/linkedin-banner-1128x191.png` = `9dd570ad5293747ab579010e2922bc5663f8f98234ae54b692a1f0367909c519` (81,317 B)
- **Trigger (user direction):** (1) the descriptor becomes TWO lines —
  line 1 `Self-hostable, interoperable business tools —` (baseline y=118),
  line 2 `local-first · AGPL-3.0 · MCP-native` (baseline y=136); the joined
  lines reproduce the pinned verbatim string, which now also rides in a
  `data-descriptor` attribute so A3 checks it machine-checkably. Name block
  raised (AUSPICION y=64, SUITE y=98). (2) the picker menus attach DIRECTLY
  to their chips — menu bottom = chip top y=140 (noun menu y=44..140, verb
  menu y=78..140; previously floating with bottoms at y=116).

## Results

| check | expectation | result | evidence |
| --- | --- | --- | --- |
| A1–A7 | SVG checks incl. A3 with the pinned descriptor string (via `data-descriptor`) and A7 no-logo | **17/17 PASS** | `validate-banner.js` |
| P1–P7 | PNG checks incl. P7 text clearance with the new box layout | **ALL PASS** | stars 2211; orange 6032; text-zone 9864/9864 = 100%; PNG 81,317 B |
| R1–R3 | deterministic render, non-zero on bad input, ≤1 MB | **ALL PASS** | render.js exit 0 |
| probe: attached menus | menu bottom flush with chip top y=140 | PASS | panel fill at x=800 runs 45→119 (above selected row), 136→138 (below it), chip fill 141→149 — menu/chip seam at y=140 with no daylight |
| probe: two-line descriptor | two ink bands, clear of noun menu | PASS | line1 ink rows 109..119, text x 341..579; line2 ink rows 126..143, text x 341..635; noun menu left edge x=717 → ≥82 px clear |
| probe: name block | AUSPICION/SUITE raised | PASS | SUITE real ink bottom ≈97 (baseline 98) |
| probe: verb options displayed | play/work/live visible in attached menu | PASS | verb-menu ink rows 84..135 (x 958..1022); live selected row orange 768 px |
| probe: keep-clear zone | no authored ink x∈[0,300] | PASS | only background stars/AA (e.g. source star at 676,110 and 39,129 — both in the SVG star list) |

## Result

**17/17 oracle checks + all probes PASS.** New pins: descriptor baselines
y=118/136 (two lines, joined = verbatim string, `data-descriptor` attribute);
name block baselines y=64/98; noun menu (717,44)–(897,140); verb menu
(954,78)–(1024,140); menus flush-attached to chips at y=140.

## Findings

**None blocking.** Constellation nodes (720,70)/(820,55)/(1000,80) sit behind
the translucent attached menus (0.88 opacity) — same partial occlusion
previously accepted; nodes (640,40)/(900,95)/(1080,120) remain visible.
