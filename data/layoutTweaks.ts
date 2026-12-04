/**
 * Spacing fixes for two slides whose single-line title left a large empty band: content moves up and the boxes grow,
 * so the text gets more room. Applied in DeckApp's entryOf; element numbers are positions in data/deck.json.
 */
import type { DeckElement, DeckShape, DeckSlide } from "@/components/deck/types";

type Move = { y?: number; h?: number; sz?: number };

function apply(slide: DeckSlide, moves: Record<number, Move>): DeckSlide {
  const els = slide.elements.map((e, i) => {
    const m = moves[i];
    if (!m || e.t !== "shape") return e;
    const s = e as DeckShape;
    const next: DeckShape = { ...s, y: m.y ?? s.y, h: m.h ?? s.h };
    if (m.sz && s.text) next.text = { ...s.text, paras: s.text.paras.map((p) => ({ ...p, runs: p.runs.map((r) => ({ ...r, sz: m.sz! })) })) };
    return next as DeckElement;
  });
  return { ...slide, elements: els };
}

const set = (idx: number[], m: Move) => Object.fromEntries(idx.map((i) => [i, m]));

/** Slide 12 (cross-sell) and its CDE copy new-12. */
export function crossSellSpacing(slide: DeckSlide): DeckSlide {
  const up = 0.5;
  const moves: Record<number, Move> = {};
  [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].forEach((i) => (moves[i] = { y: (slide.elements[i] as DeckShape).y - up }));
  Object.assign(moves, set([15, 18, 22, 25], { y: 3.1, h: 3.0 }));
  Object.assign(moves, set([16, 19, 23, 26], { y: 3.2 }));
  Object.assign(moves, set([17, 24, 27], { y: 3.55, h: 2.5, sz: 13.5 }));
  moves[20] = { y: 3.55, h: 1.6, sz: 14 };
  moves[21] = { y: 5.15, h: 0.9, sz: 12 };
  Object.assign(moves, set([28, 29, 30], { y: 4.35 }));
  return apply(slide, moves);
}

/** Slide 16 (four-phase rollout). */
export function rolloutSpacing(slide: DeckSlide): DeckSlide {
  const moves: Record<number, Move> = {};
  const up = 0.55;
  [3, 4, 8, 12, 16, 5, 9, 13, 17, 6, 10, 14, 18].forEach((i) => (moves[i] = { y: (slide.elements[i] as DeckShape).y - up }));
  Object.assign(moves, set([7, 11, 15, 19], { y: 2.75, h: 1.25, sz: 14 }));
  moves[20] = { y: 4.1 };
  Object.assign(moves, set([21, 24, 27], { y: 4.45, h: 1.75 }));
  Object.assign(moves, set([22, 25, 28], { y: 4.55 }));
  Object.assign(moves, set([23, 26, 29], { y: 5.0, h: 1.15, sz: 14 }));
  return apply(slide, moves);
}

/** New titles for old slides 8, 9, 10 and 11 (the slide's title text and its title field; nothing else changes). */
export const RETITLE: Record<number, string> = {
  8: "Data Sourcing Breakdown: 24 CDEs identified across 6 key Business Process",
  9: "Governed Data Flow from Golden Sources to AI and Customer Delivery",
  10: "Aligning Data Quality to Risk",
  11: "Data Quality Dashboard–When “Very Good” is not Enough",
  16: "Our proposed rollout follows three phases: build the foundation, run a pilot, and scale",
};

export function retitle(slide: DeckSlide): DeckSlide {
  const text = RETITLE[slide.n];
  if (!text) return slide;
  const els = slide.elements.map((e) => {
    if (e.t !== "shape") return e;
    const s = e as DeckShape;
    if (s.ph !== "title" || !s.text) return e;
    const [p0, ...rest] = s.text.paras;
    const [r0] = p0.runs;
    return { ...s, text: { ...s.text, paras: [{ ...p0, runs: [{ ...r0, text }] }, ...rest] } } as DeckElement;
  });
  return { ...slide, title: text, elements: els };
}

/* ---------------- story deck: edits to kept PowerPoint slides (slide 7, rollout, conclusion) ---------------- */
import { COUNTS } from "@/data/dq";
import { OBTAINED_COUNTS } from "@/data/foundation";
import type { DeckRun } from "@/components/deck/types";

const runOf = (base: DeckRun, text: string, b: boolean): DeckRun => ({ ...base, text, b });
const setText = (e: DeckElement, parts: [string, boolean][], sz?: number): DeckElement => {
  if (e.t !== "shape" || !e.text) return e;
  const p0 = e.text.paras[0];
  const base = p0.runs.find((r) => r.text && !r.b) ?? p0.runs[0];
  return { ...e, text: { ...e.text, paras: [{ ...p0, runs: parts.map(([t, b]) => runOf({ ...base, ...(sz ? { sz } : {}) }, t, b)) }] } } as DeckElement;
};
/** "a, b, c" with the named items bold: list(["a","b"], ", c") */
const list = (bold: string[], rest = ""): [string, boolean][] => [...bold.flatMap((t, i): [string, boolean][] => (i ? [[", ", false], [t, true]] : [[t, true]])), ...(rest ? ([[rest, false]] as [string, boolean][]) : [])];

