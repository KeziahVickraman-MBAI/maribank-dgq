"use client";

import { useState } from "react";
import { ArrowRight, Clock, Send } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { PhoneFrame } from "@/components/phone/Phone";
import { ICONS, TargetFeedScreen } from "@/components/phone/screens";
import { BASE_SPEND, KPIS, LINEAGE, LIVE_CAMPAIGN, SEGMENTS, TARGET_CUSTOMERS, type Segment } from "@/data/scenarios";

const PHONE_SCALE = (4.25 * IN) / 620;
const DIVIDER_X = 4.72;
const PANEL = { x: 4.92, y: 2.12, w: 7.78, h: 4.73 };

export function TargetingScene({ initialCustomer = "priya" }: { initialCustomer?: string }) {
  const m = SCENE_META.targeting;
  const [who, setWho] = useState(initialCustomer);
  const customer = TARGET_CUSTOMERS.find((c) => c.id === who) ?? TARGET_CUSTOMERS[0];
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [hover, setHover] = useState<string | null>(null);

  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <At x={0.6} y={1.8}>
        <Caps>What the customer sees</Caps>
      </At>
      <At x={PANEL.x} y={1.8}>
        <Caps>What the bank sees</Caps>
      </At>
      <At x={DIVIDER_X} y={1.8} w={0} h={5.05} className="border-l border-line" />

      {/* LEFT: customer tabs + phone */}
      <At x={0.6} y={2.12} w={3.95} className="flex gap-[6px]">
        {TARGET_CUSTOMERS.map((c) => {
          const on = c.id === who;
          return (
            <button
              key={c.id}
              onClick={(e) => {
                e.stopPropagation();
                setWho(c.id);
              }}
              className={`flex-1 rounded-full border px-[8px] py-[4px] text-center font-sans transition-colors ${on ? "border-orange bg-orange text-white" : "border-line bg-white text-dark-2 hover:border-orange"}`}
              style={{ fontSize: pt(10.5) }}
            >
              <b>{c.name}</b> · {c.persona}
            </button>
          );
        })}
      </At>
      <At x={0.6 + (3.95 - (300 * PHONE_SCALE) / IN) / 2} y={2.55}>
        <PhoneFrame scale={PHONE_SCALE}>
          <TargetFeedScreen customer={customer} />
        </PhoneFrame>
      </At>

      {/* RIGHT: bank-side marketing analytics */}
      <At x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} className="flex flex-col rounded-[10px] bg-cream p-[10px] font-sans">
        {/* data lineage */}
        <div className="relative flex items-center gap-[6px]">
          {LINEAGE.map((l, i) => (
            <span key={l.id} className="flex items-center gap-[6px]">
              {i > 0 && <ArrowRight size={13} className="text-orange" />}
              <span
                onMouseEnter={() => setHover(l.id)}
                onMouseLeave={() => setHover(null)}
                className={`relative cursor-default rounded-full border px-[10px] py-[3px] font-bold transition-colors ${hover === l.id ? "border-orange bg-white text-ink" : "border-line bg-white text-dark-2"}`}
                style={{ fontSize: pt(10) }}
              >
                {l.label}
                {hover === l.id && (
                  <span className="fade-in absolute left-0 top-[calc(100%+6px)] z-30 block w-[250px] rounded-[8px] border border-orange bg-white px-[11px] py-[8px] font-normal text-ink">
                    <Caps className="mb-[4px] !text-[10px]">Inputs</Caps>
                    {l.inputs.map((x) => (
                      <span key={x} className="block leading-snug" style={{ fontSize: pt(9.5) }}>
                        · {x}
                      </span>
                    ))}
                  </span>
                )}
              </span>
            </span>
          ))}
          <span className="ml-auto text-muted" style={{ fontSize: pt(8.5) }}>
            Hover a step to see its inputs
          </span>
        </div>

        {/* KPIs */}
        <div className="mt-[8px] grid grid-cols-4 gap-[8px]">
          {KPIS.map((k) => (
            <div key={k.label} className="rounded-[8px] bg-white px-[10px] py-[6px]">
              <div className="text-muted" style={{ fontSize: pt(9) }}>
                {k.label}
              </div>
              <div className="font-serif leading-tight text-ink" style={{ fontSize: pt(18) }}>
                {k.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[8px] flex min-h-0 flex-1 gap-[8px]">
          {/* angle tiles */}
          <div className="grid flex-1 grid-cols-2 grid-rows-3 gap-[8px]">
            {SEGMENTS.map((sg) => (
              <Tile
                key={sg.id}
                sg={sg}
                highlight={customer.segment === sg.id ? customer.name : null}
                dim={customer.segment !== sg.id}
                sent={!!sent[sg.id]}
                onSend={() => setSent((x) => ({ ...x, [sg.id]: true }))}
              />
            ))}
          </div>

          {/* charts */}
          <div className="flex w-[232px] shrink-0 flex-col gap-[7px]">
            <div className="rounded-[8px] bg-white px-[10px] py-[8px]">
              <Caps className="!text-[10px]">Spend by category</Caps>
              <div className="text-muted" style={{ fontSize: pt(8.5) }}>
                Across the base · S$m this month
              </div>
              <div className="mt-[5px] flex flex-col gap-[4px]">
                {BASE_SPEND.map((b) => (
                  <div key={b.name} className="flex items-center gap-[6px]" style={{ fontSize: pt(9) }}>
                    <span className="w-[58px] shrink-0 text-ink">{b.name}</span>
                    <span className="h-[8px] rounded-full bg-orange" style={{ width: `${(b.value / BASE_SPEND[0].value) * 110}px` }} />
                    <span className="text-dark-2">{b.value.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 rounded-[8px] bg-white px-[10px] py-[8px]">
              <Caps className="!text-[10px]">Holdout vs targeted</Caps>
              <div className="text-muted" style={{ fontSize: pt(8.5) }}>
                {LIVE_CAMPAIGN.name} · {LIVE_CAMPAIGN.metric}
              </div>
              <div className="mt-[6px] flex flex-col gap-[5px]" style={{ fontSize: pt(9) }}>
                {[
                  ["Targeted", LIVE_CAMPAIGN.targeted, "bg-orange"],
                  ["Holdout 10%", LIVE_CAMPAIGN.holdout, "bg-dark-2"],
                ].map(([l, v, c]) => (
                  <div key={l as string} className="flex items-center gap-[6px]">
                    <span className="w-[62px] shrink-0">{l}</span>
                    <span className={`h-[10px] rounded-[3px] ${c}`} style={{ width: `${((v as number) / LIVE_CAMPAIGN.targeted) * 110}px` }} />
                    <b>{(v as number).toFixed(1)}%</b>
                  </div>
                ))}
              </div>
              <div className="mt-[5px] font-serif text-orange" style={{ fontSize: pt(13) }}>
                +{(LIVE_CAMPAIGN.targeted - LIVE_CAMPAIGN.holdout).toFixed(1)} pts uplift
              </div>
            </div>
          </div>
        </div>
      </At>
    </SceneSlide>
  );
}

function Tile({ sg, highlight, dim, sent, onSend }: { sg: Segment; highlight: string | null; dim: boolean; sent: boolean; onSend: () => void }) {
  const Icon = ICONS[sg.icon];
  const targetable = Math.round((sg.size * sg.consentPct) / 100);
  return (
    <div
      className={`relative flex flex-col justify-between rounded-[8px] bg-white px-[10px] py-[8px] transition-all duration-300 ${highlight ? "ring-2 ring-orange" : ""} ${dim ? "opacity-60" : ""}`}
      style={{ fontSize: pt(9.5) }}
    >
      {highlight && (
        <span className="pop-in absolute -top-[9px] right-[8px] rounded-full bg-orange px-[7px] py-[1px] font-bold text-white" style={{ fontSize: pt(8.5) }}>
          {highlight} is here
        </span>
      )}
      <div className="flex items-center gap-[6px]">
        <Icon size={13} className="shrink-0 text-orange" />
        <b className="text-ink" style={{ fontSize: pt(11.5) }}>
          {sg.name}
        </b>
        <span className="ml-auto font-serif text-ink" style={{ fontSize: pt(11) }}>
          {sg.size.toLocaleString("en-SG")}
        </span>
      </div>
      <div className="mt-[3px] flex flex-wrap gap-[3px]">
        {sg.tags.map((t) => (
          <span key={t} className="rounded-[4px] bg-cream px-[5px] py-[1px] text-dark-2" style={{ fontSize: pt(8.5) }}>
            {t}
          </span>
        ))}
      </div>
      <div className="mt-[3px] text-ink">
        → <b>{sg.campaign}</b>
      </div>
      <div className="mt-[3px] flex items-center gap-[4px]">
        <span className="text-muted" style={{ fontSize: pt(9) }}>
          {sg.consentPct}% consent ({targetable.toLocaleString("en-SG")}) · <b className="text-pass">+{sg.upliftPts} pts</b> vs holdout
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSend();
          }}
          className={`ml-auto inline-flex shrink-0 items-center gap-[3px] rounded-full px-[7px] py-[2px] font-bold ${sent ? "bg-cream text-dark-2" : "bg-ink text-white"}`}
          style={{ fontSize: pt(8) }}
        >
          {sent ? <Clock size={9} /> : <Send size={9} />}
          {sent ? "Pending approval" : "Send for approval"}
        </button>
      </div>
    </div>
  );
}
