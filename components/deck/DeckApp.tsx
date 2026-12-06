"use client";

import { conclusionText, crossSellSpacing, relabel, retitle, rolloutSpacing, rolloutText, slide7Body } from "@/data/layoutTweaks";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import deckData from "@/data/deck.json";
import type { DeckData, DeckSlide } from "./types";
import { PptxSlide } from "./PptxSlide";
import { blocksOf } from "./reveal";
import { OverviewScene } from "@/components/scene/OverviewScene";
import EDGES from "@/data/deck-edges.json";
import { EcosystemScene } from "@/components/scene/EcosystemScene";
import { BusinessModelScene } from "@/components/scene/BusinessModelScene";
import { ValuationScene } from "@/components/scene/ValuationScene";
import { SceneStage } from "@/components/scene/SceneStage";
import { CrossSellScene } from "@/components/scene/CrossSellScene";
import { BirthdayScene } from "@/components/scene/BirthdayScene";
import { TargetingScene } from "@/components/scene/TargetingScene";
import { useSteps } from "@/components/scene/useSteps";
import { SCENE_META, type SceneSlug } from "@/components/scene/meta";
import { AgendaSlide, AppendixSlide, C, ThankYouSlide, TitleSlide, type AgendaRow, type AppendixRow, type CoverNav } from "@/components/slides/Covers";
import { BackChip, DeckNav, SeeMore, SlideNote } from "./Journey";
import { FIRST_SOURCE, LINKED, NOTE, SEE_MORE } from "@/data/journey";
import { IntroSlide } from "@/components/slides/IntroSlide";
import { StrategySlide, ValueSlide } from "@/components/slides/StrategySlides";
import { ORDER, type OrderEntry } from "@/data/slideOrder";
import { NEW_META } from "@/data/newSlideMeta";
import { NEW_COMPONENTS } from "@/components/new/registry";
import { componentCopy } from "@/components/new/copies";

const DECK = deckData as unknown as DeckData;
const PPTX_URL = "/Group-G-MariBank-Hyperpersonalisation.pptx";

/**
 * A slide in the web deck: a slide from the .pptx (`orig` = its number in PowerPoint), a mockup scene, or a NEW slide
 * (CDE and data quality update, `isNew`). The order and the old/new status of every slide live in data/slideOrder.ts.
 */
type Entry = DeckSlide & {
  id: string;
  isNew: boolean;
  orig: number | null;
  scene?: SceneSlug;
  after?: number;
  /** id of a NEW slide drawn by a component in components/new (data/newSlideMeta.ts has its title, notes and steps). */
  newId?: string;
  steps?: number;
  auto?: Record<number, number>;
  appendix?: boolean;
  /** Which slide's edge colours to continue in the bands around the slide. */
  edge?: string;
};
type Mode = "all" | "old" | "new";

/** The appendix divider is PowerPoint slide 19. */
const APPENDIX_DIVIDER = 19;

/**
 * The value box on the three component slides showed a figure ("S$1.44m", "a year · Wrap") with no basis. It now
 * shows the lever and financial value from the report's data monetisation table (page 02).
 */
const VALUE_BOX: Record<number, [string, string]> = {
  12: ["Improve", "Cost reduction and increased revenue"],
  13: ["Improve", "Cost reduction and increased revenue"],
  14: ["Wrap", "Social capital and indirect revenue"],
};
const revalue = (s: DeckSlide): DeckSlide => {
  const v = VALUE_BOX[s.n];
  if (!v) return s;
  return {
    ...s,
    elements: s.elements.map((el) => {
      if (el.t !== "shape" || !el.text) return el;
      const [p0] = el.text.paras;
      const r0 = p0?.runs[0];
      const text = r0?.text ?? "";
      // the lever word is a little smaller than the old figure, so the financial value below gets room for two lines
      if (/^S\$[\d.]+m$/.test(text)) return { ...el, y: el.y - 0.04, h: 0.5, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, sz: 25, text: v[0] }] }] } };
      if (/^a year\b/.test(text)) return { ...el, y: el.y - 0.16, h: 0.42, text: { ...el.text, anchor: "t", paras: [{ ...p0, lnSpc: 0.95, runs: [{ ...r0, text: v[1] }] }] } };
      return el;
    }),
  };
};

/** Speaker notes for slides rebuilt on the web (the .pptx notes describe the old content). */
const NOTES: Record<number, string[]> = {
  6: [
    "KEZIAH (0:25). Data flows in from the left: MariBank’s own customer data and aggregated Shopee insights. It feeds a trusted data foundation and a data culture embedded across the firm. AI-driven hyperpersonalisation is the tool that puts that data to work, and the result is higher profitability.",
    "We monetise the data in two ways, using MIT’s framework. We Improve our business processes and decisions: cross-selling brings higher conversion and contribution per customer with less manual campaign work, and segment targeting means better-informed decisions, less marketing wastage and more productive teams. And we Wrap our products in a personalised dashboard and experience: spending insights, birthday greetings and personalised rewards. We are not pursuing Sell at this moment.",
  ],
  7: [
    "KEZIAH (0:25). What is the data worth to MariBank? On an illustrative basis, about 213,000 dollars a year in net benefit: 288,000 dollars of incremental net contribution, less 75,000 dollars of additional operating costs.",
    "Under Incremental Revenue, hyperpersonalisation lifts conversions and contribution, led by the Mari Credit Card at 192,000 dollars, then Mari Instant Loan and Mari Invest. Reduced Cost, from less marketing wastage, data preparation and manual campaign work, is a complementary view of about 71,000 dollars net after the same additional operating costs; we do not add the two together.",
    "We adopted the Income Approach because the data’s value lies in the economic benefits it enables, not its replacement cost or market price, neither of which is visible for this project. We favour Incremental Revenue over Reduced Cost because revenue growth is the key outcome of hyperpersonalisation and directly supports MariBank’s objective of sustainable profitability. These figures cover only this project’s use cases, so there is room to scale as hyperpersonalisation reaches more products and journeys. The full workings are in Appendix D.",
  ],
};

