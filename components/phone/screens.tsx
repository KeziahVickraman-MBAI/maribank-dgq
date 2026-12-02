"use client";

/** Phone screens for the four component scenes. All copy comes from data/scenarios.ts. */
import { useState } from "react";
import {
  ArrowRight,
  Cake,
  Car,
  CardSim,
  ChevronLeft,
  Coffee,
  Copy,
  CreditCard,
  Hotel,
  Luggage,
  Mars,
  PiggyBank,
  Plane,
  Coins,
  Receipt,
  ShoppingBag,
  ShoppingCart,
  Snowflake,
  Sofa,
  Sparkles,
  Trophy,
  Utensils,
  Venus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { BIRTHDAY_SCENE as B, CROSS_SELL_SCENE as X, type FeedRow, type TargetCustomer } from "@/data/scenarios";
import { Greeting, Illustration, SkeletonRow } from "./Phone";

export const ICONS: Record<string, LucideIcon> = {
  coffee: Coffee,
  car: Car,
  cart: ShoppingCart,
  sofa: Sofa,
  plane: Plane,
  hotel: Hotel,
  utensils: Utensils,
  piggy: PiggyBank,
  wallet: Wallet,
  card: CreditCard,
  cake: Cake,
};

const stop = (fn?: () => void) => (e: React.MouseEvent) => {
  e.stopPropagation();
  fn?.();
};

export function TxRow({ row, className = "" }: { row: FeedRow; className?: string }) {
  const Icon = ICONS[row.icon] ?? Wallet;
  return (
    <div className={`flex items-center gap-[10px] rounded-[14px] bg-white px-[10px] py-[9px] ${className}`}>
      <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-peach">
        <Icon size={15} strokeWidth={2} className="text-[#c74400]" />
      </div>
      <div className="min-w-0 flex-1 leading-tight">
        <div className="truncate text-[12.5px] font-bold text-ink">{row.merchant}</div>
        <div className="truncate text-[10.5px] text-muted">
          {row.category}
          {row.when ? ` · ${row.when}` : ""}
        </div>
      </div>
      <div className="shrink-0 text-[12.5px] font-bold text-ink">{row.amount}</div>
    </div>
  );
}

// --- Scene 2: cross-sell ---------------------------------------------------------

export function CrossSellScreen({ step, onPrimary, run = 0 }: { step: number; onPrimary?: () => void; run?: number }) {
  return (
    <>
      <Greeting name={X.customer} />
      <div className="mt-[10px] rounded-[18px] bg-white px-[14px] py-[12px]">
        <div className="text-[10.5px] text-muted">{X.balance.label}</div>
        <div className="font-serif text-[24px] leading-tight text-ink">{X.balance.amount}</div>
        <div className="mt-[6px] flex items-center justify-between border-t border-line pt-[6px] text-[10.5px] text-muted">
          <span>{X.card.label}</span>
          <b className="text-ink">{X.card.amount}</b>
        </div>
      </div>
      <div className="mt-[14px] text-[13px] font-bold text-ink">Recent transactions</div>
      <div className="mt-[8px] flex flex-col gap-[7px]">
        {step >= 2 && <TxRow key={`new-${run}`} row={X.newTransaction} className="row-in flash ring-[1.5px] ring-orange" />}
        {X.transactions.map((t) => (
          <TxRow key={t.merchant} row={t} />
        ))}
      </div>

      {step >= 3 && (
        <>
          <div key={`dim-${run}`} className="fade-in absolute inset-0 z-10 bg-ink/35" />
          <div key={`sheet-${run}-${step >= 4}`} className="sheet-up absolute bottom-[30px] left-[8px] right-[8px] z-20 overflow-hidden rounded-[24px]">
            {step === 3 ? <NudgeSheet onPrimary={onPrimary} /> : <PlanSheet />}
          </div>
        </>
      )}
    </>
  );
}

function NudgeSheet({ onPrimary }: { onPrimary?: () => void }) {
  return (
    <div className="relative bg-orange px-[18px] pb-[16px] pt-[10px] text-white">
      <div className="mx-auto mb-[10px] h-[4px] w-[38px] rounded-full bg-white/45" />
      <div className="absolute right-[16px] top-[22px] flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white/20">
        <Sofa size={22} strokeWidth={1.75} />
      </div>
      <div className="pr-[56px] font-serif text-[28px] italic leading-[1.05]">{X.nudge.headline}</div>
      <p className="mt-[8px] text-[13.5px] font-medium leading-[1.35]">{X.nudge.body}</p>
      <div className="mt-[14px] flex items-center gap-[14px]">
        <button onClick={stop(onPrimary)} className="inline-flex items-center gap-[6px] rounded-full bg-white px-[16px] py-[8px] text-[13px] font-bold text-ink">
          {X.nudge.primary}
          <ArrowRight size={14} strokeWidth={2.5} />
        </button>
        <span className="text-[13px] font-bold text-white/85">{X.nudge.secondary}</span>
      </div>
    </div>
  );
}

function PlanSheet() {
  return (
    <div className="bg-white px-[18px] pb-[16px] pt-[10px] text-ink">
      <div className="mx-auto mb-[10px] h-[4px] w-[38px] rounded-full bg-line" />
      <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-orange">Your instalment plan</div>
      <div className="mt-[4px] flex items-baseline gap-[6px]">
        <span className="font-serif text-[32px] leading-none">{X.plan.monthly}</span>
        <span className="text-[13px] text-muted">a month</span>
      </div>
      <div className="mt-[4px] text-[12.5px]">
        × {X.plan.months} months · total {X.plan.total}
      </div>
      <div className="mt-[8px] rounded-[10px] bg-cream px-[10px] py-[7px] text-[10.5px] leading-snug text-muted">
        {X.plan.rateNote}
        <br />
        First payment: {X.plan.firstPayment}
      </div>
      <div className="mt-[12px] rounded-full bg-orange py-[9px] text-center text-[13px] font-bold text-white">Confirm</div>
    </div>
  );
}

// --- Scene 3: birthday ------------------------------------------------------------

const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: ((i * 0.53) % 4).toFixed(2),
  dur: (3.8 + ((i * 0.7) % 2.2)).toFixed(2),
  color: ["#FF6100", "#FFB380", "#FFE9DD", "#2B2420", "#FF6100"][i % 5],
  w: i % 3 === 0 ? 4 : 6,
  h: i % 3 === 0 ? 9 : 4,
  drift: ((i % 5) - 2) * 9,
  spin: 200 + (i % 4) * 90,
}));

