#!/usr/bin/env node
// render/render_stream.mjs
//
// Chunked render runner for MotionSmith/WebGL scenes.
// Renders a time range [from, to] in frames to a directory of PNG stills,
// or encodes directly to MP4. Supports draft (low-res, MOTION_MAX_SAMPLES=1)
// and final (high-res, MOTION_MAX_SAMPLES=2+) modes.
//
// Usage:
//   node render/render_stream.mjs \
//     --url http://localhost:3000/scene.html \
//     --from 0 --to 341 --fps 30 --scale 1 \
//     --out renders/chunks/chunk01 \
//     --mp4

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

const URL = args.url || "http://localhost:3000/scene.html";
const FROM = parseInt(args.from || "0", 10);
const TO = parseInt(args.to || "341", 10);
const FPS = parseInt(args.fps || "30", 10);
const SCALE = parseInt(args.scale || "1", 10);
const WIDTH = parseInt(args.width || "1080", 10);
const HEIGHT = parseInt(args.height || "1920", 10);
const OUT_DIR = resolve(args.out || "renders/chunks/chunk");
const MP4 = !!args.mp4;
const SAMPLES = parseInt(process.env.MOTION_MAX_SAMPLES || "1", 10);

mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
});
const context = await browser.newContext({
  viewport: { width: WIDTH, height: HEIGHT },
  deviceScaleFactor: SCALE,
});
const page = await context.newPage();

const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (err) => consoleErrors.push(err.message));

await page.goto(URL, { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__ready === true, { timeout: 60000 });

const totalFrames = TO - FROM;
for (let i = 0; i < totalFrames; i++) {
  const frame = FROM + i;
  await page.evaluate((f, fps) => {
    if (typeof window.__seekToFrame === "function") {
      window.__seekToFrame(f, fps);
    } else if (typeof window.renderFrame === "function") {
      window.renderFrame(f / fps);
    }
  }, frame, FPS);

  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));

  const buf = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
  writeFileSync(join(OUT_DIR, `${String(frame).padStart(5, "0")}.png`), buf);

  if ((i + 1) % 50 === 0) {
    console.log(`[render] frame ${frame}/${totalFrames - 1 + FROM} (${Math.round(((i + 1) / totalFrames) * 100)}%)`);
  }
}

if (consoleErrors.length > 0) {
  console.error(`[CONSOLE ERRORS: ${consoleErrors.length}]`);
  for (const e of consoleErrors.slice(0, 10)) console.error(`  ${e}`);
}

await browser.close();
console.log(`[done] ${totalFrames} frames rendered to ${OUT_DIR} (samples=${SAMPLES})`);

if (MP4) {
  console.log("[note] Use render/encode_ffmpeg.sh to convert the PNG sequence to MP4.");
}
