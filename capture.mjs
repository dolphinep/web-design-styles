// Capture the same page in every design style at 2x (desktop 1440×900, mobile 390×844) + the box of every [data-ui] element.
// usage: node capture.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "shots";
const base = process.argv[3] ?? "http://localhost:5185/";
const STYLES = ["slop", "flat", "skeuo", "neumorph", "glass", "brutal", "clay", "swiss", "editorial", "y2k", "aurora"];
const VIEWS = { desk: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const boxes = {};
for (const s of STYLES) {
  for (const [v, vp] of Object.entries(VIEWS)) {
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 2 });
    await page.goto(`${base}?s=${s}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const name = `${s}-${v}`;
    boxes[name] = await page.evaluate(() => {
      const r = {};
      for (const el of document.querySelectorAll("[data-ui]")) {
        const b = el.getBoundingClientRect();
        r[el.getAttribute("data-ui")] = [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)];
      }
      r.__size = [innerWidth, innerHeight, document.documentElement.scrollHeight];
      return r;
    });
    await page.screenshot({ path: join(out, `${name}.png`) });
    await page.close();
    console.log("✓", name);
  }
}
writeFileSync(join(out, "boxes.json"), JSON.stringify(boxes, null, 1));
await browser.close();
