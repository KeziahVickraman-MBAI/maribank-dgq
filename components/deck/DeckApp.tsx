"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import deckData from "@/data/deck.json";
import type { DeckData, DeckSlide } from "./types";
import { PptxSlide } from "./PptxSlide";
import { blocksOf } from "./reveal";
import { OverviewScene } from "@/components/scene/OverviewScene";
import EDGES from "@/data/deck-edges.json";
import { EcosystemScene } from "@/components/scene/EcosystemScene";
import { BusinessModelScene } from "@/components/scene/BusinessModelScene";
import { SceneStage } from "@/components/scene/SceneStage";
import { CrossSellScene } from "@/components/scene/CrossSellScene";
import { BirthdayScene } from "@/components/scene/BirthdayScene";
import { TargetingScene } from "@/components/scene/TargetingScene";
import { useSteps } from "@/components/scene/useSteps";
import { SCENE_META, type SceneSlug } from "@/components/scene/meta";
import { AgendaSlide, AppendixSlide, ThankYouSlide, TitleSlide, type AppendixRow, type CoverNav } from "@/components/slides/Covers";
import { IntroSlide } from "@/components/slides/IntroSlide";
import { StrategySlide, ValueSlide } from "@/components/slides/StrategySlides";

const DECK = deckData as unknown as DeckData;
const PPTX_URL = "/Group-G-MariBank-Hyperpersonalisation.pptx";

/** A slide in the web deck: a slide from the .pptx (`orig` = its number in PowerPoint) or a mockup scene. */
type Entry = DeckSlide & { orig: number | null; scene?: SceneSlug; after?: number; moved?: boolean };

/** Scenes inserted into the deck, after the given PowerPoint slide: each detail mockup right after its
 * component slide, and the ecosystem (A) and business model (B) as the first two appendix slides, right after
 * the appendix divider (PowerPoint slide 19). */
const APPENDIX_DIVIDER = 19;
const SCENE_AFTER: Record<number, SceneSlug[]> = {
  12: ["cross-sell"],
  13: ["targeting"],
  14: ["customer-experience"],
  [APPENDIX_DIVIDER]: ["ecosystem", "business-model"],
};
/** PowerPoint slides left out of the web deck: 24, "Financial assumptions behind the S$2.8m a year" (old figures with no basis). */
const DROPPED = new Set([24]);

/**
 * PowerPoint slides moved out of the presentation flow into the appendix, placed after the appendix scenes:
 * 5, "The climb starts at base camp" (our data journey). `name` and `topic` are its row on the appendix slide.
 */
const MOVED_TO_APPENDIX: { n: number; label: string; name: string; topic: string }[] = [
  { n: 5, label: "Appendix: data journey", name: "Our data journey", topic: "Data foundations before the AI" },
];
const MOVED = new Set(MOVED_TO_APPENDIX.map((m) => m.n));
const MOVED_LETTER = (i: number) => String.fromCharCode(65 + SCENE_AFTER[APPENDIX_DIVIDER].length + i);
/** A moved slide's section header ("02  Our data journey") becomes its appendix letter and label. */
const toAppendix = (s: DeckSlide, i: number): DeckSlide => ({
  ...s,
  elements: s.elements.map((el) => {
    if (el.t !== "shape" || !el.text || Math.abs(el.y - 0.32) > 0.02) return el;
    const [p0, ...paras] = el.text.paras;
    const [r0, r1, ...runs] = p0?.runs ?? [];
    if (r0?.sz !== 18 || r1?.sz !== 12) return el;
    return { ...el, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, text: `${MOVED_LETTER(i)}  ` }, { ...r1, text: MOVED_TO_APPENDIX[i].label }, ...runs] }, ...paras] } };
  }),
});

/**
 * The .pptx letters its appendix slides A to G. On the web the scenes and moved slides come first and dropped
 * slides are gone, so each kept appendix slide is re-lettered by its place: A and B (scenes), C (moved), then D …
 */
const APPENDIX_SHIFT = SCENE_AFTER[APPENDIX_DIVIDER].length + MOVED_TO_APPENDIX.length;
const APPENDIX_LETTER = new Map(
  DECK.slides.filter((s) => s.n > APPENDIX_DIVIDER && !DROPPED.has(s.n)).map((s, i) => [s.n, String.fromCharCode(65 + APPENDIX_SHIFT + i)]),
);
const reletter = (s: DeckSlide): DeckSlide => {
  const letter = APPENDIX_LETTER.get(s.n);
  if (!letter) return s;
  return {
    ...s,
    elements: s.elements.map((el) => {
      if (el.t !== "shape" || !el.text || el.y > 0.7) return el;
      const [p0, ...paras] = el.text.paras;
      const [r0, ...runs] = p0?.runs ?? [];
      const m = r0?.sz === 18 ? r0.text?.match(/^([A-Z])(\s*)$/) : null;
      if (!m) return el;
      return { ...el, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, text: letter + m[2] }, ...runs] }, ...paras] } };
    }),
  };
};