/**
 * A PowerPoint slide moved out of the presentation flow into the appendix (`appendix: true` in data/slideOrder.ts):
 * its section header ("02  Our data journey") becomes its appendix label; buildSlides sets the letter by position.
 * `name` and `topic` are its row on the appendix divider.
 */
const MOVED_LABEL: Record<number, { label: string; name: string; topic: string }> = {
  5: { label: "Appendix: data journey", name: "Our data journey", topic: "Data foundations before the AI" },
};
/** Set the appendix letter (and, for a moved slide, the label) in a slide's section header at (0.6", 0.32"). */
const withHeader = (s: DeckSlide, letter: string, label?: string): DeckSlide => ({
  ...s,
  elements: s.elements.map((el) => {
    if (el.t !== "shape" || !el.text || Math.abs(el.y - 0.32) > 0.02) return el;
    const [p0, ...paras] = el.text.paras;
    const [r0, r1, ...runs] = p0?.runs ?? [];
    if (r0?.sz !== 18) return el;
    const space = (r0.text ?? "").match(/\s*$/)?.[0] || "  ";
    const second = r1 ? [{ ...r1, text: label ?? r1.text }] : [];
    return { ...el, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, text: letter + space }, ...second, ...runs] }, ...paras] } };
  }),
});

/** Section numbers after the three component sections (06 to 08) moved to the appendix: governance 09 → 06, implementation 10 → 07. */
const SECTION_NUM: Record<number, string> = {};
/** Edits to kept PowerPoint slides in the story deck: slide 7's body, and the rollout and conclusion slides (header "09 Implementation and Conclusion"). */
const KEPT_EDITS: Record<number, (s: DeckSlide) => DeckSlide> = {
  8: slide7Body,
  16: (s) => relabel(rolloutText(s), "Implementation and Conclusion", "07"),
  17: (s) => relabel(conclusionText(s), "Implementation and Conclusion", "07"),
};

function entryOf(o: OrderEntry): Entry {
  if (o.kind === "pptx") {
    const s = DECK.slides.find((x) => x.n === o.n);
    if (!s) throw new Error(`slideOrder: no PowerPoint slide ${o.n}`);
    const fixed = revalue(retitle(o.n === 16 ? rolloutSpacing(s) : o.n === 12 ? crossSellSpacing(s) : s));
    const moved = o.appendix ? MOVED_LABEL[o.n] : undefined;
    const base0 = moved ? withHeader(fixed, "?", moved.label) : SECTION_NUM[o.n] ? withHeader(fixed, SECTION_NUM[o.n]) : fixed;
    const base = !o.appendix && KEPT_EDITS[o.n] ? KEPT_EDITS[o.n](base0) : base0;
    return { ...base, notes: NOTES[o.n] ?? base.notes, id: o.id, isNew: false, orig: o.n, appendix: o.appendix };
  }
  if (o.kind === "scene") return { n: 0, id: o.id, isNew: false, orig: null, scene: o.slug, after: o.after, layout: "scene", bg: "#FFFFFF", title: SCENE_META[o.slug].title, elements: [], notes: [], hidden: false };
  const meta = NEW_META[o.id];
  if (!meta) throw new Error(`slideOrder: no NEW_META for ${o.id}`);
  if (o.kind === "clone") return { ...revalue({ ...(o.src === 12 ? crossSellSpacing(componentCopy(o.src)) : componentCopy(o.src)), n: o.src }), id: o.id, isNew: true, orig: null, after: o.after, notes: meta.notes, edge: `p${o.src}`, appendix: o.appendix };
  return { n: 0, id: o.id, isNew: true, orig: null, after: o.after, newId: o.id, layout: "new", bg: "#FFFFFF", title: meta.title, elements: [], notes: meta.notes, hidden: false, steps: meta.steps, auto: meta.auto, appendix: o.appendix };
}

/** The slides for a show mode ("old only" is exactly the deck as it was before the update). n = position in the web deck (shown as the page number). */
const buildSlides = (mode: Mode): Entry[] => {
  const out = ORDER.filter((o) => mode === "all" || (mode === "old") === (o.status === "old")).map((o, i) => ({ ...entryOf(o), n: i + 1 }));
  // .pptx appendix slides (and slides moved into the appendix) take their letter from their place among the appendix
  // slides, so a slide left out or moved in never leaves a gap in the letters
  // the component summary slides (clones) moved into the appendix take their letter and label the same way
  return out.map((e, i) =>
    e.orig != null && (e.orig > APPENDIX_DIVIDER || e.appendix)
      ? { ...e, ...withHeader(e, appendixLetterAt(out, i)) }
      : e.edge && e.appendix
        ? { ...e, ...withHeader(e, appendixLetterAt(out, i), NEW_META[e.id].label) }
        : e,
  );
};

/** The id to land on when the show mode changes: the same slide if it is still there, else the next slide in the order that is. */
function nearestIndex(slides: Entry[], id: string): number {
  const at = ORDER.findIndex((o) => o.id === id);
  for (let k = at; k < ORDER.length; k++) {
    const i = slides.findIndex((s) => s.id === ORDER[k].id);
    if (i >= 0) return i;
  }
  for (let k = at - 1; k >= 0; k--) {
    const i = slides.findIndex((s) => s.id === ORDER[k].id);
    if (i >= 0) return i;
  }
  return 0;
}
const MODE_PREF_KEY = "groupg-deck-show";

