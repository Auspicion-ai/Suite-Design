# LinkedIn Company-Page Banner — Behavior/Design Contract

- **Status:** APPROVED via user go-ahead 2026-09-02 (the user answered the three
  design questions — format, tagline default, descriptor — which constitutes the
  go-ahead). This is the behavior/design contract for a single static banner
  deliverable; it is a documentation deliverable only — no code, no tests, no
  SVG/PNG authored here.
  **AMENDED 2026-09-02 (user-directed):** LinkedIn superimposes the company's
  uploaded logo over the banner (observed: it covers the banner out to the
  `T` of `SUITE` in the x=200 layout, i.e. a keep-clear zone of roughly
  x∈[0,~280] at full banner height on the left). The banner therefore
  **must not contain its own logo** (§4.3 replaces the verbatim-badge rule;
  §5.1 A7 inverted) and the text block moves right of that zone (§4.6).
  **AMENDED 2026-09-02, second pass (user findings):** (a) the noun picker had
  drifted out of line with the sentence — both pickers now render as closed
  chips IN the tagline row with open menus directly above them, centered on
  their chips (§4.5/§4.6); (b) the verb options (`play`, `work`) were only
  source-discoverable — ALL options must be text-visible in the rendered
  banner (§4.5); (c) the descriptor baseline moves to y=132 to clear the noun
  menu (bottom y=116).
  **AMENDED 2026-09-02, third pass (user direction):** (d) the descriptor is
  **TWO lines** (baselines y=118/y=136; name block raised to y=64/y=98) — the
  joined lines reproduce the pinned verbatim string, which is also carried
  machine-checkably in a `data-descriptor` attribute (§4.4, A3); (e) the
  picker menus attach **directly** to their chips (menu bottom = chip top
  y=140, no float gap) — noun menu y=44..140, verb menu y=78..140.
- **Tool lifecycle:** N/A — this is a brand/marketing asset for the suite, not a
  tool. It is governed by the four design constraints (D1–D4) as a cross-cutting
  brand artifact; the interconnection motif (§4.6) is a D3 expression.
- **Companion docs:** `docs/architecture-overview.md` (component registry §4,
  cross-cutting principles §6); `docs/decisions.md` (ACTIVE decisions, esp.
  D1–D4); `branding/tools/probe.js` (the measured contrast probe that grounds
  §3 and §4.3); `branding/tools/render.js` + `branding/tools/validate-banner.js`
  (downstream tooling pinned in §4.7).
- **Format:** compile-horizon-review (status / what the proposal asks /
  feasibility verdict / the contract / acceptance checks / gaps + costs-benefits
  / out of scope). This is a documentation deliverable only — no code, no tests.

---

## 1. Status

**APPROVED via user go-ahead 2026-09-02.**

The user answered the three design questions that gate this deliverable, and
that answer **is** the go-ahead:

1. **Format:** LinkedIn **company-page** banner, exactly **1128×191 px**
   (SVG master + PNG render).
2. **Tagline options-picker default:** **future** + **live** → the tagline reads
   **"Build the future you want to live in"**, with the other options visible as
   dropdown choices.
3. **Descriptor:** include a descriptor under the tagline (answered as
   one-line at go-ahead; amended 2026-09-02 to TWO lines — see the amendment
   notes above and §4.4).

The theme is pinned by the user: **sci-fi; blue/orange contrast; dark blue
starry-night background.**

This contract is the single source of truth for the banner. It pins the exact
palette tokens, type rules, layout zones, exact strings, chip mechanics, and
deliverable paths so that a TestWriter can derive every acceptance check (§5)
1:1 and an Implementer can produce the banner without further design decisions.

---

## 2. What the proposal asks

Produce one static LinkedIn company-page banner for the Auspicion Suite that:

- Is exactly **1128×191 px**, delivered as a self-contained SVG master plus a
  rasterized PNG render.
