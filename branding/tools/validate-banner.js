#!/usr/bin/env node
// validate-banner.js — TestWriter RED validator for the LinkedIn company-page
// banner. Derives every acceptance check 1:1 from docs/specs/linkedin-banner.md
// §5 (SVG A1..A7, PNG P1..P6, render R1..R3, text-clearance P7). Run from branding/tools/:
//   node validate-banner.js
// Exits 0 only if ALL checks pass; otherwise prints the RED SET and exits 1.
//
// Amended 2026-09-02 (spec amendment: LinkedIn overlays the uploaded company
// logo over the banner): A7 is INVERTED — the banner must contain NO logo
// badge (no id="logo-badge" / data-brand group, no inlined brand asset, no
// external brand-asset ref); the palette scan (A6) now covers the whole file;
// the P5 text zone starts at x=330, right of the pinned LinkedIn overlay
// keep-clear zone x∈[0,300].
//
// This is the TestWriter artifact: it is authored FIRST (red) from the spec
// ONLY. It does NOT implement the banner, does NOT create any SVG/PNG, and does
// NOT write the renderer (branding/tools/render.js belongs to the Implementer).
//
// Missing deliverables (banner SVG/PNG, render.js) are reported as check
// FAILURES with clear reasons — the script never crashes before reporting every
// check.

"use strict";

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const TOOLS = __dirname;
const ROOT = path.resolve(TOOLS, "..", "..");
const SVG = path.join(ROOT, "branding", "linkedin-banner-1128x191.svg");
const PNG = path.join(ROOT, "branding", "linkedin-banner-1128x191.png");
const RENDER = path.join(TOOLS, "render.js");

const results = []; // { id, pass, reason }

function check(id, pass, reason) {
  results.push({ id, pass, reason });
  console.log(`${pass ? "PASS" : "FAIL"}  ${id} — ${reason}`);
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// A1: tiny hand parser for well-formed XML (no new npm installs).
function isWellFormedXML(src) {
  let s = src.replace(/<!--[\s\S]*?-->/g, ""); // strip comments
  s = s.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, ""); // strip CDATA
  // unescaped '&' not part of an entity => malformed
  if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(s)) return false;
  const tagRe = /<\/?[a-zA-Z][^>]*>/g;
  const stack = [];
  let m;
  while ((m = tagRe.exec(s)) !== null) {
    const tag = m[0];
    if (tag.startsWith("</")) {
      const name = tag.slice(2, -1).trim().split(/\s/)[0];
      if (stack.length === 0) return false;
      if (stack.pop() !== name) return false;
    } else if (tag.endsWith("/>")) {
      // self-closing: ok
    } else {
      const name = tag.slice(1).trim().split(/\s/)[0];
      stack.push(name);
    }
  }
  return stack.length === 0;
}

