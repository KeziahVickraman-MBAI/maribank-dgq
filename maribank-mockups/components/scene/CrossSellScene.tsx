"use client";

import { ArrowDown, Check, CornerDownLeft, Cpu, Zap } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import type { Steps } from "./useSteps";
import { PhoneFrame } from "@/components/phone/Phone";
import { CrossSellScreen, ICONS } from "@/components/phone/screens";
import { CROSS_SELL_SCENE as X } from "@/data/scenarios";

const PHONE_SCALE = (5.1 * IN) / 620;

export function CrossSellScene({ steps }: { steps: Steps }) {
  const m = SCENE_META["cross-sell"];
  const s = steps.step;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <At x={0.95} y={1.72}>
        <PhoneFrame scale={PHONE_SCALE}>
          <CrossSellScreen step={s} run={steps.run} onPrimary={() => steps.go(4)} />
        </PhoneFrame>
      </At>

      <At x={4.25} y={1.72} w={8.45} className="flex flex-col">
        <FlowCard n={1} on={s >= 2} label="Trigger" icon={<Zap size={16} />}>
          <span className="font-bold">{X.trigger}</span>
          {s >= 2 && <span className="text-muted"> · {X.newTransaction.merchant}, {X.newTransaction.amount}, {X.newTransaction.when}</span>}
        </FlowCard>
        <Arrow on={s >= 3} />
        <FlowCard n={2} on={s >= 3} label="Eligibility checks" icon={<Check size={16} />}>
          <div className="flex flex-wrap gap-[6px]">
            {X.checks.map((c) => (
              <span key={c} className="inline-flex items-center gap-[4px] rounded-full bg-cream px-[9px] py-[2px]" style={{ fontSize: pt(10.5) }}>
                {c} <Check size={12} strokeWidth={3} className="text-pass" />
              </span>
            ))}
          </div>
        </FlowCard>
        <Arrow on={s >= 3} />
        <FlowCard n={3} on={s >= 3} label="Decision" icon={<Cpu size={16} />}>
          {X.decision}: <b>Instant Loan instalment plan</b>
        </FlowCard>
        <Arrow on={s >= 4} />
        <FlowCard n={4} on={s >= 4} label="Response" icon={<CornerDownLeft size={16} />}>
          {s >= 4 ? <b>{X.responseLogged}</b> : X.response}
        </FlowCard>

        <Caps className="mt-[18px]">Other cross-sell triggers</Caps>
        <div className="mt-[8px] grid grid-cols-3 gap-[10px]">
          {X.otherTriggers.map((t) => {
            const Icon = ICONS[t.icon];
            return (
              <div key={t.trigger} className="flex items-start gap-[10px] rounded-[8px] bg-cream px-[12px] py-[10px]">
                <div className="mt-[1px] flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-peach">
                  <Icon size={14} className="text-[#c74400]" />
                </div>
                <div className="leading-tight">
                  <div className="font-bold text-ink" style={{ fontSize: pt(11) }}>
                    {t.trigger}
                  </div>
                  <div className="mt-[2px] text-muted" style={{ fontSize: pt(10.5) }}>
                    → {t.offer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </At>
    </SceneSlide>
  );
}

export function FlowCard({ n, on, label, icon, children }: { n: number; on: boolean; label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div
      className={`flow-card flex min-h-[62px] items-center gap-[16px] rounded-[8px] border-[1.5px] px-[16px] py-[10px] ${on ? "border-orange bg-white opacity-100" : "border-line bg-white opacity-40"}`}
    >
      <div className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full ${on ? "bg-orange text-white" : "bg-line text-dark-2"}`}>{icon}</div>
      <div className="w-[170px] shrink-0">
        <span className="font-serif text-orange" style={{ fontSize: pt(13) }}>
          {n}
        </span>{" "}
        <Caps className="inline">{label}</Caps>
      </div>
      <div className="min-w-0 flex-1 font-sans leading-snug text-ink" style={{ fontSize: pt(12) }}>
        {children}
      </div>
    </div>
  );
}

function Arrow({ on }: { on: boolean }) {
  return (
    <div className="flex h-[18px] items-center pl-[22px]">
      <ArrowDown size={15} strokeWidth={2.5} className={`transition-colors duration-500 ${on ? "text-orange" : "text-line"}`} />
    </div>
  );
}