- Uses the pinned **sci-fi / blue-orange / dark-blue starry-night** theme.
- Contains **no in-banner logo**: LinkedIn overlays the company's uploaded logo
  on top of the banner, so the banner leaves LinkedIn's overlay zone clear and
  shows only the **company name** re-typeset in the banner's own display type
  (the provided `Brand.svg` wordmark is **not** used — see §4.3 and §6.1).
- Shows a **two-line descriptor** under the name (the joined lines reproduce
  the pinned verbatim string, §4.4).
- Shows the tagline **"Build the future you want to live in"** rendered as
  **webpage-style options-picker chips**: BOTH slots are **closed chips in the
  row** (`future`, `live`) with **open dropdown menus directly above them,
  centered on their chips, listing ALL options** — five noun rows and three
  verb rows, all text-visible in the rendered banner (§4.5).
- Is **machine-checkable**: a validator (`branding/tools/validate-banner.js`)
  must be able to verify both the SVG and the PNG against the acceptance list
  in §5.

**What this contract does NOT cover.** The banner's actual SVG/PNG content, the
validator, or the renderer — those are downstream units (TestWriter red →
Implementer green). The personal-profile 1584×396 variant, animation, and other
networks are out of scope (§7).

---

## 3. Feasibility verdict

**Verdict: PASS.**

The deliverable is a single static SVG + PNG render. It is fully feasible with
the installed tooling and the provided brand assets. The one substantive risk —
legibility of the provided wordmark on the dark starfield — was **measured** by
`branding/tools/probe.js` and is resolved by a design decision (§4.3), not left
open.

**Feasibility evidence (measured, `branding/tools/probe.js`, resvg raster +
WCAG contrast vs planned bg `#0b1526`):**

| Asset | Ink pixels ≥3:1 | Bottom-band mean contrast | Verdict |
| --- | --- | --- | --- |
| `Brand.svg` wordmark | **74.7%** | **3.82:1** | FAILS on the dark starfield — the wordmark's dark tail (`#170f6d`) drops below 3:1 against the dark bg. |
| `Logo.svg` icon | **23.1%** | — | Interior is intentionally dark; acceptable **only** inside its own tile. |

**Feasibility conditions / risks:**
1. **Wordmark legibility is RESOLVED by design** (§4.3): the banner contains
   **no logo at all** (LinkedIn overlays the uploaded company logo there), and
   **re-typesets the company
   name** in the banner's own type. `Brand.svg` is documented as reserved for
   light-background use and is **not** used in this banner.
2. **Type coverage is a known risk** (§6.2): the display face `Exoplanetaria`
   may lack lowercase/connective glyphs. The implementer must verify coverage
   and pin the final choice in the SVG comments; a drawn triangle/polyline is
   used for the caret and check mark to avoid missing-glyph risk (§4.5).
3. **Rendering is deterministic** (§4.7): `branding/tools/render.js` uses
   resvg-js (already installed in `branding/tools/node_modules`) and exits
   non-zero on failure, so the PNG is reproducible and the trio can be run.

**Conclusion.** Feasible. The only material risk (wordmark legibility) is
measured and resolved by a pinned design decision. No architectural blocker.

---

## 4. The contract

### 4.1 Palette tokens (pin these; derived from the assets' own gradients)

All fill/stroke/stop-color values in BANNER-AUTHORED elements **must** come
from this allowlist (§5 A6). Near-white text tints are allowed (§5 A6). There
is no brand-asset exemption anymore: since the 2026-09-02 amendment the banner
contains **no inlined brand asset** (§4.3), so every color in the file is
banner-authored and allowlist-checked.