// Normalize a hex color to 6 lowercase hex digits (no '#'), or null if not hex.
function parseHex(v) {
  v = v.replace(/^#/, "");
  if (v.length === 3) v = v.split("").map((c) => c + c).join("");
  if (v.length === 6) return v;
  if (v.length === 8) return v.slice(0, 6); // drop alpha
  return null;
}

// A6: near-white text tint allowance — all channels >= 230 (0xE6).
function isNearWhite(hex6) {
  const r = parseInt(hex6.slice(0, 2), 16);
  const g = parseInt(hex6.slice(2, 4), 16);
  const b = parseInt(hex6.slice(4, 6), 16);
  return r >= 230 && g >= 230 && b >= 230;
}

// A6: the §4.1 palette allowlist (6-digit lowercase, no '#').
const PALETTE = new Set([
  "060b16", // bg-deep
  "0b1526", // bg-base
  "0e2036", // panel
  "1b5165", // blue-structural
  "2e6f8e", // blue-glow
  "cfe4f6", // blue-text
  "e8f1fa", // near-white
  "e3542d", // orange-core
  "ffae50", // orange-warm
  "ffe87f", // gold
  "0a000d", // ink-dark
]);

// Non-color keywords that are legal in fill/stroke/stop-color.
const NON_COLOR_KEYWORDS = new Set([
  "none",
  "currentcolor",
  "inherit",
  "transparent",
]);

// ---------------------------------------------------------------------------
// SVG checks (A1..A7)
// ---------------------------------------------------------------------------

const svgExists = fs.existsSync(SVG);
let svgSrc = "";
if (svgExists) {
  try {
    svgSrc = fs.readFileSync(SVG, "utf8");
  } catch (e) {
    check("A1", false, `SVG unreadable: ${e.message}`);
    svgExists = false;
  }
}

if (!svgExists) {
  check("A1", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
  check("A2", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
  check("A3", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
  check("A4", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
  check("A5", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
  check("A6", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
  check("A7", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
} else {
  // A1 — XML parses as well-formed XML.
  check("A1", isWellFormedXML(svgSrc), "SVG parses as well-formed XML");

  // A2 — viewBox="0 0 1128 191" exactly; width/height, if present, exact.
  const vbOk = /viewBox="0 0 1128 191"/.test(svgSrc);
  const wOk = !/width="[^"]*"/.test(svgSrc) || /width="1128"/.test(svgSrc);
  const hOk = !/height="[^"]*"/.test(svgSrc) || /height="191"/.test(svgSrc);
  check(
    "A2",
    vbOk && wOk && hOk,
    vbOk && wOk && hOk
      ? 'viewBox="0 0 1128 191" exact (width/height 1128/191 if present)'
      : `viewBox/width/height not exact (viewBox ok=${vbOk}, width ok=${wOk}, height ok=${hOk})`
  );

  // A3 — exact strings present, verbatim. The pinned descriptor string is
  // carried machine-checkably in the data-descriptor attribute (spec §4.4:
  // the rendered descriptor is TWO lines whose joined text reproduces it).
  const requiredStrings = [
    "AUSPICION",
    "SUITE",
    "Build the",
    "you want to",
    "in",
    "application",
    "business",
    "internet",
    "world",
    "future",
    "live",
    "Self-hostable, interoperable business tools — local-first · AGPL-3.0 · MCP-native",
  ];
  const missing = requiredStrings.filter((s) => !svgSrc.includes(s));
  check(
    "A3",
    missing.length === 0,
    missing.length === 0
      ? "all exact strings present (AUSPICION, SUITE, Build the, you want to, in, application, business, internet, world, future, live, pinned descriptor via data-descriptor)"
      : `missing exact strings: ${missing.join(", ")}`
  );

  // A4 — VERB chip carries data-options containing play, work, live (order-insensitive).
  const doMatch = svgSrc.match(/data-options="([^"]*)"/);
  let a4Ok = false;
  let a4Reason = "no data-options attribute found on any element";
  if (doMatch) {
    const opts = doMatch[1].split(",").map((s) => s.trim());
    const hasAll = ["play", "work", "live"].every((o) => opts.includes(o));
    a4Ok = hasAll;
    a4Reason = hasAll
      ? `data-options="${doMatch[1]}" contains play, work, live`
      : `data-options="${doMatch[1]}" missing one of play/work/live`;
  }
  check("A4", a4Ok, a4Reason);

  // A5 — no external href/xlink:href except data: URIs; no file:// refs.
  const hrefs = [];
  const hrefRe = /(?:href|xlink:href)="([^"]*)"/g;
  let hm;
  while ((hm = hrefRe.exec(svgSrc)) !== null) hrefs.push(hm[1]);
  const badHrefs = hrefs.filter((h) => h !== "" && !h.startsWith("data:"));
  const hasFileRef = /file:\/\//.test(svgSrc);
  const a5Ok = badHrefs.length === 0 && !hasFileRef;
  check(
    "A5",
    a5Ok,
    a5Ok
      ? "no external hrefs (only data: URIs), no file:// refs"
      : `external refs found: ${badHrefs.join(", ")}${hasFileRef ? "; file:// ref present" : ""}`
  );

  // A6 — palette allowlist for every fill/stroke/stop-color in the SVG.
  // Spec amendment 2026-09-02: the banner contains NO inlined brand asset
  // (the verbatim-logo badge was removed — LinkedIn overlays the uploaded
  // company logo instead), so the whole file is banner-authored and
  // allowlist-checked; there is no exemption span anymore.
  const scanned = svgSrc;
  const colorAttrs = ["fill", "stroke", "stop-color"];
  const badColors = [];
  for (const attr of colorAttrs) {
    const re = new RegExp(`${attr}="([^"]*)"`, "g");
    let cm;
    while ((cm = re.exec(scanned)) !== null) {
      const raw = cm[1].trim().toLowerCase();
      if (NON_COLOR_KEYWORDS.has(raw) || raw.startsWith("url(")) continue;
      const hex = parseHex(raw);
      if (hex === null) {
        badColors.push(`${attr}="${raw}" (not a hex token)`);
        continue;
      }
      if (!PALETTE.has(hex) && !isNearWhite(hex)) {
        badColors.push(`${attr}="#${hex}"`);
      }
    }
  }
  check(
    "A6",
    badColors.length === 0,
    badColors.length === 0
      ? "all fill/stroke/stop-color values in §4.1 allowlist (near-white tints allowed; no brand-asset exemption — file contains no inlined brand asset)"
      : `off-palette colors: ${badColors.join(", ")}`
  );

  // A7 — NO in-banner logo (inverted 2026-09-02): the SVG must NOT contain a
  // logo badge group (id="logo-badge" / data-brand="verbatim-Logo.svg"), must
  // not reference Logo.svg (or any brand asset) as an external file ref, and
  // must not embed a raster image of the logo. LinkedIn supplies the logo
  // overlay itself (spec §4.3/§6.4).
  const badgeGroup = /<g\b[^>]*\bid="logo-badge"/.test(svgSrc);
  const badgeMarked = /data-brand="verbatim-Logo\.svg"/.test(svgSrc);
  const logoFileRef = /(?:href|xlink:href)="[^"]*Logo\.svg"/.test(svgSrc);
  const logoImageTag = /<\s*image\b[^>]*(?:href|xlink:href)\s*=\s*"[^"]*Logo/i.test(svgSrc);
  const a7Ok = !badgeGroup && !badgeMarked && !logoFileRef && !logoImageTag;
  check(
    "A7",
    a7Ok,
    a7Ok
      ? "no in-banner logo: no id=\"logo-badge\"/data-brand group, no inlined brand asset, no external Logo.svg ref"
      : `banner must contain NO logo (LinkedIn overlays it): logo-badge group=${badgeGroup}, data-brand marker=${badgeMarked}, external Logo.svg ref=${logoFileRef}, embedded logo image=${logoImageTag}`
  );
}

// ---------------------------------------------------------------------------
// PNG checks (P1..P6) — via python3/Pillow subprocess
// ---------------------------------------------------------------------------

const pngExists = fs.existsSync(PNG);

if (!pngExists) {
  check("P1", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
  check("P2", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
  check("P3", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
  check("P4", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
  check("P5", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
  check("P6", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
} else {
  const py = `
import sys, json
from PIL import Image
im = Image.open(${JSON.stringify(PNG)}).convert("RGB")
W, H = im.size
px = im.load()
def lum(rgb):
    def ch(c):
        c = c / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)
def isOrange(rgb):
    r, g, b = rgb
    return r > 200 and r > g and g > b and b < 150
corner = px[0, 0]
stars = 0
orange = 0
# Text zone: safe zone to the right of the LinkedIn overlay keep-clear zone.
# LinkedIn superimposes the uploaded company logo over the left edge of the
# banner (observed: covers out to ~x=280), so the keep-clear zone is x in
# [0,300] (spec 4.3/6.4) and authored text starts at x=340.
# Text zone: x in [330,1104], y in [20,171] (safe zone right of the overlay).
WZ = (330, 20, 1104, 171)  # x0, y0, x1, y1
ink_total = 0
ink_ok = 0
Lbg = lum((0x0b, 0x15, 0x26))  # bg-base #0b1526 (probe reference)
border_nonstar_ink = 0
for y in range(H):
    for x in range(W):
        rgb = px[x, y]
        L = lum(rgb)
        if L > 0.7:
            stars += 1
        if isOrange(rgb):
            orange += 1
        is_ink = (L > 0.2) or isOrange(rgb)
        in_border = (x < 4 or x > W - 5 or y < 4 or y > H - 5)
        if in_border and is_ink and not (L > 0.7):
            border_nonstar_ink += 1
        if WZ[0] <= x < WZ[2] and WZ[1] <= y < WZ[3]:
            if is_ink:
                ink_total += 1
                c = (max(L, Lbg) + 0.05) / (min(L, Lbg) + 0.05)
                if c >= 3.0:
                    ink_ok += 1
print(json.dumps({
    "size": [W, H],
    "corner": list(corner),
    "stars": stars,
    "orange": orange,
    "wz_ink": ink_total,
    "wz_ok": ink_ok,
    "border_nonstar_ink": border_nonstar_ink,
}))
`;
  let data;
  try {
    data = JSON.parse(execSync(`python3 -c '${py}'`, { encoding: "utf8" }).trim());
  } catch (e) {
    check("P1", false, `python3/Pillow probe failed: ${e.message}`);
    check("P2", false, "python3/Pillow probe failed");
    check("P3", false, "python3/Pillow probe failed");
    check("P4", false, "python3/Pillow probe failed");
    check("P5", false, "python3/Pillow probe failed");
    check("P6", false, "python3/Pillow probe failed");
    data = null;
  }

  if (data) {
    // P1 — exact size 1128x191.
    const p1 = data.size[0] === 1128 && data.size[1] === 191;
    check("P1", p1, p1 ? "PNG is exactly 1128x191" : `PNG size is ${data.size[0]}x${data.size[1]}, expected 1128x191`);

    // P2 — top-left corner pixel is dark blue (within #0b1526/#060b16 family).
    const [r, g, b] = data.corner;
    const p2 = b > r && b > g && b < 80 && r < 60;
    check("P2", p2, p2 ? `corner pixel rgb(${r},${g},${b}) is dark blue` : `corner pixel rgb(${r},${g},${b}) is not dark blue`);

    // P3 — >=300 star pixels (luminance > 0.7).
    const p3 = data.stars >= 300;
    check("P3", p3, p3 ? `${data.stars} star pixels (>=300)` : `${data.stars} star pixels, expected >=300`);

    // P4 — >=1500 orange-family pixels.
    const p4 = data.orange >= 1500;
    check("P4", p4, p4 ? `${data.orange} orange-family pixels (>=1500)` : `${data.orange} orange-family pixels, expected >=1500`);

    // P5 — text zone: >=90% of ink pixels are >=3:1 contrast vs local bg.
    const p5 = data.wz_ink > 0 && data.wz_ok / data.wz_ink >= 0.9;
    check(
      "P5",
      p5,
      p5
        ? `${data.wz_ok}/${data.wz_ink} text-zone ink pixels >=3:1 (>=90%)`
        : `${data.wz_ok}/${data.wz_ink} text-zone ink pixels >=3:1, expected >=90%`
    );

    // P6 — no non-star ink within 4px of canvas edges.
    const p6 = data.border_nonstar_ink === 0;
    check(
      "P6",
      p6,
      p6
        ? "no non-star ink within 4px of canvas edges"
        : `${data.border_nonstar_ink} non-star ink pixels within 4px of canvas edges`
    );
  }
}

// ---------------------------------------------------------------------------
// P7 — pairwise text-box clearance (source-level, deterministic).
// Box model (spec §5.2 P7): for each authored <text> element,
//   x0 = x, x1 = x + 0.5*font-size*len(text) + letter-spacing*(len(text)-1),
//   y0 = y - 0.75*font-size, y1 = y + 0.25*font-size.
// Clearance rule: FAIL if two boxes intersect (gap 0) OR the gap between them
// is < 4px. The gap is the standard AABB distance: the separation on the axis
// of separation when the boxes are disjoint on one axis (so horizontally
// separated words on the same tagline row are measured by their x-gap, not
// their y-overlap), and the Euclidean distance when disjoint on both axes.
// Known-good spacing this must NOT flag: menu rows 19px apart at font-size 14
// (gap 5), AUSPICION/SUITE (gap 5), SUITE/descriptor-line-1 (gap 4.25),
// descriptor lines (gap 5), descriptor-line-2/tagline row (dy 6.75),
// noun-menu future row vs world (gap 5), verb-menu rows (gap 5), chip-row
// words (x-gap >= 12).
// ---------------------------------------------------------------------------
if (!svgExists) {
  check("P7", false, "SVG file missing: branding/linkedin-banner-1128x191.svg");
} else {
  const textRe = /<\s*text\b([^>]*)>([\s\S]*?)<\/text\s*>/g;
  const els = [];
  let tm;
  while ((tm = textRe.exec(svgSrc)) !== null) {
    const attrs = tm[1];
    const content = tm[2].replace(/<[^>]*>/g, "").trim();
    if (content.length === 0) continue; // skip empty text elements
    const get = (name) => {
      const am = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`).exec(attrs);
      return am ? am[1] : null;
    };
    const x = parseFloat(get("x"));
    const y = parseFloat(get("y"));
    const fs = parseFloat(get("font-size"));
    const lsRaw = get("letter-spacing");
    const ls = lsRaw ? parseFloat(lsRaw) : 0;
    if (isNaN(x) || isNaN(y) || isNaN(fs)) continue;
    els.push({ text: content, len: content.length, x, y, fs, ls });
  }
  const box = (e) => ({
    x0: e.x,
    x1: e.x + 0.5 * e.fs * e.len + e.ls * (e.len - 1),
    y0: e.y - 0.75 * e.fs,
    y1: e.y + 0.25 * e.fs,
  });
  const gap = (a, b) => {
    const dx = Math.max(a.x0 - b.x1, b.x0 - a.x1, 0);
    const dy = Math.max(a.y0 - b.y1, b.y0 - a.y1, 0);
    if (dx === 0 && dy === 0) return 0; // intersect (overlap on both axes)
    if (dx === 0) return dy; // overlap on x, separated on y
    if (dy === 0) return dx; // overlap on y, separated on x
    return Math.hypot(dx, dy); // separated on both axes
  };
  const boxes = els.map(box);
  const offenders = [];
  for (let i = 0; i < els.length; i++) {
    for (let j = i + 1; j < els.length; j++) {
      const g = gap(boxes[i], boxes[j]);
      if (g < 4) {
        offenders.push(
          `"${els[i].text}"×"${els[j].text}" gap=${g.toFixed(2)}px ` +
            `(A x[${boxes[i].x0.toFixed(1)},${boxes[i].x1.toFixed(1)}] ` +
            `y[${boxes[i].y0.toFixed(2)},${boxes[i].y1.toFixed(2)}], ` +
            `B x[${boxes[j].x0.toFixed(1)},${boxes[j].x1.toFixed(1)}] ` +
            `y[${boxes[j].y0.toFixed(2)},${boxes[j].y1.toFixed(2)}])`
        );
      }
    }
  }
  check(
    "P7",
    offenders.length === 0,
    offenders.length === 0
      ? "no two authored <text> ink boxes intersect or approach within 4px"
      : `text-box clearance violations: ${offenders.join("; ")}`
  );
}

// ---------------------------------------------------------------------------
// Render reproducibility checks (R1..R3)
// ---------------------------------------------------------------------------

const renderExists = fs.existsSync(RENDER);

// R1 — render.js produces a PNG of exactly 1128x191 and exits 0.
if (!renderExists) {
  check("R1", false, "render.js not found: branding/tools/render.js");
} else {
  let r1Ok = false;
  let r1Reason = "render.js did not produce a 1128x191 PNG with exit 0";
  try {
    execSync(`node ${JSON.stringify(RENDER)}`, { cwd: TOOLS, stdio: "pipe" });
    if (fs.existsSync(PNG)) {
      const { execSync: es } = require("child_process");
      const sz = JSON.parse(
        es(`python3 -c 'from PIL import Image; import json; im=Image.open(${JSON.stringify(PNG)}); print(json.dumps(list(im.size)))'`, { encoding: "utf8" }).trim()
      );
      r1Ok = sz[0] === 1128 && sz[1] === 191;
      r1Reason = r1Ok ? "render.js produced a 1128x191 PNG and exited 0" : `render.js produced PNG of size ${sz[0]}x${sz[1]}`;
    } else {
      r1Reason = "render.js exited 0 but produced no PNG";
    }
  } catch (e) {
    r1Reason = `render.js exited non-zero: ${e.message.split("\n")[0]}`;
  }
  check("R1", r1Ok, r1Reason);
}

// R2 — render.js exits non-zero on a missing/malformed SVG input.
if (!renderExists) {
  check("R2", false, "render.js not found: branding/tools/render.js");
} else {
  let r2Ok = false;
  let r2Reason = "render.js did not exit non-zero on missing/malformed SVG";
  try {
    // Point render.js at a nonexistent SVG path via env override if supported;
    // otherwise invoke with a bogus argument. We only assert the exit code.
    execSync(`node ${JSON.stringify(RENDER)} /nonexistent/missing.svg`, {
      cwd: TOOLS,
      stdio: "pipe",
    });
    r2Reason = "render.js exited 0 on a missing SVG input (expected non-zero)";
  } catch (e) {
    r2Ok = true;
    r2Reason = "render.js exited non-zero on missing/malformed SVG input";
  }
  check("R2", r2Ok, r2Reason);
}

// R3 — PNG is <=1 MB.
if (!pngExists) {
  check("R3", false, "PNG file missing: branding/linkedin-banner-1128x191.png");
} else {
  const bytes = fs.statSync(PNG).size;
  const r3 = bytes <= 1024 * 1024;
  check("R3", r3, r3 ? `PNG is ${bytes} bytes (<=1 MB)` : `PNG is ${bytes} bytes (>1 MB)`);
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------

const failed = results.filter((r) => !r.pass);
const passed = results.filter((r) => r.pass);

console.log("\n----------------------------------------");
console.log(`SUMMARY: ${passed.length} passed, ${failed.length} failed`);
if (failed.length > 0) {
  console.log("RED SET:");
  for (const f of failed) {
    console.log(`  ${f.id} — ${f.reason}`);
  }
  process.exit(1);
} else {
  console.log("ALL CHECKS PASSED");
  process.exit(0);
}
