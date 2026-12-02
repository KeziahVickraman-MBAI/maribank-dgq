"use client";

import { ArrowRight, Gift, PiggyBank, Plane, ShoppingBag, CreditCard } from "lucide-react";
import type { EngineResult, Prompt } from "@/lib/engine";
import { DashboardScreen } from "./DashboardScreen";

/** Logical phone size in CSS px. Scale it with the `scale` prop. */
export const PHONE_W = 300;
export const PHONE_H = 620;

export function Phone({ result, scale = 1, id }: { result: EngineResult; scale?: number; id?: string }) {
  return (
    <PhoneFrame scale={scale} id={id}>
      {result.dashboard ? <DashboardScreen key={`${result.caption}`} result={result} /> : <HomeScreen result={result} />}
    </PhoneFrame>
  );
}

/**
 * The device frame shared by every mockup: notch, status bar, cream screen, concept label.
 * Children fill the screen's content column; absolutely positioned children (sheets, confetti,
 * toasts) are placed relative to the whole screen.
 */
export function PhoneFrame({ scale = 1, id, children, padded = true }: { scale?: number; id?: string; children: React.ReactNode; padded?: boolean }) {
  return (
    <div style={{ width: PHONE_W * scale, height: PHONE_H * scale }} className="relative shrink-0">
      <div
        id={id}
        data-phone
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, ["--phone-scale" as string]: scale }}
      >
        <div className="h-full w-full rounded-[46px] bg-frame p-[9px]">
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[38px] bg-screen">
            <StatusBar />
            <div className={`flex min-h-0 flex-1 flex-col overflow-hidden ${padded ? "px-[18px]" : ""}`}>{children}</div>
            <ConceptLabel />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="relative flex h-[44px] shrink-0 items-center justify-between px-[26px] pt-[6px]">
      <span className="text-[13px] font-bold text-ink">9:41</span>
      <div className="absolute left-1/2 top-[10px] h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-frame" />
      <div className="flex items-center gap-[5px]">
        <div className="flex items-end gap-[1.5px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[2.5px] rounded-[1px] bg-ink" style={{ height: h }} />
          ))}
        </div>
        <div className="flex h-[10px] w-[19px] items-center rounded-[3px] border-[1.5px] border-ink p-[1px]">
          <div className="h-full w-[70%] rounded-[1px] bg-ink" />
        </div>
      </div>
    </div>
  );
}

function ConceptLabel() {
  return (
    <div className="relative z-30 shrink-0 pb-[14px] pt-[4px] text-center text-[8.5px] leading-none text-muted">
      Concept mockup — not the real MariBank app
    </div>
  );
}

export function Greeting({ name }: { name: string }) {
  return (
    <div className="pt-[14px]">
      <div className="text-[13px] leading-tight text-muted">Good morning,</div>
      <div className="font-serif text-[28px] leading-[1.15] text-ink">{name}</div>
    </div>
  );
}

function HomeScreen({ result }: { result: EngineResult }) {
  const { prompts } = result;
  const compact = prompts.length > 1;
  return (
    <>
      <Greeting name={result.firstName} />
      <div className="mt-[12px] flex flex-col gap-[10px]">
        {prompts.map((p, i) => (
          <PromptCard key={i} prompt={p} compact={compact} />
        ))}
      </div>
      {prompts.length === 1 && <ContextSection prompt={prompts[0]} rows={prompts[0].campaignId ? 1 : 2} />}
      {prompts.length === 0 && <NoPromptHome />}
      {compact && <SkeletonRow className="mt-[12px]" />}
      <div className="flex-1" />
      {prompts[0]?.campaignId && <DebugFooter prompt={prompts[0]} count={prompts.length} />}
    </>
  );
}