/**
 * The value box on the three component slides showed a figure ("S$1.44m", "a year · Wrap") with no basis. It now
 * shows the lever and financial value from the report's data monetisation table (page 02).
 */
const VALUE_BOX: Record<number, [string, string]> = {
  12: ["Improve", "Revenue and cost reduction"],
  13: ["Improve", "Revenue and cost reduction"],
  14: ["Wrap", "Social capital"], // "and indirect revenue" does not fit the box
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
      if (/^S\$[\d.]+m$/.test(text)) return { ...el, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, text: v[0] }] }] } };
      if (/^a year\b/.test(text)) return { ...el, text: { ...el.text, paras: [{ ...p0, runs: [{ ...r0, text: v[1] }] }] } };
      return el;
    }),
  };
};

/** Speaker notes for slides rebuilt on the web (the .pptx notes describe the old content). */
const NOTES: Record<number, string[]> = {
  6: [
    "KEZIAH (0:25). Data flows in from the left: MariBank’s own customer data and aggregated Shopee insights. It feeds a trusted data foundation and a data culture embedded across the firm. AI-driven hyperpersonalisation is the tool that puts that data to work, and the result is higher profitability.",
    "We monetise the data in two ways, using MIT’s framework. We Improve our business processes and decisions: cross-selling brings higher conversion and contribution per customer with less manual campaign work, and segment targeting means better-informed decisions, less marketing wastage and more productive teams. And we Wrap our products in a personalised dashboard and experience: spending insights, birthday greetings and personalised rewards. We do not Sell data.",
  ],
  7: [
    "KEZIAH (0:25). We value the data with the Income Approach, because it captures the benefit of actually using the data. The Market Approach lacks comparable deals, and the Cost Approach misses the data’s commercial potential.",
    "The Incremental Revenue method gives 288,000 dollars of benefit a year, mostly from the Mari Credit Card. After 75,000 dollars of extra operating cost, that is about 213,000 dollars net. The Reduced Cost method gives about 71,000 dollars. We prefer Incremental Revenue because growth is the main objective. All figures are hypothetical; the workings are in Appendix D of our report.",
  ],
};

const SLIDES: Entry[] = (() => {
  const out: Entry[] = [];
  for (const s of DECK.slides) {
    if (DROPPED.has(s.n) || MOVED.has(s.n)) continue;
    out.push({ ...revalue(reletter(s)), notes: NOTES[s.n] ?? s.notes, orig: s.n });
    for (const slug of SCENE_AFTER[s.n] ?? [])
      out.push({ n: 0, orig: null, scene: slug, after: s.n, layout: "scene", bg: "#FFFFFF", title: SCENE_META[slug].title, elements: [], notes: [], hidden: false });
    if (s.n === APPENDIX_DIVIDER)
      MOVED_TO_APPENDIX.forEach((m, i) => {
        const moved = DECK.slides.find((d) => d.n === m.n);
        if (moved) out.push({ ...toAppendix(moved, i), orig: moved.n, moved: true });
      });
  }
  return out.map((e, i) => ({ ...e, n: i + 1 })); // n = position in the web deck (shown as the page number)
})();

// Scenes show their own page number: keep it in step with where the deck puts them.
for (const e of SLIDES) if (e.scene) SCENE_META[e.scene].page = e.n;

/** PowerPoint slides drawn in the layout of the group's PDF deck (components/slides/Covers.tsx) instead of from the .pptx shapes. */
const COVER = { title: 1, agenda: 2, intro: 3, strategy: 6, value: 7, thanks: 18, appendix: 19 } as const;
const COVER_SLIDES = new Set<number>(Object.values(COVER));

/** Web-deck numbers for PowerPoint slides a..b. A scene belongs to the section of the slide it follows. */
const webRange = (a: number, b: number): [number, number] => {
  const inRange = (k: number) => k >= a && k <= b;
  // a slide moved to the appendix counts as part of the appendix, not of its old section
  const sectionOf = (e: Entry) => (e.moved ? APPENDIX_DIVIDER : (e.orig ?? e.after ?? NaN));
  const ns = SLIDES.filter((e) => inRange(sectionOf(e))).map((e) => e.n);
  return ns.length ? [Math.min(...ns), Math.max(...ns)] : [NaN, NaN]; // not in the web deck (dropped)
};

