/**
 * "Reveal: one by one" groups each slide's shapes into blocks: a card plus everything drawn inside it.
 * The section label, title, footer and page number always stay visible. Blocks come in reading order.
 */
import type { DeckElement, DeckSlide } from "./types";

const TOL = 0.03;
const area = (e: DeckElement) => e.w * e.h;
const contains = (a: DeckElement, b: DeckElement) =>
  b.x >= a.x - TOL && b.y >= a.y - TOL && b.x + b.w <= a.x + a.w + TOL && b.y + b.h <= a.y + a.h + TOL;

function isFixed(e: DeckElement) {
  if (e.y >= 6.95) return true; // footer and page number
  if (e.t === "shape" && e.ph === "sldNum") return true;
  if (e.t === "shape" && e.text && !e.fill && !e.line && e.y < 1.8) return true; // section label and title
  if (area(e) > 13.333 * 7.5 * 0.5) return true; // backgrounds
  return false;
}
const isContainer = (e: DeckElement) =>
  !isFixed(e) && area(e) >= 0.3 && (e.t === "table" || e.t === "chart" || e.t === "pic" || (e.t === "shape" && e.geom !== "line" && !!(e.fill || e.line)));

export function blocksOf(slide: DeckSlide): number[][] {
  if (slide.layout === "slideLayout3") return []; // cover slides open complete
  const els = slide.elements;
  const containers = els.map((e, i) => i).filter((i) => isContainer(els[i])).sort((a, b) => area(els[a]) - area(els[b]));
  const rootOf = new Map<number, number>();
  const outermost = (i: number) => {
    let best = -1;
    for (const c of containers) if (c !== i && contains(els[c], els[i]) && (best < 0 || area(els[c]) > area(els[best]))) best = c;
    return best;
  };
  const free: number[] = [];
  els.forEach((e, i) => {
    if (isFixed(e)) return;
    const r = outermost(i);
    if (r >= 0) rootOf.set(i, r);
    else if (containers.includes(i)) rootOf.set(i, i);
    else free.push(i);
  });
  const groups = new Map<number, number[]>();
  rootOf.forEach((r, i) => groups.set(r, [...(groups.get(r) ?? []), i]));
  // labels and arrows outside any card join the nearest card below them, else stand alone
  for (const i of free) {
    const e = els[i];
    let target = -1;
    let dist = Infinity;
    groups.forEach((_, r) => {
      const c = els[r];
      const overlapX = Math.min(e.x + e.w, c.x + c.w) - Math.max(e.x, c.x) > 0;
      const d = c.y - (e.y + e.h);
      if (overlapX && d >= -TOL && d < 0.6 && d < dist) {
        dist = d;
        target = r;
      }
    });
    if (target >= 0) groups.get(target)!.push(i);
    else groups.set(i, [i]);
  }
  const list = [...groups.values()].map((g) => ({ g, y: Math.min(...g.map((i) => els[i].y)), x: Math.min(...g.map((i) => els[i].x)) }));
  list.sort((a, b) => Math.round(a.y / 0.3) - Math.round(b.y / 0.3) || a.x - b.x);
  return list.length > 1 ? list.map((b) => b.g) : [];
}
