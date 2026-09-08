#!/usr/bin/env node
// render.js — deterministic SVG→PNG renderer for the LinkedIn company-page
// banner. Renders branding/linkedin-banner-1128x191.svg to
// branding/linkedin-banner-1128x191.png at exactly 1128x191 via resvg-js.
//
// Run from branding/tools/:
//   node render.js
//   node render.js /path/to/other.svg   (optional explicit SVG input)
//
// Deterministic: same SVG input always yields byte-identical PNG output.
// Exits non-zero on a missing or malformed SVG input (R2 failure mode).

"use strict";

const { Resvg } = require("@resvg/resvg-js");
const fs = require("fs");
const path = require("path");

const TOOLS = __dirname;
const ROOT = path.resolve(TOOLS, "..", "..");

// Optional explicit SVG path (used by the validator's R2 failure-mode check);
// otherwise default to the banner master.
const svgArg = process.argv[2];
const SVG = svgArg
  ? path.resolve(svgArg)
  : path.join(ROOT, "branding", "linkedin-banner-1128x191.svg");
const PNG = path.join(ROOT, "branding", "linkedin-banner-1128x191.png");

let svg;
try {
  svg = fs.readFileSync(SVG, "utf8");
} catch (e) {
  console.error(`render.js: cannot read SVG input: ${e.message}`);
  process.exit(1);
}

if (!svg || svg.trim().length === 0) {
  console.error("render.js: SVG input is empty");
  process.exit(1);
}

let png;
try {
  const r = new Resvg(svg, {
    fitTo: { mode: "width", value: 1128 },
    background: "rgba(0,0,0,0)",
    font: { loadSystemFonts: true },
  });
  png = r.render().asPng();
} catch (e) {
  console.error(`render.js: resvg render failed: ${e.message}`);
  process.exit(1);
}

if (!png || png.length === 0) {
  console.error("render.js: resvg produced no PNG output");
  process.exit(1);
}

try {
  fs.writeFileSync(PNG, png);
} catch (e) {
  console.error(`render.js: cannot write PNG: ${e.message}`);
  process.exit(1);
}

console.log(`render.js: wrote ${PNG} (${png.length} bytes)`);
process.exit(0);
