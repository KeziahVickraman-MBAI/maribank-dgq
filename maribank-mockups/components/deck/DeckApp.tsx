"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import deckData from "@/data/deck.json";
import type { DeckData, DeckSlide } from "./types";
import { PptxSlide } from "./PptxSlide";
import { blocksOf } from "./reveal";
import { Slide04 } from "@/components/slides/Slide04";
import { DemoModal } from "@/components/demo/DemoModal";
import { useDemo } from "@/components/demo/Demo";
import { Phone } from "@/components/phone/Phone";
import type { ComponentId } from "@/data/scenarios";

const DECK = deckData as unknown as DeckData;
const SLIDES = DECK.slides;
const PPTX_URL = "/Group-G-MariBank-Hyperpersonalisation.pptx";
/** Slides that open an interactive demo (D key or the toolbar). Slide 4 has it built in. */
const DEMO_SLIDES: Record<number, ComponentId> = { 12: "crosssell", 13: "targeting", 14: "dashboard" };
const MODE_KEY = "groupg-deck-reveal";

export function DeckApp() {
  const [cur, setCur] = useState(0); // 0-based
  const [step, setStep] = useState<number>(Infinity); // blocks shown on the current slide, -1 = header only
  const [revealAll, setRevealAll] = useState(true);
  const [notes, setNotes] = useState(false);
  const [idle, setIdle] = useState(false);
  const [demoFor, setDemoFor] = useState<ComponentId | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [exporting, setExporting] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const gotoRef = useRef<HTMLInputElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const demo4 = useDemo("targeting");
  const slide = SLIDES[cur];
  const blocks = useMemo(() => SLIDES.map((s) => blocksOf(s)), []);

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
      setStep(revealAll || fromEnd ? Infinity : -1);
      if (typeof window !== "undefined" && window.location.hash !== `#${n + 1}`) history.replaceState(null, "", `#${n + 1}`);
    },
    [revealAll],
  );
  const total = blocks[cur].length;
  const next = useCallback(() => {
    if (!revealAll && step < total - 1) return setStep((s) => Math.min(s, total - 1) + 1);
    if (cur < SLIDES.length - 1) show(cur + 1);
  }, [revealAll, step, total, cur, show]);
  const prev = useCallback(() => {
    if (!revealAll && step >= 0 && step !== Infinity) return setStep((s) => s - 1);
    if (cur > 0) show(cur - 1, true);
  }, [revealAll, step, cur, show]);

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
    });
    ro.observe(el);
    return () => ro.disconnect();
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
  const exportPhone = useCallback(async () => {
    setExporting(true);
    await new Promise((r) => setTimeout(r, 60));
    const node = exportRef.current?.querySelector("[data-phone]") as HTMLElement | null;
    if (!node) return setExporting(false);
    try {
      const url = await toPng(node, { pixelRatio: 2, cacheBust: true });
      const a = document.createElement("a");
      const state = demo4.mode === "clean" ? "clean" : demo4.gate ? "gated" : "dirty";
      a.href = url;
      a.download = `${demo4.component}-${demo4.scenarioId}-${state}.png`;
      a.click();
      say("Saved the phone as a PNG");
    } catch {
      say("Could not save the PNG in this browser");
    } finally {
      setExporting(false);
    }
  }, [demo4.component, demo4.gate, demo4.mode, demo4.scenarioId, say]);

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
        if (DEMO_SLIDES[slide.n]) setDemoFor(DEMO_SLIDES[slide.n]);
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        gotoRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cur, next, prev, show, toggleFull, setReveal, revealAll, doPrint, slide.n, demoFor]);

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

  const renderSlide = (s: DeckSlide, i: number) => {
    const shown = i === cur ? step : Infinity;
    const hidden = new Set<number>();
    if (shown !== Infinity) blocks[i].forEach((b, k) => k > shown && b.forEach((idx) => hidden.add(idx)));
    const withReveal = hidden.size ? { ...s, elements: s.elements.map((e, idx) => (hidden.has(idx) ? { ...e, _hidden: true } : e)) } : s;
    if (s.n === 4) return <Slide04 demo={demo4} slide={withReveal as DeckSlide} />;
    return <PptxSlide slide={withReveal as DeckSlide} />;
  };

  return (
    <div className={`deck-root ${idle && !notes ? "is-idle" : ""}`}>
      <div className="deck-shell" style={{ right: notes ? 380 : 0 }}>
        <div ref={stageRef} className="deck-stage">
          <div className="deck-scaler" style={{ width: 1280 * scale, height: 720 * scale }}>
            <div className="deck-slides" style={{ transform: `scale(${scale})` }}>
              {SLIDES.map((s, i) => (
                <section key={s.n} className={`deck-slide ${i === cur ? "active" : ""}`} aria-hidden={i !== cur} data-title={s.title}>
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
        {DEMO_SLIDES[slide.n] && (
          <button onClick={() => setDemoFor(DEMO_SLIDES[slide.n])} className="accent" title="Open this component's interactive demo (D)">
            ▢ Demo
          </button>
        )}
        {slide.n === 4 && (
          <button onClick={exportPhone} disabled={exporting} title="Save the phone as it is now, as a 2× PNG">
            ⤓ Phone PNG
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
        <h6>Speaker notes · slide {slide.n}</h6>
        {slide.notes.length ? slide.notes.map((p, i) => <p key={i}>{p}</p>) : <p className="empty">No notes for this slide.</p>}
      </aside>

      <div className={`deck-toast ${toast ? "on" : ""}`} role="status">
        {toast}
      </div>

      {demoFor && <DemoModal component={demoFor} onClose={() => setDemoFor(null)} />}

      {exporting && (
        <div ref={exportRef} style={{ position: "fixed", left: -10000, top: 0 }} aria-hidden>
          <Phone result={demo4.result} />
        </div>
      )}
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