/** PowerPoint slides drawn in the layout of the group's PDF deck (components/slides/Covers.tsx) instead of from the .pptx shapes. */
const COVER = { title: 1, agenda: 2, intro: 3, strategy: 6, value: 7, thanks: 18, appendix: 19 } as const;
const COVER_SLIDES = new Set<number>(Object.values(COVER));

/** Web-deck numbers for PowerPoint slides a..b. A scene or NEW slide belongs to the section of the slide it follows. */
const webRangeIn = (slides: Entry[], a: number, b: number): [number, number] => {
  const inRange = (k: number) => k >= a && k <= b;
  // a slide moved into the appendix counts in the appendix section, not its old one
  const sectionOf = (e: Entry) => (e.orig != null ? (e.appendix ? APPENDIX_DIVIDER : e.orig) : (e.after ?? NaN));
  const ns = slides.filter((e) => inRange(sectionOf(e))).map((e) => e.n);
  if (ns.length) return [Math.min(...ns), Math.max(...ns)];
  // nothing of this section is in the deck (a slide left out, as the "S$2.8m" slide, or the three component sections, now in the appendix): no number, so the agenda and the appendix divider drop its row
  return [NaN, NaN];
};

/** The slide after web slide i (0-based): its number and its section label, e.g. "02 Our innovation". */
const nextOfIn = (slides: Entry[], i: number) => {
  const e = slides[i + 1];
  if (!e) return undefined;
  if (e.scene) return { n: e.n, label: `${SCENE_META[e.scene].num} ${SCENE_META[e.scene].label}` };
  if (e.newId) return { n: e.n, label: `${NEW_META[e.newId].num} ${NEW_META[e.newId].label}`.trim() };
  const head = e.elements.find((el) => el.t === "shape" && el.text && el.y < 0.7 && el.text.paras[0]?.runs.some((r) => r.sz === 18));
  const text = head && head.t === "shape" && head.text ? head.text.paras.map((p) => p.runs.map((r) => r.text ?? "").join("")).join(" ") : "";
  return { n: e.n, label: text.replace(/\s+/g, " ").trim() || e.title };
};

/** Slide 3's two fact icons open appendix slides: the ecosystem bank and the business model. */
const introLinksIn = (slides: Entry[]) =>
  (["ecosystem", "business-model"] as const).map((slug) => {
    const e = slides.find((x) => x.scene === slug);
    return e ? { n: e.n, label: `${SCENE_META[slug].num} ${SCENE_META[slug].appendix ?? SCENE_META[slug].short}` } : undefined;
  });

const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** Scenes and NEW slides placed in the appendix, as extra rows on the appendix divider. */
const appendixRowsIn = (slides: Entry[]): AppendixRow[] =>
  slides
    .filter((e) => (e.scene && SCENE_META[e.scene].appendix) || (e.appendix && e.orig == null && !e.scene) || (e.orig != null && e.appendix && MOVED_LABEL[e.orig]))
    .map((e) => {
      if (e.orig != null && MOVED_LABEL[e.orig]) return { letter: "", name: MOVED_LABEL[e.orig].name, topic: MOVED_LABEL[e.orig].topic, web: e.n };
      if (e.scene) {
        const m = SCENE_META[e.scene];
        return { letter: m.num, name: m.appendix!, topic: m.label.replace(/^Appendix:\s*(.)/, (_, c: string) => c.toUpperCase()), web: e.n };
      }
      return { letter: "", name: capital(NEW_META[e.id].label.replace(/^Appendix:\s*/, "")), topic: "", web: e.n, isNew: true };
    });

/** Letter of the appendix slide at index i: its position among the appendix slides (scenes A, B; the .pptx's C to I; NEW ones after). */
const appendixLetterAt = (slides: Entry[], i: number) => {
  const k = slides.slice(0, i).filter((e) => (e.scene && SCENE_META[e.scene].appendix) || (e.orig != null && (e.orig > APPENDIX_DIVIDER || !!e.appendix)) || (e.appendix && e.orig == null && !e.scene)).length;
  return k < 26 ? String.fromCharCode(65 + k) : "A" + String.fromCharCode(65 + k - 26); // A to Z, then AA, AB, …
};

/** Deck slides (by their PowerPoint number) that can also open a scene full screen (D key or the toolbar). */
const DEMO_SLIDES: Record<number, SceneSlug> = { 12: "cross-sell", 13: "targeting", 14: "customer-experience" };
const demoFor_ = (e: Entry) => (e.orig != null ? DEMO_SLIDES[e.orig] : undefined);
const MODE_KEY = "groupg-deck-reveal";

/**
 * Bands around the slide when the screen is not 16:9: each band continues the colours along that edge of the
 * slide (sampled by scripts/edge-colours.mjs into data/deck-edges.json), so the slide seems to fill the screen.
 */
type Edge = string | string[];
const edgeKey = (e: Entry) => e.edge ?? (e.scene ? `s:${e.scene}` : e.newId ? `n:${e.id}` : `p${e.orig}`);
/**
 * Bands set by hand: the orange cover slides (title, thank you, appendix) sit on white, like the white content
 * slides, so the slide's own edge stays visible instead of the orange running off the screen.
 */