export function Confetti() {
  return (
    <div className="confetti pointer-events-none absolute inset-0 z-[5] overflow-hidden" aria-hidden>
      {CONFETTI.map((c, i) => (
        <i
          key={i}
          style={
            {
              left: `${c.left}%`,
              width: c.w,
              height: c.h,
              background: c.color,
              "--delay": `-${c.delay}s`,
              "--dur": `${c.dur}s`,
              "--drift": `${c.drift}px`,
              "--spin": `${c.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function BirthdayScreen({
  step,
  onClaim,
  run = 0,
  confetti = true,
  view: viewProp,
  onSpending,
}: {
  step: number;
  onClaim?: () => void;
  run?: number;
  confetti?: boolean;
  /** Controlled view (detail scene). Without it, "See my spending" toggles an internal view. */
  view?: "home" | "spending";
  onSpending?: () => void;
}) {
  const [viewState, setView] = useState<"home" | "spending">("home");
  const view = viewProp ?? viewState;
  if (view === "spending") return <SpendingScreen key={`sp-${run}`} onBack={viewProp ? undefined : () => setView("home")} />;
  return (
    <>
      {confetti && <Confetti />}
      <Greeting name={B.customer} />
      <div data-anchor="prompt" className="relative z-[6] mt-[12px] overflow-hidden rounded-[20px] bg-orange px-[18px] pb-[16px] pt-[16px] text-white">
        <Illustration kind="birthday" />
        <div className="pr-[66px] font-serif text-[27px] italic leading-[1.05]">
          <span data-anchor="headline">{B.headline}</span>
        </div>
        <p className="mt-[8px] text-[13px] font-medium leading-[1.35]">
          {B.body.split(B.cardName)[0]}
          <span data-anchor="card-name">{B.cardName}</span>
          {B.body.split(B.cardName)[1]}
        </p>
        {step === 1 ? (
          <button onClick={stop(onClaim)} className="mt-[12px] inline-flex items-center gap-[6px] rounded-full bg-white px-[16px] py-[8px] text-[13px] font-bold text-ink">
            {B.cta}
            <ArrowRight size={14} strokeWidth={2.5} />
          </button>
        ) : (
          <div key={`code-${run}`} data-anchor="code" className="pop-in mt-[12px]">
            <div className="flex items-center justify-between rounded-[12px] bg-white px-[12px] py-[8px] text-ink">
              <span className="font-mono text-[17px] font-bold tracking-[0.12em]">{B.code}</span>
              <Copy size={15} strokeWidth={2.25} className="text-orange" />
            </div>
            <div className="mt-[5px] text-[11px] text-white/90">{B.validity}</div>
          </div>
        )}
      </div>
      {step >= 3 ? (
        <div key={`ins-${run}`} data-anchor="insight" className="rise-in relative z-[6] mt-[12px] rounded-[18px] border border-line bg-white px-[14px] py-[12px]">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-orange">{B.insightTitle}</div>
          <p className="mt-[4px] text-[13px] leading-[1.3] text-ink">{B.insight}</p>
          <button
            onClick={stop(onSpending ?? (() => setView("spending")))}
            className="mt-[10px] inline-flex items-center gap-[6px] rounded-full border-[1.5px] border-ink px-[13px] py-[5px] text-[12px] font-bold text-ink"
          >
            {B.insightCta}
            <ArrowRight size={13} strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <SkeletonRow className="relative z-[6] mt-[12px]" />
      )}
      <SkeletonRow className="relative z-[6] mt-[10px]" />
    </>
  );
}

function SpendingScreen({ onBack }: { onBack?: () => void }) {
  const max = Math.max(...B.spending.map((x) => x.amount));
  const total = B.spending.reduce((a, x) => a + x.amount, 0);
  return (
    <div className="fade-in flex flex-col pt-[8px]">
      {onBack && (
        <button onClick={stop(onBack)} className="inline-flex items-center gap-[2px] self-start text-[12px] font-bold text-orange">
          <ChevronLeft size={15} strokeWidth={2.5} /> Back
        </button>
      )}
      <div className="mt-[6px] text-[11px] text-muted">1 to 7 December · Mari Credit Card</div>
      <div className="font-serif text-[21px] leading-tight text-ink">{B.spendingTitle}</div>
      <div className="mt-[4px] font-serif text-[28px] leading-none text-ink">S${total.toLocaleString("en-SG")}</div>
      <div data-anchor="spending" className="mt-[10px] flex flex-col gap-[7px]">
        {B.spending.map((x) => (
          <div key={x.name} className="rounded-[12px] bg-white px-[10px] py-[7px]">
            <div className="flex justify-between text-[12px] leading-tight">
              <b className="text-ink">{x.name}</b>
              <span className="text-ink">S${x.amount.toLocaleString("en-SG")}</span>
            </div>
            <div className="mt-[5px] h-[6px] rounded-full bg-cream">
              <div className={`h-full rounded-full ${x.name === "Dining" ? "bg-orange" : "bg-orange-light"}`} style={{ width: `${Math.max(2, (x.amount / max) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-[10px] rounded-full bg-orange py-[9px] text-center text-[13px] font-bold text-white">{B.budgetCta}</div>
      <div className="mt-[6px] text-center text-[10px] text-muted">{B.spendingNote}</div>
    </div>
  );
}

// --- Scene 4: targeting feed --------------------------------------------------------

export function TargetFeedScreen({ customer }: { customer: TargetCustomer }) {
  const Icon = ICONS[customer.prompt.icon];
  return (
    <div key={customer.id} className="fade-in flex flex-col">
      <div data-anchor="greeting">
        <Greeting name={customer.name} />
      </div>
      <div data-anchor="prompt" className="relative mt-[12px] overflow-hidden rounded-[20px] bg-orange px-[18px] pb-[16px] pt-[16px] text-white">
        <div className="absolute right-[14px] top-[14px] flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white/20">
          <Icon size={22} strokeWidth={1.75} />
        </div>
        <div data-anchor="headline" className="pr-[56px] font-serif text-[26px] italic leading-[1.05]">
          {customer.prompt.headline}
        </div>
        <p className="mt-[8px] text-[13px] font-medium leading-[1.35]">{customer.prompt.body}</p>
        <div className="mt-[12px] inline-flex items-center gap-[6px] rounded-full bg-white px-[15px] py-[7px] text-[12.5px] font-bold text-ink">
          {customer.prompt.cta}
          <ArrowRight size={14} strokeWidth={2.5} />
        </div>
      </div>
      <div className="mt-[14px] text-[13px] font-bold text-ink">{customer.feedTitle}</div>
      <div className="mt-[8px] flex flex-col gap-[7px]">
        {customer.feed.map((r, i) => (
          <div key={r.merchant} data-anchor={`feed${i + 1}`}>
            <TxRow row={r} />
          </div>
        ))}
      </div>
      <SkeletonRow className="mt-[7px]" />
      {customer.feed.length < 2 && <SkeletonRow className="mt-[7px]" />}
    </div>
  );
}

/**
 * The bank's view beside the targeting phone on the overview slide: the "Frequent travellers" segment, built from
 * MariBank data and aggregated Shopee purchase signals. Who to target (age group, gender), the signals that flag
 * a trip, and the offer it triggers. Illustrative figures.
 */
const SEG = {
  name: "Frequent travellers",
  size: "27k",
  ages: [
    { label: "18–24", v: 14 },
    { label: "25–34", v: 41, top: true },
    { label: "35–44", v: 28 },
    { label: "45+", v: 17 },
  ],
  gender: { f: 54, m: 46 },
  signals: [
    { icon: CardSim, label: "Travel SIM cards" },
    { icon: Luggage, label: "Luggage" },
    { icon: Snowflake, label: "Winter gloves" },
  ],
  offer: "Mari Credit Card FCY promo",
};

export function DashboardThumb() {
  const max = Math.max(...SEG.ages.map((a) => a.v));
  return (
    <div className="w-[230px] overflow-hidden rounded-[10px] border border-line bg-cream">
      <div className="flex items-center gap-[4px] border-b border-line bg-white px-[8px] py-[5px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[6px] w-[6px] rounded-full bg-line" />
        ))}
        <span className="ml-[6px] text-[8px] font-bold text-dark-2">Bank view · segment targeting</span>
      </div>
      <div className="p-[8px]">
        {/* the segment */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-[4px] rounded-full bg-orange px-[6px] py-[2px] text-[7px] font-bold text-white">
            <Plane size={8} strokeWidth={2.5} />
            {SEG.name}
          </span>
          <span className="text-[6.5px] text-muted">
            <b className="font-serif text-[11px] font-normal text-ink">{SEG.size}</b> customers
          </span>
        </div>

        <div className="mt-[6px] flex gap-[8px]">
          {/* age groups: who to target */}
          <div className="flex-1">
            <div className="text-[5.5px] font-bold uppercase tracking-[0.08em] text-muted">Age group</div>
            <div className="mt-[3px] flex h-[34px] items-end gap-[3px]">
              {SEG.ages.map((a) => (
                <div key={a.label} className="flex flex-1 flex-col items-center gap-[1px]">
                  <span className={`text-[5.5px] font-bold ${a.top ? "text-orange" : "text-muted"}`}>{a.v}%</span>
                  <span className="w-full rounded-t-[2px]" style={{ height: (a.v / max) * 22, background: a.top ? "#FF6100" : "#FFC7A3" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-[3px]">
              {SEG.ages.map((a) => (
                <span key={a.label} className={`flex-1 text-center text-[5.5px] ${a.top ? "font-bold text-ink" : "text-muted"}`}>
                  {a.label}
                </span>
              ))}
            </div>
          </div>
          {/* gender split */}
          <div className="w-[62px]">
            <div className="text-[5.5px] font-bold uppercase tracking-[0.08em] text-muted">Gender</div>
            <div className="mt-[6px] flex h-[7px] overflow-hidden rounded-full">
              <span style={{ width: `${SEG.gender.f}%`, background: "#FF6100" }} />
              <span style={{ width: `${SEG.gender.m}%`, background: "#FFC7A3" }} />
            </div>
            <div className="mt-[3px] flex justify-between text-[5.5px] text-ink">
              <span className="flex items-center gap-[1px]">
                <Venus size={6} strokeWidth={2.5} className="text-orange" />F {SEG.gender.f}%
              </span>
              <span className="flex items-center gap-[1px]">
                <Mars size={6} strokeWidth={2.5} className="text-orange" />M {SEG.gender.m}%
              </span>
            </div>
          </div>
        </div>

        {/* Shopee purchase signals that flag a trip */}
        <div className="mt-[6px] rounded-[5px] bg-white px-[5px] py-[4px]">
          <div className="text-[5.5px] font-bold uppercase tracking-[0.08em] text-muted">Shopee signals, last 30 days</div>
          <div className="mt-[3px] flex flex-wrap gap-[3px]">
            {SEG.signals.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-[2px] rounded-full bg-peach px-[4px] py-[1px] text-[6px] text-ink">
                <Icon size={7} strokeWidth={2.25} className="text-orange" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* what the segment gets */}
        <div className="mt-[5px] flex items-center justify-between rounded-[5px] px-[5px] py-[3px] ring-1 ring-orange">
          <span className="text-[6px] text-ink">
            Offer: <b className="text-orange">{SEG.offer}</b>
          </span>
          <ArrowRight size={8} strokeWidth={2.5} className="text-orange" />
        </div>
      </div>
    </div>
  );
}

/**
 * The customer's personal insights dashboard, as a small card beside the phone on the overview slide
 * (the counterpart of DashboardThumb, the bank's view). A donut of this month's spending that draws itself,
 * category icons, a "Dining saver" trophy and a points coin; the card floats gently. Figures from BIRTHDAY_SCENE,
 * the same as the customer experience demo. Motion stops when printed or when the viewer prefers reduced motion.
 */
const INSIGHT_CATS: { name: string; icon: LucideIcon; color: string }[] = [
  { name: "Dining", icon: Utensils, color: "#FF6100" },
  { name: "Groceries", icon: ShoppingCart, color: "#FF9A52" },
  { name: "Shopping", icon: ShoppingBag, color: "#FFC48F" },
  { name: "Other", icon: Receipt, color: "#E9DCD2" },
];

export function InsightsThumb() {
  const total = B.spending.reduce((a, c) => a + c.amount, 0);
  const amount = (n: string) => B.spending.find((c) => c.name === n)?.amount ?? 0;
  const named = INSIGHT_CATS.slice(0, 3).reduce((a, c) => a + amount(c.name), 0);
  const slices = INSIGHT_CATS.map((c) => ({ ...c, v: c.name === "Other" ? total - named : amount(c.name) }));
  const r = 22;
  const C = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="ins-float w-[230px] overflow-hidden rounded-[12px] border border-line bg-cream shadow-[0_10px_22px_rgba(255,97,0,0.14)]">
      <style>{`
        @keyframes ins-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes ins-draw { from { stroke-dashoffset: var(--len); } to { stroke-dashoffset: 0; } }
        @keyframes ins-bob { 0%, 100% { transform: rotate(-6deg) scale(1); } 50% { transform: rotate(6deg) scale(1.08); } }
        @keyframes ins-pop { 0% { transform: scale(0); opacity: 0; } 70% { transform: scale(1.15); opacity: 1; } 100% { transform: scale(1); } }
        @keyframes ins-twinkle { 0%, 100% { opacity: 0.25; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1); } }
        .ins-float { animation: ins-float 3.2s ease-in-out infinite; }
        .ins-seg { animation: ins-draw 0.9s cubic-bezier(0.3, 0.8, 0.3, 1) both; }
        .ins-bob { animation: ins-bob 2.4s ease-in-out infinite; transform-origin: 50% 70%; }
        .ins-pop { animation: ins-pop 0.5s 1.2s cubic-bezier(0.2, 0.9, 0.3, 1.4) both; }
        .ins-twinkle { animation: ins-twinkle 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ins-float, .ins-seg, .ins-bob, .ins-pop, .ins-twinkle { animation: none !important; } }
        @media print { .ins-float, .ins-seg, .ins-bob, .ins-pop, .ins-twinkle { animation: none !important; } }
      `}</style>
      <div className="flex items-center gap-[4px] border-b border-line bg-white px-[8px] py-[5px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[6px] w-[6px] rounded-full bg-line" />
        ))}
        <span className="ml-[6px] text-[8px] font-bold text-dark-2">{B.customer} · personal insights</span>
        <Sparkles size={9} strokeWidth={2.5} className="ins-twinkle ml-auto text-orange" />
      </div>
      <div className="p-[8px]">
        <div className="text-[6.5px] font-bold uppercase tracking-[0.08em] text-muted">{B.spendingTitle}</div>
        <div className="mt-[3px] flex items-center gap-[8px]">
          {/* the donut */}
          <div className="relative h-[60px] w-[60px] shrink-0">
            <svg width={60} height={60} viewBox="0 0 60 60" className="-rotate-90">
              <circle cx={30} cy={30} r={r} fill="none" stroke="#F3ECE6" strokeWidth={9} />
              {slices.map((sl, i) => {
                const len = (sl.v / total) * C;
                const seg = (
                  <circle
                    key={sl.name}
                    className="ins-seg"
                    cx={30}
                    cy={30}
                    r={r}
                    fill="none"
                    stroke={sl.color}
                    strokeWidth={9}
                    strokeDasharray={`${Math.max(len - 1.2, 0)} ${C}`}
                    strokeDashoffset={0}
                    transform={`rotate(${(acc / total) * 360} 30 30)`}
                    style={{ ["--len" as string]: `${len}`, animationDelay: `${0.15 + i * 0.25}s` }}
                  />
                );
                acc += sl.v;
                return seg;
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-[11px] leading-none text-ink">S${total}</span>
              <span className="text-[5.5px] text-muted">this month</span>
            </div>
          </div>
          {/* the legend */}
          <div className="flex-1 space-y-[3px]">
            {slices.map(({ name, icon: Icon, color, v }) => (
              <div key={name} className="flex items-center gap-[4px]">
                <span className="flex h-[12px] w-[12px] items-center justify-center rounded-full" style={{ background: color }}>
                  <Icon size={7} strokeWidth={2.5} color={name === "Other" ? "#6F665F" : "#FFFFFF"} />
                </span>
                <span className="flex-1 text-[6.5px] text-ink">{name}</span>
                <span className="text-[6.5px] font-bold text-dark-2">S${v}</span>
              </div>
            ))}
          </div>
        </div>
        {/* the fun bit: an insight as a badge, and points */}
        <div className="mt-[6px] flex items-center gap-[6px] rounded-[8px] bg-white px-[6px] py-[5px] ring-1 ring-orange">
          <span className="ins-bob flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#FFC53A]">
            <Trophy size={11} strokeWidth={2.5} color="#2B2420" />
          </span>
          <span className="text-[6.5px] leading-snug text-ink">
            <b className="text-orange">Dining saver!</b> {B.insight}
          </span>
        </div>
        <div className="mt-[5px] flex items-center justify-between">
          <span className="ins-pop flex items-center gap-[3px] rounded-full bg-[#FFF1D6] px-[6px] py-[2px] text-[6.5px] font-bold text-[#B7791F]">
            <Coins size={8} strokeWidth={2.5} />
            +120 Mari points
          </span>
          <span className="rounded-full bg-orange px-[6px] py-[2px] text-[6.5px] font-bold text-white">{B.budgetCta}</span>
        </div>
      </div>
    </div>
  );
}
