"use client";

import type { CSSProperties, ReactNode, SVGProps } from "react";
import { ArrowRight, UserRound } from "lucide-react";
import { At, Caps, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { ECOSYSTEM_SCENE as E } from "@/data/scenarios";

/**
 * Appendix H: MariBank inside the Sea ecosystem. Left, the diagram (px on the 1280 x 720 slide);
 * right, what ecosystem banking means; bottom, peers across Asia and the takeaway.
 * The nodes, cards and bottom strip are on screen from the start. The links draw in once, one after another,
 * and each label pops up when its line is drawn. No loop. `run` remounts it, so R replays.
 */

// diagram geometry, px
const SEA = { x: 289, y: 176, w: 170, h: 38 };
const BUS_Y = 231;
const SHOPEE = { x: 58, y: 248, w: 145, h: 62 };
const GARENA = { x: 217, y: 248, w: 130, h: 62 };
const MONEE = { x: 361, y: 248, w: 130, h: 62 };
const BANK = { x: 505, y: 242, w: 186, h: 74 };
const CUST = { cx: 374, cy: 474, r: 24 };
const ARROW_Y = 352; // Shopee → MariBank
const BOUNDARY_Y = 398; // dashed line
const CUST_Y = CUST.cy; // the two arrows into the customer
const OWNERSHIP = [
  `M ${SEA.x + SEA.w / 2} ${SEA.y + SEA.h} V ${BUS_Y}`,
  `M ${SEA.x + SEA.w / 2} ${BUS_Y} H ${SHOPEE.x + SHOPEE.w / 2} V ${SHOPEE.y}`,
  `M ${SEA.x + SEA.w / 2} ${BUS_Y} H ${GARENA.x + GARENA.w / 2} V ${GARENA.y}`,
  `M ${SEA.x + SEA.w / 2} ${BUS_Y} H ${MONEE.x + MONEE.w / 2} V ${MONEE.y}`,
  `M ${SEA.x + SEA.w / 2} ${BUS_Y} H ${BANK.x + BANK.w / 2} V ${BANK.y}`,
];

/** When each link starts drawing (s). A line takes 0.8 s unless set; its label pops up as it finishes. */
const T = { own: 0.2, shopeeToCust: 0.7, toBank: 1.4, bankToCust: 2.1, boundary: 2.8 };
const LINE = 0.8;

export function EcosystemScene() {
  const m = SCENE_META.ecosystem;
  const shopeeB = SHOPEE.y + SHOPEE.h;
  const bankB = BANK.y + BANK.h;
  const toBank = `M 190 ${shopeeB} V ${ARROW_Y} H 560 V ${bankB + 2}`;
  const shopeeToCust = `M 82 ${shopeeB} V ${CUST_Y} H ${CUST.cx - CUST.r - 4}`;
  const bankToCust = `M 668 ${bankB} V ${CUST_Y} H ${CUST.cx + CUST.r + 4}`;
  const boundary = `M 125 ${shopeeB} V ${BOUNDARY_Y} H 630 V ${bankB}`;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      {/* --- links (drawn first, under the nodes) --- */}
      <svg className="pointer-events-none absolute left-0 top-0" width={1280} height={720}>
        <defs>
          <marker id="eco-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF6100" />
          </marker>
          <marker id="eco-arrow-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2B2420" />
          </marker>
        </defs>
        <style>{`
          @keyframes eco-draw { from { stroke-dashoffset: 1.6; } to { stroke-dashoffset: 0; } }
          @media (prefers-reduced-motion: reduce) { .eco-draw { animation: none !important; stroke-dashoffset: 0 !important; } }
        `}</style>
        {/* ownership: Sea → its four companies */}
        {OWNERSHIP.map((d, i) => (
          <Draw key={d} id={`eco-own-${i}`} d={d} at={T.own} dur={0.5} stroke="#B9ADA4" strokeWidth={1.2} />
        ))}
        {/* Shopee → Customer */}
        <Draw id="eco-l1" d={shopeeToCust} at={T.shopeeToCust} stroke="#2B2420" strokeWidth={1.5} markerEnd="url(#eco-arrow-ink)" />
        {/* Shopee → MariBank: discovery */}
        <Draw id="eco-l2" d={toBank} at={T.toBank} stroke="#FF6100" strokeWidth={1.8} markerEnd="url(#eco-arrow)" />
        {/* MariBank → Customer */}
        <Draw id="eco-l3" d={bankToCust} at={T.bankToCust} stroke="#FF6100" strokeWidth={1.8} markerEnd="url(#eco-arrow)" />
        {/* the boundary between the two companies */}
        <Draw id="eco-l4" d={boundary} at={T.boundary} dur={1} stroke="#FF6100" strokeWidth={1.5} strokeDasharray="6 5" />
      </svg>

      {/* --- link labels --- */}
      <Label at={T.toBank + LINE} x={200} y={ARROW_Y - 22} w={348} className="text-center font-bold text-orange">
        {E.links.shopeeToBank}
      </Label>
      <Label at={T.boundary + 1} x={150} y={BOUNDARY_Y + 6} w={448} className="text-center italic text-orange">
        {E.links.boundary}
      </Label>
      <Label at={T.shopeeToCust + LINE} x={92} y={CUST_Y - 22} w={226} className="text-center text-ink">
        {E.links.shopeeToCustomer}
      </Label>
      <Label at={T.bankToCust + LINE} x={428} y={CUST_Y - 22} w={236} className="text-center font-bold text-orange">
        {E.links.bankToCustomer}
      </Label>

      {/* --- nodes --- */}
      <Node box={SEA} className="bg-ink text-white">
        <b style={{ fontSize: pt(12) }}>{E.parent}</b>
      </Node>
      <Node box={SHOPEE} className="bg-peach text-ink">
        <b style={{ fontSize: pt(12.5) }}>{E.nodes.shopee.name}</b>
        <span style={{ fontSize: pt(10) }}>{E.nodes.shopee.role}</span>
      </Node>
      <Node box={GARENA} className="bg-peach text-ink">
        <b style={{ fontSize: pt(12.5) }}>{E.nodes.garena.name}</b>
        <span style={{ fontSize: pt(10) }}>{E.nodes.garena.role}</span>
      </Node>
      {/* Garena: a data partner for later (see "Data focus") */}
      <span
        className="absolute rounded-full border-[1.5px] border-orange bg-white px-[7px] py-[1px] font-sans font-bold uppercase tracking-[0.08em] text-orange"
        style={{ left: GARENA.x + GARENA.w - 40, top: GARENA.y - 10, fontSize: pt(7.5) }}
      >
        Next
      </span>
      <Node box={MONEE} className="bg-peach text-ink">
        <b style={{ fontSize: pt(12.5) }}>{E.nodes.monee.name}</b>
        <span style={{ fontSize: pt(10) }}>{E.nodes.monee.role}</span>
      </Node>
      <Node box={BANK} className="bg-orange text-white" style={{ boxShadow: "0 6px 16px rgba(255,97,0,0.25)" }}>
        <b style={{ fontSize: pt(15) }}>{E.nodes.maribank.name}</b>
        <span style={{ fontSize: pt(10.5) }}>{E.nodes.maribank.role}</span>
      </Node>
      <div
        className="absolute flex flex-col items-center font-sans"
        style={{ left: CUST.cx - 50, top: CUST.cy - CUST.r, width: 100 }}
      >
        <div className="flex items-center justify-center rounded-full border-[1.5px] border-ink bg-white" style={{ width: CUST.r * 2, height: CUST.r * 2 }}>
          <UserRound size={24} strokeWidth={1.75} className="text-ink" />
        </div>
        <b className="mt-[3px] text-ink" style={{ fontSize: pt(11) }}>
          {E.nodes.customer.name}
        </b>
      </div>

      {/* --- right: what ecosystem banking means --- */}
      <At x={7.45} y={1.86} w={5.25}>
        <Caps>{E.meaningLabel}</Caps>
      </At>
      <At x={7.45} y={2.2} w={5.25} h={2.36} className="flex flex-col gap-[8px]">
        {E.meaning.map((c, i) => (
          <div key={c.title} className="flex flex-1 items-center gap-[14px] rounded-[8px] bg-cream px-[16px]">
            <span className="w-[22px] shrink-0 font-serif leading-[1.15] text-orange" style={{ fontSize: pt(24) }}>
              {i + 1}
            </span>
            <div className="font-sans">
              <div className="font-bold text-ink" style={{ fontSize: pt(12) }}>
                {c.title}
              </div>
              <div className="text-pretty leading-snug text-ink" style={{ fontSize: pt(10.5) }}>
                {c.text}
              </div>
            </div>
          </div>
        ))}
      </At>

      {/* --- right: data focus, now Shopee, next the wider ecosystem --- */}
      <At x={7.45} y={4.66} w={5.25} h={0.84} className="flex items-stretch gap-[8px] rounded-[10px] border-[1.5px] border-orange bg-white p-[8px] font-sans">
        <div className="flex flex-1 items-center gap-[10px] rounded-[7px] bg-orange px-[10px] text-white">
          <span className="font-bold uppercase tracking-[0.1em]" style={{ fontSize: pt(8.5) }}>
            Now
          </span>
          <span className="leading-snug" style={{ fontSize: pt(9.5) }}>
            {E.focus.now}
          </span>
        </div>
        <ArrowRight size={16} strokeWidth={2.25} className="shrink-0 self-center text-orange" />
        <div className="flex flex-1 items-center gap-[10px] rounded-[7px] border border-dashed border-orange bg-peach px-[10px] text-ink">
          <span className="font-bold uppercase tracking-[0.1em] text-orange" style={{ fontSize: pt(8.5) }}>
            Next
          </span>
          <span className="leading-snug" style={{ fontSize: pt(9.5) }}>
            {E.focus.next}
          </span>
        </div>
      </At>
      <At x={7.45} y={4.66 - 0.13} w={1.1}>
        <span className="bg-white px-[6px] font-sans font-bold uppercase tracking-[0.12em] text-orange" style={{ fontSize: pt(8) }}>
          {E.focusLabel}
        </span>
      </At>

      {/* --- bottom: peers, then the takeaway --- */}
      <At x={0.6} y={5.64} w={12.1} h={0.48} className="flex items-center gap-[10px] rounded-[8px] bg-cream px-[16px]">
        <Caps className="shrink-0 whitespace-nowrap !text-[12px]">{E.peersLabel}</Caps>
        <div className="flex flex-1 items-center gap-[10px]">
          {E.peers.map((p) => (
            <span key={p} className="whitespace-nowrap rounded-full border border-line bg-white px-[9px] py-[2px] font-sans text-ink" style={{ fontSize: pt(10) }}>
              {p}
            </span>
          ))}
        </div>
      </At>
      <At x={0.6} y={6.22} w={12.1} h={0.6} className="flex items-center rounded-[8px] bg-orange px-[19px]">
        <span className="font-serif italic text-white" style={{ fontSize: pt(13) }}>
          {E.takeaway}
        </span>
      </At>
    </SceneSlide>
  );
}

