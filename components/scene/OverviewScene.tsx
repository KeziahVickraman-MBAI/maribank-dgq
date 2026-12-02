"use client";

import { useEffect, useState } from "react";
import { ChevronsDown, Database, Landmark, Smile } from "lucide-react";
import { At, IN, SceneSlide, pt } from "./frame";
import { PhoneFrame } from "@/components/phone/Phone";
import { BirthdayScreen, CrossSellScreen, DashboardThumb, InsightsThumb, TargetFeedScreen } from "@/components/phone/screens";
import { TARGET_CUSTOMERS } from "@/data/scenarios";
import { SCENE_META } from "./meta";

const COL_W = 3.9;
const COLS = [0.6, 4.7, 8.8];
const PHONE_SCALE = (2.72 * IN) / 620; // 2.72" tall
/** Vertical layout, inches: the "Data + AI" block with the component labels, phones, captions, the benefit bar. */
const Y = { band: 1.36, phone: 2.42, caption: 5.28, bar: 6.24 };
/** The "Data + AI" block: its top strip and the row of use cases, inches. */
const BAND = { strip: 0.32, cells: 0.56 };

/** The benefits, in the bar along the bottom: for the bank, then for the customer. */
const BENEFITS = [
  { icon: Landmark, text: "MariBank is able to use data better to make decisions to drive business outcomes" },
  { icon: Smile, text: "Customers get a more personalised, rewarding and fun banking experience: making banking fun" },
];

const CARDS = [
  { n: 1, name: "Cross-sell", fill: "#FF6100", num: "#FFFFFF", text: "#FFFFFF", desc: "Cross-recommendation of products, triggered by behaviour or identified patterns.", example: "Example: Instant Loan after a large purchase" },
  { n: 2, name: "Consumer targeting", fill: "#FF8A3D", num: "#FFFFFF", text: "#FFFFFF", desc: "Selecting the right consumer groups for campaigns.", example: "Example: Frequent travellers get offered Mari Credit Card FCY promotions" },
  { n: 3, name: "Customer experience", fill: "#FFC7A3", num: "#C74400", text: "#2B2420", desc: "Personalised experiences and insights that build usage experience and loyalty.", example: "Example: Birthday treat with a Shopee code" },
];

/**
 * On arrival the cross-sell phone shows the new Courts purchase, then the "Spread it out?" sheet pops up by itself.
 * `startOpen` shows it from the start: used for print, inactive deck slides and the PNG export.
 */
export function OverviewScene({ startOpen = false, title, page }: { startOpen?: boolean; title?: string; page?: number }) {
  const m = SCENE_META.overview;
  const [open, setOpen] = useState(startOpen);
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => setOpen(true), 1400); // after the purchase row has come in
    return () => clearTimeout(t);
  }, [open]);
  return (
    <div>
      <SceneSlide num={m.num} label={m.label} title={title ?? m.title} page={page ?? m.page}>
      {/* one block: "Data + AI" across the top, the three use cases it powers joined underneath */}
      <At x={0.6} y={Y.band} w={12.1} h={BAND.strip + BAND.cells} className="overflow-hidden rounded-[14px] border border-[#FFD9C4] font-sans shadow-[0_8px_20px_rgba(255,97,0,0.10)]">
        <div className="flex items-center justify-center gap-[10px] bg-[#FFF1E8] text-[#C74400]" style={{ height: BAND.strip * IN }}>
          <Database size={15} strokeWidth={2.25} />
          <span className="font-bold tracking-[0.08em]" style={{ fontSize: pt(10.5) }}>
            DATA + AI
          </span>
          <ChevronsDown size={15} strokeWidth={2.5} />
          <span className="text-ink" style={{ fontSize: pt(10.5) }}>
            power three hyperpersonalisation use cases
          </span>
        </div>
        <div className="flex gap-[2px] bg-white" style={{ height: BAND.cells * IN }}>
          {CARDS.map((c) => (
            <div key={c.n} className="flex flex-1 items-center gap-[14px] px-[18px]" style={{ background: c.fill }}>
              <span className="font-serif leading-none" style={{ fontSize: pt(26), color: c.num }}>
                {c.n}
              </span>
              <span className="font-bold leading-tight" style={{ fontSize: pt(14), color: c.text }}>
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </At>

      {/* 1 Cross-sell: the nudge after a large purchase */}
      <At x={COLS[0] + (COL_W - 300 * PHONE_SCALE / IN) / 2} y={Y.phone}>
        <PhoneFrame scale={PHONE_SCALE}>
          <CrossSellScreen step={open ? 3 : 2} />
        </PhoneFrame>
      </At>
      {/* 2 Targeting: the customer's offer, with the bank's view peeking out behind */}
      <At x={COLS[1] + 1.8} y={Y.phone + 0.33} style={{ transform: "rotate(2.5deg)", transformOrigin: "left top" }}>
        <div style={{ transform: "scale(0.82)", transformOrigin: "left top" }}>
          <DashboardThumb />
        </div>
      </At>
      <At x={COLS[1] + 0.3} y={Y.phone}>
        <PhoneFrame scale={PHONE_SCALE}>
          <TargetFeedScreen customer={TARGET_CUSTOMERS[0]} />
        </PhoneFrame>
      </At>
      {/* 3 Customer experience: birthday treat, with the customer's personal insights dashboard peeking out behind */}
      <At x={COLS[2] + 1.8} y={Y.phone + 0.33} style={{ transform: "rotate(2.5deg)", transformOrigin: "left top" }}>
        <div style={{ transform: "scale(0.82)", transformOrigin: "left top" }}>
          <InsightsThumb />
        </div>
      </At>
      <At x={COLS[2] + 0.3} y={Y.phone}>
        <PhoneFrame scale={PHONE_SCALE}>
          <BirthdayScreen step={1} />
        </PhoneFrame>
      </At>
      {CARDS.map((c, i) => (
        <At key={`d${c.n}`} x={COLS[i] + 0.05} y={Y.caption} w={COL_W - 0.1}>
          <div className="font-sans leading-snug text-ink" style={{ fontSize: pt(11) }}>
            {c.desc}
          </div>
          <div className="mt-[4px] font-sans italic leading-snug text-muted" style={{ fontSize: pt(10.5) }}>
            {c.example}
          </div>
        </At>
      ))}

      {/* the benefits: for the bank, for the customer */}
      <At x={0.6} y={Y.bar} w={12.1} h={0.6} className="flex items-center gap-[18px] rounded-[10px] bg-cream px-[18px] font-sans text-ink">
        <span className="shrink-0 font-bold uppercase tracking-[0.12em] text-orange" style={{ fontSize: pt(10) }}>
          Benefits
        </span>
        {BENEFITS.map(({ icon: Icon, text }, i) => (
          <div key={text} className="flex flex-1 items-center gap-[12px]">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full" style={{ background: i ? "#FFE9DD" : "#FF6100" }}>
              <Icon size={17} strokeWidth={2.25} color={i ? "#FF6100" : "#FFFFFF"} />
            </span>
            <span className="leading-snug" style={{ fontSize: pt(11.5) }}>
              {text}
            </span>
          </div>
        ))}
      </At>
      </SceneSlide>
    </div>
  );
}