/** The slide after web slide i (0-based): its number and its section label, e.g. "02 Our innovation". */
const nextOf = (i: number) => {
  const e = SLIDES[i + 1];
  if (!e) return undefined;
  if (e.scene) return { n: e.n, label: `${SCENE_META[e.scene].num} ${SCENE_META[e.scene].label}` };
  const head = e.elements.find((el) => el.t === "shape" && el.text && el.y < 0.7 && el.text.paras[0]?.runs.some((r) => r.sz === 18));
  const text = head && head.t === "shape" && head.text ? head.text.paras.map((p) => p.runs.map((r) => r.text ?? "").join("")).join(" ") : "";
  return { n: e.n, label: text.replace(/\s+/g, " ").trim() || e.title };
};

/** Slide 3's two fact icons open appendix slides: the ecosystem bank (H) and the business model (I). */
const sceneSlide = (slug: SceneSlug) => SLIDES.find((e) => e.scene === slug);
const INTRO_LINKS = (["ecosystem", "business-model"] as const).map((slug) => {
  const e = sceneSlide(slug);
  return e ? { n: e.n, label: `${SCENE_META[slug].num} ${SCENE_META[slug].appendix ?? SCENE_META[slug].short}` } : undefined;
});

/** Scenes placed in the appendix, as extra rows on the appendix slide. */
const APPENDIX_SCENES: AppendixRow[] = [
  ...SLIDES.filter((e) => e.scene && SCENE_META[e.scene].appendix).map((e) => {
    const m = SCENE_META[e.scene!];
    return { letter: m.num, name: m.appendix!, topic: m.label.replace(/^Appendix:\s*(.)/, (_, c: string) => c.toUpperCase()), web: e.n };
  }),
  ...MOVED_TO_APPENDIX.map((m, i) => ({ letter: MOVED_LETTER(i), name: m.name, topic: m.topic, web: SLIDES.find((e) => e.moved && e.orig === m.n)?.n ?? NaN })),
];

/** Deck slides (by their PowerPoint number) that can also open a scene full screen (D key or the toolbar). */
const DEMO_SLIDES: Record<number, SceneSlug> = { 12: "cross-sell", 13: "targeting", 14: "customer-experience" };
const demoFor_ = (e: Entry) => (e.orig != null ? DEMO_SLIDES[e.orig] : undefined);
const MODE_KEY = "groupg-deck-reveal";

/**
 * Bands around the slide when the screen is not 16:9: each band continues the colours along that edge of the
 * slide (sampled by scripts/edge-colours.mjs into data/deck-edges.json), so the slide seems to fill the screen.
 */
type Edge = string | string[];
const edgeKey = (e: Entry) => (e.scene ? `s:${e.scene}` : `p${e.orig}`);
/**
 * Bands set by hand: the orange cover slides (title, thank you, appendix) sit on white, like the white content
 * slides, so the slide's own edge stays visible instead of the orange running off the screen.
 */
type Edges = { top: Edge; bottom: Edge; left: Edge; right: Edge };
const WHITE = { top: "#FFFFFF", bottom: "#FFFFFF", left: "#FFFFFF", right: "#FFFFFF" };
const EDGE_OVERRIDES: Record<string, Edges> = { p1: WHITE, p18: WHITE, p19: WHITE };
/**
 * In full screen the title slide fills the whole screen instead: orange under the text, then the photo's cream
 * backdrop from where the photo's curve meets the top and bottom edges (61.7% across).
 */
