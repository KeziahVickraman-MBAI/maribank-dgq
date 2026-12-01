"use client";

import { At, IN, SceneSlide } from "./frame";
import { DemoFrame, FRAME, PointCards } from "./detail";
import { SCENE_META } from "./meta";
import type { Steps } from "./useSteps";
import { PhoneFrame } from "@/components/phone/Phone";
import { BirthdayScreen } from "@/components/phone/screens";
import { CUSTOMER_EXPERIENCE_DETAIL as D } from "@/data/scenarios";

const PHONE_SCALE = (4.45 * IN) / 620;
const PHONE_W_IN = (300 * PHONE_SCALE) / IN;

export function BirthdayScene({ steps }: { steps: Steps }) {
  const m = SCENE_META["customer-experience"];
  const s = steps.step;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <PointCards cards={D.cards} active={D.highlight[s]} />
      <DemoFrame caption={D.captions[s]}>
        <At x={FRAME.x + (FRAME.w - PHONE_W_IN) / 2} y={FRAME.y + 0.48} className="cursor-pointer" style={{ zIndex: 2 }}>
          <div
            onClick={(e) => {
              e.stopPropagation();
              steps.next();
            }}
          >
            <PhoneFrame scale={PHONE_SCALE}>
              <BirthdayScreen
                step={Math.min(s, 3)}
                run={steps.run}
                view={s >= 4 ? "spending" : "home"}
                onClaim={() => steps.go(2)}
                onSpending={() => steps.go(4)}
              />
            </PhoneFrame>
          </div>
        </At>
      </DemoFrame>
    </SceneSlide>
  );
}
