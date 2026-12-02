"use client";

import { SceneSlide } from "./frame";
import { SCENE_META } from "./meta";
import { WorkingsBody } from "@/components/slides/StrategySlides";

/** Appendix: the Income Approach valuation workings behind the valuation slide (group report, Appendix D). */
export function ValuationScene() {
  const m = SCENE_META.valuation;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <WorkingsBody />
    </SceneSlide>
  );
}