const TITLE_SPLIT = "linear-gradient(to right, #FF6100 0 61.7%, #FFF8F5 61.7% 100%)";
const FULLSCREEN_EDGES: Record<string, Edges> = { p1: { top: TITLE_SPLIT, bottom: TITLE_SPLIT, left: "#FF6100", right: "#FFF8F5" } };
const edgesOf = (e: Entry, full = false) =>
  (full ? FULLSCREEN_EDGES[edgeKey(e)] : undefined) ?? EDGE_OVERRIDES[edgeKey(e)] ?? (EDGES as Record<string, Edges>)[edgeKey(e)];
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
  const slide = SLIDES[cur];
  const blocks = useMemo(() => SLIDES.map((s) => (s.orig === 4 || s.scene || (s.orig != null && COVER_SLIDES.has(s.orig)) ? [] : blocksOf(s))), []);
  const [bankView, setBankView] = useState(false); // targeting slide: Next goes customer view → bank view first
  const [visit, setVisit] = useState(0); // bumps on every slide change so a scene replays when you arrive

  const say = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout((say as unknown as { h?: number }).h);
    (say as unknown as { h?: number }).h = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // --- navigation ------------------------------------------------------------
  const show = useCallback(
    (i: number, fromEnd = false) => {
      const n = Math.max(0, Math.min(SLIDES.length - 1, i));
      setCur(n);
      setVisit((v) => v + 1);
      setBankView(fromEnd);
      setStep(revealAll || fromEnd ? Infinity : -1);
      if (typeof window !== "undefined" && window.location.hash !== `#${n + 1}`) history.replaceState(null, "", `#${n + 1}`);
    },
    [revealAll],
  );
  const total = blocks[cur].length;
  const onTargeting = SLIDES[cur].scene === "targeting";
  const next = useCallback(() => {
    if (onTargeting && !bankView) return setBankView(true);
    if (!revealAll && step < total - 1) return setStep((s) => Math.min(s, total - 1) + 1);
    if (cur < SLIDES.length - 1) show(cur + 1);
  }, [revealAll, step, total, cur, show, onTargeting, bankView]);
  const prev = useCallback(() => {
    if (onTargeting && bankView) return setBankView(false);
    if (!revealAll && step >= 0 && step !== Infinity) return setStep((s) => s - 1);
    if (cur > 0) show(cur - 1, true);
  }, [revealAll, step, cur, show, onTargeting, bankView]);

  useEffect(() => {
    try {
      setRevealAll(localStorage.getItem(MODE_KEY) !== "one");
    } catch {}
    const fromHash = () => {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (n >= 1 && n <= SLIDES.length) {
        setCur(n - 1);
        setStep(Infinity);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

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
    const on = () => setFull(!!document.fullscreenElement);
    on();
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
    setTimeout(() => window.print(), 50);
  }, []);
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
      if (["ArrowRight", " ", "PageDown"].includes(e.key) && t.tagName !== "BUTTON") {
        e.preventDefault();
        if (e.key === "PageDown") show(cur + 1);
        else next();
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        if (e.key === "PageUp") show(cur - 1);
        else prev();
      } else if (e.key === "Home") show(0);
      else if (e.key === "End") show(SLIDES.length - 1);
      else if (e.key === "n" || e.key === "N") setNotes((v) => !v);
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
  }, [cur, next, prev, show, toggleFull, setReveal, revealAll, doPrint, slide, demoFor]);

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

  const nav: CoverNav = { webRange, go: (n: number) => show(n - 1) };
  const renderSlide = (s: Entry, i: number) => {
    if (s.scene) return <DeckScene key={i === cur ? `live-${visit}` : "idle"} slug={s.scene} active={i === cur} bankView={i === cur && bankView} onBankView={setBankView} />;
    const shown = i === cur ? step : Infinity;
    const hidden = new Set<number>();
    if (shown !== Infinity) blocks[i].forEach((b, k) => k > shown && b.forEach((idx) => hidden.add(idx)));
    const withReveal = hidden.size ? { ...s, elements: s.elements.map((e, idx) => (hidden.has(idx) ? { ...e, _hidden: true } : e)) } : s;
    if (s.orig === 4) return <OverviewScene key={i === cur ? `live-${visit}` : "idle"} startOpen={i !== cur} />;
    if (s.orig === COVER.title) return <TitleSlide slide={s} />;
    if (s.orig === COVER.agenda) return <AgendaSlide slide={s} appendix={DECK.slides[COVER.appendix - 1]} nav={nav} />;
    if (s.orig === COVER.strategy) return <StrategySlide slide={s} />;
    if (s.orig === COVER.value) return <ValueSlide slide={s} />;
    if (s.orig === COVER.intro) return <IntroSlide slide={s} next={nextOf(i)} go={nav.go} factLinks={INTRO_LINKS} />;
    if (s.orig === COVER.thanks) return <ThankYouSlide slide={s} />;
    if (s.orig === COVER.appendix) return <AppendixSlide slide={s} deck={DECK.slides} nav={nav} extra={APPENDIX_SCENES} />;
    return <PptxSlide slide={withReveal as DeckSlide} />;
  };

  return (
    <div className={`deck-root ${idle && !notes ? "is-idle" : ""}`}>
      <div className="deck-shell" style={{ right: notes ? 380 : 0 }}>
        <div ref={stageRef} className="deck-stage">
          <Bands edges={edgesOf(slide, full)} stage={stage} scale={scale} />
          <div className="deck-scaler" style={{ width: 1280 * scale, height: 720 * scale }}>
            <div className="deck-slides" style={{ transform: `scale(${scale})` }}>
              {SLIDES.map((s, i) => (
                <section key={s.n} className={`deck-slide ${i === cur ? "active" : ""}`} aria-hidden={i !== cur} data-title={s.title} data-edge={edgeKey(s)}>
                  {renderSlide(s, i)}
                </section>
              ))}
            </div>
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
  if (slug === "cross-sell") return <CrossSellScene key={steps.run} steps={steps} />;
  if (slug === "customer-experience") return <BirthdayScene key={steps.run} steps={steps} />;
  return <TargetingScene key={steps.run} active={active} view={bankView ? "bank" : "customer"} onViewChange={(v) => onBankView(v === "bank")} />;
}
