"use client";

import type { ReactNode } from "react";
import {
  Briefcase,
  Building2,
  CreditCard,
  Globe,
  HandCoins,
  Landmark,
  Megaphone,
  MessagesSquare,
  PiggyBank,
  Plane,
  ShoppingBag,
  Smartphone,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { Caps, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { BUSINESS_MODEL_SCENE as B } from "@/data/scenarios";

/**
 * Appendix I: MariBank Singapore's business model. Where customers come from (top), the two segments with their
 * key products (consumer banking, our project scope, highlighted; business banking beside it), and the fact that
 * the bank is fully digital (bottom). Wording in BUSINESS_MODEL_SCENE (data/scenarios.ts).
 */

const ICONS = {
  megaphone: Megaphone,
  chat: MessagesSquare,
  shop: ShoppingBag,
  piggy: PiggyBank,
  card: CreditCard,
  coins: HandCoins,
  invest: TrendingUp,
  briefcase: Briefcase,
  bank: Landmark,
  globe: Globe,
  building: Building2,
} as const;
type IconKey = keyof typeof ICONS;

const ORANGE = "#FF6100";
const INK = "#2B2420";
const MUTED = "#6F665F";
const LINE = "#E3D9D1";

// geometry, px on the 1280 x 720 slide
const X = 57.6;
const W = 1164.8;
const COL_W = 570;
const COL_GAP = W - 2 * COL_W;
const BAND = { y: 132, h: 50 };
const COLS = { y: 210, h: 376 };
const ROW_H = 72;

export function BusinessModelScene() {
  const m = SCENE_META["business-model"];
  const left = X;
  const right = X + COL_W + COL_GAP;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      {/* where customers come from */}
      <div className="absolute flex items-center gap-[14px] rounded-[10px] bg-cream px-[18px] font-sans" style={{ left: X, top: BAND.y, width: W, height: BAND.h }}>
        <Caps className="shrink-0 whitespace-nowrap !text-[12px]">{B.originationLabel}</Caps>
        <div className="flex flex-1 items-center gap-[10px]">
          {B.origination.map((o) => {
            const Icon = ICONS[o.icon as IconKey] ?? ShoppingBag;
            return (
              <span key={o.label} className="flex items-center gap-[8px] whitespace-nowrap rounded-full border border-line bg-white py-[5px] pl-[6px] pr-[14px] text-ink" style={{ fontSize: pt(10.5) }}>
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-peach">
                  <Icon size={13} strokeWidth={2.25} color={ORANGE} />
                </span>
                <b className="font-semibold">{o.label}</b>
                {"note" in o && o.note && <span className="text-muted">{o.note}</span>}
              </span>
            );
          })}
        </div>
        <span className="whitespace-nowrap text-muted" style={{ fontSize: pt(10) }}>
          feeds both segments
        </span>
      </div>

      {/* arrows from origination into each segment */}
      <svg className="pointer-events-none absolute left-0 top-0" width={1280} height={720} aria-hidden>
        <defs>
          <marker id="bm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={ORANGE} />
          </marker>
          <marker id="bm-arrow-grey" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#B9ADA4" />
          </marker>
        </defs>
        <path d={`M ${left + COL_W / 2} ${BAND.y + BAND.h} V ${COLS.y - 3}`} stroke={ORANGE} strokeWidth={1.8} markerEnd="url(#bm-arrow)" />
        <path d={`M ${right + COL_W / 2} ${BAND.y + BAND.h} V ${COLS.y - 3}`} stroke="#B9ADA4" strokeWidth={1.5} markerEnd="url(#bm-arrow-grey)" />
      </svg>

      {/* consumer banking: our project scope */}
      <Segment
        x={left}
        name={B.consumer.name}
        who={B.consumer.who}
        icon={<UserRound size={21} strokeWidth={2.25} color="#FFFFFF" />}
        products={B.consumer.products}
        scope
        badge={
          <span className="flex items-center gap-[6px] rounded-full bg-orange px-[12px] py-[5px] font-bold text-white shadow-[0_4px_10px_rgba(255,97,0,0.3)]" style={{ fontSize: pt(10) }}>
            <Target size={13} strokeWidth={2.5} />
            {B.consumer.badge}
          </span>
        }
      />

      {/* business banking: beside it, outside our scope */}
      <Segment
        x={right}
        name={B.business.name}
        who={B.business.who}
        icon={<Briefcase size={19} strokeWidth={2.25} color={INK} />}
        products={B.business.products}
        badge={
          <span className="rounded-full border border-line bg-white px-[12px] py-[4px] font-semibold text-muted" style={{ fontSize: pt(10) }}>
            {B.business.badge}
          </span>
        }
      />

      {/* fully digital */}
      <div className="absolute flex items-center gap-[12px] rounded-[10px] bg-peach px-[18px] font-sans text-ink" style={{ left: X, top: 600, width: W, height: 40, fontSize: pt(11) }}>
        <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-orange">
          <Smartphone size={14} strokeWidth={2.25} color="#FFFFFF" />
        </span>
        <span>
          <b className="font-bold">{B.digital.split(":")[0]}:</b>
          {B.digital.slice(B.digital.indexOf(":") + 1)}
        </span>
      </div>
      <div className="absolute font-sans text-muted" style={{ left: X, top: 648, width: W, fontSize: pt(8.5) }}>
        {B.source}
      </div>
    </SceneSlide>
  );
}

function Segment({
  x,
  name,
  who,
  icon,
  badge,
  products,
  scope = false,
}: {
  x: number;
  name: string;
  who: string;
  icon: ReactNode;
  badge: ReactNode;
  products: { icon: string; name: string; tag: string; fact: string; light?: boolean; highlight?: { label: string; text: string } }[];
  scope?: boolean;
}) {
  return (
    <div
      className="absolute rounded-[14px] font-sans"
      style={{
        left: x,
        top: COLS.y,
        width: COL_W,
        height: COLS.h,
        background: scope ? "#FFF6F0" : "#FFFFFF",
        border: scope ? `2px solid ${ORANGE}` : `1px solid ${LINE}`,
        boxShadow: scope ? "0 10px 24px rgba(255,97,0,0.14)" : undefined,
        boxSizing: "border-box",
      }}
    >
      <div className="absolute flex items-center gap-[12px]" style={{ left: 20, top: 18 }}>
        <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full" style={{ background: scope ? ORANGE : "#EADFD6" }}>
          {icon}
        </span>
        <div>
          <div className="font-serif leading-[1.1] text-ink" style={{ fontSize: pt(18) }}>
            {name}
          </div>
          <div className="mt-[2px] text-muted" style={{ fontSize: pt(9.5) }}>
            {who}
          </div>
        </div>
      </div>
      <div className="absolute" style={{ right: 16, top: 18 }}>
        {badge}
      </div>
      {products.map((p, i) => {
        const Icon = ICONS[p.icon as IconKey] ?? CreditCard;
        return (
          <div
            key={p.name}
            className="absolute flex items-center gap-[14px] rounded-[10px] px-[14px]"
            style={{
              left: 16,
              right: 16,
              top: 82 + i * ROW_H,
              height: ROW_H - 10,
              background: p.light ? "transparent" : scope ? "#FFFFFF" : "#F7F4F1",
              border: p.light ? `1.5px dashed ${LINE}` : scope ? "1px solid #FFE0CF" : undefined,
              opacity: p.light ? 0.85 : 1,
            }}
          >
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full" style={{ background: scope ? "#FFE9DD" : "#EADFD6" }}>
              <Icon size={17} strokeWidth={2.1} color={scope ? ORANGE : MUTED} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-[8px]">
                <b className="whitespace-nowrap font-semibold text-ink" style={{ fontSize: pt(11.5) }}>
                  {p.name}
                </b>
                <span className="rounded-full px-[7px] py-[1px] font-semibold uppercase tracking-[0.08em]" style={{ fontSize: pt(7.5), color: scope ? "#C74400" : MUTED, background: scope ? "#FFE9DD" : "#EADFD6" }}>
                  {p.tag}
                </span>
              </div>
              <div className="mt-[2px] whitespace-nowrap text-muted" style={{ fontSize: pt(10) }}>
                {p.fact}
              </div>
            </div>
            {p.highlight && (
              <span className="flex shrink-0 items-center gap-[8px] rounded-[9px] bg-orange py-[6px] pl-[9px] pr-[12px] text-white shadow-[0_4px_10px_rgba(255,97,0,0.28)]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white/20">
                  <Plane size={13} strokeWidth={2.25} />
                </span>
                <span className="leading-tight">
                  <span className="block font-semibold uppercase tracking-[0.08em] text-white/85" style={{ fontSize: pt(7) }}>
                    {p.highlight.label}
                  </span>
                  <span className="block whitespace-nowrap font-bold" style={{ fontSize: pt(9) }}>
                    {p.highlight.text}
                  </span>
                </span>
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