/**
 * Slide 7 (PowerPoint slide 8, data sourcing breakdown): the body now matches the 24 CDEs. Title, layout and the
 * rest are unchanged. The six lists show exactly the 24 CDEs in bold (placed by their golden source); the counts
 * are read from OBTAINED in data/foundation.ts.
 */
export function slide7Body(slide: DeckSlide): DeckSlide {
  const els = [...slide.elements];
  const SZ = 10.5;
  els[6] = setText(els[6], list(["Customer ID", "NRIC / FIN token", "date of birth", "annual income", "income verification date", "product code held", "account status"], ", credit bureau grade"), SZ);
  els[10] = setText(els[10], list(["Transaction ID", "amount", "currency", "merchant category code", "days past due"], ", card status, overseas flag"), SZ);
  els[14] = setText(els[14], list(["End-of-day balance"], ", salary credit, deposit activity"), SZ);
  els[18] = setText(els[18], list(["Event ID", "receipt time"], ", product page views, click-throughs, abandoned applications"), SZ);
  els[22] = setText(els[22], list(["Consent permission", "channel", "purpose", "effective time", "offer ID", "outcome", "eligibility flag", "rule version", "dispatch time"], ", offer terms, referrals"), SZ);
  els[28] = setText(els[28], [["24 CDEs, BY HOW THEY ARE OBTAINED", true]]);
  // four tiles in the width of the three: Collected, Received, Bought, Shared
  const gap = 0.1;
  const tw = (4.65 - 3 * gap) / 4;
  const sub = ["Fix at source", "Check at the door", "Bureau data: not a CDE", "Shopee data: not a CDE"];
  const fills = ["#FF6100", "#2B2420", "#6F665F", "#C74400"];
  const tile = (i: number): DeckElement[] => {
    const src = i < 3 ? 29 + 4 * i : 37; // the fourth tile is built from the third
    const x = 8.05 + i * (tw + gap);
    const [bg, num, lab, sb] = [els[src], els[src + 1], els[src + 2], els[src + 3]] as DeckShape[];
    return [
      { ...bg, x, w: tw, fill: { ...bg.fill!, color: fills[i] } },
      setText({ ...num, x: x + 0.1, w: tw - 0.15 }, [[String(OBTAINED_COUNTS[i].n), false]]),
      setText({ ...lab, x: x + 0.1, w: tw - 0.12 }, [[OBTAINED_COUNTS[i].k, true]]),
      setText({ ...sb, x: x + 0.1, w: tw - 0.16 }, [[sub[i], false]]),
    ];
  };
  const tiles = [0, 1, 2, 3].flatMap(tile);
  els.splice(29, 12, ...tiles);
  return { ...slide, elements: els };
}

/** Replace text inside a slide's runs. */
export function patchText(slide: DeckSlide, pairs: [string, string][]): DeckSlide {
  return {
    ...slide,
    elements: slide.elements.map((e) => {
      if (e.t !== "shape" || !e.text) return e;
      const paras = e.text.paras.map((p) => ({ ...p, runs: p.runs.map((r) => (r.text ? { ...r, text: pairs.reduce((t, [a, b]) => t.split(a).join(b), r.text) } : r)) }));
      return { ...e, text: { ...e.text, paras } } as DeckElement;
    }),
  };
}

/** Rollout: Tier 1 rules green, and the zero-tolerance rules at 100% (the count is read from the rules). */
export const rolloutText = (s: DeckSlide) => patchText(s, [["Every Tier 1 rule at 100%", `Every Tier 1 rule green, and the ${COUNTS.zeroTolerance} zero-tolerance rules at 100%`]]);
/** Conclusion: the 24 CDEs in ten groups. */
export const conclusionText = (s: DeckSlide) => patchText(s, [["ten CDEs", "24 critical data elements in ten groups"], ["ten elements", "24 critical data elements in ten groups"]]);

/** The section header with a new number and label, e.g. "09  Implementation and Conclusion". */
export function relabel(slide: DeckSlide, label: string, num = ""): DeckSlide {
  return {
    ...slide,
    elements: slide.elements.map((el) => {
      if (el.t !== "shape" || !el.text || Math.abs(el.y - 0.32) > 0.02) return el;
      const [p0, ...paras] = el.text.paras;
      const [r0, r1, ...runs] = p0?.runs ?? [];
      if (r0?.sz !== 18 || !r1) return el;
      return { ...el, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, text: num ? `${num}  ` : "" }, { ...r1, text: label }, ...runs] }, ...paras] } } as DeckElement;
    }),
  };
}
