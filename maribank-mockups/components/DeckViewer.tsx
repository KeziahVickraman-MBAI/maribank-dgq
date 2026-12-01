"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Maximize, Smartphone } from "lucide-react";
import { SLIDES } from "@/data/deck";
import { Fit } from "./slides/Fit";
import { SlideById } from "./slides/SlideById";
import { DemoModal } from "./demo/DemoModal";

export function DeckViewer({ n }: { n: number }) {
  const router = useRouter();
  const [demoOpen, setDemoOpen] = useState(false);
  const meta = SLIDES[n - 1];
  const go = useCallback(
    (to: number) => {
      const t = Math.min(SLIDES.length, Math.max(1, to));
      if (t !== n) router.push(`/deck/${t}`);
    },
    [n, router],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (demoOpen) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) go(n + 1);
      else if (["ArrowLeft", "PageUp"].includes(e.key)) go(n - 1);
      else if (e.key === "Home") go(1);
      else if (e.key === "End") go(SLIDES.length);
      else if (e.key === "f") document.documentElement.requestFullscreen?.();
      else if (e.key === "d" && meta.demo) setDemoOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, go, demoOpen, meta.demo]);

  return (
    <div className="flex h-dvh flex-col bg-[#ECE7E2]">
      <div className="min-h-0 flex-1 p-3">
        <Fit>
          <SlideById n={n} />
        </Fit>
      </div>
      <div className="flex h-11 shrink-0 items-center justify-center gap-3 text-[13px] text-dark-2">
        <button onClick={() => go(n - 1)} disabled={n === 1} aria-label="Previous slide" className="rounded-full p-1.5 hover:bg-white disabled:opacity-30">
          <ChevronLeft size={18} />
        </button>
        <select
          value={n}
          onChange={(e) => go(Number(e.target.value))}
          className="max-w-[46vw] truncate rounded-full border border-line bg-white px-3 py-1 text-[13px]"
          aria-label="Go to slide"
        >
          {SLIDES.map((s) => (
            <option key={s.n} value={s.n}>
              {s.n}. {s.label ?? s.title}
              {s.built ? "" : " (placeholder)"}
            </option>
          ))}
        </select>
        <button onClick={() => go(n + 1)} disabled={n === SLIDES.length} aria-label="Next slide" className="rounded-full p-1.5 hover:bg-white disabled:opacity-30">
          <ChevronRight size={18} />
        </button>
        {meta.demo && (
          <button onClick={() => setDemoOpen(true)} className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-orange px-3 py-1 font-bold text-white">
            <Smartphone size={14} /> Open demo (D)
          </button>
        )}
        <button onClick={() => document.documentElement.requestFullscreen?.()} aria-label="Full screen (F)" className="rounded-full p-1.5 hover:bg-white">
          <Maximize size={16} />
        </button>
      </div>
      {demoOpen && meta.demo && <DemoModal component={meta.demo} onClose={() => setDemoOpen(false)} />}
    </div>
  );
}
