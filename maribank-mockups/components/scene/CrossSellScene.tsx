"use client";

import { Check, CheckCircle2, Loader2 } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { DemoFrame, FRAME, PointCards } from "./detail";
import { SCENE_META } from "./meta";
import type { Steps } from "./useSteps";
import { PhoneFrame } from "@/components/phone/Phone";
import { CrossSellScreen } from "@/components/phone/screens";
import { CROSS_SELL_DETAIL as D } from "@/data/scenarios";

const PHONE_SCALE = (4.45 * IN) / 620;
/** Scene step → the overview phone's state (1 home, 2 new transaction, 3 bottom sheet, 4 plan). */
const SCREEN_STEP: Record<number, number> = { 1: 1, 2: 2, 3: 2, 4: 3, 5: 4 };

export function CrossSellScene({ steps }: { steps: Steps }) {
  const m = SCENE_META["cross-sell"];
  const s = steps.step;
  const checks = D.cards.find((c) => c.id === "checks")!.chips!;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <PointCards cards={D.cards} active={D.highlight[s]} />
      <DemoFrame caption={D.captions[s]}>
        <At
          x={FRAME.x + 0.4}
          y={FRAME.y + 0.48}
          className="cursor-pointer"
          style={{ zIndex: 2 }}
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
              steps.next();
            }}
          >
            <PhoneFrame scale={PHONE_SCALE}>
              <CrossSellScreen step={SCREEN_STEP[s]} run={steps.run} onPrimary={() => steps.go(5)} />
            </PhoneFrame>
          </div>
        </At>

        {/* eligibility checks, outside the phone */}
        {s >= 3 && (
          <At key={`chk-${steps.run}`} x={FRAME.x + 3.0} y={FRAME.y + 1.25} w={2.9} className="fade-in rounded-[8px] border border-line bg-white px-[14px] py-[12px] font-sans">
            <Caps>Eligibility checks</Caps>
            {s === 3 && (
              <div className="checking-out mt-[8px] flex items-center gap-[8px] text-muted" style={{ fontSize: pt(11) }}>
                <Loader2 size={14} className="animate-spin text-orange" />
                {D.checking}
                <span className="shimmer ml-auto h-[8px] w-[70px] rounded-full" />
              </div>
            )}
            <ul className="mt-[6px] flex flex-col gap-[5px]">
              {checks.map((c, i) => (
                <li
                  key={c}
                  className={`flex items-start gap-[7px] leading-tight ${s === 3 ? "tick-in" : ""}`}
                  style={{ fontSize: pt(10.5), animationDelay: `${1000 + i * 220}ms` }}
                >
                  <Check size={13} strokeWidth={3} className="mt-[1px] shrink-0 text-pass" />
                  {c}
                </li>
              ))}
            </ul>
            {s >= 4 && (
              <div className="fade-in mt-[8px] flex items-center gap-[6px] border-t border-line pt-[7px] font-bold text-pass" style={{ fontSize: pt(10.5) }}>
                <CheckCircle2 size={14} /> {D.checksPassed}
              </div>
            )}
          </At>
        )}

        {s >= 5 && (
          <At key={`toast-${steps.run}`} x={FRAME.x + 3.0} y={FRAME.y + 4.1} className="rise-in flex items-center gap-[8px] rounded-full bg-ink px-[14px] py-[7px] font-sans text-white" style={{ fontSize: pt(11) }}>
            <CheckCircle2 size={14} className="text-orange-light" /> {D.toast}
          </At>
        )}
      </DemoFrame>
    </SceneSlide>
  );
}