type Edges = { top: Edge; bottom: Edge; left: Edge; right: Edge };
const WHITE = { top: "#FFFFFF", bottom: "#FFFFFF", left: "#FFFFFF", right: "#FFFFFF" };
const EDGE_OVERRIDES: Record<string, Edges> = { p1: WHITE, p18: WHITE, p19: WHITE, "n:new-daniel": WHITE };
const edgesOf = (e: Entry) => EDGE_OVERRIDES[edgeKey(e)] ?? (EDGES as Record<string, Edges>)[edgeKey(e)];
/**
 * In full screen the title slide fills the whole screen: orange, with the photo (person, card and its cream curved
 * backdrop) drawn at the full height of the screen instead of the slide, so nothing is cut short or faded. It stays
 * anchored where it sits on the slide (on a screen taller than 16:9 a little of its right edge runs off screen), or,
 * on a wider screen, moves to the right edge. At exactly 16:9 it is where it is on the slide. The slide's own
 * photo and background are hidden in full screen (globals.css), and its text is drawn on top.
 */
const TITLE_PIC = DECK.slides[0].elements.find((e) => e.t === "pic") as Extract<DeckData["slides"][number]["elements"][number], { t: "pic" }> | undefined;
const TITLE_PIC_PX = { w: 938, h: 1080 }; // public/deck-media/image-1-1.png
function TitleFill({ stage, scale }: { stage: { w: number; h: number }; scale: number }) {
  if (!TITLE_PIC) return null;
  const x0 = (stage.w - 1280 * scale) / 2;
  const h = stage.h;
  const w = (h * TITLE_PIC_PX.w) / TITLE_PIC_PX.h;
  const onSlide = x0 + TITLE_PIC.x * 96 * scale; // where the photo starts on the slide
  const left = Math.max(onSlide, stage.w - w);
  return (
    <div className="deck-band" aria-hidden style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden", background: "#FF6100" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={TITLE_PIC.src} alt="" draggable={false} style={{ position: "absolute", left, top: 0, width: w, height: h }} />
      {left + w < stage.w && <div style={{ position: "absolute", left: left + w - 1, top: 0, right: 0, height: h, background: "#FFF8F5" }} />}
    </div>
  );
}
/**
 * In full screen the thank-you slide fills the screen the same way: orange, with the phone and confetti drawn at the
 * full height of the screen (the slide's own copy is hidden in globals.css), and the appendix slide's orange panel
 * runs to the top and bottom of the screen, with the cream behind the list.
 */
const THANKS_PIC = DECK.slides[17].elements.find((e) => e.t === "pic") as Extract<DeckData["slides"][number]["elements"][number], { t: "pic" }> | undefined;
const THANKS_PIC_PX = { w: 1920, h: 2160 }; // public/deck-media/image-18-1.png
function ThanksFill({ stage, scale }: { stage: { w: number; h: number }; scale: number }) {
  if (!THANKS_PIC) return null;
  const x0 = (stage.w - 1280 * scale) / 2;
  const h = stage.h;
  const w = (h * THANKS_PIC_PX.w) / THANKS_PIC_PX.h;
  const left = Math.max(x0 + THANKS_PIC.x * 96 * scale, stage.w - w);
  return (
    <div className="deck-band" aria-hidden style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden", background: C.orange }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={THANKS_PIC.src} alt="" draggable={false} style={{ position: "absolute", left, top: 0, width: w, height: h }} />
    </div>
  );
}
function AppendixFill({ stage, scale }: { stage: { w: number; h: number }; scale: number }) {
  const panel = (stage.w - 1280 * scale) / 2 + 576 * scale; // right edge of the slide's orange panel
  return (
    <div className="deck-band" aria-hidden style={{ position: "absolute", inset: 0, zIndex: 0, background: C.cream }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: panel, background: C.orange }} />
    </div>
  );
}
/**
 * An edge's colours reduced to the backgrounds it starts and ends on (the slide colour, a photo's plain
 * backdrop). Where the edge runs through a photo or a drawing, the band would repeat it as streaks; those
 * stops take the nearest background colour instead.
 */
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const near = (a: string, b: string) => {
  const [p, q] = [rgb(a), rgb(b)];
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 28;
};
function flatten(edge: string[]): string[] {
  const n = edge.length;
  const flats: string[] = [];
  for (const c of [edge[0], edge[1], edge[n - 2], edge[n - 1]]) if (!flats.some((f) => near(f, c))) flats.push(c);
  const snapped = edge.map((c) => flats.find((f) => near(c, f)) ?? null);
  return snapped.map((c, i) => {
    if (c) return c;
    for (let d = 1; d < n; d++) {
      const l = snapped[i - d];
      const r = snapped[i + d];
      if (l || r) return (l ?? r)!;
    }
    return flats[0];
  });
}
const paint = (edge: Edge | undefined, dir: "to right" | "to bottom") => {
  if (!edge) return "#FFFFFF";
  if (typeof edge === "string") return edge;
  const flat = flatten(edge);
  if (flat.every((c) => c === flat[0])) return flat[0];
  // one hard-edged block per run of the same colour
  const n = flat.length;
  const stops: string[] = [];
  for (let i = 0; i < n; ) {
    let j = i;
    while (j < n && flat[j] === flat[i]) j++;
    stops.push(`${flat[i]} ${((i / n) * 100).toFixed(2)}% ${((j / n) * 100).toFixed(2)}%`);
    i = j;
  }
  return `linear-gradient(${dir}, ${stops.join(", ")})`;
};

