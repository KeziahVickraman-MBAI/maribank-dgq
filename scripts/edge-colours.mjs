/**
 * Samples the colours along each deck slide's four edges, for the bands the deck shows when the screen is not
 * 16:9 (e.g. a 16:10 MacBook). Writes data/deck-edges.json. Re-run after changing a slide's background:
 *
 *   npm run build && node scripts/edge-colours.mjs          (starts a server on :3124)
 *   BASE_URL=http://localhost:3000 node scripts/edge-colours.mjs
 */
import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const SEGMENTS = 64; // colour stops per edge
const hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

let server;
let base = process.env.BASE_URL;
if (!base) {
  base = "http://localhost:3124";
  server = spawn("npx", ["next", "start", "-p", "3124"], { cwd: ROOT, stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(`${base}/#1`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: ".deck-toolbar, .deck-band { display: none !important; }" });
  const keys = await page.$$eval(".deck-slide", (els) => els.map((e) => e.dataset.edge));
  const out = {};
  for (let i = 0; i < keys.length; i++) {
    await page.evaluate((n) => (location.hash = `#${n}`), i + 1);
    await page.waitForTimeout(700);
    const { data, info } = await sharp(await page.screenshot()).raw().toBuffer({ resolveWithObject: true });
    const px = (x, y) => {
      const o = (y * info.width + x) * info.channels;
      return [data[o], data[o + 1], data[o + 2]];
    };
    // average a strip 3 px deep along one edge (skipping the outermost pixel row), in SEGMENTS pieces
    const edge = (len, at) =>
      Array.from({ length: SEGMENTS }, (_, s) => {
        const a = Math.floor((s * len) / SEGMENTS);
        const b = Math.floor(((s + 1) * len) / SEGMENTS);
        const sum = [0, 0, 0];
        let n = 0;
        for (let t = a; t < b; t++)
          for (let d = 0; d < 3; d++) {
            const [r, g, bl] = at(t, d);
            sum[0] += r;
            sum[1] += g;
            sum[2] += bl;
            n++;
          }
        return hex(sum[0] / n, sum[1] / n, sum[2] / n);
      });
    const W = info.width;
    const H = info.height;
    const pack = (cs) => (cs.every((c) => c === cs[0]) ? cs[0] : cs); // one colour → a plain string
    out[keys[i]] = {
      top: pack(edge(W, (x, d) => px(x, d + 1))),
      bottom: pack(edge(W, (x, d) => px(x, H - 2 - d))),
      left: pack(edge(H, (y, d) => px(d + 1, y))),
      right: pack(edge(H, (y, d) => px(W - 2 - d, y))),
    };
  }
  await writeFile(`${ROOT}data/deck-edges.json`, JSON.stringify(out, null, 1) + "\n");
  console.log(`data/deck-edges.json: ${keys.length} slides`);
} finally {
  await browser.close();
  server?.kill();
}
