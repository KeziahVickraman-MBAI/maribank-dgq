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
