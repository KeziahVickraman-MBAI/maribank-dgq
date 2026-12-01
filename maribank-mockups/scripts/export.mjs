/**
 * Exports for the slides. Run `npm run export` (builds, starts a server on :3123, exports, stops it),
 * or `BASE_URL=http://localhost:3000 npm run export:only` against a server you already run.
 *
 * exports/
 *   0-overview.png, 1-cross-sell.png, 2-customer-experience.png, 3-targeting.png   final state, 2560 x 1440
 *   1-cross-sell-step1..4.png, 2-customer-experience-step1..3.png                  each animation step, 2560 x 1440
 *   1-cross-sell.gif, 2-customer-experience.gif                                    animation, 960 x 540 (plays in PowerPoint)
 *   1-cross-sell.webm, 2-customer-experience.webm                                  animation video, 1280 x 720
 *   1-cross-sell.mp4, 2-customer-experience.mp4                                    only if ffmpeg is installed
 *   phones/…                                                                       phone-only PNGs from the clean/dirty demo
 */
import { spawn, spawnSync } from "node:child_process";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import gifenc from "gifenc";
const { GIFEncoder, quantize, applyPalette } = gifenc;
import { PNG } from "pngjs";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = `${ROOT}exports`;

const SCENES = [
  { slug: "overview", name: "0-overview", steps: 1 },
  { slug: "cross-sell", name: "1-cross-sell", steps: 4 },
  { slug: "customer-experience", name: "2-customer-experience", steps: 3 },
  { slug: "targeting", name: "3-targeting", steps: 1 },
];

/** What the recordings do: wait, then tap, as a presenter would. */
const RECORDINGS = [
  { slug: "cross-sell", name: "1-cross-sell", script: [["wait", 3600], ["click", /See my plan/], ["wait", 2600]] },
  { slug: "customer-experience", name: "2-customer-experience", script: [["wait", 1800], ["click", /Claim my code/], ["wait", 3200]] },
];

// --- server ---------------------------------------------------------------------
let server;
let base = process.env.BASE_URL;
if (!base) {
  base = "http://localhost:3123";
  server = spawn("npx", ["next", "start", "-p", "3123"], { cwd: ROOT, stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
}

await rm(OUT, { recursive: true, force: true });
await mkdir(`${OUT}/phones/all`, { recursive: true });
const browser = await chromium.launch();
const log = (m) => console.log(`  ${m}`);

try {
  // --- 1. scenes: final state and every step, 2560 x 1440 ------------------------
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
  const shot = async (url, file) => {
    await page.goto(`${base}${url}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(900); // let entry animations settle
    await page.screenshot({ path: `${OUT}/${file}` });
  };
  for (const s of SCENES) {
    await shot(`/${s.slug}?present=1&step=${s.steps}`, `${s.name}.png`);
    if (s.steps > 1) for (let n = 1; n <= s.steps; n++) await shot(`/${s.slug}?present=1&step=${n}`, `${s.name}-step${n}.png`);
  }
  log("scene PNGs saved");

  // --- 2. recordings: WebM video + GIF ------------------------------------------
  for (const r of RECORDINGS) {
    // WebM via Playwright's recorder
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: `${OUT}/.video`, size: { width: 1280, height: 720 } } });
    const vp = await ctx.newPage();
    await vp.goto(`${base}/${r.slug}?present=1`, { waitUntil: "networkidle" });
    for (const [kind, arg] of r.script) {
      if (kind === "wait") await vp.waitForTimeout(arg);
      else await vp.getByRole("button", { name: arg }).click();
    }
    const video = vp.video();
    await ctx.close();
    await rename(await video.path(), `${OUT}/${r.name}.webm`);

    // GIF from timed screenshots
    const gp = await browser.newPage({ viewport: { width: 960, height: 540 } });
    await gp.goto(`${base}/${r.slug}?present=1`, { waitUntil: "networkidle" });
    const frames = [];
    const grab = async (ms) => {
      const end = Date.now() + ms;
      while (Date.now() < end) {
        const t = Date.now();
        frames.push({ png: await gp.screenshot(), t });
        const spent = Date.now() - t;
        if (spent < 90) await gp.waitForTimeout(90 - spent);
      }
    };
    for (const [kind, arg] of r.script) {
      if (kind === "wait") await grab(arg);
      else await gp.getByRole("button", { name: arg }).click();
    }
    frames.push({ png: await gp.screenshot(), t: Date.now() });
    await gp.close();
    const gif = GIFEncoder();
    frames.forEach((f, i) => {
      const { data, width, height } = PNG.sync.read(f.png);
      const palette = quantize(data, 256);
      const index = applyPalette(data, palette);
      const delay = i < frames.length - 1 ? frames[i + 1].t - f.t : 2500; // hold the last frame
      gif.writeFrame(index, width, height, { palette, delay });
    });
    gif.finish();
    await writeFile(`${OUT}/${r.name}.gif`, gif.bytes());

    // MP4 if ffmpeg exists
    if (spawnSync("ffmpeg", ["-version"]).status === 0) {
      spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `${OUT}/${r.name}.webm`, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${OUT}/${r.name}.mp4`]);
      log(`${r.name}: webm, gif, mp4`);
    } else log(`${r.name}: webm, gif (install ffmpeg for an mp4 too)`);
  }
  await rm(`${OUT}/.video`, { recursive: true, force: true });

  // --- 3. phone-only PNGs from the clean/dirty demo (kept for the data quality slides) ---
  const src = await readFile(`${ROOT}data/scenarios.ts`, "utf8");
  const components = [...src.matchAll(/\{ id: "(\w+)", n: \d+, name: "[^"]+", owner: "[^"]+", exportName: "([\w-]+)", heroScenario: "([\w-]+)" \}/g)].map(
    ([, id, exportName, hero]) => ({ id, exportName, hero }),
  );
  const scenarios = [...src.matchAll(/id: "([\w-]+)",\s*component: "(\w+)"/g)].map(([, id, component]) => ({ id, component }));
  const STATES = [
    { name: "clean", q: "data=clean&gate=off" },
    { name: "dirty", q: "data=dirty&gate=off" },
    { name: "gated", q: "data=dirty&gate=on" },
  ];
  const pp = await browser.newPage({ viewport: { width: 420, height: 720 }, deviceScaleFactor: 2 });
  for (const c of components)
    for (const s of scenarios.filter((x) => x.component === c.id))
      for (const st of STATES) {
        await pp.goto(`${base}/phone/${c.id}?scenario=${s.id}&${st.q}`, { waitUntil: "networkidle" });
        await pp.evaluate(() => document.fonts.ready);
        const el = pp.locator("#phone");
        await el.screenshot({ omitBackground: true, path: `${OUT}/phones/all/${c.exportName}-${s.id}-${st.name}.png` });
        if (s.id === c.hero) await el.screenshot({ omitBackground: true, path: `${OUT}/phones/${c.exportName}-${st.name}.png` });
      }
  log("phone PNGs saved to exports/phones/");
  console.log("Done: see exports/");
} finally {
  await browser.close();
  server?.kill();
}
