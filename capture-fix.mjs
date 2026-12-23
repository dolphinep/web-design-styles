// Capture the design-terms steps (?fix=0..8) at 2x, 1440×1000, + the box of every [data-ui] element.
// usage: node capture-fix.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "shots-fix";
const base = process.argv[3] ?? "http://localhost:5185/";
const VP = { width: 1440, height: 1000 };

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const boxes = {};
for (let n = 0; n <= 8; n++) {
  const page = await browser.newPage({ viewport: VP, deviceScaleFactor: 2 });
  await page.goto(`${base}?fix=${n}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const name = `fix${n}`;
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
  console.log("✓", name, boxes[name].__size.join("×"));
}
writeFileSync(join(out, "boxes.json"), JSON.stringify(boxes, null, 1));
await browser.close();