| Token | Hex | Role |
| --- | --- | --- |
| `bg-deep` | `#060b16` | Deepest background (outer starfield). |
| `bg-base` | `#0b1526` | Base background (probe reference). |
| `panel` | `#0e2036` | Panel fill, ≈88% opacity. |
| `blue-structural` | `#1b5165` | Structural blue — lines, borders, glow. |
| `blue-glow` | `#2e6f8e` | Blue glow / border highlight. |
| `blue-text` | `#cfe4f6` | Light blue text. |
| `near-white` | `#e8f1fa` | Near-white text. |
| `orange-core` | `#e3542d` | Orange core (selected chip fill). |
| `orange-warm` | `#ffae50` | Orange warm (accent). |
| `gold` | `#ffe87f` | Gold highlight. |
| `ink-dark` | `#0a000d` | Ink-dark text on orange fills. |

**Legibility rule (pin):** ALL text ink must be **≥3:1 contrast vs its local
background**. Measured: gold `#ffe87f` ≈11:1 and orange `#e3542d` ≈4.8:1 on
`bg-base` both pass. Pure `#1b5165` blue (≈2.1:1) is **banned as text ink** —
blue is for glow, lines, and borders only.

### 4.2 Type rules

- **Display face:** `Exoplanetaria` (installed at
  `/usr/share/fonts/truetype/custom/Exoplanetaria-gxxJ5.ttf`; family name
  "Exoplanetaria", verified via `fc-scan`).
- **Secondary face:** Lato (system) or DejaVu Sans as fallback if Exoplanetaria
  lacks lowercase/connective glyphs.
- **Coverage verification (pin):** the implementer must verify Exoplanetaria's
  glyph coverage for the exact strings in §4.4 (e.g. render-and-check, or
  per-glyph fallback). `fontTools` is **not** available; do not rely on it. The
  final per-string face choice must be pinned in the SVG comments.
- **Face assignment (pin):** the **company name** and the **picker values**
  (the five noun options + three verb options) use the **display face**. The
  **connective tagline words** ("Build the", "you want to", "in") may use the
  display face if it has full coverage, else the secondary face.
- **Drawn glyphs (pin):** the dropdown **caret** is a **drawn SVG triangle**
  (not a font glyph); the **selected-row check mark** is a **drawn polyline**
  (not a font glyph). This avoids missing-glyph risk.

### 4.3 Logo / wordmark treatment (decision, amended 2026-09-02)

- **The banner contains NO logo.** LinkedIn superimposes the company's
  uploaded logo over the banner (observed on the live page: the overlay covers
  the banner out to the `T` of `SUITE` in the old x=200 layout — a keep-clear
  zone of roughly **x∈[0,~280] at full banner height** on the left edge). Any
  logo drawn inside the banner is redundant at best and covered/doubled at
  worst. The **LinkedIn overlay keep-clear zone** is pinned as
  **x∈[0,300], all y**: no text, no logo, no panel/chip ink may be authored
  there (background starfield/nebula is fine).
- The **company name is re-typeset** in the banner's own display type,
  starting at **x=340** (clear of the keep-clear zone). The provided
  `Brand.svg` wordmark is **NOT used** in this banner (probe: only 74.7% of
  wordmark ink ≥3:1 on the dark starfield; bottom band mean 3.82:1 — the dark
  tail `#170f6d` fails). `Brand.svg` is documented as **reserved for
  light-background use**.
- **Decision record:** this supersedes the original verbatim-badge rule (see
  §6.1 and §6.4). It is a documentation/design decision, not a defect in
  `Logo.svg` or `Brand.svg`.

### 4.4 Exact strings (verbatim, contractual)

- **Company name:** `Auspicion Suite`. Display treatment (pin): **stacked**
  `AUSPICION` / `SUITE` (two lines, display face, near-white/light-blue text).
- **Descriptor (exact, TWO lines as of 2026-09-02):**
  line 1 = `Self-hostable, interoperable business tools —`
  line 2 = `local-first · AGPL-3.0 · MCP-native`
  Joined with a single space these reproduce the pinned verbatim string
  `Self-hostable, interoperable business tools — local-first · AGPL-3.0 ·
  MCP-native`, which is ALSO carried machine-checkably in a
  `data-descriptor` attribute on the descriptor group (§4.6 left cluster;
  checkable via A3). Line baselines are pinned in §4.6.
