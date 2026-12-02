"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Ban, CalendarDays, Check, ClipboardCheck, Database, Lightbulb, ListChecks, Pencil, Repeat, Rocket, ScanSearch, TrendingUp, UserRound, X } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { PhoneFrame } from "@/components/phone/Phone";
import { TargetFeedScreen } from "@/components/phone/screens";
import { bankView, TARGET_CUSTOMERS, TARGETING_DETAIL as T } from "@/data/scenarios";

export type View = "customer" | "bank";
const CONTENT_Y = 2.32;
const BANK_Y = 1.7; // the bank view has a one-line title and a smaller toggle, so the content starts higher
const BANK_BOTTOM = 6.92;
const PHONE_SCALE = (4.26 * IN) / 620;
const PHONE_W = (300 * PHONE_SCALE) / IN;
const PHONE_X = (13.333 - PHONE_W) / 2;
const PHONE_Y = CONTENT_Y + 0.42;

export interface TargetingParams {
  view?: string;
  who?: string;
  from?: string;
}

/**
 * `view` + `onViewChange` let the deck drive the toggle (Next goes customer → bank); without them the
 * scene keeps its own state, as on /targeting.
 */
export function TargetingScene({
  params = {},
  active = true,
  view: viewProp,
  onViewChange,
}: {
  params?: TargetingParams;
  active?: boolean;
  view?: View;
  onViewChange?: (v: View) => void;
}) {
  const m = SCENE_META.targeting;
  const [localView, setLocalView] = useState<View>(params.view === "bank" ? "bank" : "customer");
  const view = viewProp ?? localView;
  const [who, setWho] = useState(TARGET_CUSTOMERS.some((c) => c.id === params.who) ? params.who! : "priya");
  const [from, setFrom] = useState<string | null>(TARGET_CUSTOMERS.find((c) => c.id === params.from)?.id ?? null);

  const setView = useCallback((v: View) => (onViewChange ? onViewChange(v) : setLocalView(v)), [onViewChange]);
  const toggle = useCallback(() => setView(view === "customer" ? "bank" : "customer"), [setView, view]);

  // arriving on the bank view pins the customer you were looking at on their segment
  const prevView = useRef(view);
  useEffect(() => {
    if (prevView.current === "customer" && view === "bank") setFrom(who); // the bank view lights up that customer's insight
    prevView.current = view;
  }, [view, who]);
  useEffect(() => {
    if (!active) return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input,select,textarea")) return;
      if (e.key === "t" || e.key === "T") toggle();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [toggle, active]);

  return (
    <SceneSlide num={m.num} label={m.label} title={view === "bank" ? bankView.title : m.title} page={m.page}>
      {/* the toggle */}
      <At x={(13.333 - (view === "bank" ? 4.6 : 6.0)) / 2} y={view === "bank" ? 1.28 : 1.76} w={view === "bank" ? 4.6 : 6.0} h={view === "bank" ? 0.32 : 0.42} className="flex rounded-full border border-line bg-white p-[3px] font-sans transition-all duration-500">
        {(["customer", "bank"] as View[]).map((v, i) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 rounded-full font-bold transition-colors duration-300 ${view === v ? "bg-orange text-white" : "text-muted hover:text-ink"}`}
            style={{ fontSize: pt(view === "bank" ? 11 : 13), transition: "font-size 500ms" }}
          >
            {T.toggle[i]}
          </button>
        ))}
      </At>

      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        <Pane on={view === "customer"} dir={-1}>
          <CustomerView who={who} setWho={setWho} />
        </Pane>
        <Pane on={view === "bank"} dir={1}>
          <BankView
            on={view === "bank" && active}
            from={from ? TARGET_CUSTOMERS.find((c) => c.id === from)! : null}
            openCustomer={(id) => {
              setWho(id);
              setView("customer");
            }}
          />
        </Pane>
      </div>
    </SceneSlide>
  );
}

/** Cross-fade and slide between the two views. */
function Pane({ on, dir, children }: { on: boolean; dir: 1 | -1; children: React.ReactNode }) {
  return (
    <div
      className="absolute inset-0 transition-all duration-500 ease-out"
      style={{ opacity: on ? 1 : 0, transform: on ? "none" : `translateX(${dir * 28}px)`, pointerEvents: on ? "auto" : "none" }}
      aria-hidden={!on}
    >
      {children}
    </div>
  );
}

// --- customer view ---------------------------------------------------------------

function CustomerView({ who, setWho }: { who: string; setWho: (w: string) => void }) {
  const customer = TARGET_CUSTOMERS.find((c) => c.id === who)!;
  const callouts = T.callouts[who] ?? [];
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<Record<string, number>>({});

  // measure where each part of the screen is, so the connector lines point at it
  useLayoutEffect(() => {
    const measure = () => {
      const root = rootRef.current;
      const phone = phoneRef.current;
      if (!root || !phone) return;
      const r = root.getBoundingClientRect();
      const k = r.width / 1280 || 1;
      const out: Record<string, number> = {};
      phone.querySelectorAll<HTMLElement>("[data-anchor]").forEach((el) => {
        const b = el.getBoundingClientRect();
        out[el.dataset.anchor!] = (b.top + b.height / 2 - r.top) / k;
      });
      setTargets(out);
    };
    measure();
    const t = setTimeout(measure, 400);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [who]);

  const left = callouts.filter((c) => c.side === "left");
  const right = callouts.filter((c) => c.side === "right");
  const BOX_W = 3.25 * IN;
  const BOX_H = 74;
  const place = (list: typeof callouts) => {
    // put each box near its target, keeping them apart
    const ys: number[] = [];
    list.forEach((c, i) => {
      let y = (targets[c.target] ?? (PHONE_Y + 1.5 + i) * IN) - BOX_H / 2;
      if (i > 0) y = Math.max(y, ys[i - 1] + BOX_H + 22);
      ys.push(Math.min(Math.max(y, CONTENT_Y * IN + 40), 6.95 * IN - BOX_H));
    });
    return ys;
  };
  const ly = place(left);
  const ry = place(right);
  const phoneL = PHONE_X * IN;
  const phoneR = (PHONE_X + PHONE_W) * IN;

  return (
    <div ref={rootRef} className="absolute inset-0">
      {/* customer tabs */}
      <At x={(13.333 - 5.0) / 2} y={CONTENT_Y} w={5.0} className="flex gap-[6px]">
        {TARGET_CUSTOMERS.map((c) => (
          <button
            key={c.id}
            onClick={() => setWho(c.id)}
            className={`flex-1 rounded-full border px-[8px] py-[4px] font-sans transition-colors ${c.id === who ? "border-ink bg-ink text-white" : "border-line bg-white text-dark-2 hover:border-orange"}`}
            style={{ fontSize: pt(11) }}
          >
            <b>{c.name}</b> · {c.persona}
          </button>
        ))}
      </At>

      <At x={PHONE_X} y={PHONE_Y}>
        <div ref={phoneRef}>
          <PhoneFrame scale={PHONE_SCALE}>
            <TargetFeedScreen customer={customer} />
          </PhoneFrame>
        </div>
      </At>

      {/* connector lines */}
      <svg className="pointer-events-none absolute left-0 top-0" width={1280} height={720}>
        {left.map((c, i) =>
          targets[c.target] != null ? (
            <g key={`l${who}${i}`} className="fade-in">
              <path d={`M ${0.6 * IN + BOX_W} ${ly[i] + BOX_H / 2} L ${phoneL - 18} ${ly[i] + BOX_H / 2} L ${phoneL + 22} ${targets[c.target]}`} fill="none" stroke="#FF6100" strokeWidth={1.2} />
              <circle cx={phoneL + 22} cy={targets[c.target]} r={4} fill="#FF6100" stroke="#fff" strokeWidth={1.5} />
            </g>
          ) : null,
        )}
        {right.map((c, i) =>
          targets[c.target] != null ? (
            <g key={`r${who}${i}`} className="fade-in">
              <path d={`M ${12.7 * IN - BOX_W} ${ry[i] + BOX_H / 2} L ${phoneR + 18} ${ry[i] + BOX_H / 2} L ${phoneR - 22} ${targets[c.target]}`} fill="none" stroke="#FF6100" strokeWidth={1.2} />
              <circle cx={phoneR - 22} cy={targets[c.target]} r={4} fill="#FF6100" stroke="#fff" strokeWidth={1.5} />
            </g>
          ) : null,
        )}
      </svg>

      {left.map((c, i) => (
        <CalloutBox key={`lb${who}${i}`} x={0.6 * IN} y={ly[i]} w={BOX_W} h={BOX_H} label={c.label} text={c.text} />
      ))}
      {right.map((c, i) => (
        <CalloutBox key={`rb${who}${i}`} x={12.7 * IN - BOX_W} y={ry[i]} w={BOX_W} h={BOX_H} label={c.label} text={c.text} />
      ))}

    </div>
  );
}

function CalloutBox({ x, y, w, h, label, text }: { x: number; y: number; w: number; h: number; label: string; text: string }) {
  return (
    <div className="fade-in absolute flex flex-col justify-center rounded-[8px] border border-line bg-white px-[14px] font-sans" style={{ left: x, top: y, width: w, height: h }}>
      <Caps className="!text-[11px]">{label}</Caps>
      <div className="mt-[3px] leading-snug text-ink" style={{ fontSize: pt(12) }}>
        {text}
      </div>
    </div>
  );
}

// --- bank view -------------------------------------------------------------------
// The message: AI speeds up discovery, people still decide. Today vs with AI on top, a feed of ranked
// insights the team reviews on the left, what people still do on the right. All copy is `bankView` in
// data/scenarios.ts. Text is 12 px or larger.

const n = (x: number) => x.toLocaleString("en-SG");
const FLOW_ICONS = { calendar: CalendarDays, database: Database, help: Lightbulb, list: ListChecks, scan: ScanSearch, trend: TrendingUp, review: ClipboardCheck, rocket: Rocket };
type Status = "approved" | "edited" | "dismissed";
const SCAN_MS = 1100;
const GAP_MS = 700;

function BankView({ on, from, openCustomer }: { on: boolean; from: (typeof TARGET_CUSTOMERS)[number] | null; openCustomer: (id: string) => void }) {
  const bv = bankView;
  const total = bv.insights.length;
  const [shown, setShown] = useState(0);
  const [scanning, setScanning] = useState(true);
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [toast, setToast] = useState(false);
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const live = useRef({ shown: 0, scanning: true });
  live.current = { shown, scanning };

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  // the animation plays whenever the bank view comes on screen (or R is pressed)
  useEffect(() => {
    clear();
    setShown(0);
    setScanning(true);
    setStatus({});
    setToast(false);
    if (!on) return;
    timers.current.push(window.setTimeout(() => setScanning(false), SCAN_MS));
    for (let i = 1; i <= total; i++) timers.current.push(window.setTimeout(() => setShown(i), SCAN_MS + (i - 1) * GAP_MS));
    return clear;
  }, [on, run, total]);

  const reveal = useCallback(() => {
    clear();
    if (live.current.scanning) {
      setScanning(false);
      setShown(1);
    } else setShown((s) => Math.min(total, s + 1));
  }, [total]);

  // click or → / Space reveals the next card; once all are in, the keys go on to the deck. R replays here.
  useEffect(() => {
    if (!on) return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input,select,textarea")) return;
      if (e.key === "r" || e.key === "R") {
        e.stopImmediatePropagation();
        setRun((r) => r + 1);
      } else if (["ArrowRight", " ", "PageDown"].includes(e.key) && (live.current.scanning || live.current.shown < total)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        reveal();
      }
    };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  }, [on, reveal, total]);

  const act = (id: string, s: Status) => {
    setStatus((x) => ({ ...x, [id]: s }));
    if (s === "approved") {
      setToast(true);
      window.setTimeout(() => setToast(false), 2800);
    }
  };
  const count = (s: Status) => Object.values(status).filter((v) => v === s).length;
  const week = {
    approved: bv.week.approved + count("approved"),
    edited: bv.week.edited + count("edited"),
    dismissed: bv.week.dismissed + count("dismissed"),
  };
  const waiting = bv.week.found - week.approved - week.edited - week.dismissed;
  const allIn = !scanning && shown >= total;

  return (
    <At x={0.4} y={BANK_Y} w={12.53} h={BANK_BOTTOM - BANK_Y} className="bank-root flex flex-col gap-[10px] font-sans">
      <div className="flex h-[112px] shrink-0 gap-[10px]">
        <FlowCard card={bv.today} />
        <FlowCard card={bv.withAi} ai />
      </div>

      <div className="flex min-h-0 flex-1 gap-[10px]">
        <div onClick={() => !allIn && reveal()} className={`flex min-w-0 flex-[62] flex-col gap-[6px] rounded-[10px] bg-cream p-[8px] ${allIn ? "" : "cursor-pointer"}`}>
          <div className="flex h-[22px] shrink-0 items-center gap-[10px] px-[4px] text-[13px] text-dark-2">
            <Caps className="!text-[13px] whitespace-nowrap">{bv.feed.title}</Caps>
            {toast ? (
              <span className="pop-in inline-flex items-center gap-[5px] rounded-full bg-ink px-[10px] font-bold leading-[20px] text-white">
                <Check size={12} strokeWidth={3} /> {bv.toast}
              </span>
            ) : scanning ? (
              <span className="shimmer rounded-full px-[10px] font-bold leading-[18px] text-orange">{bv.feed.scanning}</span>
            ) : (
              <span className="fade-in whitespace-nowrap">
                {bv.feed.scanned} · <b className="text-ink">{bv.feed.found} insights found</b> · {bv.feed.shown} shown
              </span>
            )}
          </div>
          {bv.insights.map((ins, i) => (
            <div key={ins.id} className="min-h-0 flex-1">
              {i < shown && (
                <InsightCard
                  ins={ins}
                  status={status[ins.id]}
                  lit={!!from && ins.customers.includes(from.id)}
                  onAct={(s) => act(ins.id, s)}
                  onReset={() =>
                    setStatus((x) => {
                      const y = { ...x };
                      delete y[ins.id];
                      return y;
                    })
                  }
                  openCustomer={openCustomer}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex min-w-0 flex-[38] flex-col gap-[6px] rounded-[10px] bg-cream p-[8px]">
          <div className="flex h-[22px] shrink-0 items-center px-[4px]">
            <Caps className="!text-[13px]">Team review</Caps>
          </div>
          <div className="rounded-[8px] bg-white px-[14px] py-[8px]">
            <div className="mb-[3px] text-[13px] font-bold text-ink">{bv.review.title}</div>
            {bv.review.items.map((t) => (
              <div key={t} className="flex items-center gap-[7px] text-[14px] leading-[20px] text-ink">
                <Check size={14} strokeWidth={3} className="shrink-0 text-pass" /> {t}
              </div>
            ))}
          </div>
          <div className="rounded-[8px] bg-white px-[14px] py-[8px]">
            <div className="mb-[3px] text-[13px] font-bold text-ink">This week</div>
            <div className="flex justify-between">
              {(
                [
                  ["Insights found", bv.week.found],
                  ["Approved", week.approved],
                  ["Edited", week.edited],
                  ["Dismissed", week.dismissed],
                  ["Waiting", waiting],
                ] as const
              ).map(([l, v]) => (
                <div key={l} className="text-center leading-tight">
                  <div key={`${l}${v}`} className="pop-in font-serif text-[26px] leading-[30px] text-ink">
                    {v}
                  </div>
                  <div className="text-[13px] text-muted">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className={`rounded-[8px] border border-dashed px-[14px] py-[7px] text-[13px] leading-[18px] text-dark-2 ${from && bv.held.customers.includes(from.id) ? "border-orange bg-peach" : "border-line bg-white/60"}`}>
            <Ban size={13} className="mr-[5px] inline text-muted" />
            {bv.held.text}
          </div>
          <div className="mt-auto flex items-center gap-[9px] rounded-[8px] bg-peach px-[14px] py-[7px] text-[13px] leading-[18px] text-ink">
            <Repeat size={18} className="shrink-0 text-orange" />
            {bv.loop}
          </div>
        </div>
      </div>
    </At>
  );
}

function FlowCard({ card, ai = false }: { card: typeof bankView.today; ai?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-1 flex-col rounded-[10px] px-[12px] py-[7px] ${ai ? "border border-orange bg-peach" : "bg-cream"}`}>
      <div className="flex items-center justify-between">
        <Caps className="!text-[13px]">{card.label}</Caps>
        <span className="text-[12px] text-muted">{bankView.assumption}</span>
      </div>
      <div className="flex flex-1 items-center gap-[4px]">
        {card.steps.map((s, i) => {
          const Icon = FLOW_ICONS[s.icon];
          return (
            <span key={s.text} className="contents">
              {i > 0 && <ArrowRight size={13} className="shrink-0 text-orange" />}
              <span className="flex min-w-0 flex-1 items-center gap-[6px] text-[13px] leading-[16px] text-ink">
                <span className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full ${ai ? "bg-orange text-white" : "bg-white text-dark-2"}`}>
                  <Icon size={13} />
                </span>
                {s.text}
              </span>
            </span>
          );
        })}
      </div>
      <div className={`text-[13px] leading-[16px] ${ai ? "font-bold text-ink" : "text-dark-2"}`}>{card.footer}</div>
    </div>
  );
}

function InsightCard({
  ins,
  status,
  lit,
  onAct,
  onReset,
  openCustomer,
}: {
  ins: (typeof bankView.insights)[number];
  status?: Status;
  lit: boolean;
  onAct: (s: Status) => void;
  onReset: () => void;
  openCustomer: (id: string) => void;
}) {
  const who = TARGET_CUSTOMERS.find((c) => ins.customers.includes(c.id));
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  return (
    <div onClick={stop} className={`rise-in flex h-full gap-[12px] rounded-[8px] bg-white px-[12px] py-[8px] ${lit ? "ring-2 ring-orange" : ""}`}>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="line-clamp-2 font-serif text-[15px] font-bold leading-[18px] text-ink">{ins.headline}</div>
        <div className="truncate text-[13px] leading-[17px] text-muted">
          <b className="font-bold text-dark-2">Why flagged:</b> {ins.why}
        </div>
        <div className="truncate text-[13px] leading-[17px] text-ink">
          <ArrowRight size={12} className="mr-[3px] inline text-orange" />
          <b>{ins.action}</b> · Audience <b>{n(ins.audience)}</b> consented customers
        </div>
        <div className="flex items-center gap-[4px] whitespace-nowrap text-[12px] leading-[16px] text-dark-2">
          {ins.chips.map((c) => (
            <span key={c} className="rounded-[4px] bg-cream px-[5px]">
              {c}
            </span>
          ))}
          {who && (
            <button onClick={() => openCustomer(who.id)} title={`Open ${who.name} in the customer view`} className="ml-auto inline-flex items-center gap-[3px] rounded-full bg-ink px-[7px] font-bold text-white hover:bg-orange">
              <UserRound size={11} /> {who.name} is in this audience
            </button>
          )}
        </div>
      </div>
      <div className="flex w-[190px] shrink-0 flex-col justify-between">
        <div>
          <MiniChart c={ins.chart} />
          <div className="text-center text-[12px] leading-[15px] text-muted">{ins.chart.caption}</div>
        </div>
        {status ? (
          <button onClick={onReset} title="Undo" className={`inline-flex items-center justify-center gap-[4px] rounded-full px-[8px] text-[13px] font-bold leading-[24px] ${status === "approved" ? "bg-pass text-white" : status === "dismissed" ? "bg-[#C0392B] text-white" : "bg-cream text-dark-2"}`}>
            {status === "approved" ? <Check size={12} strokeWidth={3} /> : status === "edited" ? <Pencil size={11} /> : <X size={12} />}
            {status === "approved" ? "Sent to Compliance" : status === "edited" ? "Edited by the team" : "Dismissed"}
          </button>
        ) : (
          <div className="flex gap-[5px] text-[13px] font-bold leading-[24px]">
            <button onClick={() => onAct("approved")} className="rounded-full bg-ink px-[8px] text-white hover:bg-orange">
              Approve
            </button>
            <button onClick={() => onAct("edited")} className="rounded-full border border-line px-[8px] text-ink hover:border-orange">
              Edit
            </button>
            <button onClick={() => onAct("dismissed")} className="rounded-full px-[6px] text-muted hover:text-ink">
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Tiny inline charts: a rising line, or bars (the highlighted ones in orange). 172 x 36. */
function MiniChart({ c }: { c: (typeof bankView.insights)[number]["chart"] }) {
  const W = 190;
  const H = 42;
  const max = Math.max(...c.values);
  if (c.kind === "line") {
    const min = Math.min(...c.values);
    const pts = c.values.map((v, i) => [4 + (i * (W - 8)) / (c.values.length - 1), 4 + (H - 10) * (1 - (v - min) / (max - min))] as const);
    const d = pts.map(([x, y]) => `${x},${y.toFixed(1)}`).join(" ");
    return (
      <svg width={W} height={H} role="img" aria-label="Line chart">
        <polygon points={`${pts[0][0]},${H - 2} ${d} ${pts[pts.length - 1][0]},${H - 2}`} fill="#FFE9DD" />
        <polyline points={d} fill="none" stroke="#FF6100" strokeWidth={2} strokeLinejoin="round" />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={3.5} fill="#FF6100" stroke="#fff" strokeWidth={1.5} />
      </svg>
    );
  }
  const slot = W / c.values.length;
  const barH = H - 14;
  return (
    <svg width={W} height={H} role="img" aria-label="Bar chart">
      {c.values.map((v, i) => {
        const h = Math.max(2, (v / max) * barH);
        return (
          <g key={i}>
            <rect x={i * slot + slot * 0.2} y={barH - h + 1} width={slot * 0.6} height={h} rx={2} fill={c.hi?.includes(i) ? "#FF6100" : "#D9CCC2"} />
            <text x={i * slot + slot / 2} y={H - 1} textAnchor="middle" fontSize={12} fill="#6F665F" fontFamily="inherit">
              {c.labels?.[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
