"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Fit } from "@/components/deck/Fit";
import { SCENE_META, SCENE_ORDER, type SceneSlug } from "./meta";
import { useSteps } from "./useSteps";
import { OverviewScene } from "./OverviewScene";
import { EcosystemScene } from "./EcosystemScene";
import { CrossSellScene } from "./CrossSellScene";
import { BirthdayScene } from "./BirthdayScene";
import { TargetingScene } from "./TargetingScene";

/**
 * One scene at 1280 x 720, scaled to fit.
 * ← / → move between scenes. R replays the animation. Clicking the phone advances one step
 * (handled inside each scene). On /targeting, T switches the view.
 */
export function SceneStage({
  slug,
  present = false,
  frozenStep,
  onNext,
  onPrev,
  onGo,
  keys = true,
  params = {},
}: {
  slug: SceneSlug;
  present?: boolean;
  frozenStep?: number;
  onNext?: () => void;
  onPrev?: () => void;
  onGo?: (s: SceneSlug) => void;
  keys?: boolean;
  params?: Record<string, string | undefined>;
}) {
  const meta = SCENE_META[slug];
  const steps = useSteps(meta.steps, meta.auto, frozenStep);

  useEffect(() => {
    if (!keys) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input,select,textarea")) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) {
        e.preventDefault();
        onNext?.();
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        onPrev?.();
      } else if (e.key === "r" || e.key === "R") steps.replay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [keys, steps, onNext, onPrev]);

  const scene =
    slug === "ecosystem" ? (
      <EcosystemScene key={steps.run} />
    ) : slug === "overview" ? (
      <OverviewScene key={steps.run} startOpen={frozenStep != null} />
    ) : slug === "cross-sell" ? (
      <CrossSellScene key={steps.run} steps={steps} />
    ) : slug === "customer-experience" ? (
      <BirthdayScene key={steps.run} steps={steps} />
    ) : (
      <TargetingScene key={steps.run} params={params} />
    );

  return (
    <div className="relative h-full w-full">
      <Fit>
        <div data-scene={slug} data-step={steps.step}>
          {scene}
        </div>
      </Fit>
      {!present && (
        <>
          {slug !== "overview" && (
            <button
              onClick={steps.replay}
              title="Replay the animation (R)"
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-sans text-[12px] text-dark-2 opacity-50 transition-opacity hover:opacity-100"
            >
              <RotateCcw size={13} /> Replay
            </button>
          )}
          {onGo && (
            <nav className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink/85 px-2 py-1 font-sans text-[12px] text-white opacity-60 transition-opacity hover:opacity-100">
              {SCENE_ORDER.map((s) => (
                <button key={s} onClick={() => onGo(s)} className={`rounded-full px-2.5 py-0.5 ${s === slug ? "bg-orange font-bold" : "hover:bg-white/15"}`}>
                  {SCENE_META[s].short}
                </button>
              ))}
              {meta.steps > 1 && (
                <span className="ml-1 border-l border-white/25 pl-2 tabular-nums text-white/75">
                  step {steps.step}/{meta.steps}
                </span>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