- **Tagline skeleton (exact):** `Build the ⟨NOUN⟩ you want to ⟨VERB⟩ in`
  where the bracketed slots are rendered as options-picker chips.

### 4.5 Chip mechanics (pin, amended 2026-09-02 — menus attached; all options displayed)

Both pickers render as **closed chips in the tagline row** (baseline y=158,
chips y=140..170) with their **open menus DIRECTLY ATTACHED above them — menu
bottom = chip top (y=140), no float gap — centered on their chips**: the
sentence reads in-line, `Build the ⟨future ▾⟩ you want to ⟨live ▾⟩ in`.

- **NOUN picker:** open menu (x=717..897, **y=44..140**, 14px rows at
  baselines 56/75/94/113) lists the options EXACTLY, in this order:
  `application`, `business`, `internet`, `world`, `future`. **`future`** is
  the **selected row** (orange gradient fill y=120..136, dark ink, drawn
  check mark + drawn caret). The in-row chip (x=772..842, y=140..170) shows
  `future` + drawn caret.
- **VERB picker:** open menu (x=954..1024, **y=78..140**, rows at baselines
  94/113) lists ALL options `play`, `work`, `live`; **`live`** is the
  **selected row** (orange gradient y=120..136, dark ink, drawn check mark +
  drawn caret). The in-row chip (x=954..1024, y=140..170) shows `live` +
  drawn caret.
- **Testability (pin):** the VERB picker group carries
  `data-options="play,work,live"` (checkable by a test parsing the SVG
  source, §5 A4); the descriptor's verbatim string rides in
  `data-descriptor` (§4.4, A3).
- **Text-visibility rule (pin, strengthened 2026-09-02):** ALL five noun
  options and ALL three verb options must be **text-visible in the rendered
  banner** (menu rows). The verb options are no longer allowed to be
  source-only (`data-options`-discoverable) — the user requires them
  displayed, same as the noun options.

### 4.6 Layout zones (pin numbers, amended 2026-09-02)

Canvas **1128×191**. Safe zone for all text: **x∈[24,1104], y∈[20,171]**
(LinkedIn crops a few px on mobile). Background starfield is **full-bleed**
(stars may touch edges; text may not). LinkedIn overlay keep-clear zone:
**x∈[0,300], all y** — no text/logo/panel ink (§4.3).

| Zone | Bounds (pin) | Content |
| --- | --- | --- |
| LinkedIn overlay keep-clear | **x∈[0,300], all y** | NOTHING authored (starfield/nebula background only) — LinkedIn superimposes the company logo here. |
| Left text cluster | name/suite/descriptor anchored at **x=340** | Stacked `AUSPICION`/`SUITE` (baselines y=64/y=98) + two-line descriptor (baselines **y=118/y=136**; real ink ends x≈579/635, clear of the noun menu at x=717). |
| Right cluster | noun picker menu **(717,44)–(897,140)** and verb picker menu **(954,78)–(1024,140)**, each attached flush to its chip; tagline row baseline **y=158** with in-row chips (noun 772..842, verb 954..1024; both y=140..170) | NOUN picker (open menu + `future` chip), VERB picker (open menu + `live` chip) — see §4.5. |
| Background | full-bleed | Starfield, constellation. |

- **Starfield (pin):** ~120–180 stars in **2 depth layers**; one subtle
  **constellation polyline with orange node dots** on the **right half**
  (interconnection motif per D3 — say so in the SVG comments).

### 4.7 Deliverables (pin paths + properties)

