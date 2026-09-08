// Feasibility probe: rasterize the provided brand assets and measure
// legibility of the wordmark over a dark starfield background.
// Run: node probe.js   (writes probe-*.png + prints contrast metrics)
const { Resvg } = require("@resvg/resvg-js");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", ".."); // repo root
const OUT = __dirname;

function render(svgFile, width) {
  const svg = fs.readFileSync(path.join(ROOT, svgFile), "utf8");
  const r = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    background: "rgba(0,0,0,0)",
    font: { loadSystemFonts: true },
  });
  const png = r.render().asPng();
  const out = path.join(OUT, path.basename(svgFile, ".svg") + "-probe.png");
  fs.writeFileSync(out, png);
  return out;
}

// Compose a wordmark over the planned banner background color and measure
// WCAG-style contrast of wordmark pixels vs that background, split by thirds.
function measure(pngFile, bgColor) {
  const { execSync } = require("child_process");
  const py = `
import sys, json
from PIL import Image
im = Image.open(${JSON.stringify(pngFile)}).convert("RGBA")
W, H = im.size
px = im.load()
def lum(rgb):
    def ch(c):
        c = c / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = rgb[:3]
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)
Lbg = lum(tuple(int(${JSON.stringify(bg)}[i:i+2], 16) for i in (1, 3, 5)))
rows = {"top": [0, 0], "mid": [0, 0], "bot": [0, 0]}  # [n, sumContrast]
total = ok = 0
for y in range(H):
    band = "top" if y < H / 3 else ("mid" if y < 2 * H / 3 else "bot")
    for x in range(W):
        r, g, b, a = px[x, y]
        if a < 160:
            continue
        L = lum((r, g, b))
        c = (max(L, Lbg) + 0.05) / (min(L, Lbg) + 0.05)
        total += 1
        if c >= 3.0:
            ok += 1
        rows[band][0] += 1
        rows[band][1] += c
print(json.dumps({
    "size": [W, H], "bgLum": round(Lbg, 4),
    "pctContrast3": round(100.0 * ok / max(total, 1), 1),
    "meanContrast": {k: round(v[1] / max(v[0], 1), 2) for k, v in rows.items()},
    "opaquePx": total}))
`;
  return JSON.parse(execSync(`python3 -c '${py}'`, { encoding: "utf8" }).trim());
}

const bg = "#0b1526"; // planned banner background base (dark blue)
const wordmark = render("Brand.svg", 800);
const logo = render("Logo.svg", 400);
console.log("wordmark:", wordmark, JSON.stringify(measure(wordmark, bg)));
console.log("logo    :", logo, JSON.stringify(measure(logo, bg)));