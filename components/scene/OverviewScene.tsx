"use client";

import { useEffect, useState } from "react";
import { At, IN, SceneSlide, pt } from "./frame";
import { PhoneFrame } from "@/components/phone/Phone";
import { BirthdayScreen, CrossSellScreen, DashboardThumb, TargetFeedScreen } from "@/components/phone/screens";
import { TARGET_CUSTOMERS } from "@/data/scenarios";
import { SCENE_META } from "./meta";

const COL_W = 3.9;
const COLS = [0.6, 4.7, 8.8];
const PHONE_SCALE = (2.95 * IN) / 620; // 2.95" tall

const CARDS = [
  { n: 1, name: "Cross-sell", fill: "#FF6100", num: "#FFFFFF", text: "#FFFFFF", desc: "Another product, triggered by behaviour.", example: "Example: Instant Loan after a large purchase" },
  { n: 2, name: "Customer experience", fill: "#FFE9DD", num: "#FF6100", text: "#2B2420", desc: "Small personal moments that build loyalty.", example: "Example: birthday treat with a Shopee code" },
  { n: 3, name: "Data-driven consumer targeting", fill: "#2B2420", num: "#FFFFFF", text: "#FFFFFF", desc: "Who gets which campaign, against a holdout.", example: "Example: travel offer; the bank’s segment view" },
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
      {CARDS.map((c, i) => (
        <At key={c.n} x={COLS[i]} y={1.95} w={COL_W} h={0.55} className="flex items-center gap-[14px] rounded-[8px] px-[16px]" style={{ background: c.fill }}>
          <span className="font-serif leading-none" style={{ fontSize: pt(26), color: c.num }}>
            {c.n}
          </span>
          <span className="font-sans font-bold leading-tight" style={{ fontSize: pt(14), color: c.text }}>
            {c.name}
          </span>
        </At>
      ))}

      {/* 1 Cross-sell: the nudge after a large purchase */}
      <At x={COLS[0] + (COL_W - 300 * PHONE_SCALE / IN) / 2} y={2.62}>
        <PhoneFrame scale={PHONE_SCALE}>
          <CrossSellScreen step={open ? 3 : 2} />
        </PhoneFrame>
      </At>
      {/* 2 Customer experience: birthday treat */}
      <At x={COLS[1] + (COL_W - 300 * PHONE_SCALE / IN) / 2} y={2.62}>
        <PhoneFrame scale={PHONE_SCALE}>
          <BirthdayScreen step={1} />
        </PhoneFrame>
      </At>
      {/* 3 Targeting: the customer's offer, with the bank's view peeking out behind */}
      <At x={COLS[2] + 1.62} y={2.95} style={{ transform: "rotate(2.5deg)", transformOrigin: "left top" }}>
        <div style={{ transform: "scale(0.82)", transformOrigin: "left top" }}>
          <DashboardThumb />
        </div>
      </At>
      <At x={COLS[2] + 0.3} y={2.62}>
        <PhoneFrame scale={PHONE_SCALE}>
          <TargetFeedScreen customer={TARGET_CUSTOMERS[0]} />
        </PhoneFrame>
      </At>
      {CARDS.map((c, i) => (
        <At key={`d${c.n}`} x={COLS[i] + 0.05} y={5.66} w={COL_W - 0.1}>
          <div className="font-sans text-ink" style={{ fontSize: pt(12) }}>
            {c.desc}
          </div>
          <div className="mt-[4px] font-sans italic text-muted" style={{ fontSize: pt(11.5) }}>
            {c.example}
          </div>
        </At>
      ))}

      <At x={0.6} y={6.25} w={12.1} h={0.6} className="flex items-center rounded-[8px] bg-cream px-[19px] font-sans text-ink" style={{ fontSize: pt(12) }}>
        <span>
          <b>One engine, one data foundation.</b> At most one pre-approved prompt a day; every response returns as data.
        </span>
      </At>
      </SceneSlide>
    </div>
  );
}