| Path | Properties |
| --- | --- |
| `branding/linkedin-banner-1128x191.svg` | Self-contained SVG. No external file refs; **no inlined brand asset** (§4.3); fonts referenced by family name with fallbacks; `viewBox="0 0 1128 191"`. |
| `branding/linkedin-banner-1128x191.png` | Rasterized at exactly **1128×191** via `branding/tools/render.js` (resvg-js, already installed in `branding/tools/node_modules`), **≤1 MB**. |
| `branding/tools/render.js` | Renders the SVG to the PNG. Deterministic; exits non-zero on failure. |
| `branding/tools/validate-banner.js` | The TestWriter authors this **FIRST** (red). Validates BOTH files against §5. |
| `branding/linkedin-banner-greens.md` | BlindTestWriter artifact (later pass; listed as downstream, **not** authored by the implementer). |

---

## 5. Acceptance checks

The TestWriter derives `branding/tools/validate-banner.js` 1:1 from this list.
Each check is objective and machine-checkable. Thresholds are pinned; refine
only if a check proves non-deterministic, and record the refinement as a spec
decision.

### 5.1 SVG checks (A1..An)

- **A1 — XML parses.** The SVG parses as well-formed XML.
- **A2 — viewBox.** `viewBox="0 0 1128 191"` exactly.
- **A3 — exact strings present.** The SVG source contains, verbatim:
  `AUSPICION`, `SUITE`, `Build the`, `you want to`, `in`, the five noun options
  (`application`, `business`, `internet`, `world`, `future`), `live`, and the
  pinned descriptor string (carried in the `data-descriptor` attribute, §4.4 —
  the rendered descriptor is two lines whose joined text reproduces it).
- **A4 — verb options discoverable.** The VERB picker group carries
  `data-options` containing `play`, `work`, `live` (order-insensitive); the
  rendered banner additionally displays all three as menu rows (§4.5).
- **A5 — no external refs.** No external `href`/`xlink:href` except `data:`
  URIs.
- **A6 — palette allowlist (banner-authored scope).** Every `fill`/`stroke`/
  `stop-color` value in the SVG is in the §4.1 allowlist
  (near-white text tints allowed: `#cfe4f6`, `#e8f1fa`, and `#ffffff`-family
  near-whites). Since the 2026-09-02 amendment there is no brand-asset
  exemption — the file contains no inlined brand asset (§4.3), so the whole
  file is allowlist-checked.
- **A7 — NO in-banner logo (inverted 2026-09-02).** The SVG must **not**
  contain a logo badge: no group carrying `id="logo-badge"` or
  `data-brand="verbatim-Logo.svg"`, no inlined `Logo.svg` content, and **no
  external file reference** to `Logo.svg` (or to any brand asset). The banner
  is text-and-artwork only; LinkedIn supplies the logo overlay itself (§4.3).

### 5.2 PNG checks (P1..Pn) — via python3/Pillow subprocess

- **P1 — exact size.** 1128×191.
- **P2 — dark-blue corner sample.** The top-left corner pixel is dark blue
  (within tolerance of `#0b1526`/`#060b16` family).
- **P3 — starfield.** ≥300 "star" pixels (high luminance, e.g. luminance > 0.7).
- **P4 — orange ink.** ≥1500 px in the orange family (`#e3542d`/`#ffae50`/
  `#ffe87f`).
- **P5 — text-zone ink.** In the text zone (right of the LinkedIn overlay
  keep-clear zone: x∈[330,1104], y∈[20,171]), ≥90% of ink pixels are ≥3:1
  contrast vs local background.
- **P6 — edge clearance.** No ink within 4 px of the canvas edges except the
  starfield zone.
- **P7 — text-line clearance.** No two authored `<text>` elements' approximate
  ink boxes intersect or approach within 4 px (box model: width ≈ 0.5em × glyph
  count + letter-spacing × (n−1), box y from baseline − 0.75em to baseline +
  0.25em; text elements inside the same menu/chip group are exempt only pairwise
  where the spec pins their 22px row rhythm). Verify no overlap between the
  descriptor line and the tagline row.

### 5.3 Render reproducibility (R1..Rn)

- **R1 — deterministic render.** `branding/tools/render.js` produces a PNG of
  exactly 1128×191 and exits 0.
- **R2 — failure mode.** `branding/tools/render.js` exits non-zero on a missing
  or malformed SVG input.
