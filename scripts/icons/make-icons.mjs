/**
 * Draws the app icons from scripts/icons/mark.svg with the pinned Playwright Chromium (no image library needed):
 * public/icon-192.png, public/icon-512.png, public/icon-maskable-512.png and app/apple-icon.png (180 px).
 * The maskable icon is full-bleed paper too: the ring (radius 176 of 512) already sits inside the safe zone, a circle
 * of radius 40 % (205 of 512) that a launcher may crop to, so it is drawn at full size (tests/manifest.test.ts checks).
 * Run with `npm run icons` after changing the SVG; the PNGs are committed.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const svg = readFileSync(join(here, "mark.svg"), "utf8");

const OUTPUTS = [
  { file: "public/icon-192.png", size: 192, scale: 1 },
  { file: "public/icon-512.png", size: 512, scale: 1 },
  { file: "public/icon-maskable-512.png", size: 512, scale: 1 },
  { file: "app/apple-icon.png", size: 180, scale: 1 },
];

const browser = await chromium.launch();
try {
  for (const { file, size, scale } of OUTPUTS) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const inner = (100 * scale).toFixed(1);
    await page.setContent(
      `<!doctype html><html><body style="margin:0;background:#ffffff;display:grid;place-items:center;width:${size}px;height:${size}px">` +
        `<div style="width:${inner}%;height:${inner}%">${svg.replace("<svg ", '<svg width="100%" height="100%" ')}</div></body></html>`,
    );
    writeFileSync(join(root, file), await page.screenshot({ type: "png", omitBackground: false }));
    await page.close();
    console.log(`${file} (${size}×${size})`);
  }
  // The Open Graph card (1200×630): the mark, the 日本語の道 wordmark in Shippori Mincho and the tagline, on paper.
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await og.setContent(
    `<!doctype html><html><head><meta charset="utf-8">` +
      `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700;800&display=block">` +
      `</head><body style="margin:0;width:1200px;height:630px;background:#ffffff;display:flex;align-items:center;gap:72px;padding:0 96px;box-sizing:border-box;font-family:'Shippori Mincho',serif;color:#17161a">` +
      `<div style="flex:none;width:300px;height:300px">${svg.replace("<svg ", '<svg width="100%" height="100%" ')}</div>` +
      `<div><div lang="ja" style="font-size:112px;font-weight:800;letter-spacing:0.08em;line-height:1.1">日本語の道</div>` +
      `<div style="margin-top:20px;font-size:44px;font-weight:700">Nihongo Path</div>` +
      `<div style="margin-top:12px;font-size:32px;color:#5f5a5c;font-family:system-ui,sans-serif">Learn Japanese grammar, one step at a time</div></div>` +
      `</body></html>`,
  );
  await og.evaluate(() => document.fonts.ready);
  writeFileSync(join(root, "app/opengraph-image.png"), await og.screenshot({ type: "png" }));
  console.log("app/opengraph-image.png (1200×630)");
} finally {
  await browser.close();
}
