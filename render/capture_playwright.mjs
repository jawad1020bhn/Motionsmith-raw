#!/usr/bin/env node
// render/capture_playwright.mjs
//
// Headless Chromium deterministic frame capture.
// Captures stills at declared QA checkpoint timestamps for contact sheets.
// Playwright advances one frame at a time, waits for requestAnimationFrame and
// WebGL flush, then captures the PNG frame.
//
// Usage:
//   node render/capture_playwright.mjs \
//     --url http://localhost:3000/scene.html \
//     --checkpoints 0.2,1.5,3.0,4.7 \
//     --fps 30 \
//     --width 1080 --height 1920 \
//     --out qa/reports/stills/

import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const args = parseArgs(process.argv.slice(2));

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      out[key] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
    }
  }
  return out;
}

const URL = args.url;
const CHECKPOINTS = (args.checkpoints || "0.2,1.5,3.0,4.7").split(",").map(Number);
const FPS = parseInt(args.fps || "30", 10);
const WIDTH = parseInt(args.width || "1080", 10);
const HEIGHT = parseInt(args.height || "1920", 10);
const OUT_DIR = resolve(args.out || "qa/reports/stills");

mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
});
const context = await browser.newContext({
  viewport: { width: WIDTH, height: HEIGHT },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

// Capture console errors
const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (err) => consoleErrors.push(err.message));

await page.goto(URL, { waitUntil: "networkidle" });

// Wait for the render gate
await page.waitForFunction(() => window.__ready === true, { timeout: 30000 });

for (const checkpoint of CHECKPOINTS) {
  const frame = Math.round(checkpoint * FPS);
  // Seek the deterministic clock to the target frame
  await page.evaluate((f, fps) => {
    if (typeof window.__seekToFrame === "function") {
      window.__seekToFrame(f, fps);
    } else if (typeof window.renderFrame === "function") {
      window.renderFrame(f / fps);
    }
  }, frame, FPS);

  // Wait for RAF + WebGL flush
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));
  await page.waitForTimeout(50);

  const buf = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
  const outFile = join(OUT_DIR, `checkpoint_${checkpoint.toFixed(2)}s_frame${frame}.png`);
  writeFileSync(outFile, buf);
  console.log(`[captured] ${outFile}`);
}

if (consoleErrors.length > 0) {
  console.error("[CONSOLE ERRORS DETECTED]");
  for (const e of consoleErrors) console.error(`  ${e}`);
} else {
  console.log("[no console errors]");
}

await browser.close();
console.log(`Done. ${CHECKPOINTS.length} stills captured to ${OUT_DIR}`);