export function DeckApp() {
  const [cur, setCur] = useState(0); // 0-based
  const [mode, setMode] = useState<Mode>("all"); // which slides are shown: all, the old ones only, or the NEW ones only
  const [present, setPresent] = useState(false); // ?present=1: no NEW pills, no show-mode toggle
  const [inner, setInner] = useState(0); // step inside a NEW slide with steps (data/newSlideMeta.ts)
  const [runN, setRunN] = useState(0); // bumps on R so a NEW slide's animation restarts
  const SLIDES = useMemo(() => buildSlides(mode), [mode]);
  const slidesRef = useRef(SLIDES);
  slidesRef.current = SLIDES;
  const webRange = useCallback((a: number, b: number) => webRangeIn(SLIDES, a, b), [SLIDES]);
  const [step, setStep] = useState<number>(Infinity); // blocks shown on the current slide, -1 = header only
  const [revealAll, setRevealAll] = useState(true);
  const [notes, setNotes] = useState(false);
  const [idle, setIdle] = useState(false);
  const [demoFor, setDemoFor] = useState<SceneSlug | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [stage, setStage] = useState({ w: 1280, h: 720 });
  const stageRef = useRef<HTMLDivElement>(null);
  const gotoRef = useRef<HTMLInputElement>(null);
  const slide = SLIDES[Math.min(cur, SLIDES.length - 1)];
  const blocks = useMemo(() => SLIDES.map((s) => (s.orig === 4 || s.scene || s.newId || (s.orig != null && COVER_SLIDES.has(s.orig)) ? [] : blocksOf(s))), [SLIDES]);
  const [bankView, setBankView] = useState(false); // targeting slide: Next goes customer view → bank view first
  const [visit, setVisit] = useState(0); // bumps on every slide change so a scene replays when you arrive

  const say = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout((say as unknown as { h?: number }).h);
    (say as unknown as { h?: number }).h = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // --- navigation ------------------------------------------------------------
  const curRef = useRef(0);
  curRef.current = cur;
  /** Where a "See more" chip was clicked from, so the linked appendix slide's Back chip returns there. */
  const cameFrom = useRef<{ from: string; to: string } | null>(null);
  const show = useCallback(
    (i: number, fromEnd = false) => {
      const n = Math.max(0, Math.min(SLIDES.length - 1, i));
      if (cameFrom.current && SLIDES[n].id !== cameFrom.current.to) cameFrom.current = null;
      setCur(n);
      setVisit((v) => v + 1);
      setBankView(fromEnd);
      setInner(fromEnd ? (SLIDES[n].steps ?? 0) : 0);
      setStep(revealAll || fromEnd ? Infinity : -1);
      if (typeof window !== "undefined" && window.location.hash !== `#${n + 1}`) history.replaceState(null, "", `#${n + 1}`);
    },
    [revealAll, SLIDES],
  );
  const goId = useCallback(
    (id: string, via = false) => {
      const sl = slidesRef.current;
      const i = sl.findIndex((x) => x.id === id);
      if (i < 0) return;
      if (via) cameFrom.current = { from: sl[Math.min(curRef.current, sl.length - 1)].id, to: id };
      show(i);
    },
    [show],
  );
  const numOf = useCallback((id: string) => SLIDES.find((x) => x.id === id)?.n ?? 0, [SLIDES]);
  const goBack = useCallback(
    (id: string) => {
      const t = cameFrom.current?.to === id ? cameFrom.current.from : FIRST_SOURCE[id];
      if (t) goId(t);
    },
    [goId],
  );
  const total = blocks[cur]?.length ?? 0;
  const innerMax = slide.steps ?? 0;
  const onTargeting = SLIDES[cur].scene === "targeting";
  const next = useCallback(() => {
    if (innerMax && inner < innerMax) return setInner(inner + 1);
    if (onTargeting && !bankView) return setBankView(true);
    if (!revealAll && step < total - 1) return setStep((s) => Math.min(s, total - 1) + 1);
    if (cur < SLIDES.length - 1) show(cur + 1);
  }, [revealAll, step, total, cur, show, onTargeting, bankView, inner, innerMax, SLIDES.length]);
  const prev = useCallback(() => {
    if (innerMax && inner > 0) return setInner(inner - 1);
    if (onTargeting && bankView) return setBankView(false);
    if (!revealAll && step >= 0 && step !== Infinity) return setStep((s) => s - 1);
    if (cur > 0) show(cur - 1, true);
  }, [revealAll, step, cur, show, onTargeting, bankView, inner, innerMax]);

  useEffect(() => {
    try {
      setRevealAll(localStorage.getItem(MODE_KEY) !== "one");
    } catch {}
    // ?present=1 hides the NEW pills and the show toggle; ?show=old|new|all picks the slides (else the last choice; "all" in present mode)
    try {
      const q = new URLSearchParams(window.location.search);
      const pres = q.get("present") === "1";
      setPresent(pres);
      const pick = q.get("show"); // no on-screen toggle any more, and no saved choice: the deck always opens on all slides
      if (pick === "old" || pick === "new" || pick === "all") {
        setMode(pick);
        slidesRef.current = buildSlides(pick);
      }
    } catch {}
    const fromHash = () => {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (n >= 1 && n <= slidesRef.current.length) {
        setCur(n - 1);
        setStep(Infinity);
        setInner(0);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const changeMode = useCallback(
    (m: Mode) => {
      if (m === mode) return;
      const idx = nearestIndex(buildSlides(m), slidesRef.current[Math.min(cur, slidesRef.current.length - 1)].id);
      setMode(m);
      setCur(idx);
      setInner(0);
      setVisit((v) => v + 1);
      try {
        localStorage.setItem(MODE_PREF_KEY, m);
      } catch {}
      history.replaceState(null, "", `#${idx + 1}`);
      say(m === "all" ? "Showing every slide, old and NEW" : m === "old" ? "Showing the old slides only" : "Showing the NEW slides only");
    },
    [mode, cur, say],
  );

  const setReveal = useCallback(
    (all: boolean) => {
      setRevealAll(all);
      try {
        localStorage.setItem(MODE_KEY, all ? "all" : "one");
      } catch {}
      if (all) setStep(Infinity);
      say(all ? "Every block shown at once · every slide" : "One block at a time: Next brings in each part");
    },
    [say],
  );

  // --- fit the 1280 x 720 slide to the stage ---------------------------------
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setScale(Math.min(r.width / 1280, r.height / 720));
      setStage({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // --- full screen (the title slide's bands change with it) -----------------------
  const [full, setFull] = useState(false);
  useEffect(() => {
    const on = () => {
      setFull(!!document.fullscreenElement);
      // the full-screen button keeps focus after the click; drop it so the arrow keys drive the deck straight away
      const a = document.activeElement as HTMLElement | null;
      if (a && a !== document.body && !a.closest("input,select,textarea")) a.blur();
      window.focus();
    };
    setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  // --- actions -----------------------------------------------------------------
  const toggleFull = useCallback(() => {
    try {
      const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
      p?.catch?.(() => {});
    } catch {}
  }, []);
  const doPrint = useCallback(() => {
    setStep(Infinity);
    setInner(slide.steps ?? 0);
    setTimeout(() => window.print(), 50);
  }, [slide]);
  const downloadPptx = useCallback(() => {
    const a = document.createElement("a");
    a.href = PPTX_URL;
    a.download = "Group G - MariBank Hyperpersonalisation.pptx";
    document.body.appendChild(a);
    a.click();
    a.remove();
    say("Downloaded the deck as a PowerPoint file");
  }, [say]);
  // --- keyboard ------------------------------------------------------------------
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (demoFor) return;
      if (t.closest?.("input,select,textarea")) return;
      // Space still presses a focused button; the arrows always move the deck, even after clicking a button
      if (["ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && t.tagName !== "BUTTON")) {
        e.preventDefault();
        if (e.key === "PageDown") show(cur + 1);
        else next();
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        if (e.key === "PageUp") show(cur - 1);
        else prev();
      } else if (e.key === "Home") show(0);
      else if (e.key === "End") show(SLIDES.length - 1);
      else if ((e.key === "r" || e.key === "R") && slide.steps) {
        setInner(0);
        setRunN((r) => r + 1);
      } else if (e.key === "n" || e.key === "N") setNotes((v) => !v);
      else if ((e.key === "f" || e.key === "F") && document.fullscreenEnabled) toggleFull();
      else if (e.key === "v" || e.key === "V") setReveal(!revealAll);
      else if (e.key === "p" || e.key === "P") doPrint();
      else if (e.key === "d" || e.key === "D") {
        const d = demoFor_(slide);
        if (d) setDemoFor(d);
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        gotoRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cur, next, prev, show, toggleFull, setReveal, revealAll, doPrint, slide, demoFor, SLIDES.length]);

  // --- toolbar shows only while the pointer is near the bottom edge -------------
  useEffect(() => {
    let h: number | undefined;
    const onMove = (e: MouseEvent) => {
      const near = e.clientY > window.innerHeight - 110;
      window.clearTimeout(h);
      if (near) setIdle(false);
      else h = window.setTimeout(() => setIdle(true), 800);
    };
    h = window.setTimeout(() => setIdle(true), 2500);
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.clearTimeout(h);
    };
  }, []);

  // a NEW slide with steps that moves on by itself (data/newSlideMeta.ts `auto`): after reaching step n, to n + 1 after ms
  useEffect(() => {
    const a = slide.auto;
    if (!a || !slide.steps || a[inner] == null || inner >= slide.steps) return;
    const t = window.setTimeout(() => setInner((v) => (v === inner ? v + 1 : v)), a[inner]);
    return () => window.clearTimeout(t);
  }, [slide, inner, runN, visit]);

  // scenes draw their own page number: keep it in step with where this show mode puts them
  // scenes in the appendix also take their letter from their place among the appendix slides
  useMemo(() => {
    SLIDES.forEach((e, i) => {
      if (!e.scene) return;
      SCENE_META[e.scene].page = e.n;
      if (SCENE_META[e.scene].appendix) SCENE_META[e.scene].num = appendixLetterAt(SLIDES, i);
    });
  }, [SLIDES]);
  // the valuation slide's "Full workings" button goes to the valuation workings in the appendix
  const workings = useMemo(() => {
    const e = SLIDES.find((x) => x.scene === "valuation");
    return e ? { n: e.n, letter: appendixLetterAt(SLIDES, SLIDES.indexOf(e)) } : undefined;
  }, [SLIDES]);
  const nav: CoverNav = { webRange, go: (n: number) => show(n - 1) };
  // agenda rows follow the story: slide numbers are looked up by id, so they stay right whenever the order changes
  const agendaRows = useMemo<AgendaRow[]>(() => {
    const nOf = (id: string) => SLIDES.find((x) => x.id === id)?.n ?? NaN;
    const row = (a: string, b: string, title: string, sub: string): AgendaRow => ({ from: nOf(a), to: nOf(b), title, sub });
    return [
      row("p3", "p3", "Introduction to MariBank", "Value proposition, objectives and scope"),
      row("new-04", "new-04", "Our innovation", "Three components and our data journey"),
      row("p6", "p7", "Data strategy and financial value", "Current to target state, and what it is worth"),
      row("new-approach", "new-approach", "Our data management approach", "The data journey, governed throughout"),
      row("new-reqdom", "new-gaps", "Data requirements and gap assessment", "What data do I need? Requirements, domains, gaps"),
      row("new-cde", "new-app-docs", "Critical data identification and documentation", "CDEs, definitions and lifecycle"),
      row("new-arch", "new-arch", "Data architecture, flow and lineage", "Five layers, two control gates"),
      row("new-dqmethod", "new-rules", "Data quality assessment", "Is it good enough? Profiling, rules, thresholds"),
      row("new-issues", "new-fix", "Pitfalls, root causes and remediation", "Issues by consequence, causes, fixes"),
      row("new-map", "new-lines", "Policies, data culture and governance", "How do I control it? Who performs the controls?"),
      row("new-rollout", "new-conclusion", "Conclusion and critical evaluation", "Roadmap, management decisions, recommendation"),
    ].filter((r) => Number.isFinite(r.from));
  }, [SLIDES]);
  const introLinks = useMemo(() => introLinksIn(SLIDES), [SLIDES]);
  const appendixRows = useMemo(() => appendixRowsIn(SLIDES), [SLIDES]);
  const renderSlide = (s: Entry, i: number) => {
    if (s.scene) return <DeckScene key={i === cur ? `live-${visit}` : "idle"} slug={s.scene} active={i === cur} bankView={i === cur && bankView} onBankView={setBankView} />;
    const shown = i === cur ? step : Infinity;
    const hidden = new Set<number>();
    if (shown !== Infinity) blocks[i].forEach((b, k) => k > shown && b.forEach((idx) => hidden.add(idx)));
    const withReveal = hidden.size ? { ...s, elements: s.elements.map((e, idx) => (hidden.has(idx) ? { ...e, _hidden: true } : e)) } : s;
    if (s.orig === 4) return <OverviewScene key={i === cur ? `live-${visit}` : "idle"} startOpen={i !== cur} />;
    if (s.id === "new-04") return <OverviewScene key={i === cur ? `live-${visit}` : "idle"} startOpen={i !== cur} title={NEW_META["new-04"].title} page={s.n} />;
    if (s.newId && NEW_COMPONENTS[s.newId]) {
      const Slide = NEW_COMPONENTS[s.newId];
      const meta = NEW_META[s.newId];
      return <Slide key={i === cur ? `live-${visit}-${runN}` : "idle"} n={s.n} num={s.appendix ? appendixLetterAt(SLIDES, i) : meta.num} label={meta.label} concept={s.appendix ? undefined : meta.concept} title={meta.title} step={i === cur ? inner : (s.steps ?? 0)} run={runN} active={i === cur} setStep={setInner} />;
    }
    if (s.orig === COVER.strategy) return <StrategySlide slide={s} />;
    if (s.orig === COVER.value) return <ValueSlide slide={s} workings={workings} go={nav.go} />;
    if (s.orig === COVER.title) return <TitleSlide slide={s} />;
    if (s.orig === COVER.agenda) return <AgendaSlide slide={s} appendix={DECK.slides[COVER.appendix - 1]} nav={nav} rows={agendaRows} />;
    if (s.orig === COVER.intro) return <IntroSlide slide={s} next={nextOfIn(SLIDES, i)} go={nav.go} factLinks={introLinks} />;
    if (s.orig === COVER.thanks) return <ThankYouSlide slide={s} />;
    if (s.orig === COVER.appendix) return <AppendixSlide slide={s} deck={DECK.slides} nav={nav} extra={appendixRows} />;
    return <PptxSlide slide={withReveal as DeckSlide} />;
  };

  return (
    <div className={`deck-root ${idle && !notes ? "is-idle" : ""}`}>
      <div className="deck-shell" style={{ right: notes ? 380 : 0 }}>
        <div ref={stageRef} className="deck-stage">
          {full && slide.orig === COVER.title ? <TitleFill stage={stage} scale={scale} /> : full && slide.orig === COVER.thanks ? <ThanksFill stage={stage} scale={scale} /> : full && slide.orig === COVER.appendix ? <AppendixFill stage={stage} scale={scale} /> : <Bands edges={edgesOf(slide)} stage={stage} scale={scale} />}
          <div className="deck-scaler" style={{ width: 1280 * scale, height: 720 * scale }}>
            <DeckNav.Provider value={{ goId, numOf }}>
            <div className="deck-slides" style={{ transform: `scale(${scale})` }}>
              {SLIDES.map((s, i) => (
                <section
                  key={s.id}
                  className={`deck-slide ${i === cur ? "active" : ""}`}
                  aria-hidden={i !== cur}
                  data-title={s.title}
                  data-edge={edgeKey(s)}
                  data-id={s.id}
                  onClick={
                    i === cur && s.steps
                      ? (e) => {
                          if (!(e.target as HTMLElement).closest("button,a,select,input,[data-scroll]")) next();
                        }
                      : undefined
                  }
                >
                  {renderSlide(s, i)}
                  {SEE_MORE[s.id] && <SeeMore chips={SEE_MORE[s.id]} go={(id) => goId(id, true)} />}
                  {NOTE[s.id] && <SlideNote>{NOTE[s.id]}</SlideNote>}
                  {LINKED.has(s.id) && <BackChip onClick={() => goBack(s.id)} />}
                </section>
              ))}
            </div>
            </DeckNav.Provider>
          </div>
        </div>
      </div>

      <div className="deck-toolbar" role="toolbar" aria-label="Slide controls">
        <button onClick={prev} aria-label="Previous slide" title="Previous (←)">
          ◀
        </button>
        <span className="count">
          <GotoBox inputRef={gotoRef} cur={cur} total={SLIDES.length} onGo={(n) => show(n - 1)} />
          <span className="tot">/ {SLIDES.length}</span>
        </span>
        <button onClick={next} aria-label="Next slide" title="Next (→ or Space)">
          ▶
        </button>
        <span className="sep" />
        <button onClick={() => setReveal(!revealAll)} className={revealAll ? "" : "on"} title="Step through each block, or show every block at once (V)">
          {revealAll ? "Reveal: all at once" : "Reveal: one by one"}
        </button>
        <button onClick={() => setNotes((v) => !v)} className={notes ? "on" : ""} title="Speaker notes (N)">
          Notes
        </button>
        {demoFor_(slide) && (
          <button onClick={() => setDemoFor(demoFor_(slide)!)} className="accent" title={`Open the ${SCENE_META[demoFor_(slide)!].short} scene (D)`}>
            ▢ Demo
          </button>
        )}
        <button onClick={downloadPptx} title="Download the deck as a PowerPoint file (the group's .pptx, with speaker notes)">
          ⤓ Download .pptx
        </button>
        <span className="sep" />
        <button onClick={doPrint} title="Print or save as PDF, one slide per page (P)">
          ⎙ Print / PDF
        </button>
        <button onClick={toggleFull} aria-label="Full screen" title="Full screen (F)">
          ⛶ Full screen
        </button>
      </div>

      <aside className="deck-notes" aria-label="Speaker notes" hidden={!notes}>
        <h6>
          Speaker notes · slide {slide.n}
          {slide.orig != null && slide.orig !== slide.n ? ` (PowerPoint slide ${slide.orig})` : ""}
          {slide.scene ? " · mockup" : ""}
        </h6>
        {slide.notes.length ? slide.notes.map((p, i) => <p key={i}>{p}</p>) : <p className="empty">No notes for this slide.</p>}
      </aside>

      <div className={`deck-toast ${toast ? "on" : ""}`} role="status">
        {toast}
      </div>

      {demoFor && <SceneOverlay slug={demoFor} onClose={() => setDemoFor(null)} />}

    </div>
  );
}

function GotoBox({ inputRef, cur, total, onGo }: { inputRef: React.RefObject<HTMLInputElement | null>; cur: number; total: number; onGo: (n: number) => void }) {
  const [val, setVal] = useState(String(cur + 1));
  const [bad, setBad] = useState(false);
  useEffect(() => setVal(String(cur + 1)), [cur]);
  return (
    <input
      ref={inputRef}
      className={`goto ${bad ? "bad" : ""}`}
      value={val}
      inputMode="numeric"
      aria-label="Go to slide number"
      title="Type a slide number and press Enter (G)"
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        setVal(e.target.value.replace(/\D/g, "").slice(0, 3));
        setBad(false);
      }}
      onBlur={() => {
        setVal(String(cur + 1));
        setBad(false);
      }}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === "Enter") {
          const n = parseInt(val, 10);
          if (n >= 1 && n <= total) {
            onGo(n);
            (e.target as HTMLInputElement).blur();
          } else setBad(true);
        } else if (e.key === "Escape") (e.target as HTMLInputElement).blur();
      }}
    />
  );
}

/** A component scene over the deck. → and ← step through its animation, R replays, Esc closes. */
function SceneOverlay({ slug, onClose }: { slug: SceneSlug; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 bg-[#ECE7E2]">
      <SceneStage slug={slug} />
      <button onClick={onClose} className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 font-sans text-[12px] text-dark-2 hover:bg-white">
        ✕ Back to the deck (Esc)
      </button>
    </div>
  );
}

/** The four bands around the slide (only the ones with room show: top/bottom on a taller screen, sides on a wider one). */
function Bands({ edges, stage, scale }: { edges?: { top: Edge; bottom: Edge; left: Edge; right: Edge }; stage: { w: number; h: number }; scale: number }) {
  const w = 1280 * scale;
  const h = 720 * scale;
  const x = (stage.w - w) / 2;
  const y = (stage.h - h) / 2;
  const band = (style: React.CSSProperties, bg: string) => <div className="deck-band" aria-hidden style={{ position: "absolute", zIndex: 1, background: bg, ...style }} />;
  // each band reaches 2 px over the slide edge, hiding any hairline where an image meets the edge
  return (
    <>
      {y > 0.5 && band({ left: x, width: w, top: 0, height: y + 2 }, paint(edges?.top, "to right"))}
      {y > 0.5 && band({ left: x, width: w, bottom: 0, height: y + 2 }, paint(edges?.bottom, "to right"))}
      {x > 0.5 && band({ top: y, height: h, left: 0, width: x + 2 }, paint(edges?.left, "to bottom"))}
      {x > 0.5 && band({ top: y, height: h, right: 0, width: x + 2 }, paint(edges?.right, "to bottom"))}
    </>
  );
}

/**
 * A mockup scene as a deck slide. When it is the current slide it plays from the start (it is remounted
 * on every arrival); otherwise it sits on its final step, which is also what Print shows.
 * Click the phone to advance, R to replay. On targeting, Next/Back (or T) switch customer ↔ bank view.
 */
function DeckScene({ slug, active, bankView, onBankView }: { slug: SceneSlug; active: boolean; bankView: boolean; onBankView: (b: boolean) => void }) {
  const meta = SCENE_META[slug];
  const steps = useSteps(meta.steps, meta.auto, active ? undefined : meta.steps);
  useEffect(() => {
    if (!active) return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input,select,textarea")) return;
      if (e.key === "r" || e.key === "R") steps.replay();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [active, steps]);
  if (slug === "ecosystem") return <EcosystemScene key={steps.run} />;
  if (slug === "business-model") return <BusinessModelScene />;
  if (slug === "valuation") return <ValuationScene />;
  if (slug === "cross-sell") return <CrossSellScene key={steps.run} steps={steps} />;
  if (slug === "customer-experience") return <BirthdayScene key={steps.run} steps={steps} />;
  return <TargetingScene key={steps.run} active={active} view={bankView ? "bank" : "customer"} onViewChange={(v) => onBankView(v === "bank")} />;
}