export function PromptCard({ prompt, compact }: { prompt: Prompt; compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] bg-orange text-white ${compact ? "px-[16px] py-[13px]" : "px-[18px] pb-[18px] pt-[16px]"}`}>
      {!compact && <Illustration kind={prompt.kind} />}
      <div className={`font-serif italic leading-[1.05] ${compact ? "text-[22px]" : "pr-[70px] text-[29px]"}`}>{prompt.headline}</div>
      <p className={`mt-[8px] font-medium leading-[1.35] ${compact ? "text-[12px]" : "text-[13.5px]"}`}>{prompt.body}</p>
      <div className={`inline-flex items-center gap-[6px] rounded-full bg-white font-bold text-ink ${compact ? "mt-[10px] px-[13px] py-[6px] text-[11.5px]" : "mt-[14px] px-[16px] py-[8px] text-[13px]"}`}>
        {prompt.cta}
        <ArrowRight size={compact ? 12 : 14} strokeWidth={2.5} />
      </div>
    </div>
  );
}

/** Simple shape-built illustrations (no emoji, no images). The cake follows the slide 4 phone. */
export function Illustration({ kind }: { kind: Prompt["kind"] }) {
  if (kind === "birthday") {
    return (
      <div className="absolute right-[14px] top-[14px] h-[78px] w-[68px]" aria-hidden>
        {/* candle */}
        <div className="absolute left-[30px] top-[2px] h-[9px] w-[7px] rounded-[50%_50%_45%_45%] bg-[#ffc23d]" />
        <div className="absolute left-[31px] top-[11px] h-[18px] w-[5px] rounded-[2px] bg-[repeating-linear-gradient(160deg,#fff_0_3px,#ffb380_3px_6px)]" />
        {/* plate shadow */}
        <div className="absolute bottom-[2px] left-[0px] h-[8px] w-[68px] rounded-[50%] bg-[#d94f00]" />
        {/* cake body */}
        <div className="absolute bottom-[7px] left-[6px] h-[44px] w-[56px] rounded-[9px] bg-white" />
        {/* icing */}
        <div className="absolute bottom-[33px] left-[6px] h-[18px] w-[56px] rounded-t-[9px] bg-peach" />
        <div className="absolute bottom-[28px] left-[6px] flex w-[56px] justify-between px-[1px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-[10px] w-[13px] rounded-b-full bg-peach" />
          ))}
        </div>
        {/* face */}
        <span className="absolute bottom-[19px] left-[22px] h-[4px] w-[4px] rounded-full bg-ink" />
        <span className="absolute bottom-[19px] left-[41px] h-[4px] w-[4px] rounded-full bg-ink" />
        <span className="absolute bottom-[12px] left-[28px] h-[6px] w-[11px] rounded-b-full border-[2px] border-t-0 border-ink" />
        <span className="absolute bottom-[13px] left-[12px] h-[5px] w-[7px] rounded-full bg-[#ffb3a0]" />
        <span className="absolute bottom-[13px] left-[49px] h-[5px] w-[7px] rounded-full bg-[#ffb3a0]" />
      </div>
    );
  }
  const Icon = { loan: ShoppingBag, travel: Plane, invest: PiggyBank, activation: CreditCard }[kind];
  return (
    <div className="absolute right-[16px] top-[16px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white/20" aria-hidden>
      <Icon size={26} strokeWidth={1.75} className="text-white" />
    </div>
  );
}

function ContextSection({ prompt, rows }: { prompt: Prompt; rows: number }) {
  const title = {
    loan: "Why you're seeing this",
    travel: "Why you're seeing this",
    invest: "Why you're seeing this",
    birthday: "Your birthday treat",
    activation: "Your card",
  }[prompt.kind];
  const Icon = { loan: ShoppingBag, travel: Plane, invest: PiggyBank, birthday: Gift, activation: CreditCard }[prompt.kind];
  return (
    <div className="mt-[16px]">
      <div className="text-[13px] font-bold text-ink">{title}</div>
      <div className="mt-[8px] flex items-center gap-[12px] rounded-[16px] border-[1.5px] border-dashed border-orange-light/70 bg-white px-[12px] py-[11px]">
        <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-peach">
          <Icon size={16} strokeWidth={2} className="text-[#c74400]" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] leading-tight text-muted">{prompt.context.label}</div>
          <div className={`mt-[2px] truncate text-[13px] font-bold leading-tight text-ink ${prompt.kind === "birthday" ? "tracking-[0.18em]" : ""}`}>
            {prompt.context.value}
          </div>
        </div>
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <SkeletonRow key={i} className="mt-[10px]" />
      ))}
    </div>
  );
}

/** What the customer sees when nothing is sent: the normal home screen, no prompt. */
function NoPromptHome() {
  return (
    <div className="mt-[2px]">
      <div className="rounded-[20px] border border-line bg-white px-[16px] py-[16px]">
        <div className="text-[11px] text-muted">[Placeholder] Accounts overview</div>
        <div className="mt-[10px] h-[14px] w-[55%] rounded-full bg-skeleton" />
        <div className="mt-[8px] h-[9px] w-[35%] rounded-full bg-skeleton/70" />
        <div className="mt-[16px] flex gap-[8px]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[30px] flex-1 rounded-full bg-cream" />
          ))}
        </div>
      </div>
      <div className="mt-[16px] text-[13px] font-bold text-ink">Recent activity</div>
      <SkeletonRow className="mt-[8px]" />
      <SkeletonRow className="mt-[10px]" />
      <SkeletonRow className="mt-[10px]" />
    </div>
  );
}

export function SkeletonRow({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-[12px] rounded-[16px] bg-white px-[12px] py-[12px] ${className}`}>
      <div className="h-[34px] w-[34px] shrink-0 rounded-full bg-peach" />
      <div className="flex-1">
        <div className="h-[8px] w-[72%] rounded-full bg-skeleton" />
        <div className="mt-[7px] h-[8px] w-[45%] rounded-full bg-skeleton" />
      </div>
    </div>
  );
}

function DebugFooter({ prompt, count }: { prompt: Prompt; count: number }) {
  return (
    <div className="mb-[6px] mt-[8px] rounded-[8px] border border-dashed border-line px-[8px] py-[5px] font-mono text-[8.5px] leading-[1.4] text-muted">
      <div>
        campaign {prompt.campaignId} · holdout group: not selected
      </div>
      <div>
        sent today: {count} {count > 1 ? "(rule: max 1 per customer per day)" : "of max 1"}
      </div>
    </div>
  );
}