/**
 * A line that draws itself once, from start to end, starting `at` seconds in. A mask is drawn along the path
 * (so dashed lines and arrowheads reveal correctly); the square cap uncovers the arrowhead as the line arrives.
 */
function Draw({ id, d, at, dur = LINE, ...line }: { id: string; d: string; at: number; dur?: number } & SVGProps<SVGPathElement>) {
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1280} height={720}>
        <path
          className="eco-draw"
          d={d}
          pathLength={1}
          fill="none"
          stroke="#fff"
          strokeWidth={26}
          strokeLinecap="square"
          strokeDasharray="1.1 3"
          style={{ strokeDashoffset: 1.6, animation: `eco-draw ${dur}s ease-in-out ${at}s forwards` }}
        />
      </mask>
      <path d={d} fill="none" mask={`url(#${id})`} {...line} />
    </>
  );
}

function Node({ box, className, style, children }: { box: { x: number; y: number; w: number; h: number }; className: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`absolute flex flex-col items-center justify-center rounded-[8px] px-[10px] text-center font-sans leading-tight ${className}`}
      style={{ left: box.x, top: box.y, width: box.w, height: box.h, ...style }}
    >
      {children}
    </div>
  );
}

function Label({ at, x, y, w, className, children }: { at: number; x: number; y: number; w: number; className: string; children: ReactNode }) {
  return (
    <div className={`pop-in absolute font-sans leading-tight ${className}`} style={{ left: x, top: y, width: w, fontSize: pt(9.5), animationDelay: `${at}s` }}>
      {children}
    </div>
  );
}
