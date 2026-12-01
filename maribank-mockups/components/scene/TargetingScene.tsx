"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Clock, Send, UserRound, X } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { PhoneFrame } from "@/components/phone/Phone";
import { ICONS, TargetFeedScreen } from "@/components/phone/screens";
import {
  BASE_SPEND,
  CDE_STATUS,
  KPIS,
  LINEAGE,
  LIVE_CAMPAIGN,
  SEGMENT_DETAIL,
  SEGMENTS,
  TARGET_CUSTOMERS,
  TARGETING_DETAIL as T,
  type Segment,
} from "@/data/scenarios";

type View = "customer" | "bank";
const CONTENT_Y = 2.32;
const PHONE_SCALE = (4.26 * IN) / 620;
const PHONE_W = (300 * PHONE_SCALE) / IN;
const PHONE_X = (13.333 - PHONE_W) / 2;
const PHONE_Y = CONTENT_Y + 0.42;

export interface TargetingParams {
  view?: string;
  who?: string;
  drawer?: string;
  from?: string;
}

export function TargetingScene({ params = {}, active = true }: { params?: TargetingParams; active?: boolean }) {
  const m = SCENE_META.targeting;
  const [view, setView] = useState<View>(params.view === "bank" ? "bank" : "customer");
  const [who, setWho] = useState(TARGET_CUSTOMERS.some((c) => c.id === params.who) ? params.who! : "priya");
  const [drawer, setDrawer] = useState<string | null>(params.drawer && SEGMENT_DETAIL[params.drawer] ? params.drawer : null);
  const [from, setFrom] = useState<string | null>(TARGET_CUSTOMERS.find((c) => c.id === params.from)?.id ?? null);
  const customer = TARGET_CUSTOMERS.find((c) => c.id === who)!;

  const toggle = useCallback(() => setView((v) => (v === "customer" ? "bank" : "customer")), []);
  useEffect(() => {
    if (!active) return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input,select,textarea")) return;
      if (e.key === "t" || e.key === "T") toggle();
      if (e.key === "Escape") setDrawer(null);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [toggle, active]);

  const goToBank = () => {
    setFrom(customer.id);
    setDrawer(customer.segment);
    setView("bank");
  };

  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      {/* the toggle */}
      <At x={(13.333 - 6.0) / 2} y={1.76} w={6.0} h={0.42} className="flex rounded-full border border-line bg-white p-[3px] font-sans">
        {(["customer", "bank"] as View[]).map((v, i) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 rounded-full font-bold transition-colors duration-300 ${view === v ? "bg-orange text-white" : "text-muted hover:text-ink"}`}
            style={{ fontSize: pt(13) }}
          >
            {T.toggle[i]}
          </button>
        ))}
      </At>

      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        <Pane on={view === "customer"} dir={-1}>
          <CustomerView who={who} setWho={setWho} onBank={goToBank} />
        </Pane>
        <Pane on={view === "bank"} dir={1}>
          <BankView
            drawer={drawer}
            setDrawer={setDrawer}
            from={from ? TARGET_CUSTOMERS.find((c) => c.id === from)! : null}
            highlight={from ? TARGET_CUSTOMERS.find((c) => c.id === from)!.segment : null}
            onBack={() => setView("customer")}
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

function CustomerView({ who, setWho, onBank }: { who: string; setWho: (w: string) => void; onBank: () => void }) {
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

      <button onClick={onBank} className="absolute inline-flex items-center gap-[6px] font-sans font-bold text-orange hover:underline" style={{ right: 0.63 * IN, top: 6.62 * IN, fontSize: pt(12) }}>
        {T.linkToBank} <ArrowRight size={15} strokeWidth={2.5} />
      </button>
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

function BankView({
  drawer,
  setDrawer,
  from,
  highlight,
  onBack,
}: {
  drawer: string | null;
  setDrawer: (d: string | null) => void;
  from: (typeof TARGET_CUSTOMERS)[number] | null;
  highlight: string | null;
  onBack: () => void;
}) {
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [hover, setHover] = useState<string | null>(null);
  return (
    <At x={0.6} y={CONTENT_Y} w={12.1} h={6.85 - CONTENT_Y} className="flex flex-col overflow-hidden rounded-[10px] bg-cream p-[12px] font-sans">
      {/* lineage */}
      <div className="relative z-20 flex items-center gap-[6px]">
        {LINEAGE.map((l, i) => (
          <span key={l.id} className="flex items-center gap-[6px]">
            {i > 0 && <ArrowRight size={14} className="text-orange" />}
            <span
              onMouseEnter={() => setHover(l.id)}
              onMouseLeave={() => setHover(null)}
              className={`relative cursor-default rounded-full border px-[12px] py-[3px] font-bold transition-colors ${hover === l.id ? "border-orange bg-white text-ink" : "border-line bg-white text-dark-2"}`}
              style={{ fontSize: pt(10.5) }}
            >
              {l.label}
              {hover === l.id && (
                <span className="fade-in absolute left-0 top-[calc(100%+6px)] block w-[280px] rounded-[8px] border border-orange bg-white px-[12px] py-[9px] font-normal text-ink">
                  <Caps className="mb-[4px] !text-[10px]">Inputs</Caps>
                  {l.inputs.map((x) => (
                    <span key={x} className="block leading-snug" style={{ fontSize: pt(10) }}>
                      · {x}
                    </span>
                  ))}
                </span>
              )}
            </span>
          </span>
        ))}
        <span className="ml-[10px] text-muted" style={{ fontSize: pt(9) }}>
          Hover a step to see its inputs
        </span>
        <button onClick={onBack} className="ml-auto inline-flex items-center gap-[5px] font-bold text-orange hover:underline" style={{ fontSize: pt(11) }}>
          <ArrowLeft size={14} strokeWidth={2.5} /> {T.linkToCustomer}
        </button>
      </div>

      {/* KPIs */}
      <div className="mt-[10px] grid grid-cols-4 gap-[10px]">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-[8px] bg-white px-[12px] py-[6px]">
            <div className="text-muted" style={{ fontSize: pt(10) }}>
              {k.label}
            </div>
            <div className="font-serif leading-tight text-ink" style={{ fontSize: pt(20) }}>
              {k.value}
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-[10px] flex min-h-0 flex-1 gap-[10px]">
        <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-[10px]">
          {SEGMENTS.map((sg) => (
            <Tile
              key={sg.id}
              sg={sg}
              selected={drawer === sg.id}
              pin={highlight === sg.id && from ? from.name : null}
              sent={!!sent[sg.id]}
              onOpen={() => setDrawer(drawer === sg.id ? null : sg.id)}
              onSend={() => setSent((x) => ({ ...x, [sg.id]: true }))}
            />
          ))}
        </div>

        <div className="flex w-[280px] shrink-0 flex-col gap-[10px]">
          <div className="rounded-[8px] bg-white px-[12px] py-[9px]">
            <Caps className="!text-[10.5px]">Spend by category</Caps>
            <div className="text-muted" style={{ fontSize: pt(9) }}>
              Across the base · S$m this month
            </div>
            <div className="mt-[6px] flex flex-col gap-[5px]">
              {BASE_SPEND.map((b) => (
                <div key={b.name} className="flex items-center gap-[8px]" style={{ fontSize: pt(10) }}>
                  <span className="w-[64px] shrink-0 text-ink">{b.name}</span>
                  <span className="h-[9px] rounded-full bg-orange" style={{ width: `${(b.value / BASE_SPEND[0].value) * 140}px` }} />
                  <span className="text-dark-2">{b.value.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 rounded-[8px] bg-white px-[12px] py-[9px]">
            <Caps className="!text-[10.5px]">Targeted vs holdout</Caps>
            <div className="text-muted" style={{ fontSize: pt(9) }}>
              {LIVE_CAMPAIGN.name} · {LIVE_CAMPAIGN.metric}
            </div>
            <div className="mt-[8px] flex flex-col gap-[6px]" style={{ fontSize: pt(10) }}>
              {(
                [
                  ["Targeted", LIVE_CAMPAIGN.targeted, "bg-orange"],
                  ["Holdout 10%", LIVE_CAMPAIGN.holdout, "bg-dark-2"],
                ] as const
              ).map(([l, v, c]) => (
                <div key={l} className="flex items-center gap-[8px]">
                  <span className="w-[72px] shrink-0">{l}</span>
                  <span className={`h-[11px] rounded-[3px] ${c}`} style={{ width: `${(v / LIVE_CAMPAIGN.targeted) * 130}px` }} />
                  <b>{v.toFixed(1)}%</b>
                </div>
              ))}
            </div>
            <div className="mt-[6px] font-serif text-orange" style={{ fontSize: pt(15) }}>
              +{(LIVE_CAMPAIGN.targeted - LIVE_CAMPAIGN.holdout).toFixed(1)} pts uplift
            </div>
          </div>
        </div>
      </div>

      {drawer && <Drawer id={drawer} from={from && from.segment === drawer ? from.name : null} onClose={() => setDrawer(null)} />}
    </At>
  );
}

function Tile({ sg, selected, pin, sent, onOpen, onSend }: { sg: Segment; selected: boolean; pin: string | null; sent: boolean; onOpen: () => void; onSend: () => void }) {
  const Icon = ICONS[sg.icon];
  const targetable = Math.round((sg.size * sg.consentPct) / 100);
  return (
    <div
      onClick={onOpen}
      className={`relative flex cursor-pointer flex-col justify-between rounded-[8px] bg-white px-[12px] py-[10px] transition-shadow duration-300 hover:ring-1 hover:ring-orange-light ${selected || pin ? "ring-2 ring-orange" : ""}`}
      style={{ fontSize: pt(10) }}
    >
      {pin && (
        <span className="pop-in absolute -top-[10px] right-[10px] inline-flex items-center gap-[3px] rounded-full bg-orange px-[8px] py-[1px] font-bold text-white" style={{ fontSize: pt(9) }}>
          <UserRound size={10} /> {pin} is here
        </span>
      )}
      <div className="flex items-center gap-[7px]">
        <Icon size={15} className="shrink-0 text-orange" />
        <b className="text-ink" style={{ fontSize: pt(12) }}>
          {sg.name}
        </b>
        <span className="ml-auto font-serif text-ink" style={{ fontSize: pt(13) }}>
          {sg.size.toLocaleString("en-SG")}
        </span>
      </div>
      <div className="flex flex-wrap gap-[4px]">
        {sg.tags.map((t) => (
          <span key={t} className="rounded-[4px] bg-cream px-[6px] py-[1px] text-dark-2" style={{ fontSize: pt(9) }}>
            {t}
          </span>
        ))}
      </div>
      <div className="text-ink">
        → <b>{sg.campaign}</b>
      </div>
      <div className="text-muted" style={{ fontSize: pt(9.5) }}>
        {sg.consentPct}% consented: {targetable.toLocaleString("en-SG")} targetable · <b className="text-pass">+{sg.upliftPts} pts</b> vs 10% holdout
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSend();
        }}
        className={`inline-flex items-center gap-[4px] self-start rounded-full px-[10px] py-[3px] font-bold ${sent ? "bg-cream text-dark-2" : "bg-ink text-white"}`}
        style={{ fontSize: pt(9) }}
      >
        {sent ? <Clock size={10} /> : <Send size={10} />}
        {sent ? "Pending approval" : "Send for approval"}
      </button>
    </div>
  );
}

function Drawer({ id, from, onClose }: { id: string; from: string | null; onClose: () => void }) {
  const sg = SEGMENTS.find((s) => s.id === id)!;
  const d = SEGMENT_DETAIL[id];
  const Icon = ICONS[sg.icon];
  return (
    <aside
      key={id}
      onClick={(e) => e.stopPropagation()}
      className="drawer-in absolute bottom-[12px] right-[12px] top-[12px] z-30 flex w-[392px] flex-col gap-[9px] overflow-hidden rounded-[8px] border border-line bg-white px-[16px] py-[12px]"
    >
      <div className="flex items-center gap-[8px]">
        <Icon size={17} className="text-orange" />
        <b className="text-ink" style={{ fontSize: pt(14) }}>
          {sg.name}
        </b>
        <button onClick={onClose} aria-label="Close" className="ml-auto rounded-full bg-cream p-[3px] text-ink">
          <X size={13} />
        </button>
      </div>
      {from && (
        <div className="pop-in inline-flex items-center gap-[6px] self-start rounded-full bg-orange px-[10px] py-[2px] font-bold text-white" style={{ fontSize: pt(10) }}>
          <UserRound size={12} /> {from} is in this segment
        </div>
      )}
      <div>
        <Caps className="!text-[10px]">Rule</Caps>
        <p className="mt-[2px] leading-snug text-ink" style={{ fontSize: pt(10.5) }}>
          {d.rule}
        </p>
      </div>
      <div>
        <Caps className="!text-[10px]">Sample customers (masked)</Caps>
        <div className="mt-[3px] flex flex-wrap gap-[4px]">
          {d.samples.map((x) => (
            <span key={x} className={`rounded-[4px] px-[6px] py-[1px] font-mono ${from && x.includes(from) ? "bg-peach text-ink" : "bg-cream text-dark-2"}`} style={{ fontSize: pt(9) }}>
              {x}
            </span>
          ))}
        </div>
      </div>
      <div className="min-h-0">
        <Caps className="!text-[10px]">CDEs used · data quality</Caps>
        <ul className="mt-[3px] flex flex-col gap-[3px]">
          {d.cdes.map((c) => {
            const st = CDE_STATUS[c] ?? { status: "green", note: "" };
            return (
              <li key={c} className="flex items-start gap-[7px] leading-tight" style={{ fontSize: pt(9.5) }}>
                <span className={`mt-[3px] h-[8px] w-[8px] shrink-0 rounded-full ${st.status === "green" ? "bg-pass" : "bg-[#E0A030]"}`} />
                <span>
                  <b className="text-ink">{c}</b> <span className="text-muted">{st.note}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-line pt-[7px]" style={{ fontSize: pt(10) }}>
        <span className="text-muted">Campaign ID</span>
        <span className="font-mono font-bold text-ink">{d.campaignId}</span>
      </div>
    </aside>
  );
}
