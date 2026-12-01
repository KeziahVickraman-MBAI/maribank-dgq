"use client";

import { ArrowRight, Database, Gift, Heart, Lightbulb, Scale } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import type { Steps } from "./useSteps";
import { PhoneFrame } from "@/components/phone/Phone";
import { BirthdayScreen } from "@/components/phone/screens";
import { BIRTHDAY_SCENE as B } from "@/data/scenarios";

const PHONE_SCALE = (5.1 * IN) / 620;

const MOMENTS = ["Opens the app on their birthday", "Claims the code in one tap", "Sees an insight with an action button"];

export function BirthdayScene({ steps }: { steps: Steps }) {
  const m = SCENE_META["customer-experience"];
  const s = steps.step;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <At x={0.95} y={1.72}>
        <PhoneFrame scale={PHONE_SCALE}>
          <BirthdayScreen step={s} run={steps.run} onClaim={() => steps.go(2)} />
        </PhoneFrame>
      </At>

      <At x={4.25} y={1.72} w={8.45} h={5.1} className="flex flex-col gap-[16px]">
        <Card icon={<Gift size={16} />} label="What the customer sees">
          <ol className="flex gap-[10px]">
            {MOMENTS.map((t, i) => (
              <li
                key={t}
                className={`flow-card flex flex-1 items-start gap-[8px] rounded-[8px] border-[1.5px] px-[10px] py-[8px] ${s >= i + 1 ? "border-orange bg-white" : "border-line bg-white opacity-45"}`}
              >
                <span className="font-serif leading-none text-orange" style={{ fontSize: pt(20) }}>
                  {i + 1}
                </span>
                <span className="leading-tight" style={{ fontSize: pt(12.5) }}>
                  {t}
                </span>
              </li>
            ))}
          </ol>
        </Card>

        <Card icon={<Database size={16} />} label="Data used">
          <div className="flex flex-wrap gap-[6px]">
            {B.dataUsed.map((d) => (
              <span key={d} className="rounded-full border border-line bg-white px-[12px] py-[4px]" style={{ fontSize: pt(12) }}>
                {d}
              </span>
            ))}
          </div>
        </Card>

        <Card icon={<Heart size={16} />} label="Why it matters">
          <div className="flex items-center gap-[10px]">
            {B.why.map((w, i) => (
              <span key={w} className="flex items-center gap-[10px]">
                {i > 0 && <ArrowRight size={16} className="text-orange" />}
                <span className={`rounded-[8px] px-[14px] py-[6px] font-bold ${i === B.why.length - 1 ? "bg-orange text-white" : "bg-peach text-ink"}`} style={{ fontSize: pt(12) }}>
                  {w}
                </span>
              </span>
            ))}
          </div>
        </Card>

        <div className="flex items-center gap-[16px] rounded-[8px] bg-ink px-[18px] py-[18px] text-white">
          <Scale size={20} className="shrink-0 text-orange-light" />
          <div>
            <Caps color="text-orange-light">Rule</Caps>
            <div className="mt-[3px] font-serif italic" style={{ fontSize: pt(14) }}>
              {B.rule}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-[8px] text-muted" style={{ fontSize: pt(10.5) }}>
          <Lightbulb size={14} className="text-orange" />
          Every insight has an action button: “{B.insightCta}” opens the spending view.
        </div>
      </At>
    </SceneSlide>
  );
}

function Card({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[8px] bg-cream px-[18px] py-[15px]">
      <div className="mb-[8px] flex items-center gap-[8px] text-orange">
        {icon}
        <Caps>{label}</Caps>
      </div>
      <div className="font-sans text-ink">{children}</div>
    </div>
  );
}
