/**
 * Re-exports ONLY the bank view PNGs (2560 x 1440) and checks the layout. It does not touch the other files in
 * exports/ (unlike `npm run export`, which clears the folder).
 *   BASE_URL=http://localhost:3000 node scripts/export-bank.mjs        (OUT=some/dir to write elsewhere)
 */
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { BANK_SHOTS } from "./bank-shots.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = process.env.OUT ?? `${ROOT}exports`;
const base = process.env.BASE_URL ?? "http://localhost:3000";
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
let problems = 0;
for (const [url, file, wait, act] of BANK_SHOTS) {
  await page.goto(`${base}${url}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(wait);
  if (act === "approve") {
    await page.getByRole("button", { name: "Approve", exact: true }).first().click();
    await page.waitForTimeout(700); // toast and counters are in; the toast is still showing
  }
  // layout check on the bank view: text under 12 px, text cut off (ellipsis or clipped), anything past the slide
  const issues = await page.evaluate(() => {
    const out = [];
    const root = document.querySelector(".bank-root");
    if (!root) return ["no bank view on the page"];
    const rb = root.getBoundingClientRect();
    for (const el of root.querySelectorAll("*")) {
      const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
      if (!own) continue;
      const cs = getComputedStyle(el);
      if (el.closest(".hidden")) continue;
      const label = `${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 36)}"`;
      if (parseFloat(cs.fontSize) < 11.99) out.push(`font ${cs.fontSize}: ${label}`);
      if (el.scrollWidth > el.clientWidth + 1 && cs.display !== "inline") out.push(`cut off: ${label}`);
      const b = el.getBoundingClientRect();
      if (b.right > rb.right + 1 || b.bottom > rb.bottom + 1) out.push(`outside the panel: ${label}`);
    }
    return out;
  });
  problems += issues.length;
  console.log(`${file}${issues.length ? "  <-- " + issues.length + " issue(s)" : "  ok"}`);
  issues.forEach((i) => console.log(`   ${i}`));
  await page.screenshot({ path: `${OUT}/${file}` });
}
await browser.close();
console.log(problems ? `Done with ${problems} layout issue(s)` : "Done: no layout issues");
