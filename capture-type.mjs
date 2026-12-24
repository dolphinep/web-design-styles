// Capture the font-names pages (?type=…) at 2x, 1440×1000, + the box of every [data-ui] element.
// usage: node capture-type.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "shots-type";
const base = process.argv[3] ?? "http://localhost:5185/";
const range = (a, b, step) => Array.from({ length: Math.round((b - a) / step) + 1 }, (_, i) => +(a + i * step).toFixed(3));
const SHOTS = [
  ["base", ""],
  ...["serif", "sans", "display", "hand", "mono", "looped", "loopless", "pair"].map((t) => [t, `type=${t}`]),
  ["display-body", "type=display&v=body"],
  ["sans-grid", "type=sans&grid=1"],
  ["mono-grid", "type=mono&grid=1"],
  ...range(100, 900, 100).map((v) => [`weight-${v}`, `type=weight&v=${v}`]),
  ...range(1.0, 1.8, 0.1).map((v) => [`lh-${v.toFixed(1)}`, `type=lh&v=${v}`]),
  ...range(0, 0.2, 0.025).map((v) => [`ls-${v.toFixed(3)}`, `type=ls&v=${v}`]),
];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const boxes = {};
for (const [name, q] of SHOTS) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
  await page.goto(`${base}?${q || "fix=8"}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  boxes[name] = await page.evaluate(() => {
    const r = {};
    for (const el of document.querySelectorAll("[data-ui]")) {
      const b = el.getBoundingClientRect();
      r[el.getAttribute("data-ui")] = [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)];
    }
    return r;
  });
  await page.screenshot({ path: join(out, `${name}.png`) });
  await page.close();
  process.stdout.write(name + " ");
}
writeFileSync(join(out, "boxes.json"), JSON.stringify(boxes, null, 1));
await browser.close();
