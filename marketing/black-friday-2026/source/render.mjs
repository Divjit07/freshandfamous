// Renders every format in creatives.html to marketing/black-friday-2026/.
//
//   npm i --no-save playwright-core
//   node marketing/black-friday-2026/source/render.mjs
//
// Uses the locally installed Google Chrome. Display banners are compressed to
// stay under Google Ads' 150 KB limit for uploaded image ads.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? "playwright-core");

const here = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.resolve(here, "..");
const page_url = pathToFileURL(path.join(here, "creatives.html")).href;

const OUT = {
  og: "site",
  display: "google-ads/display-banners",
  rda: "google-ads/responsive-and-pmax-images",
  logo: "google-ads/logos",
  instagram: "social",
  story: "social",
};
const MAX_DISPLAY_BYTES = 150 * 1024;

const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ deviceScaleFactor: 1 });

const probe = await ctx.newPage();
await probe.goto(`${page_url}#og-1200x630`);
await probe.waitForSelector("body[data-ready='1']");
const only = process.argv[2]; // optional: render just the formats matching this text
const formats = (await probe.evaluate(() => window.__FORMATS__)).filter((k) => !only || k.includes(only));
await probe.close();

const report = [];
for (const key of formats) {
  const [w, h] = key.match(/(\d+)x(\d+)/).slice(1).map(Number);
  // A fresh page per format at its exact size — resizing a live page leaves
  // stale compositor tiles in the capture.
  const page = await ctx.newPage();
  await page.setViewportSize({ width: w, height: h });
  await page.goto(`${page_url}#${key}`);
  await page.waitForSelector("body[data-ready='1']");
  await page.waitForTimeout(150);

  const group = key.split("-")[0];
  const dir = path.join(outRoot, OUT[group]);
  fs.mkdirSync(dir, { recursive: true });

  if (group === "logo") {
    const file = path.join(dir, `${key}.png`);
    await page.screenshot({ path: file, type: "png" });
    report.push([path.relative(outRoot, file), fs.statSync(file).size]);
    await page.close();
    continue;
  }

  const file = path.join(dir, `${key}.jpg`);
  let quality = group === "display" ? 90 : 92;
  for (;;) {
    await page.screenshot({ path: file, type: "jpeg", quality });
    const size = fs.statSync(file).size;
    if (group !== "display" || size <= MAX_DISPLAY_BYTES || quality <= 50) break;
    quality -= 5;
  }
  report.push([path.relative(outRoot, file), fs.statSync(file).size, quality]);
  await page.close();
}

await browser.close();
for (const [file, size, q] of report) {
  console.log(`${file.padEnd(70)} ${(size / 1024).toFixed(0).padStart(5)} KB${q ? `  q${q}` : ""}`);
}