- **R3 — size cap.** The PNG is ≤1 MB.

---

## 6. Gaps + costs-benefits

### 6.1 Wordmark asset exclusion (decision)

**Gap:** the provided `Brand.svg` wordmark is not legible on the dark starfield
(probe: 74.7% of ink ≥3:1; bottom band mean 3.82:1; dark tail `#170f6d` fails).

**Decision:** the banner re-typesets the company name in its own display type;
`Brand.svg` is reserved for light-background use. **Cost:** the banner does not
use the official wordmark asset, so the re-typeset name must match the brand's
display face. **Benefit:** guaranteed ≥3:1 legibility on the dark theme, which
is the whole point of the banner. This is a design decision, not a defect in
`Brand.svg`. (Amended 2026-09-02: the banner also no longer inlines `Logo.svg`
— see §6.4.)

### 6.2 Exoplanetaria coverage risk (decision)

**Gap:** the display face may lack lowercase/connective glyphs.

**Decision:** the implementer verifies coverage and pins the final per-string
face choice in the SVG comments; connective words fall back to Lato/DejaVu Sans;
the caret and check mark are drawn shapes, not font glyphs. **Cost:** a small
verification step and a possible mixed-face tagline. **Benefit:** no missing-glyph
rendering in the deliverable.

### 6.3 Mobile-crop safe-zone note

**Gap:** LinkedIn crops a few px on mobile.

**Decision:** all text lives in the safe zone x∈[24,1104], y∈[20,171];
only the starfield is full-bleed. **Cost:** a slightly inset layout. **Benefit:**
no text is cropped on mobile.

### 6.4 LinkedIn logo overlay / no in-banner logo (decision, 2026-09-02)

**Gap:** LinkedIn superimposes the company's uploaded logo over the banner on
the live page. Observed on the deployed banner: the overlay covers the banner
out to the `T` of `SUITE` in the old x=200 layout — i.e. a left-edge zone of
roughly x∈[0,~280] — hiding the in-banner badge area and the text block that
started at x=200. Drawing the logo inside the banner is therefore redundant
(doubled under the overlay) and any text in that zone is unreadable.

**Decision:** (a) the banner contains **no logo** — the inlined `Logo.svg`
badge tile is removed entirely, and A7 is inverted to check its ABSENCE;
(b) a keep-clear zone **x∈[0,300], all y** is pinned where no
text/logo/panel ink may be authored (background starfield/nebula allowed);
(c) the text block anchors at **x=340**; (d) both pickers render as closed
chips in the tagline row (noun chip 772..842, verb chip 954..1024,
y=140..170) with open menus **directly attached** above, centered on their
chips (menu bottom = chip top y=140; noun 717..897 y=44..140; verb
954..1024 y=78..140) so every option is text-visible and the pickers read
in-line with the sentence; (e) the descriptor is **two lines**
(baselines y=118/y=136, name block raised to y=64/y=98; verbatim string
preserved via `data-descriptor`, §4.4). **Cost:** the left ~300px of the
banner is decorative-only, the composition shifts right, and the name block
sits 6px higher. **Benefit:** LinkedIn's logo overlay lands on clean
starfield instead of covering the name/descriptor, there is no duplicated
logo, the pickers read as part of the sentence with all options visible and
attached, and the descriptor breathes on two lines. This supersedes the
verbatim-badge exemption in the original BRAND-BANNER-THEMING decision (see
`docs/decisions.md`).

---

## 7. Out of scope

- **Personal-profile banner** (1584×396 variant) — not in this contract.
- **Animation** — the banner is static.
- **Other networks** (Twitter/X, GitHub, etc.) — LinkedIn company-page only.
- **`Brand.svg` rework** — improving the wordmark's dark-theme legibility is a
  separate brand-asset task, not part of this banner.
- **The banner's actual SVG/PNG, the validator, and the renderer** — downstream
  units (TestWriter red → Implementer green), not authored here.
