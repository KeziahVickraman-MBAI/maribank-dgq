/**
 * Exports for the slides. Run `npm run export` (builds, starts a server on :3123, exports, stops it),
 * or `BASE_URL=http://localhost:3000 npm run export:only` against a server you already run.
 *
 * exports/                                                        (all PNGs 2560 x 1440)
 *   00-ecosystem.png
 *   0-overview.png
 *   1-cross-sell-step1.png … step5.png
 *   2-customer-experience-step1.png … step4.png
 *   3-targeting-customer-priya.png, -marcus.png, -aisha.png
 *   3-targeting-bank-insights.png, 3-targeting-bank-approved.png
 *   1-cross-sell.mp4, 2-customer-experience.mp4                  the animations, H.264, 1280 x 720
 *   phones/…                                                      phone-only PNGs from /dirty-data-demo
 */
import { spawn, spawnSync } from "node:child_process";
import { mkdir, readFile, rm } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { createRequire } from "node:module";
import { BANK_SHOTS } from "./bank-shots.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = `${ROOT}exports`;

/**
 * ffmpeg for the MP4s. It is NOT a project dependency (its install script downloads a 45 MB
 * binary, which broke the Vercel build). Order: system ffmpeg, an existing ffmpeg-static, or
 * install ffmpeg-static now without saving it to package.json.
 */
function findFfmpeg() {
  if (spawnSync("ffmpeg", ["-version"]).status === 0) return "ffmpeg";
  const req = createRequire(import.meta.url);
  try {
    return req("ffmpeg-static");
  } catch {}
  console.log("  installing ffmpeg-static for the MP4 export (not saved to package.json)…");
  const r = spawnSync("npm", ["install", "--no-save", "ffmpeg-static@5.2.0"], { cwd: ROOT, stdio: "inherit" });
  if (r.status !== 0) throw new Error("Could not install ffmpeg-static. Install ffmpeg (brew install ffmpeg) and run again.");
  return req("ffmpeg-static");
}
const ffmpegPath = findFfmpeg();

/** [url, file, ms to wait for entry animations] */
const SHOTS = [
  ["/ecosystem?present=1", "00-ecosystem.png", 2900],
  ["/overview?present=1&step=1", "0-overview.png", 900], // step= shows the cross-sell sheet open
  ...[1, 2, 3, 4, 5].map((n) => [`/cross-sell?present=1&step=${n}`, `1-cross-sell-step${n}.png`, n === 3 ? 2600 : 1200]),
  ...[1, 2, 3, 4].map((n) => [`/customer-experience?present=1&step=${n}`, `2-customer-experience-step${n}.png`, 1200]),
  ...["priya", "marcus", "aisha"].map((w) => [`/targeting?present=1&view=customer&who=${w}`, `3-targeting-customer-${w}.png`, 1200]),
  ...BANK_SHOTS, // bank view: top row, Idle cash held, Birthdays (scripts/bank-shots.mjs)
];

/** What the recordings do, as a presenter would: let the autoplay run, then tap the phone. */
const RECORDINGS = [
  { slug: "cross-sell", name: "1-cross-sell", script: [["wait", 6200], ["click", /See my plan/], ["wait", 2800]] },
  {
    slug: "customer-experience",
    name: "2-customer-experience",
    script: [["wait", 2000], ["click", /Claim my code/], ["wait", 3200], ["click", /See my spending/], ["wait", 2600]],
  },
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
  // --- 1. scene PNGs, 2560 x 1440 ------------------------------------------------
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
  for (const [url, file, wait, act] of SHOTS) {
    await page.goto(`${base}${url}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(wait);
    if (act === "approve") {
      await page.getByRole("button", { name: "Approve", exact: true }).first().click();
      await page.waitForTimeout(700);
    }
    await page.screenshot({ path: `${OUT}/${file}` });
  }
  log(`${SHOTS.length} scene PNGs saved`);

  // --- 2. MP4s: record with Playwright, trim the page load, encode H.264 --------
  for (const r of RECORDINGS) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: `${OUT}/.video`, size: { width: 1280, height: 720 } } });
    const t0 = Date.now();
    const vp = await ctx.newPage();
    await vp.goto(`${base}/${r.slug}?present=1`, { waitUntil: "networkidle" });
    await vp.evaluate(() => document.fonts.ready);
    const start = (Date.now() - t0) / 1000;
    await vp.keyboard.press("r"); // restart the animation now that the page is ready
    for (const [kind, arg] of r.script) {
      if (kind === "wait") await vp.waitForTimeout(arg);
      else await vp.getByRole("button", { name: arg }).click();
    }
    const video = vp.video();
    await ctx.close();
    const res = spawnSync(ffmpegPath, [
      "-y", "-loglevel", "error", "-ss", start.toFixed(2), "-i", await video.path(),
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${OUT}/${r.name}.mp4`,
    ]);
    if (res.status !== 0) throw new Error(`ffmpeg failed: ${res.stderr}`);
    log(`${r.name}.mp4`);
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
