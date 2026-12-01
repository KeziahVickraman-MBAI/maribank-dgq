/**
 * Saves 2x PNGs of the phone only, for each component x {clean, dirty, gated}.
 *   npm run export                 builds, starts a server on :3123, exports, stops it
 *   BASE_URL=http://localhost:3000 node scripts/export.mjs   uses a server you already run
 * Options: BG=cream for a cream background (default: transparent).
 * Hero files:     exports/1-crosssell-dirty.png etc. (the scenario marked heroScenario)
 * All scenarios:  exports/all/1-crosssell-travel-gated.png etc.
 */
import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = `${ROOT}exports`;
const BG = process.env.BG === "cream" ? "cream" : "transparent";

// Read component and scenario ids from data/scenarios.ts so this script never drifts.
const src = await readFile(`${ROOT}data/scenarios.ts`, "utf8");
const components = [...src.matchAll(/\{ id: "(\w+)", n: \d+, name: "[^"]+", owner: "[^"]+", exportName: "([\w-]+)", heroScenario: "([\w-]+)" \}/g)].map(
  ([, id, exportName, hero]) => ({ id, exportName, hero }),
);
const scenarios = [...src.matchAll(/id: "([\w-]+)",\s*component: "(\w+)"/g)].map(([, id, component]) => ({ id, component }));
if (!components.length || !scenarios.length) throw new Error("Could not read COMPONENTS / SCENARIOS from data/scenarios.ts");

const STATES = [
  { name: "clean", q: "data=clean&gate=off" },
  { name: "dirty", q: "data=dirty&gate=off" },
  { name: "gated", q: "data=dirty&gate=on" },
];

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

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 420, height: 720 }, deviceScaleFactor: 2 });
await mkdir(`${OUT}/all`, { recursive: true });

let count = 0;
try {
  for (const c of components) {
    for (const s of scenarios.filter((x) => x.component === c.id)) {
      for (const st of STATES) {
        await page.goto(`${base}/phone/${c.id}?scenario=${s.id}&${st.q}&bg=${BG}`, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const el = page.locator("#phone");
        const opts = { omitBackground: BG === "transparent" };
        await el.screenshot({ ...opts, path: `${OUT}/all/${c.exportName}-${s.id}-${st.name}.png` });
        if (s.id === c.hero) await el.screenshot({ ...opts, path: `${OUT}/${c.exportName}-${st.name}.png` });
        count++;
      }
    }
  }
  console.log(`Saved ${count} phone screenshots (+ ${components.length * 3} hero copies) to exports/`);
} finally {
  await browser.close();
  server?.kill();
}
